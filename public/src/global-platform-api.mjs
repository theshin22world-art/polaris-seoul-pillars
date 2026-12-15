// ============================================================================
// GLOBAL PLATFORM API: Localized Member, Auth, Coupon Wallet, PayPal/Local PG
// Instant-Unlock Checkout & Report Vault Persistence Module
// Zero external dependencies; delegates cleanly from server.mjs in 1 line.
// ============================================================================

import { calculateSaju, CITY_PRESETS } from './saju-engine.mjs';

let nodeFs = null;
let nodePath = null;
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
  Promise.all([import('node:fs'), import('node:path')])
    .then(([f, p]) => {
      nodeFs = f.default || f;
      nodePath = p.default || p;
    })
    .catch(() => {});
}

function randomHex(byteLen = 4) {
  const arr = new Uint8Array(byteLen);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < byteLen; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

const SUPPORTED_LOCALES = new Set(['en', 'id', 'ja', 'ko']);

const STEM_LABELS = {
  甲: { ko: '갑목(甲木)', en: 'Yang Wood (甲木)', id: 'Kayu Yang (甲木)', ja: '甲木 (きのえ)' },
  乙: { ko: '을목(乙木)', en: 'Yin Wood (乙木)', id: 'Kayu Yin (乙木)', ja: '乙木 (きのと)' },
  丙: { ko: '병화(丙火)', en: 'Yang Fire (丙火)', id: 'Api Yang (丙火)', ja: '丙火 (ひのえ)' },
  丁: { ko: '정화(丁火)', en: 'Yin Fire (丁火)', id: 'Api Yin (丁火)', ja: '丁火 (ひのと)' },
  戊: { ko: '무토(戊土)', en: 'Yang Earth (戊土)', id: 'Tanah Yang (戊土)', ja: '戊土 (つちのえ)' },
  己: { ko: '기토(己土)', en: 'Yin Earth (己土)', id: 'Tanah Yin (己土)', ja: '己土 (つちのと)' },
  庚: { ko: '경금(庚金)', en: 'Yang Metal (庚金)', id: 'Logam Yang (庚金)', ja: '庚金 (かのえ)' },
  辛: { ko: '신금(辛金)', en: 'Yin Metal (辛金)', id: 'Logam Yin (辛金)', ja: '辛金 (かのと)' },
  壬: { ko: '임수(壬水)', en: 'Yang Water (壬水)', id: 'Air Yang (壬水)', ja: '壬水 (みずのえ)' },
  癸: { ko: '계수(癸水)', en: 'Yin Water (癸水)', id: 'Air Yin (癸水)', ja: '癸水 (みずのと)' },
};

export const MARKET_CONFIGS = {
  en: {
    locale: 'en',
    regionLabel: 'United States / Global',
    flag: '🇺🇸',
    merchantName: 'Soul by Seoul · ViBiVi Science Lab',
    currency: 'USD',
    currencySymbol: '$',
    decimals: 2,
    defaultCityKey: 'NEW_YORK',
    defaultTimezone: 'America/New_York',
    socialProviders: [
      { id: 'google', label: 'Continue with Google' },
      { id: 'apple', label: 'Continue with Apple' },
      { id: 'email', label: 'Continue with Email' },
    ],
    demoButtonLabel: '1-Click Demo Member: Emma (US)',
    pricing: {
      single: {
        tier: 'single',
        sku: 'GP-EN-SINGLE-1790',
        name: 'Single Full Reading (Instant Unlock)',
        subtitle: 'Complete personalized Four Pillars & Red-Thread Dossier',
        price: 17.90,
        origPrice: 29.00,
        display: '$17.90',
        origDisplay: '$29.00',
        usdApprox: 'USD 17.90',
      },
      bundle: {
        tier: 'bundle',
        sku: 'GP-EN-BUNDLE-2690',
        name: 'Complete Destiny Bundle (All Readings)',
        subtitle: 'Love & Red-Thread + Life Destiny + Reunion & 2027 Timing Pass',
        badge: 'MOST POPULAR · BEST VALUE',
        price: 26.90,
        origPrice: 54.00,
        display: '$26.90',
        origDisplay: '$54.00',
        usdApprox: 'USD 26.90',
      },
    },
    gateways: [
      {
        id: 'paypal',
        name: 'PayPal Express',
        subtitle: 'ViBiVi Science Lab · PayPal Business (Instant Unlock)',
        badge: 'PRIMARY',
        isPayPal: true,
      },
      {
        id: 'card',
        name: 'Credit / Debit Card',
        subtitle: 'Visa · Mastercard · Amex (256-bit SSL)',
        badge: 'INSTANT',
        isPayPal: false,
      },
      {
        id: 'apple_google_pay',
        name: 'Apple Pay / Google Pay',
        subtitle: 'One-Touch Express Wallet',
        badge: 'FAST',
        isPayPal: false,
      },
    ],
    couponsCatalog: [
      {
        code: 'WELCOME3',
        title: '$3.00 OFF First Reading',
        description: 'Auto-applied to Single Reading or Complete Bundle',
        discountAmount: 3.00,
        currency: 'USD',
        displayDiscount: '-$3.00',
        minTier: 'any',
        reusableWelcome: true,
      },
      {
        code: 'BUNDLE5',
        title: '$5.00 OFF Complete Bundle',
        description: 'Exclusive $5.00 savings on Complete Destiny Bundle ($26.90 down to $21.90)',
        discountAmount: 5.00,
        currency: 'USD',
        displayDiscount: '-$5.00',
        minTier: 'bundle',
        reusableWelcome: false,
      },
    ],
    complianceNote:
      'Soul by Seoul (soulbyseoul.com) · For entertainment and self-reflection purposes only · 7-day unread refund policy · ViBiVi Science Lab',
  },

  id: {
    locale: 'id',
    regionLabel: 'Indonesia (WIB)',
    flag: '🇮🇩',
    merchantName: 'Soul by Seoul · ViBiVi Science Lab',
    currency: 'IDR',
    currencySymbol: 'Rp ',
    decimals: 0,
    defaultCityKey: 'JAKARTA',
    defaultTimezone: 'Asia/Jakarta',
    socialProviders: [
      { id: 'google', label: 'Masuk dengan Google' },
      { id: 'whatsapp', label: 'Masuk via WhatsApp OTP' },
      { id: 'apple', label: 'Masuk dengan Apple' },
    ],
    demoButtonLabel: 'Demo 1-Klik: Nadia (ID)',
    pricing: {
      single: {
        tier: 'single',
        sku: 'GP-ID-SINGLE-149000',
        name: 'Bacaan Lengkap Tunggal (Buka Instan)',
        subtitle: 'Takdir Cinta & Analisis Karakter Saju Korea Lengkap',
        price: 149000,
        origPrice: 249000,
        display: 'Rp 149.000',
        origDisplay: 'Rp 249.000',
        usdApprox: 'IDR 149.000',
      },
      bundle: {
        tier: 'bundle',
        sku: 'GP-ID-BUNDLE-219000',
        name: 'Paket Takdir Lengkap (Semua Bacaan)',
        subtitle: 'Takdir Cinta & Pernikahan + Saju 10 Bab + Balikan Mantan & Kalender 2027',
        badge: 'PALING POPULER · HEMAT TERBAIK',
        price: 219000,
        origPrice: 449000,
        display: 'Rp 219.000',
        origDisplay: 'Rp 449.000',
        usdApprox: 'IDR 219.000',
      },
    },
    gateways: [
      {
        id: 'qris',
        name: 'QRIS Instan (Semua Bank & E-Wallet)',
        subtitle: 'BCA · Mandiri · BRI · GoPay · OVO · DANA · ShopeePay (Buka 0,5 Detik)',
        badge: 'POPULER ID',
        isPayPal: false,
      },
      {
        id: 'ewallet_id',
        name: 'GoPay / OVO / DANA / ShopeePay',
        subtitle: 'Konfirmasi Otomatis Instan di Layar',
        badge: 'INSTAN',
        isPayPal: false,
      },
      {
        id: 'card',
        name: 'Visa / Mastercard',
        subtitle: 'Kartu Debit & Kredit Lokal maupun Internasional',
        badge: 'SSL',
        isPayPal: false,
      },
      {
        id: 'paypal',
        name: 'PayPal',
        subtitle: 'ViBiVi Science Lab · PayPal Business',
        badge: 'GLOBAL',
        isPayPal: true,
      },
    ],
    couponsCatalog: [
      {
        code: 'WELCOME20K',
        title: 'Diskon Member Baru Rp 20.000',
        description: 'Otomatis memotong harga bacaan pertama kamu',
        discountAmount: 20000,
        currency: 'IDR',
        displayDiscount: '-Rp 20.000',
        minTier: 'any',
        reusableWelcome: true,
      },
      {
        code: 'BUNDLE35K',
        title: 'Diskon Paket Lengkap Rp 35.000',
        description: 'Hemat Rp 35.000 untuk Paket Takdir Lengkap (Rp 219.000 jadi Rp 184.000)',
        discountAmount: 35000,
        currency: 'IDR',
        displayDiscount: '-Rp 35.000',
        minTier: 'bundle',
        reusableWelcome: false,
      },
    ],
    complianceNote:
      'Soul by Seoul (soulbyseoul.com) · Khusus untuk hiburan dan refleksi diri · Jaminan pengembalian dana 7 hari (belum dibaca) · ViBiVi Science Lab',
  },

  ja: {
    locale: 'ja',
    regionLabel: 'Japan (日本)',
    flag: '🇯🇵',
    merchantName: 'Soul by Seoul · ViBiVi Science Lab',
    currency: 'JPY',
    currencySymbol: '¥',
    decimals: 0,
    defaultCityKey: 'TOKYO',
    defaultTimezone: 'Asia/Tokyo',
    socialProviders: [
      { id: 'line', label: 'LINEでかんたんログイン' },
      { id: 'google', label: 'Googleでログイン' },
      { id: 'apple', label: 'Appleでログイン' },
    ],
    demoButtonLabel: '1-Click Demo: 佐藤美咲 (JP)',
    pricing: {
      single: {
        tier: 'single',
        sku: 'GP-JA-SINGLE-2680',
        name: '単体フル鑑定書（即時アンロック）',
        subtitle: '韓国正統四柱推命・赤い糸＆運命時期の完全鑑定書',
        price: 2680,
        origPrice: 4400,
        display: '¥2,680',
        origDisplay: '¥4,400',
        usdApprox: '≈ USD 17.90',
      },
      bundle: {
        tier: 'bundle',
        sku: 'GP-JA-BUNDLE-3980',
        name: '完全運命バンドル（全鑑定フルパック）',
        subtitle: '恋愛・結婚＋総合運10章＋復縁・2027年精密カレンダー',
        badge: '一番人気 · BEST VALUE',
        price: 3980,
        origPrice: 7900,
        display: '¥3,980',
        origDisplay: '¥7,900',
        usdApprox: '≈ USD 26.90',
      },
    },
    gateways: [
      {
        id: 'paypal',
        name: 'PayPal',
        subtitle: 'ViBiVi Science Lab · PayPal Business（買い手保護）',
        badge: 'PRIMARY',
        isPayPal: true,
      },
      {
        id: 'paypay',
        name: 'PayPay (ペイペイ)',
        subtitle: '残高・クレジット即時決済（0.5秒自動解放）',
        badge: '人気 No.1',
        isPayPal: false,
      },
      {
        id: 'card_jp',
        name: 'クレジットカード',
        subtitle: 'JCB · Visa · Mastercard · Amex',
        badge: '即時',
        isPayPal: false,
      },
      {
        id: 'apple_pay',
        name: 'Apple Pay',
        subtitle: 'ワンタッチ決済',
        badge: 'FAST',
        isPayPal: false,
      },
    ],
    couponsCatalog: [
      {
        code: 'WELCOME400',
        title: '初回登録 ¥400 OFF クーポン',
        description: '単体鑑定・完全パックどちらにも自動適用',
        discountAmount: 400,
        currency: 'JPY',
        displayDiscount: '-¥400',
        minTier: 'any',
        reusableWelcome: true,
      },
      {
        code: 'BUNDLE600',
        title: '完全パック ¥600 OFF',
        description: '完全運命バンドル専用特別割引（¥3,980 から ¥3,380）',
        discountAmount: 600,
        currency: 'JPY',
        displayDiscount: '-¥600',
        minTier: 'bundle',
        reusableWelcome: false,
      },
    ],
    complianceNote:
      'Soul by Seoul (soulbyseoul.com) · エンターテインメントおよび自己省察を目的としています · 未閲覧7日間返金保証 · ViBiVi Science Lab',
  },

  ko: {
    locale: 'ko',
    regionLabel: '대한민국 (Korea)',
    flag: '🇰🇷',
    merchantName: 'Soul by Seoul · ViBiVi Science Lab',
    currency: 'KRW',
    currencySymbol: '₩',
    decimals: 0,
    defaultCityKey: 'SEOUL',
    defaultTimezone: 'Asia/Seoul',
    socialProviders: [
      { id: 'kakao', label: '카카오 3초 로그인' },
      { id: 'google', label: 'Google로 계속하기' },
      { id: 'email', label: '이메일로 시작하기' },
    ],
    demoButtonLabel: '1-Click 데모: 전서연 (KR)',
    pricing: {
      single: {
        tier: 'single',
        sku: 'GP-KO-SINGLE-35900',
        name: '단품 전권 리포트 (결제 즉시 열람)',
        subtitle: '사주 원국·대운·연애 시기 정밀 완본 리포트 (33,900원~38,900원)',
        price: 35900,
        origPrice: 59000,
        display: '35,900원',
        origDisplay: '59,000원',
        usdApprox: 'KRW Native',
      },
      bundle: {
        tier: 'bundle',
        sku: 'GP-KO-BUNDLE-56900',
        name: '평생 운명 종합 패키지 (베스트)',
        subtitle: '정통사주 10챕터 + 직설 연애·궁합 + 재회·재물 대운 통합권 (52,900원~60,900원)',
        badge: '인기 1위 · BEST VALUE',
        price: 56900,
        origPrice: 118000,
        display: '56,900원',
        origDisplay: '118,000원',
        usdApprox: 'KRW Bundle',
      },
    },
    gateways: [
      {
        id: 'kakaopay',
        name: '카카오페이',
        subtitle: '카카오머니 · 간편카드 0.5초 즉시 해금',
        badge: '인기',
        isPayPal: false,
      },
      {
        id: 'tosspay',
        name: '토스페이',
        subtitle: '토스 간편결제 즉시 열람',
        badge: '간편',
        isPayPal: false,
      },
      {
        id: 'card_kr',
        name: '신용·체크카드',
        subtitle: '국내 전 카드사 즉시 결제',
        badge: '카드',
        isPayPal: false,
      },
      {
        id: 'paypal',
        name: 'PayPal 해외결제',
        subtitle: 'ViBiVi Science Lab · 해외 거주자 PayPal 결제',
        badge: 'GLOBAL',
        isPayPal: true,
      },
    ],
    couponsCatalog: [
      {
        code: 'YONG2000',
        title: '첫 가입 2,000원 즉시 할인',
        description: 'MZ 법사 · 세라 연애사주 · 재회사주 결제 시 즉시 차감',
        discountAmount: 2000,
        currency: 'KRW',
        displayDiscount: '-2,000원',
        minTier: 'any',
        reusableWelcome: true,
      },
      {
        code: 'VIP5000',
        title: '재구매·패키지 5,000원 할인',
        description: '종합 패키지 선택 시 5,000원 추가 즉시 할인',
        discountAmount: 5000,
        currency: 'KRW',
        displayDiscount: '-5,000원',
        minTier: 'bundle',
        reusableWelcome: false,
      },
    ],
    complianceNote:
      '본 운세·명리 리포트는 자기 성찰 및 엔터테인먼트 참고용이며, 미열람 시 7일 이내 환불이 보장됩니다.',
  },
};

function normalizeLocale(raw) {
  const clean = String(raw || 'ko').trim().toLowerCase();
  if (clean.startsWith('en')) return 'en';
  if (
    clean === 'id' ||
    clean.startsWith('id-') ||
    clean.startsWith('id_') ||
    clean === 'in' ||
    clean.startsWith('ms') ||
    clean.startsWith('my')
  ) {
    return 'id';
  }
  if (clean.startsWith('ja') || clean.startsWith('jp')) return 'ja';
  if (SUPPORTED_LOCALES.has(clean)) return clean;
  return 'ko';
}

export function formatCurrencyAmount(amount, currency = 'USD', locale = 'en') {
  const num = Number(amount) || 0;
  if (currency === 'KRW') return `${Math.round(num).toLocaleString('ko-KR')}원`;
  if (currency === 'JPY') return `¥${Math.round(num).toLocaleString('ja-JP')}`;
  if (currency === 'IDR') {
    const dotted = String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp ${dotted}`;
  }
  return `$${num.toFixed(2)}`;
}

export function resolvePayPalEnvConfig(env = {}) {
  const safeEnv = env && typeof env === 'object' ? env : {};
  const clientId = String(safeEnv.PAYPAL_CLIENT_ID || '').trim();
  const clientSecret = String(safeEnv.PAYPAL_CLIENT_SECRET || '').trim();
  const mode = String(safeEnv.PAYPAL_MODE || 'live').trim().toLowerCase() === 'sandbox' ? 'sandbox' : 'live';
  const webhookId = String(safeEnv.PAYPAL_WEBHOOK_ID || '').trim();
  const merchantEmail = String(safeEnv.PAYPAL_MERCHANT_EMAIL || 'theshin22world@gmail.com').trim();
  const baseUrl = mode === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';
  const liveEnabled = Boolean(clientId && clientSecret);
  return {
    clientId,
    clientSecret,
    mode,
    webhookId,
    merchantEmail,
    baseUrl,
    liveEnabled,
  };
}

export function buildPublicPayPalBootstrap(env = {}) {
  const cfg = resolvePayPalEnvConfig(env);
  return {
    liveEnabled: cfg.liveEnabled,
    clientId: cfg.clientId || null,
    mode: cfg.mode,
    merchantEmail: cfg.merchantEmail,
  };
}

export function computePayPalSettlement(finalAmount, marketCurrency = 'USD') {
  const cur = String(marketCurrency || 'USD').trim().toUpperCase();
  const rawNum = Math.max(0, Number(finalAmount) || 0);

  if (cur === 'JPY') {
    const jpyInt = Math.max(100, Math.round(rawNum));
    return {
      currency: 'JPY',
      valueStr: String(jpyInt),
      numeric: jpyInt,
      converted: false,
    };
  }

  if (cur === 'IDR') {
    const usd = Math.max(1.0, Number((rawNum / 15800).toFixed(2)));
    return {
      currency: 'USD',
      valueStr: usd.toFixed(2),
      numeric: usd,
      converted: true,
      fxRate: 15800,
      sourceCurrency: 'IDR',
      sourceAmount: Math.round(rawNum),
      fxNote: `PayPal Global settles IDR in USD ($${usd.toFixed(2)} USD)`,
    };
  }

  if (cur === 'KRW') {
    const usd = Math.max(1.0, Number((rawNum / 1380).toFixed(2)));
    return {
      currency: 'USD',
      valueStr: usd.toFixed(2),
      numeric: usd,
      converted: true,
      fxRate: 1380,
      sourceCurrency: 'KRW',
      sourceAmount: Math.round(rawNum),
      fxNote: `PayPal Global settles KRW in USD ($${usd.toFixed(2)} USD)`,
    };
  }

  const usdExact = Number(rawNum.toFixed(2));
  return {
    currency: 'USD',
    valueStr: rawNum.toFixed(2),
    numeric: usdExact,
    converted: false,
  };
}

function encodePayPalBasicAuth(clientId, clientSecret) {
  const credentials = `${clientId}:${clientSecret}`;
  if (typeof globalThis.btoa === 'function') {
    return globalThis.btoa(credentials);
  }
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(credentials, 'utf8').toString('base64');
  }
  throw new Error('Base64 encoder unavailable in current runtime');
}

export async function getPayPalAccessToken(baseUrl, clientId, clientSecret) {
  const resp = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${encodePayPalBasicAuth(clientId, clientSecret)}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: 'grant_type=client_credentials',
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || `PayPal OAuth token request failed (HTTP ${resp.status})`);
  }
  return data.access_token;
}

function parseBirthParts(birthDateStr = '1997-05-15', birthHourStr = '14:00') {
  const m = String(birthDateStr || '1997-05-15').match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
  const year = m ? Number(m[1]) : 1997;
  const month = m ? Number(m[2]) : 5;
  const day = m ? Number(m[3]) : 15;

  const rawHr = String(birthHourStr ?? '14:00').trim();
  if (!rawHr || rawHr === 'unknown') {
    return { year, month, day, hour: 12, minute: 0, birthTimeKnown: false, normalizedTime: 'unknown' };
  }
  const hm = rawHr.match(/^(\d{1,2})(?::(\d{1,2}))?/);
  const hour = hm ? Math.min(23, Math.max(0, Number(hm[1]))) : 14;
  const minute = hm && hm[2] !== undefined ? Math.min(59, Math.max(0, Number(hm[2]))) : 0;
  const normalizedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  return { year, month, day, hour, minute, birthTimeKnown: true, normalizedTime };
}

function computeMemberChartSummary(birthDate, birthHour, cityKey = 'SEOUL', locale = 'ko') {
  const safeCity = CITY_PRESETS[cityKey] ? cityKey : MARKET_CONFIGS[locale]?.defaultCityKey || 'SEOUL';
  const parts = parseBirthParts(birthDate, birthHour);
  const chart = calculateSaju({
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    birthTimeKnown: parts.birthTimeKnown,
    cityKey: safeCity,
  });

  const dayStem = chart.pillars.day.stem;
  const stemHanja = dayStem.hanja;
  const stemLabels = STEM_LABELS[stemHanja] || STEM_LABELS['丁'];
  const rawEl = chart.elements || { Wood: 1, Fire: 3, Earth: 2, Metal: 1, Water: 1 };
  const counts = {
    Wood: Math.round(rawEl.Wood || 0),
    Fire: Math.round(rawEl.Fire || 0),
    Earth: Math.round(rawEl.Earth || 0),
    Metal: Math.round(rawEl.Metal || 0),
    Water: Math.round(rawEl.Water || 0),
  };

  return {
    cityKey: safeCity,
    cityLabel: CITY_PRESETS[safeCity].label,
    timezone: CITY_PRESETS[safeCity].tz,
    stemHanja,
    dayElement: dayStem.element,
    dayPillarHanja: chart.pillars.day.hanja,
    dayPillarKo: chart.pillars.day.ko,
    dayMasterLabel: stemLabels[locale] || stemLabels.en,
    dayMasterLabels: stemLabels,
    pillars: {
      year: chart.pillars.year.hanja,
      month: chart.pillars.month.hanja,
      day: chart.pillars.day.hanja,
      hour: parts.birthTimeKnown && chart.pillars.hour ? chart.pillars.hour.hanja : '-',
    },
    elementCounts: counts,
    ohengTextKo: `목${counts.Wood || 0} · 화${counts.Fire || 0} · 토${counts.Earth || 0} · 금${counts.Metal || 0} · 수${counts.Water || 0}`,
    ohengTextGlobal: `Wood ${counts.Wood || 0} · Fire ${counts.Fire || 0} · Earth ${counts.Earth || 0} · Metal ${counts.Metal || 0} · Water ${counts.Water || 0}`,
  };
}

function buildInitialSeedDatabase() {
  const presets = [
    {
      locale: 'en',
      memberId: 'mem_preset_en',
      sessionId: 'sess_preset_en',
      name: 'Emma Collins',
      email: 'emma.collins@gmail.com',
      phone: '+1 (212) 555-0194',
      provider: 'paypal_google',
      providerBadge: 'Google · PayPal Verified',
      birthDate: '1997-08-24',
      birthHour: '19:30',
      calendarType: 'solar',
      gender: 'female',
      cityKey: 'NEW_YORK',
      marketingOptIn: true,
      savedPaymentMethods: [
        {
          id: 'pm_en_pp',
          type: 'PayPal',
          label: 'PayPal (emma.collins@gmail.com)',
          detail: 'Primary · Instant Express Checkout',
          isDefault: true,
        },
        {
          id: 'pm_en_visa',
          type: 'Visa',
          label: 'Visa •••• 4821',
          detail: 'Expires 09/28 · New York, NY',
          isDefault: false,
        },
      ],
      sampleOrder: {
        orderId: 'GEM-PP-20260418-EN01',
        paypalCaptureId: 'PAYPAL-CAP-89X41209US',
        locale: 'en',
        botId: 'sera-love',
        sku: 'GP-EN-SINGLE-1790',
        tier: 'single',
        title: "Sera's Midnight Love & Red-Thread Dossier (13 Chapters)",
        paymentMethod: 'PayPal Express',
        merchant: 'Soul by Seoul · ViBiVi Science Lab',
        buyerName: 'Emma Collins',
        buyerEmail: 'emma.collins@gmail.com',
        birthSummary: '1997-08-24 19:30 (America/New_York)',
        subtotal: 17.90,
        discount: 3.00,
        finalAmount: 14.90,
        currency: 'USD',
        displayFinalAmount: '$14.90',
        couponCode: 'WELCOME3',
        status: 'CAPTURED',
        unlockToken: 'GEM-SP_GEM-PP-20260418-EN01',
        reportUrl: '/sera.html?unlocked=1',
        createdAt: '2026-04-18T02:14:00.000Z',
      },
      vaultItems: [
        {
          botId: 'sera-love',
          title: "Sera's Midnight Love & Red-Thread Dossier",
          status: 'UNLOCKED · CAPTURED',
          orderId: 'GEM-PP-20260418-EN01',
          url: '/sera.html?unlocked=1',
          thumb: '/assets/sera/hero_match.jpg',
          unlockedAt: '2026-04-18T02:14:00.000Z',
        },
      ],
    },
    {
      locale: 'id',
      memberId: 'mem_preset_id',
      sessionId: 'sess_preset_id',
      name: 'Nadia Putri Wijaya',
      email: 'nadia.putri@gmail.com',
      phone: '+62 812-8492-3310',
      provider: 'whatsapp_google',
      providerBadge: 'Google · WhatsApp Verified',
      birthDate: '1999-03-12',
      birthHour: '11:15',
      calendarType: 'solar',
      gender: 'female',
      cityKey: 'JAKARTA',
      marketingOptIn: true,
      savedPaymentMethods: [
        {
          id: 'pm_id_qris',
          type: 'QRIS',
          label: 'QRIS · GoPay (+62 812-8492-3310)',
          detail: 'Utama · Konfirmasi Instan WIB',
          isDefault: true,
        },
        {
          id: 'pm_id_ewallet',
          type: 'OVO / DANA',
          label: 'OVO · DANA · ShopeePay',
          detail: 'Jakarta Selatan, ID',
          isDefault: false,
        },
        {
          id: 'pm_id_pp',
          type: 'PayPal',
          label: 'PayPal (nadia.putri@gmail.com)',
          detail: 'ViBiVi Global',
          isDefault: false,
        },
      ],
      sampleOrder: {
        orderId: 'GEM-PP-20260418-ID01',
        paypalCaptureId: 'QRIS-CAP-77J49201ID',
        locale: 'id',
        botId: 'sera-love',
        sku: 'GP-ID-SINGLE-149000',
        tier: 'single',
        title: 'Takdir Cinta & Benang Merah Sera (13 Bab Lengkap)',
        paymentMethod: 'QRIS · GoPay',
        merchant: 'Soul by Seoul · ViBiVi Science Lab',
        buyerName: 'Nadia Putri Wijaya',
        buyerEmail: 'nadia.putri@gmail.com',
        birthSummary: '1999-03-12 11:15 (Asia/Jakarta)',
        subtotal: 149000,
        discount: 20000,
        finalAmount: 129000,
        currency: 'IDR',
        displayFinalAmount: 'Rp 129.000',
        couponCode: 'WELCOME20K',
        status: 'CAPTURED',
        unlockToken: 'GEM-SP_GEM-PP-20260418-ID01',
        reportUrl: '/sera.html?unlocked=1',
        createdAt: '2026-04-18T03:20:00.000Z',
      },
      vaultItems: [
        {
          botId: 'sera-love',
          title: 'Takdir Cinta & Benang Merah Sera',
          status: 'TERBUKA PENUH',
          orderId: 'GEM-PP-20260418-ID01',
          url: '/sera.html?unlocked=1',
          thumb: '/assets/sera/hero_match.jpg',
          unlockedAt: '2026-04-18T03:20:00.000Z',
        },
      ],
    },
    {
      locale: 'ja',
      memberId: 'mem_preset_ja',
      sessionId: 'sess_preset_ja',
      name: '佐藤 美咲',
      nameRoman: 'Misaki Sato',
      email: 'misaki.sato@line.jp',
      phone: '090-4821-7710',
      provider: 'line',
      providerBadge: 'LINE公式連携済み',
      birthDate: '1996-11-05',
      birthHour: '21:00',
      calendarType: 'solar',
      gender: 'female',
      cityKey: 'TOKYO',
      marketingOptIn: true,
      savedPaymentMethods: [
        {
          id: 'pm_ja_paypay',
          type: 'PayPay',
          label: 'PayPay (ペイペイ · misaki.sato)',
          detail: 'メイン決済 · ワンタップ承認',
          isDefault: true,
        },
        {
          id: 'pm_ja_jcb',
          type: 'JCB',
          label: 'JCB •••• 7710',
          detail: '有効期限 11/29 · 東京',
          isDefault: false,
        },
        {
          id: 'pm_ja_pp',
          type: 'PayPal',
          label: 'PayPal (misaki.sato@line.jp)',
          detail: '買い手保護対象',
          isDefault: false,
        },
      ],
      sampleOrder: {
        orderId: 'GEM-PP-20260418-JA01',
        paypalCaptureId: 'PAYPAL-CAP-55J30192JP',
        locale: 'ja',
        botId: 'sera-love',
        sku: 'GP-JA-SINGLE-2680',
        tier: 'single',
        title: 'セラの直球恋愛四柱推命・赤い糸完全鑑定書（全13章）',
        paymentMethod: 'PayPay (ペイペイ)',
        merchant: 'Soul by Seoul · ViBiVi Science Lab',
        buyerName: '佐藤 美咲',
        buyerEmail: 'misaki.sato@line.jp',
        birthSummary: '1996-11-05 21:00 (Asia/Tokyo)',
        subtotal: 2680,
        discount: 400,
        finalAmount: 2280,
        currency: 'JPY',
        displayFinalAmount: '¥2,280',
        couponCode: 'WELCOME400',
        status: 'CAPTURED',
        unlockToken: 'GEM-SP_GEM-PP-20260418-JA01',
        reportUrl: '/sera.html?unlocked=1',
        createdAt: '2026-04-18T04:05:00.000Z',
      },
      vaultItems: [
        {
          botId: 'sera-love',
          title: 'セラの直球恋愛四柱推命（全13章）',
          status: '解放済み',
          orderId: 'GEM-PP-20260418-JA01',
          url: '/sera.html?unlocked=1',
          thumb: '/assets/sera/hero_match.jpg',
          unlockedAt: '2026-04-18T04:05:00.000Z',
        },
      ],
    },
    {
      locale: 'ko',
      memberId: 'mem_preset_ko',
      sessionId: 'sess_preset_ko',
      name: '전서연',
      email: 'seoyeon@kakao.com',
      phone: '010-4821-7730',
      provider: 'kakao',
      providerBadge: '카카오 간편로그인 연동',
      birthDate: '1997-05-15',
      birthHour: '14:00',
      calendarType: 'solar',
      gender: 'female',
      cityKey: 'SEOUL',
      marketingOptIn: true,
      savedPaymentMethods: [
        {
          id: 'pm_ko_kakao',
          type: '카카오페이',
          label: '카카오페이 (전서연 · 신한 •••• 4821)',
          detail: '기본 결제수단 · 0.5초 즉시 열람',
          isDefault: true,
        },
        {
          id: 'pm_ko_toss',
          type: '토스페이',
          label: '토스페이 (010-4821-7730)',
          detail: '원터치 생체인증',
          isDefault: false,
        },
      ],
      sampleOrder: {
        orderId: 'GEM-PP-20260418-KO01',
        paypalCaptureId: 'PAYPAL-CAP-99K28410KR',
        locale: 'ko',
        botId: 'mzb-main',
        sku: 'GP-KO-SINGLE-38900',
        tier: 'single',
        title: 'MZ 법사 정통사주 전권 (10챕터 완본)',
        paymentMethod: '카카오페이',
        merchant: 'Soul by Seoul · ViBiVi Science Lab',
        buyerName: '전서연',
        buyerEmail: 'seoyeon@kakao.com',
        birthSummary: '1997-05-15 14:00 (Asia/Seoul)',
        subtotal: 38900,
        discount: 2000,
        finalAmount: 36900,
        currency: 'KRW',
        displayFinalAmount: '36,900원',
        couponCode: 'YONG2000',
        status: 'CAPTURED',
        unlockToken: 'GEM-SP_GEM-PP-20260418-KO01',
        reportUrl: '/bot/880066/result?unlocked=1',
        createdAt: '2026-04-18T01:30:00.000Z',
      },
      vaultItems: [
        {
          botId: 'mzb-main',
          title: 'MZ 법사 정통사주 전권 (10챕터)',
          status: '리포트 완료',
          orderId: 'GEM-PP-20260418-KO01',
          url: '/bot/880066/result?unlocked=1',
          thumb: '/img/eave.webp',
          unlockedAt: '2026-04-18T01:30:00.000Z',
        },
      ],
    },
  ];

  const db = {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    members: {},
    sessions: {},
    couponsByMember: {},
    ordersByMember: {},
    vaultByMember: {},
  };

  for (const p of presets) {
    const chartSummary = computeMemberChartSummary(p.birthDate, p.birthHour, p.cityKey, p.locale);
    const market = MARKET_CONFIGS[p.locale];
    db.members[p.memberId] = {
      memberId: p.memberId,
      isPreset: true,
      locale: p.locale,
      name: p.name,
      nameRoman: p.nameRoman || '',
      email: p.email,
      phone: p.phone,
      provider: p.provider,
      providerBadge: p.providerBadge,
      birthDate: p.birthDate,
      birthHour: p.birthHour,
      calendarType: p.calendarType,
      gender: p.gender,
      cityKey: p.cityKey,
      cityLabel: chartSummary.cityLabel,
      timezone: chartSummary.timezone,
      marketingOptIn: p.marketingOptIn,
      savedPaymentMethods: p.savedPaymentMethods,
      defaultPaymentMethod: p.savedPaymentMethods[0]?.label || market.gateways[0].name,
      chart: chartSummary,
      createdAt: '2026-04-01T00:00:00.000Z',
      updatedAt: '2026-04-18T00:00:00.000Z',
    };

    db.sessions[p.sessionId] = {
      sessionId: p.sessionId,
      memberId: p.memberId,
      locale: p.locale,
      isPresetSession: true,
      createdAt: '2026-04-18T00:00:00.000Z',
    };

    db.couponsByMember[p.memberId] = market.couponsCatalog.map((c) => ({
      ...c,
      status: 'ACTIVE',
      claimedAt: '2026-04-18T00:00:00.000Z',
      usedCount: c.code === p.sampleOrder.couponCode ? 1 : 0,
    }));

    db.ordersByMember[p.memberId] = [p.sampleOrder];

    db.vaultByMember[p.memberId] = {
      unlockedBots: [p.sampleOrder.botId],
      items: p.vaultItems,
    };
  }

  return db;
}

let memoryFallbackDb = null;

function loadPlatformDb(dataDir) {
  try {
    if (!nodeFs || !nodePath || !dataDir) {
      if (!memoryFallbackDb) memoryFallbackDb = buildInitialSeedDatabase();
      return memoryFallbackDb;
    }
    const dbPath = nodePath.join(dataDir, 'platform-db.json');
    if (!nodeFs.existsSync(dataDir)) {
      nodeFs.mkdirSync(dataDir, { recursive: true });
    }
    if (nodeFs.existsSync(dbPath)) {
      const raw = nodeFs.readFileSync(dbPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && parsed.members && parsed.sessions) {
        memoryFallbackDb = parsed;
        return parsed;
      }
    }
    const seeded = buildInitialSeedDatabase();
    nodeFs.writeFileSync(dbPath, JSON.stringify(seeded, null, 2), 'utf8');
    memoryFallbackDb = seeded;
    return seeded;
  } catch {
    if (!memoryFallbackDb) {
      memoryFallbackDb = buildInitialSeedDatabase();
    }
    return memoryFallbackDb;
  }
}

function savePlatformDb(dataDir, db) {
  db.updatedAt = new Date().toISOString();
  memoryFallbackDb = db;
  try {
    if (!nodeFs || !nodePath || !dataDir) return;
    if (!nodeFs.existsSync(dataDir)) {
      nodeFs.mkdirSync(dataDir, { recursive: true });
    }
    const dbPath = nodePath.join(dataDir, 'platform-db.json');
    nodeFs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
  } catch {
    // Graceful in-memory retention on read-only serverless edge containers
  }
}

function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !(typeof Buffer !== 'undefined' && Buffer.isBuffer(req.body))) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(req.body ? JSON.parse(req.body) : {});
    } catch (e) {
      return Promise.reject(e);
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 131072) req.destroy(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function findPromoDefinition(rawCode, locale = 'en') {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return null;

  // Check requested market first, then other markets, then universal promo codes
  const primary = MARKET_CONFIGS[locale]?.couponsCatalog.find((c) => c.code === code);
  if (primary) return { ...primary };

  for (const cfg of Object.values(MARKET_CONFIGS)) {
    const found = cfg.couponsCatalog.find((c) => c.code === code);
    if (found) return { ...found };
  }

  const mkt = MARKET_CONFIGS[locale] || MARKET_CONFIGS.en;
  const universalMap = {
    VIBIVI10: {
      en: { amount: 3.00, disp: '-$3.00', title: 'ViBiVi VIP $3.00 OFF' },
      id: { amount: 25000, disp: '-Rp 25.000', title: 'Diskon VIP ViBiVi Rp 25.000' },
      ja: { amount: 450, disp: '-¥450', title: 'ViBiVi VIP ¥450 OFF クーポン' },
      ko: { amount: 3000, disp: '-3,000원', title: 'ViBiVi 특별 3,000원 할인' },
    },
    PAYPALVIP: {
      en: { amount: 4.00, disp: '-$4.00', title: 'PayPal Express $4.00 Bonus' },
      id: { amount: 30000, disp: '-Rp 30.000', title: 'Bonus QRIS & PayPal Rp 30.000' },
      ja: { amount: 500, disp: '-¥500', title: 'PayPal決済特典 ¥500 OFF' },
      ko: { amount: 4000, disp: '-4,000원', title: 'PayPal 제휴 4,000원 할인' },
    },
  };

  if (universalMap[code]) {
    const u = universalMap[code][locale] || universalMap[code].en;
    return {
      code,
      title: u.title,
      description: 'Special Promotional Coupon',
      discountAmount: u.amount,
      currency: mkt.currency,
      displayDiscount: u.disp,
      minTier: 'any',
      reusableWelcome: false,
    };
  }

  return null;
}

function resolveSessionContext(db, locale, requestedSessionId) {
  const cleanSession = String(requestedSessionId || '').trim();
  if (cleanSession === 'logged_out') {
    return { sessionId: 'logged_out', member: null };
  }

  if (cleanSession && db.sessions[cleanSession]) {
    const sess = db.sessions[cleanSession];
    // If user is on an auto-preset session and switched market tab, seamlessly show the target market's localized preset member
    if (sess.isPresetSession && sess.locale !== locale) {
      const switchedPresetSess = `sess_preset_${locale}`;
      const switchedMemberId = db.sessions[switchedPresetSess]?.memberId || `mem_preset_${locale}`;
      return {
        sessionId: switchedPresetSess,
        member: db.members[switchedMemberId] || null,
      };
    }
    const member = db.members[sess.memberId] || null;
    if (member) {
      return { sessionId: cleanSession, member };
    }
  }

  // Default out-of-the-box: attach market's pre-seeded localized member so personal & payment data are immediately ready
  const fallbackSessionId = `sess_preset_${locale}`;
  const fallbackMemberId = `mem_preset_${locale}`;
  return {
    sessionId: fallbackSessionId,
    member: db.members[fallbackMemberId] || null,
  };
}

function buildMemberStatePayload(db, locale, sessionId, member, env = {}) {
  const marketConfig = MARKET_CONFIGS[locale] || MARKET_CONFIGS.ko;
  const presetMember = db.members[`mem_preset_${locale}`] || null;
  const paypal = buildPublicPayPalBootstrap(env);

  if (!member) {
    return {
      ok: true,
      locale,
      sessionId: 'logged_out',
      paypal,
      marketConfig: {
        ...marketConfig,
        presetPreview: presetMember
          ? {
              name: presetMember.name,
              email: presetMember.email,
              cityLabel: presetMember.cityLabel,
              defaultPaymentMethod: presetMember.defaultPaymentMethod,
            }
          : null,
      },
      member: null,
      coupons: marketConfig.couponsCatalog.map((c) => ({ ...c, status: 'AVAILABLE_ON_SIGNUP' })),
      orders: [],
      vault: { unlockedBots: [], items: [] },
    };
  }

  // Refresh localized dayMasterLabel for current UI locale
  const refreshedChart = {
    ...member.chart,
    dayMasterLabel:
      member.chart?.dayMasterLabels?.[locale] ||
      STEM_LABELS[member.chart?.stemHanja]?.[locale] ||
      member.chart?.dayMasterLabel,
  };

  const coupons = db.couponsByMember[member.memberId] || [];
  const orders = db.ordersByMember[member.memberId] || [];
  const vault = db.vaultByMember[member.memberId] || { unlockedBots: [], items: [] };

  return {
    ok: true,
    locale,
    sessionId,
    paypal,
    marketConfig: {
      ...marketConfig,
      presetPreview: presetMember
        ? {
            name: presetMember.name,
            email: presetMember.email,
            cityLabel: presetMember.cityLabel,
            defaultPaymentMethod: presetMember.defaultPaymentMethod,
          }
        : null,
    },
    member: {
      ...member,
      chart: refreshedChart,
    },
    coupons,
    orders,
    vault,
  };
}

function buildProviderBadge(provider, locale) {
  const p = String(provider || 'email').toLowerCase();
  if (p.includes('kakao')) return '카카오 간편로그인 연동';
  if (p.includes('line')) return 'LINE公式アカウント連携';
  if (p.includes('whatsapp')) return 'WhatsApp OTP Verified';
  if (p.includes('apple')) return 'Apple ID Private Relay';
  if (p.includes('google')) return 'Google Verified Account';
  if (p.includes('paypal')) return 'PayPal Verified Member';
  return locale === 'ko' ? '이메일 정회원' : 'Verified Member';
}

function buildDefaultSavedPaymentMethods(provider, email, phone, locale) {
  const p = String(provider || '').toLowerCase();
  if (locale === 'id') {
    return [
      {
        id: `pm_${randomHex(3)}`,
        type: p.includes('whatsapp') ? 'GoPay' : 'QRIS',
        label: p.includes('whatsapp')
          ? `GoPay · QRIS (${phone || '+62 812-8492-3310'})`
          : 'QRIS Instan (BCA · Mandiri · GoPay · OVO)',
        detail: 'Utama · Buka Instan',
        isDefault: true,
      },
      {
        id: `pm_${randomHex(3)}`,
        type: 'PayPal',
        label: `PayPal (${email})`,
        detail: 'ViBiVi Science Lab Verified',
        isDefault: false,
      },
    ];
  }
  if (locale === 'ja') {
    return [
      {
        id: `pm_${randomHex(3)}`,
        type: 'PayPay',
        label: 'PayPay (ペイペイ残高・クレジット)',
        detail: 'メイン決済 · 即時解放',
        isDefault: true,
      },
      {
        id: `pm_${randomHex(3)}`,
        type: 'PayPal',
        label: `PayPal (${email})`,
        detail: '買い手保護対象',
        isDefault: false,
      },
    ];
  }
  if (locale === 'ko') {
    return [
      {
        id: `pm_${randomHex(3)}`,
        type: '카카오페이',
        label: `카카오페이 (${email})`,
        detail: '기본 간편결제',
        isDefault: true,
      },
    ];
  }
  return [
    {
      id: `pm_${randomHex(3)}`,
      type: 'PayPal',
      label: `PayPal (${email})`,
      detail: 'Primary · Express Buyer Protection',
      isDefault: true,
    },
  ];
}

const processedPayPalWebhookIds = new Set();

function readHeaderCaseInsensitive(headers, targetName) {
  if (!headers) return '';
  const low = String(targetName || '').toLowerCase();
  if (typeof headers.get === 'function') {
    return String(headers.get(targetName) || headers.get(low) || '').trim();
  }
  for (const [k, v] of Object.entries(headers)) {
    if (String(k).toLowerCase() === low) {
      return Array.isArray(v) ? String(v[0] || '').trim() : String(v || '').trim();
    }
  }
  return '';
}

function computeOrderPricingContext(db, member, locale, body = {}) {
  const market = MARKET_CONFIGS[locale];
  const tier = body.tier === 'bundle' ? 'bundle' : 'single';
  const tierConfig = market.pricing[tier];
  const botId = String(body.botId || 'sera-love').trim();
  const sku = String(body.sku || tierConfig.sku).trim();

  let subtotal = Number(tierConfig.price);
  if (locale === 'ko' && Number(body.customSubtotal) >= 9900) {
    subtotal = Math.round(Number(body.customSubtotal));
  }

  const requestedCouponCode = String(body.couponCode || '').trim().toUpperCase();
  const wallet = db.couponsByMember[member.memberId] || [];
  let appliedCoupon = null;

  if (requestedCouponCode && requestedCouponCode !== 'NONE') {
    appliedCoupon =
      wallet.find(
        (c) =>
          c.code === requestedCouponCode &&
          c.status === 'ACTIVE' &&
          c.currency === market.currency &&
          (c.minTier === 'any' || c.minTier === tier)
      ) || null;

    if (!appliedCoupon) {
      const catalogMatch = findPromoDefinition(requestedCouponCode, locale);
      if (
        catalogMatch &&
        catalogMatch.currency === market.currency &&
        (catalogMatch.minTier === 'any' || catalogMatch.minTier === tier)
      ) {
        appliedCoupon = catalogMatch;
      }
    }
  }

  const discount = appliedCoupon ? Math.min(subtotal, Number(appliedCoupon.discountAmount) || 0) : 0;
  const rawFinal = Math.max(0, subtotal - discount);
  const finalAmount = market.decimals === 0 ? Math.round(rawFinal) : Number(rawFinal.toFixed(2));
  const settlement = computePayPalSettlement(finalAmount, market.currency);
  const title = String(body.title || tierConfig.name).trim();

  return {
    market,
    tier,
    tierConfig,
    botId,
    sku,
    subtotal,
    wallet,
    appliedCoupon,
    discount,
    finalAmount,
    settlement,
    title,
  };
}

function resolveDefaultReportUrl(botId, explicitUrl = '') {
  const cleaned = String(explicitUrl || '').trim();
  if (cleaned) return cleaned;
  if (botId.includes('mzb')) return '/bot/880066/result?unlocked=1';
  if (botId.includes('reunion')) return '/bot/880063/result?unlocked=1';
  if (botId.includes('marriage')) return '/bot/880039/result?unlocked=1';
  return '/sera.html?unlocked=1';
}

function fulfillOrderAndUnlockVault({
  db,
  dataDir,
  member,
  locale,
  pricing,
  body,
  orderId,
  paypalCaptureId,
  paypalOrderId = null,
  paymentMethod,
  buyerEmail,
  buyerName,
  liveCaptured = false,
  capturedSettlement = null,
}) {
  const { market, tier, botId, sku, subtotal, wallet, appliedCoupon, discount, finalAmount, settlement, title } = pricing;
  const now = new Date();
  const unlockToken = `GEM-SP_${orderId}`;
  const reportUrl = resolveDefaultReportUrl(botId, body.reportUrl);
  const activeSettlement = capturedSettlement || settlement;

  const order = {
    orderId,
    paypalOrderId: paypalOrderId || null,
    paypalCaptureId,
    liveCaptured: Boolean(liveCaptured),
    locale,
    botId,
    sku,
    tier,
    title,
    paymentMethod,
    merchant: market.merchantName,
    buyerName,
    buyerEmail,
    birthSummary:
      String(body.birthSummary || '').trim() ||
      `${member.birthDate} ${member.birthHour} (${member.timezone})`,
    subtotal,
    discount,
    finalAmount,
    currency: market.currency,
    settlementCurrency: activeSettlement.currency,
    settlementValue: activeSettlement.valueStr,
    settlementConverted: Boolean(activeSettlement.converted),
    displaySubtotal: formatCurrencyAmount(subtotal, market.currency, locale),
    displayDiscount: discount > 0 ? `-${formatCurrencyAmount(discount, market.currency, locale)}` : null,
    displayFinalAmount: formatCurrencyAmount(finalAmount, market.currency, locale),
    couponCode: appliedCoupon ? appliedCoupon.code : null,
    status: 'CAPTURED',
    unlockToken,
    reportUrl,
    spiderAttribution: body.spiderAttribution || null,
    utm: body.utm || null,
    createdAt: now.toISOString(),
  };

  const memberOrders = db.ordersByMember[member.memberId] || [];
  memberOrders.unshift(order);
  db.ordersByMember[member.memberId] = memberOrders;

  if (appliedCoupon) {
    const walletCoupon = wallet.find((c) => c.code === appliedCoupon.code);
    if (walletCoupon) {
      walletCoupon.usedCount = (walletCoupon.usedCount || 0) + 1;
      walletCoupon.lastUsedAt = now.toISOString();
      if (!walletCoupon.reusableWelcome) {
        walletCoupon.status = 'USED';
      }
    }
  }

  const vault = db.vaultByMember[member.memberId] || { unlockedBots: [], items: [] };
  const botsToUnlock =
    tier === 'bundle'
      ? Array.from(new Set([botId, 'sera-love', 'mzb-main', 'reunion-main', 'marriage-destiny']))
      : [botId];

  for (const bId of botsToUnlock) {
    if (!vault.unlockedBots.includes(bId)) {
      vault.unlockedBots.push(bId);
    }
  }

  const thumb = botId.includes('mzb')
    ? '/assets/yongyong/mzb_hero.png'
    : botId.includes('reunion')
    ? '/assets/yongyong/reunion_hero.png'
    : botId.includes('marriage')
    ? '/assets/yongyong/marriage_couple_title.jpg'
    : '/assets/sera/hero_match.jpg';

  vault.items = [
    {
      botId,
      title,
      status:
        locale === 'ko'
          ? '결제 완료 · 즉시 열람'
          : locale === 'ja'
          ? '決済完了 · 解放済み'
          : locale === 'id'
          ? 'LUNAS · TERBUKA PENUH'
          : 'CAPTURED · UNLOCKED',
      orderId,
      paypalCaptureId,
      displayAmount: order.displayFinalAmount,
      url: reportUrl,
      thumb,
      unlockedAt: now.toISOString(),
    },
    ...(vault.items || []).filter((it) => it.orderId !== orderId),
  ].slice(0, 25);

  db.vaultByMember[member.memberId] = vault;
  savePlatformDb(dataDir, db);

  try {
    const usdEquiv =
      activeSettlement.currency === 'USD'
        ? Number(activeSettlement.valueStr)
        : market.currency === 'JPY'
        ? Number((finalAmount / 150).toFixed(2))
        : Number((finalAmount / 1380).toFixed(2));
    if (nodeFs && nodePath && dataDir) {
      nodeFs.appendFileSync(
        nodePath.join(dataDir, 'confirmed-sales.jsonl'),
        JSON.stringify({
          ts: now.toISOString(),
          provider: paymentMethod,
          liveCaptured: Boolean(liveCaptured),
          orderId,
          paypalOrderId: paypalOrderId || null,
          paypalCaptureId,
          providerOrderId: paypalCaptureId,
          locale,
          sku,
          skuTag: `[GEMINI] ${sku}`,
          botId,
          tier,
          currency: market.currency,
          finalAmount,
          settlementCurrency: activeSettlement.currency,
          settlementValue: activeSettlement.valueStr,
          grossUsd: usdEquiv,
          email: buyerEmail,
          spiderAttribution: body.spiderAttribution || null,
          utm: body.utm || null,
        }) + '\n',
        'utf8'
      );
    }
  } catch {
    // Non-blocking ledger append
  }

  return { order, unlockToken, vault, coupons: wallet };
}

export async function handleGlobalPlatformApi(req, res, url, dataDir, env = {}) {
  const isPlatformPath = Boolean(url && url.pathname && url.pathname.startsWith('/api/platform/'));
  const isPayPalWebhookPath = Boolean(url && url.pathname === '/api/webhooks/paypal');
  if (!isPlatformPath && !isPayPalWebhookPath) {
    return false;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return true;
  }

  const db = loadPlatformDb(dataDir);
  const pathname = url.pathname;
  const ppCfg = resolvePayPalEnvConfig(env);

  // 1. GET /api/platform/bootstrap?locale=en|id|ja|ko&sessionId=...
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/api/platform/bootstrap') {
    const locale = normalizeLocale(url.searchParams.get('locale'));
    const requestedSessionId = url.searchParams.get('sessionId') || '';
    const { sessionId, member } = resolveSessionContext(db, locale, requestedSessionId);
    sendJson(res, 200, buildMemberStatePayload(db, locale, sessionId, member, env));
    return true;
  }

  // 2. POST /api/platform/login
  if (req.method === 'POST' && pathname === '/api/platform/login') {
    try {
      const body = await readJsonBody(req);
      const locale = normalizeLocale(body.locale);
      const market = MARKET_CONFIGS[locale];

      if (body.usePreset) {
        const presetMemberId = `mem_preset_${locale}`;
        const presetSessionId = `sess_preset_${locale}`;
        const presetMember = db.members[presetMemberId];
        if (!db.sessions[presetSessionId]) {
          db.sessions[presetSessionId] = {
            sessionId: presetSessionId,
            memberId: presetMemberId,
            locale,
            isPresetSession: true,
            createdAt: new Date().toISOString(),
          };
        }
        // Ensure market welcome & bundle coupons exist in preset wallet
        const existingCodes = new Set((db.couponsByMember[presetMemberId] || []).map((c) => c.code));
        for (const catCoupon of market.couponsCatalog) {
          if (!existingCodes.has(catCoupon.code)) {
            db.couponsByMember[presetMemberId] = db.couponsByMember[presetMemberId] || [];
            db.couponsByMember[presetMemberId].push({
              ...catCoupon,
              status: 'ACTIVE',
              claimedAt: new Date().toISOString(),
              usedCount: 0,
            });
          }
        }
        savePlatformDb(dataDir, db);
        sendJson(res, 200, buildMemberStatePayload(db, locale, presetSessionId, presetMember, env));
        return true;
      }

      const provider = String(body.provider || 'email').trim();
      const rawEmail = String(body.email || '').trim().toLowerCase();
      const fallbackDefaults = {
        en: { name: 'Sophia Bennett', email: 'sophia.bennett@gmail.com', phone: '+1 (310) 555-0148', birth: '1998-04-19', hour: '18:00' },
        id: { name: 'Rania Putri', email: 'rania.putri@gmail.com', phone: '+62 813-2940-8810', birth: '1999-07-22', hour: '13:30' },
        ja: { name: '高橋 結衣', email: 'yui.takahashi@line.jp', phone: '080-3921-4410', birth: '1997-09-14', hour: '20:00' },
        ko: { name: '김민지', email: 'minji.kim@kakao.com', phone: '010-7321-8840', birth: '1998-02-14', hour: '15:00' },
      }[locale];

      const email = rawEmail && rawEmail.includes('@') ? rawEmail : fallbackDefaults.email;
      const name = String(body.name || '').trim() || fallbackDefaults.name.trim();
      const phone = String(body.phone || '').trim() || fallbackDefaults.phone;
      const birthDate = String(body.birthDate || '').trim() || fallbackDefaults.birth;
      const birthHour = String(body.birthHour || '').trim() || fallbackDefaults.hour;
      const gender = body.gender === 'male' ? 'male' : 'female';
      const cityKey = CITY_PRESETS[body.cityKey] ? body.cityKey : market.defaultCityKey;

      // Find existing custom member by email or create new
      let member = Object.values(db.members).find(
        (m) => !m.isPreset && m.email.toLowerCase() === email
      );

      const chart = computeMemberChartSummary(birthDate, birthHour, cityKey, locale);
      const nowIso = new Date().toISOString();

      if (member) {
        member.locale = locale;
        member.name = name || member.name;
        member.phone = phone || member.phone;
        member.provider = provider || member.provider;
        member.providerBadge = buildProviderBadge(provider, locale);
        member.birthDate = birthDate || member.birthDate;
        member.birthHour = birthHour || member.birthHour;
        member.gender = gender || member.gender;
        member.cityKey = chart.cityKey;
        member.cityLabel = chart.cityLabel;
        member.timezone = chart.timezone;
        member.chart = chart;
        member.updatedAt = nowIso;
      } else {
        const memberId = `mem_${locale}_${randomHex(5)}`;
        const savedMethods = buildDefaultSavedPaymentMethods(provider, email, phone, locale);
        member = {
          memberId,
          isPreset: false,
          locale,
          name,
          email,
          phone,
          provider,
          providerBadge: buildProviderBadge(provider, locale),
          birthDate,
          birthHour,
          calendarType: body.calendarType === 'lunar' ? 'lunar' : 'solar',
          gender,
          cityKey: chart.cityKey,
          cityLabel: chart.cityLabel,
          timezone: chart.timezone,
          marketingOptIn: body.marketingOptIn !== false,
          savedPaymentMethods: savedMethods,
          defaultPaymentMethod: savedMethods[0]?.label || market.gateways[0].name,
          chart,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        db.members[memberId] = member;
        db.ordersByMember[memberId] = [];
        db.vaultByMember[memberId] = { unlockedBots: [], items: [] };
      }

      // Automatically grant market coupons (Welcome + Bundle)
      const memberCoupons = db.couponsByMember[member.memberId] || [];
      const existingCodes = new Set(memberCoupons.map((c) => c.code));
      for (const catCoupon of market.couponsCatalog) {
        if (!existingCodes.has(catCoupon.code)) {
          memberCoupons.push({
            ...catCoupon,
            status: 'ACTIVE',
            claimedAt: nowIso,
            usedCount: 0,
          });
        }
      }
      db.couponsByMember[member.memberId] = memberCoupons;

      const sessionId = `sess_${locale}_${randomHex(8)}`;
      db.sessions[sessionId] = {
        sessionId,
        memberId: member.memberId,
        locale,
        isPresetSession: false,
        createdAt: nowIso,
      };

      savePlatformDb(dataDir, db);
      sendJson(res, 200, buildMemberStatePayload(db, locale, sessionId, member, env));
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Login failed' });
      return true;
    }
  }

  // 3. POST /api/platform/logout
  if (req.method === 'POST' && pathname === '/api/platform/logout') {
    try {
      const body = await readJsonBody(req);
      const sessionId = String(body.sessionId || '').trim();
      const locale = normalizeLocale(body.locale);
      if (sessionId && db.sessions[sessionId] && !db.sessions[sessionId].isPresetSession) {
        delete db.sessions[sessionId];
        savePlatformDb(dataDir, db);
      }
      sendJson(res, 200, {
        ...buildMemberStatePayload(db, locale, 'logged_out', null, env),
        signedOut: true,
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Logout failed' });
      return true;
    }
  }

  // 4. POST /api/platform/profile
  if (req.method === 'POST' && pathname === '/api/platform/profile') {
    try {
      const body = await readJsonBody(req);
      const locale = normalizeLocale(body.locale);
      const { sessionId, member } = resolveSessionContext(db, locale, body.sessionId);

      if (!member) {
        sendJson(res, 401, { ok: false, error: 'Please sign in first to update profile.' });
        return true;
      }

      if (body.name !== undefined && String(body.name).trim()) {
        member.name = String(body.name).trim().slice(0, 48);
      }
      if (body.email !== undefined && String(body.email).includes('@')) {
        member.email = String(body.email).trim().slice(0, 80);
      }
      if (body.phone !== undefined) {
        member.phone = String(body.phone).trim().slice(0, 32);
      }
      if (body.birthDate !== undefined && String(body.birthDate).trim()) {
        member.birthDate = String(body.birthDate).trim();
      }
      if (body.birthHour !== undefined && String(body.birthHour).trim()) {
        member.birthHour = String(body.birthHour).trim();
      }
      if (body.calendarType !== undefined) {
        member.calendarType = body.calendarType === 'lunar' ? 'lunar' : 'solar';
      }
      if (body.gender !== undefined) {
        member.gender = body.gender === 'male' ? 'male' : 'female';
      }
      if (body.cityKey !== undefined && CITY_PRESETS[body.cityKey]) {
        member.cityKey = body.cityKey;
      }
      if (body.marketingOptIn !== undefined) {
        member.marketingOptIn = Boolean(body.marketingOptIn);
      }
      if (body.defaultPaymentMethod !== undefined && String(body.defaultPaymentMethod).trim()) {
        member.defaultPaymentMethod = String(body.defaultPaymentMethod).trim();
      }

      member.chart = computeMemberChartSummary(member.birthDate, member.birthHour, member.cityKey, locale);
      member.cityLabel = member.chart.cityLabel;
      member.timezone = member.chart.timezone;
      member.updatedAt = new Date().toISOString();

      savePlatformDb(dataDir, db);
      sendJson(res, 200, buildMemberStatePayload(db, locale, sessionId, member, env));
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Profile update failed' });
      return true;
    }
  }

  // 5. POST /api/platform/coupons/claim
  if (req.method === 'POST' && pathname === '/api/platform/coupons/claim') {
    try {
      const body = await readJsonBody(req);
      const locale = normalizeLocale(body.locale);
      let { sessionId, member } = resolveSessionContext(db, locale, body.sessionId);

      // If guest claims coupon, automatically attach preset session so coupon lands in an active wallet immediately
      if (!member) {
        sessionId = `sess_preset_${locale}`;
        member = db.members[`mem_preset_${locale}`];
      }

      const promo = findPromoDefinition(body.code, locale);
      if (!promo) {
        sendJson(res, 400, {
          ok: false,
          error:
            locale === 'ko'
              ? '유효하지 않은 쿠폰 코드입니다. (예: YONG2000, VIP5000)'
              : locale === 'ja'
              ? '無効なクーポンコードです。(例: WELCOME400, BUNDLE600)'
              : locale === 'id'
              ? 'Kode kupon tidak valid. (Contoh: WELCOME20K, BUNDLE35K)'
              : 'Invalid promo code. Try WELCOME3 or BUNDLE5.',
        });
        return true;
      }

      const wallet = db.couponsByMember[member.memberId] || [];
      const existing = wallet.find((c) => c.code === promo.code);
      let alreadyClaimed = false;

      if (existing) {
        alreadyClaimed = existing.status === 'ACTIVE';
        existing.status = 'ACTIVE';
      } else {
        wallet.unshift({
          ...promo,
          status: 'ACTIVE',
          claimedAt: new Date().toISOString(),
          usedCount: 0,
        });
      }
      db.couponsByMember[member.memberId] = wallet;
      savePlatformDb(dataDir, db);

      sendJson(res, 200, {
        ok: true,
        sessionId,
        coupon: wallet.find((c) => c.code === promo.code),
        coupons: wallet,
        alreadyClaimed,
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Coupon claim failed' });
      return true;
    }
  }

  // 6. POST /api/platform/checkout (Instant Preview / Local PG Checkout)
  if (req.method === 'POST' && pathname === '/api/platform/checkout') {
    try {
      const body = await readJsonBody(req);
      const locale = normalizeLocale(body.locale);
      const market = MARKET_CONFIGS[locale];
      let { sessionId, member } = resolveSessionContext(db, locale, body.sessionId);

      if (!member) {
        sessionId = `sess_preset_${locale}`;
        member = db.members[`mem_preset_${locale}`];
      }

      const pricing = computeOrderPricingContext(db, member, locale, body);
      const now = new Date();
      const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
        now.getUTCDate()
      ).padStart(2, '0')}`;
      const randOrder = randomHex(3).toUpperCase();
      const randCap = randomHex(5).toUpperCase();

      const orderId = `GEM-PP-${ymd}-${randOrder}`;
      const paypalCaptureId = `PAYPAL-CAP-${randCap}`;
      const buyerEmail = String(body.buyerEmail || member.email || '').trim();
      const buyerName = String(body.buyerName || member.name || '').trim();
      const paymentMethod = String(body.paymentMethod || market.gateways[0].name).trim();

      const fulfilled = fulfillOrderAndUnlockVault({
        db,
        dataDir,
        member,
        locale,
        pricing,
        body,
        orderId,
        paypalCaptureId,
        paymentMethod,
        buyerEmail,
        buyerName,
        liveCaptured: false,
      });

      sendJson(res, 200, {
        ok: true,
        sessionId,
        ...fulfilled,
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Checkout capture failed' });
      return true;
    }
  }

  // 7. POST /api/platform/paypal/create-order (Real Live PayPal REST Orders v2)
  if (req.method === 'POST' && pathname === '/api/platform/paypal/create-order') {
    try {
      if (!ppCfg.liveEnabled) {
        sendJson(res, 503, {
          ok: false,
          liveEnabled: false,
          error: 'PayPal live credentials (PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET) are not configured.',
        });
        return true;
      }

      const body = await readJsonBody(req);
      const locale = normalizeLocale(body.locale);
      let { member } = resolveSessionContext(db, locale, body.sessionId);
      if (!member) {
        member = db.members[`mem_preset_${locale}`];
      }

      const pricing = computeOrderPricingContext(db, member, locale, body);
      const { market, tier, botId, appliedCoupon, subtotal, discount, finalAmount, settlement, title } = pricing;

      const now = new Date();
      const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
        now.getUTCDate()
      ).padStart(2, '0')}`;
      const internalRef = `GEM-PP-${ymd}-${randomHex(3).toUpperCase()}`;

      const accessToken = await getPayPalAccessToken(ppCfg.baseUrl, ppCfg.clientId, ppCfg.clientSecret);
      const ppOrderPayload = {
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: internalRef,
            custom_id: JSON.stringify({
              locale,
              botId,
              tier,
              couponCode: appliedCoupon ? appliedCoupon.code : '',
            }).slice(0, 127),
            description: title.slice(0, 120),
            amount: {
              currency_code: settlement.currency,
              value: settlement.valueStr,
            },
          },
        ],
        application_context: {
          brand_name: 'ViBiVi Science Lab',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
        },
      };

      const ppResp = await fetch(`${ppCfg.baseUrl}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(ppOrderPayload),
      });

      const ppData = await ppResp.json().catch(() => ({}));
      if (!ppResp.ok || !ppData.id) {
        const detailMsg =
          ppData?.details?.[0]?.description ||
          ppData?.details?.[0]?.issue ||
          ppData?.message ||
          `PayPal create-order failed (HTTP ${ppResp.status})`;
        sendJson(res, 400, { ok: false, error: detailMsg });
        return true;
      }

      sendJson(res, 200, {
        ok: true,
        paypalOrderId: ppData.id,
        internalRef,
        subtotal,
        discount,
        finalAmount,
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        settlement,
        displayLocalAmount: formatCurrencyAmount(finalAmount, market.currency, locale),
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'PayPal create-order error' });
      return true;
    }
  }

  // 8. POST /api/platform/paypal/capture-order (Real Live PayPal REST Orders v2 Capture + Instant Vault Unlock)
  if (req.method === 'POST' && pathname === '/api/platform/paypal/capture-order') {
    try {
      if (!ppCfg.liveEnabled) {
        sendJson(res, 503, {
          ok: false,
          liveEnabled: false,
          error: 'PayPal live credentials (PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET) are not configured.',
        });
        return true;
      }

      const body = await readJsonBody(req);
      const paypalOrderId = String(body.paypalOrderId || '').trim();
      if (!paypalOrderId) {
        sendJson(res, 400, { ok: false, error: 'Missing paypalOrderId for capture.' });
        return true;
      }

      const locale = normalizeLocale(body.locale);
      let { sessionId, member } = resolveSessionContext(db, locale, body.sessionId);
      if (!member) {
        sessionId = `sess_preset_${locale}`;
        member = db.members[`mem_preset_${locale}`];
      }

      // Idempotency guard: if this paypalOrderId was already captured in session ledger, return it cleanly
      const existingMemberOrders = db.ordersByMember[member.memberId] || [];
      const alreadyCaptured = existingMemberOrders.find((o) => o.paypalOrderId === paypalOrderId);
      if (alreadyCaptured) {
        sendJson(res, 200, {
          ok: true,
          liveCaptured: true,
          duplicate: true,
          sessionId,
          order: alreadyCaptured,
          unlockToken: alreadyCaptured.unlockToken,
          vault: db.vaultByMember[member.memberId] || { unlockedBots: [], items: [] },
          coupons: db.couponsByMember[member.memberId] || [],
        });
        return true;
      }

      const accessToken = await getPayPalAccessToken(ppCfg.baseUrl, ppCfg.clientId, ppCfg.clientSecret);
      const capResp = await fetch(
        `${ppCfg.baseUrl}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      const ppCapture = await capResp.json().catch(() => ({}));
      const unit = ppCapture?.purchase_units?.[0] || {};
      const captureObj = unit?.payments?.captures?.[0] || null;
      const isCompleted =
        ppCapture?.status === 'COMPLETED' || captureObj?.status === 'COMPLETED';

      if (!capResp.ok || !isCompleted) {
        const detailMsg =
          ppCapture?.details?.[0]?.description ||
          ppCapture?.details?.[0]?.issue ||
          ppCapture?.message ||
          `PayPal capture was not completed (HTTP ${capResp.status})`;
        sendJson(res, 400, { ok: false, error: detailMsg });
        return true;
      }

      const pricing = computeOrderPricingContext(db, member, locale, body);
      const now = new Date();
      const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
        now.getUTCDate()
      ).padStart(2, '0')}`;

      const refId = String(unit?.reference_id || '').trim();
      const orderId = refId.startsWith('GEM-PP-')
        ? refId
        : `GEM-PP-${ymd}-${randomHex(3).toUpperCase()}`;
      const realCaptureId = String(captureObj?.id || ppCapture.id || `PAYPAL-LIVE-${randomHex(4).toUpperCase()}`);
      const payerEmail = String(ppCapture?.payer?.email_address || '').trim();
      const payerName = [ppCapture?.payer?.name?.given_name, ppCapture?.payer?.name?.surname]
        .filter(Boolean)
        .join(' ')
        .trim();

      const buyerEmail = String(body.buyerEmail || payerEmail || member.email || '').trim();
      const buyerName = String(body.buyerName || payerName || member.name || '').trim();
      const capturedCurrency = String(captureObj?.amount?.currency_code || pricing.settlement.currency);
      const capturedValueStr = String(captureObj?.amount?.value || pricing.settlement.valueStr);

      const fulfilled = fulfillOrderAndUnlockVault({
        db,
        dataDir,
        member,
        locale,
        pricing,
        body,
        orderId,
        paypalOrderId: ppCapture.id || paypalOrderId,
        paypalCaptureId: realCaptureId,
        paymentMethod: 'PayPal Live',
        buyerEmail,
        buyerName,
        liveCaptured: true,
        capturedSettlement: {
          ...pricing.settlement,
          currency: capturedCurrency,
          valueStr: capturedValueStr,
        },
      });

      sendJson(res, 200, {
        ok: true,
        liveCaptured: true,
        sessionId,
        ...fulfilled,
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'PayPal capture-order error' });
      return true;
    }
  }

  // 9. POST /api/webhooks/paypal (and /api/platform/webhooks/paypal)
  if (req.method === 'POST' && (pathname === '/api/webhooks/paypal' || pathname === '/api/platform/webhooks/paypal')) {
    try {
      const eventBody = await readJsonBody(req);
      const eventId = String(eventBody?.id || '').trim();
      const eventType = String(eventBody?.event_type || '').trim();

      // Verify webhook signature via PayPal REST API when PAYPAL_WEBHOOK_ID and credentials are set
      let signatureVerified = false;
      if (ppCfg.webhookId && ppCfg.clientId && ppCfg.clientSecret) {
        const transmissionId = readHeaderCaseInsensitive(req.headers, 'paypal-transmission-id');
        const transmissionTime = readHeaderCaseInsensitive(req.headers, 'paypal-transmission-time');
        const transmissionSig = readHeaderCaseInsensitive(req.headers, 'paypal-transmission-sig');
        const certUrl = readHeaderCaseInsensitive(req.headers, 'paypal-cert-url');
        const authAlgo = readHeaderCaseInsensitive(req.headers, 'paypal-auth-algo');

        if (!transmissionId || !transmissionTime || !transmissionSig || !certUrl || !authAlgo) {
          sendJson(res, 401, { ok: false, error: 'Missing PayPal webhook signature headers.' });
          return true;
        }

        const accessToken = await getPayPalAccessToken(ppCfg.baseUrl, ppCfg.clientId, ppCfg.clientSecret);
        const verifyResp = await fetch(`${ppCfg.baseUrl}/v1/notifications/verify-webhook-signature`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            auth_algo: authAlgo,
            cert_url: certUrl,
            transmission_id: transmissionId,
            transmission_sig: transmissionSig,
            transmission_time: transmissionTime,
            webhook_id: ppCfg.webhookId,
            webhook_event: eventBody,
          }),
        });
        const verifyData = await verifyResp.json().catch(() => ({}));
        if (!verifyResp.ok || verifyData.verification_status !== 'SUCCESS') {
          sendJson(res, 401, { ok: false, error: 'PayPal webhook signature verification failed.' });
          return true;
        }
        signatureVerified = true;
      }

      if (eventId && processedPayPalWebhookIds.has(eventId)) {
        sendJson(res, 200, { ok: true, duplicate: true, eventId, eventType, verified: signatureVerified });
        return true;
      }
      if (eventId) {
        processedPayPalWebhookIds.add(eventId);
      }

      if (eventType === 'PAYMENT.CAPTURE.COMPLETED' || eventType === 'CHECKOUT.ORDER.APPROVED') {
        try {
          if (nodeFs && nodePath && dataDir) {
            const webhookLogPath = nodePath.join(dataDir, 'paypal-webhooks.jsonl');
            let alreadyInFile = false;
            if (eventId && nodeFs.existsSync(webhookLogPath)) {
              const lines = nodeFs.readFileSync(webhookLogPath, 'utf8').split(/\r?\n/).filter(Boolean);
              alreadyInFile = lines.some((line) => {
                try {
                  return JSON.parse(line).eventId === eventId;
                } catch {
                  return false;
                }
              });
            }
            if (!alreadyInFile) {
              const resource = eventBody?.resource || {};
              const captureId = String(resource.id || '');
              const amtVal = Number(resource?.amount?.value || resource?.purchase_units?.[0]?.amount?.value || 0);
              const amtCur = String(
                resource?.amount?.currency_code || resource?.purchase_units?.[0]?.amount?.currency_code || 'USD'
              );
              nodeFs.appendFileSync(
                webhookLogPath,
                JSON.stringify({
                  ts: new Date().toISOString(),
                  eventId,
                  eventType,
                  resourceId: captureId,
                  currency: amtCur,
                  value: amtVal,
                  verified: signatureVerified,
                }) + '\n',
                'utf8'
              );

              if (eventType === 'PAYMENT.CAPTURE.COMPLETED' && captureId) {
                const salesPath = nodePath.join(dataDir, 'confirmed-sales.jsonl');
                let saleExists = false;
                if (nodeFs.existsSync(salesPath)) {
                  saleExists = nodeFs
                    .readFileSync(salesPath, 'utf8')
                    .split(/\r?\n/)
                    .filter(Boolean)
                    .some((line) => {
                      try {
                        const row = JSON.parse(line);
                        return row.paypalCaptureId === captureId || row.providerOrderId === captureId;
                      } catch {
                        return false;
                      }
                    });
                }
                if (!saleExists) {
                  const grossUsd = amtCur === 'JPY' ? Number((amtVal / 150).toFixed(2)) : amtVal;
                  nodeFs.appendFileSync(
                    salesPath,
                    JSON.stringify({
                      ts: new Date().toISOString(),
                      provider: 'PayPal Webhook',
                      liveCaptured: true,
                      providerOrderId: captureId,
                      paypalCaptureId: captureId,
                      skuTag: '[GEMINI] SEOUL_PILLARS_PAYPAL_LIVE',
                      currency: amtCur,
                      finalAmount: amtVal,
                      grossUsd,
                    }) + '\n',
                    'utf8'
                  );
                }
              }
            }
          }
        } catch {
          // Non-blocking webhook persistence on serverless edge
        }
      }

      sendJson(res, 200, {
        ok: true,
        eventId: eventId || null,
        eventType: eventType || 'RECEIVED',
        verified: signatureVerified,
      });
      return true;
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Invalid PayPal webhook payload' });
      return true;
    }
  }

  sendJson(res, 404, { ok: false, error: `Unknown platform endpoint: ${pathname}` });
  return true;
}

export async function handleGlobalPlatformEdge(request, url, env = {}) {
  const isPlatformPath = Boolean(url && url.pathname && url.pathname.startsWith('/api/platform/'));
  const isPayPalWebhookPath = Boolean(url && url.pathname === '/api/webhooks/paypal');
  if (!isPlatformPath && !isPayPalWebhookPath) {
    return null;
  }
  let parsedBody = {};
  if (request.method === 'POST') {
    try {
      parsedBody = await request.json();
    } catch {
      parsedBody = {};
    }
  }
  let statusOut = 200;
  let headersOut = { 'Content-Type': 'application/json; charset=utf-8' };
  let bodyOut = '';
  const mockReq = {
    method: request.method,
    headers: request.headers,
    body: parsedBody,
  };
  const mockRes = {
    writeHead(st, hdrs) {
      statusOut = st;
      if (hdrs) headersOut = { ...headersOut, ...hdrs };
    },
    end(str) {
      bodyOut = str || '';
    },
  };
  await handleGlobalPlatformApi(mockReq, mockRes, url, null, env);
  return new Response(request.method === 'HEAD' ? null : bodyOut, {
    status: statusOut,
    headers: headersOut,
  });
}
