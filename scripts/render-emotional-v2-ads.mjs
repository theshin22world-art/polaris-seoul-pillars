// Soul by Seoul (soulbyseoul.com) — Emotional Mystery Ad Pack V2 Renderer
// Overhauls cold "stock-chart / HUD" Saju ads into warm, late-night intimate,
// maximum curiosity-gap (say 20%, hide 80%) 9:16 vertical creatives across US (en), Indonesia (id), and Japan (ja).
//
// Outputs to public/ads-emotional-v2/:
//   - posters/*.png  (9 x 1080x1920 9:16 high-res PNG stills: 3 funnels x 3 markets)
//   - videos/*.webm  (9 x 540x960 9:16 subtle cinematic motion loops: 3 funnels x 3 markets)
//   - manifest.json
//
// Strict Aesthetic & Symbol Rules:
//   - ZERO HUD grids, ZERO rectangular data boxes, ZERO percentage gauges, ZERO uppercase technical labels, ZERO Hanja formulas.
//   - ZERO emojis, ZERO em/en-dashes, ZERO text arrows, ZERO angle quotes.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(APP_ROOT, 'public');
const OUT_ROOT = path.join(PUBLIC_DIR, 'ads-emotional-v2');
const POSTERS_DIR = path.join(OUT_ROOT, 'posters');
const VIDEOS_DIR = path.join(OUT_ROOT, 'videos');
const TMP_VIDEOS_DIR = path.join(OUT_ROOT, '.tmp-video-capture');

const PLAYWRIGHT_ENTRY = 'C:/Users/user/Desktop/New opic/ocanspic-dev/node_modules/playwright/index.mjs';
const { chromium } = await import(pathToFileURL(PLAYWRIGHT_ENTRY).href);

const EMOJI_RE = /\p{Extended_Pictographic}/u;
const FORBIDDEN_TOKENS = [
  '\u2014',
  '\u2013',
  '&mdash;',
  '&ndash;',
  '->',
  '<-',
  '\u2192',
  '\u2190',
  '\u203A',
  '\u2039',
  '\u00AB',
  '\u00BB',
  '\u3008',
  '\u3009',
  '\u300A',
  '\u300B',
];

function assertCleanCopy(value, label) {
  if (typeof value === 'string') {
    assert.equal(EMOJI_RE.test(value), false, `Forbidden emoji in ${label}: "${value}"`);
    for (const tok of FORBIDDEN_TOKENS) {
      assert.equal(value.includes(tok), false, `Forbidden symbol "${tok}" in ${label}: "${value}"`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => assertCleanCopy(v, `${label}[${i}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      assertCleanCopy(v, `${label}.${k}`);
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

const CREATIVES = [
  // =========================================================================
  // 01. REUNION (Warm Twilight Hands + Glowing Silk Thread + Candlelight Bokeh)
  // =========================================================================
  {
    id: '01_reunion_us_en',
    funnel: 'reunion',
    funnelLabel: 'Reunion',
    targetRoute: '/reunion?lang=en&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_reunion_en',
    market: 'us_en',
    marketLabel: 'United States (EN)',
    lang: 'en',
    theme: 'candle-rose',
    bgImage: '/assets/yongyong/reunion_thread.png',
    bgVideo: null,
    timeWhisper: 'late night · 01:42 am',
    line1: "He hasn't forgotten you.",
    line2: 'He almost texted you twice last week...',
    cliffLead: 'until one quiet fear stopped him,',
    cliffBlurred: 'that your silence meant you already moved on.',
    ctaPill: "Read what he couldn't send · soulbyseoul.com",
    oldBeforePoster: '/ad-creatives/posters/02_guardian_reunion_us_en.png',
  },
  {
    id: '01_reunion_id_id',
    funnel: 'reunion',
    funnelLabel: 'Reunion (Balikan)',
    targetRoute: '/reunion?lang=id&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_reunion_id',
    market: 'id_id',
    marketLabel: 'Indonesia (ID)',
    lang: 'id',
    theme: 'candle-rose',
    bgImage: '/assets/yongyong/reunion_thread.png',
    bgVideo: null,
    timeWhisper: 'tengah malam · 01.42 wib',
    line1: 'Dia belum benar-benar melupakanmu.',
    line2: 'Minggu lalu dia hampir mengirim pesan dua kali...',
    cliffLead: 'sampai satu ketakutan pelan menahannya,',
    cliffBlurred: 'takut kamu sudah bahagia tanpanya malam ini.',
    ctaPill: 'Baca pesan yang tak jadi ia kirim · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/posters/02_guardian_reunion_id_id.png',
  },
  {
    id: '01_reunion_jp_ja',
    funnel: 'reunion',
    funnelLabel: 'Reunion (復縁)',
    targetRoute: '/reunion?lang=ja&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_reunion_ja',
    market: 'jp_ja',
    marketLabel: 'Japan (JA)',
    lang: 'ja',
    theme: 'candle-rose',
    bgImage: '/assets/yongyong/reunion_thread.png',
    bgVideo: null,
    timeWhisper: '深夜 1:42 · 言えなかった想い',
    line1: 'あの人はまだ、あなたを忘れていない。',
    line2: '先週も二度、送りかけた言葉を消している…',
    cliffLead: 'ただひとつの静かな怖さに指が止まったから、',
    cliffBlurred: 'もう自分の居場所はないと思ってしまった夜。',
    ctaPill: '送れなかった本音を読む · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/posters/02_guardian_reunion_jp_ja.png',
  },

  // =========================================================================
  // 02. MARRIAGE (Rainy Evening Bookstore Glow + Dreamy Veiled Encounter)
  // =========================================================================
  {
    id: '02_marriage_us_en',
    funnel: 'marriage',
    funnelLabel: 'Marriage',
    targetRoute: '/marriage?lang=en&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_marriage_en',
    market: 'us_en',
    marketLabel: 'United States (EN)',
    lang: 'en',
    theme: 'amber-rain',
    bgImage: '/assets/yongyong/marriage_vid_01_rain.jpg',
    bgVideo: '/assets/yongyong/marriage_encounter.webm',
    timeWhisper: 'a quiet evening · soul by seoul',
    line1: "You've already walked past the person you'll marry,",
    line2: "or you're four months away.",
    cliffLead: 'Only one small detail gives them away first...',
    cliffBlurred: 'the calm way they say your name when it rains.',
    ctaPill: 'See the first sign · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/yongyong-localized/yy_01_spouse_face_us_en.png',
  },
  {
    id: '02_marriage_id_id',
    funnel: 'marriage',
    funnelLabel: 'Marriage (Jodoh)',
    targetRoute: '/marriage?lang=id&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_marriage_id',
    market: 'id_id',
    marketLabel: 'Indonesia (ID)',
    lang: 'id',
    theme: 'amber-rain',
    bgImage: '/assets/yongyong/marriage_vid_01_rain.jpg',
    bgVideo: '/assets/yongyong/marriage_encounter.webm',
    timeWhisper: 'malam yang tenang · soul by seoul',
    line1: 'Mungkin kamu sudah berpapasan dengan jodohmu,',
    line2: 'atau tinggal empat bulan lagi.',
    cliffLead: 'Hanya satu hal kecil yang langsung membocorkannya...',
    cliffBlurred: 'cara tenangnya memanggil namamu di malam hujan.',
    ctaPill: 'Lihat tanda pertamanya · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/yongyong-localized/yy_01_spouse_face_id_id.png',
  },
  {
    id: '02_marriage_jp_ja',
    funnel: 'marriage',
    funnelLabel: 'Marriage (結婚・運命)',
    targetRoute: '/marriage?lang=ja&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_marriage_ja',
    market: 'jp_ja',
    marketLabel: 'Japan (JA)',
    lang: 'ja',
    theme: 'amber-rain',
    bgImage: '/assets/yongyong/marriage_vid_01_rain.jpg',
    bgVideo: '/assets/yongyong/marriage_encounter.webm',
    timeWhisper: '雨上がりの夜 · soul by seoul',
    line1: '結婚する人とは、もう街ですれ違っているか、',
    line2: 'あと四ヶ月で出会うことになっている。',
    cliffLead: '最初の夜、ひとつの小さな仕草で気づいてしまう…',
    cliffBlurred: '帰り道、何も言わず歩幅をそっと合わせてくれる人。',
    ctaPill: '最初のサインを見る · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/yongyong-localized/yy_01_spouse_face_jp_ja.png',
  },

  // =========================================================================
  // 03. LOVE / SERA (Warm Rain-Streaked Cafe Window & Two Hands Over Open Page)
  // =========================================================================
  {
    id: '03_love_sera_us_en',
    funnel: 'sera',
    funnelLabel: 'Love / Sera',
    targetRoute: '/sera?lang=en&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_love_en',
    market: 'us_en',
    marketLabel: 'United States (EN)',
    lang: 'en',
    theme: 'warm-cafe',
    bgImage: '/assets/yongyong/marriage_vid_02_cafe.jpg',
    bgVideo: null,
    timeWhisper: 'after midnight · soul by seoul',
    line1: 'The next person who falls for you',
    line2: "won't be your usual type at all.",
    cliffLead: "You'll know the night they quietly ask you...",
    cliffBlurred: 'if you made it home safe before anyone else noticed.',
    ctaPill: 'Read how your night begins · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/posters/01_sera_love_us_en.png',
  },
  {
    id: '03_love_sera_id_id',
    funnel: 'sera',
    funnelLabel: 'Love / Sera (Cinta)',
    targetRoute: '/sera?lang=id&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_love_id',
    market: 'id_id',
    marketLabel: 'Indonesia (ID)',
    lang: 'id',
    theme: 'warm-cafe',
    bgImage: '/assets/yongyong/marriage_vid_02_cafe.jpg',
    bgVideo: null,
    timeWhisper: 'lewat tengah malam · soul by seoul',
    line1: 'Orang berikutnya yang jatuh cinta padamu',
    line2: 'sama sekali bukan tipe yang biasa kamu kejar.',
    cliffLead: 'Kamu baru sadar malam saat dia pelan bertanya...',
    cliffBlurred: 'sudah sampai rumah dengan aman malam ini belum.',
    ctaPill: 'Baca awal malammu · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/posters/01_sera_love_id_id.png',
  },
  {
    id: '03_love_sera_jp_ja',
    funnel: 'sera',
    funnelLabel: 'Love / Sera (恋愛)',
    targetRoute: '/sera?lang=ja&utm_source=paid_social&utm_medium=emotional_v2&utm_campaign=sbs_love_ja',
    market: 'jp_ja',
    marketLabel: 'Japan (JA)',
    lang: 'ja',
    theme: 'warm-cafe',
    bgImage: '/assets/yongyong/marriage_vid_02_cafe.jpg',
    bgVideo: null,
    timeWhisper: '午前0時すぎ · soul by seoul',
    line1: '次にあなたを深く愛する人は、',
    line2: 'これまで追いかけてきたタイプとはまるで違う。',
    cliffLead: 'ある夜、ふと投げかけられる一言で恋が始まる…',
    cliffBlurred: '無理して笑わなくていいよ、と静かに言われる夜。',
    ctaPill: 'その夜の続きを見る · soulbyseoul.com',
    oldBeforePoster: '/ad-creatives/posters/01_sera_love_jp_ja.png',
  },
];

assertCleanCopy(
  CREATIVES.map(({ bgImage, bgVideo, targetRoute, oldBeforePoster, ...copyFields }) => copyFields),
  'EMOTIONAL_V2_CREATIVES'
);

function buildCreativeHtml(c, { motion = false } = {}) {
  const isJa = c.lang === 'ja';

  const mediaStyle =
    c.theme === 'candle-rose'
      ? 'object-position: 50% 42%; filter: saturate(1.12) contrast(0.98) sepia(0.18) brightness(0.92); transform: scale(1.06);'
      : c.theme === 'amber-rain'
        ? 'object-position: 50% 28%; filter: blur(4.2px) saturate(1.12) sepia(0.16) brightness(0.86); transform: scale(1.08);'
        : 'object-position: 62% 84%; filter: blur(1.8px) saturate(1.14) sepia(0.18) brightness(0.86); transform: scale(1.24);';

  const gradientOverlay =
    c.theme === 'candle-rose'
      ? `radial-gradient(circle at 50% 34%, rgba(255, 186, 150, 0.16) 0%, rgba(36, 17, 24, 0.35) 52%, rgba(16, 9, 14, 0.92) 100%),
         linear-gradient(180deg, rgba(22, 12, 18, 0.42) 0%, rgba(22, 12, 18, 0.12) 34%, rgba(21, 11, 16, 0.76) 66%, rgba(15, 8, 12, 0.96) 100%)`
      : c.theme === 'amber-rain'
        ? `radial-gradient(circle at 26% 32%, rgba(255, 202, 138, 0.22) 0%, rgba(28, 19, 16, 0.32) 48%, rgba(15, 11, 12, 0.92) 100%),
           linear-gradient(180deg, rgba(20, 14, 12, 0.36) 0%, rgba(20, 14, 12, 0.14) 36%, rgba(20, 13, 12, 0.78) 65%, rgba(14, 10, 10, 0.96) 100%)`
        : `radial-gradient(circle at 38% 26%, rgba(255, 194, 128, 0.24) 0%, rgba(30, 18, 14, 0.34) 50%, rgba(16, 10, 10, 0.93) 100%),
           linear-gradient(180deg, rgba(24, 15, 12, 0.38) 0%, rgba(24, 15, 12, 0.16) 34%, rgba(20, 12, 11, 0.80) 65%, rgba(14, 9, 9, 0.96) 100%)`;

  const mediaTag =
    motion && c.bgVideo
      ? `<video class="bg-photo ${motion ? 'is-motion' : ''}" src="${escapeHtml(c.bgVideo)}" poster="${escapeHtml(c.bgImage)}" autoplay muted loop playsinline></video>`
      : `<img class="bg-photo ${motion ? 'is-motion' : ''}" src="${escapeHtml(c.bgImage)}" alt="" />`;

  return `<!DOCTYPE html>
<html lang="${escapeHtml(c.lang)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=540, height=960, initial-scale=1" />
  <title>${escapeHtml(c.id)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Inter:wght@300;400;500&family=Noto+Serif+JP:wght@300;400;500&family=Shippori+Mincho:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --serif: ${isJa ? "'Shippori Mincho', 'Noto Serif JP', serif" : "'Cormorant Garamond', Georgia, serif"};
      --sans: ${isJa ? "'Shippori Mincho', 'Noto Serif JP', sans-serif" : "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"};
      --cream: #FAF3EB;
      --champagne: #F3DEC8;
      --rose-mist: rgba(248, 224, 206, 0.78);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 540px;
      height: 960px;
      overflow: hidden;
      background: #120B0E;
      color: var(--cream);
      -webkit-font-smoothing: antialiased;
    }

    .canvas {
      position: relative;
      width: 540px;
      height: 960px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 64px 42px 86px 42px;
    }

    .bg-wrap {
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
    }

    .bg-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      ${mediaStyle}
      transition: transform 7s ease-out;
    }

    .bg-photo.is-motion {
      animation: slowBreath 6.8s ease-in-out infinite alternate;
    }

    @keyframes slowBreath {
      0% { transform: scale(${c.theme === 'warm-cafe' ? '1.22' : '1.05'}) translate3d(0, 0, 0); }
      100% { transform: scale(${c.theme === 'warm-cafe' ? '1.30' : '1.12'}) translate3d(-6px, -8px, 0); }
    }

    .warm-wash {
      position: absolute;
      inset: 0;
      z-index: 1;
      background: ${gradientOverlay};
      pointer-events: none;
    }

    /* Soft dreamy candlelight & moonlight bokeh orbs */
    .bokeh-layer {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      overflow: hidden;
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(26px);
      mix-blend-mode: screen;
      opacity: 0.42;
    }

    .orb.o1 {
      width: 190px;
      height: 190px;
      top: 12%;
      left: -24px;
      background: radial-gradient(circle, rgba(255, 198, 140, 0.55), rgba(255, 198, 140, 0) 70%);
      ${motion ? 'animation: floatOrb1 6.5s ease-in-out infinite alternate;' : ''}
    }

    .orb.o2 {
      width: 230px;
      height: 230px;
      top: 28%;
      right: -46px;
      background: radial-gradient(circle, rgba(255, 164, 148, 0.44), rgba(255, 164, 148, 0) 72%);
      ${motion ? 'animation: floatOrb2 6.8s ease-in-out infinite alternate;' : ''}
    }

    .orb.o3 {
      width: 150px;
      height: 150px;
      bottom: 26%;
      left: 16%;
      background: radial-gradient(circle, rgba(255, 214, 165, 0.34), rgba(255, 214, 165, 0) 70%);
      ${motion ? 'animation: floatOrb1 5.6s ease-in-out infinite alternate-reverse;' : ''}
    }

    .orb.o4 {
      width: 84px;
      height: 84px;
      top: 44%;
      left: 62%;
      filter: blur(14px);
      background: radial-gradient(circle, rgba(255, 224, 184, 0.48), rgba(255, 224, 184, 0) 70%);
      ${motion ? 'animation: pulseGlow 4.2s ease-in-out infinite alternate;' : ''}
    }

    @keyframes floatOrb1 {
      0% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.36; }
      100% { transform: translate3d(14px, -16px, 0) scale(1.12); opacity: 0.54; }
    }

    @keyframes floatOrb2 {
      0% { transform: translate3d(0, 0, 0) scale(1.04); opacity: 0.34; }
      100% { transform: translate3d(-16px, 14px, 0) scale(1.15); opacity: 0.50; }
    }

    @keyframes pulseGlow {
      0% { opacity: 0.24; transform: scale(0.92); }
      100% { opacity: 0.56; transform: scale(1.14); }
    }

    /* Subtle analog film grain */
    .film-grain {
      position: absolute;
      inset: 0;
      z-index: 3;
      opacity: 0.055;
      pointer-events: none;
      background-image: radial-gradient(rgba(255, 245, 235, 0.8) 0.6px, transparent 0.6px);
      background-size: 4px 4px;
    }

    /* Top delicate whisper signature */
    .top-whisper {
      position: relative;
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 5px;
      padding-top: 6px;
    }

    .brand-script {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-weight: 500;
      font-size: 23px;
      letter-spacing: 0.04em;
      color: rgba(250, 243, 235, 0.92);
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45);
    }

    .time-note {
      font-family: var(--sans);
      font-weight: 300;
      font-size: 11.5px;
      letter-spacing: 0.12em;
      color: rgba(243, 222, 200, 0.66);
    }

    /* Bottom-center intimate confession & curiosity-gap block */
    .letter-zone {
      position: relative;
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 22px;
      margin-top: auto;
      margin-bottom: 34px;
    }

    .candle-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #F6CFA6;
      box-shadow: 0 0 14px 4px rgba(246, 207, 166, 0.52);
      opacity: 0.88;
    }

    .thought-lines {
      display: flex;
      flex-direction: column;
      gap: ${isJa ? '10px' : '6px'};
    }

    .thought-line {
      font-family: var(--serif);
      font-weight: ${isJa ? '400' : '500'};
      font-style: ${isJa ? 'normal' : 'italic'};
      font-size: ${isJa ? '20.5px' : c.lang === 'id' ? '29.5px' : '33px'};
      line-height: ${isJa ? '1.62' : '1.27'};
      letter-spacing: ${isJa ? '0.02em' : '-0.005em'};
      line-break: strict;
      color: #FFF9F3;
      text-shadow: 0 4px 26px rgba(8, 4, 6, 0.72);
      ${motion ? 'opacity: 0; transform: translateY(10px); animation: fadeLetter 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;' : ''}
    }

    .thought-line.l2 {
      ${motion ? 'animation-delay: 0.85s;' : ''}
      color: #F7E6D5;
    }

    .cliffhanger-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding-top: 4px;
      max-width: 446px;
      ${motion ? 'opacity: 0; transform: translateY(10px); animation: fadeLetter 1.35s cubic-bezier(0.22, 1, 0.36, 1) 1.95s forwards;' : ''}
    }

    .cliff-lead {
      font-family: var(--serif);
      font-style: ${isJa ? 'normal' : 'italic'};
      font-weight: 400;
      font-size: ${isJa ? '18.5px' : '22.5px'};
      line-height: ${isJa ? '1.55' : '1.35'};
      color: rgba(245, 223, 202, 0.88);
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.65);
    }

    .cliff-secret {
      position: relative;
      display: inline-block;
      font-family: var(--serif);
      font-style: ${isJa ? 'normal' : 'italic'};
      font-weight: 400;
      font-size: ${isJa ? '18px' : '22px'};
      line-height: 1.38;
      color: rgba(250, 232, 214, 0.86);
      filter: blur(3.7px);
      user-select: none;
      opacity: 0.9;
      ${motion ? 'animation: veilBreath 3.2s ease-in-out 2.8s infinite alternate;' : ''}
    }

    @keyframes veilBreath {
      0% { filter: blur(3.4px); opacity: 0.80; }
      100% { filter: blur(4.8px); opacity: 0.95; }
    }

    @keyframes fadeLetter {
      to { opacity: 1; transform: translateY(0); }
    }

    /* Soft glowing pill CTA — zero harsh corners, zero loud sales text */
    .cta-zone {
      position: relative;
      z-index: 5;
      display: flex;
      justify-content: center;
      width: 100%;
      ${motion ? 'opacity: 0; transform: translateY(8px); animation: fadeLetter 1.2s cubic-bezier(0.22, 1, 0.36, 1) 2.75s forwards;' : ''}
    }

    .soft-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 15px 26px;
      border-radius: 999px;
      background: rgba(250, 240, 230, 0.14);
      border: 1px solid rgba(250, 232, 212, 0.34);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow:
        0 10px 34px rgba(8, 4, 6, 0.46),
        inset 0 1px 0 rgba(255, 255, 255, 0.18);
      color: #FFF8F1;
      font-family: var(--sans);
      font-weight: 400;
      font-size: ${isJa ? '13px' : c.lang === 'id' ? '12.8px' : '13.5px'};
      letter-spacing: 0.02em;
      white-space: nowrap;
    }

    .pill-glow-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #F6CFA6;
      box-shadow: 0 0 8px rgba(246, 207, 166, 0.85);
      flex: none;
    }
  </style>
</head>
<body>
  <main class="canvas">
    <div class="bg-wrap">
      ${mediaTag}
    </div>
    <div class="warm-wash"></div>
    <div class="bokeh-layer" aria-hidden="true">
      <span class="orb o1"></span>
      <span class="orb o2"></span>
      <span class="orb o3"></span>
      <span class="orb o4"></span>
    </div>
    <div class="film-grain" aria-hidden="true"></div>

    <header class="top-whisper">
      <div class="brand-script">Soul by Seoul</div>
      <div class="time-note">${escapeHtml(c.timeWhisper)}</div>
    </header>

    <section class="letter-zone">
      <span class="candle-dot" aria-hidden="true"></span>
      <div class="thought-lines">
        <p class="thought-line l1">${escapeHtml(c.line1)}</p>
        <p class="thought-line l2">${escapeHtml(c.line2)}</p>
      </div>
      <div class="cliffhanger-wrap">
        <p class="cliff-lead">${escapeHtml(c.cliffLead)}</p>
        <p class="cliff-secret" aria-hidden="true">${escapeHtml(c.cliffBlurred)}</p>
      </div>
    </section>

    <footer class="cta-zone">
      <div class="soft-pill">
        <span class="pill-glow-dot"></span>
        <span>${escapeHtml(c.ctaPill)}</span>
      </div>
    </footer>
  </main>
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
    if (reqUrl.pathname === '/__stage') {
      const id = reqUrl.searchParams.get('id') || '';
      const motion = reqUrl.searchParams.get('motion') === '1';
      const creative = byId.get(id);
      if (!creative) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(buildCreativeHtml(creative, { motion }));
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
      resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` });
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

  const { server, baseUrl } = await startStageServer();
  const browser = await chromium.launch({
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });

  const itemsManifest = [];

  try {
    // 1. Render all 9 high-res 1080x1920 PNG vertical stills
    const posterContext = await browser.newContext({
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
    });
    const page = await posterContext.newPage();

    for (const c of CREATIVES) {
      await page.goto(`${baseUrl}/__stage?id=${encodeURIComponent(c.id)}&motion=0`, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
      });
      await page.waitForTimeout(160);

      const outPng = path.join(POSTERS_DIR, `${c.id}.png`);
      await page.screenshot({ path: outPng, type: 'png' });
      const dims = readPngDimensions(outPng);
      assert.equal(dims.width, 1080, `Expected width 1080 for ${c.id}`);
      assert.equal(dims.height, 1920, `Expected height 1920 for ${c.id}`);
      console.log(`[V2 STILL OK] ${c.id}.png (${dims.width}x${dims.height}, ${(dims.bytes / 1024).toFixed(1)} KB)`);

      itemsManifest.push({
        id: c.id,
        funnel: c.funnel,
        funnelLabel: c.funnelLabel,
        market: c.market,
        marketLabel: c.marketLabel,
        lang: c.lang,
        targetRoute: c.targetRoute,
        brandDomainUrl: `https://soulbyseoul.com${c.targetRoute}`,
        posterPath: `/ads-emotional-v2/posters/${c.id}.png`,
        videoPath: `/ads-emotional-v2/videos/${c.id}.webm`,
        oldBeforePoster: c.oldBeforePoster,
        width: 1080,
        height: 1920,
        posterBytes: dims.bytes,
        copy: {
          line1: c.line1,
          line2: c.line2,
          cliffLead: c.cliffLead,
          ctaPill: c.ctaPill,
        },
      });
    }
    await posterContext.close();

    // 2. Render subtle 6.4s cinematic .webm motion loops for all 9 localized ads (or filtered subset)
    const videoFilter = process.env.VIDEO_FILTER || '';
    for (const item of itemsManifest) {
      const existingVid = path.join(VIDEOS_DIR, `${item.id}.webm`);
      if (videoFilter && !item.id.includes(videoFilter) && fs.existsSync(existingVid)) {
        item.videoBytes = fs.statSync(existingVid).size;
        item.videoDurationSec = 6.4;
        continue;
      }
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
      await vPage.goto(`${baseUrl}/__stage?id=${encodeURIComponent(item.id)}&motion=1`, { waitUntil: 'load' });
      await vPage.evaluate(async () => {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
      });
      await vPage.waitForTimeout(6200);
      await vPage.close();
      await videoContext.close();

      const tmpVideoPath = await videoHandle.path();
      const destVideoPath = path.join(VIDEOS_DIR, `${item.id}.webm`);
      if (fs.existsSync(destVideoPath)) fs.unlinkSync(destVideoPath);
      fs.renameSync(tmpVideoPath, destVideoPath);

      const vStat = fs.statSync(destVideoPath);
      assert.ok(vStat.size > 15000, `Video file too small: ${destVideoPath} (${vStat.size} bytes)`);
      item.videoBytes = vStat.size;
      item.videoDurationSec = 6.4;
      console.log(`[V2 VIDEO OK] ${item.id}.webm (540x960, ~6.4s, ${(vStat.size / 1024).toFixed(1)} KB)`);
    }

    fs.rmSync(TMP_VIDEOS_DIR, { recursive: true, force: true });

    const manifest = {
      brand: 'Soul by Seoul',
      domain: 'soulbyseoul.com',
      packName: 'Soul by Seoul — Soft Intimate Curiosity-Gap Emotional Ad Pack V2',
      generatedAt: new Date().toISOString(),
      designRules: {
        zeroHudGrids: true,
        zeroDataBoxes: true,
        zeroPercentageGauges: true,
        zeroUppercaseJargon: true,
        zeroHanjaFormulas: true,
        curiosityRatio: 'Say 20% emotional whisper, blur/veil 80% answer',
      },
      count: itemsManifest.length,
      items: itemsManifest,
    };

    const manifestPath = path.join(OUT_ROOT, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`[V2 MANIFEST OK] ${manifestPath}`);
  } finally {
    await browser.close();
    server.close();
  }
}

await main();
