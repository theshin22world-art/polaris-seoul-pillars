// Cryptographic Payment Webhook Verifier & Idempotent Order Fulfillment Module
// Uses pure Node.js node:crypto (HMAC-SHA256 timing-safe verification) for Stripe / LemonSqueezy / PG webhooks.
// Ensures RULES.md Section 4 compliance: every confirmed order carries [GEMINI] product tag and idempotency key.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Verifies HMAC-SHA256 webhook signature with constant-time comparison.
 */
export function verifyHmacSignature(rawBody, signatureHex, secret) {
  if (!secret || !signatureHex) return false;
  const cleanSig = String(signatureHex).trim().replace(/^sha256=/i, '');
  const expectedHex = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  if (cleanSig.length !== expectedHex.length) return false;
  return crypto.timingSafeEqual(Buffer.from(cleanSig, 'hex'), Buffer.from(expectedHex, 'hex'));
}

/**
 * Verifies Stripe v1 webhook header ("t=1700000000,v1=abcdef...") within 5-minute replay tolerance.
 */
export function verifyStripeWebhook(rawBody, stripeSigHeader, endpointSecret, toleranceSec = 300) {
  if (!stripeSigHeader || !endpointSecret) return false;
  const parts = Object.fromEntries(
    String(stripeSigHeader)
      .split(',')
      .map((kv) => kv.trim().split('='))
      .filter((kv) => kv.length === 2)
  );
  if (!parts.t || !parts.v1) return false;
  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - Number(parts.t));
  if (!Number.isFinite(ageSec) || ageSec > toleranceSec) return false;
  const signedPayload = `${parts.t}.${rawBody}`;
  return verifyHmacSignature(signedPayload, parts.v1, endpointSecret);
}

/**
 * Builds a Gumroad direct-checkout URL pre-filled with ?wanted=true, GEM- order_id, email, and Rule-17 UTM params.
 */
export function buildGumroadCheckoutUrl(baseProductUrl, { orderId, email = '', metadata = {} } = {}) {
  if (!baseProductUrl) return null;
  const u = new URL(baseProductUrl);
  u.searchParams.set('wanted', 'true');
  if (orderId) u.searchParams.set('order_id', orderId);
  if (email) u.searchParams.set('email', email);
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    if (metadata[k]) u.searchParams.set(k, metadata[k]);
  }
  return u.toString();
}

/**
 * Parses & validates Gumroad Ping (application/x-www-form-urlencoded) payload.
 */
export function parseGumroadPing(rawBody, expectedSellerId) {
  const p = new URLSearchParams(rawBody);
  const sellerId = p.get('seller_id') || '';
  if (!expectedSellerId || !sellerId || sellerId !== expectedSellerId) {
    return { valid: false, error: 'Gumroad seller_id mismatch' };
  }
  const saleId = p.get('sale_id') || '';
  const customOrderId = p.get('url_params[order_id]') || p.get('order_id') || '';
  const providerOrderId = customOrderId.startsWith('GEM-') ? customOrderId : `GEM-GR_${saleId}`;
  const grossUsd = Number(((Number(p.get('price') || 0)) / 100).toFixed(2));
  const feeUsd = Number(((Number(p.get('gumroad_fee') || 0)) / 100).toFixed(2));
  return {
    valid: Boolean(saleId && grossUsd > 0),
    saleId,
    providerOrderId,
    skuTag: `[GEMINI] ${p.get('product_name') || 'SEOUL_PILLARS'}`,
    grossUsd,
    feeUsd,
    email: p.get('email') || '',
    refunded: p.get('refunded') === 'true',
    utm: {
      utm_source: p.get('url_params[utm_source]') || 'direct',
      utm_campaign: p.get('url_params[utm_campaign]') || 'gem-seoulpillars-d1',
      utm_content: p.get('url_params[utm_content]') || 'direct',
    },
  };
}

/**
 * Records fulfilled order idempotently and formats HQ ledger claim payload (RULES.md Section 4).
 */
export function recordConfirmedSale(dataDir, { providerOrderId, skuTag, grossUsd, feeUsd = 0, fxRateKrw = 1385, email = '' }) {
  fs.mkdirSync(dataDir, { recursive: true });
  const ordersPath = path.join(dataDir, 'confirmed-sales.jsonl');

  if (fs.existsSync(ordersPath)) {
    const existing = fs
      .readFileSync(ordersPath, 'utf8')
      .split(/\r?\n/)
      .filter(Boolean)
      .some((line) => {
        try {
          return JSON.parse(line).providerOrderId === providerOrderId;
        } catch {
          return false;
        }
      });
    if (existing) {
      return { duplicate: true, providerOrderId };
    }
  }

  const normalizedSku = String(skuTag || '').startsWith('[GEMINI]')
    ? skuTag
    : `[GEMINI] ${skuTag || 'SEOUL_PILLARS_SOLO'}`;

  const grossKrw = Math.round(Number(grossUsd) * fxRateKrw);
  const feeKrw = Math.round(Number(feeUsd) * fxRateKrw);
  const unlockToken = crypto.randomBytes(16).toString('hex');

  const record = {
    ts: new Date().toISOString(),
    providerOrderId,
    skuTag: normalizedSku,
    grossUsd: Number(grossUsd),
    feeUsd: Number(feeUsd),
    grossKrw,
    feeKrw,
    unlockToken,
    emailHash: email ? crypto.createHash('sha256').update(email.toLowerCase()).digest('hex').slice(0, 16) : null,
  };

  fs.appendFileSync(ordersPath, JSON.stringify(record) + '\n', 'utf8');

  return {
    duplicate: false,
    record,
    hqLedgerEntry: {
      category: 'sale',
      amount_krw: grossKrw,
      memo: `${normalizedSku} order=${providerOrderId} ($${Number(grossUsd).toFixed(2)})`,
    },
  };
}
