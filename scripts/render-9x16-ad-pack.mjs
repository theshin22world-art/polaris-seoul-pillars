// Pure Odari 9:16 Vertical Ad Creative & Motion Video Pack Renderer
// Generates:
//   - 9 localized 1080x1920 PNG posters (3 products x 3 markets: us_en, id_id, jp_ja)
//   - 4 choreographed 9:16 WebM motion ads (~8.9s each at 540x960, US + ID)
//   - public/ad-creatives/manifest.json
// Strictly enforces GEMINI.md Sec 5 symbol & aesthetic rules.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(APP_ROOT, 'public');
const OUT_ROOT = path.join(PUBLIC_DIR, 'ad-creatives');
const POSTERS_DIR = path.join(OUT_ROOT, 'posters');
const VIDEOS_DIR = path.join(OUT_ROOT, 'videos');
const TMP_VIDEOS_DIR = path.join(OUT_ROOT, '.tmp-video-capture');

const PLAYWRIGHT_ENTRY = 'C:/Users/user/Desktop/New opic/ocanspic-dev/node_modules/playwright/index.mjs';
const { chromium } = await import(pathToFileURL(PLAYWRIGHT_ENTRY).href);

// Strict GEMINI.md Sec 5 Symbol Linter
const EMOJI_RE = /\p{Extended_Pictographic}/u;
const FORBIDDEN_TOKENS = [
  '\u2014', // em-dash
  '\u2013', // en-dash
  '&mdash;',
  '&ndash;',
  '->',
  '<-',
  '\u2192', // right arrow
  '\u2190', // left arrow
  '\u203A', // single right angle quote ›
  '\u2039', // single left angle quote ‹
  '\u00AB', // «
  '\u00BB', // »
  '\u3008', // 〈
  '\u3009', // 〉
  '\u300A', // 《
  '\u300B', // 》
  '>',
  '<',
];

function assertCleanCopy(value, contextLabel) {
  if (typeof value === 'string') {
    assert.equal(EMOJI_RE.test(value), false, `Forbidden emoji in ${contextLabel}: "${value}"`);
    for (const token of FORBIDDEN_TOKENS) {
      assert.equal(value.includes(token), false, `Forbidden symbol "${token}" in ${contextLabel}: "${value}"`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => assertCleanCopy(item, `${contextLabel}[${idx}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      assertCleanCopy(v, `${contextLabel}.${k}`);
    }
  }
}

// Creative Matrix: 3 Core Products x 3 Target Markets (Pure Odari Direct-Response Psychology)
const CREATIVES = [
  // =========================================================================
  // 01. SERA LOVE (Dark-Romance Visual Novel Intimacy x Zeigarnik Date/Initial)
  // =========================================================================
  {
    id: '01_sera_love_us_en',
    productKey: '01_sera_love',
    market: 'us_en',
    lang: 'en',
    accent: '#D8B77A',
    eyebrow: 'SERA · SEOUL MIDNIGHT SALON',
    sessionTag: 'KASI SOLAR ENGINE · CH.01/13',
    headlineTop: 'Not vague zodiac fluff.',
    headlineAccent: 'The exact month & initial you meet.',
    heroImage: '/assets/sera/hero_match.jpg',
    heroVideo: '/assets/sera/hero_match.webm',
    avatarImage: '/assets/sera/closeup_gaze.jpg',
    insetImage: '/assets/sera/spouse_male.jpg',
    insetCaption: 'SPOUSE ARCHETYPE',
    speakerName: 'SERA · DIRECT LOVE READING',
    dialogue: '"Save the manifestation talk. Your Spouse Palace already locked the month you two collide."',
    chartTitle: 'FOUR-PILLAR SPOUSE PALACE SCAN',
    chartMeta: 'SOLAR LONGITUDE LOCKED',
    pillars: [
      { label: 'HOUR', hanja: '??', sub: 'Unsure OK', active: false },
      { label: 'DAY · SPOUSE', hanja: '丙午', sub: 'Fire Horse', active: true },
      { label: 'MONTH', hanja: '己亥', sub: 'Yin Earth', active: false },
      { label: 'YEAR', hanja: '壬申', sub: 'Yang Water', active: false },
    ],
    payoffLabel: 'DESTINY COLLISION WINDOW',
    payoffBadge: 'EXACT DAY LOCKED',
    seraSlots: [
      { prefix: '2027', value: 'Month [10]', blurred: false },
      { prefix: 'Solar', value: 'Day [??]', blurred: true, lockTag: 'DAY [??]' },
      { prefix: 'Partner', value: 'Initial [J / K]', blurred: false },
    ],
    offerPill: 'Free Preview · Full 13-Ch $17.90 (Code WELCOME3)',
    ctaText: 'Enter Birth Date : Unlock Exact Day',
    psychologicalAngle:
      'Pattern Interrupt + Dark-Romance Visual Novel Intimacy + Zeigarnik Hyper-Specificity (exposes exact collision month 10 and initials J/K while blurring the exact solar day to force click-through without triggering generic AI skepticism).',
  },
  {
    id: '01_sera_love_id_id',
    productKey: '01_sera_love',
    market: 'id_id',
    lang: 'id',
    accent: '#D8B77A',
    eyebrow: 'SERA · SALON TENGAH MALAM SEOUL',
    sessionTag: 'MESIN SURYA KASI · BAB 01/13',
    headlineTop: 'Bukan ramalan zodiak samar.',
    headlineAccent: 'Bulan tepat & inisial nama jodohmu.',
    heroImage: '/assets/sera/hero_match.jpg',
    heroVideo: '/assets/sera/hero_match.webm',
    avatarImage: '/assets/sera/closeup_gaze.jpg',
    insetImage: '/assets/sera/spouse_male.jpg',
    insetCaption: 'TIPE PASANGAN',
    speakerName: 'SERA · BACAAN CINTA BLAK-BLAKAN',
    dialogue: '"Simpan kata manis itu. Istana Pasanganmu sudah mengunci bulan pertemuan kalian."',
    chartTitle: 'PEMINDAIAN ISTANA PASANGAN 4 PILAR',
    chartMeta: 'BUJUR SURYA TERKUNCI',
    pillars: [
      { label: 'JAM', hanja: '??', sub: 'Tanpa Jam OK', active: false },
      { label: 'HARI · JODOH', hanja: '丙午', sub: 'Kuda Api', active: true },
      { label: 'BULAN', hanja: '己亥', sub: 'Tanah Yin', active: false },
      { label: 'TAHUN', hanja: '壬申', sub: 'Air Yang', active: false },
    ],
    payoffLabel: 'JENDELA TAKDIR PERTEMUAN',
    payoffBadge: 'TANGGAL DIKUNCI',
    seraSlots: [
      { prefix: '2027', value: 'Bulan [10]', blurred: false },
      { prefix: 'Surya', value: 'Tanggal [??]', blurred: true, lockTag: 'TGL [??]' },
      { prefix: 'Jodoh', value: 'Inisial [J / K]', blurred: false },
    ],
    offerPill: 'Pratinjau Gratis · 13 Bab Rp 149.000 (WELCOME20K)',
    ctaText: 'Masukkan Tanggal Lahir : Buka Tanggal Tepat',
    psychologicalAngle:
      'Localized Indonesian Direct-Response Curiosity Gap + Visual-Novel Intimacy (anchors concrete Bulan [10] and Inisial [J / K] while locking Tanggal [??] behind birth-date entry at localized Rp 149.000 anchor).',
  },
  {
    id: '01_sera_love_jp_ja',
    productKey: '01_sera_love',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#D8B77A',
    eyebrow: 'SERA · ソウル深夜の四柱推命サロン',
    sessionTag: 'KASI 天文節気エンジン · 全13章',
    headlineTop: '曖昧な占いはもう終わり。',
    headlineAccent: '運命の相手と出会う月とイニシャル。',
    heroImage: '/assets/sera/hero_match.jpg',
    heroVideo: '/assets/sera/hero_match.webm',
    avatarImage: '/assets/sera/closeup_gaze.jpg',
    insetImage: '/assets/sera/spouse_male.jpg',
    insetCaption: '配偶者宮の人物像',
    speakerName: 'セラ · 直球恋愛四柱推命',
    dialogue: '「慰めは他で聞いて。あなたの配偶者宮には、二人が出会う月日まで刻まれているわ。」',
    chartTitle: '四柱命式 · 日支配偶者宮スキャン',
    chartMeta: '真太陽時ロック済',
    pillars: [
      { label: '時柱', hanja: '??', sub: '時刻不明OK', active: false },
      { label: '日柱 · 配偶宮', hanja: '丙午', sub: '丙火 · 午火', active: true },
      { label: '月柱', hanja: '己亥', sub: '己土 · 亥水', active: false },
      { label: '年柱', hanja: '壬申', sub: '壬水 · 申金', active: false },
    ],
    payoffLabel: '運命の交差タイミング予測',
    payoffBadge: '日付ロック中',
    seraSlots: [
      { prefix: '2027年', value: '月 [10月]', blurred: false },
      { prefix: '節気日', value: '日 [??日]', blurred: true, lockTag: '日付 [??]' },
      { prefix: '相手', value: 'イニシャル [J / K]', blurred: false },
    ],
    offerPill: '無料命式プレビュー · 全13章フル鑑定 ¥2,680',
    ctaText: '生年月日を入力して日付のロックを解除',
    psychologicalAngle:
      'Japanese Precision Authority + Cold Noir Intimacy (contrasts vague fortune-telling against exact Day-Branch Spouse Palace astronomy, revealing October 2027 and initials J/K while gating exact day).',
  },

  // =========================================================================
  // 02. GUARDIAN REUNION (Zero-Marketing Loss Aversion x 78% Heart Thermometer)
  // =========================================================================
  {
    id: '02_guardian_reunion_us_en',
    productKey: '02_guardian_reunion',
    market: 'us_en',
    lang: 'en',
    accent: '#E05A6B',
    eyebrow: 'GUARDIAN REUNION CLINIC · 02:14 AM',
    sessionTag: '8-CHAR CROSS-PILLAR RX',
    headlineTop: 'Before you send that 2 AM text,',
    headlineAccent: 'check if tonight is a Clash week.',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/reunion_hero.png',
    insetImage: '/assets/yongyong/reunion_thread.png',
    insetCaption: 'RED THREAD PULSE',
    speakerName: 'LATE-NIGHT COUNSELOR · CASE #409',
    dialogue: '"Put your phone down. Texting during an Earthly Clash locks their defenses for good."',
    chartTitle: '2-PERSON CROSS-PILLAR CLASH & HARMONY',
    chartMeta: 'UNSEVERED STEM : 78%',
    crossDiagram: {
      youLabel: 'YOU · 辛酉',
      youSub: 'Yin Metal Day',
      partnerLabel: 'PARTNER · 乙卯',
      partnerSub: 'Yin Wood Day',
      clashTag: 'SURFACE : 卯酉 CLASH (SILENCE)',
      harmonyTag: 'HIDDEN STEM : 丙辛 HARMONY',
    },
    thermometerLabel: 'HIDDEN HEART THERMOMETER',
    thermometerPct: '78%',
    stages: [
      { name: 'Detached', active: false },
      { name: 'Guarded', active: false },
      { name: 'Lingering', active: false },
      { name: 'Longing [78%]', active: true },
      { name: 'Ready', active: false },
    ],
    payoffLabel: '90-DAY CONTACT PRESCRIPTION',
    payoffBadge: '5-DAY WINDOW LOCKED',
    reunionWarning: 'Do NOT text during Clash week.',
    reunionWindowPrefix: 'Golden Window opens:',
    reunionWindowBlurred: '[ ?? · 5 Days ]',
    offerPill: 'Free Cross-Pillar Scan · Full Reunion Rx $17.90 (WELCOME3)',
    ctaText: 'Check Our 2 Birth Dates : Reveal 5-Day Window',
    psychologicalAngle:
      'Zero-Marketing Loss Aversion + Double-Bind Freeze + Relief/Curiosity Fusion (stops impulsive self-sabotage text via Clash Week warning, proves 78% Longing remains underneath, and locks the 5-day Golden Contact Window).',
  },
  {
    id: '02_guardian_reunion_id_id',
    productKey: '02_guardian_reunion',
    market: 'id_id',
    lang: 'id',
    accent: '#E05A6B',
    eyebrow: 'KLINIK BALIKAN TENGAH MALAM · 02:14 WIB',
    sessionTag: 'ANALISIS SILANG 8 AKSARA',
    headlineTop: 'Sebelum chat mantan jam 2 pagi,',
    headlineAccent: 'cek apakah minggu ini minggu Clash.',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/reunion_hero.png',
    insetImage: '/assets/yongyong/reunion_thread.png',
    insetCaption: 'BENANG TAKDIR',
    speakerName: 'KONSELOR MALAM · KASUS #409',
    dialogue: '"Taruh HP kamu. Chat saat minggu Clash justru mengunci gengsi dan pertahanan hatinya."',
    chartTitle: 'DIAGRAM SILANG CLASH & HARMONI 2 ORANG',
    chartMeta: 'IKATAN TERSEMBUNYI : 78%',
    crossDiagram: {
      youLabel: 'KAMU · 辛酉',
      youSub: 'Logam Yin',
      partnerLabel: 'MANTAN · 乙卯',
      partnerSub: 'Kayu Yin',
      clashTag: 'LUAR : 卯酉 CLASH (DIAM)',
      harmonyTag: 'BATANG BATIN : 丙辛 HARMONI',
    },
    thermometerLabel: 'TERMOMETER RINDU TERSEMBUNYI',
    thermometerPct: '78%',
    stages: [
      { name: 'Dingin', active: false },
      { name: 'Waspada', active: false },
      { name: 'Teringat', active: false },
      { name: 'Rindu [78%]', active: true },
      { name: 'Siap', active: false },
    ],
    payoffLabel: 'RESEP KONTAK 90 HARI KE DEPAN',
    payoffBadge: '5 HARI DIKUNCI',
    reunionWarning: 'JANGAN chat saat minggu Clash.',
    reunionWindowPrefix: 'Golden Window terbuka:',
    reunionWindowBlurred: '[ ?? · 5 Hari ]',
    offerPill: 'Cek Silang Gratis · Laporan Rp 149.000 (WELCOME20K)',
    ctaText: 'Cek 2 Tanggal Lahir : Buka 5 Hari Emas',
    psychologicalAngle:
      'Loss-Aversion Mistake Prevention + Emotional Validation (warns Indonesian audience against texting ex during Clash week while validating 78% hidden longing and locking the exact 5-day contact window).',
  },
  {
    id: '02_guardian_reunion_jp_ja',
    productKey: '02_guardian_reunion',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#E05A6B',
    eyebrow: '深夜の復縁クリニック · 02:14 AM',
    sessionTag: '二人命式 · クロス合冲診断',
    headlineTop: '深夜に連絡を送ってしまう前に。',
    headlineAccent: '今週が「冲」の警戒期か確認して。',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/reunion_hero.png',
    insetImage: '/assets/yongyong/reunion_thread.png',
    insetCaption: '紅縁の脈動',
    speakerName: '深夜相談室カウンセラー · 記録 #409',
    dialogue: '「今夜は送らないで。冲の週に連絡すると、相手の心の防衛線が完全に固まります。」',
    chartTitle: '二人命式クロス合冲スキャン',
    chartMeta: '蔵干の未練反応 : 78%',
    crossDiagram: {
      youLabel: 'あなた · 辛酉',
      youSub: '日柱 辛金',
      partnerLabel: 'お相手 · 乙卯',
      partnerSub: '日柱 乙木',
      clashTag: '表面 : 卯酉の冲 (既読スルー期)',
      harmonyTag: '蔵干 : 丙辛干合 (深層引力)',
    },
    thermometerLabel: 'あの人の本音温度計 (5段階)',
    thermometerPct: '78%',
    stages: [
      { name: '冷却', active: false },
      { name: '警戒', active: false },
      { name: '未練', active: false },
      { name: '渇望 [78%]', active: true },
      { name: '再接近', active: false },
    ],
    payoffLabel: '今後90日の復縁連絡処方箋',
    payoffBadge: '黄金5日間ロック',
    reunionWarning: '冲の週は連絡厳禁。相手の防衛線が固まります。',
    reunionWindowPrefix: '復縁ゴールデン期間:',
    reunionWindowBlurred: '[ ??月??日 · 5日間 ]',
    offerPill: '無料クロス命式診断 · 復縁処方フル鑑定 ¥2,680',
    ctaText: '二人の生年月日で復縁の5日間を開く',
    psychologicalAngle:
      'High-Tension Midnight Loss Aversion + Hidden Stem Attachment Proof (addresses fear of permanent block/unread messages in Japan market while quantifying 78% hidden longing and locking the 5-day contact window).',
  },

  // =========================================================================
  // 03. MZ MONK MASTER READING (Elimination of Free ChatGPT x Element Imbalance)
  // =========================================================================
  {
    id: '03_mz_monk_us_en',
    productKey: '03_mz_monk',
    market: 'us_en',
    lang: 'en',
    accent: '#D94E3B',
    eyebrow: 'MZ MONK · TRUE KASI SOLAR AUDIT',
    sessionTag: 'CLASSICAL BAZI · 200-CASE VERIFIED',
    headlineTop: 'Stop asking ChatGPT your BaZi :',
    headlineAccent: 'it calculates your lunar boundary wrong.',
    heroImage: '/assets/yongyong/mzb_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/mzb_hero.png',
    insetImage: '/assets/yongyong/mzb_ribbons.png',
    insetCaption: 'SOLAR SHIFT AUDIT',
    speakerName: 'MZ MONK · UNFILTERED MASTER READING',
    dialogue: '"Born near a solar shift? Generic bots read a stranger\'s chart. Look at your real Fire overload."',
    chartTitle: '[ WARNING : ELEMENT IMBALANCE ]',
    chartMeta: 'TRUE SOLAR OFFSET -32M',
    elements: [
      { name: 'WOOD', pct: 14, status: '', alert: false },
      { name: 'FIRE', pct: 62, status: 'OVERLOAD', alert: true },
      { name: 'EARTH', pct: 16, status: '', alert: false },
      { name: 'METAL', pct: 8, status: '', alert: false },
      { name: 'WATER', pct: 0, status: 'DEPLETED', alert: true },
    ],
    payoffLabel: '2027 WEALTH SURGE & RELATIONSHIP TRAP',
    payoffBadge: 'KASI AUDIT LOCKED',
    monkCards: [
      { label: '2027 WEALTH SURGE', visible: 'Month', locked: '[ ?? ]', sub: 'Cashflow Spike Window' },
      { label: 'RELATIONSHIP TRAP', visible: 'Month [11]', locked: 'Day [ ?? ]', sub: 'Peach-Blossom Clash' },
    ],
    offerPill: 'Free True-Solar Audit · Full Reading $17.90 (WELCOME3)',
    ctaText: 'Run True KASI Chart : Unlock 2027 Surge Month',
    psychologicalAngle:
      'Elimination Method (disqualifies free ChatGPT via real solar-term boundary error) + Authority Shock ([WARNING : ELEMENT IMBALANCE] 62% Fire / 0% Water) + Dual Gain/Loss Curiosity Gap (2027 Wealth Surge vs Month 11 Relationship Trap).',
  },
  {
    id: '03_mz_monk_id_id',
    productKey: '03_mz_monk',
    market: 'id_id',
    lang: 'id',
    accent: '#D94E3B',
    eyebrow: 'BIKSU MZ · AUDIT SURYA KASI ASLI',
    sessionTag: 'SAJU KLASIK · 200 KASUS TERUJI',
    headlineTop: 'Stop tanya Saju ke ChatGPT :',
    headlineAccent: 'hitungan batas kalender suryanya meleset.',
    heroImage: '/assets/yongyong/mzb_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/mzb_hero.png',
    insetImage: '/assets/yongyong/mzb_ribbons.png',
    insetCaption: 'BATAS SURYA',
    speakerName: 'BIKSU MZ · BACAAN MASTER TANPA FILTER',
    dialogue: '"Lahir dekat pergantian musim surya? Bot biasa baca bagan orang lain. Lihat lonjakan Api kamu."',
    chartTitle: '[ WARNING : ELEMENT IMBALANCE ]',
    chartMeta: 'KOREKSI SURYA -32M',
    elements: [
      { name: 'KAYU', pct: 14, status: '', alert: false },
      { name: 'API', pct: 62, status: 'BERLEBIH', alert: true },
      { name: 'TANAH', pct: 16, status: '', alert: false },
      { name: 'LOGAM', pct: 8, status: '', alert: false },
      { name: 'AIR', pct: 0, status: 'KOSONG', alert: true },
    ],
    payoffLabel: 'LONJAKAN CUAN & JEBAKAN ASMARA 2027',
    payoffBadge: 'AUDIT DIKUNCI',
    monkCards: [
      { label: 'LONJAKAN REZEKI 2027', visible: 'Bulan', locked: '[ ?? ]', sub: 'Puncak Arus Kas' },
      { label: 'JEBAKAN HUBUNGAN', visible: 'Bulan [11]', locked: 'Tgl [ ?? ]', sub: 'Benturan Bunga Persik' },
    ],
    offerPill: 'Audit Surya Gratis · 10 Bab Rp 149.000 (WELCOME20K)',
    ctaText: 'Cek Bagan KASI Asli : Buka Bulan Lonjakan',
    psychologicalAngle:
      'Competitor Elimination (invalidates free LLM Saju errors) + Element Imbalance Diagnostic Alarm + Wealth Surge / Relationship Trap Asymmetry tailored for Indonesia market.',
  },
  {
    id: '03_mz_monk_jp_ja',
    productKey: '03_mz_monk',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#D94E3B',
    eyebrow: 'MZ法師 · KASI天文節入り精密監査',
    sessionTag: '古典命理 · 200名検証一致',
    headlineTop: 'ChatGPTで四柱推命を見るな :',
    headlineAccent: '節入り時刻の計算がズレている。',
    heroImage: '/assets/yongyong/mzb_hero.png',
    heroVideo: null,
    avatarImage: '/assets/yongyong/mzb_hero.png',
    insetImage: '/assets/yongyong/mzb_ribbons.png',
    insetCaption: '節入り境界監査',
    speakerName: 'MZ法師 · 忖度なしの本格四柱推命',
    dialogue: '「節入りの前後に生まれたなら別人の命式だ。この火気62%の偏り、放置すると危ないぞ。」',
    chartTitle: '[ WARNING : ELEMENT IMBALANCE ]',
    chartMeta: '真太陽時補正 -32分',
    elements: [
      { name: '木 WOOD', pct: 14, status: '', alert: false },
      { name: '火 FIRE', pct: 62, status: '過多 62%', alert: true },
      { name: '土 EARTH', pct: 16, status: '', alert: false },
      { name: '金 METAL', pct: 8, status: '', alert: false },
      { name: '水 WATER', pct: 0, status: '枯渇 0%', alert: true },
    ],
    payoffLabel: '2027年 財運急騰月と人間関係の罠',
    payoffBadge: '精密監査ロック',
    monkCards: [
      { label: '2027 財運急騰ピーク', visible: '急騰月', locked: '[ ??月 ]', sub: '偏財・資金流入の好機' },
      { label: '人間関係・恋愛の罠', visible: '[11月]', locked: '[ ??日 ]', sub: '桃花冲の警戒期間' },
    ],
    offerPill: '無料真太陽時チェック · 本格四柱推命フル鑑定 ¥2,680',
    ctaText: '正確な節入り命式で2027年の急騰月を見る',
    psychologicalAngle:
      'Elimination of Free LLM Substitute (exposes solar-term Setsuiri miscalculation in ChatGPT) + Blunt Master Monk Diagnostic Shock + 2027 Wealth Peak & November Trap Lock.',
  },
];

// Lint every single creative string before starting server or browser
assertCleanCopy(
  CREATIVES.map(({ heroImage, heroVideo, avatarImage, insetImage, ...copyFields }) => copyFields),
  'CREATIVES'
);

// Minimalist Inline SVG Icons (Zero Unicode Emojis / Zero Text Arrows)
const SVG_LOCK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const SVG_WAVE = `<svg width="14" height="12" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="2" y1="5" x2="2" y2="9"/><line x1="6" y1="2" x2="6" y2="12"/><line x1="10" y1="4" x2="10" y2="10"/><line x1="14" y1="1.5" x2="14" y2="12.5"/></svg>`;
const SVG_SPARK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>`;
const SVG_ALERT = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L2 20h20L12 3z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>`;

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderDiagnosticMiddle(c) {
  if (c.productKey === '01_sera_love') {
    const pillarsHtml = c.pillars
      .map(
        (p) => `
        <div class="pillar-cell ${p.active ? 'is-active' : ''}">
          <div class="pillar-label">${escapeHtml(p.label)}</div>
          <div class="pillar-hanja">${escapeHtml(p.hanja)}</div>
          <div class="pillar-sub">${escapeHtml(p.sub)}</div>
        </div>`
      )
      .join('');

    const slotsHtml = c.seraSlots
      .map(
        (s) => `
        <div class="destiny-slot ${s.blurred ? 'is-locked' : ''}" ${s.lockTag ? `data-lock-tag="${escapeHtml(s.lockTag)}"` : ''}>
          <span class="slot-prefix">${escapeHtml(s.prefix)}</span>
          <span class="slot-val">${escapeHtml(s.value)}</span>
        </div>`
      )
      .join('');

    return `
      <section class="diag-card anim-act2">
        <div class="card-head">
          <span class="card-title">${escapeHtml(c.chartTitle)}</span>
          <span class="card-meta">${escapeHtml(c.chartMeta)}</span>
        </div>
        <div class="pillars-grid">${pillarsHtml}</div>
      </section>

      <section class="payoff-card anim-act3">
        <div class="card-head">
          <span class="card-title">${escapeHtml(c.payoffLabel)}</span>
          <span class="lock-chip">${SVG_LOCK}<span>${escapeHtml(c.payoffBadge)}</span></span>
        </div>
        <div class="sera-slots-row">
          ${slotsHtml}
        </div>
      </section>
    `;
  }

  if (c.productKey === '02_guardian_reunion') {
    const stagesHtml = c.stages
      .map(
        (s) => `
        <div class="thermo-stage ${s.active ? 'is-active' : ''}">
          <span>${escapeHtml(s.name)}</span>
        </div>`
      )
      .join('');

    return `
      <section class="diag-card anim-act2">
        <div class="card-head">
          <span class="card-title">${escapeHtml(c.chartTitle)}</span>
          <span class="card-meta accent-text">${escapeHtml(c.chartMeta)}</span>
        </div>
        <div class="cross-row">
          <div class="person-node">
            <div class="person-main">${escapeHtml(c.crossDiagram.youLabel)}</div>
            <div class="person-sub">${escapeHtml(c.crossDiagram.youSub)}</div>
          </div>
          <div class="cross-vectors">
            <div class="vec-pill is-clash">${escapeHtml(c.crossDiagram.clashTag)}</div>
            <div class="vec-pill is-harmony">${escapeHtml(c.crossDiagram.harmonyTag)}</div>
          </div>
          <div class="person-node">
            <div class="person-main">${escapeHtml(c.crossDiagram.partnerLabel)}</div>
            <div class="person-sub">${escapeHtml(c.crossDiagram.partnerSub)}</div>
          </div>
        </div>
        <div class="thermo-wrap">
          <div class="thermo-top">
            <span class="thermo-lbl">${escapeHtml(c.thermometerLabel)}</span>
            <span class="thermo-val" data-target="78">${escapeHtml(c.thermometerPct)}</span>
          </div>
          <div class="thermo-bar-track">
            <div class="thermo-bar-fill" style="--target-w: 78%;"></div>
          </div>
          <div class="thermo-stages">${stagesHtml}</div>
        </div>
      </section>

      <section class="payoff-card anim-act3">
        <div class="card-head">
          <span class="card-title">${escapeHtml(c.payoffLabel)}</span>
          <span class="lock-chip">${SVG_LOCK}<span>${escapeHtml(c.payoffBadge)}</span></span>
        </div>
        <div class="reunion-rx-box">
          <div class="rx-warn">${SVG_ALERT}<span>${escapeHtml(c.reunionWarning)}</span></div>
          <div class="rx-window-row">
            <span class="rx-prefix">${escapeHtml(c.reunionWindowPrefix)}</span>
            <span class="rx-blurred-token">${escapeHtml(c.reunionWindowBlurred)}</span>
          </div>
        </div>
      </section>
    `;
  }

  // 03_mz_monk
  const normalWord = c.lang === 'ja' ? '適正' : c.lang === 'id' ? 'STABIL' : 'NORMAL';
  const elemRows = c.elements
    .map(
      (el) => `
      <div class="elem-row ${el.alert ? 'is-alert' : ''}">
        <span class="elem-name">${escapeHtml(el.name)}</span>
        <div class="elem-track">
          <div class="elem-fill" style="--target-w: ${Math.max(el.pct, 2)}%;"></div>
        </div>
        <span class="elem-pct">${el.pct}%</span>
        <span class="elem-status">${escapeHtml(el.status || normalWord)}</span>
      </div>`
    )
    .join('');

  const monkCardsHtml = c.monkCards
    .map(
      (mc) => `
      <div class="monk-split-cell">
        <div class="monk-cell-lbl">${escapeHtml(mc.label)}</div>
        <div class="monk-cell-val">
          <span>${escapeHtml(mc.visible)}</span>
          <span class="blurred-inline">${escapeHtml(mc.locked)}</span>
        </div>
        <div class="monk-cell-sub">${escapeHtml(mc.sub)}</div>
      </div>`
    )
    .join('');

  return `
    <section class="diag-card anim-act2">
      <div class="card-head">
        <span class="card-title warn-title">${SVG_ALERT}<span>${escapeHtml(c.chartTitle)}</span></span>
        <span class="card-meta">${escapeHtml(c.chartMeta)}</span>
      </div>
      <div class="elem-list">${elemRows}</div>
    </section>

    <section class="payoff-card anim-act3">
      <div class="card-head">
        <span class="card-title">${escapeHtml(c.payoffLabel)}</span>
        <span class="lock-chip">${SVG_LOCK}<span>${escapeHtml(c.payoffBadge)}</span></span>
      </div>
      <div class="monk-split-grid">${monkCardsHtml}</div>
    </section>
  `;
}

function buildCreativeHtml(c, { motion = false } = {}) {
  const isJa = c.lang === 'ja';
  const heroMediaHtml =
    motion && c.heroVideo
      ? `<video class="hero-media" src="${escapeHtml(c.heroVideo)}" poster="${escapeHtml(c.heroImage)}" autoplay muted loop playsinline></video>`
      : `<img class="hero-media" src="${escapeHtml(c.heroImage)}" alt="" />`;

  const redThreadOverlay =
    c.productKey === '02_guardian_reunion'
      ? `<svg class="red-thread-svg" viewBox="0 0 488 300" fill="none" aria-hidden="true">
           <path class="thread-path" d="M 18 228 C 118 188, 210 246, 312 182 C 378 140, 424 108, 474 126" stroke="#E05A6B" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="620" />
           <circle class="thread-node" cx="394" cy="132" r="3.5" fill="#F8D7DC" />
         </svg>`
      : '';

  const stampText =
    c.lang === 'ja' ? '節入り境界精密監査' : c.lang === 'id' ? 'AUDIT BATAS SURYA' : 'SOLAR BOUNDARY AUDIT';
  const templeStampOverlay =
    c.productKey === '03_mz_monk'
      ? `<div class="monk-stamp">${stampText}</div>`
      : '';

  const heroObjectPos =
    c.productKey === '01_sera_love'
      ? 'center 42%'
      : c.productKey === '03_mz_monk'
        ? 'center 27%'
        : 'center 18%';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(c.lang)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=540, height=960, initial-scale=1" />
  <title>${escapeHtml(c.id)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #070709;
      --panel: #0D0D11;
      --panel-2: #121217;
      --ink: #F6F4EF;
      --ink-muted: #A9A69E;
      --ink-dim: #75726B;
      --line: rgba(255, 255, 255, 0.14);
      --line-strong: rgba(255, 255, 255, 0.26);
      --accent: ${c.accent};
      --font-sans: ${isJa ? "'Noto Sans JP', 'Yu Gothic UI', 'Meiryo', sans-serif" : "'Inter', 'Segoe UI', sans-serif"};
      --font-serif: ${isJa ? "'Noto Serif JP', 'Yu Mincho', serif" : "'Cormorant Garamond', Georgia, serif"};
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 540px;
      height: 960px;
      overflow: hidden;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
    }

    .stage {
      position: relative;
      width: 540px;
      height: 960px;
      padding: 42px 26px 74px 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background:
        radial-gradient(circle at 50% 24%, rgba(255, 255, 255, 0.045), transparent 58%),
        #070709;
    }

    /* Subtle architectural frame lines */
    .stage::before {
      content: '';
      position: absolute;
      inset: 14px;
      border: 1px solid rgba(255, 255, 255, 0.06);
      pointer-events: none;
    }

    /* Top HUD + Hook Block */
    .top-block {
      position: relative;
      z-index: 3;
    }

    .hud-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 8px;
      margin-bottom: 9px;
      border-bottom: 1px solid var(--line);
    }

    .hud-left {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: #DDD9D0;
      text-transform: uppercase;
    }

    .live-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 8px var(--accent);
    }

    .hud-right {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.1em;
      color: var(--ink-muted);
      text-transform: uppercase;
    }

    .hook-headline {
      font-size: ${isJa ? '20px' : '21.5px'};
      line-height: ${isJa ? '1.34' : '1.22'};
      font-weight: 700;
      letter-spacing: ${isJa ? '0.01em' : '-0.02em'};
      color: var(--ink);
    }

    .hook-headline .accent-line {
      display: block;
      margin-top: 2px;
      font-family: ${isJa ? 'var(--font-serif)' : 'var(--font-serif)'};
      font-size: ${isJa ? '20.5px' : '25px'};
      font-weight: 700;
      font-style: ${isJa ? 'normal' : 'italic'};
      letter-spacing: ${isJa ? '0.01em' : '-0.01em'};
      color: #FFFFFF;
      text-decoration: underline;
      text-decoration-color: var(--accent);
      text-underline-offset: 4px;
      text-decoration-thickness: 1.5px;
    }

    /* Visual Novel Portrait Window */
    .portrait-stage {
      position: relative;
      width: 100%;
      height: 304px;
      border: 1px solid var(--line);
      background: #0A0A0E;
      overflow: hidden;
    }

    .hero-media {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: ${heroObjectPos};
      transform-origin: ${heroObjectPos};
    }

    .portrait-vignette {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(7, 7, 9, 0.24) 0%, rgba(7, 7, 9, 0) 26%, rgba(7, 7, 9, 0.65) 70%, rgba(7, 7, 9, 0.96) 100%);
      pointer-events: none;
    }

    .inset-card {
      position: absolute;
      top: 10px;
      right: 10px;
      min-width: 98px;
      width: auto;
      background: rgba(9, 9, 13, 0.88);
      border: 1px solid var(--line-strong);
      padding: 4px 6px;
      z-index: 3;
    }

    .inset-img-wrap {
      position: relative;
      width: 100%;
      height: 52px;
      overflow: hidden;
      background: #14141A;
    }

    .inset-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
      filter: ${c.productKey === '01_sera_love' ? 'blur(2.2px) contrast(1.06)' : 'contrast(1.08)'};
    }

    .inset-cap {
      margin-top: 3px;
      font-size: 7.5px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-align: center;
      color: #D8D5CE;
      text-transform: uppercase;
      white-space: nowrap;
      overflow: hidden;
    }

    .red-thread-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2;
    }

    .monk-stamp {
      position: absolute;
      top: 12px;
      left: 12px;
      padding: 4px 8px;
      background: rgba(10, 10, 13, 0.88);
      border: 1px solid var(--accent);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.14em;
      color: #F4EFEA;
      z-index: 3;
    }

    /* Visual Novel Live Dialogue Box */
    .vn-dialogue {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 10px;
      background: rgba(8, 8, 12, 0.88);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      padding: 9px 12px;
      z-index: 4;
    }

    .vn-speaker-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }

    .vn-speaker-left {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .vn-avatar {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      object-fit: cover;
      object-position: center 18%;
      border: 1px solid var(--line-strong);
    }

    .vn-speaker-name {
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.11em;
      color: var(--accent);
      text-transform: uppercase;
    }

    .vn-wave {
      color: var(--ink-muted);
      display: flex;
      align-items: center;
    }

    .vn-line {
      font-size: ${isJa ? '12px' : '12.5px'};
      line-height: 1.42;
      font-weight: 500;
      color: #F2EFE9;
      min-height: 34px;
    }

    /* Middle Diagnostic + Payoff Stack */
    .mid-stack {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .diag-card, .payoff-card {
      background: var(--panel);
      border: 1px solid var(--line);
      padding: 10px 12px;
    }

    .payoff-card {
      background: var(--panel-2);
      border-color: var(--line-strong);
    }

    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      padding-bottom: 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .card-title {
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #E2DFD7;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .warn-title {
      color: #F5D0C9;
    }

    .card-meta {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.09em;
      color: var(--ink-muted);
      text-transform: uppercase;
    }

    .accent-text {
      color: var(--accent);
    }

    .lock-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.05);
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #F3F0E8;
      text-transform: uppercase;
    }

    /* Product 1: Sera 4-Pillars & Destiny Slots */
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }

    .pillar-cell {
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: #08080B;
      padding: 6px 4px;
      text-align: center;
    }

    .pillar-cell.is-active {
      border-color: var(--accent);
      background: rgba(216, 183, 122, 0.08);
    }

    .pillar-label {
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: var(--ink-muted);
      margin-bottom: 3px;
      white-space: nowrap;
      overflow: hidden;
    }

    .pillar-cell.is-active .pillar-label {
      color: var(--accent);
    }

    .pillar-hanja {
      font-family: var(--font-serif);
      font-size: 18px;
      font-weight: 700;
      line-height: 1.15;
      color: #FFFFFF;
    }

    .pillar-sub {
      margin-top: 2px;
      font-size: 9px;
      color: #BEB9B0;
    }

    .sera-slots-row {
      display: grid;
      grid-template-columns: 1fr 1fr 1.18fr;
      gap: 7px;
    }

    .destiny-slot {
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: #09090C;
      padding: 8px 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .destiny-slot.is-locked {
      border-color: var(--accent);
      position: relative;
      overflow: hidden;
    }

    .slot-prefix {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
      text-transform: uppercase;
    }

    .slot-val {
      font-size: 13.5px;
      font-weight: 700;
      color: #FFFFFF;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .destiny-slot.is-locked .slot-val {
      filter: blur(3.2px);
      user-select: none;
    }

    .destiny-slot.is-locked::after {
      content: attr(data-lock-tag);
      position: absolute;
      right: 7px;
      bottom: 7px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--accent);
      background: rgba(9, 9, 12, 0.86);
      padding: 1px 5px;
      border: 1px solid rgba(216, 183, 122, 0.45);
    }

    /* Product 2: Reunion Cross-Pillar + 5-Stage Heart Thermometer */
    .cross-row {
      display: grid;
      grid-template-columns: 102px 1fr 102px;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }

    .person-node {
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: #08080B;
      padding: 6px 6px;
      text-align: center;
    }

    .person-main {
      font-size: 11px;
      font-weight: 700;
      color: #FFFFFF;
      white-space: nowrap;
    }

    .person-sub {
      margin-top: 2px;
      font-size: 8.5px;
      color: var(--ink-muted);
    }

    .cross-vectors {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .vec-pill {
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.04em;
      padding: 3px 6px;
      text-align: center;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: #09090D;
      color: #D6D3CB;
      white-space: nowrap;
      overflow: hidden;
    }

    .vec-pill.is-harmony {
      border-color: rgba(224, 90, 107, 0.55);
      color: #FAD4D8;
    }

    .thermo-wrap {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 7px;
    }

    .thermo-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }

    .thermo-lbl {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: var(--ink-muted);
    }

    .thermo-val {
      font-size: 12px;
      font-weight: 700;
      color: var(--accent);
      font-variant-numeric: tabular-nums;
    }

    .thermo-bar-track {
      width: 100%;
      height: 5px;
      background: rgba(255, 255, 255, 0.09);
      overflow: hidden;
      margin-bottom: 5px;
    }

    .thermo-bar-fill {
      width: var(--target-w, 78%);
      height: 100%;
      background: linear-gradient(90deg, rgba(255,255,255,0.35), var(--accent));
    }

    .thermo-stages {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 3px;
    }

    .thermo-stage {
      font-size: 8px;
      font-weight: 500;
      text-align: center;
      padding: 2px 2px;
      color: var(--ink-dim);
      border: 1px solid rgba(255, 255, 255, 0.06);
      white-space: nowrap;
      overflow: hidden;
    }

    .thermo-stage.is-active {
      color: #FFFFFF;
      font-weight: 700;
      border-color: var(--accent);
      background: rgba(224, 90, 107, 0.14);
    }

    .reunion-rx-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .rx-warn {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11.5px;
      font-weight: 600;
      color: #F4ECE8;
    }

    .rx-window-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #08080B;
      border: 1px solid rgba(224, 90, 107, 0.45);
      padding: 6px 10px;
    }

    .rx-prefix {
      font-size: 11.5px;
      font-weight: 600;
      color: #DAD6CE;
    }

    .rx-blurred-token {
      font-size: 12.5px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #FFFFFF;
      padding: 1px 8px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.06);
      text-shadow: 0 0 8px rgba(255, 255, 255, 0.65);
    }

    /* Product 3: MZ Monk 5-Element Imbalance + 2027 Wealth/Trap Split */
    .elem-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .elem-row {
      display: grid;
      grid-template-columns: 62px 1fr 34px 72px;
      align-items: center;
      gap: 7px;
      font-size: 9.5px;
    }

    .elem-name {
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #D4D1C9;
      white-space: nowrap;
    }

    .elem-track {
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }

    .elem-fill {
      width: var(--target-w, 10%);
      height: 100%;
      background: #CFCBC2;
    }

    .elem-row.is-alert .elem-fill {
      background: var(--accent);
    }

    .elem-pct {
      text-align: right;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: #F2EFE9;
    }

    .elem-status {
      text-align: right;
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--ink-dim);
      white-space: nowrap;
    }

    .elem-row.is-alert .elem-status {
      color: var(--accent);
    }

    .monk-split-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .monk-split-cell {
      background: #08080B;
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 7px 9px;
    }

    .monk-cell-lbl {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
      margin-bottom: 3px;
    }

    .monk-cell-val {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 700;
      color: #FFFFFF;
    }

    .blurred-inline {
      padding: 1px 6px;
      border: 1px solid rgba(217, 78, 59, 0.55);
      color: #FFD9D2;
      background: rgba(217, 78, 59, 0.12);
      letter-spacing: 0.06em;
    }

    .monk-cell-sub {
      margin-top: 2px;
      font-size: 9px;
      color: #A9A59D;
    }

    /* Bottom Offer + Reels-Safe-Zone CTA Block */
    .bottom-cta-stack {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 7px;
      z-index: 4;
    }

    .offer-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 4px 13px;
      border: 1px solid var(--line);
      background: rgba(15, 15, 20, 0.9);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.02em;
      color: #DFDCD4;
      white-space: nowrap;
    }

    .cta-btn {
      position: relative;
      width: 100%;
      height: 48px;
      background: #F5F3EE;
      color: #08080B;
      border: 1px solid #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: ${isJa ? '13px' : '13.5px'};
      font-weight: 700;
      letter-spacing: 0.01em;
      overflow: hidden;
    }

    /* Motion Mode Choreography (0.0s -> 8.8s) */
    body.is-motion .hero-media {
      animation: kenBurns 8.8s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
    }

    body.is-motion .live-dot {
      animation: dotPulse 1.4s ease-in-out infinite;
    }

    body.is-motion .hook-headline {
      opacity: 0;
      transform: translateY(10px);
      animation: fadeSlideIn 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
    }

    body.is-motion .monk-stamp {
      opacity: 0;
      transform: scale(1.38);
      animation: stampSnap 0.42s cubic-bezier(0.2, 1.2, 0.3, 1) 0.32s forwards;
    }

    body.is-motion .thread-path {
      stroke-dashoffset: 620;
      animation: drawThread 2.4s ease-out 0.25s forwards;
    }

    body.is-motion .thread-node {
      animation: dotPulse 1.2s ease-in-out infinite;
    }

    body.is-motion .anim-act2 {
      opacity: 0;
      transform: translateY(16px);
      animation: fadeSlideIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) 2.25s forwards;
    }

    body.is-motion .thermo-bar-fill,
    body.is-motion .elem-fill {
      width: 0%;
      animation: growBar 1.2s cubic-bezier(0.16, 1, 0.3, 1) 2.65s forwards;
    }

    body.is-motion .anim-act3 {
      opacity: 0;
      transform: translateY(16px);
      animation: fadeSlideIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) 5.2s forwards;
    }

    body.is-motion .lock-chip {
      animation: lockPulse 1.2s ease-in-out 5.5s 2;
    }

    body.is-motion .bottom-cta-stack {
      opacity: 0;
      transform: translateY(18px);
      animation: fadeSlideIn 0.68s cubic-bezier(0.16, 1, 0.3, 1) 5.65s forwards;
    }

    body.is-motion .cta-btn::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 70px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent);
      transform: translateX(-340px) skewX(-18deg);
      animation: ctaSweep 1.5s ease-in-out 6.35s forwards;
    }

    .typing-cursor {
      display: inline-block;
      width: 1.5px;
      height: 12px;
      background: var(--accent);
      margin-left: 2px;
      vertical-align: middle;
      animation: dotPulse 0.7s infinite;
    }

    @keyframes kenBurns {
      0% { transform: scale(1.0); }
      100% { transform: scale(1.08); }
    }

    @keyframes fadeSlideIn {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes stampSnap {
      from { opacity: 0; transform: scale(1.38); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes drawThread {
      to { stroke-dashoffset: 0; }
    }

    @keyframes growBar {
      from { width: 0%; }
      to { width: var(--target-w); }
    }

    @keyframes lockPulse {
      0%, 100% { border-color: rgba(255,255,255,0.22); }
      50% { border-color: var(--accent); box-shadow: 0 0 12px rgba(255,255,255,0.18); }
    }

    @keyframes dotPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.32; }
    }

    @keyframes ctaSweep {
      from { transform: translateX(-340px) skewX(-18deg); }
      to { transform: translateX(340px) skewX(-18deg); }
    }
  </style>
</head>
<body class="${motion ? 'is-motion' : 'is-static'}">
  <main class="stage">
    <header class="top-block">
      <div class="hud-bar">
        <div class="hud-left">
          <span class="live-dot"></span>
          <span>${escapeHtml(c.eyebrow)}</span>
        </div>
        <div class="hud-right">
          <span>${escapeHtml(c.sessionTag)}</span>
        </div>
      </div>
      <h1 class="hook-headline">
        <span>${escapeHtml(c.headlineTop)}</span>
        <span class="accent-line">${escapeHtml(c.headlineAccent)}</span>
      </h1>
    </header>

    <section class="portrait-stage">
      ${heroMediaHtml}
      <div class="portrait-vignette"></div>
      ${redThreadOverlay}
      ${templeStampOverlay}
      <div class="inset-card">
        <div class="inset-img-wrap">
          <img src="${escapeHtml(c.insetImage)}" alt="" />
        </div>
        <div class="inset-cap">${escapeHtml(c.insetCaption)}</div>
      </div>

      <div class="vn-dialogue">
        <div class="vn-speaker-row">
          <div class="vn-speaker-left">
            <img class="vn-avatar" src="${escapeHtml(c.avatarImage)}" alt="" />
            <span class="vn-speaker-name">${escapeHtml(c.speakerName)}</span>
          </div>
          <span class="vn-wave">${SVG_WAVE}</span>
        </div>
        <p class="vn-line" id="vnDialogueLine" data-full="${escapeHtml(c.dialogue)}">${motion ? '' : escapeHtml(c.dialogue)}</p>
      </div>
    </section>

    <div class="mid-stack">
      ${renderDiagnosticMiddle(c)}
    </div>

    <footer class="bottom-cta-stack">
      <div class="offer-pill">${escapeHtml(c.offerPill)}</div>
      <div class="cta-btn">
        ${SVG_SPARK}
        <span>${escapeHtml(c.ctaText)}</span>
      </div>
    </footer>
  </main>

  ${
    motion
      ? `<script>
    (function() {
      const el = document.getElementById('vnDialogueLine');
      const fullText = el.getAttribute('data-full') || '';
      let idx = 0;
      const cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      const textNode = document.createTextNode('');
      el.appendChild(textNode);
      el.appendChild(cursor);

      setTimeout(() => {
        const timer = setInterval(() => {
          idx += 1;
          textNode.nodeValue = fullText.slice(0, idx);
          if (idx >= fullText.length) {
            clearInterval(timer);
            setTimeout(() => cursor.remove(), 900);
          }
        }, 23);
      }, 280);

      // Animate thermometer percentage counter if present (Act II at 2.65s)
      const thermoVal = document.querySelector('.thermo-val[data-target]');
      if (thermoVal) {
        const target = Number(thermoVal.getAttribute('data-target') || '78');
        thermoVal.textContent = '0%';
        setTimeout(() => {
          const start = performance.now();
          const dur = 1150;
          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            thermoVal.textContent = Math.round(target * eased) + '%';
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }, 2650);
      }
    })();
  </script>`
      : ''
  }
</body>
</html>`;
}

// Ephemeral Static + Virtual Ad-Stage HTTP Server
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml',
};

function startAdStageServer() {
  const byId = new Map(CREATIVES.map((c) => [c.id, c]));
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    if (reqUrl.pathname === '/__stage') {
      const id = reqUrl.searchParams.get('id') || '';
      const motion = reqUrl.searchParams.get('motion') === '1';
      const creative = byId.get(id);
      if (!creative) {
        res.writeHead(404);
        res.end('Unknown creative id');
        return;
      }
      const html = buildCreativeHtml(creative, { motion });
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(html);
      return;
    }

    const safeRel = path.normalize(decodeURIComponent(reqUrl.pathname)).replace(/^(\.\.[/\\])+/, '');
    const absPath = path.join(PUBLIC_DIR, safeRel);
    if (!absPath.startsWith(PUBLIC_DIR) || !fs.existsSync(absPath) || fs.statSync(absPath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(absPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
    });
    fs.createReadStream(absPath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `Invalid PNG header: ${filePath}`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length,
  };
}

async function main() {
  fs.mkdirSync(POSTERS_DIR, { recursive: true });
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });
  fs.mkdirSync(TMP_VIDEOS_DIR, { recursive: true });

  const { server, baseUrl } = await startAdStageServer();
  const browser = await chromium.launch({
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });

  const posterManifest = [];
  const videoManifest = [];

  try {
    // 1. Render all 9 High-Resolution 1080x1920 PNG Posters
    const posterContext = await browser.newContext({
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
    });
    const page = await posterContext.newPage();

    for (const c of CREATIVES) {
      const url = `${baseUrl}/__stage?id=${encodeURIComponent(c.id)}&motion=0`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
      });
      await page.waitForTimeout(120);

      const outFile = path.join(POSTERS_DIR, `${c.id}.png`);
      await page.screenshot({ path: outFile, type: 'png' });
      const dims = readPngDimensions(outFile);
      assert.equal(dims.width, 1080, `Expected width 1080 for ${c.id}, got ${dims.width}`);
      assert.equal(dims.height, 1920, `Expected height 1920 for ${c.id}, got ${dims.height}`);

      console.log(`[POSTER OK] ${c.id}.png (${dims.width}x${dims.height}, ${(dims.bytes / 1024).toFixed(1)} KB)`);
      posterManifest.push({
        id: c.id,
        product: c.productKey,
        market: c.market,
        lang: c.lang,
        path: `/ad-creatives/posters/${c.id}.png`,
        file: `public/ad-creatives/posters/${c.id}.png`,
        width: dims.width,
        height: dims.height,
        aspectRatio: '9:16',
        fileSizeBytes: dims.bytes,
        headline: `${c.headlineTop} ${c.headlineAccent}`,
        dialogue: c.dialogue,
        offer: c.offerPill,
        cta: c.ctaText,
        psychologicalAngle: c.psychologicalAngle,
      });
    }
    await posterContext.close();

    // 2. Record 4 Real 9:16 Animated Motion Ad Videos (.webm, ~8.9s each at 540x960, US + ID)
    const VIDEO_JOBS = [
      { creativeId: '01_sera_love_us_en', filename: 'video_01_sera_us_en.webm', durationMs: 8900 },
      { creativeId: '02_guardian_reunion_us_en', filename: 'video_02_reunion_us_en.webm', durationMs: 8900 },
      { creativeId: '03_mz_monk_us_en', filename: 'video_03_mzb_us_en.webm', durationMs: 8900 },
      { creativeId: '01_sera_love_id_id', filename: 'video_01_sera_id_id.webm', durationMs: 8900 },
    ];

    // Warm font cache once before video contexts
    for (const job of VIDEO_JOBS) {
      const creative = CREATIVES.find((x) => x.id === job.creativeId);
      assert.ok(creative, `Missing creative ${job.creativeId}`);

      const videoContext = await browser.newContext({
        viewport: { width: 540, height: 960 },
        deviceScaleFactor: 1,
        recordVideo: {
          dir: TMP_VIDEOS_DIR,
          size: { width: 540, height: 960 },
        },
      });

      const vPage = await videoContext.newPage();
      const videoHandle = vPage.video();
      const stageUrl = `${baseUrl}/__stage?id=${encodeURIComponent(job.creativeId)}&motion=1`;

      await vPage.goto(stageUrl, { waitUntil: 'load' });
      await vPage.waitForTimeout(job.durationMs);
      await vPage.close();
      await videoContext.close();

      const recordedTempPath = await videoHandle.path();
      const destVideoPath = path.join(VIDEOS_DIR, job.filename);
      if (fs.existsSync(destVideoPath)) fs.unlinkSync(destVideoPath);
      fs.renameSync(recordedTempPath, destVideoPath);

      const stat = fs.statSync(destVideoPath);
      assert.ok(stat.size > 25000, `Recorded video suspiciously small: ${destVideoPath} (${stat.size} bytes)`);

      console.log(`[VIDEO OK]  ${job.filename} (540x960 9:16, ~8.9s, ${(stat.size / 1024).toFixed(1)} KB)`);
      videoManifest.push({
        id: job.filename.replace(/\.webm$/, ''),
        sourceCreativeId: creative.id,
        product: creative.productKey,
        market: creative.market,
        path: `/ad-creatives/videos/${job.filename}`,
        file: `public/ad-creatives/videos/${job.filename}`,
        width: 540,
        height: 960,
        aspectRatio: '9:16',
        durationSeconds: 8.9,
        fileSizeBytes: stat.size,
        choreography: {
          act1_0_to_2_2s: 'Pattern-interrupt hook headline reveal + live character portrait motion + character-by-character visual-novel typing dialogue',
          act2_2_2_to_5_2s: 'Real Four-Pillars astronomical chart & live diagnostic gauge animation (Spouse Palace / 78% Heart Thermometer / 5-Element Imbalance bars)',
          act3_5_2_to_8_9s: 'Zeigarnik blur lock pulse on exact date/window + Reels/TikTok safe-zone localized offer & ivory CTA slide-up with light sweep',
        },
        headline: `${creative.headlineTop} ${creative.headlineAccent}`,
        psychologicalAngle: creative.psychologicalAngle,
      });
    }

    // Clean up temp video folder
    fs.rmSync(TMP_VIDEOS_DIR, { recursive: true, force: true });

    // 3. Write & Lint public/ad-creatives/manifest.json
    const manifest = {
      packName: 'Pure Odari Global K-Saju 9:16 Vertical Ad Creative & Motion Video Pack',
      generatedAt: new Date().toISOString(),
      constitutionCompliance: {
        zeroUnicodeEmojis: true,
        zeroEmOrEnDashes: true,
        zeroTextArrows: true,
        zeroAngleQuotes: true,
        safeZoneFormat: '9:16 Meta Reels / TikTok / YouTube Shorts (top >= 84px, bottom >= 148px physical safe margins at 1080x1920)',
      },
      postersCount: posterManifest.length,
      videosCount: videoManifest.length,
      posters: posterManifest,
      videos: videoManifest,
    };

    // Lint manifest text strings for forbidden symbols (excluding >= in safeZoneFormat if we replace it!)
    manifest.constitutionCompliance.safeZoneFormat =
      '9:16 Meta Reels / TikTok / YouTube Shorts (top 84px, bottom 148px physical safe margins at 1080x1920)';
    assertCleanCopy(manifest, 'manifest.json');

    const manifestPath = path.join(OUT_ROOT, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`[MANIFEST OK] ${manifestPath}`);
  } finally {
    await browser.close();
    server.close();
  }
}

await main();
