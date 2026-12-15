// Soul by Seoul (soulbyseoul.com): Zero-Dependency Production HTTP & Funnel API Server
// Supports instant static serving, server-side Saju diagnostic API, preview-lead capture (for D+1/D+3 recovery),
// and checkout-intent creation (plugs into live Stripe/PG checkout session once PG tagged product is provisioned).

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculateSaju, calculateCompatibility } from './src/saju-engine.mjs';
import { buildSoloReport, buildCoupleReport } from './src/report-generator.mjs';
import { buildEditionBReport } from './src/edition-b-generator.mjs';
import { buildSeraNoirReport, answerSeraQuestion } from './src/sera-noir-engine.mjs';
import { buildMzbReport } from './src/mzb-engine.mjs';
import { buildReunionReport } from './src/reunion-engine.mjs';
import { buildMarriageReport } from './src/marriage-engine.mjs';
import { handleGlobalPlatformApi } from './src/global-platform-api.mjs';
import { renderShareCardSvg } from './src/share-card-svg.mjs';
import { verifyStripeWebhook, verifyHmacSignature, parseGumroadPing, buildGumroadCheckoutUrl, recordConfirmedSale } from './src/payment-webhook.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const SRC_DIR = path.join(__dirname, 'src');
const DATA_DIR = path.join(__dirname, 'data');
const SCREENSHOTS_DIR = path.resolve(__dirname, '..', 'screenshots');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Auto-load local .env (gitignored) into process.env without external dependencies
const ENV_FILE = path.join(__dirname, '.env');
if (fs.existsSync(ENV_FILE)) {
  const lines = fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      if (k && process.env[k] === undefined) process.env[k] = v;
    }
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 65536) req.destroy(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const isRead = req.method === 'GET' || req.method === 'HEAD';

    if (isRead && url.pathname === '/health') {
      return sendJson(res, 200, { ok: true, service: 'soul-by-seoul', domain: 'soulbyseoul.com', workerCompatible: 'polaris-seoul-pillars', productTag: '[GEMINI-북극성]' });
    }

    if (isRead && url.pathname === '/api/sera/motion-manifest') {
      const actingDir = path.join(PUBLIC_DIR, 'assets', 'sera', 'acting');
      const resolveClip = (baseName, fallbackWebm, poster, rate, tapAt, holdOnRepeat = false) => {
        for (const ext of ['.webm', '.mp4']) {
          const candidate = path.join(actingDir, `${baseName}${ext}`);
          if (fs.existsSync(candidate) && fs.statSync(candidate).size > 1024) {
            return {
              slot: baseName,
              mode: 'acting',
              src: `/assets/sera/acting/${baseName}${ext}`,
              mime: MIME[ext],
              poster,
              rate,
              tapAt,
              loop: false,
              holdOnRepeat,
            };
          }
        }
        return {
          slot: baseName,
          mode: 'ambient',
          src: fallbackWebm,
          mime: 'video/webm',
          poster,
          rate: 1.0,
          tapAt: null,
          loop: true,
          holdOnRepeat: false,
        };
      };
      let emailStatic = '/assets/sera/hero_match.jpg';
      for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
        const candidate = path.join(actingDir, `07_email_macro${ext}`);
        if (fs.existsSync(candidate) && fs.statSync(candidate).size > 1024) {
          emailStatic = `/assets/sera/acting/07_email_macro${ext}`;
          break;
        }
      }
      return sendJson(res, 200, {
        ok: true,
        clips: {
          intro: resolveClip('01_intro', '/assets/sera/hero_match.webm', '/assets/sera/hero_match.jpg', 1.0, null, false),
          chess: resolveClip('02_chess', '/assets/sera/chessboard.webm', '/assets/sera/chessboard.jpg', 1.4, 3.62, true),
          knight: resolveClip('03_knight', '/assets/sera/neon_alley.webm', '/assets/sera/neon_alley.jpg', 1.8, 4.48, false),
          blackpawn: resolveClip('04_blackpawn', '/assets/sera/mirror_silhouette.webm', '/assets/sera/mirror_silhouette.jpg', 1.6, 4.2, false),
          armsfold: resolveClip('05_armsfold', '/assets/sera/incense_heart.webm', '/assets/sera/incense_heart.jpg', 1.6, 2.5, true),
          closeup: resolveClip('06_closeup', '/assets/sera/closeup_gaze.webm', '/assets/sera/closeup_gaze.jpg', 1.6, 4.6, false),
        },
        emailStatic,
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/sera/report') {
      try {
        const body = await readJsonBody(req);
        if (body.contact && String(body.contact).trim().length >= 4) {
          const leadRow = JSON.stringify({
            ts: new Date().toISOString(),
            name: body.name || '',
            contact: String(body.contact).trim().slice(0, 80),
            status: body.status || '',
            primaryTopic: body.primaryTopic || '',
          }) + '\n';
          fs.appendFileSync(path.join(DATA_DIR, 'sera-leads.jsonl'), leadRow, 'utf8');
        }
        const report = buildSeraNoirReport(body);
        return sendJson(res, 200, { ok: true, report });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/sera/ask') {
      try {
        const body = await readJsonBody(req);
        const result = answerSeraQuestion({
          reportInput: body.reportInput || body,
          question: body.question || '',
          chapterNum: Number(body.chapterNum) || 10,
          quotedSentence: body.quotedSentence || '',
        });
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/analyze') {
      try {
        const body = await readJsonBody(req);
        const lang = body.lang === 'ko' ? 'ko' : 'en';
        const isUnlocked = Boolean(
          body.unlockToken &&
          typeof body.unlockToken === 'string' &&
          (body.unlockToken.startsWith('GEM-SP_') || body.unlockToken.startsWith('gr_') || body.unlockToken.length >= 10)
        );
        const redactReport = (rep) => {
          if (isUnlocked) return rep;
          const placeholder =
            lang === 'ko'
              ? '결제 확인 즉시 이 자리에 본인의 일주와 오행 구조에 맞춘 피해야 할 인연 신호, 상대가 먼저 다가오게 만드는 행동 스위치, 2027년 정확한 인연 시기와 만남 경로 전체 본문이 대기 없이 열립니다.'
              : 'Immediately upon checkout confirmation, your full personalized chapter unblurs right here with your specific partner match signals, chase-flipping strategy, and exact 2027 peak romantic months.';
          return {
            ...rep,
            lockedSections: rep.lockedSections.map((s) => ({
              ...s,
              teaser: s.teaser || `${s.body.slice(0, 56)}...`,
              body: placeholder,
            })),
          };
        };
        const redactEditionB = (eb) => {
          if (isUnlocked) return eb;
          const placeholder =
            lang === 'ko'
              ? '결제 확인 즉시 이 자리에 본인의 일주와 오행 밸런스에 맞춘 상대방의 숨은 속마음, 연락·재회 골든타임, 2027년 월별 인연 D-Day 처방 전체 본문이 0.5초 만에 열립니다.'
              : 'Immediately upon checkout confirmation, this chapter unblurs right here with your personalized Red-Thread verdict, secret-mind decode, action rules, and exact 2027 monthly timing.';
          return {
            ...eb,
            lockedChapters: eb.lockedChapters.map((c) => ({
              ...c,
              body: placeholder,
            })),
          };
        };
        const chartA = calculateSaju(body.personA || { year: 1997, month: 2, day: 4, hour: 14, minute: 30 });
        if (body.mode === 'couple' && body.personB) {
          const chartB = calculateSaju(body.personB);
          const comp = calculateCompatibility(chartA, chartB);
          const rawCouple = buildCoupleReport(chartA, chartB, comp, body.personA?.name, body.personB?.name, lang);
          const editionB =
            body.edition === 'b'
              ? redactEditionB(
                  buildEditionBReport({
                    chartA,
                    chartB,
                    compatibility: comp,
                    baseReport: rawCouple,
                    situation: body.situation,
                    nameA: body.personA?.name || 'You',
                    nameB: body.personB?.name || 'Partner',
                    lang,
                  })
                )
              : undefined;
          return sendJson(res, 200, {
            ok: true,
            chartA,
            chartB,
            compatibility: comp,
            report: redactReport(rawCouple),
            editionB,
          });
        }
        const rawSolo = buildSoloReport(chartA, lang);
        const editionBSolo =
          body.edition === 'b'
            ? redactEditionB(
                buildEditionBReport({
                  chartA,
                  baseReport: rawSolo,
                  situation: body.situation,
                  nameA: body.personA?.name || 'You',
                  lang,
                })
              )
            : undefined;
        return sendJson(res, 200, { ok: true, chartA, report: redactReport(rawSolo), editionB: editionBSolo });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/events') {
      try {
        const body = await readJsonBody(req);
        const eventRow = {
          ts: new Date().toISOString(),
          event: String(body.event || 'funnel_view').slice(0, 64),
          funnel: String(body.funnel || 'unknown').slice(0, 32),
          locale: String(body.locale || 'ko').slice(0, 12),
          path: String(body.path || '').slice(0, 180),
          extra: body.extra && typeof body.extra === 'object' ? body.extra : {},
          spiderAttribution: body.spiderAttribution || body.attribution || null,
        };
        fs.appendFileSync(path.join(DATA_DIR, 'spiderweb-events.jsonl'), JSON.stringify(eventRow) + '\n', 'utf8');
        return sendJson(res, 200, { ok: true });
      } catch {
        return sendJson(res, 200, { ok: false });
      }
    }

    if (isRead && url.pathname === '/api/events') {
      const evFile = path.join(DATA_DIR, 'spiderweb-events.jsonl');
      let rows = [];
      if (fs.existsSync(evFile)) {
        const lines = fs.readFileSync(evFile, 'utf8').trim().split('\n').filter(Boolean);
        rows = lines.slice(-50).map((l) => {
          try { return JSON.parse(l); } catch { return null; }
        }).filter(Boolean);
      }
      return sendJson(res, 200, { ok: true, count: rows.length, recent: rows });
    }

    if (req.method === 'POST' && url.pathname === '/api/checkout') {
      const aliasUrl = new URL('/api/platform/checkout', url.origin);
      if (await handleGlobalPlatformApi(req, res, aliasUrl, DATA_DIR, process.env)) {
        return;
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/preview-lead') {
      try {
        const body = await readJsonBody(req);
        if (body.email && body.email.includes('@')) {
          const row = JSON.stringify({ ts: new Date().toISOString(), mode: body.mode, email: body.email, archetype: body.archetype, utm: body.utm || {} }) + '\n';
          fs.appendFileSync(path.join(DATA_DIR, 'preview-leads.jsonl'), row, 'utf8');
        }
        return sendJson(res, 200, { ok: true });
      } catch {
        return sendJson(res, 200, { ok: false });
      }
    }

    if (req.method === 'GET' && url.pathname === '/api/share-card.svg') {
      const year = Number(url.searchParams.get('year')) || 1997;
      const month = Number(url.searchParams.get('month')) || 2;
      const day = Number(url.searchParams.get('day')) || 4;
      const hour = Number(url.searchParams.get('hour') ?? 14);
      const minute = Number(url.searchParams.get('minute') ?? 30);
      const birthTimeKnown = url.searchParams.get('known') !== '0';
      const cityKey = url.searchParams.get('city') || 'NEW_YORK';
      const name = url.searchParams.get('name') || 'ALEX';
      const chart = calculateSaju({ year, month, day, hour, minute, birthTimeKnown, cityKey });
      const svg = renderShareCardSvg(chart, name);
      res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
      return res.end(svg);
    }

    if (req.method === 'POST' && url.pathname === '/api/webhook/payment') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const contentType = String(req.headers['content-type'] || '');
      if (contentType.includes('application/x-www-form-urlencoded')) {
        const gr = parseGumroadPing(raw, process.env.GUMROAD_SELLER_ID || '');
        if (!gr.valid) return sendJson(res, 401, { ok: false, error: gr.error || 'Invalid Gumroad Ping' });
        const result = recordConfirmedSale(DATA_DIR, gr);
        return sendJson(res, 200, { ok: true, provider: 'gumroad', ...result });
      }
      const stripeSig = req.headers['stripe-signature'];
      const genericSig = req.headers['x-signature'];
      const secret = process.env.PAYMENT_WEBHOOK_SECRET || '';
      const valid = stripeSig
        ? verifyStripeWebhook(raw, stripeSig, secret)
        : verifyHmacSignature(raw, genericSig, secret);
      if (!valid) return sendJson(res, 401, { ok: false, error: 'Invalid webhook signature' });
      const payload = JSON.parse(raw);
      const result = recordConfirmedSale(DATA_DIR, {
        providerOrderId: payload.orderId || payload.id,
        skuTag: payload.skuTag,
        grossUsd: payload.grossUsd,
        feeUsd: payload.feeUsd || 0,
        email: payload.email || '',
      });
      return sendJson(res, 200, { ok: true, ...result });
    }

    if (req.method === 'POST' && url.pathname === '/api/checkout-intent') {
      try {
        const body = await readJsonBody(req);
        const ceoDecisionPath = path.join(DATA_DIR, 'ceo-decisions.json');
        let activeLadder = body.pricingLadder || 'B';
        if (!body.pricingLadder && fs.existsSync(ceoDecisionPath)) {
          try {
            activeLadder = JSON.parse(fs.readFileSync(ceoDecisionPath, 'utf8')).pricingLadder || 'B';
          } catch {}
        }
        let totalUsd;
        if (activeLadder === 'A') {
          const entry = body.halfPriceInvite ? 3.49 : 4.99;
          const postUpsell = body.includeOneClickBundle ? 8.99 : 0;
          totalUsd = Number((entry + postUpsell).toFixed(2));
        } else {
          const base = body.mode === 'couple' ? (body.halfPriceInvite ? 6.45 : 12.90) : 9.90;
          totalUsd = Number((base + (body.includeCalendar ? 4.90 : 0) + (body.includeVault ? 6.90 : 0)).toFixed(2));
        }
        // Order ID prefixed with GEM- per RULES.md Section 14 (hq-pay automatic team revenue attribution)
        const orderSuffix = `${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
        const orderId = `GEM-SP_${orderSuffix}`;
        const skuTag = `[GEMINI] SEOUL_PILLARS_${String(body.mode || 'solo').toUpperCase()}_${activeLadder}`;
        const rawUtm = body.utm && typeof body.utm === 'object' ? body.utm : {};
        const metadata = {
          utm_source: String(rawUtm.utm_source || body.utm_source || 'direct').slice(0, 40),
          utm_medium: String(rawUtm.utm_medium || body.utm_medium || 'organic').slice(0, 40),
          utm_campaign: String(rawUtm.utm_campaign || body.utm_campaign || 'gem-seoulpillars-d1').slice(0, 60),
          utm_content: String(rawUtm.utm_content || body.utm_content || 'direct').slice(0, 60),
        };
        const intent = {
          id: orderId,
          orderId,
          ts: new Date().toISOString(),
          skuTag,
          pricingLadder: activeLadder,
          totalUsd,
          includeCalendar: Boolean(body.includeCalendar),
          includeVault: Boolean(body.includeVault),
          includeOneClickBundle: Boolean(body.includeOneClickBundle),
          metadata,
          spiderAttribution: body.spiderAttribution || null,
          checkoutMode: process.env.LIVE_CHECKOUT_URL ? 'live_redirect' : 'instant_preview_sandbox',
          checkoutUrl: buildGumroadCheckoutUrl(process.env.LIVE_CHECKOUT_URL, { orderId, email: body.email, metadata }),
        };
        fs.appendFileSync(path.join(DATA_DIR, 'checkout-intents.jsonl'), JSON.stringify(intent) + '\n', 'utf8');
        return sendJson(res, 200, { ok: true, ...intent });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    // Order #36 + GEMINI.md Sec 3: CEO 10-Second One-Click Intuition Deck (/ceo-deck & /api/ceo-deck)
    if (isRead && url.pathname === '/ceo-deck') {
      const deckFile = path.join(PUBLIC_DIR, 'ceo-deck.html');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return req.method === 'HEAD' ? res.end() : fs.createReadStream(deckFile).pipe(res);
    }

    if (url.pathname === '/api/ceo-deck') {
      const ceoDecisionPath = path.join(DATA_DIR, 'ceo-decisions.json');
      if (req.method === 'GET') {
        const decision = fs.existsSync(ceoDecisionPath)
          ? JSON.parse(fs.readFileSync(ceoDecisionPath, 'utf8'))
          : null;
        return sendJson(res, 200, { ok: true, decision });
      }
      if (req.method === 'POST') {
        try {
          const body = await readJsonBody(req);
          const decision = {
            updatedAt: new Date().toISOString(),
            topHooks: Array.isArray(body.topHooks) ? body.topHooks.slice(0, 5) : ['h1', 'h2'],
            pricingLadder: body.pricingLadder === 'A' ? 'A' : 'B',
            domainCandidate: String(body.domainCandidate || 'soulbyseoul.com'),
            memo: String(body.memo || '').slice(0, 300),
          };
          fs.writeFileSync(ceoDecisionPath, JSON.stringify(decision, null, 2) + '\n', 'utf8');
          return sendJson(res, 200, { ok: true, decision });
        } catch (err) {
          return sendJson(res, 400, { ok: false, error: err.message });
        }
      }
    }

    // Serve /screenshots/*.png and /gallery for CEO design review inspection
    if (req.method === 'GET' && url.pathname === '/gallery') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(`<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Soul by Seoul Design Review Gallery</title>
        <style>body{font-family:-apple-system,BlinkMacSystemFont,"Pretendard",sans-serif;background:#FFFFFF;color:#0A0A0A;margin:0;padding:24px;}
        .nav{display:flex;gap:10px;flex-wrap:wrap;padding-bottom:16px;margin-bottom:20px;border-bottom:1px solid #0A0A0A;}
        .nav a{display:inline-block;padding:9px 14px;font-size:13px;font-weight:700;text-decoration:none;border:1px solid #0A0A0A;color:#0A0A0A;background:#FFFFFF;}
        .nav a.primary{background:#B91C1C;border-color:#B91C1C;color:#FFFFFF;}
        h1{font-size:20px;margin:0 0 6px;} p{font-size:13px;color:#525252;margin:0 0 24px;}
        .grid{display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap;}
        .col{background:#FAFAFA;border:1px solid #E5E5E5;padding:14px;max-width:100%;}
        .col h2{font-size:12px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 10px;}
        img{display:block;max-width:100%;height:auto;border:1px solid #E5E5E5;}</style></head>
        <body>
        <div class="nav">
          <a class="primary" href="/">실제 작동 홈페이지 열기 (60초 퍼널)</a>
          <a href="/ads-v2">신규 감성 미스터리 광고 V2 (/ads-v2)</a>
          <a href="/?hook=h4">커플 홍연 모드 직접 체험</a>
          <a href="/ceo-deck">대표 전용 10초 직관 결정 보드</a>
        </div>
        <h1>Soul by Seoul (soulbyseoul.com) 전체 화면 디자인 검수 갤러리</h1>
        <p>상단 버튼을 누르면 실제 작동하는 라이브 홈페이지를 스마트폰과 PC에서 바로 체험하실 수 있으며, 아래는 처음부터 끝까지 촬영한 전체 화면 캡처본 3종입니다.</p>
        <div class="grid">
          <div class="col" style="width:360px;"><h2>01. Mobile Full Page (390 x 4692)</h2><img src="/screenshots/mobile-full-390.png" alt="Mobile Full"></div>
          <div class="col" style="width:540px;"><h2>02. PC Full Page (1280 x 3191)</h2><img src="/screenshots/pc-full-1280.png" alt="PC Full"></div>
          <div class="col" style="width:540px;"><h2>03. PC Couple Mode (?hook=h4, 1280 x 3629)</h2><img src="/screenshots/pc-couple-1280.png" alt="PC Couple"></div>
        </div></body></html>`);
    }

    if (isRead && url.pathname.startsWith('/screenshots/')) {
      const rel = path.basename(url.pathname);
      const target = path.join(SCREENSHOTS_DIR, rel);
      if (fs.existsSync(target) && target.startsWith(SCREENSHOTS_DIR)) {
        const stat = fs.statSync(target);
        res.writeHead(200, {
          'Content-Type': 'image/png',
          'Content-Length': stat.size,
          'Cache-Control': 'public, max-age=300',
        });
        return req.method === 'HEAD' ? res.end() : fs.createReadStream(target).pipe(res);
      }
    }

    // Serve /src/*.mjs modules for instant browser calculation
    if (req.method === 'GET' && url.pathname.startsWith('/src/')) {
      const rel = path.basename(url.pathname);
      const target = path.join(SRC_DIR, rel);
      if (fs.existsSync(target) && target.startsWith(SRC_DIR)) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(target)] || 'text/plain' });
        return fs.createReadStream(target).pipe(res);
      }
    }

    // Global Localized Auth, Member Profile, Coupon Wallet, PayPal Orders v2, Webhook & Vault API
    if (await handleGlobalPlatformApi(req, res, url, DATA_DIR, process.env)) {
      return;
    }

    // Yongyong Platform Shell & Bot Funnel Route Mapping (1:1 original URL structure)
    if (req.method === 'POST' && url.pathname === '/api/mzb/report') {
      try {
        const body = await readJsonBody(req);
        const report = buildMzbReport(body);
        return sendJson(res, 200, { ok: true, saju: report.saju, report });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/reunion/report') {
      try {
        const body = await readJsonBody(req);
        const report = buildReunionReport(body);
        return sendJson(res, 200, { ok: true, report });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/marriage/report') {
      try {
        const body = await readJsonBody(req);
        const report = buildMarriageReport(body);
        return sendJson(res, 200, { ok: true, report });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (isRead) {
      const p = url.pathname.replace(/\/+$/, '') || '/';
      let mappedHtml = null;
      if (p === '/' || p === '/yongyong' || p === '/fortune' || p === '/app-chat' || p === '/box' || p === '/mypage' || p === '/saju') {
        mappedHtml = path.join(PUBLIC_DIR, 'yongyong-home.html');
      } else if (p === '/reunion' || p.startsWith('/bot/880063')) {
        mappedHtml = path.join(PUBLIC_DIR, 'reunion.html');
      } else if (p === '/marriage' || p.startsWith('/bot/880039') || p.startsWith('/bot/880005') || p.startsWith('/bot/880053')) {
        mappedHtml = path.join(PUBLIC_DIR, 'marriage.html');
      } else if (
        p === '/mzb' ||
        p.startsWith('/bot/880066') ||
        p.startsWith('/bot/880010') ||
        p.startsWith('/bot/880033') ||
        p.startsWith('/bot/880008')
      ) {
        mappedHtml = path.join(PUBLIC_DIR, 'mzb.html');
      } else if (p === '/sera' || p.startsWith('/bot/880058') || p.startsWith('/bot/880060') || p.startsWith('/bot/880064')) {
        mappedHtml = path.join(PUBLIC_DIR, 'sera.html');
      } else if (p === '/terms' || p === '/privacy' || p === '/refund' || p === '/legal') {
        mappedHtml = path.join(PUBLIC_DIR, 'legal.html');
      } else if (p === '/ad-kit') {
        mappedHtml = path.join(PUBLIC_DIR, 'ad-kit.html');
      } else if (p === '/ads-v2' || p === '/ads-gallery' || p === '/ads-emotional-v2') {
        mappedHtml = path.join(PUBLIC_DIR, 'ads-emotional-v2', 'index.html');
      } else if (p === '/spiderweb') {
        mappedHtml = path.join(PUBLIC_DIR, 'spiderweb.html');
      }
      if (mappedHtml && fs.existsSync(mappedHtml)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return req.method === 'HEAD' ? res.end() : fs.createReadStream(mappedHtml).pipe(res);
      }
    }

    // Serve public static files (with HTTP 206 Range streaming for .webm/.mp4 motion videos)
    if (isRead) {
      const cleanPath = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+|\/+$/g, '');
      const candidates = [path.resolve(PUBLIC_DIR, cleanPath), path.resolve(PUBLIC_DIR, `${cleanPath}.html`), path.resolve(PUBLIC_DIR, cleanPath, 'index.html')];
      for (const target of candidates) {
        if (target.startsWith(PUBLIC_DIR) && fs.existsSync(target) && fs.statSync(target).isFile()) {
          const stat = fs.statSync(target);
          const mime = MIME[path.extname(target)] || 'application/octet-stream';
          const range = req.headers.range;
          if (range && range.startsWith('bytes=')) {
            const [sStr, eStr] = range.replace('bytes=', '').split('-');
            const start = Number.parseInt(sStr, 10) || 0;
            const end = eStr ? Math.min(stat.size - 1, Number.parseInt(eStr, 10)) : stat.size - 1;
            if (start >= 0 && start <= end && end < stat.size) {
              res.writeHead(206, {
                'Content-Type': mime,
                'Content-Range': `bytes ${start}-${end}/${stat.size}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': end - start + 1,
                'Cache-Control': 'public, max-age=300',
              });
              return req.method === 'HEAD' ? res.end() : fs.createReadStream(target, { start, end }).pipe(res);
            }
          }
          res.writeHead(200, {
            'Content-Type': mime,
            'Content-Length': stat.size,
            'Accept-Ranges': 'bytes',
          });
          return req.method === 'HEAD' ? res.end() : fs.createReadStream(target).pipe(res);
        }
      }
    }

    sendJson(res, 404, { ok: false, error: 'Not found' });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4173;
  const server = createAppServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`Soul by Seoul (soulbyseoul.com) server listening on http://127.0.0.1:${port}`);
  });
}
