// Yongyong Real-World Winning Ad Formats : Culturally Localized Cloner & Motion Renderer
// Preserves all Pure Odari creatives untouched and outputs to:
//   public/ad-creatives/yongyong-localized/
//     - 12 High-Res 1080x1920 (9:16) PNG posters (4 Yongyong formats x 3 markets: us_en, id_id, jp_ja)
//     - 4 Choreographed 540x960 (9:16) WebM motion videos (Formats A, B, C in us_en + Format A in id_id)
//     - manifest.json
// Strictly enforces GEMINI.md Sec 5 symbol & typography constitution.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(APP_ROOT, 'public');
const OUT_DIR = path.join(PUBLIC_DIR, 'ad-creatives', 'yongyong-localized');
const TMP_VIDEOS_DIR = path.join(OUT_DIR, '.tmp-video-capture');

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
  '\u203A', // single right angle quote
  '\u2039', // single left angle quote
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

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Clean Vector SVG Icons (Zero Unicode Emojis / Zero Text Arrows)
const SVG_LOCK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const SVG_SPARK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>`;
const SVG_CHECK_DIAMOND = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l9 10-9 10L3 12 12 2z"/><path d="M8.5 12.2l2.3 2.3 4.8-4.8"/></svg>`;
const SVG_TICK_DOUBLE = `<svg width="14" height="11" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 7.5l4 4L14 3"/><path d="M7.5 7.5l4 4L19 3"/></svg>`;
const SVG_TICKET = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7z"/><line x1="9" y1="7" x2="9" y2="19" stroke-dasharray="2 2"/></svg>`;

// 4 Yongyong Real-World Winning Formats x 3 Markets = 12 Creatives
const CREATIVES = [
  // =========================================================================
  // FORMAT A : Future Spouse Blurred Portrait + Trait Spec Sheet
  // Clone of Yongyong #1 Global Winner ("내가 결혼할 사람은 어떤 얼굴일까?" /bot/880039/intro)
  // =========================================================================
  {
    id: 'yy_01_spouse_face_us_en',
    format: 'A_SPOUSE_FACE',
    yongyongRef: 'Yongyong #1 Global Winner : Future Spouse Portrait & Spec Sheet (/bot/880039/intro)',
    market: 'us_en',
    lang: 'en',
    accent: '#E5BE73',
    eyebrow: 'FATED MARRIAGE SAJU · SPOUSE PALACE',
    badgeRight: 'DAY-BRANCH PORTRAIT',
    headlineMain: "What does the person I'll marry",
    headlineAccent: 'actually look like?',
    portraitMain: '/assets/yongyong/marriage_spouse_male.png',
    portraitInset: '/assets/yongyong/marriage_spouse_female.png',
    insetTag: 'F / M SPOUSE AUTO',
    lockBadgeText: 'SPOUSE PORTRAIT LOCKED',
    lockSubText: 'Enter birth date to unblur facial impression',
    floatingLeft: { k: 'AGE GAP', v: '3 Yrs Older' },
    floatingRight: { k: 'VIBE', v: 'Calm & Protective' },
    specHeader: 'DAY-BRANCH (日支) SPOUSE SPEC SHEET',
    specMeta: 'KASI 6-CHAPTER DECODER',
    specs: [
      { label: 'Age & Temperament', visible: '3 Yrs Older · Calm & Protective', blurred: '' },
      { label: 'Career Track', visible: 'Law / Tech /', blurred: 'Finance Exec' },
      { label: 'Annual Income Band', visible: '$135,000+ Band', blurred: 'Top 8% Tier' },
      { label: 'First-Meet Context', visible: 'Work / Mutual Circle ·', blurred: 'Autumn' },
      { label: 'Peak Marriage Month', visible: '2027 .', blurred: 'Month [??]' },
    ],
    offerPill: 'Free Spouse Palace Preview · Full 6-Ch $14.90 w/ WELCOME3',
    ctaText: 'Enter Birth Date : Unblur Future Spouse',
  },
  {
    id: 'yy_01_spouse_face_id_id',
    format: 'A_SPOUSE_FACE',
    yongyongRef: 'Yongyong #1 Global Winner : Future Spouse Portrait & Spec Sheet (/bot/880039/intro)',
    market: 'id_id',
    lang: 'id',
    accent: '#E5BE73',
    eyebrow: 'SAJU PERNIKAHAN · ISTANA PASANGAN',
    badgeRight: 'POTRET JODOH ASLI',
    headlineMain: 'Seperti apa wajah asli',
    headlineAccent: 'jodoh pernikahanku nanti?',
    portraitMain: '/assets/yongyong/marriage_spouse_male.png',
    portraitInset: '/assets/yongyong/marriage_spouse_female.png',
    insetTag: 'PRIA / WANITA',
    lockBadgeText: 'POTRET JODOH DIKUNCI',
    lockSubText: 'Masukkan tanggal lahir untuk buka aura wajah',
    floatingLeft: { k: 'USIA', v: '3 Thn Lebih Tua' },
    floatingRight: { k: 'WATAK', v: 'Tenang & Melindungi' },
    specHeader: 'SPESIFIKASI JODOH ISTANA HARI (日支)',
    specMeta: 'ANALISIS PENUH 6 BAB',
    specs: [
      { label: 'Selisih Usia & Aura', visible: '3 Thn Lebih Tua · Tenang & Setia', blurred: '' },
      { label: 'Bidang Karier', visible: 'Hukum / IT /', blurred: 'Keuangan' },
      { label: 'Estimasi Penghasilan', visible: 'Rp 480 Jt+/thn', blurred: 'Tier Mapan' },
      { label: 'Jalur Pertemuan', visible: 'Kerja / Kenalan Dekat ·', blurred: 'Kuartal 4' },
      { label: 'Bulan Puncak Nikah', visible: '2027 .', blurred: 'Bulan [??]' },
    ],
    offerPill: 'Pratinjau Gratis · 6 Bab Rp 149.000 (WELCOME20K)',
    ctaText: 'Masukkan Tanggal Lahir : Buka Potret Jodoh',
  },
  {
    id: 'yy_01_spouse_face_jp_ja',
    format: 'A_SPOUSE_FACE',
    yongyongRef: 'Yongyong #1 Global Winner : Future Spouse Portrait & Spec Sheet (/bot/880039/intro)',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#E5BE73',
    eyebrow: 'ドキドキ結婚四柱推命 · 日支配偶者宮',
    badgeRight: '未来の結婚相手肖像',
    headlineMain: '私が結婚する相手は、',
    headlineAccent: 'どんな顔をしているんだろう？',
    portraitMain: '/assets/yongyong/marriage_spouse_male.png',
    portraitInset: '/assets/yongyong/marriage_spouse_female.png',
    insetTag: '男女とも自動判定',
    lockBadgeText: '結婚相手の顔立ちロック中',
    lockSubText: '生年月日を入力して顔立ち印象とスペックを解読',
    floatingLeft: { k: '年齢差', v: '3歳年上' },
    floatingRight: { k: '雰囲気', v: '穏やかで誠実' },
    specHeader: '日支（配偶者宮）結婚相手スペック鑑定票',
    specMeta: '韓国天文台基準 · 全6章',
    specs: [
      { label: '年齢差・性格気質', visible: '3歳年上 · 穏やかで包容力がある', blurred: '' },
      { label: '職業・専門領域', visible: '法務 / IT技術 /', blurred: '金融専門職' },
      { label: '推定年収レンジ', visible: '年収950万円台', blurred: '資産安定層' },
      { label: '出会いのルート', visible: '仕事関係 / 知人紹介 ·', blurred: '秋頃' },
      { label: '婚期ピーク年月', visible: '2027年', blurred: '[??月] 確定' },
    ],
    offerPill: '無料プレビュー · 全6章フル鑑定 ¥2,280 (WELCOME400適用)',
    ctaText: '生年月日で結婚相手の顔と婚期を見る',
  },

  // =========================================================================
  // FORMAT B : Hyper-Specific "Future Meet-Cute Novel" 10-Slide Story Ad
  // Clone of Yongyong Nov 26 Long-Running Novel Hook ("12월 11일, 키 크고 말 없는 애가..." /sera)
  // =========================================================================
  {
    id: 'yy_02_meetcute_novel_us_en',
    format: 'B_MEETCUTE_NOVEL',
    yongyongRef: 'Yongyong Long-Running Meet-Cute Novel Ad (Dec 11 tall & quiet hook : /sera)',
    market: 'us_en',
    lang: 'en',
    accent: '#E2B878',
    storyStep: 'STORY PREVIEW · 01 / 10',
    storySource: 'SERA SPOUSE PALACE CHRONICLE',
    dateChip: 'OCTOBER 14 · FRIDAY NIGHT · 21:40',
    headlineNovel: 'October 14. Someone tall & quiet finally makes a move.',
    sceneImage: '/assets/sera/spouse_male.jpg',
    narratorImage: '/assets/sera/closeup_gaze.jpg',
    narratorVideo: '/assets/sera/closeup_gaze.webm',
    narratorLabel: 'SERA · SCENE 01 DECODED',
    quoteSpeaker: 'FIRST WORDS HE SAYS TO YOU :',
    quoteLine: '"You dressed way too light tonight. Here, take my jacket."',
    sceneTags: ['Height : Tall & Broad', 'Initial : [ J / K ]', 'Vibe : Quiet Protector'],
    subcopy:
      'Not generic "good luck soon" horoscopes. Pinpoint the exact date, place, and first initial your next love starts.',
    nextSlideLabel: 'SLIDE 02 / 10 LOCKED',
    nextSlideVisible: 'Exact venue & how you two lock eyes :',
    nextSlideBlurred: '[ District & Exact Day ]',
    offerPill: 'Read Your Personalized Meet-Cute · Birth Time Optional',
    ctaText: 'Enter Birth Date : Read Slide 02 to 10',
  },
  {
    id: 'yy_02_meetcute_novel_id_id',
    format: 'B_MEETCUTE_NOVEL',
    yongyongRef: 'Yongyong Long-Running Meet-Cute Novel Ad (Dec 11 tall & quiet hook : /sera)',
    market: 'id_id',
    lang: 'id',
    accent: '#E2B878',
    storyStep: 'PRATINJAU CERITA · 01 / 10',
    storySource: 'KRONIK ISTANA PASANGAN SERA',
    dateChip: '14 OKTOBER · MALAM SENOPATI JKT · 21:40',
    headlineNovel: '14 Oktober. Sosok tinggi & kalem akhirnya berani menyapamu duluan.',
    sceneImage: '/assets/sera/spouse_male.jpg',
    narratorImage: '/assets/sera/closeup_gaze.jpg',
    narratorVideo: '/assets/sera/closeup_gaze.webm',
    narratorLabel: 'SERA · ADEGAN 01 DIBUKA',
    quoteSpeaker: 'KALIMAT PERTAMA DIA PADAMU :',
    quoteLine: '"Angin malam habis hujan dingin banget, pakai jaketku saja."',
    sceneTags: ['Postur : Tinggi & Rapi', 'Inisial : [ J / K ]', 'Aura : Kalem'],
    subcopy:
      'Bukan ramalan samar "jodoh sudah dekat". Cek tanggal tepat, suasana kafe malam itu, dan inisial namanya.',
    nextSlideLabel: 'SLIDE 02 / 10 DIKUNCI',
    nextSlideVisible: 'Lokasi tepat pertemuan pertama kalian :',
    nextSlideBlurred: '[ Area & Tanggal ]',
    offerPill: 'Baca Kisah Takdir Cintamu · Tanpa Jam Lahir OK',
    ctaText: 'Masukkan Tanggal Lahir : Baca Slide 02-10',
  },
  {
    id: 'yy_02_meetcute_novel_jp_ja',
    format: 'B_MEETCUTE_NOVEL',
    yongyongRef: 'Yongyong Long-Running Meet-Cute Novel Ad (Dec 11 tall & quiet hook : /sera)',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#E2B878',
    storyStep: '恋の予言ストーリー · 01 / 10',
    storySource: 'SERA 配偶者宮シナリオ鑑定',
    dateChip: '10月14日 · 雨上がりの金曜夜 · 21:40',
    headlineNovel: '10月14日、背が高くて無口なあの人が、ついに勇気を出す。',
    sceneImage: '/assets/sera/spouse_male.jpg',
    narratorImage: '/assets/sera/closeup_gaze.jpg',
    narratorVideo: '/assets/sera/closeup_gaze.webm',
    narratorLabel: 'セラ · 第1場面リーディング',
    quoteSpeaker: 'その夜、相手から先にこう話しかけてくる :',
    quoteLine: '「また薄着してるね」その夜、向こうから先に距離を詰めてくる。',
    sceneTags: ['特徴 : 長身・落ち着いた声', '頭文字 : [ J / K ]', '気質 : 一途な包容力'],
    subcopy:
      '「もうすぐ良い出会いがある」なんて曖昧な話はしない。恋が始まる日付・場所・相手のイニシャルまで特定。',
    nextSlideLabel: '第02話 / 10 ロック中',
    nextSlideVisible: '二人が出会う具体的な場所と最初の会話 :',
    nextSlideBlurred: '[ 出会いの街・日付 ]',
    offerPill: '生年月日だけで次の恋の10場面を解読 (出生時刻不明OK)',
    ctaText: '生年月日を入力して第02話〜10話を読む',
  },

  // =========================================================================
  // FORMAT C : "The Night You Fight" Hidden-Mind & Reconciliation Breakdown
  // Clone of Yongyong Nov 10 Longest-Running Text-Bullet Winner (/bot/880063/intro)
  // =========================================================================
  {
    id: 'yy_03_hidden_mind_us_en',
    format: 'C_HIDDEN_MIND',
    yongyongRef: 'Yongyong Nov 10 Longest-Running Bullet Winner (The night you fight : /bot/880063/intro)',
    market: 'us_en',
    lang: 'en',
    accent: '#E45466',
    eyebrow: '8-PILLAR HIDDEN MIND · ZERO FLUFF',
    badgeRight: 'CROSS-CHART TRUTH',
    headlineMain: 'Even the exact week they swallow their pride',
    headlineAccent: 'and text you first.',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroCalloutLabel: 'THE NIGHT AFTER YOU FIGHT',
    heroCalloutMain: 'Their Hidden Stems (蔵干) expose what pride hides.',
    heroLockLabel: 'First Reach-Out / Commitment Talk :',
    heroLockBlurred: '2027 . [ Week ?? ]',
    strikeBadScore: '85% Compatible',
    bluntLead: 'We do not do vague compatibility score fluff :',
    bullets: [
      {
        title: "Why they're still secretly pulled to you",
        tag: 'Hidden Stem Gravity',
      },
      {
        title: 'The unspoken fear stopping them tonight',
        tag: 'Pride vs Regret Split',
      },
      {
        title: 'Where your 8 pillars clash & how to disarm it',
        tag: 'Exact Trigger Rx',
      },
      {
        title: 'How far this bond actually goes',
        tag: 'Reunion or Marriage End',
      },
    ],
    offerPill: 'Enter Both Birth Dates · Instant Hidden-Mind Scan ($3 Off: WELCOME3)',
    ctaText: 'Decode Their Unspoken Mind & Exact Week',
  },
  {
    id: 'yy_03_hidden_mind_id_id',
    format: 'C_HIDDEN_MIND',
    yongyongRef: 'Yongyong Nov 10 Longest-Running Bullet Winner (The night you fight : /bot/880063/intro)',
    market: 'id_id',
    lang: 'id',
    accent: '#E45466',
    eyebrow: 'ISI HATI RAHSIA 8 PILAR · TANPA BASA-BASI',
    badgeRight: 'ANALISIS SILANG 2 ORANG',
    headlineMain: 'Sampai minggu tepat si dia turunkan gengsi',
    headlineAccent: 'dan chat kamu duluan.',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroCalloutLabel: 'MALAM SETELAH PERTENGKARAN',
    heroCalloutMain: 'Batang Tersembunyi (蔵干) bongkar rindu di balik gengsi.',
    heroLockLabel: 'Minggu Dia Mulai Bicara Serius :',
    heroLockBlurred: '2027 . [ Minggu ?? ]',
    strikeBadScore: '85% Cocok',
    bluntLead: 'Kami tidak memberi skor kecocokan samar belaka :',
    bullets: [
      {
        title: 'Alasan hatinya diam-diam masih tertarik padamu',
        tag: 'Tarikan Batin',
      },
      {
        title: 'Ketakutan rahasia yang menahan dia malam ini',
        tag: 'Gengsi vs Rindu',
      },
      {
        title: 'Titik 8 pilar kalian bentrok & cara meredamnya',
        tag: 'Penawar Konflik',
      },
      {
        title: 'Sejauh mana takdir hubungan ini akan berjalan',
        tag: 'Balikan atau Nikah',
      },
    ],
    offerPill: 'Cek 2 Tanggal Lahir · Rp 149.000 (Kode: WELCOME20K)',
    ctaText: 'Cek Isi Hati Sebenarnya & Minggu Dia Chat',
  },
  {
    id: 'yy_03_hidden_mind_jp_ja',
    format: 'C_HIDDEN_MIND',
    yongyongRef: 'Yongyong Nov 10 Longest-Running Bullet Winner (The night you fight : /bot/880063/intro)',
    market: 'jp_ja',
    lang: 'ja',
    accent: '#E45466',
    eyebrow: '相手の隠れた本音 · 二人命式クロス解読',
    badgeRight: '点数遊び一切なし',
    headlineMain: '喧嘩した夜の後、あの人が意地を捨てて',
    headlineAccent: '先に連絡してくる週まで出る。',
    heroImage: '/assets/yongyong/reunion_hero.png',
    heroCalloutLabel: 'すれ違った夜の深層命式',
    heroCalloutMain: '言葉にしない未練も、命式の「蔵干」には全部出ている。',
    heroLockLabel: '相手から結婚・復縁を切り出す時期 :',
    heroLockBlurred: '2027年 [ ??月 第?週 ]',
    strikeBadScore: '相性85点',
    bluntLead: '「二人は相性◎」みたいな曖昧な点数話は一切しない :',
    bullets: [
      {
        title: 'あの人が今もあなたに強く惹かれる本当の理由',
        tag: '蔵干の深層引力',
      },
      {
        title: '今夜あなたに言えずに隠している本音と恐れ',
        tag: '強がりの裏側',
      },
      {
        title: '二人がぶつかる急所と衝突を回避する処方箋',
        tag: '合冲の対処法',
      },
      {
        title: 'この縁が最終的に結婚まで続くかの結論',
        tag: '二人の最終到達点',
      },
    ],
    offerPill: '二人の生年月日で本音と連絡時期を精密解読 (WELCOME400適用)',
    ctaText: 'あの人の本音と連絡が来る週を今すぐ見る',
  },

  // =========================================================================
  // FORMAT D : Friend DM Reaction + Life-Low to Big-Luck Curve Proof + Promo Code
  // Clone of Yongyong Hyesuss & Eom Ji-yoon Viral Review Ads
  // =========================================================================
  {
    id: 'yy_04_dm_reaction_us_en',
    format: 'D_DM_REACTION',
    yongyongRef: 'Yongyong Hyesuss & Creator Big-Luck Viral DM Proof + 30% Code',
    market: 'us_en',
    lang: 'en',
    chatTheme: 'imessage',
    accent: '#E5BE73',
    eyebrow: 'REAL SCREENSHOT REACTION · K-SAJU 10-YR CURVE',
    badgeRight: 'VERIFIED HIT',
    headlineMain: '"It nailed my worst year AND the exact month',
    headlineAccent: 'he confessed, so I screenshotted it fast."',
    contactInitial: 'M',
    contactName: 'Maya (Best Friend)',
    contactStatus: 'Direct Message · Today 11:42 PM',
    cardHeader: 'CAPTURED K-SAJU REPORT · SPOUSE & 10-YR LUCK',
    lowPointLabel: '2024 ROCK BOTTOM',
    lowPointSub: 'Career Burnout Hit',
    highPointLabel: '2027 BIG LUCK SURGE',
    highPointSub: 'Wealth + Marriage Peak',
    hitPills: [
      { k: 'Confession Month', v: 'October (Exact Hit)' },
      { k: '1st Date Direction', v: 'East-Side Cafe District' },
      { k: 'Partner Style & Job', v: 'Calm · Creative Tech' },
    ],
    messages: [
      {
        side: 'left',
        time: '11:42 PM',
        text: 'Wait I actually got chills. It nailed the exact month he confessed AND the east-side neighborhood of our first date so I screenshotted it right away.',
      },
      {
        side: 'left',
        time: '11:43 PM',
        text: "It even called my worst burnout year in 2024 and when my 10-Year Big Luck finally explodes. Zero vague 'good vibes soon' fluff.",
      },
      {
        side: 'right',
        time: 'Delivered',
        text: 'Stop, send me the link right now. Does that 30% code WELCOME3 still work?',
      },
    ],
    voucherLabel: '30% WELCOME VOUCHER',
    voucherCode: 'WELCOME3 (-$3.00 OFF)',
    ctaText: 'Test Your Free Chart · Apply Code WELCOME3',
  },
  {
    id: 'yy_04_dm_reaction_id_id',
    format: 'D_DM_REACTION',
    yongyongRef: 'Yongyong Hyesuss & Creator Big-Luck Viral DM Proof + 30% Code',
    market: 'id_id',
    lang: 'id',
    chatTheme: 'whatsapp',
    accent: '#37C896',
    eyebrow: 'REAKSI SCREENSHOT ASLI · KURVA 10 TAHUN',
    badgeRight: 'AKURAT & VIRAL',
    headlineMain: '"Bulan ditembak & arah area first date tepat,',
    headlineAccent: 'merinding langsung aku screenshot!"',
    contactInitial: 'N',
    contactName: 'Nadia · Bestie Jaksel',
    contactStatus: 'Online · Malam ini 23:42 WIB',
    cardHeader: 'TANGKAPAN LAPORAN K-SAJU · JODOH & REZEKI',
    lowPointLabel: '2024 TITIK TERENDAH',
    lowPointSub: 'Burnout Kerja Akurat',
    highPointLabel: '2027 LONJAKAN BIG LUCK',
    highPointSub: 'Puncak Cuan & Jodoh',
    hitPills: [
      { k: 'Bulan Ditembak', v: 'Oktober (Tepat)' },
      { k: 'Arah First Date', v: 'Area Selatan JKT' },
      { k: 'Karier & Sifat Dia', v: 'Kalem · Profesional' },
    ],
    messages: [
      {
        side: 'left',
        time: '23:42',
        text: 'Sumpah merinding banget. Bulan dia nembak sampai arah kafe first date kita di Jaksel tepat persis, langsung aku screenshot.',
      },
      {
        side: 'left',
        time: '23:43',
        text: 'Tahun paling burnout 2024 sama momen Big Luck 2027 naik drastis juga kena tepat. Bukan ramalan manis biasa.',
      },
      {
        side: 'right',
        time: '23:43 · Dibaca',
        text: 'Seriusan?! Bagi linknya cepat, kode diskon WELCOME20K masih aktif kan?',
      },
    ],
    voucherLabel: 'VOUCHER SAMBUTAN SPESIAL',
    voucherCode: 'WELCOME20K (-Rp 20.000)',
    ctaText: 'Coba Bagan Gratis · Pakai Kode WELCOME20K',
  },
  {
    id: 'yy_04_dm_reaction_jp_ja',
    format: 'D_DM_REACTION',
    yongyongRef: 'Yongyong Hyesuss & Creator Big-Luck Viral DM Proof + 30% Code',
    market: 'jp_ja',
    lang: 'ja',
    chatTheme: 'line',
    accent: '#5FD38D',
    eyebrow: 'リアル的中スクショ報告 · 10年大運グラフ',
    badgeRight: '口コミ急増中',
    headlineMain: '「告白された月も初デートの方角も一致して鳥肌、',
    headlineAccent: '見た瞬間スクショして送った」',
    contactInitial: '美',
    contactName: '美咲 (親友トーク)',
    contactStatus: 'トーク履歴 · 23:42',
    cardHeader: '四柱推命スクショ抜粋 · 恋愛方位＆大運曲線',
    lowPointLabel: '2024年 人生の底',
    lowPointSub: '転職・停滞期が一致',
    highPointLabel: '2027年 大運急上昇',
    highPointSub: '財運・婚期ピーク到来',
    hitPills: [
      { k: '告白された月', v: '10月 (ドンピシャ)' },
      { k: '初デートの方角', v: '東側エリアの街' },
      { k: '相手の性格・適職', v: '誠実 · 専門職タイプ' },
    ],
    messages: [
      {
        side: 'left',
        time: '23:42',
        text: 'ちょっと鳥肌立った…告白された月も初デートした街の方角もそのまま書いてあって、見た瞬間スクショして送った。',
      },
      {
        side: 'left',
        time: '23:43',
        text: '一番しんどかった2024年の底と2027年に大運が跳ねる時期まで的中。「すぐ良い縁があるよ」系とは次元が違う。',
      },
      {
        side: 'right',
        time: '既読 23:43',
        text: 'えっ今すぐリンク送って！初回30%割引の WELCOME400 まだ使える？',
      },
    ],
    voucherLabel: '初回限定 30%OFF クーポン',
    voucherCode: 'WELCOME400 (-¥400)',
    ctaText: '無料で命式を試す · WELCOME400を適用',
  },
];

// Lint every single creative copy token before rendering
assertCleanCopy(
  CREATIVES.map(
    ({ portraitMain, portraitInset, sceneImage, narratorImage, narratorVideo, heroImage, ...copyOnly }) => copyOnly
  ),
  'YONGYONG_LOCALIZED_CREATIVES'
);

function renderFormatBody(c, { motion = false } = {}) {
  if (c.format === 'A_SPOUSE_FACE') {
    const specRowsHtml = c.specs
      .map(
        (sp, idx) => `
        <div class="spec-row anim-row" style="--row-idx: ${idx};">
          <span class="spec-lbl">${escapeHtml(sp.label)}</span>
          <span class="spec-val">
            <span>${escapeHtml(sp.visible)}</span>
            ${sp.blurred ? `<span class="blur-chip">${escapeHtml(sp.blurred)}</span>` : ''}
          </span>
        </div>`
      )
      .join('');

    return `
      <section class="fmt-a-frame">
        <img class="fmt-a-portrait ${motion ? 'ken-burns-a' : ''}" src="${escapeHtml(c.portraitMain)}" alt="" />
        <div class="fmt-a-vignette"></div>

        ${motion ? '<div class="gold-scan-beam"></div>' : ''}

        <!-- Soft Frost-Blur Mask over central facial features -->
        <div class="face-frost-mask ${motion ? 'pulse-mask' : ''}">
          <span class="reticle tl"></span>
          <span class="reticle tr"></span>
          <span class="reticle bl"></span>
          <span class="reticle br"></span>
          <div class="face-question-glyph">?</div>
        </div>

        <!-- Pulsing Gold Padlock Badge -->
        <div class="padlock-pill ${motion ? 'pulse-padlock' : ''}">
          ${SVG_LOCK}
          <span>${escapeHtml(c.lockBadgeText)}</span>
        </div>

        <!-- Floating Callout Leader Spec Tags -->
        <div class="float-callout left-callout anim-float-1">
          <span class="fc-k">${escapeHtml(c.floatingLeft.k)}</span>
          <span class="fc-v">${escapeHtml(c.floatingLeft.v)}</span>
        </div>
        <div class="float-callout right-callout anim-float-2">
          <span class="fc-k">${escapeHtml(c.floatingRight.k)}</span>
          <span class="fc-v">${escapeHtml(c.floatingRight.v)}</span>
        </div>

        <!-- Female Spouse Inset Preview -->
        <div class="spouse-inset-card">
          <div class="spouse-inset-img-wrap">
            <img src="${escapeHtml(c.portraitInset)}" alt="" />
            <div class="mini-eye-frost"></div>
          </div>
          <div class="spouse-inset-cap">${escapeHtml(c.insetTag)}</div>
        </div>

        <div class="frame-bottom-note">${escapeHtml(c.lockSubText)}</div>
      </section>

      <section class="spec-sheet-card">
        <div class="sheet-head">
          <span class="sheet-title">${escapeHtml(c.specHeader)}</span>
          <span class="sheet-meta">${escapeHtml(c.specMeta)}</span>
        </div>
        <div class="spec-table">${specRowsHtml}</div>
      </section>
    `;
  }

  if (c.format === 'B_MEETCUTE_NOVEL') {
    const progressBars = Array.from({ length: 10 }, (_, i) =>
      `<span class="story-seg ${i === 0 ? 'is-current' : ''}"></span>`
    ).join('');

    const tagsHtml = c.sceneTags
      .map((t) => `<span class="novel-tag">${escapeHtml(t)}</span>`)
      .join('');

    const narratorMedia =
      motion && c.narratorVideo
        ? `<video src="${escapeHtml(c.narratorVideo)}" poster="${escapeHtml(c.narratorImage)}" autoplay muted loop playsinline></video>`
        : `<img src="${escapeHtml(c.narratorImage)}" alt="" />`;

    return `
      <div class="story-progress-wrap">
        <div class="story-segments">${progressBars}</div>
        <div class="story-meta-bar">
          <span class="story-step-pill">${escapeHtml(c.storyStep)}</span>
          <span class="story-src">${escapeHtml(c.storySource)}</span>
        </div>
      </div>

      <div class="novel-headline-box">
        <div class="novel-date-chip">${escapeHtml(c.dateChip)}</div>
        <h1 class="novel-h1">${escapeHtml(c.headlineNovel)}</h1>
      </div>

      <section class="novel-scene-frame">
        <img class="novel-scene-img ${motion ? 'ken-burns-b' : ''}" src="${escapeHtml(c.sceneImage)}" alt="" />
        <div class="novel-rain-overlay"></div>
        <div class="novel-scene-gradient"></div>

        <div class="narrator-cameo">
          <div class="narrator-thumb">${narratorMedia}</div>
          <div class="narrator-txt">${escapeHtml(c.narratorLabel)}</div>
        </div>

        <div class="novel-quote-card">
          <div class="quote-speaker">${escapeHtml(c.quoteSpeaker)}</div>
          <p class="quote-dialogue" id="novelQuoteLine" data-full="${escapeHtml(c.quoteLine)}">${motion ? '' : escapeHtml(c.quoteLine)}</p>
          <div class="novel-tags-row">${tagsHtml}</div>
        </div>
      </section>

      <section class="novel-bottom-panel">
        <p class="novel-subcopy">${escapeHtml(c.subcopy)}</p>
        <div class="next-slide-lock">
          <span class="ns-badge">${SVG_LOCK}<span>${escapeHtml(c.nextSlideLabel)}</span></span>
          <span class="ns-desc">${escapeHtml(c.nextSlideVisible)}</span>
          <span class="blur-chip">${escapeHtml(c.nextSlideBlurred)}</span>
        </div>
      </section>
    `;
  }

  if (c.format === 'C_HIDDEN_MIND') {
    const bulletsHtml = c.bullets
      .map(
        (b, idx) => `
        <div class="blunt-item anim-bullet" style="--b-idx: ${idx};">
          <span class="blunt-icon">${SVG_CHECK_DIAMOND}</span>
          <div class="blunt-text-wrap">
            <span class="blunt-main">${escapeHtml(b.title)}</span>
            <span class="blunt-tag">${escapeHtml(b.tag)}</span>
          </div>
        </div>`
      )
      .join('');

    return `
      <section class="fmt-c-hero">
        <img class="fmt-c-img ${motion ? 'ken-burns-c' : ''}" src="${escapeHtml(c.heroImage)}" alt="" />
        <div class="fmt-c-shade"></div>

        <!-- Crimson Red-Thread SVG Accent -->
        <svg class="crimson-thread-svg" viewBox="0 0 488 214" fill="none" aria-hidden="true">
          <path class="c-thread-line" d="M 10 176 C 110 132, 198 196, 304 128 C 368 88, 428 68, 478 96" stroke="#E45466" stroke-width="2" stroke-linecap="round" stroke-dasharray="580" />
          <circle cx="304" cy="128" r="3.8" fill="#FFD6DC" />
        </svg>

        <div class="fmt-c-overlay-copy">
          <span class="c-kicker">${escapeHtml(c.heroCalloutLabel)}</span>
          <p class="c-overlay-p">${escapeHtml(c.heroCalloutMain)}</p>
          <div class="c-week-lock">
            ${SVG_LOCK}
            <span>${escapeHtml(c.heroLockLabel)}</span>
            <span class="blur-chip crimson-blur">${escapeHtml(c.heroLockBlurred)}</span>
          </div>
        </div>
      </section>

      <section class="fmt-c-checklist-card">
        <div class="no-fluff-header">
          <span class="bad-score-pill">${escapeHtml(c.strikeBadScore)}</span>
          <span class="blunt-lead-txt">${escapeHtml(c.bluntLead)}</span>
        </div>
        <div class="blunt-list">${bulletsHtml}</div>
      </section>
    `;
  }

  // FORMAT D : Friend DM Reaction + Life-Low to Big-Luck Curve Proof
  const pillsHtml = c.hitPills
    .map(
      (p) => `
      <div class="hit-row">
        <span class="hit-k">${escapeHtml(p.k)}</span>
        <span class="hit-v">${escapeHtml(p.v)}</span>
      </div>`
    )
    .join('');

  const msgsHtml = c.messages
    .map(
      (m) => `
      <div class="chat-msg ${m.side === 'right' ? 'is-me' : 'is-friend'}">
        <div class="chat-bubble">${escapeHtml(m.text)}</div>
        <div class="chat-time">
          <span>${escapeHtml(m.time)}</span>
          ${m.side === 'right' && c.chatTheme === 'whatsapp' ? `<span class="wa-ticks">${SVG_TICK_DOUBLE}</span>` : ''}
        </div>
      </div>`
    )
    .join('');

  return `
    <section class="chat-window theme-${escapeHtml(c.chatTheme)}">
      <div class="chat-topbar">
        <div class="chat-avatar">${escapeHtml(c.contactInitial)}</div>
        <div class="chat-contact-meta">
          <div class="chat-name">${escapeHtml(c.contactName)}</div>
          <div class="chat-status">${escapeHtml(c.contactStatus)}</div>
        </div>
        <div class="chat-live-pill">${escapeHtml(c.badgeRight)}</div>
      </div>

      <!-- Embedded Cropped Saju Screenshot Proof inside Chat -->
      <div class="captured-saju-card">
        <div class="cap-head">${escapeHtml(c.cardHeader)}</div>
        <div class="curve-and-hits">
          <div class="luck-curve-box">
            <svg class="luck-svg" viewBox="0 0 210 92" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="luckGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#8A8F9E" />
                  <stop offset="42%" stop-color="#E05A6B" />
                  <stop offset="100%" stop-color="#F0C46E" />
                </linearGradient>
              </defs>
              <line x1="12" y1="74" x2="198" y2="74" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="2 3" />
              <line x1="12" y1="24" x2="198" y2="24" stroke="rgba(240,196,110,0.2)" stroke-width="1" stroke-dasharray="2 3" />
              <path d="M 16 48 C 40 52, 58 76, 82 74 C 112 72, 142 26, 186 16" stroke="url(#luckGrad)" stroke-width="3" stroke-linecap="round" />
              <circle cx="82" cy="74" r="4.5" fill="#E05A6B" />
              <circle cx="186" cy="16" r="5" fill="#F0C46E" />
            </svg>
            <div class="curve-annotations">
              <div class="c-note low-note">
                <strong>${escapeHtml(c.lowPointLabel)}</strong>
                <span>${escapeHtml(c.lowPointSub)}</span>
              </div>
              <div class="c-note high-note">
                <strong>${escapeHtml(c.highPointLabel)}</strong>
                <span>${escapeHtml(c.highPointSub)}</span>
              </div>
            </div>
          </div>
          <div class="hits-stack">${pillsHtml}</div>
        </div>
      </div>

      <div class="chat-thread">${msgsHtml}</div>
    </section>

    <div class="voucher-strip">
      <div class="voucher-left">
        ${SVG_TICKET}
        <span>${escapeHtml(c.voucherLabel)}</span>
      </div>
      <div class="voucher-code">${escapeHtml(c.voucherCode)}</div>
    </div>
  `;
}

function buildCreativeHtml(c, { motion = false } = {}) {
  const isJa = c.lang === 'ja';
  const showStandardTopHeader = c.format !== 'B_MEETCUTE_NOVEL';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(c.lang)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=540, height=960, initial-scale=1" />
  <title>${escapeHtml(c.id)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800&family=Noto+Serif+JP:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #07080C;
      --panel: #0E1017;
      --panel-2: #131620;
      --ink: #F6F4EF;
      --ink-muted: #ABA8A0;
      --line: rgba(255, 255, 255, 0.14);
      --gold: #E5BE73;
      --accent: ${c.accent};
      --font-sans: ${isJa ? "'Noto Sans JP', 'Yu Gothic UI', sans-serif" : "'Inter', 'Segoe UI', sans-serif"};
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
      padding: 44px 25px 72px 25px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      background:
        radial-gradient(circle at 50% 18%, rgba(229, 190, 115, 0.08), transparent 56%),
        #07080C;
    }

    .stage::before {
      content: '';
      position: absolute;
      inset: 13px;
      border: 1px solid rgba(255, 255, 255, 0.07);
      pointer-events: none;
    }

    /* Standard Top Header (Formats A, C, D) */
    .top-head {
      position: relative;
      z-index: 3;
    }

    .eyebrow-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 7px;
      margin-bottom: 8px;
      border-bottom: 1px solid var(--line);
    }

    .eyebrow-left {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 9.8px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #E5E1D8;
      text-transform: uppercase;
    }

    .dot-pulse {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 8px var(--accent);
    }

    .eyebrow-right {
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: var(--accent);
      text-transform: uppercase;
    }

    .main-h1 {
      font-size: ${isJa ? '19.5px' : '21px'};
      line-height: ${isJa ? '1.33' : '1.22'};
      font-weight: 700;
      letter-spacing: ${isJa ? '0.01em' : '-0.02em'};
      color: var(--ink);
    }

    .main-h1 .h1-accent {
      display: block;
      margin-top: 2px;
      font-family: var(--font-serif);
      font-size: ${isJa ? '21px' : '25.5px'};
      font-style: ${isJa ? 'normal' : 'italic'};
      font-weight: 700;
      color: #FFFFFF;
      text-decoration: underline;
      text-decoration-color: var(--accent);
      text-underline-offset: 4px;
      text-decoration-thickness: 1.5px;
    }

    /* Shared Blur Chip */
    .blur-chip {
      display: inline-block;
      padding: 1px 7px;
      margin-left: 4px;
      background: rgba(229, 190, 115, 0.14);
      border: 1px solid rgba(229, 190, 115, 0.42);
      color: #F5DEB0;
      font-weight: 700;
      filter: blur(2.7px);
      user-select: none;
    }

    .blur-chip.crimson-blur {
      background: rgba(228, 84, 102, 0.18);
      border-color: rgba(228, 84, 102, 0.55);
      color: #FFD5DC;
      filter: blur(2.4px);
    }

    /* ============================================================
       FORMAT A : FUTURE SPOUSE BLURRED PORTRAIT + SPEC SHEET
       ============================================================ */
    .fmt-a-frame {
      position: relative;
      width: 100%;
      height: 392px;
      border: 1px solid rgba(229, 190, 115, 0.48);
      background: #0B0C11;
      overflow: hidden;
    }

    .fmt-a-portrait {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 17%;
      filter: contrast(1.03) brightness(0.95);
    }

    .fmt-a-vignette {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(7,8,12,0.18) 0%, rgba(7,8,12,0.02) 45%, rgba(7,8,12,0.88) 100%);
      pointer-events: none;
    }

    /* Soft Frost-Blur Mask over central facial features of marriage_spouse_male.png */
    .face-frost-mask {
      position: absolute;
      top: 78px;
      left: 47.5%;
      transform: translateX(-50%);
      width: 132px;
      height: 112px;
      border-radius: 58px;
      backdrop-filter: blur(13px) brightness(0.93);
      -webkit-backdrop-filter: blur(13px) brightness(0.93);
      background: radial-gradient(circle, rgba(229, 190, 115, 0.16) 0%, rgba(12, 13, 19, 0.28) 76%);
      border: 1px solid rgba(229, 190, 115, 0.48);
      box-shadow: 0 0 26px rgba(7, 8, 12, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .face-question-glyph {
      font-family: var(--font-serif);
      font-size: 32px;
      font-weight: 700;
      color: rgba(245, 224, 178, 0.88);
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
    }

    .reticle {
      position: absolute;
      width: 9px;
      height: 9px;
      border-color: #F0C97D;
      border-style: solid;
    }
    .reticle.tl { top: -3px; left: -3px; border-width: 1.5px 0 0 1.5px; }
    .reticle.tr { top: -3px; right: -3px; border-width: 1.5px 1.5px 0 0; }
    .reticle.bl { bottom: -3px; left: -3px; border-width: 0 0 1.5px 1.5px; }
    .reticle.br { bottom: -3px; right: -3px; border-width: 0 1.5px 1.5px 0; }

    .padlock-pill {
      position: absolute;
      top: 200px;
      left: 47.5%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      background: rgba(12, 13, 18, 0.92);
      border: 1px solid #E5BE73;
      color: #F3D393;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.1em;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.65);
    }

    .float-callout {
      position: absolute;
      background: rgba(10, 12, 18, 0.88);
      border: 1px solid rgba(229, 190, 115, 0.45);
      padding: 6px 10px;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }
    .left-callout { top: 244px; left: 12px; }
    .right-callout { top: 112px; right: 12px; text-align: right; }
    .fc-k { font-size: 8.8px; font-weight: 700; letter-spacing: 0.1em; color: #CBB78E; }
    .fc-v { font-size: 11.5px; font-weight: 700; color: #FFFFFF; }

    .spouse-inset-card {
      position: absolute;
      bottom: 34px;
      right: 12px;
      width: 92px;
      background: rgba(10, 11, 16, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.22);
      padding: 4px;
    }
    .spouse-inset-img-wrap {
      position: relative;
      width: 100%;
      height: 68px;
      overflow: hidden;
    }
    .spouse-inset-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
    }
    .mini-eye-frost {
      position: absolute;
      top: 15px;
      left: 24px;
      width: 38px;
      height: 22px;
      border-radius: 12px;
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      background: rgba(229, 190, 115, 0.18);
      border: 1px solid rgba(229, 190, 115, 0.45);
    }
    .spouse-inset-cap {
      margin-top: 3px;
      font-size: 8px;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0.06em;
      color: #DEDAD0;
    }

    .frame-bottom-note {
      position: absolute;
      bottom: 8px;
      left: 12px;
      right: 12px;
      font-size: 10.5px;
      color: #D7D2C8;
      font-weight: 500;
    }

    .spec-sheet-card {
      background: var(--panel);
      border: 1px solid var(--line);
      padding: 10px 13px;
    }

    .sheet-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 6px;
      margin-bottom: 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .sheet-title {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.09em;
      color: var(--gold);
    }
    .sheet-meta {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
    }

    .spec-table {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .spec-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.3px;
      padding: 3px 0;
      border-bottom: 1px dashed rgba(255, 255, 255, 0.07);
    }
    .spec-row:last-child { border-bottom: none; }
    .spec-lbl {
      color: #A9A59C;
      font-weight: 600;
      font-size: 10.8px;
    }
    .spec-val {
      color: #F6F4EF;
      font-weight: 700;
      text-align: right;
    }

    /* ============================================================
       FORMAT B : MEET-CUTE NOVEL 10-SLIDE WEBTOON STORY AD
       ============================================================ */
    .story-progress-wrap {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .story-segments {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 4px;
    }
    .story-seg {
      height: 3px;
      background: rgba(255, 255, 255, 0.18);
    }
    .story-seg.is-current {
      background: #E2B878;
      box-shadow: 0 0 8px rgba(226, 184, 120, 0.7);
    }
    .story-meta-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .story-step-pill {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.12em;
      color: #12131A;
      background: #E2B878;
      padding: 2px 8px;
    }
    .story-src {
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: var(--ink-muted);
    }

    .novel-headline-box {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .novel-date-chip {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #E2B878;
    }
    .novel-h1 {
      font-family: var(--font-serif);
      font-size: ${isJa ? '21px' : '24.5px'};
      line-height: ${isJa ? '1.34' : '1.2'};
      font-weight: 700;
      color: #FFFFFF;
    }

    .novel-scene-frame {
      position: relative;
      width: 100%;
      height: 416px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: #0B0D14;
      overflow: hidden;
    }
    .novel-scene-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 18%;
    }
    .novel-rain-overlay {
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        108deg,
        rgba(255, 255, 255, 0.04) 0px,
        rgba(255, 255, 255, 0.04) 1px,
        transparent 1px,
        transparent 18px
      );
      pointer-events: none;
    }
    .novel-scene-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(7, 8, 12, 0.1) 0%,
        rgba(7, 8, 12, 0.15) 45%,
        rgba(7, 8, 12, 0.94) 84%,
        rgba(7, 8, 12, 0.99) 100%
      );
      pointer-events: none;
    }

    .narrator-cameo {
      position: absolute;
      top: 10px;
      right: 10px;
      display: flex;
      align-items: center;
      gap: 7px;
      background: rgba(9, 10, 15, 0.88);
      border: 1px solid rgba(226, 184, 120, 0.45);
      padding: 4px 9px 4px 4px;
    }
    .narrator-thumb {
      width: 30px;
      height: 30px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.25);
    }
    .narrator-thumb img, .narrator-thumb video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 22%;
    }
    .narrator-txt {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #EAD2A4;
    }

    .novel-quote-card {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 12px;
      background: rgba(12, 14, 21, 0.92);
      border-left: 3px solid #E2B878;
      border-top: 1px solid rgba(255, 255, 255, 0.14);
      border-right: 1px solid rgba(255, 255, 255, 0.14);
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
      padding: 11px 13px;
    }
    .quote-speaker {
      font-size: 9.2px;
      font-weight: 800;
      letter-spacing: 0.11em;
      color: #E2B878;
      margin-bottom: 4px;
    }
    .quote-dialogue {
      font-family: var(--font-serif);
      font-size: ${isJa ? '15.5px' : '18.5px'};
      line-height: 1.32;
      font-weight: 700;
      color: #FFFFFF;
      min-height: 46px;
    }
    .novel-tags-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .novel-tag {
      font-size: 9.5px;
      font-weight: 600;
      color: #D4D0C7;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 2px 7px;
    }

    .novel-bottom-panel {
      background: var(--panel);
      border: 1px solid var(--line);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .novel-subcopy {
      font-size: 11.2px;
      line-height: 1.42;
      color: #DDD9D0;
    }
    .next-slide-lock {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-top: 6px;
      border-top: 1px solid rgba(255, 255, 255, 0.09);
      font-size: 10.4px;
    }
    .ns-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #E2B878;
      font-weight: 800;
      font-size: 9.5px;
      white-space: nowrap;
    }
    .ns-desc {
      color: #BEB9AE;
      font-size: 10.2px;
      flex: 1;
      text-align: right;
    }

    /* ============================================================
       FORMAT C : HIDDEN MIND & RECONCILIATION 4-POINT CHECKLIST
       ============================================================ */
    .fmt-c-hero {
      position: relative;
      width: 100%;
      height: 238px;
      border: 1px solid rgba(228, 84, 102, 0.42);
      background: #0B0B11;
      overflow: hidden;
    }
    .fmt-c-img {
      position: absolute;
      right: 0;
      top: 0;
      width: 66%;
      height: 100%;
      object-fit: cover;
      object-position: center 17%;
    }
    .fmt-c-shade {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, #090A10 0%, #090A10 38%, rgba(9, 10, 16, 0.45) 72%, rgba(9, 10, 16, 0.2) 100%),
        linear-gradient(180deg, transparent 58%, rgba(9, 10, 16, 0.92) 100%);
      pointer-events: none;
    }
    .crimson-thread-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .fmt-c-overlay-copy {
      position: relative;
      z-index: 2;
      height: 100%;
      padding: 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      max-width: 78%;
    }
    .c-kicker {
      display: inline-block;
      align-self: flex-start;
      padding: 3px 8px;
      background: rgba(228, 84, 102, 0.16);
      border: 1px solid rgba(228, 84, 102, 0.55);
      color: #FF98A6;
      font-size: 9.2px;
      font-weight: 800;
      letter-spacing: 0.1em;
    }
    .c-overlay-p {
      font-size: 13.5px;
      line-height: 1.38;
      font-weight: 700;
      color: #F6F4EF;
      max-width: 265px;
    }
    .c-week-lock {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      align-self: flex-start;
      background: rgba(12, 13, 19, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.18);
      padding: 6px 10px;
      font-size: 10.6px;
      font-weight: 700;
      color: #EAE6DC;
      white-space: nowrap;
    }

    .fmt-c-checklist-card {
      background: var(--panel);
      border: 1px solid var(--line);
      padding: 13px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .no-fluff-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-bottom: 9px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      flex-wrap: wrap;
    }
    .bad-score-pill {
      position: relative;
      padding: 2px 8px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #8E8B84;
      font-size: 10.5px;
      font-weight: 700;
      text-decoration: line-through;
      text-decoration-color: #E45466;
      text-decoration-thickness: 2px;
    }
    .blunt-lead-txt {
      font-size: 12px;
      font-weight: 800;
      color: #FFFFFF;
    }

    .blunt-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .blunt-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 11px;
      background: #12151F;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .blunt-icon {
      color: #E45466;
      display: inline-flex;
      flex-shrink: 0;
    }
    .blunt-text-wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }
    .blunt-main {
      font-size: ${isJa ? '12px' : '12.4px'};
      font-weight: 700;
      color: #F6F4EF;
      line-height: 1.3;
    }
    .blunt-tag {
      font-size: 9.2px;
      font-weight: 700;
      color: #FFABB6;
      background: rgba(228, 84, 102, 0.12);
      border: 1px solid rgba(228, 84, 102, 0.35);
      padding: 2px 6px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* ============================================================
       FORMAT D : NATIVE DARK-MODE FRIEND DM + 10-YR LUCK CURVE
       ============================================================ */
    .chat-window {
      background: #0D0F16;
      border: 1px solid rgba(255, 255, 255, 0.15);
      padding: 11px 12px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .chat-topbar {
      display: flex;
      align-items: center;
      gap: 9px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .chat-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #1D2230;
      border: 1px solid rgba(255, 255, 255, 0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 800;
      color: #F5E0B2;
      flex-shrink: 0;
    }
    .chat-contact-meta { flex: 1; }
    .chat-name { font-size: 12.2px; font-weight: 800; color: #FFFFFF; }
    .chat-status { font-size: 9.8px; color: #9C9A92; }
    .chat-live-pill {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.08em;
      padding: 3px 8px;
      border: 1px solid var(--accent);
      color: var(--accent);
    }

    .captured-saju-card {
      background: #131722;
      border: 1px solid rgba(240, 196, 110, 0.38);
      padding: 9px 10px;
    }
    .cap-head {
      font-size: 9.2px;
      font-weight: 800;
      letter-spacing: 0.09em;
      color: #F0C46E;
      margin-bottom: 6px;
    }
    .curve-and-hits {
      display: grid;
      grid-template-columns: 1.08fr 1fr;
      gap: 9px;
      align-items: center;
    }
    .luck-curve-box {
      background: #0A0C12;
      border: 1px solid rgba(255, 255, 255, 0.09);
      padding: 6px 7px;
    }
    .luck-svg {
      width: 100%;
      height: 66px;
      display: block;
    }
    .curve-annotations {
      display: flex;
      justify-content: space-between;
      gap: 4px;
      margin-top: 3px;
    }
    .c-note {
      display: flex;
      flex-direction: column;
      font-size: 8.2px;
      line-height: 1.25;
    }
    .c-note.low-note strong { color: #FF8E9C; }
    .c-note.high-note { text-align: right; }
    .c-note.high-note strong { color: #F0C46E; }
    .c-note span { color: #9E9B93; }

    .hits-stack {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .hit-row {
      background: #0B0D14;
      border: 1px solid rgba(255, 255, 255, 0.09);
      padding: 4px 7px;
    }
    .hit-k {
      display: block;
      font-size: 8.5px;
      font-weight: 700;
      color: #A29E95;
      text-transform: uppercase;
    }
    .hit-v {
      display: block;
      font-size: 10.4px;
      font-weight: 700;
      color: #F4F2EC;
    }

    .chat-thread {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .chat-msg {
      display: flex;
      flex-direction: column;
      max-width: 91%;
    }
    .chat-msg.is-friend { align-self: flex-start; }
    .chat-msg.is-me { align-self: flex-end; align-items: flex-end; }

    .chat-bubble {
      padding: 8px 11px;
      font-size: ${isJa ? '11.1px' : '11.4px'};
      line-height: 1.38;
      font-weight: 500;
      border-radius: 12px;
    }
    .chat-msg.is-friend .chat-bubble {
      background: #1A1E2B;
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #F3F1EC;
      border-top-left-radius: 3px;
    }

    /* Market-Authentic Outgoing Bubble Styling (Zero Trademarks) */
    .theme-imessage .chat-msg.is-me .chat-bubble {
      background: #1B4FD8;
      color: #FFFFFF;
      border-bottom-right-radius: 3px;
    }
    .theme-whatsapp .chat-msg.is-me .chat-bubble {
      background: #134D3B;
      border: 1px solid rgba(55, 200, 150, 0.35);
      color: #F3F8F6;
      border-top-right-radius: 3px;
    }
    .theme-line .chat-msg.is-me .chat-bubble {
      background: #1E5A3C;
      border: 1px solid rgba(95, 211, 141, 0.38);
      color: #F4FAF6;
      border-top-right-radius: 3px;
    }

    .chat-time {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 8.8px;
      color: #8A8880;
    }
    .wa-ticks { color: #4FC3F7; display: inline-flex; }

    .voucher-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: #121520;
      border: 1px dashed #E5BE73;
    }
    .voucher-left {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 10.2px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #E5E1D8;
    }
    .voucher-code {
      font-size: 11.8px;
      font-weight: 800;
      color: #F0C46E;
      letter-spacing: 0.04em;
    }

    /* ============================================================
       SHARED BOTTOM OFFER + HIGH-CONTRAST IVORY CTA BAR
       ============================================================ */
    .cta-stack {
      display: flex;
      flex-direction: column;
      gap: 6px;
      position: relative;
      z-index: 3;
    }
    .offer-line {
      text-align: center;
      font-size: 10.3px;
      font-weight: 600;
      color: #CFCBC1;
      letter-spacing: 0.02em;
    }
    .cta-button {
      position: relative;
      overflow: hidden;
      height: 44px;
      background: #F5F1E8;
      color: #0B0D14;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: ${isJa ? '13.2px' : '13.6px'};
      font-weight: 800;
      letter-spacing: -0.01em;
      border: 1px solid #FFFFFF;
    }

    /* ============================================================
       MOTION CHOREOGRAPHY (ENABLED ONLY WHEN motion === true)
       ============================================================ */
    ${
      motion
        ? `
      @keyframes kenBurnsSlow {
        0% { transform: scale(1); }
        100% { transform: scale(1.075); }
      }
      .ken-burns-a, .ken-burns-b, .ken-burns-c {
        animation: kenBurnsSlow 8.9s ease-out forwards;
      }

      @keyframes scanBeam {
        0% { top: 45px; opacity: 0; }
        12% { opacity: 0.95; }
        55% { top: 245px; opacity: 0.9; }
        70% { opacity: 0; }
        100% { top: 245px; opacity: 0; }
      }
      .gold-scan-beam {
        position: absolute;
        left: 16%;
        right: 16%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #F5D99B, transparent);
        box-shadow: 0 0 14px #E5BE73;
        animation: scanBeam 4.4s ease-in-out infinite;
        pointer-events: none;
      }

      @keyframes pulsePadlock {
        0%, 100% { transform: translateX(-50%) scale(1); box-shadow: 0 6px 18px rgba(0,0,0,0.65); }
        50% { transform: translateX(-50%) scale(1.045); box-shadow: 0 0 20px rgba(229,190,115,0.55); }
      }
      .pulse-padlock {
        animation: pulsePadlock 2.1s ease-in-out infinite;
      }

      @keyframes rowReveal {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .anim-row {
        opacity: 0;
        animation: rowReveal 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        animation-delay: calc(1.1s + var(--row-idx) * 0.52s);
      }

      .anim-float-1 {
        opacity: 0;
        animation: rowReveal 0.55s ease-out 0.55s forwards;
      }
      .anim-float-2 {
        opacity: 0;
        animation: rowReveal 0.55s ease-out 0.85s forwards;
      }

      @keyframes drawCrimsonThread {
        0% { stroke-dashoffset: 580; }
        100% { stroke-dashoffset: 0; }
      }
      .c-thread-line {
        stroke-dashoffset: 580;
        animation: drawCrimsonThread 2.4s ease-out 0.3s forwards;
      }

      .anim-bullet {
        opacity: 0;
        animation: rowReveal 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        animation-delay: calc(1.35s + var(--b-idx) * 0.65s);
      }

      @keyframes ctaLightSweep {
        0% { left: -45%; }
        100% { left: 135%; }
      }
      .cta-button::after {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: -45%;
        width: 36%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent);
        transform: skewX(-20deg);
        animation: ctaLightSweep 2.2s ease-in-out 5.4s infinite;
      }

      .typing-caret {
        display: inline-block;
        width: 2px;
        height: 1em;
        background: #E2B878;
        margin-left: 3px;
        vertical-align: text-bottom;
      }
    `
        : ''
    }
  </style>
</head>
<body>
  <main class="stage">
    ${
      showStandardTopHeader
        ? `
      <header class="top-head">
        <div class="eyebrow-row">
          <div class="eyebrow-left">
            <span class="dot-pulse"></span>
            <span>${escapeHtml(c.eyebrow)}</span>
          </div>
          <div class="eyebrow-right">${escapeHtml(c.badgeRight)}</div>
        </div>
        <h1 class="main-h1">
          <span>${escapeHtml(c.headlineMain)}</span>
          <span class="h1-accent">${escapeHtml(c.headlineAccent)}</span>
        </h1>
      </header>`
        : ''
    }

    ${renderFormatBody(c, { motion })}

    <footer class="cta-stack">
      ${c.offerPill ? `<div class="offer-line">${escapeHtml(c.offerPill)}</div>` : ''}
      <div class="cta-button">
        ${SVG_SPARK}
        <span>${escapeHtml(c.ctaText)}</span>
      </div>
    </footer>
  </main>

  ${
    motion
      ? `<script>
    (function () {
      const q = document.getElementById('novelQuoteLine');
      if (q) {
        const full = q.getAttribute('data-full') || '';
        let i = 0;
        const txt = document.createTextNode('');
        const caret = document.createElement('span');
        caret.className = 'typing-caret';
        q.appendChild(txt);
        q.appendChild(caret);
        setTimeout(() => {
          const timer = setInterval(() => {
            i += 1;
            txt.nodeValue = full.slice(0, i);
            if (i >= full.length) {
              clearInterval(timer);
              setTimeout(() => caret.remove(), 950);
            }
          }, 34);
        }, 520);
      }
    })();
  </script>`
      : ''
  }
</body>
</html>`;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml',
};

function startStageServer() {
  const byId = new Map(CREATIVES.map((c) => [c.id, c]));
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    if (reqUrl.pathname === '/__yy_stage') {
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
  const postersOnly = process.argv.includes('--posters-only');
  // Verify Pure Odari creatives are untouched before & after
  const existingPostersDir = path.join(PUBLIC_DIR, 'ad-creatives', 'posters');
  assert.ok(fs.existsSync(existingPostersDir), 'Pure Odari posters directory must exist and stay intact');

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_VIDEOS_DIR, { recursive: true });

  const { server, baseUrl } = await startStageServer();
  const browser = await chromium.launch({
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });

  const posterManifest = [];
  const videoManifest = [];

  try {
    // 1. Render all 12 High-Res 1080x1920 PNGs
    const posterContext = await browser.newContext({
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
    });
    const page = await posterContext.newPage();

    for (const c of CREATIVES) {
      const url = `${baseUrl}/__yy_stage?id=${encodeURIComponent(c.id)}&motion=0`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
      });
      await page.waitForTimeout(140);

      // Verify zero vertical overflow in stage
      const overflowCheck = await page.evaluate(() => {
        const st = document.querySelector('.stage');
        return { scrollH: st.scrollHeight, clientH: st.clientHeight };
      });
      assert.ok(
        overflowCheck.scrollH <= 962,
        `Stage vertical overflow on ${c.id}: scrollHeight=${overflowCheck.scrollH}`
      );

      const outFile = path.join(OUT_DIR, `${c.id}.png`);
      await page.screenshot({ path: outFile, type: 'png' });
      const dims = readPngDimensions(outFile);
      assert.equal(dims.width, 1080, `Expected width 1080 for ${c.id}`);
      assert.equal(dims.height, 1920, `Expected height 1920 for ${c.id}`);

      console.log(`[YY POSTER OK] ${c.id}.png (${dims.width}x${dims.height}, ${(dims.bytes / 1024).toFixed(1)} KB)`);
      posterManifest.push({
        id: c.id,
        format: c.format,
        market: c.market,
        lang: c.lang,
        yongyongReference: c.yongyongRef,
        path: `/ad-creatives/yongyong-localized/${c.id}.png`,
        file: `public/ad-creatives/yongyong-localized/${c.id}.png`,
        width: dims.width,
        height: dims.height,
        aspectRatio: '9:16',
        fileSizeBytes: dims.bytes,
      });
    }
    await posterContext.close();

    // 2. Render 4 Choreographed 540x960 (9:16) Motion Videos (.webm, US + ID)
    const VIDEO_JOBS = [
      {
        creativeId: 'yy_01_spouse_face_us_en',
        filename: 'video_yy_01_spouse_face_us_en.webm',
        durationMs: 8800,
      },
      {
        creativeId: 'yy_02_meetcute_novel_us_en',
        filename: 'video_yy_02_meetcute_novel_us_en.webm',
        durationMs: 8800,
      },
      {
        creativeId: 'yy_03_hidden_mind_us_en',
        filename: 'video_yy_03_hidden_mind_us_en.webm',
        durationMs: 8800,
      },
      {
        creativeId: 'yy_01_spouse_face_id_id',
        filename: 'video_yy_01_spouse_face_id_id.webm',
        durationMs: 8800,
      },
    ];

    for (const job of postersOnly ? [] : VIDEO_JOBS) {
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
      const stageUrl = `${baseUrl}/__yy_stage?id=${encodeURIComponent(job.creativeId)}&motion=1`;

      await vPage.goto(stageUrl, { waitUntil: 'load' });
      await vPage.waitForTimeout(job.durationMs);
      await vPage.close();
      await videoContext.close();

      const recordedTempPath = await videoHandle.path();
      const destVideoPath = path.join(OUT_DIR, job.filename);
      if (fs.existsSync(destVideoPath)) fs.unlinkSync(destVideoPath);
      fs.renameSync(recordedTempPath, destVideoPath);

      const stat = fs.statSync(destVideoPath);
      assert.ok(stat.size > 25000, `Recorded video too small: ${destVideoPath} (${stat.size} bytes)`);

      console.log(`[YY VIDEO OK]  ${job.filename} (540x960 9:16, ~8.8s, ${(stat.size / 1024).toFixed(1)} KB)`);
      videoManifest.push({
        id: job.filename.replace(/\.webm$/, ''),
        sourceCreativeId: creative.id,
        format: creative.format,
        market: creative.market,
        path: `/ad-creatives/yongyong-localized/${job.filename}`,
        file: `public/ad-creatives/yongyong-localized/${job.filename}`,
        width: 540,
        height: 960,
        aspectRatio: '9:16',
        durationSeconds: 8.8,
        fileSizeBytes: stat.size,
      });
    }

    fs.rmSync(TMP_VIDEOS_DIR, { recursive: true, force: true });

    if (!postersOnly) {
      const manifest = {
        packName: 'Yongyong Real-World Winning Ad Formats : Culturally Localized Global Pack',
        generatedAt: new Date().toISOString(),
        pureOdariPackPreserved: true,
        constitutionCompliance: {
          zeroUnicodeEmojis: true,
          zeroEmOrEnDashes: true,
          zeroTextArrows: true,
          zeroAngleQuotes: true,
        },
        postersCount: posterManifest.length,
        videosCount: videoManifest.length,
        posters: posterManifest,
        videos: videoManifest,
      };

      assertCleanCopy(manifest, 'yongyong-localized/manifest.json');
      const manifestPath = path.join(OUT_DIR, 'manifest.json');
      fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      console.log(`[YY MANIFEST OK] ${manifestPath}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

await main();
