// Pure Web-Standard Gumroad URL & Ping Helpers (Zero Node.js dependencies for Cloudflare Workers & Pages Edge)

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
