// MZ법사 정통사주 (Bot 880066) · Interactive 5-Stage Funnel Controller
// Stages: intro, form (8-step monk chat + live Manse-ryeok), loading ([ 경고 ]), result, paywall + unlocked 10-chapter reader

import { calculateSaju } from '/src/saju-engine.mjs';
import { ELEMENT_META, parseKoreanName, buildMzbReport } from '/src/mzb-engine.mjs';
import { convertLunarToSolarKst } from '/src/sera-noir-engine.mjs';

/* ============================================================================
   1. CUTE PLUSH ZODIAC ANIMAL SVG AVATARS & AUTHENTIC KOREAN REVIEWS
   ============================================================================ */
const ZODIAC_AVATARS = {
  tiger: `<svg width="32" height="32" viewBox="0 0 36 36"><circle cx="10" cy="11" r="4.5" fill="#efe6d8"/><circle cx="26" cy="11" r="4.5" fill="#efe6d8"/><circle cx="18" cy="19" r="11" fill="#f7efe2"/><path d="M15,10 L21,10 M16,12.5 L20,12.5 M18,9 L18,14" stroke="#3b2f2a" stroke-width="1.4" stroke-linecap="round"/><circle cx="14" cy="18" r="1.6" fill="#1d1512"/><circle cx="22" cy="18" r="1.6" fill="#1d1512"/><ellipse cx="18" cy="21.5" rx="3.5" ry="2.6" fill="#fff"/><circle cx="18" cy="20.8" r="1.2" fill="#d4746a"/></svg>`,
  ox: `<svg width="32" height="32" viewBox="0 0 36 36"><path d="M10,12 Q8,7 12,8" stroke="#d8b384" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M26,12 Q28,7 24,8" stroke="#d8b384" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="18" cy="19" r="10.5" fill="#f5ede3"/><path d="M11,14 Q15,17 13,21 Q9,19 11,14 Z" fill="#7a5240"/><circle cx="14" cy="18.5" r="1.5" fill="#1d1512"/><circle cx="22" cy="18.5" r="1.5" fill="#1d1512"/><ellipse cx="18" cy="23" rx="5.2" ry="3.4" fill="#f2bfb8"/><circle cx="16.2" cy="23" r="0.9" fill="#8c4a44"/><circle cx="19.8" cy="23" r="0.9" fill="#8c4a44"/></svg>`,
  dog: `<svg width="32" height="32" viewBox="0 0 36 36"><ellipse cx="9" cy="18" rx="3.6" ry="6.5" fill="#d5b895" transform="rotate(14 9 18)"/><ellipse cx="27" cy="18" rx="3.6" ry="6.5" fill="#d5b895" transform="rotate(-14 27 18)"/><circle cx="18" cy="19" r="10.2" fill="#f6eee0"/><circle cx="14.2" cy="18" r="1.6" fill="#1d1512"/><circle cx="21.8" cy="18" r="1.6" fill="#1d1512"/><ellipse cx="18" cy="21.2" rx="2" ry="1.5" fill="#2b201c"/></svg>`,
  rabbit: `<svg width="32" height="32" viewBox="0 0 36 36"><ellipse cx="14" cy="9" rx="2.7" ry="6.5" fill="#f4eef5"/><ellipse cx="22" cy="9" rx="2.7" ry="6.5" fill="#f4eef5"/><ellipse cx="14" cy="9.5" rx="1.2" ry="4" fill="#f2b6c6"/><ellipse cx="22" cy="9.5" rx="1.2" ry="4" fill="#f2b6c6"/><circle cx="18" cy="21" r="9.8" fill="#f8f4fa"/><circle cx="14.5" cy="20" r="1.5" fill="#231820"/><circle cx="21.5" cy="20" r="1.5" fill="#231820"/><circle cx="18" cy="22.8" r="1.2" fill="#e87a96"/></svg>`,
  dragon: `<svg width="32" height="32" viewBox="0 0 36 36"><path d="M12,11 L10,6 L15,9 M24,11 L26,6 L21,9" fill="#e6c47a"/><circle cx="18" cy="19.5" r="10.2" fill="#9ec6d8"/><ellipse cx="18" cy="22.5" rx="5.5" ry="3.8" fill="#d9eef7"/><circle cx="14.2" cy="18" r="1.6" fill="#13222b"/><circle cx="21.8" cy="18" r="1.6" fill="#13222b"/></svg>`,
  rooster: `<svg width="32" height="32" viewBox="0 0 36 36"><path d="M15,9 Q18,4 21,9" fill="#e03e2d"/><circle cx="18" cy="19.5" r="10" fill="#fbf3e4"/><circle cx="14.5" cy="18.2" r="1.5" fill="#1d1512"/><circle cx="21.5" cy="18.2" r="1.5" fill="#1d1512"/><polygon points="18,19.5 15.8,22.5 20.2,22.5" fill="#f2a922"/></svg>`,
};

const REVIEWS_DATA = [
  { name: '박*진 님', ilju: '갑인일주', animal: 'tiger', score: '5.0', date: '2026.12.13', text: '구체적이고 읽기 편한 구성이에요. 들키고 싶지 않았던 내 성격 약점까지 정확히 짚어서 소름 돋았습니다.' },
  { name: '성*은 님', ilju: '계묘일주', animal: 'rabbit', score: '5.0', date: '2026.12.12', text: '안 그래도 요즘 일이 잘 안 풀려서 왜 그럴까 찾고 있었는데 눌삼재였다니,, 완전 소름,, 그냥 옆에서 나 보고 쓴 리포트 같아서 돈이 아깝지가 않았어요' },
  { name: '강*현 님', ilju: '갑진일주', animal: 'dragon', score: '5.0', date: '2026.12.12', text: '6개월동안 깊은 고민을 마음에 담고 살아가면서 답답하고 많이 지쳐 내가 망가져가고있었는데 혼자서 괜찮아지려 노력했던 것들이 알맞는 일들이었어서 다행이다 생각 많이 했고 위로 받았습니다.' },
  { name: '백*원 님', ilju: '정축일주', animal: 'ox', score: '5.0', date: '2026.12.12', text: '너무 만족입미다ㅠㅠ 솔직히 반신반의하면서 결제했는데 연애운 상대 특징이랑 시기까지 이렇게 디테일하게 나올 줄 몰랐어요.' },
  { name: '宋*吉 님', ilju: '임술일주', animal: 'dog', score: '5.0', date: '2026.12.12', text: '매우 만족합니다. 좋은 말만 해주는 게 아니라 조심해야 할 달이랑 문서 문제를 딱 찍어줘서 내년 계획 세우는 데 큰 도움이 됐어요.' },
  { name: '최*열 님', ilju: '갑인일주', animal: 'tiger', score: '5.0', date: '2026.12.12', text: '좋습니다. 철학관 직접 가서 10만 원 주고 본 것보다 분량도 훨씬 많고 말투가 귀에 쏙쏙 박혀요.' },
  { name: '이*서 님', ilju: '병오일주', animal: 'rabbit', score: '5.0', date: '2026.12.11', text: '넘넘넘 잘맞아서 신기하면서도 소름도 돋았네요 힘이나네요 앞으로 당당하고 값지고 귀한 인생 2회차로 꿋꿋하게 나를 믿고 달려가볼게요' },
  { name: '고*정 님', ilju: '신유일주', animal: 'rooster', score: '4.0', date: '2026.12.11', text: '잘맞는거같아요 특히 제가 적어낸 이직 고민에 대해서 9장에서 콕 집어서 답변해준 부분이 제일 인상 깊었습니다.' },
  { name: '김*우 님', ilju: '정묘일주', animal: 'rabbit', score: '5.0', date: '2026.12.11', text: 'MZ법사 말투 반말인데 묘하게 중독성 있고 팩폭이 장난 아닙니다ㅋㅋ 겉으론 웃고 속으로 손절한다는 문장에서 무릎 쳤어요.' },
  { name: '정*아 님', ilju: '무진일주', animal: 'dragon', score: '5.0', date: '2026.12.10', text: '재회 고민 때문에 잠도 못 자고 있었는데 배우자궁 흐름이랑 연락 오기 좋은 달까지 명확하게 알려줘서 마음이 한결 정리됐어요.' },
  { name: '한*민 님', ilju: '경신일주', animal: 'tiger', score: '5.0', date: '2026.12.10', text: '사업 확장 앞두고 재물운이랑 위기 시기 보려고 봤는데 동업 조심하라는 시기가 딱 제가 계약 고민하던 달이라 정신이 번쩍 들었습니다.' },
  { name: '윤*하 님', ilju: '을해일주', animal: 'dog', score: '5.0', date: '2026.12.09', text: '친구가 소름 돋는다고 링크 보내줘서 해봤는데 제 일간 기질부터 연애할 때 반복되는 문제까지 그대로 적혀 있어서 캡처해뒀어요!' },
  { name: '조*현 님', ilju: '기미일주', animal: 'ox', score: '5.0', date: '2026.12.09', text: '10챕터 분량이 진짜 방대해요. 출퇴근길에 정독했는데 읽을수록 고서 기반이라 그런지 깊이가 다릅니다.' },
  { name: '신*영 님', ilju: '계사일주', animal: 'rooster', score: '5.0', date: '2026.12.08', text: '운명의 상대 외모랑 분위기 묘사가 지금 썸 타는 사람이랑 너무 똑같아서 읽다가 소리 질렀어요ㅋㅋ' },
  { name: '오*준 님', ilju: '병인일주', animal: 'tiger', score: '5.0', date: '2026.12.08', text: '성격 급해서 앞뒤 안 재고 불타올랐다가 식는 거 어떻게 알았지... 조언해준 개운법대로 올해 차분하게 준비해보겠습니다.' },
  { name: '장*윤 님', ilju: '임자일주', animal: 'dragon', score: '5.0', date: '2026.12.07', text: '다른 데서 흔하게 나오는 복붙 멘트가 아니라 제 사주 팔자 오행 구성을 하나하나 풀어줘서 신뢰가 갑니다.' },
];

function renderReviewCardHtml(r) {
  const avatar = ZODIAC_AVATARS[r.animal] || ZODIAC_AVATARS.tiger;
  const starSvg = `<svg width="15" height="15" viewBox="0 0 20 20" fill="#FACC15" aria-hidden="true"><path d="M10 1.6L12.45 6.85L18.2 7.55L13.95 11.5L15.08 17.2L10 14.38L4.92 17.2L6.05 11.5L1.8 7.55L7.55 6.85L10 1.6Z"/></svg>`;
  return `
    <article class="rv-card">
      <div class="rv-card-top">
        <div class="rv-user">
          <div class="rv-avatar">${avatar}</div>
          <div>
            <div class="rv-name">${escapeHtml(r.name)}</div>
            <div class="rv-ilju">${escapeHtml(r.ilju)}</div>
          </div>
        </div>
        <div class="rv-meta-right">
          <div class="rv-score">${starSvg}<span>${escapeHtml(r.score)}</span></div>
          <div class="rv-date">${escapeHtml(r.date)}</div>
        </div>
      </div>
      <p class="rv-body">${escapeHtml(r.text)}</p>
    </article>
  `;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasBatchim(word) {
  if (!word) return false;
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return false;
  return code % 28 !== 0;
}

/* ============================================================================
   2. WEBAUDIO SYNTHESIZED TEMPLE BELL & SHAMANIC DRONE ENGINE
   ============================================================================ */
class TempleBellAudio {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.droneGain = null;
    this.intervalId = null;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  strikeBell(gainLevel = 0.14) {
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Authentic Korean Bronze Temple Bell (범종) partials with gentle acoustic beat
    const partials = [
      { freq: 110.0, amp: 1.0, decay: 6.2 },
      { freq: 111.4, amp: 0.65, decay: 5.8 }, // subtle 맥놀이 (beating resonance)
      { freq: 221.5, amp: 0.42, decay: 4.5 },
      { freq: 334.0, amp: 0.22, decay: 3.4 },
      { freq: 528.0, amp: 0.11, decay: 2.2 },
    ];
    for (const p of partials) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(gainLevel * p.amp, now + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
  }

  start() {
    this.ensureCtx();
    if (!this.ctx) return;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, now);
    this.droneGain.gain.linearRampToValueAtTime(0.035, now + 1.2);
    this.droneGain.connect(this.ctx.destination);

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sine';
    this.droneOsc2.type = 'triangle';
    this.droneOsc1.frequency.setValueAtTime(55.0, now);
    this.droneOsc2.frequency.setValueAtTime(82.5, now);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(190, now);

    this.droneOsc1.connect(lowpass);
    this.droneOsc2.connect(lowpass);
    lowpass.connect(this.droneGain);
    this.droneOsc1.start(now);
    this.droneOsc2.start(now);

    this.strikeBell(0.13);
    this.intervalId = window.setInterval(() => {
      if (this.isPlaying) this.strikeBell(0.10);
    }, 8500);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.droneGain) {
      const now = this.ctx.currentTime;
      try {
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
        const o1 = this.droneOsc1;
        const o2 = this.droneOsc2;
        setTimeout(() => {
          try { o1 && o1.stop(); } catch {}
          try { o2 && o2.stop(); } catch {}
        }, 450);
      } catch {}
    }
  }
}

/* ============================================================================
   3. STATE, PERSISTENCE & URL STAGE ROUTING
   ============================================================================ */
const templeAudio = new TempleBellAudio();

const state = {
  stage: 'intro',
  unlocked: false,
  chatStep: 1,
  chatBusy: false,
  tipInterval: null,
  countdownSeconds: 17 * 60,
  countdownTimerId: null,
  carouselPage: 1,
  carouselTotalPages: 61,
  selectedPkg: 'mz_basic',
  couponApplied: false,
  pendingPayMethod: '카카오페이',
  profile: {
    name: '김민지',
    year: 1998,
    month: 5,
    day: 15,
    calendarType: 'solar',
    gender: 'female',
    hour: 10,
    minute: 30,
    birthTimeKnown: true,
    loveStatus: '솔로예요',
    sameSex: false,
    job: '직장 다녀요',
    concern: '',
    phone: '010-0000-0000',
  },
  saju: null,
  report: null,
};

const PKG_CATALOG = {
  mz_basic: { name: 'MZ 총운', orig: 63000, price: 38900 },
  mz_jami: { name: 'MZ 총운 X 자미두수 총운', orig: 126000, price: 60900 },
  mz_life: { name: '인생 책임 패키지', orig: 175900, price: 73900 },
};

function toTimestampMs(val) {
  if (!val) return 0;
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  const num = Number(val);
  if (Number.isFinite(num) && num > 1000000000) return num;
  const parsed = Date.parse(String(val));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getCurrentLocale() {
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

function resolveSolarCoords(year, month, day, calendarType) {
  const y = Number(year) || 1998;
  const m = Number(month) || 5;
  const d = Number(day) || 15;
  if (calendarType === 'lunar' || calendarType === 'lunar_leap') {
    try {
      return convertLunarToSolarKst(y, m, d, calendarType === 'lunar_leap');
    } catch {
      const approx = new Date(Date.UTC(y, m - 1, d + 29));
      return {
        year: approx.getUTCFullYear(),
        month: approx.getUTCMonth() + 1,
        day: approx.getUTCDate(),
      };
    }
  }
  return { year: y, month: m, day: d };
}

function parseSavedBirthParts(obj) {
  if (!obj) return null;
  let year = Number(obj.year);
  let month = Number(obj.month);
  let day = Number(obj.day);
  if ((!year || !month || !day) && obj.birthDate) {
    const parts = String(obj.birthDate).split(/[-./]/);
    year = Number(parts[0]);
    month = Number(parts[1]);
    day = Number(parts[2]);
  }
  if (!year || !month || !day) return null;
  const rawHour = obj.hour;
  const birthTimeKnown =
    obj.birthTimeKnown !== undefined
      ? Boolean(obj.birthTimeKnown) && rawHour !== 'unknown'
      : rawHour !== 'unknown' && rawHour !== null && rawHour !== undefined && rawHour !== '';
  const hour = birthTimeKnown && Number.isFinite(Number(rawHour)) ? Number(rawHour) : 10;
  const minute = birthTimeKnown && Number.isFinite(Number(obj.minute)) ? Number(obj.minute) : 0;
  return { year, month, day, birthTimeKnown, hour, minute };
}

function loadSavedSession() {
  try {
    if (localStorage.getItem('yy_coupon_2000') === '1') {
      state.couponApplied = true;
    }
    if (localStorage.getItem('gp_unlocked_880066') === '1') {
      state.unlocked = true;
    }

    const rawMzb = localStorage.getItem('mzb_last_session');
    const rawYy = localStorage.getItem('yy_user_profile');
    const objMzb = rawMzb ? JSON.parse(rawMzb) : null;
    const objYy = rawYy ? JSON.parse(rawYy) : null;

    let saved = null;
    if (objMzb && objYy) {
      const tsMzb = toTimestampMs(objMzb.updatedAt);
      const tsYy = toTimestampMs(objYy.updatedAt);
      saved = tsYy >= tsMzb ? { ...objMzb, ...objYy } : objMzb;
    } else {
      saved = objYy || objMzb || null;
    }

    if (saved) {
      const birthParts = parseSavedBirthParts(saved);
      state.profile = {
        ...state.profile,
        name: saved.name || state.profile.name,
        year: birthParts ? birthParts.year : state.profile.year,
        month: birthParts ? birthParts.month : state.profile.month,
        day: birthParts ? birthParts.day : state.profile.day,
        calendarType: saved.calendarType || 'solar',
        gender: saved.gender === 'male' ? 'male' : 'female',
        hour: birthParts ? birthParts.hour : 10,
        minute: birthParts ? birthParts.minute : 30,
        birthTimeKnown: birthParts ? birthParts.birthTimeKnown : true,
        loveStatus: saved.loveStatus || state.profile.loveStatus || '솔로예요',
        sameSex: Boolean(saved.sameSex),
        job: saved.job || state.profile.job || '직장 다녀요',
        concern: saved.concern || '',
        phone: saved.phone || '010-0000-0000',
      };
    }

    // URL Query Overrides for instant deep-linking (?name=...&birth=1994-11-08&hour=21&gender=male&calendar=lunar)
    const params = new URLSearchParams(window.location.search);
    let hasQueryOverride = false;
    const qName = params.get('name');
    const qBirth = params.get('birth') || params.get('birthDate');
    const qHour = params.get('hour');
    const qGender = params.get('gender');
    const qCal = params.get('calendar') || params.get('calendarType');

    if (qName && qName.trim()) {
      state.profile.name = qName.trim();
      hasQueryOverride = true;
    }
    if (qBirth) {
      const m = String(qBirth).trim().match(/^(\d{4})[-./]?(\d{1,2})[-./]?(\d{1,2})$/);
      if (m) {
        state.profile.year = Number(m[1]);
        state.profile.month = Number(m[2]);
        state.profile.day = Number(m[3]);
        hasQueryOverride = true;
      }
    }
    if (qHour !== null) {
      if (qHour === 'unknown' || qHour === '') {
        state.profile.birthTimeKnown = false;
        state.profile.hour = null;
        state.profile.minute = null;
      } else if (Number.isFinite(Number(qHour))) {
        state.profile.birthTimeKnown = true;
        state.profile.hour = Math.max(0, Math.min(23, Number(qHour)));
        state.profile.minute = Number(params.get('minute') || 0);
      }
      hasQueryOverride = true;
    }
    if (qGender === 'male' || qGender === 'female') {
      state.profile.gender = qGender;
      hasQueryOverride = true;
    }
    if (qCal === 'lunar' || qCal === 'solar') {
      state.profile.calendarType = qCal;
      hasQueryOverride = true;
    }
    if (hasQueryOverride) {
      state.saju = null;
      state.report = null;
    }
  } catch {}
}

function persistUserProfile() {
  try {
    const solar = resolveSolarCoords(
      state.profile.year,
      state.profile.month,
      state.profile.day,
      state.profile.calendarType
    );
    const calcHour = state.profile.birthTimeKnown ? (state.profile.hour ?? 12) : 12;
    const calcMinute = state.profile.birthTimeKnown ? (state.profile.minute ?? 0) : 0;

    // ALWAYS recompute calculateSaju fresh from state.profile (NEVER reuse stale state.saju!)
    const saju = calculateSaju({
      year: solar.year,
      month: solar.month,
      day: solar.day,
      hour: calcHour,
      minute: calcMinute,
      birthTimeKnown: state.profile.birthTimeKnown,
      cityKey: 'SEOUL',
    });
    state.saju = saju;
    const locale = getCurrentLocale();
    const report = buildMzbReport({ ...state.profile, locale }, saju);
    state.report = report;

    const dmStem = saju.pillars.day.stem;
    const elMeta = ELEMENT_META[dmStem.element];
    const nameInfo = parseKoreanName(state.profile.name);
    const pad2 = (n) => String(n).padStart(2, '0');
    const nowTs = Date.now();
    const isoBirth = `${state.profile.year}-${pad2(state.profile.month)}-${pad2(state.profile.day)}`;
    const dotBirth = `${state.profile.year}.${pad2(state.profile.month)}.${pad2(state.profile.day)}`;

    const payload = {
      ...state.profile,
      givenName: nameInfo.given,
      birthDate: isoBirth,
      birthDateDot: dotBirth,
      resolvedSolarDate: `${solar.year}.${pad2(solar.month)}.${pad2(solar.day)}`,
      dayMasterHanja: `${dmStem.hanja}${elMeta.hanja}`,
      dayMasterStemHanja: dmStem.hanja,
      dayMasterElementHanja: elMeta.hanja,
      dayMasterKo: `${dmStem.ko}${elMeta.ko}`,
      dayMasterLabel: `${dmStem.ko}${elMeta.ko} 일간`,
      iljuKo: `${saju.pillars.day.ko}일주`,
      iljuHanja: saju.pillars.day.hanja,
      pillars: {
        year: saju.pillars.year.ko,
        month: saju.pillars.month.ko,
        day: saju.pillars.day.ko,
        hour: saju.pillars.hour ? saju.pillars.hour.ko : null,
      },
      botId: '880066',
      botName: 'MZ 법사 정통사주',
      continueUrl: '/bot/880066/result',
      lastBotUrl: '/bot/880066/result',
      updatedAt: nowTs,
    };

    localStorage.setItem('yy_user_profile', JSON.stringify(payload));
    localStorage.setItem('mzb_last_session', JSON.stringify(payload));

    // Propagate birthdate update to Sera draft & clear stale Sera profile cache
    const seraDraftPayload = {
      name: state.profile.name,
      gender: state.profile.gender,
      calendarType: state.profile.calendarType || 'solar',
      year: state.profile.year,
      month: state.profile.month,
      day: state.profile.day,
      birthRaw: dotBirth,
      birthTimeKnown: state.profile.birthTimeKnown,
      hour: state.profile.birthTimeKnown ? calcHour : 19,
      minute: state.profile.birthTimeKnown ? calcMinute : 30,
      timeRaw: state.profile.birthTimeKnown ? `${pad2(calcHour)} : ${pad2(calcMinute)}` : '',
      updatedAt: nowTs,
    };
    try {
      const prevSera = JSON.parse(sessionStorage.getItem('sera_form_draft_v2') || localStorage.getItem('sera_form_draft_v2') || '{}');
      const mergedSera = JSON.stringify({ ...prevSera, ...seraDraftPayload });
      sessionStorage.setItem('sera_form_draft_v2', mergedSera);
      localStorage.setItem('sera_form_draft_v2', mergedSera);
      localStorage.removeItem('sera_noir_profile_v2');
    } catch {}
  } catch {}
}

function detectStageFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const stepParam = (params.get('step') || '').toLowerCase();
  if (stepParam === 'full') {
    state.unlocked = true;
    return 'result';
  }
  if (['intro', 'form', 'loading', 'result'].includes(stepParam)) {
    return stepParam;
  }
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('/form')) return 'form';
  if (path.endsWith('/loading')) return 'loading';
  if (path.endsWith('/result')) return 'result';
  return 'intro';
}

function buildUrlForStage(stage, isFull = false) {
  const isBotRoute = window.location.pathname.startsWith('/bot/880066');
  if (isBotRoute) {
    const base = `/bot/880066/${stage}`;
    return isFull ? `${base}?step=full` : base;
  }
  return `/mzb?step=${isFull ? 'full' : stage}`;
}

function navigateToStage(stage, { push = true, unlock = false } = {}) {
  if (unlock) state.unlocked = true;
  state.stage = stage;

  document.querySelectorAll('.mzb-stage').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.stage === stage);
  });

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (push) {
    try {
      const nextUrl = buildUrlForStage(stage, state.unlocked && stage === 'result');
      window.history.pushState({ stage, unlocked: state.unlocked }, '', nextUrl);
    } catch {}
  }

  if (stage === 'form') {
    initChatForm();
  } else if (stage === 'loading') {
    if (templeAudio.isPlaying) templeAudio.strikeBell(0.15);
  } else if (stage === 'result') {
    renderResultStage();
  }
}

/* ============================================================================
   4. STAGE 2: 8-STEP INTERACTIVE MONK CHAT
   ============================================================================ */
let chatSessionToken = 0;

function clearChatLog() {
  const log = document.getElementById('chatLog');
  if (log) log.innerHTML = '';
}

function scrollChatToBottom() {
  const log = document.getElementById('chatLog');
  if (log) {
    requestAnimationFrame(() => {
      log.scrollTop = log.scrollHeight;
    });
  }
}

function appendUserBubble(text) {
  const log = document.getElementById('chatLog');
  const row = document.createElement('div');
  row.className = 'b-row me';
  row.innerHTML = `<div class="b me">${escapeHtml(text)}</div>`;
  log.appendChild(row);
  scrollChatToBottom();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function monkSayLines(lines, token) {
  state.chatBusy = true;
  const log = document.getElementById('chatLog');

  for (let i = 0; i < lines.length; i++) {
    if (token !== chatSessionToken) return;
    const dotsRow = document.createElement('div');
    dotsRow.className = 'b-row bot';
    dotsRow.innerHTML = `<div class="b bot dots"><span></span><span></span><span></span></div>`;
    log.appendChild(dotsRow);
    scrollChatToBottom();

    await sleep(i === 0 ? 360 : 440);
    if (token !== chatSessionToken) {
      dotsRow.remove();
      return;
    }

    dotsRow.innerHTML = `<div class="b bot">${escapeHtml(lines[i])}</div>`;
    scrollChatToBottom();
    await sleep(110);
  }
  state.chatBusy = false;
}

async function initChatForm() {
  if (state.tipInterval) {
    clearInterval(state.tipInterval);
    state.tipInterval = null;
  }
  chatSessionToken += 1;
  const token = chatSessionToken;
  state.chatStep = 1;
  clearChatLog();
  document.getElementById('chatAskDock').innerHTML = '';

  await monkSayLines(['점 보러 왔지?', '제대로 찾아왔군', '그래, 이름이 뭐야?'], token);
  if (token === chatSessionToken) renderAskStep(1);
}

function renderAskStep(step) {
  state.chatStep = step;
  if (state.tipInterval) {
    clearInterval(state.tipInterval);
    state.tipInterval = null;
  }
  const dock = document.getElementById('chatAskDock');

  // STEP 1: Name
  if (step === 1) {
    dock.innerHTML = `
      <div class="ask-label">제 이름은...</div>
      <form id="askNameForm" class="ask-underline-row" autocomplete="off">
        <input type="text" id="inputName" class="ask-input" placeholder="김지우" maxlength="12" autofocus />
        <button type="submit" class="ask-pill-btn">알려주기</button>
      </form>
      <div class="ask-error" id="askError"></div>
    `;
    const input = document.getElementById('inputName');
    setTimeout(() => input && input.focus(), 50);
    document.getElementById('askNameForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.chatBusy) return;
      const val = input.value.trim();
      if (val.length < 2) {
        document.getElementById('askError').textContent = '이름을 두 글자 이상 입력해줘.';
        return;
      }
      state.profile.name = val;
      dock.innerHTML = '';
      const particle = hasBatchim(val) ? '이에요' : '예요';
      appendUserBubble(`${val}${particle}`);

      const parsed = parseKoreanName(val);
      const token = ++chatSessionToken;
      await monkSayLines([`${parsed.spaced}라, 어디 네 팔자도 한번 볼까`, '생일은 언제지?'], token);
      if (token === chatSessionToken) renderAskStep(2);
    });
    return;
  }

  // STEP 2: Birthdate (auto-inserts dots YYYY.MM.DD + 양력/음력 toggle)
  if (step === 2) {
    state.profile.calendarType = state.profile.calendarType || 'solar';
    dock.innerHTML = `
      <div class="ask-label">제 생일은...</div>
      <form id="askBirthForm" class="ask-underline-row" autocomplete="off">
        <input type="tel" inputmode="numeric" id="inputBirth" class="ask-input" placeholder="1998.06.11" maxlength="10" autofocus />
        <div class="cal-toggle-group">
          <button type="button" class="cal-pill ${state.profile.calendarType === 'solar' ? 'is-active' : ''}" data-cal="solar">양력</button>
          <button type="button" class="cal-pill ${state.profile.calendarType === 'lunar' ? 'is-active' : ''}" data-cal="lunar">음력</button>
        </div>
      </form>
      <div class="ask-error" id="askError"></div>
    `;
    const input = document.getElementById('inputBirth');
    setTimeout(() => input && input.focus(), 50);

    dock.querySelectorAll('.cal-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.profile.calendarType = btn.dataset.cal;
        dock.querySelectorAll('.cal-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
        input.focus();
      });
    });

    let submitted = false;
    const submitBirth = async (digits) => {
      if (submitted || state.chatBusy) return;
      const y = Number(digits.slice(0, 4));
      const m = Number(digits.slice(4, 6));
      const d = Number(digits.slice(6, 8));
      const errEl = document.getElementById('askError');
      if (y < 1925 || y > 2025 || m < 1 || m > 12 || d < 1 || d > 31) {
        if (errEl) errEl.textContent = '올바른 생년월일 8자리를 입력해줘 (예: 1998.06.11)';
        return;
      }
      submitted = true;
      state.profile.year = y;
      state.profile.month = m;
      state.profile.day = d;
      dock.innerHTML = '';

      const calPrefix = state.profile.calendarType === 'lunar' ? '음력 ' : '';
      appendUserBubble(`${calPrefix}${y}년 ${m}월 ${d}일이에요`);

      // Meditative dim & DYNAMIC REAL SAJU CALCULATION!
      const stageForm = document.getElementById('stageForm');
      stageForm.classList.add('is-meditating');
      if (templeAudio.isPlaying) templeAudio.strikeBell(0.09);

      // Exact KST Korean Lunar-to-Solar conversion via convertLunarToSolarKst
      const solarStep2 = resolveSolarCoords(y, m, d, state.profile.calendarType);
      state.saju = calculateSaju({
        year: solarStep2.year,
        month: solarStep2.month,
        day: solarStep2.day,
        hour: 12,
        minute: 0,
        birthTimeKnown: false,
        cityKey: 'SEOUL',
      });

      const yKo = state.saju.pillars.year.ko;
      const mKo = state.saju.pillars.month.ko;
      const dKo = state.saju.pillars.day.ko;

      const token = ++chatSessionToken;
      await monkSayLines(
        [
          `허어, ${yKo}년 ${mKo}월 ${dKo}일이라...`,
          '제법 흥미로운 사주인데',
          '성별은 어떻게 되지?',
        ],
        token
      );
      stageForm.classList.remove('is-meditating');
      if (token === chatSessionToken) renderAskStep(3);
    };

    input.addEventListener('input', () => {
      const digits = input.value.replace(/\D/g, '').slice(0, 8);
      let formatted = digits;
      if (digits.length > 4 && digits.length <= 6) {
        formatted = `${digits.slice(0, 4)}.${digits.slice(4)}`;
      } else if (digits.length > 6) {
        formatted = `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
      }
      input.value = formatted;
      if (digits.length === 8) {
        setTimeout(() => submitBirth(digits), 240);
      }
    });

    document.getElementById('askBirthForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const digits = input.value.replace(/\D/g, '');
      if (digits.length === 8) submitBirth(digits);
      else document.getElementById('askError').textContent = '생년월일 8자리를 입력해줘 (예: 19980611)';
    });
    return;
  }

  // STEP 3: Gender
  if (step === 3) {
    dock.innerHTML = `
      <div class="quick-choices-stack">
        <button type="button" class="choice-pill" data-gender="female" data-label="여자예요">여자예요</button>
        <button type="button" class="choice-pill" data-gender="male" data-label="남자예요">남자예요</button>
      </div>
    `;
    dock.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (state.chatBusy) return;
        state.profile.gender = btn.dataset.gender;
        dock.innerHTML = '';
        appendUserBubble(btn.dataset.label);
        const token = ++chatSessionToken;
        await monkSayLines(['그래', '몇 시에 태어났는지는 알아?'], token);
        if (token === chatSessionToken) renderAskStep(4);
      });
    });
    return;
  }

  // STEP 4: Birth Time
  if (step === 4) {
    dock.innerHTML = `
      <div class="ask-label">태어난 시간은...</div>
      <form id="askTimeForm" class="ask-underline-row" autocomplete="off">
        <div class="time-inputs-wrap">
          <input type="tel" inputmode="numeric" id="inputHour" class="time-box-input" placeholder="15" maxlength="2" autofocus />
          <span class="time-colon">:</span>
          <input type="tel" inputmode="numeric" id="inputMin" class="time-box-input" placeholder="30" maxlength="2" />
        </div>
        <button type="button" class="ask-pill-btn" id="btnTimeUnknown">시간은 몰라요</button>
        <button type="submit" class="ask-pill-btn">알려주기</button>
      </form>
      <div class="ask-error" id="askError"></div>
    `;
    const hInput = document.getElementById('inputHour');
    const mInput = document.getElementById('inputMin');
    setTimeout(() => hInput && hInput.focus(), 50);

    hInput.addEventListener('input', () => {
      hInput.value = hInput.value.replace(/\D/g, '').slice(0, 2);
      if (hInput.value.length === 2 && Number(hInput.value) <= 23) mInput.focus();
    });
    mInput.addEventListener('input', () => {
      mInput.value = mInput.value.replace(/\D/g, '').slice(0, 2);
    });

    const finalizeTime = async (known, h, m) => {
      state.profile.birthTimeKnown = known;
      state.profile.hour = known ? h : null;
      state.profile.minute = known ? m : null;

      // Recalculate 4-pillar Saju with exact KST lunar conversion & hour pillar
      const solarStep4 = resolveSolarCoords(
        state.profile.year,
        state.profile.month,
        state.profile.day,
        state.profile.calendarType
      );
      state.saju = calculateSaju({
        year: solarStep4.year,
        month: solarStep4.month,
        day: solarStep4.day,
        hour: known ? h : 12,
        minute: known ? m : 0,
        birthTimeKnown: known,
        cityKey: 'SEOUL',
      });

      dock.innerHTML = '';
      if (!known) {
        appendUserBubble('시간은 몰라요');
      } else {
        const ampm = h < 12 ? '오전' : '오후';
        const dispH = h % 12 === 0 ? 12 : h % 12;
        const minPart = m > 0 ? ` ${m}분` : '';
        appendUserBubble(`${ampm} ${dispH}시${minPart}이에요`);
      }

      const stageForm = document.getElementById('stageForm');
      stageForm.classList.add('is-meditating');
      const token = ++chatSessionToken;
      const line1 = known
        ? '좋아, 더 정확하게 풀이해줄 수 있겠어'
        : '시간은 몰라도 일주와 월주만으로 핵심은 다 보여';
      await monkSayLines([line1, '그래서 말이야, 연애는 지금 어때?'], token);
      stageForm.classList.remove('is-meditating');
      if (token === chatSessionToken) renderAskStep(5);
    };

    document.getElementById('btnTimeUnknown').addEventListener('click', () => {
      if (!state.chatBusy) finalizeTime(false, null, null);
    });

    document.getElementById('askTimeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.chatBusy) return;
      const rawH = hInput.value.trim();
      const rawM = mInput.value.trim() || '0';
      if (rawH === '') {
        document.getElementById('askError').textContent = '태어난 시(0~23)를 입력하거나 [시간은 몰라요]를 눌러줘.';
        return;
      }
      const h = Number(rawH);
      const m = Number(rawM);
      if (h < 0 || h > 23 || m < 0 || m > 59) {
        document.getElementById('askError').textContent = '시간은 0~23시, 분은 0~59분 사이로 입력해줘.';
        return;
      }
      finalizeTime(true, h, m);
    });
    return;
  }

  // STEP 5: Love Status + Same-Sex Switch
  if (step === 5) {
    const pills = ['솔로예요', '짝사랑·썸', '애인 있어요', '재회 원해요', '결혼했어요'];
    dock.innerHTML = `
      <div class="quick-choices-stack">
        ${pills.map((p) => `<button type="button" class="choice-pill" data-love="${p}">${p}</button>`).join('')}
      </div>
      <div class="same-sex-bar">
        <span class="same-sex-label">동성을 좋아해요</span>
        <button type="button" class="ios-switch ${state.profile.sameSex ? 'is-on' : ''}" id="btnSameSexSwitch" role="switch" aria-checked="${state.profile.sameSex}">
          <span class="ios-switch-knob"></span>
        </button>
      </div>
    `;
    const sw = document.getElementById('btnSameSexSwitch');
    sw.addEventListener('click', () => {
      state.profile.sameSex = !state.profile.sameSex;
      sw.classList.toggle('is-on', state.profile.sameSex);
      sw.setAttribute('aria-checked', String(state.profile.sameSex));
    });

    dock.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (state.chatBusy) return;
        state.profile.loveStatus = btn.dataset.love;
        dock.innerHTML = '';
        appendUserBubble(btn.dataset.love);
        const token = ++chatSessionToken;
        await monkSayLines(['그렇군', '일은 하고 있나?'], token);
        if (token === chatSessionToken) renderAskStep(6);
      });
    });
    return;
  }

  // STEP 6: Occupation
  if (step === 6) {
    const jobs = ['학생이에요', '구직 중이에요', '직장 다녀요', '사업해요', '프리랜서예요', '잠깐 쉬고 있어요'];
    dock.innerHTML = `
      <div class="quick-choices-stack">
        ${jobs.map((j) => `<button type="button" class="choice-pill" data-job="${j}">${j}</button>`).join('')}
      </div>
    `;
    dock.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (state.chatBusy) return;
        state.profile.job = btn.dataset.job;
        dock.innerHTML = '';
        appendUserBubble(btn.dataset.job);
        const token = ++chatSessionToken;
        await monkSayLines(['자 마지막', '마음에 있는 고민이 뭐지?'], token);
        if (token === chatSessionToken) renderAskStep(7);
      });
    });
    return;
  }

  // STEP 7: Concern (maxlength=200, live counter, rolling 3s tip, 스킵하기 or 알려주기)
  if (step === 7) {
    const tips = [
      '자평진전, 궁통보감 등 고서에 기반해 풀이해요!',
      '고민을 적은 사람들은 6배 더 만족했어요!',
      '현재 상황과 고민을 솔직하게 적어보세요!',
    ];
    let tipIdx = 0;

    dock.innerHTML = `
      <div class="ask-label">제 고민은...</div>
      <textarea id="inputConcern" class="concern-area" maxlength="200" placeholder="(예시) 지금 다니는 회사 계속 다녀도 될지, 다음 연애는 언제일지 궁금해요"></textarea>
      <div class="concern-counter-row"><span id="concernCounter">0/200</span></div>
      <div class="concern-bottom-row">
        <span class="rolling-tip" id="rollingTipText">${tips[0]}</span>
        <button type="button" class="ask-pill-btn" id="btnSubmitConcern">스킵하기</button>
      </div>
    `;
    const area = document.getElementById('inputConcern');
    const counter = document.getElementById('concernCounter');
    const btn = document.getElementById('btnSubmitConcern');
    const tipEl = document.getElementById('rollingTipText');
    setTimeout(() => area && area.focus(), 50);

    state.tipInterval = window.setInterval(() => {
      tipIdx = (tipIdx + 1) % tips.length;
      if (tipEl) tipEl.textContent = tips[tipIdx];
    }, 3000);

    area.addEventListener('input', () => {
      const len = area.value.length;
      counter.textContent = `${len}/200`;
      const hasText = area.value.trim().length > 0;
      btn.textContent = hasText ? '알려주기' : '스킵하기';
      btn.classList.toggle('is-primary', hasText);
    });

    btn.addEventListener('click', async () => {
      if (state.chatBusy) return;
      if (state.tipInterval) {
        clearInterval(state.tipInterval);
        state.tipInterval = null;
      }
      const val = area.value.trim();
      state.profile.concern = val;
      dock.innerHTML = '';
      appendUserBubble(val || '특별한 고민 없이 전체 운세가 궁금해요');

      const token = ++chatSessionToken;
      await monkSayLines(['확인했어, 자세하게 풀이해줄게', '사주 결과는 어디로 받고 싶어?'], token);
      if (token === chatSessionToken) renderAskStep(8);
    });
    return;
  }

  // STEP 8: Phone Number (010-0000-0000 auto-hyphen)
  if (step === 8) {
    dock.innerHTML = `
      <div class="ask-label">제 번호는...</div>
      <form id="askPhoneForm" class="ask-underline-row" autocomplete="off">
        <input type="tel" inputmode="numeric" id="inputPhone" class="ask-input" placeholder="010-0000-0000" maxlength="13" autofocus />
        <button type="submit" class="ask-pill-btn">알려주기</button>
      </form>
      <div class="ask-error" id="askError"></div>
    `;
    const input = document.getElementById('inputPhone');
    setTimeout(() => input && input.focus(), 50);

    input.addEventListener('input', () => {
      input.value = formatPhoneHyphen(input.value);
    });

    document.getElementById('askPhoneForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.chatBusy) return;
      const digits = input.value.replace(/\D/g, '');
      if (digits.length < 10) {
        document.getElementById('askError').textContent = '결과 알림을 받을 휴대폰 번호를 정확히 입력해줘.';
        return;
      }
      state.profile.phone = formatPhoneHyphen(digits);
      dock.innerHTML = '';
      appendUserBubble(state.profile.phone);

      persistUserProfile();
      await sleep(360);
      navigateToStage('loading');
    });
  }
}

function formatPhoneHyphen(raw) {
  const d = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

/* ============================================================================
   5. STAGE 4: PERSONALIZED RESULT & UNLOCKED 10-CHAPTER REPORT RENDERER
   ============================================================================ */
function startDiscountCountdown() {
  if (state.countdownTimerId) clearInterval(state.countdownTimerId);
  const el = document.getElementById('countdownTimer');
  const tick = () => {
    if (state.countdownSeconds > 0) state.countdownSeconds -= 1;
    const m = String(Math.floor(state.countdownSeconds / 60)).padStart(2, '0');
    const s = String(state.countdownSeconds % 60).padStart(2, '0');
    if (el) el.textContent = `00:${m}:${s}`;
  };
  if (el) el.textContent = '00:17:00';
  state.countdownTimerId = window.setInterval(tick, 1000);
}

function renderResultStage() {
  persistUserProfile();
  const rep = state.report;
  const shell = document.getElementById('mzbShell');
  shell.classList.toggle('is-unlocked', state.unlocked);

  // 1. Sticky Top Bar
  const stickyBar = document.getElementById('discountStickyBar');
  const userLbl = document.getElementById('discountUserLabel');
  const timerEl = document.getElementById('countdownTimer');
  if (state.unlocked) {
    stickyBar.classList.add('is-unlocked-banner');
    userLbl.textContent = `${rep.profile.name} 님 전용 정통사주 10챕터 전권 열람 중`;
    timerEl.textContent = `${rep.pillarsSummary.dayPillarLabel}`;
  } else {
    stickyBar.classList.remove('is-unlocked-banner');
    userLbl.textContent = `${rep.profile.name} 님만을 위한 선착순 할인`;
    startDiscountCountdown();
  }

  // 2. Hero Greeting & 10-DayMaster Dynamic Verdict
  document.getElementById('resHeroGreeting').textContent = `용감하네, ${rep.profile.name}`;
  document.getElementById('resBoardIntroTitle').innerHTML = `${escapeHtml(rep.profile.name)} 너,<br /><span class="red">${escapeHtml(rep.heroVerdict)}</span>`;

  // 3. Timeline Card
  document.getElementById('resTimelineList').innerHTML = rep.timeline
    .map(
      (t) => `
      <div class="tl-item">
        <span class="tl-dot" style="background:${t.dotColor};color:${t.dotColor}"></span>
        <div class="tl-ym" style="color:${t.dotColor}">
          <span>${escapeHtml(t.ym)}</span>
          <span class="blur-tok" data-lock-trigger="1">${escapeHtml(t.blurDay)}</span>
        </div>
        <div class="tl-title">${escapeHtml(t.title)}</div>
      </div>
    `
    )
    .join('');

  // 5. 命式 4-Column Natal Board (.bs-board)
  document.getElementById('resNatalBoard').innerHTML = rep.boardColumns
    .map((col) => {
      const sMeta = col.stem.meta;
      const bMeta = col.branch.meta;
      return `
        <div>
          <div class="bs-col-head">${col.labelHanja}</div>
          <div class="bs-tengod-top ${col.isDay ? 'is-daymaster' : ''}">${escapeHtml(col.topTenGod)}</div>
          <div class="bs-tile" style="background:${sMeta.bg};border-color:${sMeta.border}">
            <span class="bs-tile-hanja" style="color:${sMeta.color}">${escapeHtml(col.stem.hanja)}</span>
            <span class="bs-tile-ko">${escapeHtml(col.stem.ko)}${col.unknown ? '' : `(${sMeta.ko})`}</span>
          </div>
          <div class="bs-tile" style="background:${bMeta.bg};border-color:${bMeta.border}">
            <span class="bs-tile-hanja" style="color:${bMeta.color}">${escapeHtml(col.branch.hanja)}</span>
            <span class="bs-tile-ko">${escapeHtml(col.branch.ko)}${col.unknown ? '' : `(${bMeta.ko})`}</span>
          </div>
          <div class="bs-tengod-bot">${escapeHtml(col.bottomTenGod)}</div>
          <div class="bs-unseong">${escapeHtml(col.unseong)}</div>
        </div>
      `;
    })
    .join('');

  // Five-Element Distribution Bar
  document.getElementById('resElementWrap').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--mute);margin-bottom:8px">
      <span>오행 분포 (목·화·토·금·수)</span>
      <span>강한 기운: <strong style="color:${rep.strongestEl.color}">${rep.strongestEl.ko}(${rep.strongestEl.hanja})</strong> · 보완 기운: <strong style="color:${rep.weakestEl.color}">${rep.weakestEl.ko}(${rep.weakestEl.hanja})</strong></span>
    </div>
    <div class="el-stacked-track">
      ${rep.elementBreakdown
        .map((e) => `<div style="width:${Math.max(e.pct, 4)}%;background:${e.color}" title="${e.ko} ${e.pct}%"></div>`)
        .join('')}
    </div>
    <div class="el-legend-grid">
      ${rep.elementBreakdown
        .map(
          (e) => `
          <div class="el-chip">
            <span style="color:${e.color};font-weight:800">${e.ko}(${e.hanja})</span>
            <strong>${e.pct}%</strong>
          </div>`
        )
        .join('')}
    </div>
  `;

  // 6. 弱點 Day Master Secret Card
  const dmStem = rep.saju.pillars.day.stem;
  const dmColor = ELEMENT_META[dmStem.element].color;
  const dm = rep.dmSecret;
  document.getElementById('resWeaknessCard').innerHTML = `
    <div class="talisman-tag">弱 點</div>
    <h3 class="rs-serif-lg" style="text-align:center">
      ${escapeHtml(dm.hookTop)}<br />
      <span class="red">${escapeHtml(dm.hookRed)}</span>
    </h3>
    <div class="dm-big-hanja" style="color:${dmColor}">${dm.hanja}</div>
    <span class="dm-pill">일간</span>
    <div class="monk-prose">
      <p>${escapeHtml(rep.profile.name)}, 네가 가장 잘하는 특기를 맞혀볼까?</p>
      <p>넌 ${escapeHtml(dm.talent)}을 타고났어. 주변 사람들은 네가 그냥 운이 좋거나 무던한 줄 알지만, 사실 네 머릿속은 누구보다 빠르게 돌아가고 있지.</p>
      <p class="accent-red">어떻게 이게 가능할까?</p>
      <p>답은 네 사주에 있어. ${escapeHtml(dm.metaphor)}</p>
      <p>다만, 네 사주에서 가장 치명적인 약점인 <span class="blur-tok" data-lock-trigger="1">${escapeHtml(dm.weaknessKeyword)}</span>을 다스리지 못하면 결정적인 순간에 <span class="blur-tok" data-lock-trigger="1">${escapeHtml(dm.lossKeyword || '진짜 귀인과 큰돈')}</span>까지 놓칠 수도 있으니 조심해.</p>
    </div>
  `;

  // 7. Destiny Partner Card ({이름}의 운명의 상대)
  const pt = rep.partner;
  const isGlobalRep = ['en', 'id', 'ms', 'ja'].includes(rep.locale);
  const surnameRowLabel = isGlobalRep ? '이니셜' : '성씨';
  const surnameRowSuffix = isGlobalRep ? '' : '씨';
  document.getElementById('resPartnerCard').innerHTML = `
    <div class="partner-card-bar"></div>
    <h4 class="partner-card-title">${escapeHtml(rep.profile.name)}의 운명의 상대</h4>
    <div class="partner-photo-frame" data-lock-trigger="1">
      <img src="${pt.image}" alt="운명의 상대 실루엣" />
    </div>
    <div class="partner-spec-table">
      <div class="partner-spec-row">
        <span class="partner-spec-k">만남 시기</span>
        <span class="partner-spec-v">2027년 ${pt.loveMonth}월 <span class="blur-tok" data-lock-trigger="1">${pt.loveDay}</span>일</span>
      </div>
      <div class="partner-spec-row">
        <span class="partner-spec-k">만남 장소</span>
        <span class="partner-spec-v">${escapeHtml(pt.placePrefix)} <span class="blur-tok" data-lock-trigger="1">${escapeHtml(pt.placeSecret)}</span></span>
      </div>
      <div class="partner-spec-row">
        <span class="partner-spec-k">외모</span>
        <span class="partner-spec-v">${escapeHtml(pt.look)}</span>
      </div>
      <div class="partner-spec-row">
        <span class="partner-spec-k">${surnameRowLabel}</span>
        <span class="partner-spec-v"><span class="blur-tok" data-lock-trigger="1">${escapeHtml(pt.surnameSecret)}</span>${surnameRowSuffix}</span>
      </div>
      <div class="partner-spec-row">
        <span class="partner-spec-k">성격</span>
        <span class="partner-spec-v">MBTI <span class="blur-tok" data-lock-trigger="1">${escapeHtml(pt.mbtiSecret)}</span></span>
      </div>
      <div class="partner-spec-row">
        <span class="partner-spec-k">특징</span>
        <span class="partner-spec-v">${escapeHtml(pt.feature)}</span>
      </div>
    </div>
    <p style="margin:16px 0 0;font-size:14px;color:var(--mute);text-align:center">
      ${escapeHtml(pt.firstImpressionQuote)}
    </p>
  `;

  // 8. 재물운 Scale Card (5 Dynamic Wealth Archetypes)
  const wealthTargetLabel = isGlobalRep
    ? `${escapeHtml(rep.wealth.estimateGlobal)}`
    : `${rep.wealth.estimateUk}억`;
  document.getElementById('resWealthCard').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
      <span style="font-size:12.5px;color:var(--gold);font-weight:800;letter-spacing:0.16em">財 物 運</span>
      <span style="font-size:11.5px;color:#f5e6c8;background:rgba(255,200,30,0.14);border:1px solid rgba(255,200,30,0.3);padding:3px 9px;border-radius:999px;font-weight:700">${escapeHtml(rep.wealth.archetypeName)}</span>
    </div>
    <h3 class="rs-serif-lg" style="margin-bottom:12px">
      ${escapeHtml(rep.wealth.headlineTop)}<br />
      <span class="red">${escapeHtml(rep.wealth.headlineRed)}</span>
    </h3>
    <p style="margin:0 0 16px;font-size:13.5px;line-height:1.58;color:rgba(245,236,230,0.82)">
      ${escapeHtml(rep.wealth.strategySummary)}
    </p>
    <div style="font-size:14px;font-weight:700;margin-bottom:12px">${escapeHtml(rep.profile.name)}의 2027~2028 재물 그릇 규모</div>
    <div class="wealth-gauge-labels">
      <span>${isGlobalRep ? '$0' : '0억'}</span>
      <span>${isGlobalRep ? '$2M' : '25억'}</span>
      <span>${isGlobalRep ? '$4M' : '50억'}</span>
      <span>${isGlobalRep ? '$8M+' : '100억+'}</span>
    </div>
    <div class="wealth-gauge-track">
      <div class="wealth-gauge-fill" style="width:${rep.wealth.gaugePct}%"></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;font-size:14.5px">
      <span class="mute">목돈이 강하게 들어오는 때</span>
      <strong>2027년 <span class="blur-tok" data-lock-trigger="1">${rep.wealth.peakMonth}월 ${rep.wealth.peakDay}일</span> · 목표 <span class="blur-tok" data-lock-trigger="1">${wealthTargetLabel}</span>대</strong>
    </div>
  `;

  // 9. 危機 (Crisis & Risk SVG Line Chart 2026~2029 · 6 Dynamic Branch Clash Pairs)
  const pts = rep.crisis.points;
  const xs = [44, 134, 226, 316];
  const scoreToY = (sc) => Math.round(132 - ((sc - 25) / 75) * 96);
  const ys = pts.map((p) => scoreToY(p.score));
  const pathD = `M ${xs[0]},${ys[0]} C ${xs[0] + 36},${ys[0]} ${xs[1] - 36},${ys[1]} ${xs[1]},${ys[1]} C ${xs[1] + 36},${ys[1]} ${xs[2] - 36},${ys[2]} ${xs[2]},${ys[2]} C ${xs[2] + 36},${ys[2]} ${xs[3] - 36},${ys[3]} ${xs[3]},${ys[3]}`;

  document.getElementById('resCrisisCard').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
      <span style="font-size:12.5px;color:var(--red);font-weight:800;letter-spacing:0.2em">危 機</span>
      <span style="font-size:11.5px;color:#ffb4be;background:rgba(240,20,46,0.14);border:1px solid rgba(240,20,46,0.3);padding:3px 9px;border-radius:999px;font-weight:700">${escapeHtml(rep.crisis.clashName.split(' · ')[0])}</span>
    </div>
    <h3 class="rs-serif-lg" style="margin-bottom:16px">
      ${escapeHtml(rep.crisis.headlineTop)}<br />
      <span class="red">${escapeHtml(rep.crisis.headlineRed)}</span>
    </h3>
    <svg viewBox="0 0 360 165" style="width:100%;height:auto;display:block;background:rgba(0,0,0,0.28);border-radius:14px;padding:8px 0">
      <defs>
        <linearGradient id="crisisAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f0142e" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#f0142e" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <line x1="28" y1="45" x2="332" y2="45" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3" />
      <line x1="28" y1="90" x2="332" y2="90" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3" />
      <path d="${pathD} L 316,142 L 44,142 Z" fill="url(#crisisAreaGrad)" />
      <path d="${pathD}" fill="none" stroke="#f5d08a" stroke-width="2.6" stroke-linecap="round" />
      ${pts
        .map(
          (p, idx) => `
          <circle cx="${xs[idx]}" cy="${ys[idx]}" r="${p.isDip ? 7 : 4.5}" fill="${p.isDip ? '#f0142e' : '#f5d08a'}" stroke="#0a0204" stroke-width="2" />
          ${
            p.isDip
              ? `<rect x="${xs[idx] - 34}" y="${ys[idx] - 28}" width="68" height="19" rx="5" fill="#f0142e" />
                 <text x="${xs[idx]}" y="${ys[idx] - 15}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">대운 주의점</text>`
              : ''
          }
          <text x="${xs[idx]}" y="156" text-anchor="middle" fill="rgba(245,236,230,0.68)" font-size="12" font-weight="700">${p.year}</text>
        `
        )
        .join('')}
    </svg>
    <div class="warning-seals-row">
      ${rep.crisis.seals.map((s) => `<div class="warn-seal-chip">${escapeHtml(s)}</div>`).join('')}
    </div>
  `;

  // 10. 고민 맞춤 답변 프리뷰 카드
  document.getElementById('resConcernCard').innerHTML = `
    <div style="font-size:12.5px;color:var(--gold);font-weight:700;margin-bottom:8px">${escapeHtml(rep.profile.name)}님이 털어놓은 고민</div>
    <div class="concern-quote-box">${escapeHtml(rep.concernPreview.quoted)}</div>
    <p style="font-size:15px;line-height:1.68;margin:0 0 10px;color:#f5ece6">${escapeHtml(rep.concernPreview.lead)}</p>
    <div class="concern-blur-lines" data-lock-trigger="1">${escapeHtml(rep.concernPreview.blurred)}</div>
    <div style="font-size:12.5px;color:var(--red);font-weight:700;text-align:right">
      ${state.unlocked ? '✓ CHAPTER 09에서 전체 직답 공개 완료' : '답변 · 최대 3천 자 · 전체 풀이에서 공개'}
    </div>
  `;

  // 12. Full 10-Chapter Table of Contents (.toc-cards)
  document.getElementById('resTocCards').innerHTML = rep.chapters
    .map(
      (ch) => `
      <div class="toc-card">
        <div class="toc-ch-badge">CHAPTER ${ch.num}</div>
        <h4 class="toc-ch-title">${escapeHtml(ch.title)}</h4>
        <ul class="toc-subs">
          ${ch.subs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  // Unlocked Full 10-Chapter Reader Content
  document.getElementById('unlockedHeaderTitle').textContent = `${rep.profile.name} (${rep.pillarsSummary.dayPillarLabel}) 정통사주 전권`;
  document.getElementById('chapterJumpNav').innerHTML = rep.chapters
    .map((ch) => `<a href="#fullCh${ch.num}" class="ch-jump-pill">제${Number(ch.num)}장</a>`)
    .join('');
  document.getElementById('unlockedChaptersBody').innerHTML = rep.chapters
    .map(
      (ch) => `
      <article class="full-ch-article" id="fullCh${ch.num}">
        <div class="toc-ch-badge" style="color:var(--gold)">CHAPTER ${ch.num} · ${ch.seal}</div>
        <h3>${escapeHtml(ch.title)}</h3>
        <div class="full-ch-sub">${escapeHtml(ch.subtitle)}</div>
        ${ch.body.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
      </article>
    `
    )
    .join('');

  // Bottom Paybar Label
  document.getElementById('btnOpenPaywallLabel').textContent = state.unlocked
    ? '전체 10챕터 리포트 바로 읽기'
    : '정통사주 풀이 받기';

  // Bind blur click triggers to open paywall
  shell.querySelectorAll('[data-lock-trigger="1"]').forEach((node) => {
    node.addEventListener('click', () => {
      if (!state.unlocked) openPaywallSheet();
    });
  });

  renderCarouselPage(state.carouselPage);
}

function renderCarouselPage(page) {
  const total = state.carouselTotalPages;
  state.carouselPage = ((page - 1 + total) % total) + 1;
  document.getElementById('revPageIndicator').textContent = `${state.carouselPage} / ${total}`;

  const startIdx = ((state.carouselPage - 1) * 4) % REVIEWS_DATA.length;
  const slice = [];
  for (let i = 0; i < 4; i++) {
    slice.push(REVIEWS_DATA[(startIdx + i) % REVIEWS_DATA.length]);
  }
  document.getElementById('resultReviewsCarousel').innerHTML = slice.map(renderReviewCardHtml).join('');
}

/* ============================================================================
   6. STAGE 5: PAYWALL BOTTOM SHEET & SANDBOX UNLOCK SIMULATOR
   ============================================================================ */
function getDiscountedPrice(basePrice) {
  return state.couponApplied ? Math.max(0, basePrice - 2000) : basePrice;
}

function formatWon(num) {
  return `${Number(num).toLocaleString('ko-KR')}원`;
}

function refreshPaywallPrices() {
  Object.entries(PKG_CATALOG).forEach(([key, meta]) => {
    const slot = document.querySelector(`[data-price-slot="${key}"]`);
    if (slot) slot.textContent = formatWon(getDiscountedPrice(meta.price));
  });
  const couponBtn = document.getElementById('btnToggleCoupon');
  if (couponBtn) {
    couponBtn.textContent = state.couponApplied ? '쿠폰 적용됨 (-2,000원)' : '쿠폰 · 추천 코드';
    couponBtn.style.color = state.couponApplied ? '#53f6af' : '';
  }
  document.getElementById('pwPhoneDisplay').textContent = state.profile.phone || '010-0000-0000';
}

function triggerMzbGlobalCheckout() {
  if (window.GlobalPlatform && typeof window.GlobalPlatform.openCheckout === 'function') {
    closePaywallSheet();
    window.GlobalPlatform.openCheckout({
      botId: '880066',
      krwSingle: 38900,
      krwBundle: 60900,
      titleKo: 'MZ 법사 정통사주 10챕터 전권',
      titleEn: 'MZ Monk Authentic Four-Pillars (10 Chapters)',
      titleMs: 'Saju Asli Sami MZ (10 Bab Penuh)',
      titleJa: 'MZ法師 正統四柱推命 全10章完全版',
      onUnlocked: () => {
        unlockFullReportNow();
      },
    });
    return true;
  }
  return false;
}

function openPaywallSheet() {
  if (state.unlocked) {
    const reader = document.getElementById('unlockedReaderSection');
    if (reader) reader.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (localStorage.getItem('yy_coupon_2000') === '1') {
    state.couponApplied = true;
  }
  const locale = getCurrentLocale();
  if (['en', 'id', 'ja'].includes(locale) && triggerMzbGlobalCheckout()) {
    return;
  }
  refreshPaywallPrices();
  document.getElementById('paywallBackdrop').classList.add('is-open');
}

function closePaywallSheet() {
  document.getElementById('paywallBackdrop').classList.remove('is-open');
}

function openPaymentSimulator(methodName) {
  state.pendingPayMethod = methodName;
  const pkg = PKG_CATALOG[state.selectedPkg] || PKG_CATALOG.mz_basic;
  const finalWon = formatWon(getDiscountedPrice(pkg.price));
  document.getElementById('simModalTitle').textContent = `${methodName} · ${pkg.name} (${finalWon})`;
  document.getElementById('simModalBackdrop').classList.add('is-open');
}

function unlockFullReportNow() {
  document.getElementById('simModalBackdrop').classList.remove('is-open');
  closePaywallSheet();
  state.unlocked = true;
  try {
    localStorage.setItem('gp_unlocked_880066', '1');
    const savedReports = JSON.parse(localStorage.getItem('yy_saved_reports') || '[]');
    const filtered = Array.isArray(savedReports)
      ? savedReports.filter((it) => it && it.botId !== '880066' && it.title !== 'MZ 법사 정통사주')
      : [];
    filtered.unshift({
      botId: '880066',
      title: 'MZ 법사 정통사주',
      status: '구매 완료 · 전권 열람',
      date: '방금 열람',
      url: '/bot/880066/result?step=full',
      thumb: '/assets/yongyong/mzb_hero.png',
    });
    localStorage.setItem('yy_saved_reports', JSON.stringify(filtered.slice(0, 12)));
  } catch {}
  if (templeAudio.isPlaying) templeAudio.strikeBell(0.16);

  try {
    const nextUrl = buildUrlForStage('result', true);
    window.history.replaceState({ stage: 'result', unlocked: true }, '', nextUrl);
  } catch {}

  renderResultStage();
  setTimeout(() => {
    const reader = document.getElementById('unlockedReaderSection');
    if (reader) reader.scrollIntoView({ behavior: 'smooth' });
  }, 120);
}

/* ============================================================================
   7. BOOTSTRAP & EVENT WIRING
   ============================================================================ */
function boot() {
  loadSavedSession();

  // Populate Intro 15+ reviews
  const introList = document.getElementById('introReviewsList');
  if (introList) {
    introList.innerHTML = REVIEWS_DATA.map(renderReviewCardHtml).join('');
  }

  // Audio toggle button
  const btnAudio = document.getElementById('btnAudioToggle');
  btnAudio.addEventListener('click', () => {
    const on = templeAudio.toggle();
    btnAudio.classList.toggle('is-playing', on);
    document.getElementById('iconAudioMuted').style.display = on ? 'none' : 'block';
    document.getElementById('iconAudioPlaying').style.display = on ? 'block' : 'none';
  });

  // Stage navigation buttons
  document.getElementById('btnStartForm').addEventListener('click', () => {
    navigateToStage('form');
  });

  document.getElementById('btnFormBack').addEventListener('click', () => {
    navigateToStage('intro');
  });

  document.getElementById('btnProceedResult').addEventListener('click', () => {
    navigateToStage('result');
  });

  document.getElementById('btnResultBack').addEventListener('click', () => {
    window.location.href = '/';
  });

  const btnChangeBirth = document.getElementById('btnChangeBirthdate');
  if (btnChangeBirth) {
    btnChangeBirth.addEventListener('click', () => {
      state.saju = null;
      state.report = null;
      navigateToStage('form');
    });
  }

  // Result reviews carousel controls
  document.getElementById('btnRevPrev').addEventListener('click', () => {
    renderCarouselPage(state.carouselPage - 1);
  });
  document.getElementById('btnRevNext').addEventListener('click', () => {
    renderCarouselPage(state.carouselPage + 1);
  });

  // Paywall controls
  document.getElementById('btnOpenPaywall').addEventListener('click', openPaywallSheet);

  document.getElementById('paywallBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'paywallBackdrop') closePaywallSheet();
  });

  document.querySelectorAll('.pw-pkg').forEach((card) => {
    card.addEventListener('click', () => {
      state.selectedPkg = card.dataset.pkg;
      document.querySelectorAll('.pw-pkg').forEach((c) => c.classList.toggle('is-selected', c === card));
    });
  });

  document.getElementById('btnToggleCoupon').addEventListener('click', () => {
    document.getElementById('pwPhoneDrawer').classList.remove('is-open');
    document.getElementById('pwCouponDrawer').classList.toggle('is-open');
  });

  document.getElementById('btnApplyCoupon').addEventListener('click', () => {
    const code = document.getElementById('pwCouponInput').value.trim().toUpperCase();
    if (code === 'YONG2000' || code.length >= 4) {
      state.couponApplied = true;
      try { localStorage.setItem('yy_coupon_2000', '1'); } catch {}
      document.getElementById('pwCouponDrawer').classList.remove('is-open');
      refreshPaywallPrices();
    }
  });

  document.getElementById('btnEditPhone').addEventListener('click', () => {
    document.getElementById('pwCouponDrawer').classList.remove('is-open');
    const drawer = document.getElementById('pwPhoneDrawer');
    const inp = document.getElementById('pwPhoneEditInput');
    inp.value = state.profile.phone || '';
    drawer.classList.toggle('is-open');
    inp.focus();
  });

  document.getElementById('pwPhoneEditInput').addEventListener('input', (e) => {
    e.target.value = formatPhoneHyphen(e.target.value);
  });

  document.getElementById('btnSavePhone').addEventListener('click', () => {
    const formatted = formatPhoneHyphen(document.getElementById('pwPhoneEditInput').value);
    if (formatted.replace(/\D/g, '').length >= 10) {
      state.profile.phone = formatted;
      persistUserProfile();
      document.getElementById('pwPhoneDrawer').classList.remove('is-open');
      refreshPaywallPrices();
    }
  });

  document.querySelectorAll('[data-pay-method]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPaymentSimulator(btn.dataset.payMethod);
    });
  });

  const btnMzbGlobalPay = document.getElementById('btnMzbGlobalPay');
  if (btnMzbGlobalPay) {
    btnMzbGlobalPay.addEventListener('click', () => {
      if (!triggerMzbGlobalCheckout()) {
        openPaymentSimulator('PayPal · 해외카드');
      }
    });
  }

  window.addEventListener('gp:localechange', () => {
    if (state.stage === 'result') {
      renderResultStage();
    }
  });

  document.getElementById('btnConfirmSimUnlock').addEventListener('click', unlockFullReportNow);
  document.getElementById('btnCancelSimModal').addEventListener('click', () => {
    document.getElementById('simModalBackdrop').classList.remove('is-open');
  });

  // Browser Back/Forward popstate support
  window.addEventListener('popstate', (ev) => {
    const nextStage = (ev.state && ev.state.stage) || detectStageFromLocation();
    if (ev.state && ev.state.unlocked !== undefined) {
      state.unlocked = Boolean(ev.state.unlocked);
    }
    navigateToStage(nextStage, { push: false });
  });

  // Initial route activation
  const initialStage = detectStageFromLocation();
  navigateToStage(initialStage, { push: false });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
