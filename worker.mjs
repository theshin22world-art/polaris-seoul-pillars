// Cloudflare Workers Static Assets Entrypoint for Soul by Seoul (soulbyseoul.com / polaris-seoul-pillars)
// Works seamlessly with Cloudflare Workers Git Builds (`npx wrangler deploy` -> polaris-seoul-pillars.*.workers.dev)

import { onRequest } from './functions/api/[[path]].js';

const GALLERY_HTML = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Soul by Seoul (soulbyseoul.com) | PC &amp; Mobile Full Screenshots</title>
  <style>
    body { margin: 0; padding: 32px 20px; background: #FFFFFF; color: #0A0A0A; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .wrap { max-width: 1200px; margin: 0 auto; }
    .bar { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; padding-bottom: 20px; border-bottom: 1px solid #0A0A0A; margin-bottom: 28px; }
    h1 { font-size: 20px; margin: 0; letter-spacing: 0.04em; }
    .links { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn { display: inline-block; padding: 10px 16px; border: 1px solid #0A0A0A; background: #0A0A0A; color: #FFFFFF; text-decoration: none; font-size: 13px; font-weight: 600; }
    .btn.alt { background: #FFFFFF; color: #0A0A0A; }
    .grid { display: grid; grid-template-columns: 1fr; gap: 36px; }
    .card { border: 1px solid #E5E5E5; padding: 20px; }
    .label { font-size: 14px; font-weight: 700; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #E5E5E5; }
    img { width: 100%; height: auto; display: block; border: 1px solid #E5E5E5; }
    .mobile-img { max-width: 420px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="bar">
      <h1>Soul by Seoul (soulbyseoul.com) 전체 화면 디자인 검수 갤러리</h1>
      <div class="links">
        <a class="btn" href="/">실제 작동 홈페이지 열기 (Solo)</a>
        <a class="btn alt" href="/ads-v2">감성 미스터리 광고 V2 (/ads-v2)</a>
        <a class="btn alt" href="/?hook=h4">커플 홍연 궁합 모드 열기</a>
        <a class="btn alt" href="/guides/index.html">영문 SEO 가이드 12편</a>
        <a class="btn alt" href="/ceo-deck">대표 10초 직관 결정 보드</a>
      </div>
    </div>
    <div class="grid">
      <div class="card">
        <div class="label">1. 모바일 전체 화면 캡처 (390px 기준 상단부터 푸터까지)</div>
        <img class="mobile-img" src="/screenshots/mobile-full-390.png" alt="Mobile Full Screenshot" />
      </div>
      <div class="card">
        <div class="label">2. PC 데스크톱 전체 화면 캡처 (1280px 기준 솔로 도화살 퍼널)</div>
        <img src="/screenshots/pc-full-1280.png" alt="PC Full Screenshot" />
      </div>
      <div class="card">
        <div class="label">3. PC 데스크톱 커플 홍연 궁합 화면 캡처 (1280px 기준)</div>
        <img src="/screenshots/pc-couple-1280.png" alt="PC Couple Screenshot" />
      </div>
    </div>
  </div>
</body>
</html>`;

function withSecurityHeaders(resp) {
  const headers = new Headers(resp.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.delete('X-Frame-Options');
  headers.set('Content-Security-Policy', "frame-ancestors 'self' https://www.paypal.com https://*.paypal.com https://*.eximbay.com https://*.tosspayments.com");
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/') || url.pathname === '/health') {
      return withSecurityHeaders(await onRequest({ request, env, ctx }));
    }

    const p = url.pathname.replace(/\/+$/, '') || '/';
    if (env?.ASSETS && (request.method === 'GET' || request.method === 'HEAD')) {
      let mappedAsset = null;
      if (p === '/' || p === '/yongyong' || p === '/fortune' || p === '/app-chat' || p === '/box' || p === '/mypage' || p === '/saju') {
        mappedAsset = '/yongyong-home';
      } else if (p === '/reunion' || p.startsWith('/bot/880063')) {
        mappedAsset = '/reunion';
      } else if (p === '/marriage' || p.startsWith('/bot/880039') || p.startsWith('/bot/880005') || p.startsWith('/bot/880053')) {
        mappedAsset = '/marriage';
      } else if (
        p === '/mzb' ||
        p.startsWith('/bot/880066') ||
        p.startsWith('/bot/880010') ||
        p.startsWith('/bot/880033') ||
        p.startsWith('/bot/880008')
      ) {
        mappedAsset = '/mzb';
      } else if (p === '/sera' || p.startsWith('/bot/880058') || p.startsWith('/bot/880060') || p.startsWith('/bot/880064')) {
        mappedAsset = '/sera';
      } else if (p === '/terms' || p === '/privacy' || p === '/refund' || p === '/legal') {
        mappedAsset = '/legal';
      } else if (p === '/ad-kit') {
        mappedAsset = '/ad-kit';
      } else if (p === '/ads-v2' || p === '/ads-gallery' || p === '/ads-emotional-v2') {
        mappedAsset = '/ads-emotional-v2/index.html';
      } else if (p === '/spiderweb') {
        mappedAsset = '/spiderweb';
      }
      if (mappedAsset) {
        const assetUrl = new URL(mappedAsset, url.origin);
        let assetResp = await env.ASSETS.fetch(new Request(assetUrl.toString(), request));
        if (assetResp.status >= 300 && assetResp.status < 400 && assetResp.headers.get('location')) {
          const followUrl = new URL(assetResp.headers.get('location'), url.origin);
          assetResp = await env.ASSETS.fetch(new Request(followUrl.toString(), request));
        }
        return withSecurityHeaders(assetResp);
      }
    }

    if (url.pathname === '/gallery') {
      return withSecurityHeaders(new Response(request.method === 'HEAD' ? null : GALLERY_HTML, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }));
    }

    if ((url.pathname === '/guides' || url.pathname === '/guides/') && env?.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(new Request(new URL('/guides/index.html', request.url), request)));
    }

    if (url.pathname === '/ceo-deck' && env?.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(new Request(new URL('/ceo-deck.html', request.url), request)));
    }

    if ((url.pathname === '/start' || url.pathname === '/start/') && env?.ASSETS) {
      const cookie = request.headers.get('cookie') || '';
      let arm = cookie.includes('sp_ab=b') ? 'b' : cookie.includes('sp_ab=a') ? 'a' : (Math.random() < 0.5 ? 'a' : 'b');
      const dest = new URL(arm === 'b' ? '/edition-b' : '/', request.url);
      dest.search = url.search;
      return new Response(null, {
        status: 302,
        headers: {
          Location: dest.toString(),
          'Set-Cookie': `sp_ab=${arm}; Path=/; Max-Age=2592000; SameSite=Lax`,
          'Cache-Control': 'no-store',
        },
      });
    }

    if ((url.pathname === '/edition-b' || url.pathname === '/edition-b/') && env?.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(new Request(new URL('/edition-b.html', request.url), request)));
    }

    if (url.pathname === '/partners' && env?.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(new Request(new URL('/partners.html', request.url), request)));
    }

    if (env?.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(request));
    }

    return withSecurityHeaders(new Response('Not Found', { status: 404 }));
  },
};
