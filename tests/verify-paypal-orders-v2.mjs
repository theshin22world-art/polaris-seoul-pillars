// Unit & Edge Integration Verification Suite for Dual-Mode Live PayPal REST Orders v2
// Verifies:
//  1) Multi-currency settlement normalizer (USD, IDR -> USD 15800, JPY zero-decimal, KRW -> USD 1380)
//  2) Bootstrap env exposure & zero secret leakage
//  3) Real Orders v2 create-order + capture-order + vault unlock + idempotency across Cloudflare Edge router
//  4) PayPal webhook signature verification (/api/webhooks/paypal)
//  5) src/global-platform-api.mjs === public/src/global-platform-api.mjs byte-for-byte mirror & zero forbidden symbols

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computePayPalSettlement } from '../src/global-platform-api.mjs';
import { onRequest } from '../functions/api/[[path]].js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');

console.log('=== [1/5] Verifying Mirror Byte-Identity & Zero Forbidden Symbols ===');
const srcApiBuf = fs.readFileSync(path.join(APP_ROOT, 'src', 'global-platform-api.mjs'));
const pubApiBuf = fs.readFileSync(path.join(APP_ROOT, 'public', 'src', 'global-platform-api.mjs'));
assert.equal(
  Buffer.compare(srcApiBuf, pubApiBuf),
  0,
  'src/global-platform-api.mjs and public/src/global-platform-api.mjs MUST be 100% byte-identical'
);

const FORBIDDEN_RE = /[\u2014\u2013\u2192\u00AB\u00BB]/;
const TOUCHED_FILES = [
  'functions/api/[[path]].js',
  'server.mjs',
  'src/global-platform-api.mjs',
  'public/src/global-platform-api.mjs',
  'src/payment-webhook.mjs',
  'public/js/global-platform.js',
];
for (const rel of TOUCHED_FILES) {
  const txt = fs.readFileSync(path.join(APP_ROOT, rel), 'utf8');
  const match = txt.match(FORBIDDEN_RE);
  assert.equal(match, null, `Forbidden symbol "${match ? match[0] : ''}" found in ${rel}`);
}
console.log('PASS: Byte-identity and zero forbidden symbols verified across all 6 touched files.');

console.log('\n=== [2/5] Verifying computePayPalSettlement Multi-Currency Rules ===');
// USD: 14.90 -> "14.90" USD
const sUsd = computePayPalSettlement(14.9, 'USD');
assert.equal(sUsd.currency, 'USD');
assert.equal(sUsd.valueStr, '14.90');
assert.equal(sUsd.numeric, 14.9);
assert.equal(sUsd.converted, false);

// IDR: 149000 -> "9.43" USD, 129000 (WELCOME20K) -> "8.16" USD, 184000 (BUNDLE35K) -> "11.65" USD
const sIdrRaw = computePayPalSettlement(149000, 'IDR');
assert.equal(sIdrRaw.currency, 'USD');
assert.equal(sIdrRaw.valueStr, '9.43');
assert.equal(sIdrRaw.converted, true);

const sIdrWelcome = computePayPalSettlement(129000, 'IDR');
assert.equal(sIdrWelcome.currency, 'USD');
assert.equal(sIdrWelcome.valueStr, '8.16');
assert.equal(sIdrWelcome.numeric, 8.16);
assert.equal(sIdrWelcome.converted, true);
assert.equal(sIdrWelcome.fxNote, 'PayPal Global settles IDR in USD ($8.16 USD)');

const sIdrBundle = computePayPalSettlement(184000, 'IDR');
assert.equal(sIdrBundle.currency, 'USD');
assert.equal(sIdrBundle.valueStr, '11.65');
assert.equal(sIdrBundle.converted, true);

// JPY: 2280 -> "2280" JPY with ZERO decimals!
const sJpy = computePayPalSettlement(2280, 'JPY');
assert.equal(sJpy.currency, 'JPY');
assert.equal(sJpy.valueStr, '2280');
assert.equal(sJpy.valueStr.includes('.'), false, 'JPY valueStr must have ZERO decimals');
assert.equal(sJpy.numeric, 2280);
assert.equal(sJpy.converted, false);

// KRW: 33900 / 1380 -> "24.57" USD
const sKrw = computePayPalSettlement(33900, 'KRW');
assert.equal(sKrw.currency, 'USD');
assert.equal(sKrw.valueStr, '24.57');
assert.equal(sKrw.numeric, 24.57);
assert.equal(sKrw.converted, true);
console.log('PASS: USD, IDR, JPY (0-decimal), and KRW settlement normalization passed.');

console.log('\n=== [3/5] Verifying Bootstrap Dual-Mode Flag & Zero Secret Exposure ===');
const demoBootResp = await onRequest({
  request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/bootstrap?locale=en'),
  env: {},
});
const demoBoot = await demoBootResp.json();
assert.equal(demoBoot.ok, true);
assert.equal(demoBoot.paypal.liveEnabled, false);
assert.equal(demoBoot.paypal.clientId, null);
assert.equal(demoBoot.paypal.mode, 'live');
assert.equal(demoBoot.paypal.merchantEmail, 'theshin22world@gmail.com');

const liveEnv = {
  PAYPAL_CLIENT_ID: 'LIVE_CID_VIBIVI_001',
  PAYPAL_CLIENT_SECRET: 'TOP_SECRET_DO_NOT_LEAK_999',
  PAYPAL_MODE: 'sandbox',
  PAYPAL_WEBHOOK_ID: 'WH_VIBIVI_777',
};
const liveBootResp = await onRequest({
  request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/bootstrap?locale=id'),
  env: liveEnv,
});
const liveBootText = await liveBootResp.text();
assert.equal(liveBootText.includes('TOP_SECRET_DO_NOT_LEAK_999'), false, 'PAYPAL_CLIENT_SECRET must NEVER be exposed');
assert.equal(liveBootText.includes('WH_VIBIVI_777'), false, 'PAYPAL_WEBHOOK_ID must NEVER be exposed');
const liveBoot = JSON.parse(liveBootText);
assert.equal(liveBoot.paypal.liveEnabled, true);
assert.equal(liveBoot.paypal.clientId, 'LIVE_CID_VIBIVI_001');
assert.equal(liveBoot.paypal.mode, 'sandbox');
console.log('PASS: Bootstrap dual-mode detection and secret isolation verified.');

console.log('\n=== [4/5] Verifying Live PayPal Create-Order, Capture-Order & Vault Unlock ===');
const originalFetch = globalThis.fetch;
const recordedPayPalCalls = [];

globalThis.fetch = async (urlStr, init = {}) => {
  const u = String(urlStr);
  recordedPayPalCalls.push({ url: u, method: init.method || 'GET', headers: init.headers, body: init.body });

  if (u.endsWith('/v1/oauth2/token')) {
    return new Response(JSON.stringify({ access_token: 'MOCK_PP_BEARER_TOKEN' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (u.endsWith('/v2/checkout/orders') && init.method === 'POST') {
    const parsed = JSON.parse(init.body);
    return new Response(
      JSON.stringify({
        id: `PP_ORDER_${parsed.purchase_units[0].amount.currency_code}_${parsed.purchase_units[0].amount.value}`,
        status: 'CREATED',
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (u.includes('/v2/checkout/orders/') && u.endsWith('/capture')) {
    const orderId = decodeURIComponent(u.split('/v2/checkout/orders/')[1].replace('/capture', ''));
    return new Response(
      JSON.stringify({
        id: orderId,
        status: 'COMPLETED',
        payer: {
          email_address: 'nadia.live.buyer@gmail.com',
          name: { given_name: 'Nadia', surname: 'Buyer' },
        },
        purchase_units: [
          {
            reference_id: 'GEM-PP-20261215-LIVE01',
            payments: {
              captures: [
                {
                  id: '99X_REAL_PAYPAL_CAP_ID',
                  status: 'COMPLETED',
                  amount: { currency_code: 'USD', value: '8.16' },
                },
              ],
            },
          },
        ],
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (u.endsWith('/v1/notifications/verify-webhook-signature')) {
    const parsed = JSON.parse(init.body);
    const ok = parsed.transmission_sig === 'VALID_SIG_123';
    return new Response(JSON.stringify({ verification_status: ok ? 'SUCCESS' : 'FAILURE' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return originalFetch(urlStr, init);
};

try {
  // 4A. Create Order for Indonesia (Rp 149.000 - WELCOME20K = Rp 129.000 -> $8.16 USD)
  const createIdrResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/paypal/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        locale: 'id',
        tier: 'single',
        botId: 'marriage-destiny',
        couponCode: 'WELCOME20K',
        title: 'Saju Pernikahan & Jodoh Sejati',
      }),
    }),
    env: liveEnv,
  });
  const createIdr = await createIdrResp.json();
  assert.equal(createIdr.ok, true);
  assert.equal(createIdr.paypalOrderId, 'PP_ORDER_USD_8.16');
  assert.equal(createIdr.settlement.currency, 'USD');
  assert.equal(createIdr.settlement.valueStr, '8.16');
  assert.equal(createIdr.displayLocalAmount, 'Rp 129.000');

  // 4B. Create Order for Japan (¥2,680 - WELCOME400 = ¥2,280 -> "2280" JPY zero decimals)
  const createJpyResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/paypal/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        locale: 'ja',
        tier: 'single',
        botId: 'sera-love',
        couponCode: 'WELCOME400',
        title: 'セラの直球恋愛四柱推命',
      }),
    }),
    env: liveEnv,
  });
  const createJpy = await createJpyResp.json();
  assert.equal(createJpy.ok, true);
  assert.equal(createJpy.paypalOrderId, 'PP_ORDER_JPY_2280');
  assert.equal(createJpy.settlement.currency, 'JPY');
  assert.equal(createJpy.settlement.valueStr, '2280');

  // 4C. Capture Order & verify Vault unlock + real Capture ID + idempotency
  const captureResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/paypal/capture-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paypalOrderId: createIdr.paypalOrderId,
        locale: 'id',
        tier: 'single',
        botId: 'marriage-destiny',
        couponCode: 'WELCOME20K',
        title: 'Saju Pernikahan & Jodoh Sejati',
      }),
    }),
    env: liveEnv,
  });
  const captured = await captureResp.json();
  assert.equal(captured.ok, true);
  assert.equal(captured.liveCaptured, true);
  assert.equal(captured.order.paypalCaptureId, '99X_REAL_PAYPAL_CAP_ID');
  assert.equal(captured.order.orderId, 'GEM-PP-20261215-LIVE01');
  assert.ok(captured.unlockToken.startsWith('GEM-SP_'));
  assert.ok(captured.vault.unlockedBots.includes('marriage-destiny'));

  // Idempotent repeat capture call must not re-charge
  const dupCaptureResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/platform/paypal/capture-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paypalOrderId: createIdr.paypalOrderId,
        locale: 'id',
        tier: 'single',
        botId: 'marriage-destiny',
      }),
    }),
    env: liveEnv,
  });
  const dupCaptured = await dupCaptureResp.json();
  assert.equal(dupCaptured.ok, true);
  assert.equal(dupCaptured.duplicate, true);
  assert.equal(dupCaptured.order.paypalCaptureId, '99X_REAL_PAYPAL_CAP_ID');
  console.log('PASS: Create-order (IDR->USD & JPY 0-dec), capture-order, vault unlock, and idempotency verified.');

  console.log('\n=== [5/5] Verifying POST /api/webhooks/paypal Signature & Idempotency ===');
  const validWhResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/webhooks/paypal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'paypal-auth-algo': 'SHA256withRSA',
        'paypal-cert-url': 'https://api.sandbox.paypal.com/v1/notifications/certs/CERT-1',
        'paypal-transmission-id': 'WH-TX-001',
        'paypal-transmission-sig': 'VALID_SIG_123',
        'paypal-transmission-time': '2026-12-15T03:05:00Z',
      },
      body: JSON.stringify({
        id: 'WH-EVT-99001',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: { id: '99X_REAL_PAYPAL_CAP_ID', amount: { currency_code: 'USD', value: '8.16' } },
      }),
    }),
    env: liveEnv,
  });
  const validWh = await validWhResp.json();
  assert.equal(validWhResp.status, 200);
  assert.equal(validWh.ok, true);
  assert.equal(validWh.verified, true);

  const invalidWhResp = await onRequest({
    request: new Request('https://polaris-seoul-pillars.workers.dev/api/webhooks/paypal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'paypal-auth-algo': 'SHA256withRSA',
        'paypal-cert-url': 'https://api.sandbox.paypal.com/v1/notifications/certs/CERT-1',
        'paypal-transmission-id': 'WH-TX-002',
        'paypal-transmission-sig': 'FORGED_SIG_BAD',
        'paypal-transmission-time': '2026-12-15T03:05:05Z',
      },
      body: JSON.stringify({
        id: 'WH-EVT-99002',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: { id: 'BAD_CAP', amount: { currency_code: 'USD', value: '99.00' } },
      }),
    }),
    env: liveEnv,
  });
  assert.equal(invalidWhResp.status, 401);
  console.log('PASS: PayPal webhook signature verification and rejection of forged signatures verified.');
} finally {
  globalThis.fetch = originalFetch;
}

console.log('\nALL PAYPAL ORDERS V2 & MULTI-CURRENCY SETTLEMENT GATES PASSED 100%!');
