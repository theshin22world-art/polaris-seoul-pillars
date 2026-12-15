// Cloudflare Edge API Router for SEOUL PILLARS (polaris-seoul-pillars)
// Pure Web-Standard Runtime: Zero Node.js built-in dependencies, works on both Cloudflare Workers & Cloudflare Pages

import { calculateSaju, calculateCompatibility } from '../../src/saju-engine.mjs';
import { buildSoloReport, buildCoupleReport } from '../../src/report-generator.mjs';
import { buildEditionBReport } from '../../src/edition-b-generator.mjs';
import { buildSeraNoirReport, answerSeraQuestion } from '../../src/sera-noir-engine.mjs';
import { buildMzbReport } from '../../src/mzb-engine.mjs';
import { buildReunionReport } from '../../src/reunion-engine.mjs';
import { buildMarriageReport } from '../../src/marriage-engine.mjs';
import { handleGlobalPlatformEdge } from '../../src/global-platform-api.mjs';
import { renderShareCardSvg } from '../../src/share-card-svg.mjs';
import { buildGumroadCheckoutUrl, parseGumroadPing } from '../../src/gumroad-edge.mjs';

const json = (status, obj) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if ((request.method === 'GET' || request.method === 'HEAD') && (url.pathname === '/api/health' || url.pathname === '/health')) {
    return json(200, { ok: true, service: 'polaris-seoul-pillars', runtime: 'cloudflare-edge', flagships: ['mzb-880066', 'sera-880058', 'reunion-880063', 'marriage-880039'] });
  }

  if (
    url.pathname.startsWith('/api/platform/') ||
    (request.method === 'POST' && url.pathname === '/api/checkout') ||
    (request.method === 'POST' && url.pathname === '/api/webhooks/paypal')
  ) {
    const targetUrl = url.pathname === '/api/checkout' ? new URL('/api/platform/checkout', url.origin) : url;
    const gpResp = await handleGlobalPlatformEdge(request, targetUrl, env);
    if (gpResp) return gpResp;
  }

  if (url.pathname === '/api/events') {
    if (request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      return json(200, { ok: true, event: body.event || 'tracked', runtime: 'cloudflare-edge' });
    }
    return json(200, { ok: true, count: 0, recent: [], runtime: 'cloudflare-edge' });
  }

  if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname === '/api/sera/motion-manifest') {
    const mk = (slot, src, poster, rate = 1.0, tapAt = null, holdOnRepeat = false) => ({
      slot,
      mode: 'ambient',
      src,
      mime: 'video/webm',
      poster,
      rate,
      tapAt,
      loop: true,
      holdOnRepeat,
    });
    return json(200, {
      ok: true,
      clips: {
        intro: mk('01_intro', '/assets/sera/hero_match.webm', '/assets/sera/hero_match.jpg'),
        chess: mk('02_chess', '/assets/sera/chessboard.webm', '/assets/sera/chessboard.jpg', 1.4, 3.62, true),
        knight: mk('03_knight', '/assets/sera/neon_alley.webm', '/assets/sera/neon_alley.jpg', 1.8, 4.48, false),
        blackpawn: mk('04_blackpawn', '/assets/sera/mirror_silhouette.webm', '/assets/sera/mirror_silhouette.jpg', 1.6, 4.2, false),
        armsfold: mk('05_armsfold', '/assets/sera/incense_heart.webm', '/assets/sera/incense_heart.jpg', 1.6, 2.5, true),
        closeup: mk('06_closeup', '/assets/sera/closeup_gaze.webm', '/assets/sera/closeup_gaze.jpg', 1.6, 4.6, false),
      },
      emailStatic: '/assets/sera/hero_match.jpg',
    });
  }

  if (request.method === 'POST' && url.pathname === '/api/sera/report') {
    try {
      const body = await request.json();
      const report = buildSeraNoirReport(body);
      return json(200, { ok: true, report });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if (request.method === 'POST' && url.pathname === '/api/sera/ask') {
    try {
      const body = await request.json();
      const result = answerSeraQuestion({
        reportInput: body.reportInput || body,
        question: body.question || '',
        chapterNum: Number(body.chapterNum) || 10,
        quotedSentence: body.quotedSentence || '',
      });
      return json(200, result);
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if (request.method === 'POST' && url.pathname === '/api/mzb/report') {
    try {
      const body = await request.json();
      const report = buildMzbReport(body);
      return json(200, { ok: true, saju: report.saju, report });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if (request.method === 'POST' && url.pathname === '/api/reunion/report') {
    try {
      const body = await request.json();
      const report = buildReunionReport(body);
      return json(200, { ok: true, report });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if (request.method === 'POST' && url.pathname === '/api/marriage/report') {
    try {
      const body = await request.json();
      const report = buildMarriageReport(body);
      return json(200, { ok: true, report });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if (request.method === 'POST' && url.pathname === '/api/analyze') {
    try {
      const body = await request.json();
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
        return json(200, {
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
      return json(200, { ok: true, chartA, report: redactReport(rawSolo), editionB: editionBSolo });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  }

  if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname === '/api/share-card.svg') {
    const year = Number(url.searchParams.get('year')) || 1997;
    const month = Number(url.searchParams.get('month')) || 2;
    const day = Number(url.searchParams.get('day')) || 4;
    const hour = Number(url.searchParams.get('hour') ?? 14);
    const minute = Number(url.searchParams.get('minute') ?? 30);
    const birthTimeKnown = url.searchParams.get('known') !== '0';
    const cityKey = url.searchParams.get('city') || 'NEW_YORK';
    const name = url.searchParams.get('name') || 'ALEX';
    const chart = calculateSaju({ year, month, day, hour, minute, birthTimeKnown, cityKey });
    return new Response(request.method === 'HEAD' ? null : renderShareCardSvg(chart, name), {
      status: 200,
      headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
  }

  if (request.method === 'POST' && url.pathname === '/api/checkout-intent') {
    const body = await request.json().catch(() => ({}));
    const activeLadder = body.pricingLadder || env?.DEFAULT_PRICING_LADDER || 'A';
    const totalUsd =
      activeLadder === 'A'
        ? Number(((body.halfPriceInvite ? 3.49 : 4.99) + (body.includeOneClickBundle ? 8.99 : 0)).toFixed(2))
        : Number(
            (
              (body.mode === 'couple' ? (body.halfPriceInvite ? 6.45 : 12.9) : 9.9) +
              (body.includeCalendar ? 4.9 : 0) +
              (body.includeVault ? 6.9 : 0)
            ).toFixed(2)
          );
    const orderSuffix = `${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const orderId = `GEM-SP_${orderSuffix}`;
    const rawUtm = body.utm && typeof body.utm === 'object' ? body.utm : {};
    const metadata = {
      utm_source: String(rawUtm.utm_source || 'direct').slice(0, 40),
      utm_medium: String(rawUtm.utm_medium || 'organic').slice(0, 40),
      utm_campaign: String(rawUtm.utm_campaign || 'gem-seoulpillars-d1').slice(0, 60),
      utm_content: String(rawUtm.utm_content || 'direct').slice(0, 60),
    };
    return json(200, {
      ok: true,
      id: orderId,
      orderId,
      skuTag: `[GEMINI] SEOUL_PILLARS_${String(body.mode || 'solo').toUpperCase()}_${activeLadder}`,
      pricingLadder: activeLadder,
      totalUsd,
      metadata,
      spiderAttribution: body.spiderAttribution || null,
      checkoutMode: env?.LIVE_CHECKOUT_URL ? 'live_redirect' : 'instant_preview_sandbox',
      checkoutUrl: buildGumroadCheckoutUrl(env?.LIVE_CHECKOUT_URL, { orderId, email: body.email, metadata }),
    });
  }

  if (request.method === 'POST' && url.pathname === '/api/webhooks/payment') {
    const rawBody = await request.text();
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/x-www-form-urlencoded')) {
      const parsed = parseGumroadPing(rawBody, env?.GUMROAD_SELLER_ID || '');
      if (!parsed.valid) {
        return json(401, { ok: false, error: parsed.error || 'Invalid Gumroad Ping' });
      }
      return json(200, { ok: true, provider: 'gumroad', orderId: parsed.providerOrderId, refunded: parsed.refunded });
    }
    return json(400, { ok: false, error: 'Unsupported webhook format' });
  }

  if ((request.method === 'GET' || request.method === 'POST') && url.pathname === '/api/ceo-deck') {
    const defaultConfig = {
      activeHooks: ['h1', 'h2', 'h4'],
      pricingLadder: env?.DEFAULT_PRICING_LADDER || 'A',
      liveCheckoutUrl: env?.LIVE_CHECKOUT_URL || '',
      updatedAt: new Date().toISOString(),
    };
    if (request.method === 'GET') {
      return json(200, { ok: true, config: defaultConfig });
    }
    const body = await request.json().catch(() => ({}));
    return json(200, { ok: true, config: { ...defaultConfig, ...body, updatedAt: new Date().toISOString() } });
  }

  if (request.method === 'POST' && url.pathname === '/api/preview-lead') {
    return json(200, { ok: true });
  }

  return json(404, { ok: false, error: 'API route not found' });
}
