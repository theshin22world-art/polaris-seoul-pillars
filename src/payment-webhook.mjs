// Cryptographic Payment Webhook Verifier & Idempotent Order Fulfillment Module
// Uses pure Node.js node:crypto (HMAC-SHA256 timing-safe verification) for Stripe / LemonSqueezy / PG webhooks.
// Ensures RULES.md Section 4 compliance: every confirmed order carries [GEMINI] product tag and idempotency key.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildGumroadCheckoutUrl, parseGumroadPing } from './gumroad-edge.mjs';

export { buildGumroadCheckoutUrl, parseGumroadPing };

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
          const row = JSON.parse(line);
          return row.providerOrderId === providerOrderId || row.paypalCaptureId === providerOrderId;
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

/**
 * Verifies a PayPal Webhook event via PayPal REST v1 /v1/notifications/verify-webhook-signature
 * when PAYPAL_WEBHOOK_ID, PAYPAL_CLIENT_ID, and PAYPAL_CLIENT_SECRET are configured.
 */
export async function verifyPayPalWebhookSignature({ headers = {}, eventBody = {}, env = {} }) {
  const clientId = String(env.PAYPAL_CLIENT_ID || '').trim();
  const clientSecret = String(env.PAYPAL_CLIENT_SECRET || '').trim();
  const webhookId = String(env.PAYPAL_WEBHOOK_ID || '').trim();
  const mode = String(env.PAYPAL_MODE || 'live').trim().toLowerCase() === 'sandbox' ? 'sandbox' : 'live';
  const baseUrl = mode === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';

  if (!webhookId || !clientId || !clientSecret) {
    return { verified: false, skipped: true };
  }

  const getHdr = (key) => {
    const low = key.toLowerCase();
    if (typeof headers.get === 'function') return String(headers.get(key) || headers.get(low) || '').trim();
    for (const [k, v] of Object.entries(headers)) {
      if (k.toLowerCase() === low) return Array.isArray(v) ? String(v[0] || '').trim() : String(v || '').trim();
    }
    return '';
  };

  const authAlgo = getHdr('paypal-auth-algo');
  const certUrl = getHdr('paypal-cert-url');
  const transmissionId = getHdr('paypal-transmission-id');
  const transmissionSig = getHdr('paypal-transmission-sig');
  const transmissionTime = getHdr('paypal-transmission-time');

  if (!authAlgo || !certUrl || !transmissionId || !transmissionSig || !transmissionTime) {
    return { verified: false, skipped: false, error: 'Missing PayPal transmission signature headers' };
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`, 'utf8').toString('base64');
  const tokResp = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: 'grant_type=client_credentials',
  });
  const tokData = await tokResp.json().catch(() => ({}));
  if (!tokResp.ok || !tokData.access_token) {
    return { verified: false, skipped: false, error: 'PayPal OAuth token exchange failed' };
  }

  const verifyResp = await fetch(`${baseUrl}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tokData.access_token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      auth_algo: authAlgo,
      cert_url: certUrl,
      transmission_id: transmissionId,
      transmission_sig: transmissionSig,
      transmission_time: transmissionTime,
      webhook_id: webhookId,
      webhook_event: eventBody,
    }),
  });
  const verifyData = await verifyResp.json().catch(() => ({}));
  return {
    verified: verifyResp.ok && verifyData.verification_status === 'SUCCESS',
    skipped: false,
    status: verifyData.verification_status || 'FAILURE',
  };
}
