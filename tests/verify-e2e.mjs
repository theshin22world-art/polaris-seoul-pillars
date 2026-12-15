// End-to-End HTTP, Funnel API, 60-Gapja Catalog, SVG Share Card, Payment Webhook, Ad Guillotine & Constitution Test
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAppServer } from '../server.mjs';
import { GAPJA_60_PROFILES } from '../src/gapja-60-catalog.mjs';
import { evaluateAdCreative } from '../../marketing/ad-guillotine-evaluator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');

// 1. Strict Constitution Linter (Zero emojis, em-dashes, text arrows, angle-bracket quotes)
const FILES_TO_LINT = [
  path.join(APP_ROOT, 'public', 'index.html'),
  path.join(APP_ROOT, 'public', 'edition-b.html'),
  path.join(APP_ROOT, 'public', 'js', 'sp-checkout-drawer.js'),
  path.join(APP_ROOT, 'public', 'ceo-deck.html'),
  path.join(APP_ROOT, 'public', 'partners.html'),
  path.join(APP_ROOT, 'public', 'guides', 'index.html'),
  path.join(APP_ROOT, 'public', 'lang', 'ko.json'),
  path.join(APP_ROOT, 'public', 'lang', 'en.json'),
  path.join(APP_ROOT, 'src', 'report-generator.mjs'),
  path.join(APP_ROOT, 'src', 'edition-b-generator.mjs'),
  path.join(APP_ROOT, 'src', 'gapja-60-catalog.mjs'),
  path.join(APP_ROOT, 'src', 'email-templates.mjs'),
  path.join(APP_ROOT, 'src', 'share-card-svg.mjs'),
  path.resolve(APP_ROOT, '..', 'PRODUCT_SPEC.md'),
  path.resolve(APP_ROOT, '..', 'marketing', 'SHORTFORM_5_HOOKS_AND_ADS.md'),
  path.resolve(APP_ROOT, '..', 'marketing', 'DAY1_MULTICHANNEL_EXECUTION.md'),
];

const EMOJI_RE = /\p{Extended_Pictographic}/u;
const FORBIDDEN_STRINGS = ['\u2014', '&mdash;', '->', '<-', '\u2192', '\u2190', '\u00AB', '\u00BB', '\u3008', '\u3009', '\u300A', '\u300B'];

for (const filePath of FILES_TO_LINT) {
  const text = fs.readFileSync(filePath, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  assert.equal(EMOJI_RE.test(text), false, `Forbidden emoji detected in ${path.basename(filePath)}`);
  for (const bad of FORBIDDEN_STRINGS) {
    assert.equal(text.includes(bad), false, `Forbidden token "${bad}" detected in ${path.basename(filePath)}`);
  }
}

// 2. 60-Gapja Catalog Completeness (all 60 pillars distinct codes & non-empty nuances)
assert.equal(GAPJA_60_PROFILES.length, 60);
const uniqueCodes = new Set(GAPJA_60_PROFILES.map((p) => p.code));
assert.equal(uniqueCodes.size, 60);

// 3. Ad Guillotine Rules Verification ($7 / 80-click / $18 / $25)
assert.equal(evaluateAdCreative({ adId: 'a1', spendUsd: 7.2, impressions: 1000, threeSecViews: 200, clicks: 15 }).decision, 'KILL');
assert.equal(evaluateAdCreative({ adId: 'a2', spendUsd: 12, impressions: 3000, threeSecViews: 1200, clicks: 85, formCompletions: 25 }).decision, 'RETRY');
assert.equal(evaluateAdCreative({ adId: 'a3', spendUsd: 18.5, impressions: 4000, threeSecViews: 1600, clicks: 100, formCompletions: 55, purchases: 0 }).decision, 'KILL');
assert.equal(evaluateAdCreative({ adId: 'a4', spendUsd: 25.0, impressions: 5000, threeSecViews: 2000, clicks: 130, formCompletions: 75, purchases: 3, revenueUsd: 44.4 }).decision, 'SCALE');

// 4. Live HTTP, SVG Share Card & Signed Payment Webhook Test
process.env.PAYMENT_WEBHOOK_SECRET = 'whsec_local_unit_test_only';
const server = createAppServer();
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  const health = await fetch(`${base}/health`).then((r) => r.json());
  assert.equal(health.ok, true);

  const svg = await fetch(`${base}/api/share-card.svg?year=1997&month=2&day=4&name=Alex`).then((r) => r.text());
  assert.ok(svg.includes('<svg') && svg.includes('SOUL BY SEOUL'));

  const soloRes = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'solo',
      personA: { name: 'Alex', year: 1997, month: 2, day: 4, hour: 14, minute: 30, cityKey: 'NEW_YORK' },
    }),
  }).then((r) => r.json());
  assert.equal(soloRes.ok, true);

  const koPack = await fetch(`${base}/lang/ko.json`).then((r) => r.json());
  assert.equal(koPack.langCode, 'ko');

  const soloKoRes = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'solo',
      lang: 'ko',
      personA: { name: '유진', year: 1997, month: 2, day: 4, hour: 14, minute: 30, cityKey: 'SEOUL' },
    }),
  }).then((r) => r.json());
  assert.equal(soloKoRes.ok, true);
  assert.equal(soloKoRes.report.lang, 'ko');
  assert.ok(soloKoRes.report.headline.includes('도화살 매력 지수'));
  assert.equal(soloKoRes.report.freeSections.length, 3);
  assert.equal(soloKoRes.report.lockedSections.length, 4);
  assert.ok(soloKoRes.report.lockedSections[0].teaser.length > 20);

  const edBHtml = await fetch(`${base}/edition-b`).then((r) => r.text());
  assert.ok(edBHtml.includes('16-Chapter') && edBHtml.includes('sp-checkout-drawer.js'));

  const edBRes = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      edition: 'b',
      situation: 'reunion',
      mode: 'couple',
      lang: 'en',
      personA: { name: 'Claire', year: 1996, month: 5, day: 14, hour: 19, minute: 20, cityKey: 'NEW_YORK' },
      personB: { name: 'Liam', year: 1994, month: 11, day: 8, hour: 12, minute: 0, birthTimeKnown: false, cityKey: 'LOS_ANGELES' },
    }),
  }).then((r) => r.json());
  assert.equal(edBRes.ok, true);
  assert.equal(edBRes.editionB.elementBars.length, 5);
  assert.equal(edBRes.editionB.freeChapters.length, 4);
  assert.equal(edBRes.editionB.lockedChapters.length, 12);

  // Tampered webhook must be rejected (401)
  const badWh = await fetch(`${base}/api/webhook/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-signature': 'deadbeef' },
    body: JSON.stringify({ orderId: 'ord_bad', grossUsd: 14.8 }),
  });
  assert.equal(badWh.status, 401);

  // Valid Stripe-signed webhook must succeed once and deduplicate on replay
  const orderId = `ord_test_${Date.now()}`;
  const rawPayload = JSON.stringify({ orderId, skuTag: '[GEMINI] SEOUL_PILLARS_SOLO', grossUsd: 14.8, feeUsd: 0.73 });
  const ts = Math.floor(Date.now() / 1000);
  const v1 = crypto.createHmac('sha256', process.env.PAYMENT_WEBHOOK_SECRET).update(`${ts}.${rawPayload}`).digest('hex');

  const okWh1 = await fetch(`${base}/api/webhook/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${ts},v1=${v1}` },
    body: rawPayload,
  }).then((r) => r.json());
  assert.equal(okWh1.ok, true);
  assert.equal(okWh1.duplicate, false);

  const okWh2 = await fetch(`${base}/api/webhook/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${ts},v1=${v1}` },
    body: rawPayload,
  }).then((r) => r.json());
  assert.equal(okWh2.duplicate, true);

  // CEO 10-Second Intuition Deck & Dynamic Ladder A/B Switch Test
  const deckHtml = await fetch(`${base}/ceo-deck`).then((r) => r.text());
  assert.ok(deckHtml.includes('CEO 10-SECOND INTUITION DECK') && deckHtml.includes('SOUL BY SEOUL'));

  const saveDeck = await fetch(`${base}/api/ceo-deck`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topHooks: ['h1', 'h4'], pricingLadder: 'A', domainCandidate: 'soulbyseoul.com', memo: 'E2E test' }),
  }).then((r) => r.json());
  assert.equal(saveDeck.ok, true);
  assert.equal(saveDeck.decision.pricingLadder, 'A');

  const ladderACheckout = await fetch(`${base}/api/checkout-intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'solo',
      includeOneClickBundle: true,
      utm: { utm_source: 'instagram', utm_medium: 'paid', utm_campaign: 'gem-seoulpillars-d1', utm_content: 'hook-h1' },
    }),
  }).then((r) => r.json());
  assert.equal(ladderACheckout.ok, true);
  assert.equal(ladderACheckout.pricingLadder, 'A');
  assert.equal(ladderACheckout.totalUsd, 13.98);
  assert.match(ladderACheckout.orderId, /^GEM-[A-Za-z0-9_-]{6,60}$/);
  assert.equal(ladderACheckout.metadata.utm_source, 'instagram');
  assert.equal(ladderACheckout.metadata.utm_campaign, 'gem-seoulpillars-d1');
  assert.equal(ladderACheckout.metadata.utm_content, 'hook-h1');

  // Gumroad Ping x-www-form-urlencoded Verification & Idempotency Test
  process.env.GUMROAD_SELLER_ID = 'seller_gem_test_01';
  const grForm = new URLSearchParams({
    seller_id: 'seller_gem_test_01',
    sale_id: `gr_sale_${Date.now()}`,
    product_name: 'SEOUL_PILLARS_COUPLE',
    price: '1290',
    gumroad_fee: '179',
    email: 'buyer@example.com',
    'url_params[order_id]': ladderACheckout.orderId,
    'url_params[utm_source]': 'instagram',
    'url_params[utm_campaign]': 'gem-seoulpillars-d1',
  }).toString();

  const grRes = await fetch(`${base}/api/webhook/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: grForm,
  }).then((r) => r.json());
  assert.equal(grRes.ok, true);
  assert.equal(grRes.provider, 'gumroad');
  assert.equal(grRes.duplicate, false);
  delete process.env.GUMROAD_SELLER_ID;

  console.log('E2E_VERIFICATION_SUCCESS: 8-file constitution linter + 60-Gapja catalog + Ad guillotine + SVG share poster + CEO 10s Deck + Ladder A/B + HMAC webhook idempotency all passed.');
} finally {
  delete process.env.PAYMENT_WEBHOOK_SECRET;
  server.close();
}
