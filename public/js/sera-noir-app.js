// SERA NOIR CLIENT ENGINE V2: Real WebM Motion Video Stage, In-Place CSS Grid Typing,
// US Email-Only Lead Gate, Borderless Original Visual Rhythm, Pastel Yin-Yang Five-Element Charts,
// Gothic Lace & Chess Four-Pillars Graphics, Scroll-Up Reveal Header, and Split-Ticket Question Pass Drawer.
// Strictly adheres to GEMINI.md Sec 5 symbol constitution (zero emojis, em-dashes, text arrows, or angle quotes).

(function () {
  'use strict';

  const ART_MAP = {
    hero_match: '/assets/sera/hero_match.jpg',
    chessboard: '/assets/sera/chessboard.jpg',
    closeup_gaze: '/assets/sera/closeup_gaze.jpg',
    neon_alley: '/assets/sera/neon_alley.jpg',
    incense_heart: '/assets/sera/incense_heart.jpg',
    mirror_silhouette: '/assets/sera/mirror_silhouette.jpg',
    cracked_heart: '/assets/sera/cracked_heart.jpg',
    spouse_male: '/assets/sera/spouse_male.jpg',
    spouse_female: '/assets/sera/spouse_female.jpg',
  };

  const VIDEO_MAP = {
    hero_match: '/assets/sera/hero_match.webm',
    chessboard: '/assets/sera/chessboard.webm',
    closeup_gaze: '/assets/sera/closeup_gaze.webm',
    neon_alley: '/assets/sera/neon_alley.webm',
    incense_heart: '/assets/sera/incense_heart.webm',
    mirror_silhouette: '/assets/sera/mirror_silhouette.webm',
  };

  // Exact Cue-Point & Daisy-Chain Playback Specification (Decoded from 24fps Original Storyboards)
  const MOTION_CUE_SPEC = {
    intro: { slot: '01_intro', mode: 'ambient', src: '/assets/sera/hero_match.webm', mime: 'video/webm', poster: '/assets/sera/hero_match.jpg', rate: 1.0, tapAt: null, loop: true, holdOnRepeat: false },
    chess: { slot: '02_chess', mode: 'ambient', src: '/assets/sera/chessboard.webm', mime: 'video/webm', poster: '/assets/sera/chessboard.jpg', rate: 1.4, tapAt: 3.62, loop: true, holdOnRepeat: true },
    knight: { slot: '03_knight', mode: 'ambient', src: '/assets/sera/neon_alley.webm', mime: 'video/webm', poster: '/assets/sera/neon_alley.jpg', rate: 1.8, tapAt: 4.48, loop: true, holdOnRepeat: false },
    blackpawn: { slot: '04_blackpawn', mode: 'ambient', src: '/assets/sera/mirror_silhouette.webm', mime: 'video/webm', poster: '/assets/sera/mirror_silhouette.jpg', rate: 1.6, tapAt: 4.2, loop: true, holdOnRepeat: false },
    armsfold: { slot: '05_armsfold', mode: 'ambient', src: '/assets/sera/incense_heart.webm', mime: 'video/webm', poster: '/assets/sera/incense_heart.jpg', rate: 1.6, tapAt: 2.5, loop: true, holdOnRepeat: true },
    closeup: { slot: '06_closeup', mode: 'ambient', src: '/assets/sera/closeup_gaze.webm', mime: 'video/webm', poster: '/assets/sera/closeup_gaze.jpg', rate: 1.6, tapAt: 4.6, loop: true, holdOnRepeat: false },
    emailStatic: '/assets/sera/hero_match.jpg',
  };

  const SVG_LOCK =
    '<svg class="sr-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  const SVG_PIN =
    '<svg class="sr-svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';
  const SVG_ALERT =
    '<svg class="sr-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
  const SVG_CHECK =
    '<svg class="sr-svg-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const SVG_SPARK =
    '<svg class="sr-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path></svg>';
  const SVG_STAR_RED =
    '<svg class="sr-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="#ff3b4e" stroke="#ff3b4e" stroke-width="1.4" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';

  // 4 Ivory 3D-Shaded Chess Pieces for Prophetic Four-Pillars Card (Pawn, Queen, Knight, Rook)
  const CHESS_SVGS = [
    '<svg width="34" height="44" viewBox="0 0 36 46" fill="none" aria-hidden="true"><defs><linearGradient id="cp0" x1="6" y1="4" x2="30" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#fff6eb"/><stop offset="0.55" stop-color="#e7cdb5"/><stop offset="1" stop-color="#9e765a"/></linearGradient></defs><circle cx="18" cy="12" r="6.5" fill="url(#cp0)"/><path d="M13 19h10l-2 13h5l2 5H8l2-5h5l-2-13z" fill="url(#cp0)"/><rect x="7" y="38" width="22" height="4" rx="2" fill="url(#cp0)"/></svg>',
    '<svg width="36" height="46" viewBox="0 0 36 46" fill="none" aria-hidden="true"><defs><linearGradient id="cp1" x1="6" y1="2" x2="30" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#fff8f0"/><stop offset="0.55" stop-color="#ebd1b9"/><stop offset="1" stop-color="#a3785b"/></linearGradient></defs><circle cx="18" cy="5.5" r="2.6" fill="url(#cp1)"/><path d="M10 10l4 4 4-5 4 5 4-4-2 8H12l-2-8z" fill="url(#cp1)"/><path d="M13 19h10l-1.5 14H26l2 4H8l2-4h4.5L13 19z" fill="url(#cp1)"/><rect x="7" y="38.5" width="22" height="4" rx="2" fill="url(#cp1)"/></svg>',
    '<svg width="36" height="46" viewBox="0 0 36 46" fill="none" aria-hidden="true"><defs><linearGradient id="cp2" x1="6" y1="4" x2="30" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#fff7ed"/><stop offset="0.55" stop-color="#e6cbb2"/><stop offset="1" stop-color="#9d7356"/></linearGradient></defs><path d="M22 7l-3 3-6 2-3 6 4 2 3-2-2 7-4 8h16l-1-13c2-3 2-9-4-13z" fill="url(#cp2)"/><rect x="8" y="34" width="20" height="3.5" rx="1.5" fill="url(#cp2)"/><rect x="6.5" y="38.5" width="23" height="4" rx="2" fill="url(#cp2)"/></svg>',
    '<svg width="34" height="44" viewBox="0 0 36 46" fill="none" aria-hidden="true"><defs><linearGradient id="cp3" x1="6" y1="4" x2="30" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#fff6ec"/><stop offset="0.55" stop-color="#e5cab0"/><stop offset="1" stop-color="#9b7155"/></linearGradient></defs><path d="M10 8h3.5v3.5h3V8h3v3.5h3V8H26v8H10V8z" fill="url(#cp3)"/><path d="M12.5 17h11l1.5 16H11l1.5-16z" fill="url(#cp3)"/><rect x="8" y="34" width="20" height="3.5" rx="1.5" fill="url(#cp3)"/><rect x="6.5" y="38.5" width="23" height="4" rx="2" fill="url(#cp3)"/></svg>',
  ];

  // Cute 12-Zodiac Animal Circular SVG Avatars for Review Cards (Original 130100 Benchmark)
  function buildZodiacAvatarSvg(idx) {
    const palettes = [
      { bg: '#20261e', body: '#9be189', ear: '#76c464' }, // Snake / Mint
      { bg: '#271e19', body: '#c88d65', ear: '#9e6844' }, // Monkey / Warm Brown
      { bg: '#232327', body: '#e5e6eb', ear: '#f4b3be' }, // Mouse / White
      { bg: '#281d20', body: '#f7c6d0', ear: '#ec96a8' }, // Rabbit / Rose
      { bg: '#262119', body: '#f2cf7e', ear: '#d1a447' }, // Tiger / Gold
      { bg: '#1b2429', body: '#9ec9f2', ear: '#6fa4d8' }, // Dragon / Sky
    ];
    const p = palettes[idx % palettes.length];
    return `<svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true" style="border-radius:50%;flex-shrink:0;">
      <circle cx="22" cy="22" r="22" fill="${p.bg}"/>
      <circle cx="13" cy="14" r="5" fill="${p.ear}"/>
      <circle cx="31" cy="14" r="5" fill="${p.ear}"/>
      <circle cx="22" cy="23" r="11.5" fill="${p.body}"/>
      <circle cx="18" cy="21.5" r="1.7" fill="#1e1517"/>
      <circle cx="26" cy="21.5" r="1.7" fill="#1e1517"/>
      <ellipse cx="22" cy="25" rx="2.3" ry="1.5" fill="#d96b78"/>
    </svg>`;
  }

  // 5 Mascot Expression SVGs for Epilogue CSAT Rating (Original 133421 Benchmark)
  function buildCsatMascotSvg(level, isActive) {
    const bg = isActive ? '#ffd6de' : '#3a3436';
    const horn = isActive ? '#ff8fa0' : '#524a4d';
    const stroke = isActive ? '#2d1216' : '#191416';
    const mouths = [
      'M17 29 Q22 25 27 29',
      'M18 28 Q22 26 26 28',
      'M18 27 L26 27',
      'M17 26 Q22 30 27 26',
      'M16 25 Q22 32 28 25',
    ];
    return `<svg width="46" height="46" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M12 14 L15 7 L19 13 Z" fill="${horn}"/>
      <path d="M32 14 L29 7 L25 13 Z" fill="${horn}"/>
      <circle cx="22" cy="24" r="14" fill="${bg}"/>
      <circle cx="17" cy="21" r="1.7" fill="${stroke}"/>
      <circle cx="27" cy="21" r="1.7" fill="${stroke}"/>
      <path d="${mouths[level] || mouths[4]}" stroke="${stroke}" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>`;
  }

  const TOAST_HOOKS = [
    '세라를 만난 18,520명이 평균 4.96점을 줬어요',
    '위로는 딴 데서 받아, 날짜만 찍는 직설 연애명리',
    '네 다음 사랑, 얼굴 결과 성씨 초성부터 시작 날짜까지',
    '하필 피크 주간에 겹치는 배우자궁 충(沖) 주의일까지',
  ];

  const REVIEWS_DATA = [
    { user: '정*원 님', ilju: '을사일주', stemKo: '을목', date: '2026.12.08', tag: '날짜 적중', text: '리포트가 가독성이 좋게 잘 정리되어 있어서 보기 정말 편해요. 원래 최소 한 달은 지켜보다 마음을 여는 편인데 내 경계 지수랑 도지는 날짜까지 딱 맞춰서 놀랐어요.' },
    { user: '김*빈 님', ilju: '임신일주', stemKo: '임수', date: '2026.12.08', tag: '관상 일치', text: '두루뭉술한 위로가 아니라 지난번 연애가 왜 3주 차에 식었는지 음양오행이랑 지장간으로 정확히 짚어서 소름 돋았어요. 찍어준 주간에 실제로 모임 자리가 잡혔습니다.' },
    { user: '고*정 님', ilju: '무자일주', stemKo: '무토', date: '2026.12.07', tag: '공략법 실전', text: '명쾌한 풀이를 통해 잘 익혀두고 그 시기가 왔을 때 그대로 써먹어볼게요. 수요일 밤 시간대에 가볍게 한 문장 던지라는 공략법이 진짜 실전용입니다.' },
    { user: '박*연 님', ilju: '병자일주', stemKo: '병화', date: '2026.12.07', tag: '초성 일치', text: '피해야 할 사람이랑 다가올 사람 얼굴 결 구분해준 4장이랑 5장이 미쳤어요. 애매하던 썸 정리하고 마음까지 편해졌습니다.' },
    { user: '이*람 님', ilju: '갑오일주', stemKo: '갑목', date: '2026.12.06', tag: '질문하기 강추', text: '본문 읽다가 이 페이지에서 질문하기로 상대방 생년월일 넣어서 물어봤는데 두 사람 일지 합이랑 연락 타이밍까지 바로 계산해 줘서 돈값 이상입니다.' },
    { user: '최*아 님', ilju: '신유일주', stemKo: '신금', date: '2026.12.05', tag: '정밀 만세력', text: '절기랑 진태양시 보정, 음력 변환까지 정확하게 돌아가서 다른 AI 사주에서 틀리게 나오던 제 일주랑 용신이 정통 만세력이랑 완벽히 일치해요.' },
  ];

  const PREVIEW_TOC_SPEC = [
    { part: '인트로', items: [{ num: 0, title: '들어가며 · 정식 감정서 표지' }] },
    {
      part: '제 1 부 · 문이 열리는 때',
      items: [
        { num: 1, title: '01 세라가 본 너 (원국·음양오행·지장간)' },
        { num: 2, title: '02 문이 열리는 때 (12개월 흐름·디데이)' },
        { num: 3, title: '03 네 평생 연애운의 모양 (10년 대운)' },
      ],
    },
    {
      part: '제 2 부 · 네 앞에 설 얼굴',
      items: [
        { num: 4, title: '04 네 앞에 설 얼굴 (관상·스펙)' },
        { num: 5, title: '05 성씨 초성과 만나는 경로' },
      ],
    },
    {
      part: '제 3 부 · 연애 비수기',
      items: [
        { num: 6, title: '06 네가 지쳤던 이유 (6축 성향)' },
        { num: 7, title: '07 연애를 쉬어야 하는 때' },
        { num: 8, title: '08 피크 주간에 도지는 습관 (12일 주기)' },
        { num: 9, title: '09 공백기 인연이 독인 이유' },
      ],
    },
    {
      part: '제 4 부 · 상대방 공략법',
      items: [
        { num: 10, title: '10 사주에서 보이는 네 연애지수' },
        { num: 11, title: '11 상대가 너한테 빠져드는 포인트' },
        { num: 12, title: '12 연락해야 하는 요일과 시간대' },
        { num: 13, title: '13 네가 남긴 질문에 대한 세라의 직답' },
      ],
    },
    { part: '마무리', items: [{ num: 14, title: '세라의 마지막 편지 및 인연 인장' }] },
  ];

  const ELEMENT_PASTEL_CLASS = {
    wood: 'sr-pastel-wood',
    fire: 'sr-pastel-fire',
    earth: 'sr-pastel-earth',
    metal: 'sr-pastel-metal',
    water: 'sr-pastel-water',
    Wood: 'sr-pastel-wood',
    Fire: 'sr-pastel-fire',
    Earth: 'sr-pastel-earth',
    Metal: 'sr-pastel-metal',
    Water: 'sr-pastel-water',
  };

  const ELEMENT_PASTEL_HEX = {
    Wood: '#a8ebd0',
    Fire: '#f3b3ba',
    Earth: '#efe19c',
    Metal: '#dcdde2',
    Water: '#bcd8f6',
  };

  const state = {
    screen: 'screenIntro',
    wizStep: 1,
    activeWizardKey: '',
    cueRafId: 0,
    pausedAtCue: null,
    typingTimer: null,
    reviewPage: 0,
    selectedPkg: 'single',
    selectedPkgDiscount: 19100,
    selectedPassCount: 7, // Default recommended Standard 7-pack matching 132244
    exitIntentShown: false,
    midFeedbackShown: false,
    isPaid: false,
    currentChapter: 1, // 1..13, 14 = epilogue
    selectedDonutEl: 'Wood',
    selectedMonthIdx: 1,
    selectedDaeunIdx: 2,
    selectedCsatIdx: 4,
    qaCredits: 0, // starts at 0 so first question shows live reasoning + blur upsell
    qaMode: 'chat',
    pendingBlurredQa: null,
    activeDictTerm: null,
    countdownSec: 19 * 60 + 59,
    report: null,
    form: {
      name: '',
      gender: 'female',
      birthRaw: '',
      calendarType: 'solar',
      year: 1996,
      month: 9,
      day: 14,
      timeRaw: '',
      hour: 19,
      minute: 30,
      birthTimeKnown: true,
      status: '썸타는 중',
      primaryTopic: '나한테 맞는 사람',
      occupation: '직장인이에요',
      userQuestion: '',
      contact: '',
    },
  };

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function artUrl(key) {
    return ART_MAP[key] || ART_MAP.hero_match;
  }

  function videoUrl(key) {
    return VIDEO_MAP[key] || VIDEO_MAP.hero_match;
  }

  function renderVideoStageHtml(key, extraClass = '') {
    const poster = artUrl(key);
    const vsrc = VIDEO_MAP[key];
    if (!vsrc) {
      return `<div class="sr-art-stage ${extraClass}">
        <img class="sr-art-img" src="${poster}" alt="세라">
        <div class="sr-art-fade" aria-hidden="true"></div>
      </div>`;
    }
    return `<div class="sr-art-stage ${extraClass}">
      <video class="sr-art-video" autoplay loop muted playsinline preload="auto" poster="${poster}" aria-hidden="true">
        <source src="${vsrc}" type="video/webm">
      </video>
      <div class="sr-art-fade" aria-hidden="true"></div>
    </div>`;
  }

  function activateVisibleVideos(root = document) {
    root.querySelectorAll('video.sr-art-video').forEach((v) => {
      v.muted = true;
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    });
  }

  function parseShortVocative(rawName) {
    const cleaned = String(rawName || '서윤').trim().replace(/\s+/g, '');
    if (!cleaned) return { short: '서윤', call: '서윤아' };
    const isHangul = /^[가-힣]+$/.test(cleaned);
    let short = cleaned;
    if (isHangul && cleaned.length === 3) short = cleaned.slice(1);
    else if (isHangul && cleaned.length >= 4) short = cleaned.slice(-2);
    const code = short.charCodeAt(short.length - 1);
    const batchim = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
    return {
      short,
      call: isHangul ? `${short}${batchim ? '아' : '야'}` : short,
    };
  }

  function showToast(msg) {
    const el = $('srToastAlert');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function switchScreen(screenId) {
    state.screen = screenId;
    document.querySelectorAll('.sr-screen').forEach((sec) => {
      sec.classList.toggle('is-active', sec.id === screenId);
    });
    const header = $('srHeader');
    if (header) {
      // Top Navigator Bar exists ONLY on Result Chapters (#screenChapter)
      // Starts visible at top of chapter, hides on scroll-down, reveals on scroll-up
      const isChapter = screenId === 'screenChapter';
      header.hidden = !isChapter;
      header.classList.remove('is-hidden');
    }
    updateHeaderMeta();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    setTimeout(() => {
      const activeSec = $(screenId);
      if (activeSec) activateVisibleVideos(activeSec);
    }, 40);
  }

  function updateHeaderMeta() {
    const titleEl = $('srHeaderTitle');
    const subEl = $('srHeaderSub');
    const progEl = $('srReadProgress');
    if (!titleEl || !subEl || !progEl) return;

    if (state.screen === 'screenChapter' && state.report) {
      if (state.currentChapter <= 13) {
        const ch = state.report.chapters[state.currentChapter - 1];
        titleEl.textContent = `제${ch.num}장 · ${ch.title}`;
        subEl.textContent = '세라의 직설 연애사주';
        progEl.style.width = `${Math.round((state.currentChapter / 14) * 100)}%`;
      } else {
        titleEl.textContent = '마무리 · 세라의 편지';
        subEl.textContent = '세라의 직설 연애사주';
        progEl.style.width = '100%';
      }
    }
  }

  function openModal(id) {
    const m = $(id);
    if (!m) return;
    m.hidden = false;
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const m = $(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll('.sr-modal-backdrop')).some((el) => !el.hidden);
    if (!anyOpen) document.body.style.overflow = '';
  }

  // Intro & Teaser Reviews Renderer with 12-Zodiac Animal Circular Avatars
  function renderIntroReviews(targetContainerId = 'introReviewList') {
    const container = $(targetContainerId);
    if (!container) return;
    const perPage = 3;
    const totalPages = Math.ceil(REVIEWS_DATA.length / perPage);
    const page = ((state.reviewPage % totalPages) + totalPages) % totalPages;
    const slice = REVIEWS_DATA.slice(page * perPage, page * perPage + perPage);
    const userStemKo = state.report
      ? `${state.report.chart.pillars.day.stem.ko}${{ Wood: '목', Fire: '화', Earth: '토', Metal: '금', Water: '수' }[state.report.chart.pillars.day.stem.element]}`
      : '';

    container.innerHTML = slice
      .map((r, i) => {
        const isMatch = userStemKo && r.stemKo === userStemKo;
        return `
        <article class="sr-review-card">
          <div class="sr-review-top">
            <div class="sr-review-author">
              ${buildZodiacAvatarSvg(page * perPage + i)}
              <div>
                <div class="sr-review-user-line">
                  <strong class="sr-review-user">${esc(r.user)}</strong>
                  ${isMatch ? `<span class="sr-ilju-match-badge">나와 같은 ${esc(userStemKo)} 일간</span>` : ''}
                </div>
                <div class="sr-review-ilju-sub">${esc(r.ilju)}</div>
              </div>
            </div>
            <div class="sr-review-score-col">
              <div class="sr-review-star-row">${SVG_STAR_RED}<strong>5.0</strong></div>
              <div class="sr-review-date">${esc(r.date)}</div>
            </div>
          </div>
          <p class="sr-review-body">${esc(r.text)}</p>
        </article>`;
      })
      .join('');

    const label = $('revPageLabel');
    if (label) label.textContent = `${page + 1} / ${totalPages}`;
  }

  // Wizard Multi-Video Cue-Point Switcher (Supports requestAnimationFrame tapAt freeze & daisy-chain hold)
  function cancelCueRaf() {
    if (state.cueRafId) {
      cancelAnimationFrame(state.cueRafId);
      state.cueRafId = 0;
    }
  }

  function applyMotionManifest(manifest) {
    if (!manifest || !manifest.clips) return;
    let hasActingChain = false;
    Object.keys(manifest.clips).forEach((k) => {
      if (MOTION_CUE_SPEC[k]) {
        Object.assign(MOTION_CUE_SPEC[k], manifest.clips[k]);
        if (manifest.clips[k].mode === 'acting') hasActingChain = true;
      }
    });
    if (manifest.emailStatic) {
      MOTION_CUE_SPEC.emailStatic = manifest.emailStatic;
      const staticEl = $('wizardStaticHero');
      if (staticEl) staticEl.src = manifest.emailStatic;
    }
    const stage = $('wizardVideoStage');
    if (stage) stage.classList.toggle('is-acting-chain', hasActingChain);

    const introVid = $('introHeroVideo');
    const introSpec = MOTION_CUE_SPEC.intro;
    if (introVid && introSpec) {
      introVid.loop = Boolean(introSpec.loop);
      if (introSpec.poster) introVid.poster = introSpec.poster;
      const srcEl = introVid.querySelector('source');
      if (srcEl && srcEl.getAttribute('src') !== introSpec.src) {
        srcEl.setAttribute('src', introSpec.src);
        srcEl.setAttribute('type', introSpec.mime || 'video/webm');
        introVid.load();
        introVid.playbackRate = introSpec.rate || 1.0;
        const p = introVid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    }

    document.querySelectorAll('#wizardVideoStage .sr-wiz-video').forEach((v) => {
      const k = v.dataset.vkey;
      const spec = MOTION_CUE_SPEC[k];
      if (!spec) return;
      v.loop = Boolean(spec.loop);
      if (spec.poster) v.poster = spec.poster;
      const srcEl = v.querySelector('source');
      if (srcEl && srcEl.getAttribute('src') !== spec.src) {
        srcEl.setAttribute('src', spec.src);
        srcEl.setAttribute('type', spec.mime || 'video/webm');
        v.load();
      }
    });
  }

  async function loadMotionManifest() {
    try {
      const res = await fetch('/api/sera/motion-manifest', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) applyMotionManifest(data);
    } catch {}
  }

  function setWizardVideo(vkey) {
    cancelCueRaf();
    const staticHero = $('wizardStaticHero');
    const videos = document.querySelectorAll('#wizardVideoStage .sr-wiz-video');

    // Step 9 Static Macro Transition (Matches original email_hero static fade)
    if (vkey === 'static_email') {
      state.activeWizardKey = 'static_email';
      state.pausedAtCue = null;
      videos.forEach((v) => {
        try {
          v.pause();
        } catch {}
      });
      if (staticHero) staticHero.classList.add('is-visible');
      return;
    }

    if (staticHero) staticHero.classList.remove('is-visible');
    const spec = MOTION_CUE_SPEC[vkey];
    const isRepeatSameClip = state.activeWizardKey === vkey;
    state.activeWizardKey = vkey;

    videos.forEach((v) => {
      const match = v.dataset.vkey === vkey;
      v.classList.toggle('is-visible', match);
      if (!match) {
        try {
          v.pause();
        } catch {}
        return;
      }

      v.muted = true;
      const isActingCue = spec && spec.mode === 'acting' && typeof spec.tapAt === 'number';
      v.loop = isActingCue ? false : Boolean(!spec || spec.loop);

      // Hold frozen cue frame across shared steps (Step 1->2 on chess, Step 5->6->7 on armsfold)
      if (isActingCue && isRepeatSameClip && spec.holdOnRepeat && state.pausedAtCue === vkey) {
        try {
          v.currentTime = spec.tapAt;
          v.pause();
        } catch {}
        return;
      }

      state.pausedAtCue = null;
      try {
        v.currentTime = 0;
      } catch {}
      try {
        v.playbackRate = isActingCue ? spec.rate || 1.0 : 1.0;
      } catch {}

      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});

      if (isActingCue) {
        const monitorCue = () => {
          if (state.activeWizardKey !== vkey) return;
          if (v.currentTime >= spec.tapAt) {
            try {
              v.pause();
              v.currentTime = spec.tapAt;
            } catch {}
            state.pausedAtCue = vkey;
            state.cueRafId = 0;
            return;
          }
          state.cueRafId = requestAnimationFrame(monitorCue);
        };
        state.cueRafId = requestAnimationFrame(monitorCue);
      }
    });
  }

  function typeInPlaceReaction(text) {
    clearTimeout(state.typingTimer);
    const srEl = $('wizReactionSr');
    const ghostEl = $('wizReactionGhost');
    const liveEl = $('wizReactionLive');
    if (!srEl || !ghostEl || !liveEl) return;

    srEl.textContent = text;
    ghostEl.textContent = text;
    liveEl.innerHTML = '<span class="sr-typing-caret"></span>';

    const chars = Array.from(text);
    let idx = 0;
    const step = () => {
      if (idx < chars.length) {
        idx += 1;
        liveEl.innerHTML = `${esc(chars.slice(0, idx).join(''))}<span class="sr-typing-caret"></span>`;
        state.typingTimer = setTimeout(step, 30);
      } else {
        liveEl.textContent = text;
      }
    };
    state.typingTimer = setTimeout(step, 80);
  }

  function updateWizardDots() {
    const topbar = $('wizardTopbar');
    if (!topbar) return;
    topbar.style.visibility = 'visible';
    const dots = document.querySelectorAll('#wizardDots .sr-wiz-dot');
    dots.forEach((d, idx) => {
      const stepNum = idx + 1;
      d.classList.toggle('is-done', stepNum < state.wizStep);
      d.classList.toggle('is-active', stepNum === state.wizStep);
    });
  }

  function isValidEmail(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(raw || '').trim());
  }

  function renderWizardStep() {
    updateWizardDots();
    const question = $('wizQuestion');
    const zone = $('wizInputZone');
    const prevBtn = $('btnWizardPrev');
    const nextBtn = $('btnWizardNext');
    const voc = parseShortVocative(state.form.name || '서윤');

    prevBtn.style.display = state.wizStep === 1 ? 'none' : 'inline-flex';
    nextBtn.textContent = state.wizStep === 8 ? '내 연애 날짜 보기' : state.wizStep === 9 ? '세라 풀이 보기' : '다음';
    nextBtn.disabled = false;

    if (state.wizStep === 1) {
      setWizardVideo('chess');
      typeInPlaceReaction('...처음 보는 얼굴이네.');
      question.textContent = '이름부터 알려줘.';
      zone.innerHTML = `
        <input type="text" id="wizNameInput" class="sr-underline-input" placeholder="김서윤" maxlength="16" value="${esc(state.form.name)}" autocomplete="off">
      `;
      const inp = $('wizNameInput');
      nextBtn.disabled = !inp.value.trim();
      inp.addEventListener('input', () => {
        state.form.name = inp.value.trim();
        nextBtn.disabled = !state.form.name;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && state.form.name) advanceWizard();
      });
      setTimeout(() => inp.focus(), 60);
      return;
    }

    if (state.wizStep === 2) {
      setWizardVideo('chess');
      typeInPlaceReaction(`${voc.call}, 연애가 궁금해서 왔구나.`);
      question.textContent = '성별은?';
      zone.innerHTML = `
        <div class="sr-choice-cards">
          <button type="button" class="sr-choice-card ${state.form.gender === 'female' ? 'is-selected' : ''}" data-gender="female">여자</button>
          <button type="button" class="sr-choice-card ${state.form.gender === 'male' ? 'is-selected' : ''}" data-gender="male">남자</button>
        </div>
      `;
      zone.querySelectorAll('[data-gender]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.form.gender = btn.dataset.gender;
          zone.querySelectorAll('[data-gender]').forEach((b) => b.classList.toggle('is-selected', b === btn));
          setTimeout(() => {
            if (state.wizStep === 2) advanceWizard();
          }, 220);
        });
      });
      return;
    }

    if (state.wizStep === 3) {
      setWizardVideo('knight');
      typeInPlaceReaction('네 다음 연애 흐름을 찍어보려면 필요한데..');
      question.textContent = '네 생일을 알려줄래?';
      zone.innerHTML = `
        <input type="tel" id="wizBirthInput" class="sr-underline-input" placeholder="1996.09.14" maxlength="10" value="${esc(state.form.birthRaw)}" autocomplete="off">
        <div class="sr-toggle-pair" style="margin-top:14px;">
          <button type="button" class="sr-toggle-btn ${state.form.calendarType === 'solar' ? 'is-selected' : ''}" data-cal="solar">양력</button>
          <button type="button" class="sr-toggle-btn ${state.form.calendarType === 'lunar' ? 'is-selected' : ''}" data-cal="lunar">음력</button>
        </div>
      `;
      const inp = $('wizBirthInput');
      const validateBirth = (raw) => {
        const digits = raw.replace(/\D/g, '').slice(0, 8);
        let formatted = digits;
        if (digits.length > 4 && digits.length <= 6) formatted = `${digits.slice(0, 4)}.${digits.slice(4)}`;
        else if (digits.length > 6) formatted = `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
        inp.value = formatted;
        state.form.birthRaw = formatted;
        if (digits.length === 8) {
          const y = Number(digits.slice(0, 4));
          const m = Number(digits.slice(4, 6));
          const d = Number(digits.slice(6, 8));
          if (y >= 1940 && y <= 2015 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
            state.form.year = y;
            state.form.month = m;
            state.form.day = d;
            return true;
          }
        }
        return false;
      };
      nextBtn.disabled = !validateBirth(state.form.birthRaw);
      inp.addEventListener('input', () => {
        const ok = validateBirth(inp.value);
        nextBtn.disabled = !ok;
        if (ok && inp.value.replace(/\D/g, '').length === 8) {
          clearTimeout(inp._autoTimer);
          inp._autoTimer = setTimeout(() => {
            if (state.wizStep === 3) advanceWizard();
          }, 260);
        }
      });
      zone.querySelectorAll('[data-cal]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.form.calendarType = btn.dataset.cal;
          zone.querySelectorAll('[data-cal]').forEach((b) => b.classList.toggle('is-selected', b === btn));
        });
      });
      setTimeout(() => inp.focus(), 60);
      return;
    }

    if (state.wizStep === 4) {
      setWizardVideo('blackpawn');
      typeInPlaceReaction('흥미로운 날에 태어났네.');
      question.textContent = '태어난 시간은?';
      zone.innerHTML = `
        <input type="tel" id="wizTimeInput" class="sr-underline-input" placeholder="19 : 30" maxlength="7" value="${state.form.birthTimeKnown ? esc(state.form.timeRaw) : ''}" ${!state.form.birthTimeKnown ? 'disabled' : ''} autocomplete="off">
        <button type="button" id="btnUnknownTime" class="sr-toggle-btn ${!state.form.birthTimeKnown ? 'is-selected' : ''}" style="width:100%;margin-top:14px;">태어난 시간 모름</button>
      `;
      const inp = $('wizTimeInput');
      const unkBtn = $('btnUnknownTime');
      const validateTime = (raw) => {
        if (!state.form.birthTimeKnown) return true;
        const digits = raw.replace(/\D/g, '').slice(0, 4);
        let formatted = digits;
        if (digits.length > 2) formatted = `${digits.slice(0, 2)} : ${digits.slice(2, 4)}`;
        inp.value = formatted;
        state.form.timeRaw = formatted;
        if (digits.length === 4) {
          const hh = Number(digits.slice(0, 2));
          const mm = Number(digits.slice(2, 4));
          if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
            state.form.hour = hh;
            state.form.minute = mm;
            return true;
          }
        }
        return false;
      };
      nextBtn.disabled = !validateTime(state.form.timeRaw);
      inp.addEventListener('input', () => {
        const ok = validateTime(inp.value);
        nextBtn.disabled = !ok;
        if (ok && inp.value.replace(/\D/g, '').length === 4) {
          clearTimeout(inp._autoTimer);
          inp._autoTimer = setTimeout(() => {
            if (state.wizStep === 4) advanceWizard();
          }, 260);
        }
      });
      unkBtn.addEventListener('click', () => {
        state.form.birthTimeKnown = !state.form.birthTimeKnown;
        renderWizardStep();
      });
      if (state.form.birthTimeKnown) setTimeout(() => inp.focus(), 60);
      return;
    }

    if (state.wizStep === 5) {
      setWizardVideo('armsfold');
      // Inline inside Step 5 question page per CEO feedback ("그렇구나, 네 배우자궁 윤곽이 잡혔어" on the page itself!)
      typeInPlaceReaction('그렇구나. 네 배우자궁 윤곽이 잡혔어.');
      question.textContent = '지금 연애 상태는?';
      const opts = ['솔로', '썸타는 중', '연애 중', '부부예요', '얼마 전에 헤어졌어요'];
      zone.innerHTML = `<div class="sr-radio-list">${opts
        .map(
          (o) => `
          <button type="button" class="sr-radio-row ${state.form.status === o ? 'is-selected' : ''}" data-opt="${esc(o)}">
            <span class="sr-radio-ring"></span>
            <span class="sr-radio-label">${esc(o)}</span>
          </button>`
        )
        .join('')}</div>`;
      zone.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.form.status = btn.dataset.opt;
          zone.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('is-selected', b === btn));
          setTimeout(() => {
            if (state.wizStep === 5) advanceWizard();
          }, 200);
        });
      });
      return;
    }

    if (state.wizStep === 6) {
      setWizardVideo('armsfold');
      typeInPlaceReaction('하나 정하자.');
      question.textContent = '가장 알고 싶은 게 뭐야?';
      const opts = ['나한테 맞는 사람', '다음 연애 시기', '남들이 보는 내 매력', '내가 반복하는 연애 패턴'];
      zone.innerHTML = `<div class="sr-radio-list">${opts
        .map(
          (o) => `
          <button type="button" class="sr-radio-row ${state.form.primaryTopic === o ? 'is-selected' : ''}" data-opt="${esc(o)}">
            <span class="sr-radio-ring"></span>
            <span class="sr-radio-label">${esc(o)}</span>
          </button>`
        )
        .join('')}</div>`;
      zone.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.form.primaryTopic = btn.dataset.opt;
          zone.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('is-selected', b === btn));
          setTimeout(() => {
            if (state.wizStep === 6) advanceWizard();
          }, 200);
        });
      });
      return;
    }

    if (state.wizStep === 7) {
      setWizardVideo('armsfold');
      typeInPlaceReaction('하나만 더.');
      question.textContent = '지금 하는 일은?';
      const opts = ['학생', '일을 구하고 있어요', '직장인이에요', '사업·프리랜서예요'];
      zone.innerHTML = `<div class="sr-radio-list">${opts
        .map(
          (o) => `
          <button type="button" class="sr-radio-row ${state.form.occupation === o ? 'is-selected' : ''}" data-opt="${esc(o)}">
            <span class="sr-radio-ring"></span>
            <span class="sr-radio-label">${esc(o)}</span>
          </button>`
        )
        .join('')}</div>`;
      zone.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.form.occupation = btn.dataset.opt;
          zone.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('is-selected', b === btn));
          setTimeout(() => {
            if (state.wizStep === 7) advanceWizard();
          }, 200);
        });
      });
      return;
    }

    if (state.wizStep === 8) {
      setWizardVideo('closeup');
      typeInPlaceReaction('자세히 적을수록 더 날카롭게 짚어줄게.');
      question.textContent = '지금 가장 걸리는 고민이 뭐야?';
      zone.innerHTML = `
        <textarea id="wizQuestionInput" class="sr-wiz-textarea" rows="3" maxlength="200" placeholder="예: 요즘 마음이 가는 사람에게 먼저 다가갈 타이밍이 언제인지 궁금해 (비워두고 넘어가도 괜찮아)">${esc(state.form.userQuestion)}</textarea>
        <div class="sr-wiz-counter" id="wizCharCount">${state.form.userQuestion.length} / 200</div>
      `;
      const ta = $('wizQuestionInput');
      const cnt = $('wizCharCount');
      ta.addEventListener('input', () => {
        state.form.userQuestion = ta.value;
        cnt.textContent = `${ta.value.length} / 200`;
      });
      return;
    }

    if (state.wizStep === 9) {
      setWizardVideo('static_email');
      typeInPlaceReaction('네 판은 이제 내가 봐줄게.');
      // US-Optimized Single Channel: Email ONLY + Zero Skip Button
      question.textContent = '리포트 보관 링크 받을 이메일을 남겨줘.';
      zone.innerHTML = `
        <input type="email" id="wizEmailInput" class="sr-underline-input" placeholder="seoyun@example.com" maxlength="80" value="${esc(state.form.contact)}" autocomplete="email" inputmode="email">
        <p class="sr-wiz-hint">완성된 13장 감정서 영구 열람 링크가 이 이메일로 자동 귀속돼.</p>
      `;
      const inp = $('wizEmailInput');
      nextBtn.disabled = !isValidEmail(inp.value);
      inp.addEventListener('input', () => {
        state.form.contact = inp.value.trim();
        nextBtn.disabled = !isValidEmail(state.form.contact);
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && isValidEmail(state.form.contact)) advanceWizard();
      });
      setTimeout(() => inp.focus(), 60);
    }
  }

  function toSeraTimestampMs(val) {
    if (!val) return 0;
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    const num = Number(val);
    if (Number.isFinite(num) && num > 1000000000) return num;
    const parsed = Date.parse(String(val));
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function getCurrentSeraLocale() {
    const norm = (v) => {
      const s = String(v || '').trim().toLowerCase();
      if (s === 'ms' || s.startsWith('ms-') || s === 'my') return 'id';
      if (s.startsWith('id')) return 'id';
      return s;
    };
    try {
      if (window.GlobalPlatform && typeof window.GlobalPlatform.getLocale === 'function') {
        const gpLoc = norm(window.GlobalPlatform.getLocale());
        if (gpLoc) return gpLoc;
      }
      const stored = norm(localStorage.getItem('gp_locale') || localStorage.getItem('yy_locale'));
      if (stored) return stored;
    } catch {}
    const htmlLang = norm((document.documentElement.lang || 'ko').slice(0, 2));
    return ['ko', 'en', 'id', 'ja'].includes(htmlLang) ? htmlLang : 'ko';
  }

  function persistFormDraft() {
    try {
      const payload = { ...state.form, updatedAt: Date.now() };
      state.form.updatedAt = payload.updatedAt;
      const serialized = JSON.stringify(payload);
      sessionStorage.setItem('sera_form_draft_v2', serialized);
      localStorage.setItem('sera_form_draft_v2', serialized);
    } catch {}
  }

  function restoreFormDraft() {
    try {
      if (localStorage.getItem('gp_unlocked_880058') === '1') {
        state.isPaid = true;
      }

      const rawSession = sessionStorage.getItem('sera_form_draft_v2') || localStorage.getItem('sera_form_draft_v2');
      const savedDraft = rawSession ? JSON.parse(rawSession) : null;
      if (savedDraft && typeof savedDraft === 'object') {
        state.form = { ...state.form, ...savedDraft };
      }

      // Sync from yy_user_profile if Home/MZB profile has a newer updatedAt timestamp (or if no Sera draft exists)
      const rawYy = localStorage.getItem('yy_user_profile');
      const yyProf = rawYy ? JSON.parse(rawYy) : null;
      const draftTs = toSeraTimestampMs(savedDraft && savedDraft.updatedAt);
      const yyTs = toSeraTimestampMs(yyProf && yyProf.updatedAt);

      if (yyProf && (!savedDraft || yyTs >= draftTs)) {
        let y = Number(yyProf.year);
        let m = Number(yyProf.month);
        let d = Number(yyProf.day);
        if ((!y || !m || !d) && yyProf.birthDate) {
          const parts = String(yyProf.birthDate).split(/[-./]/);
          y = Number(parts[0]);
          m = Number(parts[1]);
          d = Number(parts[2]);
        }
        const pad2 = (n) => String(n).padStart(2, '0');
        const known =
          yyProf.birthTimeKnown !== undefined
            ? Boolean(yyProf.birthTimeKnown) && yyProf.hour !== 'unknown'
            : yyProf.hour !== 'unknown' && yyProf.hour !== null && yyProf.hour !== undefined && yyProf.hour !== '';
        const hh = known && Number.isFinite(Number(yyProf.hour)) ? Number(yyProf.hour) : 19;
        const mm = known && Number.isFinite(Number(yyProf.minute)) ? Number(yyProf.minute) : 0;

        if (yyProf.name) state.form.name = String(yyProf.name).trim();
        if (yyProf.gender === 'male' || yyProf.gender === 'female') state.form.gender = yyProf.gender;
        if (yyProf.calendarType === 'lunar' || yyProf.calendarType === 'solar') {
          state.form.calendarType = yyProf.calendarType;
        }
        if (y && m && d) {
          state.form.year = y;
          state.form.month = m;
          state.form.day = d;
          state.form.birthRaw = `${y}.${pad2(m)}.${pad2(d)}`;
        }
        state.form.birthTimeKnown = known;
        state.form.hour = hh;
        state.form.minute = mm;
        state.form.timeRaw = known ? `${pad2(hh)} : ${pad2(mm)}` : '';
        state.form.updatedAt = yyTs || Date.now();
      }

      // Support URL query overrides (?name=...&birth=1994-11-08&hour=21&gender=male)
      const params = new URLSearchParams(window.location.search);
      const qName = params.get('name');
      const qBirth = params.get('birth') || params.get('birthDate');
      const qHour = params.get('hour');
      const qGender = params.get('gender');
      const qCal = params.get('calendar') || params.get('calendarType');
      const pad2 = (n) => String(n).padStart(2, '0');
      if (qName && qName.trim()) state.form.name = qName.trim();
      if (qBirth) {
        const bm = String(qBirth).trim().match(/^(\d{4})[-./]?(\d{1,2})[-./]?(\d{1,2})$/);
        if (bm) {
          state.form.year = Number(bm[1]);
          state.form.month = Number(bm[2]);
          state.form.day = Number(bm[3]);
          state.form.birthRaw = `${state.form.year}.${pad2(state.form.month)}.${pad2(state.form.day)}`;
        }
      }
      if (qHour !== null) {
        if (qHour === 'unknown' || qHour === '') {
          state.form.birthTimeKnown = false;
          state.form.timeRaw = '';
        } else if (Number.isFinite(Number(qHour))) {
          state.form.birthTimeKnown = true;
          state.form.hour = Math.max(0, Math.min(23, Number(qHour)));
          state.form.minute = Number(params.get('minute') || 0);
          state.form.timeRaw = `${pad2(state.form.hour)} : ${pad2(state.form.minute)}`;
        }
      }
      if (qGender === 'male' || qGender === 'female') state.form.gender = qGender;
      if (qCal === 'lunar' || qCal === 'solar') state.form.calendarType = qCal;
    } catch {}
  }

  function advanceWizard() {
    persistFormDraft();
    if (state.wizStep < 9) {
      state.wizStep += 1;
      renderWizardStep();
      return;
    }
    if (!isValidEmail(state.form.contact)) {
      showToast('올바른 이메일 주소를 입력해 줘.');
      return;
    }
    startCalculationRitual();
  }

  // Stage 3: 8-Character Hanja Slot-Machine Calculation Ritual
  async function startCalculationRitual() {
    switchScreen('screenLoading');
    const fullName = state.form.name || '김서윤';
    $('loadingHeadline').innerHTML = `${esc(fullName)},<br><span style="color:#ff5463;">네 연애가 시작되는 날</span>을 찾는 중이야`;

    const poolStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const poolBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const cells = Array.from(document.querySelectorAll('#loadingHanjaGrid .sr-hanja-cell'));
    const statusLines = [
      '천문 절기 태양 황경과 음양오행 여덟 글자를 세우는 중이야',
      '지장간 뿌리와 배우자궁 일지의 합·충을 대조하고 있어',
      '향후 12개월 중 인연의 문이 열리는 정확한 날짜를 특정했어',
    ];

    let pct = 0;
    const spinTimer = setInterval(() => {
      cells.forEach((c, idx) => {
        if (!c.dataset.locked) {
          const pool = idx < 4 ? poolStems : poolBranches;
          c.textContent = pool[Math.floor(Math.random() * pool.length)];
        }
      });
    }, 85);

    const progTimer = setInterval(() => {
      pct = Math.min(96, pct + 4);
      $('loadingPct').textContent = `${pct}%`;
      $('loadingBarFill').style.width = `${pct}%`;
      $('loadingStatusText').textContent = statusLines[pct < 38 ? 0 : pct < 74 ? 1 : 2];
    }, 80);

    const reqPayload = {
      name: fullName,
      gender: state.form.gender,
      calendarType: state.form.calendarType,
      year: state.form.year,
      month: state.form.month,
      day: state.form.day,
      hour: state.form.hour,
      minute: state.form.minute,
      birthTimeKnown: state.form.birthTimeKnown,
      status: state.form.status,
      primaryTopic: state.form.primaryTopic,
      occupation: state.form.occupation,
      userQuestion: state.form.userQuestion,
      contact: state.form.contact,
      locale: getCurrentSeraLocale(),
    };

    try {
      let reportObj = null;
      try {
        const resp = await fetch('/api/sera/report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reqPayload),
        });
        const data = await resp.json();
        if (data && data.ok && data.report) {
          reportObj = data.report;
        }
      } catch {
        // Fallback if temporary preview tunnel rotated mid-session while tab stayed open
      }

      if (!reportObj && window.SeraEngineLocal && typeof window.SeraEngineLocal.buildSeraNoirReport === 'function') {
        reportObj = window.SeraEngineLocal.buildSeraNoirReport(reqPayload);
      }

      if (!reportObj) throw new Error('판독 연결이 끊어졌어요. 새로고침 후 다시 눌러줘.');
      state.report = reportObj;
      state.selectedDonutEl = reportObj.chart.pillars.day.stem.element || 'Wood';

      try {
        const nowTs = Date.now();
        const pad2 = (n) => String(n).padStart(2, '0');
        localStorage.setItem(
          'sera_noir_profile_v2',
          JSON.stringify({
            dayMasterBadge: reportObj.meta.dayMasterBadge,
            iljuLabel: reportObj.meta.iljuLabel,
            input: reportObj.meta.input,
            updatedAt: nowTs,
          })
        );
        // Propagate fresh birthdate back to yy_user_profile & mzb_last_session so Home & MZB stay in sync
        const prevYy = JSON.parse(localStorage.getItem('yy_user_profile') || '{}');
        const syncedProfile = {
          ...prevYy,
          name: fullName,
          year: state.form.year,
          month: state.form.month,
          day: state.form.day,
          birthDate: `${state.form.year}-${pad2(state.form.month)}-${pad2(state.form.day)}`,
          calendarType: state.form.calendarType || 'solar',
          gender: state.form.gender,
          hour: state.form.birthTimeKnown ? state.form.hour : 'unknown',
          minute: state.form.birthTimeKnown ? state.form.minute : 0,
          birthTimeKnown: state.form.birthTimeKnown,
          updatedAt: nowTs,
        };
        localStorage.setItem('yy_user_profile', JSON.stringify(syncedProfile));
        const prevMzb = JSON.parse(localStorage.getItem('mzb_last_session') || 'null');
        if (prevMzb) {
          localStorage.setItem('mzb_last_session', JSON.stringify({ ...prevMzb, ...syncedProfile }));
        }
      } catch {}

      const p = reportObj.chart.pillars;
      const real8 = [
        p.hour ? p.hour.stem.hanja : '?',
        p.day.stem.hanja,
        p.month.stem.hanja,
        p.year.stem.hanja,
        p.hour ? p.hour.branch.hanja : '?',
        p.day.branch.hanja,
        p.month.branch.hanja,
        p.year.branch.hanja,
      ];

      await new Promise((resolve) => {
        setTimeout(() => {
          real8.forEach((ch, idx) => {
            setTimeout(() => {
              if (cells[idx]) {
                cells[idx].dataset.locked = '1';
                cells[idx].textContent = ch;
              }
            }, idx * 60);
          });
          setTimeout(resolve, 640);
        }, 780);
      });

      clearInterval(spinTimer);
      clearInterval(progTimer);
      cells.forEach((c) => delete c.dataset.locked);
      $('loadingPct').textContent = '100%';
      $('loadingBarFill').style.width = '100%';

      renderFreeTeaser();
      renderTocTimeline();
      if (state.isPaid) {
        renderPaidChapter(state.currentChapter);
        switchScreen('screenChapter');
      } else {
        switchScreen('screenTeaser');
      }
    } catch (err) {
      clearInterval(spinTimer);
      clearInterval(progTimer);
      showToast(`판독 중 오류가 발생했습니다: ${err.message}`);
      renderWizardStep();
      switchScreen('screenWizard');
    }
  }

  // Chess-Piece Gothic Four-Pillars Card for Free Teaser (Original 125810 Benchmark: Borderless columns + 4 Ivory Chess Pieces)
  function renderChessPillarsHtml(pillarsArr) {
    return `<div class="sr-chess-pillars">
      ${pillarsArr
        .map(
          (col, idx) => `
        <div class="sr-chess-col">
          <div class="sr-chess-piece-wrap">${CHESS_SVGS[idx] || CHESS_SVGS[0]}</div>
          <span class="sr-chess-slot">${esc(col.slot)}</span>
          <strong class="sr-chess-ganji">${esc(col.stemKo)}${esc(col.branchKo)}</strong>
          <span class="sr-chess-hanja">${esc(col.stemHanja)}${esc(col.branchHanja)}</span>
          <span class="sr-chess-god">${esc(col.stemTenGod)} · ${esc(col.branchTenGod)}</span>
        </div>`
        )
        .join('')}
    </div>`;
  }

  // Pastel Five-Element Four-Pillars Grid for Paid Report Chapter 1 (Original 131113 Benchmark + Yin-Yang/Jijanggan/12-Stages)
  function renderPastelPillarsGridHtml(pillarsArr, sajuDetail) {
    const slotMap = { 시주: 'hour', 일주: 'day', 월주: 'month', 연주: 'year' };
    return `<div class="sr-pastel-pillars-grid">
      ${pillarsArr
        .map((col) => {
          const dKey = slotMap[col.slot];
          const det = sajuDetail?.[dKey] || null;
          const sClass = ELEMENT_PASTEL_CLASS[col.stemColor] || 'sr-pastel-wood';
          const bClass = ELEMENT_PASTEL_CLASS[col.branchColor] || 'sr-pastel-metal';
          const hiddenTxt = det?.hiddenStemsKo || '';
          const stageTxt = det?.twelveStage || '';
          return `
          <div class="sr-pastel-col">
            <span class="sr-pastel-col-head">${esc(col.slot.replace('주', ''))}</span>
            <span class="sr-pastel-tengod">${esc(col.stemTenGod)}</span>
            <div class="sr-pastel-tile ${col.stemHanja === '?' ? 'sr-pastel-unknown' : sClass}">
              <strong class="sr-pastel-hanja">${esc(col.stemHanja)}</strong>
              <span class="sr-pastel-sub">${esc(col.stemKo)} · ${esc(det?.stemPolarityKo || col.stemElKo)}</span>
            </div>
            <div class="sr-pastel-tile ${col.branchHanja === '?' ? 'sr-pastel-unknown' : bClass}">
              <strong class="sr-pastel-hanja">${esc(col.branchHanja)}</strong>
              <span class="sr-pastel-sub">${esc(col.branchKo)} · ${esc(det?.branchPolarityKo || col.branchElKo)}</span>
            </div>
            <span class="sr-pastel-tengod">${esc(col.branchTenGod)}</span>
            ${hiddenTxt ? `<span class="sr-pastel-meta" title="지장간">장간 ${esc(hiddenTxt)}</span>` : ''}
            ${stageTxt ? `<span class="sr-pastel-stage">${esc(stageTxt)}</span>` : ''}
          </div>`;
        })
        .join('')}
    </div>`;
  }

  // Stage 4: 4-Act Webtoon Free Preview + Motion Videos + Gothic Lace Cards + Oval Speech Bubbles
  function renderFreeTeaser() {
    const r = state.report;
    if (!r) return;
    const t = r.freeTeaser;
    const pillarsWidget = r.chapters[0].cards.find((c) => c.type === 'pillars_widget');
    const portraitSrc = state.form.gender === 'male' ? artUrl('spouse_female') : artUrl('spouse_male');
    const dmHanja = r.chart.pillars.day.stem.hanja;
    const dmElKo = { Wood: '목(木)', Fire: '화(火)', Earth: '토(土)', Metal: '금(金)', Water: '수(水)' }[r.chart.pillars.day.stem.element];
    const calNote =
      r.meta.calendarType === 'lunar' && r.meta.resolvedSolarDate
        ? `음력 변환 완료 (양력 ${r.meta.resolvedSolarDate})`
        : '천문 절기 · 진태양시 보정';

    const calHeader = ['일', '월', '화', '수', '목', '금', '토']
      .map((w) => `<div class="sr-cal-dow">${w}</div>`)
      .join('');
    const calBody = t.act2Timing.calendarCells
      .map((cell) => {
        if (cell.empty) return '<div class="sr-cal-cell" style="opacity:0.15;"></div>';
        return `<div class="sr-cal-cell ${cell.isPeak ? 'is-peak' : ''}">
          <span class="sr-cal-num-blur">${cell.day}</span>
          ${cell.isPeak ? '<span class="sr-cal-peak-dot" title="인연 개방일"></span>' : ''}
        </div>`;
      })
      .join('');

    $('teaserContent').innerHTML = `
      <!-- Opening Motion Video Hero -->
      <div class="sr-teaser-hero-wrap">
        ${renderVideoStageHtml('hero_match', 'sr-art-stage--hero')}
        <div class="sr-teaser-top-hook">
          <p class="sr-eyebrow">${esc(t.openingHook.subLabel)}</p>
          <h2 class="sr-teaser-hook-title">
            ${esc(t.openingHook.line1)}<br>
            <span class="sr-blur">${esc(t.openingHook.blurMonth)}</span>월 <span class="sr-blur">${esc(t.openingHook.blurDay)}</span>일에<br>
            <span class="sr-hook-pink">${esc(t.openingHook.line3)}</span>
          </h2>
        </div>
      </div>

      <!-- Gothic Lace Chess Four-Pillars Card (Original 125810 Benchmark) -->
      <div class="sr-teaser-section-pad">
        <div class="sr-lace-frame-card">
          <div class="sr-dm-header-row" style="justify-content:space-between;align-items:center;">
            <div style="display:flex;align-items:center;gap:12px;min-width:0;">
              <div class="sr-dm-circle-emblem"><span>${esc(dmHanja)}</span></div>
              <div class="sr-dm-user-meta">
                <strong class="sr-dm-user-name">${esc(r.meta.vocative.full)}</strong>
                <span class="sr-dm-user-sub"><em>${esc(r.meta.iljuLabel.split(' ')[0])}</em> · 일간 ${esc(dmElKo)} · ${esc(calNote)}</span>
              </div>
            </div>
            <button type="button" id="btnSeraChangeBirth" style="flex-shrink:0;height:30px;padding:0 11px;border-radius:999px;border:1px solid rgba(255,84,99,0.38);background:rgba(255,84,99,0.12);color:#ffd6da;font-size:11.5px;font-weight:700;cursor:pointer;">생년월일 변경</button>
          </div>
          <div class="sr-lace-diamond-divider" aria-hidden="true"><span></span></div>
          ${renderChessPillarsHtml(pillarsWidget.pillars)}
        </div>
      </div>

      <div class="sr-pure-quote-zone">
        <p class="sr-pure-quote-kicker">01 · 그 사람</p>
        <h3 class="sr-pure-quote-heading">${esc(t.act1Person.narration).replace(/\n/g, '<br>')}</h3>
      </div>

      <!-- Motion Scene 1 + Translucent White Oval Speech Bubble (Original 125839 Benchmark) -->
      <div class="sr-scene-with-ovals">
        ${renderVideoStageHtml('mirror_silhouette', 'sr-art-stage--compact')}
        <div class="sr-oval-bubble sr-oval-bubble--right">
          ${esc(t.act1Person.bubble1).replace(/\n/g, '<br>')}
        </div>
      </div>

      <div class="sr-teaser-section-pad">
        <div class="sr-lace-frame-card">
          <h4 class="sr-lace-card-title">세라가 그린 네 짝의 관상</h4>
          <div class="sr-blurred-portrait-box">
            <img src="${portraitSrc}" alt="짝의 관상" class="sr-blurred-portrait-img">
            <div class="sr-blurred-portrait-center">
              <span class="sr-lock-pill">${SVG_LOCK}<span>결제 후 공개</span></span>
            </div>
          </div>

          <div class="sr-clue-grid-2x2">
            <div class="sr-borderless-clue">
              <span class="sr-clue-label">분위기</span>
              <span class="sr-clue-val">${esc(t.act1Person.clues.vibeFree)}</span>
            </div>
            <div class="sr-borderless-clue">
              <span class="sr-clue-label">성격의 결</span>
              <span class="sr-clue-val"><span class="sr-blur">${esc(t.act1Person.clues.personalityBlur)}</span></span>
            </div>
            <div class="sr-borderless-clue">
              <span class="sr-clue-label">만나는 경로</span>
              <span class="sr-clue-val"><span class="sr-blur">${esc(t.act1Person.clues.routeBlur)}</span></span>
            </div>
            <div class="sr-borderless-clue">
              <span class="sr-clue-label">성씨 초성 힌트</span>
              <span class="sr-clue-val">${esc(t.act1Person.clues.surnameFree)} 계열</span>
            </div>
          </div>
          <p class="sr-card-caption">${esc(t.act1Person.summary)}</p>
        </div>
      </div>

      <!-- ACT 02: 시기 & 붉은 점 블러 달력 -->
      <div class="sr-pure-quote-zone">
        <p class="sr-pure-quote-kicker">02 · 시기</p>
        <h3 class="sr-pure-quote-heading">${esc(t.act2Timing.headline).replace(/\n/g, '<br>')}</h3>
      </div>

      <div class="sr-teaser-section-pad">
        <div class="sr-data-card">
          <div class="sr-cal-top-row">
            <strong>세라가 찍은 날 · ${esc(t.act2Timing.monthTitle)}</strong>
            <span class="sr-cal-legend">붉은 점 = 인연 개방일</span>
          </div>
          <div class="sr-blur-calendar">
            ${calHeader}
            ${calBody}
          </div>
        </div>
      </div>

      <div class="sr-scene-with-ovals">
        ${renderVideoStageHtml('neon_alley', 'sr-art-stage--compact')}
        <div class="sr-oval-bubble sr-oval-bubble--left">${esc(t.act2Timing.bubbleLeft).replace(/\n/g, '<br>')}</div>
        <div class="sr-oval-bubble sr-oval-bubble--bottom-right">${esc(t.act2Timing.bubbleRight).replace(/\n/g, '<br>')}</div>
      </div>

      <div class="sr-teaser-section-pad">
        <div class="sr-data-card" style="text-align:center;">
          <h4 class="sr-data-card-title">세라가 짚은 마주치는 자리</h4>
          <div class="sr-radar-spot">
            <div class="sr-radar-stage">
              <div class="sr-radar-node"><span class="sr-radar-dot-you"></span><span>너</span></div>
              <div class="sr-radar-center">${SVG_SPARK}</div>
              <div class="sr-radar-node"><span class="sr-radar-dot-partner"></span><span>그 사람</span></div>
            </div>
            <div class="sr-radar-spot-row">
              <span style="color:#ff5a67;">${SVG_PIN}</span>
              <span class="sr-blur">${esc(t.act2Timing.blurredSpotPreview)}</span>
              <span class="sr-lock-pill sr-lock-pill--sm">${SVG_LOCK}<span>결제 후 공개</span></span>
            </div>
          </div>
        </div>
      </div>

      <!-- ACT 03: 위기 경고 (Original 125936 Benchmark) -->
      <div class="sr-pure-quote-zone">
        <p class="sr-pure-quote-kicker">03 · 위기 경고</p>
        <h3 class="sr-pure-quote-heading">${esc(t.act3Crisis.headline).replace(/\n/g, '<br>')}</h3>
      </div>

      <div class="sr-teaser-section-pad">
        <div class="sr-lace-frame-card">
          <div class="sr-crisis-head-row">
            <h4 class="sr-lace-card-title" style="margin:0;">${esc(t.act3Crisis.cardTitle)}</h4>
            <span class="sr-crisis-month-tag"><span class="sr-blur">${esc(t.act3Crisis.blurClashMonth)}</span>월에 들어와</span>
          </div>
          <p class="sr-card-caption" style="margin-bottom:16px;">${esc(t.act3Crisis.freeExplanation)}</p>
          <div class="sr-crisis-subhead">이때 네가 저지를 수 있는 위험</div>
          <div class="sr-subcard-list">
            ${t.act3Crisis.dangers
              .map(
                (d) => `
              <div class="sr-subcard sr-danger-row">
                <div class="sr-danger-left">
                  <span class="sr-danger-bang">${SVG_ALERT}</span>
                  <span>${esc(d.text)}</span>
                </div>
                <span class="sr-blur">${esc(d.blurTag)}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="sr-scene-with-ovals">
        ${renderVideoStageHtml('incense_heart', 'sr-art-stage--compact')}
        <div class="sr-oval-bubble sr-oval-bubble--left">
          ${esc(t.act3Crisis.bubbleWarn1Prefix)}<br><span class="sr-blur">${esc(t.act3Crisis.bubbleWarn1Blur)}</span><br>${esc(t.act3Crisis.bubbleWarn1Suffix).replace(/\n/g, '<br>')}
        </div>
        <div class="sr-oval-bubble sr-oval-bubble--bottom-right">
          ${esc(t.act3Crisis.bubbleWarn2Prefix).replace(/\n/g, '<br>')} <span class="sr-blur">${esc(t.act3Crisis.bubbleWarn2Blur)}</span>${esc(t.act3Crisis.bubbleWarn2Suffix).replace(/\n/g, '<br>')}
        </div>
      </div>

      <!-- ACT 04: 매력 점수 & 4열 리포트 실물 스트립 & CHAPTER 목차 (130033 / 130100 Benchmark) -->
      <div class="sr-pure-quote-zone">
        <p class="sr-pure-quote-kicker">04 · 상대방 공략법</p>
        <h3 class="sr-pure-quote-heading">${esc(t.act4Strategy.rescueHeadline).replace(/\n/g, '<br>')}</h3>
      </div>

      <div class="sr-teaser-section-pad">
        <div class="sr-lace-frame-card">
          <h4 class="sr-lace-card-title" style="text-align:center;">세라가 매긴 네 매력 점수</h4>
          <div style="text-align:center;margin-bottom:16px;">
            <div style="font-size:12px;color:#b7999c;">상위</div>
            <div style="font-size:32px;font-weight:900;color:#ff4d5e;margin:4px 0;"><span class="sr-blur">${esc(t.act4Strategy.charmBlurTopPct)}</span>%</div>
          </div>
          <div class="sr-live-el-bars" style="margin-bottom:14px;">
            ${t.act4Strategy.charmBars
              .map(
                (b) => `
              <div class="sr-el-bar-row">
                <span>${esc(b.label)}</span>
                <div class="sr-el-bar-track"><div class="sr-el-bar-fill" style="width:${b.pct}%;"></div></div>
                <span class="sr-blur">${b.pct}</span>
              </div>`
              )
              .join('')}
          </div>
          <p style="margin:0;font-size:14px;font-weight:700;color:#ff8590;line-height:1.6;text-align:center;">${esc(t.act4Strategy.egoStroke)}</p>
        </div>
      </div>

      <!-- 4-Column Miniature Full Report Strip -->
      <div class="sr-teaser-section-pad">
        <div class="sr-data-card">
          <span class="sr-section-eyebrow">정밀 제본 미리보기</span>
          <h4 class="sr-data-card-title">네가 받게 될 13장 전체 리포트 실물</h4>
          <p style="font-size:13px;color:#c2aeb0;margin:0 0 14px;">짧은 몇 줄 요약이 아니라 네 음양오행과 지장간으로만 꽉 채운 13개 장과 차트·관상·편지가 즉시 열려.</p>
          <div class="sr-mini-strip-grid">
            <div>
              <span class="sr-mini-num">PART 01</span>
              <span class="sr-mini-title">원국·개방일</span>
              <img src="${artUrl('hero_match')}" alt="" style="width:100%;height:36px;object-fit:cover;border-radius:4px;margin:2px 0;">
              <div class="sr-mini-line sr-mini-line--hl"></div>
              <div class="sr-mini-line"></div>
              <div class="sr-mini-line sr-mini-line--short"></div>
            </div>
            <div>
              <span class="sr-mini-num">PART 02</span>
              <span class="sr-mini-title">관상·초성</span>
              <svg viewBox="0 0 80 34" style="width:100%;height:36px;background:#120507;border-radius:4px;">
                <polyline fill="none" stroke="#ff4d5e" stroke-width="2" points="4,28 20,10 38,24 56,14 76,6"></polyline>
              </svg>
              <div class="sr-mini-line"></div>
              <div class="sr-mini-line sr-mini-line--hl"></div>
              <div class="sr-mini-line sr-mini-line--short"></div>
            </div>
            <div>
              <span class="sr-mini-num">PART 03</span>
              <span class="sr-mini-title">12일 충 방어</span>
              <img src="${artUrl('chessboard')}" alt="" style="width:100%;height:36px;object-fit:cover;border-radius:4px;margin:2px 0;">
              <div class="sr-mini-line"></div>
              <div class="sr-mini-line sr-mini-line--hl"></div>
              <div class="sr-mini-line sr-mini-line--short"></div>
            </div>
            <div>
              <span class="sr-mini-num">PART 04</span>
              <span class="sr-mini-title">공략·직답·편지</span>
              <div class="sr-mini-line sr-mini-line--hl" style="margin-top:4px;"></div>
              <div class="sr-mini-line"></div>
              <div class="sr-mini-line sr-mini-line--hl"></div>
              <div class="sr-mini-line sr-mini-line--short"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Original 130033 Benchmark Chapter Curriculum Cards -->
      <div class="sr-teaser-section-pad">
        <div class="sr-curriculum-stack">
          <div class="sr-curriculum-card">
            <span class="sr-curriculum-kicker">CHAPTER 01</span>
            <h4 class="sr-curriculum-title">문이 열리는 때</h4>
            <div class="sr-curriculum-row"><span>풀이 1</span><p>네 배우자궁과 음양오행·지장간 정밀 해부</p></div>
            <div class="sr-curriculum-row"><span>풀이 2</span><p>스치는 날 · 시작되는 날 · 굳어지는 날</p></div>
            <div class="sr-curriculum-row"><span>풀이 3</span><p>10년 대운으로 보는 네 평생 연애운 곡선</p></div>
          </div>
          <div class="sr-curriculum-card">
            <span class="sr-curriculum-kicker">CHAPTER 02</span>
            <h4 class="sr-curriculum-title">네가 만날 사람</h4>
            <div class="sr-curriculum-row"><span>풀이 1</span><p>네가 만날 사람의 얼굴형과 분위기·MBTI</p></div>
            <div class="sr-curriculum-row"><span>풀이 2</span><p>성씨 초성과 네가 실제로 마주치는 경로</p></div>
            <div class="sr-curriculum-row"><span>풀이 3</span><p>첫 만남에서 알아보는 세 가지 신호</p></div>
          </div>
          <div class="sr-curriculum-card">
            <span class="sr-curriculum-kicker">CHAPTER 03 · 04</span>
            <h4 class="sr-curriculum-title">위기 방어와 상대방 공략법</h4>
            <div class="sr-curriculum-row"><span>풀이 1</span><p>배우자궁 충이 드는 달과 12일 간격 주의일</p></div>
            <div class="sr-curriculum-row"><span>풀이 2</span><p>용신·희신 기운이 터지는 연락 요일과 밤 시간대</p></div>
            <div class="sr-curriculum-row"><span>풀이 3</span><p>네가 남긴 고민 직답과 세라의 마지막 인장 편지</p></div>
          </div>
        </div>
      </div>

      <!-- Social Proof Reviews at bottom of Free Teaser (130100 Benchmark) -->
      <div class="sr-teaser-section-pad">
        <div id="teaserReviewMount" class="sr-review-list"></div>
      </div>
    `;

    renderIntroReviews('teaserReviewMount');
    activateVisibleVideos($('teaserContent'));

    $('btnSeraChangeBirth')?.addEventListener('click', () => {
      state.report = null;
      state.wizStep = 3;
      renderWizardStep();
      switchScreen('screenWizard');
    });

    $('teaserContent')?.querySelectorAll('.sr-blur, .sr-blurred-portrait-box').forEach((el) => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        if (!state.isPaid) openSeraPaywall();
      });
    });
  }

  // Dictionary Decorator & Modal
  function decorateProseHtml(rawText, usedTermsSet) {
    let html = esc(rawText);
    html = html.replace(/\[HIGHLIGHT\]([\s\S]*?)\[\/HIGHLIGHT\]/g, '<mark class="sr-hl">$1</mark>');
    html = html.replace(/\[EVIDENCE:(.*?)\]/g, '<span class="sr-evidence-chip">$1</span>');

    const dict = state.report?.dictionary || {};
    const terms = Object.keys(dict).sort((a, b) => b.length - a.length);
    for (const term of terms) {
      if (usedTermsSet && usedTermsSet.has(term)) continue;
      const idx = html.indexOf(term);
      if (idx !== -1) {
        html = `${html.slice(0, idx)}<span class="sr-term" role="button" tabindex="0" data-term="${esc(term)}">${esc(term)}</span>${html.slice(idx + term.length)}`;
        if (usedTermsSet) usedTermsSet.add(term);
      }
    }
    return html;
  }

  function openDictionaryTerm(term) {
    const entry = state.report?.dictionary?.[term];
    if (!entry) return;
    state.activeDictTerm = term;
    $('dictCategory').textContent = entry.category;
    $('dictTitle').textContent = entry.title;
    $('dictSummary').textContent = entry.summary;
    const fullEl = $('dictFullView');
    fullEl.hidden = true;
    fullEl.innerHTML = `
      <p style="margin:0 0 10px;"><strong style="color:#ff8590;">원리 해설</strong><br>${esc(entry.detailIntro)}</p>
      <p style="margin:0 0 10px;"><strong style="color:#ff8590;">쉽게 이해하기</strong><br>${esc(entry.detailEasy)}</p>
      <p style="margin:0;"><strong style="color:#ff8590;">세라 리포트 판독 기준</strong><br>${esc(entry.detailRead)}</p>
    `;
    $('btnDictExpand').textContent = '전체 해설 보기';
    openModal('modalDict');
  }

  // Pastel Five-Element Donut + 5 Pastel Square Tiles + Yin-Yang Balance Gauge (Original 131254 Benchmark)
  function buildPastelDonutAndYinYangHtml(pcts, activeKey, yinYangProfile, rawCounts) {
    const order = [
      { key: 'Wood', ko: '목', hanja: '木', cls: 'sr-pastel-wood', color: ELEMENT_PASTEL_HEX.Wood, desc: '위로 뻗어 나가는 시작·생장·직진 호기심의 기운' },
      { key: 'Fire', ko: '화', hanja: '火', cls: 'sr-pastel-fire', color: ELEMENT_PASTEL_HEX.Fire, desc: '감정을 밝히고 시선을 집중시키는 표현·설렘의 기운' },
      { key: 'Earth', ko: '토', hanja: '土', cls: 'sr-pastel-earth', color: ELEMENT_PASTEL_HEX.Earth, desc: '관계를 단단히 뿌리내리고 포용하는 중심·신뢰의 기운' },
      { key: 'Metal', ko: '금', hanja: '金', cls: 'sr-pastel-metal', color: ELEMENT_PASTEL_HEX.Metal, desc: '옥석을 가려내고 결단하는 선명한 기준·절제의 기운' },
      { key: 'Water', ko: '수', hanja: '水', cls: 'sr-pastel-water', color: ELEMENT_PASTEL_HEX.Water, desc: '깊게 스며들어 본심을 읽는 직관·유연함·밤의 기운' },
    ];
    const r = 56;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const circles = order
      .map((item) => {
        const val = pcts[item.key] || 0;
        if (val <= 0) return '';
        const len = (val / 100) * c;
        const seg = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${item.color}" stroke-width="${activeKey === item.key ? 20 : 16}" stroke-linecap="butt" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 80 80)"></circle>`;
        offset += len;
        return seg;
      })
      .join('');
    const activeItem = order.find((x) => x.key === activeKey) || order[0];
    const countVal = rawCounts ? rawCounts[activeItem.key] : null;

    const yyHtml = yinYangProfile
      ? `
      <div class="sr-yinyang-box">
        <div class="sr-yinyang-head">
          <strong>음양(陰陽) 균형 · ${esc(yinYangProfile.balanceTitle)}</strong>
          <span>양 ${yinYangProfile.yangCount}글자(${yinYangProfile.yangPct}%) · 음 ${yinYangProfile.yinCount}글자(${yinYangProfile.yinPct}%)</span>
        </div>
        <div class="sr-yinyang-bar">
          <div class="sr-yinyang-yang" style="width:${Math.max(8, yinYangProfile.yangPct)}%;"></div>
          <div class="sr-yinyang-yin" style="width:${Math.max(8, yinYangProfile.yinPct)}%;"></div>
        </div>
        <p class="sr-yinyang-desc">${esc(yinYangProfile.loveInterpretation)}</p>
      </div>`
      : '';

    return `
      <div class="sr-donut-widget">
        <svg viewBox="0 0 160 160" class="sr-donut-svg">
          <circle cx="80" cy="80" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="16"></circle>
          ${circles}
          <text x="80" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="900">${activeItem.ko}</text>
          <text x="80" y="99" text-anchor="middle" fill="#b9a5a8" font-size="14" font-weight="700">${pcts[activeItem.key] || 0}%</text>
        </svg>

        <div class="sr-pastel-5tiles">
          ${order
            .map(
              (item) => `
            <button type="button" class="sr-pastel-5tile ${item.cls} ${activeKey === item.key ? 'is-selected' : ''}" data-donut-el="${item.key}">
              <span class="sr-p5-name">${item.ko}</span>
              <strong class="sr-p5-pct">${pcts[item.key] || 0}%</strong>
            </button>`
            )
            .join('')}
        </div>
        <div class="sr-donut-detail-note">
          <strong>${activeItem.ko}(${activeItem.hanja}) ${pcts[activeItem.key] || 0}%${countVal !== null ? ` · 원국 ${countVal}글자` : ''}</strong>
          <p>${esc(activeItem.desc)}</p>
        </div>
        ${yyHtml}
      </div>`;
  }

  function buildAreaLineSvg(points, activeIdx, dataAttr) {
    const w = 340;
    const h = 156;
    const padL = 22;
    const padR = 18;
    const padT = 18;
    const padB = 30;
    const stepX = (w - padL - padR) / Math.max(1, points.length - 1);
    const coords = points.map((p, i) => {
      const x = Number((padL + i * stepX).toFixed(1));
      const y = Number((padT + ((100 - p.score) / 80) * (h - padT - padB)).toFixed(1));
      return { x, y: Math.max(padT, Math.min(h - padB, y)), ...p, i };
    });
    const linePts = coords.map((c) => `${c.x},${c.y}`).join(' ');
    const areaPts = `${coords[0].x},${h - padB} ${linePts} ${coords[coords.length - 1].x},${h - padB}`;

    return `
      <svg viewBox="0 0 ${w} ${h}">
        <defs>
          <linearGradient id="srAreaGrad_${dataAttr}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ff4d5e" stop-opacity="0.38"></stop>
            <stop offset="100%" stop-color="#ff4d5e" stop-opacity="0.0"></stop>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="rgba(255,255,255,0.06)" stroke-width="1"></line>
        <line x1="${padL}" y1="${(padT + h - padB) / 2}" x2="${w - padR}" y2="${(padT + h - padB) / 2}" stroke="rgba(255,255,255,0.06)" stroke-width="1"></line>
        <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="rgba(255,255,255,0.1)" stroke-width="1"></line>
        <polygon points="${areaPts}" fill="url(#srAreaGrad_${dataAttr})"></polygon>
        <polyline fill="none" stroke="#ff5a67" stroke-width="2.2" points="${linePts}"></polyline>
        ${coords
          .map(
            (c) => `
          <g style="cursor:pointer;" data-${dataAttr}="${c.i}">
            <circle cx="${c.x}" cy="${c.y}" r="11" fill="transparent"></circle>
            <circle cx="${c.x}" cy="${c.y}" r="${c.i === activeIdx ? 5.5 : 3.6}" fill="${c.i === activeIdx ? '#ffffff' : '#ff5a67'}" stroke="#d91e2e" stroke-width="2"></circle>
            <text x="${c.x}" y="${h - 10}" text-anchor="middle" fill="${c.i === activeIdx ? '#ff8590' : '#9e898c'}" font-size="10" font-weight="${c.i === activeIdx ? '800' : '500'}">${esc(c.xLabel)}</text>
          </g>`
          )
          .join('')}
      </svg>`;
  }

  function buildHexRadarSvg(axes) {
    const cx = 140;
    const cy = 126;
    const maxR = 76;
    const angleFor = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / 6;
    const ring = (ratio) =>
      axes
        .map((_, i) => {
          const a = angleFor(i);
          return `${(cx + Math.cos(a) * maxR * ratio).toFixed(1)},${(cy + Math.sin(a) * maxR * ratio).toFixed(1)}`;
        })
        .join(' ');
    const dataPoly = axes
      .map((ax, i) => {
        const a = angleFor(i);
        const r = (ax.value / 100) * maxR;
        return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
      })
      .join(' ');
    return `
      <svg viewBox="0 0 280 252" style="max-width:290px;margin:0 auto;display:block;">
        <polygon points="${ring(1)}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"></polygon>
        <polygon points="${ring(0.66)}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"></polygon>
        <polygon points="${ring(0.33)}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"></polygon>
        <polygon points="${dataPoly}" fill="rgba(232,35,42,0.26)" stroke="#ff5a67" stroke-width="2.2"></polygon>
        ${axes
          .map((ax, i) => {
            const a = angleFor(i);
            const lx = (cx + Math.cos(a) * (maxR + 26)).toFixed(1);
            const ly = (cy + Math.sin(a) * (maxR + 22)).toFixed(1);
            return `<text x="${lx}" y="${ly}" text-anchor="middle" fill="#f7f1f0" font-size="11" font-weight="700">${esc(ax.label)} <tspan fill="#a8ebd0">${ax.value}%</tspan></text>`;
          })
          .join('')}
      </svg>`;
  }

  function buildDiamondRadarSvg(axesObj) {
    const items = [
      { label: '첫인상', val: axesObj.firstImpression },
      { label: '분위기', val: axesObj.vibe },
      { label: '대화력', val: axesObj.conversation },
      { label: '끌림', val: axesObj.magnetism },
    ];
    const cx = 140;
    const cy = 118;
    const maxR = 68;
    const dirs = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ];
    const poly = items
      .map((it, i) => `${cx + dirs[i][0] * (it.val / 100) * maxR},${cy + dirs[i][1] * (it.val / 100) * maxR}`)
      .join(' ');
    const outer = dirs.map((d) => `${cx + d[0] * maxR},${cy + d[1] * maxR}`).join(' ');
    const labelPos = [
      [cx, cy - maxR - 14],
      [cx + maxR + 34, cy + 4],
      [cx, cy + maxR + 20],
      [cx - maxR - 34, cy + 4],
    ];
    return `
      <svg viewBox="0 0 280 236" style="max-width:280px;margin:0 auto;display:block;">
        <polygon points="${outer}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"></polygon>
        <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="rgba(255,255,255,0.07)"></line>
        <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="rgba(255,255,255,0.07)"></line>
        <polygon points="${poly}" fill="rgba(243,179,186,0.28)" stroke="#f3b3ba" stroke-width="2.2"></polygon>
        ${items
          .map(
            (it, i) =>
              `<text x="${labelPos[i][0]}" y="${labelPos[i][1]}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">${it.label} <tspan fill="#f3b3ba">${it.val}%</tspan></text>`
          )
          .join('')}
      </svg>`;
  }

  // Stage 6: Render Paid Chapter 1..13 or Epilogue (14) with Borderless Prose Bands & Pure Black Quote Zones
  function renderPaidChapter(chNum, preserveScroll = false) {
    const prevScroll = window.scrollY;
    const r = state.report;
    if (!r) return;
    state.currentChapter = Math.max(1, Math.min(14, chNum));
    updateHeaderMeta();

    const prevBtn = $('btnPrevChapter');
    const nextBtn = $('btnNextChapter');
    const askBtn = $('btnAskThisPage');
    prevBtn.disabled = state.currentChapter <= 1;

    if (state.currentChapter === 14) {
      // Original 133421 Benchmark: Unboxed pure-black closing letter + red seal + 5 mascot expressions + borderless feedback
      askBtn.querySelector('span').textContent = '처음으로 돌아가기';
      nextBtn.disabled = true;
      const ep = r.epilogue;
      const sealChars = Array.from(ep.sealHanja || '世羅命理');
      const csatLabels = ['매우불만', '불만', '보통', '만족', '매우만족'];

      $('chapterContent').innerHTML = `
        ${renderVideoStageHtml(ep.artKey || 'closeup_gaze', 'sr-art-stage--chapter')}
        <div class="sr-ch-title-block">
          <span class="sr-ch-part">맺 음</span>
          <h2 class="sr-ch-title">${esc(ep.title)}</h2>
        </div>

        <div class="sr-unboxed-letter">
          ${ep.letterParagraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
          <div class="sr-letter-sign">
            <span class="sr-letter-author">${esc(ep.signOff)}</span>
            <div class="sr-seal-stamp" aria-label="${esc(ep.sealHanja)}">
              ${sealChars.map((c) => `<span>${esc(c)}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="sr-thin-divider"></div>

        <section class="sr-csat-section">
          <span class="sr-csat-kicker">세라</span>
          <h3 class="sr-csat-title">풀이는 마음에 드셨나요?</h3>
          <p class="sr-csat-sub">솔직한 후기를 남겨주시면 정밀도 개선에 반영됩니다.</p>
          <div class="sr-csat-mascots">
            ${csatLabels
              .map(
                (lbl, idx) => `
              <button type="button" class="sr-csat-mascot-btn ${state.selectedCsatIdx === idx ? 'is-active' : ''}" data-csat="${idx}">
                ${buildCsatMascotSvg(idx, state.selectedCsatIdx === idx)}
                <span>${lbl}</span>
              </button>`
              )
              .join('')}
          </div>
          <textarea id="csatMemoInput" class="sr-csat-textarea" rows="3" placeholder="풀이에 대한 솔직한 의견을 남겨주세요. 남겨주신 의견은 서비스 개선에 꼭 참고할게요!"></textarea>
          <button type="button" id="btnSubmitCsat" class="sr-csat-submit-btn">제출하기</button>
        </section>

        <div class="sr-classic-ref">
          <h4 class="sr-classic-title">참고 문헌 · 이 감정서가 딛고 선 고전과 천문 기준</h4>
          ${ep.references.map((ref) => `<p>${esc(ref)}</p>`).join('')}
        </div>

        <div class="sr-cross-header">
          <span class="sr-section-eyebrow">${esc(r.meta.dayMasterBadge)} 세션 자동 연동</span>
          <h3>생년월일 다시 칠 필요 없이 이어지는 다음 판</h3>
        </div>
        <div class="sr-cross-grid">
          <article class="sr-cross-card" data-cross="reunion">
            <img class="sr-cross-thumb" src="${artUrl('incense_heart')}" alt="속마음 재회 궁합">
            <div class="sr-cross-body">
              <span class="sr-section-eyebrow">2호기 · 속마음·재회 궁합</span>
              <h4 class="sr-cross-title">그 사람의 숨긴 본심과 재회 확률</h4>
              <p class="sr-cross-desc">상대방 명식과 내 배우자궁을 겹쳐 연락 올 날짜까지 직설 해부</p>
            </div>
          </article>
          <article class="sr-cross-card" data-cross="wealth">
            <img class="sr-cross-thumb" src="${artUrl('chessboard')}" alt="인생 재물 커리어 총운">
            <div class="sr-cross-body">
              <span class="sr-section-eyebrow">3호기 · 정통 재물·총운</span>
              <h4 class="sr-cross-title">내 통장 체급이 폭발하는 재물·커리어 총운</h4>
              <p class="sr-cross-desc">${esc(r.meta.vocative.short)}님의 재성 그릇과 10년 대운 황금기 정밀 판독</p>
            </div>
          </article>
        </div>
      `;

      $('chapterContent').querySelectorAll('[data-csat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedCsatIdx = Number(btn.dataset.csat);
          renderPaidChapter(14, true);
        });
      });
      $('btnSubmitCsat')?.addEventListener('click', () => showToast('소중한 의견 고마워. 더 날카로운 판독으로 보답할게.'));
      $('chapterContent').querySelectorAll('[data-cross]').forEach((card) => {
        card.addEventListener('click', () => {
          openQaDrawerWithPrompt(
            card.dataset.cross === 'wealth'
              ? '내 사주에서 재물운과 커리어 몸값이 가장 크게 터지는 시기는 언제야?'
              : '지금 내 마음속 그 사람이랑 나랑 속궁합과 관계 주도권은 누가 쥐게 돼?'
          );
        });
      });
      activateVisibleVideos($('chapterContent'));
      window.scrollTo({ top: preserveScroll ? prevScroll : 0, behavior: 'auto' });
      return;
    }

    askBtn.querySelector('span').textContent = '이 페이지에서 질문하기';
    nextBtn.disabled = false;

    const ch = r.chapters[state.currentChapter - 1];
    const usedTerms = new Set();

    const cardsHtml = ch.cards
      .map((card) => {
        if (card.type === 'prose') {
          // Edge-to-edge borderless prose band matching 131113 / 132047 (zero red border fatigue!)
          return `
          <section class="sr-prose-band">
            <h3 class="sr-band-title">${esc(card.title)}</h3>
            ${card.paragraphs.map((p) => `<p class="sr-prose-p">${decorateProseHtml(p, usedTerms)}</p>`).join('')}
          </section>`;
        }

        if (card.type === 'pillars_widget') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              ${renderPastelPillarsGridHtml(card.pillars, r.sajuDetail)}
              <div class="sr-subcard-list">
                ${card.badges
                  .map(
                    (b) => `
                  <div class="sr-subcard">
                    <h4>${esc(b.left)}${b.right ? ` · ${esc(b.right)}` : ''} · ${esc(b.name)}</h4>
                    <p style="margin-bottom:8px;">${esc(b.desc)}</p>
                    <p><mark class="sr-hl">${esc(b.highlight)}</mark></p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'elements_donut') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card" id="donutCardWrap">
              <h3 class="sr-data-card-title">네 음양오행과 다섯 기운</h3>
              <p class="sr-data-card-sub">네 명식에 든 목·화·토·금·수 비율과 음양 균형이야. (용신: ${esc(card.yongsinKo)} · 희신: ${esc(card.huisinKo)})</p>
              <div id="donutSvgMount">${buildPastelDonutAndYinYangHtml(card.percentages, state.selectedDonutEl, r.yinYangProfile, r.rawElementCounts)}</div>
            </section>
          </div>`;
        }

        if (card.type === 'monthly_chart') {
          const pts = card.months.map((m) => ({ xLabel: m.label, score: m.score }));
          const sel = card.months[state.selectedMonthIdx] || card.months[0];
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div id="monthlySvgMount">${buildAreaLineSvg(pts, state.selectedMonthIdx, 'month-idx')}</div>
              <div id="monthlyNodeDetail" class="sr-subcard" style="margin-top:12px;">
                <h4>${sel.year}년 ${sel.month}월 (${esc(sel.pillarKo)}월 · ${esc(sel.pillarHanja)}) · 연애운 ${sel.score}점</h4>
                <p>핵심 작용: ${esc(sel.reasonTag)}</p>
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'dday_trio') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <span class="sr-section-eyebrow">${esc(card.eyebrow)}</span>
              <h3 class="sr-dday-big-date">${esc(card.headline)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.items
                  .map(
                    (it) => `
                  <div class="sr-subcard ${it.isMain ? 'sr-subcard--highlight' : ''}">
                    <span class="sr-subcard-kicker">${esc(it.stage)}</span>
                    <strong class="sr-subcard-big">${esc(it.date)}</strong>
                    <p>${esc(it.desc)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'iljin_strip') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <div class="sr-iljin-strip">
                ${card.strip
                  .map(
                    (s) => `
                  <div class="sr-iljin-cell ${s.isPeak ? 'is-peak' : ''}">
                    <span class="sr-iljin-date">${esc(s.slash)}</span>
                    <strong class="sr-iljin-ganji">${esc(s.iljinKo)}</strong>
                    <span class="sr-iljin-el">${esc(s.elementKo)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
              ${card.paragraphs.map((p) => `<p class="sr-prose-p">${decorateProseHtml(p, usedTerms)}</p>`).join('')}
            </section>
          </div>`;
        }

        if (card.type === 'daeun_chart') {
          const pts = card.decades.map((d) => ({ xLabel: d.ageLabel, score: d.score }));
          const sel = card.decades[state.selectedDaeunIdx] || card.decades[2];
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div id="daeunSvgMount">${buildAreaLineSvg(pts, state.selectedDaeunIdx, 'daeun-idx')}</div>
              <div class="sr-subcard" style="margin-top:12px;">
                <h4>${esc(sel.ageLabel)} 시작 · ${esc(sel.pillarKo)}(${esc(sel.pillarHanja)}) 대운 · 인연 결속도 ${sel.score}점</h4>
                <p>${sel.ageStart === card.currentAgeStart ? '현재 네가 지나고 있는 핵심 대운 계절이야.' : '해당 10년 구간의 배우자궁 안정도 지표야.'}</p>
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'partner_portrait') {
          const pImg = state.form.gender === 'male' ? artUrl('spouse_female') : artUrl('spouse_male');
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-portrait-frame">
                <img src="${pImg}" alt="배우자 관상" class="sr-portrait-img">
                <div class="sr-portrait-badges">
                  <span class="sr-portrait-badge-red">${esc(card.genderBadge)}</span>
                  <span class="sr-portrait-badge-dark">${esc(card.ageBadge)}</span>
                </div>
              </div>
              <p class="sr-prose-p">${decorateProseHtml(card.intro, usedTerms)}</p>
              <div class="sr-spec-rows">
                ${card.specs.map((s) => `<div class="sr-spec-row"><span class="sr-spec-label">${esc(s.label)}</span><span class="sr-spec-val">${esc(s.value)}</span></div>`).join('')}
              </div>
              <div class="sr-tag-pills">
                ${card.tags.map((tag) => `<span class="sr-tag-pill">${esc(tag)}</span>`).join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'clue_table') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <span class="sr-section-eyebrow">${esc(card.eyebrow)}</span>
              <h3 class="sr-data-card-title">${esc(card.headline)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.rows
                  .map(
                    (row) => `
                  <div class="sr-subcard">
                    <span class="sr-subcard-kicker">${esc(row.label)}</span>
                    <strong class="sr-subcard-big">${esc(row.value)}</strong>
                    <p>${esc(row.basis)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'tri_subcards') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <span class="sr-section-eyebrow">${esc(card.eyebrow)}</span>
              <h3 class="sr-data-card-title">${esc(card.headline)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.items.map((it) => `<div class="sr-subcard"><h4>${esc(it.title)}</h4><p>${esc(it.body)}</p></div>`).join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'radar_6') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              ${buildHexRadarSvg(card.axes)}
            </section>
          </div>`;
        }

        if (card.type === 'danger_timeline') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.weeks
                  .map(
                    (w) => `
                  <div class="sr-subcard">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <strong style="font-size:14.5px;color:#fff;">${esc(w.week)}</strong>
                      <span class="sr-level-pill ${w.level === '위험' ? 'is-danger' : 'is-warn'}">${esc(w.level)}</span>
                    </div>
                    <p>${esc(w.rule)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'clash_dates') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <span class="sr-section-eyebrow">${esc(card.eyebrow)}</span>
              <h3 class="sr-data-card-title">${esc(card.headline)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.dates
                  .map(
                    (d) => `
                  <div class="sr-subcard">
                    <span class="sr-subcard-kicker">${esc(d.order)}</span>
                    <strong class="sr-subcard-big">${esc(d.date)}</strong>
                    <p>${esc(d.action)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'charm_score_gauge') {
          const deg = Math.round((card.score / 100) * 180);
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card" style="text-align:center;">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <svg viewBox="0 0 220 124" style="max-width:230px;margin:0 auto;display:block;">
                <path d="M 24 106 A 86 86 0 0 1 196 106" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14" stroke-linecap="round"></path>
                <path d="M 24 106 A 86 86 0 0 1 196 106" fill="none" stroke="#f3b3ba" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Math.round((deg / 180) * 270)} 270"></path>
                <text x="110" y="84" text-anchor="middle" fill="#ffffff" font-size="30" font-weight="900">${card.score} <tspan font-size="14" fill="#a98c8f">/ 100</tspan></text>
                <text x="110" y="106" text-anchor="middle" fill="#f3b3ba" font-size="12.5" font-weight="700">${esc(card.statusWord)} · 상위 ${card.topPercent}%</text>
              </svg>
            </section>
          </div>`;
        }

        if (card.type === 'charm_radar_4') {
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <h3 class="sr-data-card-title">${esc(card.title)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              ${buildDiamondRadarSvg(card.axes)}
            </section>
          </div>`;
        }

        if (card.type === 'contact_timing') {
          // Matches 133215 exactly: borderless inner subcards for 요일 / 시간대 / 두 번째 선택
          return `
          <div class="sr-chapter-card-pad">
            <section class="sr-data-card">
              <span class="sr-section-eyebrow">${esc(card.eyebrow)}</span>
              <h3 class="sr-data-card-title" style="font-size:21px;line-height:1.4;">${esc(card.headline)}</h3>
              <p class="sr-data-card-sub">${esc(card.subtitle)}</p>
              <div class="sr-subcard-list">
                ${card.slots
                  .map(
                    (s) => `
                  <div class="sr-subcard">
                    <span class="sr-subcard-kicker">${esc(s.label)}</span>
                    <strong class="sr-subcard-big">${esc(s.value)}</strong>
                    <p>${esc(s.desc)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>`;
        }

        if (card.type === 'question_echo') {
          return `
          <section class="sr-prose-band">
            <span class="sr-section-eyebrow">사전 질문 회수</span>
            <h3 class="sr-band-title">${esc(card.title)}</h3>
            <div class="sr-subcard" style="margin-bottom:14px;">
              <p style="color:#fff;font-weight:700;">"${esc(card.questionText)}"</p>
            </div>
            <p class="sr-prose-p">${decorateProseHtml(card.bridge, usedTerms)}</p>
          </section>`;
        }

        return '';
      })
      .join('');

    $('chapterContent').innerHTML = `
      <div class="sr-ch-hero-wrap">
        ${renderVideoStageHtml(ch.artKey, 'sr-art-stage--chapter')}
        <div class="sr-ch-hero-copy">
          <span class="sr-ch-part">${esc(ch.partLabel)}</span>
          <h2 class="sr-ch-title">“${esc(ch.title)}”</h2>
        </div>
      </div>

      <div class="sr-pure-quote-zone">
        <blockquote class="sr-ch-quote">${esc(ch.openingQuote)}</blockquote>
      </div>

      ${cardsHtml}

      <div class="sr-pure-quote-zone">
        <blockquote class="sr-ch-quote">${esc(ch.closingQuote)}</blockquote>
      </div>
    `;

    bindChapterWidgetEvents();
    activateVisibleVideos($('chapterContent'));
    window.scrollTo({ top: preserveScroll ? prevScroll : 0, behavior: 'auto' });
  }

  function bindChapterWidgetEvents() {
    const container = $('chapterContent');
    if (!container) return;

    container.querySelectorAll('.sr-term').forEach((el) => {
      el.addEventListener('click', () => openDictionaryTerm(el.dataset.term));
    });

    container.querySelectorAll('[data-donut-el]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDonutEl = btn.dataset.donutEl;
        renderPaidChapter(state.currentChapter, true);
      });
    });

    container.querySelectorAll('[data-month-idx]').forEach((g) => {
      g.addEventListener('click', () => {
        state.selectedMonthIdx = Number(g.getAttribute('data-month-idx')) || 0;
        renderPaidChapter(state.currentChapter, true);
      });
    });

    container.querySelectorAll('[data-daeun-idx]').forEach((g) => {
      g.addEventListener('click', () => {
        state.selectedDaeunIdx = Number(g.getAttribute('data-daeun-idx')) || 0;
        renderPaidChapter(state.currentChapter, true);
      });
    });
  }

  // TOC Drawer Renderer (Borderless clean rows)
  function renderTocTimeline() {
    const list = $('tocTimelineList');
    if (!list) return;
    list.innerHTML = PREVIEW_TOC_SPEC.map(
      (group) => `
      <div class="sr-toc-group">
        <div class="sr-toc-group-label">${esc(group.part)}</div>
        <div class="sr-toc-group-items">
          ${group.items
            .map((it) => {
              const isCurrent = state.isPaid && state.screen === 'screenChapter' && state.currentChapter === it.num;
              return `
              <button type="button" class="sr-toc-item ${isCurrent ? 'is-current' : ''}" data-toc-num="${it.num}">
                <span class="sr-toc-item-left">
                  <span class="sr-toc-dot"></span>
                  <span>${esc(it.title)}</span>
                </span>
                <span class="sr-toc-item-state">${state.isPaid ? '이동' : '수록'}</span>
              </button>`;
            })
            .join('')}
        </div>
      </div>`
    ).join('');

    list.querySelectorAll('[data-toc-num]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.dataset.tocNum);
        closeModal('modalToc');
        if (!state.isPaid) {
          if (state.report) openSeraPaywall();
          else showToast('명식 입력 후 전체 13장이 생성됩니다.');
          return;
        }
        if (num === 0) {
          switchScreen('screenCover');
        } else {
          renderPaidChapter(num);
          switchScreen('screenChapter');
        }
      });
    });
  }

  function triggerSeraGlobalCheckout() {
    if (window.GlobalPlatform && typeof window.GlobalPlatform.openCheckout === 'function') {
      closeModal('modalCheckout');
      window.GlobalPlatform.openCheckout({
        botId: '880058',
        krwSingle: 29900,
        krwBundle: 44900,
        titleKo: '홍련의 직설 연애사주 13장 완본',
        titleEn: "Sera's Direct Love Saju (13 Chapters)",
        titleMs: 'Saju Cinta Terus-Terang Sera (13 Bab)',
        titleJa: '紅蓮(セラ)の直球恋愛四柱推命 全13章',
        onUnlocked: () => {
          runIssuingAndOpenCover();
        },
      });
      return true;
    }
    return false;
  }

  function openSeraPaywall() {
    if (state.isPaid) {
      renderPaidChapter(1);
      switchScreen('screenChapter');
      return;
    }
    const loc = getCurrentSeraLocale();
    if (['en', 'id', 'ja'].includes(loc) && triggerSeraGlobalCheckout()) {
      return;
    }
    if ($('checkoutContactLabel')) {
      $('checkoutContactLabel').textContent = state.form.contact
        ? `${state.form.contact}`
        : '이메일 보관함 자동 연결';
    }
    openModal('modalCheckout');
  }

  function runIssuingAndOpenCover() {
    state.isPaid = true;
    try {
      localStorage.setItem('gp_unlocked_880058', '1');
      const savedReports = JSON.parse(localStorage.getItem('yy_saved_reports') || '[]');
      const filtered = Array.isArray(savedReports)
        ? savedReports.filter((it) => it && it.botId !== '880058' && it.title !== '홍련의 연애사주')
        : [];
      filtered.unshift({
        botId: '880058',
        title: '홍련의 연애사주',
        status: '구매 완료 · 전권 열람',
        date: '방금 열람',
        url: '/sera.html?step=full',
        thumb: '/assets/sera/hero_match.jpg',
      });
      localStorage.setItem('yy_saved_reports', JSON.stringify(filtered.slice(0, 12)));
    } catch {}
    closeModal('modalCheckout');
    closeModal('modalExitIntent');
    renderTocTimeline();
    switchScreen('screenIssuing');

    let p = 9;
    $('issuingPct').textContent = '9%';
    $('issuingBarFill').style.width = '9%';

    const timer = setInterval(() => {
      p = Math.min(100, p + 19);
      $('issuingPct').textContent = `${p}%`;
      $('issuingBarFill').style.width = `${p}%`;
      if (p >= 100) {
        clearInterval(timer);
        if (state.report) {
          $('coverUserBadge').textContent = `${state.report.meta.dayMasterBadge} · 총 13장 + 세라의 편지`;
        }
        setTimeout(() => switchScreen('screenCover'), 240);
      }
    }, 170);
  }

  // Stage 7: "세라에게 물어봐" & "질문권 구매" (Original 132227 / 132244 / 132407 Benchmark)
  function updateQaPassBadge() {
    const badge = $('qaPassBadge');
    if (!badge) return;
    badge.textContent = state.qaCredits > 0 ? `질문 ${state.qaCredits}회 가능` : '질문권 구매';
  }

  function showQaSubview(mode) {
    state.qaMode = mode;
    $('qaChatBody').hidden = mode !== 'chat';
    $('qaSentencePickerView').hidden = mode !== 'picker';
    $('qaPassPurchaseView').hidden = mode !== 'pass';
    $('btnOpenSentencePicker').hidden = mode === 'pass';

    const backTop = $('btnQaHeaderBack');
    const eyebrow = $('qaHeroEyebrow');
    const title = $('modalQaTitle');
    const passBadge = $('qaPassBadge');

    if (mode === 'pass') {
      if (backTop) backTop.hidden = false;
      if (eyebrow) eyebrow.hidden = true;
      if (title) title.textContent = '질문권 구매';
      if (passBadge) passBadge.hidden = true;
    } else {
      if (backTop) backTop.hidden = mode === 'chat';
      if (eyebrow) eyebrow.hidden = false;
      if (title) title.textContent = '세라에게 물어봐';
      if (passBadge) passBadge.hidden = false;
      updateQaPassBadge();
    }
  }

  function openQaDrawerWithPrompt(prefillPrompt = '') {
    if (!state.report) return;
    const chNum = Math.min(13, Math.max(1, state.currentChapter));
    const ch = state.report.chapters[chNum - 1];
    $('qaContextLabel').textContent = `${ch.num}장 · ${ch.title} · 질문 중`;
    showQaSubview('chat');

    const stream = $('qaChatStream');
    if (!stream.children.length) {
      const voc = state.report.meta.vocative;
      stream.innerHTML = `
        <div class="sr-chat-sera">
          <div class="sr-sera-sender-row">
            <img src="${artUrl('closeup_gaze')}" alt="세라" class="sr-sera-mini-avatar">
            <span>세라</span>
          </div>
          <div class="sr-sera-prose">
            <p>${esc(voc.short)}, 리포트 읽다가 더 파고들고 싶은 대목이 생겼구나.</p>
            <p>위 책 모양 바를 눌러 본문 문장을 콕 집어 물어봐도 되고, 마음에 둔 사람의 생년월일(예: 1994.07.19)을 적어서 너랑 궁합을 바로 대조해 봐도 돼.</p>
          </div>
        </div>`;
      renderFollowUpChips([
        `${state.report.timing.peakDate.month}월 피크 주간에 내가 먼저 연락해도 괜찮을까?`,
        '1994.07.19 저녁 8시 이 사람이랑 내 배우자궁 궁합 어때?',
        '내 사주에서 재물운과 커리어 체급이 같이 커지는 시기는 언제야?',
      ]);
    }

    openModal('modalQa');
    if (prefillPrompt) {
      $('qaInput').value = prefillPrompt;
      submitQaQuestion(prefillPrompt, '');
    }
  }

  function renderSentencePickerAccordion() {
    const r = state.report;
    if (!r) return;
    const activeNum = Math.min(13, Math.max(1, state.currentChapter));
    const mount = $('qaSentenceList');

    const extractSentences = (chapter) => {
      const list = [];
      chapter.cards.forEach((c) => {
        if (Array.isArray(c.paragraphs)) {
          c.paragraphs.forEach((p) => {
            const clean = p.replace(/\[HIGHLIGHT\]|\[\/HIGHLIGHT\]|\[EVIDENCE:.*?\]/g, '').trim();
            if (clean) list.push(clean);
          });
        }
        if (Array.isArray(c.items)) {
          c.items.forEach((it) => {
            if (it.title && it.body) list.push(`${it.title}: ${it.body}`);
          });
        }
      });
      return list;
    };

    mount.innerHTML = `<div class="sr-picker-scroll">
      ${r.chapters
        .map((ch) => {
          const isOpen = ch.num === activeNum;
          const sentences = extractSentences(ch);
          return `
          <details class="sr-picker-chapter" ${isOpen ? 'open' : ''}>
            <summary class="sr-picker-summary">
              <span>${ch.num}장 · ${esc(ch.title)}</span>
              <span class="sr-picker-count">문장 ${sentences.length}개</span>
            </summary>
            <div class="sr-picker-sentences">
              ${sentences
                .map(
                  (s) => `
                <div class="sr-sentence-card">
                  <p>${esc(s)}</p>
                  <button type="button" class="sr-btn-ask-sentence" data-quote-ch="${ch.num}" data-quote-text="${esc(s)}">이 내용 질문하기</button>
                </div>`
                )
                .join('')}
            </div>
          </details>`;
        })
        .join('')}
    </div>`;

    mount.querySelectorAll('[data-quote-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chNum = Number(btn.dataset.quoteCh) || activeNum;
        const quote = btn.dataset.quoteText;
        state.currentChapter = chNum;
        const ch = r.chapters[chNum - 1];
        if (ch) $('qaContextLabel').textContent = `${ch.num}장 · ${ch.title} · 질문 중`;
        showQaSubview('chat');
        submitQaQuestion(`"${quote.slice(0, 46)}..." 이 대목을 내 현실 상황에 대입해 더 구체적인 대처법을 알려줘.`, quote);
      });
    });
  }

  function renderFollowUpChips(items) {
    const row = $('qaFollowUps');
    if (!row) return;
    row.innerHTML = (items || [])
      .map((txt) => `<button type="button" class="sr-followup-chip">${esc(txt)}</button>`)
      .join('');
    row.querySelectorAll('.sr-followup-chip').forEach((btn) => {
      btn.addEventListener('click', () => submitQaQuestion(btn.textContent, ''));
    });
  }

  function formatQaParagraphsHtml(paragraphs) {
    return (paragraphs || [])
      .map((p) => {
        const decorated = esc(p).replace(/\[HIGHLIGHT\]([\s\S]*?)\[\/HIGHLIGHT\]/g, '<span class="sr-qa-hl">$1</span>');
        return `<p>${decorated}</p>`;
      })
      .join('');
  }

  async function submitQaQuestion(rawQuestion, quotedSentence = '') {
    const q = String(rawQuestion || '').trim();
    if (!q || !state.report) return;
    $('qaInput').value = '';
    $('qaFollowUps').innerHTML = '';

    const stream = $('qaChatStream');
    const userDiv = document.createElement('div');
    userDiv.className = 'sr-chat-user';
    userDiv.textContent = q;
    stream.appendChild(userDiv);

    // Original 132227 Benchmark: Sera avatar + 3 reasoning chips + pastel 5-element distribution card + borderless prose
    const pcts = state.report.elementPercentages;
    const botDiv = document.createElement('div');
    botDiv.className = 'sr-chat-sera';
    botDiv.innerHTML = `
      <div class="sr-sera-sender-row">
        <img src="${artUrl('closeup_gaze')}" alt="세라" class="sr-sera-mini-avatar">
        <span>세라</span>
      </div>
      <div class="sr-cot-chips">
        <span class="sr-cot-chip is-active" data-cot="1">사주명식</span>
        <span class="sr-cot-chip" data-cot="2">용신·희신·기신</span>
        <span class="sr-cot-chip" data-cot="3">오행구조</span>
      </div>
      <div class="sr-qa-el-card">
        <div class="sr-qa-el-head">
          <strong>오행 분포</strong><span class="sr-qa-el-status">살펴보는 중</span>
        </div>
        <div class="sr-live-el-row"><span>목</span><div class="sr-live-el-track"><div class="sr-live-el-fill" style="width:${pcts.Wood}%;background:${ELEMENT_PASTEL_HEX.Wood};"></div></div><span>${pcts.Wood}%</span></div>
        <div class="sr-live-el-row"><span>화</span><div class="sr-live-el-track"><div class="sr-live-el-fill" style="width:${pcts.Fire}%;background:${ELEMENT_PASTEL_HEX.Fire};"></div></div><span>${pcts.Fire}%</span></div>
        <div class="sr-live-el-row"><span>토</span><div class="sr-live-el-track"><div class="sr-live-el-fill" style="width:${pcts.Earth}%;background:${ELEMENT_PASTEL_HEX.Earth};"></div></div><span>${pcts.Earth}%</span></div>
        <div class="sr-live-el-row"><span>금</span><div class="sr-live-el-track"><div class="sr-live-el-fill" style="width:${pcts.Metal}%;background:${ELEMENT_PASTEL_HEX.Metal};"></div></div><span>${pcts.Metal}%</span></div>
        <div class="sr-live-el-row"><span>수</span><div class="sr-live-el-track"><div class="sr-live-el-fill" style="width:${pcts.Water}%;background:${ELEMENT_PASTEL_HEX.Water};"></div></div><span>${pcts.Water}%</span></div>
      </div>
      <div class="sr-qa-answer-slot sr-sera-prose" style="color:#a98c8f;">네 음양오행 원국과 질문을 정밀 대조하는 중이야...</div>
    `;
    stream.appendChild(botDiv);
    stream.scrollTop = stream.scrollHeight;

    const c1 = botDiv.querySelector('[data-cot="1"]');
    const c2 = botDiv.querySelector('[data-cot="2"]');
    const c3 = botDiv.querySelector('[data-cot="3"]');
    setTimeout(() => {
      c1.classList.replace('is-active', 'is-done');
      c1.innerHTML = `${SVG_CHECK}사주명식`;
      c2.classList.add('is-active');
    }, 340);
    setTimeout(() => {
      c2.classList.replace('is-active', 'is-done');
      c2.innerHTML = `${SVG_CHECK}용신·희신·기신`;
      c3.classList.add('is-active');
    }, 700);

    try {
      let ans = null;
      const askPayload = {
        reportInput: state.report.meta.input,
        question: q,
        chapterNum: state.currentChapter,
        quotedSentence,
      };
      try {
        const [resp] = await Promise.all([
          fetch('/api/sera/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(askPayload),
          }),
          new Promise((r) => setTimeout(r, 1040)),
        ]);
        ans = await resp.json();
      } catch {
        await new Promise((r) => setTimeout(r, 1040));
        if (window.SeraEngineLocal && typeof window.SeraEngineLocal.answerSeraQuestion === 'function') {
          ans = window.SeraEngineLocal.answerSeraQuestion(askPayload);
        }
      }
      if (!ans || !Array.isArray(ans.paragraphs)) throw new Error('질문 응답을 불러오지 못했어요.');
      c3.classList.replace('is-active', 'is-done');
      c3.innerHTML = `${SVG_CHECK}오행구조`;
      const stEl = botDiv.querySelector('.sr-qa-el-status');
      if (stEl) stEl.textContent = '대조 완료';

      const slot = botDiv.querySelector('.sr-qa-answer-slot');
      slot.style.color = '#f2e8e7';

      const partnerBadgeHtml = ans.partnerSummary
        ? `<div class="sr-partner-sync-pill">실시간 상대 만세력 연동 완료 · ${esc(ans.partnerSummary)}</div>`
        : '';

      if (state.qaCredits <= 0) {
        const firstLine = ans.paragraphs[0] || '';
        const rest = ans.paragraphs.slice(1);
        state.pendingBlurredQa = { slot, ans, partnerBadgeHtml };
        slot.innerHTML = `
          ${partnerBadgeHtml}
          ${formatQaParagraphsHtml([firstLine])}
          <div class="sr-blur--block" style="margin:10px 0 14px;">
            ${formatQaParagraphsHtml(rest)}
          </div>
          <button type="button" class="sr-btn-primary sr-btn-unlock-qa">질문권 충전하고 답변 전체 보기</button>
        `;
        slot.querySelector('.sr-btn-unlock-qa').addEventListener('click', () => {
          showQaSubview('pass');
        });
      } else {
        state.qaCredits -= 1;
        updateQaPassBadge();
        slot.innerHTML = `${partnerBadgeHtml}${formatQaParagraphsHtml(ans.paragraphs)}`;
        renderFollowUpChips(ans.followUps);
      }
      stream.scrollTop = stream.scrollHeight;
    } catch (err) {
      botDiv.querySelector('.sr-qa-answer-slot').textContent = `답변 생성 중 오류가 발생했습니다: ${err.message}`;
    }
  }

  // Event Wiring & Boot
  function init() {
    restoreFormDraft();
    renderIntroReviews('introReviewList');
    activateVisibleVideos(document);

    // Rotating toast on Intro
    let toastIdx = 0;
    setInterval(() => {
      const el = $('srToastText');
      if (!el || state.screen !== 'screenIntro') return;
      toastIdx = (toastIdx + 1) % TOAST_HOOKS.length;
      el.textContent = TOAST_HOOKS[toastIdx];
    }, 3600);

    // Live 20-minute discount countdown on Teaser & Exit-Intent Modal
    setInterval(() => {
      if (state.countdownSec > 0) state.countdownSec -= 1;
      const mm = String(Math.floor(state.countdownSec / 60)).padStart(2, '0');
      const ss = String(state.countdownSec % 60).padStart(2, '0');
      const cd = $('teaserCountdown');
      if (cd) cd.textContent = `00:${mm}:${ss}`;
      const ex = $('exitTimerSub');
      if (ex) ex.textContent = `${Number(mm)}분 ${ss}초 뒤면 할인 끝나`;
    }, 1000);

    // Result-Only Top Header Actions (No Ambient Sound button, Borderless Share & TOC)
    $('btnBrandHome')?.addEventListener('click', () => switchScreen('screenIntro'));
    $('btnShareLink')?.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        showToast('링크가 복사되었어. 소중한 친구에게만 공유해 줘.');
      } catch {
        showToast('주소창의 링크를 복사해 공유할 수 있어.');
      }
    });
    $('btnOpenToc')?.addEventListener('click', () => {
      renderTocTimeline();
      openModal('modalToc');
    });
    $('btnCloseToc')?.addEventListener('click', () => closeModal('modalToc'));

    // Intro pager & Start CTA (No demo shortcut button with personal info!)
    $('btnRevPrev')?.addEventListener('click', () => {
      state.reviewPage -= 1;
      renderIntroReviews('introReviewList');
    });
    $('btnRevNext')?.addEventListener('click', () => {
      state.reviewPage += 1;
      renderIntroReviews('introReviewList');
    });
    $('btnStartWizard')?.addEventListener('click', () => {
      state.wizStep = 1;
      renderWizardStep();
      switchScreen('screenWizard');
    });

    // Internal URL query demo loader uses fictional persona 김서윤 (1996.09.14)
    const launchFictionalPreview = (autoPaid = false, targetChapter = 1) => {
      state.form = {
        name: '김서윤',
        gender: 'female',
        birthRaw: '1996.09.14',
        calendarType: 'solar',
        year: 1996,
        month: 9,
        day: 14,
        timeRaw: '19 : 30',
        hour: 19,
        minute: 30,
        birthTimeKnown: true,
        status: '썸타는 중',
        primaryTopic: '나한테 맞는 사람',
        occupation: '직장인이에요',
        userQuestion: '올해 진짜 내 인연이 언제 어디서 나타나는지 궁금해',
        contact: 'seoyun@example.com',
      };
      state.isPaid = autoPaid;
      state.currentChapter = targetChapter;
      startCalculationRitual();
    };

    // Wizard navigation
    $('btnWizardBack')?.addEventListener('click', () => {
      if (state.wizStep > 1) {
        state.wizStep -= 1;
        renderWizardStep();
      } else {
        switchScreen('screenIntro');
      }
    });
    $('btnWizardPrev')?.addEventListener('click', () => {
      if (state.wizStep > 1) {
        state.wizStep -= 1;
        renderWizardStep();
      }
    });
    $('btnWizardNext')?.addEventListener('click', advanceWizard);

    // Teaser Checkout & Exit Intent (130801 Benchmark + GlobalPlatform SDK)
    $('btnOpenCheckout')?.addEventListener('click', () => {
      openSeraPaywall();
    });

    document.querySelectorAll('#modalCheckout .sr-pkg-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedPkg = card.dataset.pkg;
        state.selectedPkgDiscount = Number(card.dataset.discount) || 19100;
        const badge = $('exitDiscountBadge');
        if (badge) badge.textContent = `KRW ${state.selectedPkgDiscount.toLocaleString('en-US')}`;
        document.querySelectorAll('#modalCheckout .sr-pkg-card').forEach((c) => {
          const sel = c === card;
          c.classList.toggle('is-selected', sel);
          c.setAttribute('aria-checked', String(sel));
        });
      });
    });

    const handleAttemptCloseCheckout = () => {
      if (!state.isPaid && !state.exitIntentShown) {
        state.exitIntentShown = true;
        const badge = $('exitDiscountBadge');
        if (badge) badge.textContent = `KRW ${state.selectedPkgDiscount.toLocaleString('en-US')}`;
        closeModal('modalCheckout');
        openModal('modalExitIntent');
      } else {
        closeModal('modalCheckout');
      }
    };

    $('btnCloseCheckoutTop')?.addEventListener('click', handleAttemptCloseCheckout);
    $('btnCloseCheckoutSheet')?.addEventListener('click', handleAttemptCloseCheckout);
    $('btnStayCheckout')?.addEventListener('click', () => {
      closeModal('modalExitIntent');
      openModal('modalCheckout');
    });
    $('btnLeaveCheckout')?.addEventListener('click', () => closeModal('modalExitIntent'));

    $('btnPayInstant')?.addEventListener('click', runIssuingAndOpenCover);
    $('btnPayGlobalCard')?.addEventListener('click', () => {
      if (triggerSeraGlobalCheckout()) {
        return;
      }
      closeModal('modalCheckout');
      if (typeof window.openSeoulPillarsCheckout === 'function') {
        const orderId = `GEM-SP_SERA_${Date.now().toString(36).toUpperCase()}`;
        window.openSeoulPillarsCheckout({
          lang: 'ko',
          orderId,
          priceDisplay: '$9.90',
          dossierTitle: '세라의 직설 연애사주 13장 완본',
          checkoutUrl: `https://shiniverse85.gumroad.com/l/gem-seoul-pillars?wanted=true&order_id=${encodeURIComponent(orderId)}`,
          onUnlocked: () => runIssuingAndOpenCover(),
        });
      } else {
        runIssuingAndOpenCover();
      }
    });

    // Cover & Chapter Navigation
    $('btnEnterChapter1')?.addEventListener('click', () => {
      renderPaidChapter(1);
      switchScreen('screenChapter');
    });

    $('btnPrevChapter')?.addEventListener('click', () => {
      if (state.currentChapter > 1) renderPaidChapter(state.currentChapter - 1);
    });
    $('btnNextChapter')?.addEventListener('click', () => {
      if (state.currentChapter === 3 && !state.midFeedbackShown) {
        state.midFeedbackShown = true;
        $('midFbStep1').hidden = false;
        $('midFbStep2').hidden = true;
        openModal('modalMidFeedback');
        return;
      }
      if (state.currentChapter < 14) renderPaidChapter(state.currentChapter + 1);
    });
    $('btnAskThisPage')?.addEventListener('click', () => {
      if (state.currentChapter === 14) {
        switchScreen('screenIntro');
        return;
      }
      openQaDrawerWithPrompt('');
    });

    // White Mid-Report Satisfaction Modal (131541 Benchmark)
    $('btnMidLike')?.addEventListener('click', () => {
      $('midFbStep1').hidden = true;
      $('midFbStep2').hidden = false;
    });
    const proceedToCh4 = () => {
      closeModal('modalMidFeedback');
      renderPaidChapter(4);
    };
    $('btnMidSkip')?.addEventListener('click', proceedToCh4);
    $('btnMidContinue')?.addEventListener('click', proceedToCh4);
    $('btnMidCloseX')?.addEventListener('click', proceedToCh4);

    // Dictionary Modal
    $('btnDictExpand')?.addEventListener('click', () => {
      const full = $('dictFullView');
      const nowHidden = !full.hidden;
      full.hidden = nowHidden;
      $('btnDictExpand').textContent = nowHidden ? '전체 해설 보기' : '요약만 보기';
    });
    $('btnDictClose')?.addEventListener('click', () => closeModal('modalDict'));

    // Q&A Drawer & Split-Ticket Question Pass Upsell
    $('btnCloseQa')?.addEventListener('click', () => closeModal('modalQa'));
    $('btnQaHeaderBack')?.addEventListener('click', () => showQaSubview('chat'));
    $('btnExpandQa')?.addEventListener('click', () => {
      $('qaSheetBox')?.classList.toggle('is-fullscreen');
    });
    $('qaPassBadge')?.addEventListener('click', () => showQaSubview('pass'));
    $('btnOpenSentencePicker')?.addEventListener('click', () => {
      if (!$('qaSentencePickerView').hidden) {
        showQaSubview('chat');
      } else {
        renderSentencePickerAccordion();
        showQaSubview('picker');
      }
    });
    $('btnBackToQaChat')?.addEventListener('click', () => showQaSubview('chat'));
    $('btnSendQa')?.addEventListener('click', () => submitQaQuestion($('qaInput').value, ''));
    $('qaInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitQaQuestion($('qaInput').value, '');
    });

    document.querySelectorAll('#qaPassPurchaseView .sr-pass-ticket').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedPassCount = Number(card.dataset.pass) || 7;
        document.querySelectorAll('#qaPassPurchaseView .sr-pass-ticket').forEach((c) => {
          const sel = c === card;
          c.classList.toggle('is-selected', sel);
          c.setAttribute('aria-checked', String(sel));
        });
      });
    });

    $('btnConfirmQaPass')?.addEventListener('click', () => {
      state.qaCredits += state.selectedPassCount;
      showQaSubview('chat');
      if (state.pendingBlurredQa) {
        state.qaCredits = Math.max(0, state.qaCredits - 1);
        const { slot, ans, partnerBadgeHtml } = state.pendingBlurredQa;
        slot.innerHTML = `${partnerBadgeHtml}${formatQaParagraphsHtml(ans.paragraphs)}`;
        renderFollowUpChips(ans.followUps);
        state.pendingBlurredQa = null;
      }
      updateQaPassBadge();
      showToast(`질문권 ${state.selectedPassCount}회 충전 완료 · 답변 잠금이 해제되었습니다.`);
    });

    // Result Page Sticky Header: Closed on Scroll-Down, Reveals Immediately on Scroll-Up
    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const onScrollDir = () => {
      const y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
      const header = $('srHeader');
      if (header && !header.hidden && state.screen === 'screenChapter') {
        const delta = y - lastScrollY;
        if (y <= 24) {
          header.classList.remove('is-hidden');
        } else if (delta > 5 && y > 52) {
          header.classList.add('is-hidden');
        } else if (delta < -4) {
          header.classList.remove('is-hidden');
        }
      }
      lastScrollY = y;
    };
    window.addEventListener('scroll', onScrollDir, { passive: true });

    window.SeraMotionCueEngine = {
      getSpec: () => MOTION_CUE_SPEC,
      getState: () => ({
        activeWizardKey: state.activeWizardKey,
        pausedAtCue: state.pausedAtCue,
        wizStep: state.wizStep,
      }),
      applyManifest: applyMotionManifest,
      setWizardVideo,
    };
    loadMotionManifest();

    // URL Query Auto-Boot (?step=full / ?vault=1 for Vault Unlocked Restore, ?demo=1 for Free Teaser, ?demo=paid for Paid Chapter 1, ?chapter=N)
    const params = new URLSearchParams(window.location.search);
    const demoMode = params.get('demo');
    const stepMode = (params.get('step') || '').toLowerCase();
    const vaultMode = params.get('vault') === '1' || params.get('unlocked') === '1';
    const chParam = Number(params.get('chapter'));

    if (stepMode === 'full' || vaultMode) {
      if (!state.form.name) state.form.name = '김서윤';
      if (!state.form.contact) state.form.contact = 'seoyun@example.com';
      state.isPaid = true;
      state.currentChapter = chParam >= 1 && chParam <= 14 ? chParam : 1;
      startCalculationRitual();
    } else if (stepMode === 'result' || stepMode === 'teaser') {
      if (!state.form.name) state.form.name = '김서윤';
      if (!state.form.contact) state.form.contact = 'guest@lunapillars.com';
      startCalculationRitual();
    } else if (demoMode === 'paid' || chParam >= 1) {
      launchFictionalPreview(true, chParam >= 1 && chParam <= 14 ? chParam : 1);
    } else if (demoMode === '1' || demoMode === 'teaser') {
      launchFictionalPreview(false, 1);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
