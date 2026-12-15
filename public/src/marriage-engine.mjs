// FATED MARRIAGE SAJU ENGINE (운명의 결혼사주 : Bot 880039 & /marriage)
// 100% Real Astronomical Four-Pillars (Manse-ryeok) Spouse Palace, Spouse Star, Yongsin,
// 2026-2031 Annual/Monthly Marriage Timing, Wealth Portfolio Radar, Responsibility Gauge,
// 6 Passing-Lovers Clash/Wonjin Matrix, Caution Prescription & Multi-Locale (KO/EN/ID/JA) Dossier Engine.
// Strictly adheres to GEMINI.md Sec 5 symbol rules (zero emojis, zero em/en-dashes, zero text arrows, zero angle quotes).

import {
  STEMS,
  BRANCHES,
  calculateSaju,
} from './saju-engine.mjs';

import {
  convertLunarToSolarKst,
  HIDDEN_STEMS,
  getTenGod,
  getBranchTenGod,
  getTwelveStage,
  computeWeightedElements,
  computeRawElementCounts,
  computeElementPercentages,
  determineYongsinProfile,
} from './sera-noir-engine.mjs';

export { convertLunarToSolarKst };

export const YUKHAP_MAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
export const CHUNG_MAP = { 0: 6, 6: 0, 1: 7, 7: 1, 2: 8, 8: 2, 3: 9, 9: 3, 4: 10, 10: 4, 5: 11, 11: 5 };
export const WONJIN_MAP = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 9, 9: 2, 3: 8, 8: 3, 4: 11, 11: 4, 5: 10, 10: 5 };
export const HYEONG_MAP = { 0: 3, 3: 0, 2: 5, 5: 8, 8: 2, 1: 10, 10: 7, 7: 1, 4: 4, 6: 6, 9: 9, 11: 11 };
export const SAMHAP_PARTNERS = {
  0: [8, 4], 8: [0, 4], 4: [8, 0],
  1: [5, 9], 5: [9, 1], 9: [5, 1],
  2: [6, 10], 6: [2, 10], 10: [2, 6],
  3: [11, 7], 11: [3, 7], 7: [11, 3],
};

// Cheoneul Gwiin (천을귀인) branches per Day Stem index (0..9)
const CHEONEUL_GWIIN = {
  0: [1, 7],  // 갑 : 축, 미
  1: [0, 8],  // 을 : 자, 신
  2: [11, 9], // 병 : 해, 유
  3: [11, 9], // 정 : 해, 유
  4: [1, 7],  // 무 : 축, 미
  5: [0, 8],  // 기 : 자, 신
  6: [1, 7],  // 경 : 축, 미
  7: [2, 6],  // 신 : 인, 오
  8: [3, 5],  // 임 : 묘, 사
  9: [3, 5],  // 계 : 묘, 사
};

// Hongyeom-sal (홍염살) branch per Day Stem index
const HONGYEOM_BRANCH = {
  0: 6, 1: 6, 2: 2, 3: 7, 4: 4, 5: 4, 6: 10, 7: 9, 8: 0, 9: 8,
};

const PRODUCES = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CONTROLS = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };
const PRODUCED_BY = { Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal', Wood: 'Water' };
const CONTROLLED_BY = { Earth: 'Wood', Metal: 'Fire', Water: 'Earth', Wood: 'Metal', Fire: 'Water' };

export const ELEMENT_META = {
  Wood: { ko: '목', hanja: '木', en: 'Wood', id: 'Kayu', ja: '木', css: 'wood' },
  Fire: { ko: '화', hanja: '火', en: 'Fire', id: 'Api', ja: '火', css: 'fire' },
  Earth: { ko: '토', hanja: '土', en: 'Earth', id: 'Tanah', ja: '土', css: 'earth' },
  Metal: { ko: '금', hanja: '金', en: 'Metal', id: 'Logam', ja: '金', css: 'metal' },
  Water: { ko: '수', hanja: '水', en: 'Water', id: 'Air', ja: '水', css: 'water' },
};

const ANIMAL_I18N = [
  { ko: '쥐', en: 'Rat', id: 'Tikus', ja: '子(鼠)' },
  { ko: '소', en: 'Ox', id: 'Kerbau', ja: '丑(牛)' },
  { ko: '호랑이', en: 'Tiger', id: 'Macan', ja: '寅(虎)' },
  { ko: '토끼', en: 'Rabbit', id: 'Kelinci', ja: '卯(兎)' },
  { ko: '용', en: 'Dragon', id: 'Naga', ja: '辰(龍)' },
  { ko: '뱀', en: 'Snake', id: 'Ular', ja: '巳(蛇)' },
  { ko: '말', en: 'Horse', id: 'Kuda', ja: '午(馬)' },
  { ko: '양', en: 'Goat', id: 'Kambing', ja: '未(羊)' },
  { ko: '원숭이', en: 'Monkey', id: 'Monyet', ja: '申(猿)' },
  { ko: '닭', en: 'Rooster', id: 'Ayam', ja: '酉(鶏)' },
  { ko: '개', en: 'Dog', id: 'Anjing', ja: '戌(犬)' },
  { ko: '돼지', en: 'Pig', id: 'Babi', ja: '亥(猪)' },
];

const STEM_COLOR_I18N = [
  { ko: '푸른 솔', en: 'Emerald Pine', id: 'Pinus Zamrud', ja: '蒼松' },
  { ko: '유연한 덩굴', en: 'Wild Vine', id: 'Sulur Hijau', ja: '翠蔓' },
  { ko: '한낮의 태양', en: 'High-Noon Sun', id: 'Surya Siang', ja: '白日の太陽' },
  { ko: '밤의 촛불', en: 'Midnight Candle', id: 'Lentera Malam', ja: '宵の灯火' },
  { ko: '단단한 거산', en: 'Granite Peak', id: 'Puncak Granit', ja: '泰山' },
  { ko: '비옥한 대지', en: 'Fertile Garden', id: 'Taman Subur', ja: '豊穣の大地' },
  { ko: '벼려진 검', en: 'Forged Blade', id: 'Baja Tempa', ja: '鍛えし剣' },
  { ko: '세공된 보석', en: 'Cut Diamond', id: 'Permata Murni', ja: '磨かれた宝石' },
  { ko: '깊은 대양', en: 'Deep Ocean', id: 'Samudra Dalam', ja: '深海' },
  { ko: '새벽 안개비', en: 'Morning Mist', id: 'Embun Pagi', ja: '朝霧の雫' },
];

const TEN_GOD_I18N = {
  비견: { ko: '비견', hanja: '比肩', en: 'Companion (Bigyeon)', id: 'Setara (Bigyeon)', ja: '比肩' },
  겁재: { ko: '겁재', hanja: '劫財', en: 'Rival Edge (Geopjae)', id: 'Dinamis (Geopjae)', ja: '劫財' },
  식신: { ko: '식신', hanja: '食神', en: 'Artisan Star (Siksin)', id: 'Bintang Keahlian (Siksin)', ja: '食神' },
  상관: { ko: '상관', hanja: '傷官', en: 'Expressive Spark (Sanggwan)', id: 'Bintang Ekspresi (Sanggwan)', ja: '傷官' },
  편재: { ko: '편재', hanja: '偏財', en: 'Dynamic Wealth (Pyeonjae)', id: 'Rezeki Dinamis (Pyeonjae)', ja: '偏財' },
  정재: { ko: '정재', hanja: '正財', en: 'Steady Wealth (Jeongjae)', id: 'Rezeki Stabil (Jeongjae)', ja: '正財' },
  편관: { ko: '편관', hanja: '偏官', en: 'Charisma Authority (Pyeongwan)', id: 'Wibawa Karisma (Pyeongwan)', ja: '偏官' },
  정관: { ko: '정관', hanja: '正官', en: 'Noble Honor (Jeonggwan)', id: 'Kehormatan Stabil (Jeonggwan)', ja: '正官' },
  편인: { ko: '편인', hanja: '偏印', en: 'Mystic Intuition (Pyeonin)', id: 'Intuisi Tajam (Pyeonin)', ja: '偏印' },
  정인: { ko: '정인', hanja: '正印', en: 'Nurturing Seal (Jeongin)', id: 'Pelindung Tenang (Jeongin)', ja: '正印' },
  일간: { ko: '일간(나)', hanja: '日干', en: 'Day Master (Self)', id: 'Pilar Diri', ja: '日干(本人)' },
};

const STAGE_I18N = {
  장생: { ko: '장생', en: 'Birth', id: 'Tumbuh Baru', ja: '長生' },
  목욕: { ko: '목욕', en: 'Bath', id: 'Pesona', ja: '沐浴' },
  관대: { ko: '관대', en: 'Crown', id: 'Mahkota', ja: '冠帯' },
  건록: { ko: '건록', en: 'Prime', id: 'Mapan Stabil', ja: '建禄' },
  제왕: { ko: '제왕', en: 'Apex', id: 'Puncak Kuat', ja: '帝旺' },
  쇠: { ko: '쇠', en: 'Mellow', id: 'Dewasa', ja: '衰' },
  병: { ko: '병', en: 'Sensitivity', id: 'Peka', ja: '病' },
  사: { ko: '사', en: 'Stillness', id: 'Hening', ja: '死' },
  묘: { ko: '묘', en: 'Vault', id: 'Brankas Aset', ja: '墓' },
  절: { ko: '절', en: 'Turning', id: 'Transisi', ja: '絶' },
  태: { ko: '태', en: 'Conception', id: 'Benih Awal', ja: '胎' },
  양: { ko: '양', en: 'Nurture', id: 'Mengayomi', ja: '養' },
};

const STAGE_VITALITY = {
  제왕: 14, 건록: 13, 관대: 11, 장생: 12, 양: 10, 태: 8, 쇠: 9, 목욕: 7, 묘: 8, 병: 6, 사: 5, 절: 5,
};

const ANNUAL_PILLARS_2026_2031 = [
  { year: 2026, stemIdx: 2, branchIdx: 6, ko: '병오', hanja: '丙午', en: 'Byeong-O' },
  { year: 2027, stemIdx: 3, branchIdx: 7, ko: '정미', hanja: '丁未', en: 'Jeong-Mi' },
  { year: 2028, stemIdx: 4, branchIdx: 8, ko: '무신', hanja: '戊申', en: 'Mu-Sin' },
  { year: 2029, stemIdx: 5, branchIdx: 9, ko: '기유', hanja: '己酉', en: 'Gi-Yu' },
  { year: 2030, stemIdx: 6, branchIdx: 10, ko: '경술', hanja: '庚戌', en: 'Gyeong-Sul' },
  { year: 2031, stemIdx: 7, branchIdx: 11, ko: '신해', hanja: '辛亥', en: 'Sin-Hae' },
];

const MONTH_NAMES = {
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  ja: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
};

function normalizeLocale(raw) {
  const s = String(raw || 'ko').toLowerCase().trim();
  if (s.startsWith('en')) return 'en';
  if (s === 'id' || s.startsWith('id-') || s === 'in' || s.startsWith('ms') || s.startsWith('my')) return 'id';
  if (s.startsWith('ja') || s.startsWith('jp')) return 'ja';
  return 'ko';
}

export function parseVocative(rawName, locale = 'ko') {
  const fallback = locale === 'ja' ? '美咲' : locale === 'id' ? 'Nadia' : locale === 'en' ? 'Emma' : '서윤';
  const trimmed = String(rawName || '').trim();
  const base = trimmed || fallback;
  const compact = base.replace(/\s+/g, '');
  const isHangul = /^[가-힣]+$/.test(compact);

  let short = compact;
  if (isHangul && compact.length === 3) {
    short = compact.slice(1);
  } else if (isHangul && compact.length === 4) {
    const twoChar = ['남궁', '황보', '제갈', '사공', '선우', '독고', '서문'];
    short = twoChar.some((p) => compact.startsWith(p)) ? compact.slice(2) : compact.slice(1);
  } else if (!isHangul) {
    short = base.split(/\s+/)[0] || base;
  }

  const lastCode = short.charCodeAt(short.length - 1);
  const hasBatchim = lastCode >= 0xac00 && lastCode <= 0xd7a3 ? (lastCode - 0xac00) % 28 !== 0 : false;

  return {
    full: base,
    short,
    hasBatchim,
    casualCall: isHangul ? `${short}${hasBatchim ? '아' : '야'}` : short,
    possessive: isHangul ? `${short}의` : locale === 'ja' ? `${short}の` : locale === 'id' ? short : `${short}'s`,
    topic: isHangul ? `${short}${hasBatchim ? '이는' : '는'}` : short,
    subject: isHangul ? `${short}${hasBatchim ? '이가' : '가'}` : short,
  };
}

/**
 * Computes Ten-God distribution across active stems & hidden stems.
 * Varies cleanly between 4-pillar (birthTimeKnown=true) and 3-pillar (birthTimeKnown=false) charts.
 */
function analyzeTenGodsAndSpouseStar(chart, gender) {
  const dm = chart.pillars.day.stem;
  const counts = {
    비견: 0, 겁재: 0, 식신: 0, 상관: 0, 편재: 0, 정재: 0, 편관: 0, 정관: 0, 편인: 0, 정인: 0,
  };
  const slots = [
    { pillar: chart.pillars.year, isDay: false, stemW: 1.0, branchW: 1.0 },
    { pillar: chart.pillars.month, isDay: false, stemW: 1.1, branchW: 2.2 },
    { pillar: chart.pillars.day, isDay: true, stemW: 0, branchW: 1.8 },
    ...(chart.pillars.hour ? [{ pillar: chart.pillars.hour, isDay: false, stemW: 1.0, branchW: 1.2 }] : []),
  ];

  for (const s of slots) {
    if (!s.isDay && s.stemW > 0) {
      const tg = getTenGod(dm, s.pillar.stem);
      counts[tg] += s.stemW;
    }
    const hidden = HIDDEN_STEMS[s.pillar.branch.idx] || [];
    for (const hs of hidden) {
      const tg = getTenGod(dm, STEMS[hs.stemIdx]);
      counts[tg] += Number((s.branchW * hs.weight).toFixed(3));
    }
  }

  const groups = {
    비겁: Number((counts.비견 + counts.겁재).toFixed(2)),
    식상: Number((counts.식신 + counts.상관).toFixed(2)),
    재성: Number((counts.편재 + counts.정재).toFixed(2)),
    관성: Number((counts.편관 + counts.정관).toFixed(2)),
    인성: Number((counts.편인 + counts.정인).toFixed(2)),
  };

  const isFemale = gender !== 'male';
  const properKey = isFemale ? '정관' : '정재';
  const dynamicKey = isFemale ? '편관' : '편재';
  const spouseGroupKey = isFemale ? '관성' : '재성';
  const spouseElement = isFemale ? CONTROLLED_BY[dm.element] : CONTROLS[dm.element];

  const properScore = Number(counts[properKey].toFixed(2));
  const dynamicScore = Number(counts[dynamicKey].toFixed(2));
  const totalSpouseStar = Number((properScore + dynamicScore).toFixed(2));

  let spouseStarStructure = 'balanced_clear';
  if (properScore >= 0.9 && dynamicScore >= 0.9) {
    spouseStarStructure = 'mixed_dual'; // 관살혼잡 or 재성혼잡
  } else if (totalSpouseStar < 0.35) {
    spouseStarStructure = 'hidden_late'; // 무관/무재 (용신·배우자궁 중심 작동)
  } else if (dynamicScore > properScore + 0.45) {
    spouseStarStructure = 'charisma_dominant'; // 편관/편재 우세
  } else {
    spouseStarStructure = 'proper_steady'; // 정관/정재 중심
  }

  // Internal clashes & frictions in natal chart affecting Spouse Palace
  const dB = chart.pillars.day.branch.idx;
  const otherBranches = [
    chart.pillars.year.branch.idx,
    chart.pillars.month.branch.idx,
    ...(chart.pillars.hour ? [chart.pillars.hour.branch.idx] : []),
  ];
  const hasNatalPalaceClash = otherBranches.some((b) => CHUNG_MAP[dB] === b);
  const hasNatalPalaceWonjin = otherBranches.some((b) => WONJIN_MAP[dB] === b);
  const hasNatalPalaceHarmony = otherBranches.some(
    (b) => YUKHAP_MAP[dB] === b || (b !== dB && SAMHAP_PARTNERS[dB]?.includes(b))
  );

  return {
    counts,
    groups,
    properKey,
    dynamicKey,
    spouseGroupKey,
    spouseElement,
    properScore,
    dynamicScore,
    totalSpouseStar,
    spouseStarStructure,
    hasNatalPalaceClash,
    hasNatalPalaceWonjin,
    hasNatalPalaceHarmony,
  };
}

/* ============================================================================
   1. DYNAMIC SPOUSE AGE GAP MATRIX (10 Ten-Gods x Chart Polarity/Season)
   ============================================================================ */
const AGE_GAP_BANDS = [
  {
    key: 'older_4_6',
    ko: '4~6살 연상 (또는 정신적 연륜이 깊은 연상)',
    en: '4 to 6 years older (seasoned, protective presence)',
    id: '4 sampai 6 tahun lebih tua (dewasa & mengayomi)',
    ja: '4〜6歳年上（包容力と落ち着きのある年上）',
  },
  {
    key: 'older_3_4',
    ko: '3~4살 연상',
    en: '3 to 4 years older',
    id: '3 sampai 4 tahun lebih tua',
    ja: '3〜4歳年上',
  },
  {
    key: 'older_2_3',
    ko: '2~3살 연상',
    en: '2 to 3 years older',
    id: '2 sampai 3 tahun lebih tua',
    ja: '2〜3歳年上',
  },
  {
    key: 'older_1_2',
    ko: '1~2살 연상 ~ 동갑',
    en: 'Same age to 2 years older',
    id: 'Seumuran sampai 2 tahun lebih tua',
    ja: '同い年〜2歳年上',
  },
  {
    key: 'same_peer',
    ko: '동갑내기 ~ 1살 차이 또래',
    en: 'Same age or within 1 year',
    id: 'Seumuran atau beda 1 tahun',
    ja: '同い年〜1歳差の同世代',
  },
  {
    key: 'peer_or_1_younger',
    ko: '동갑 ~ 1~2살 연하',
    en: 'Same age to 2 years younger',
    id: 'Seumuran sampai 2 tahun lebih muda',
    ja: '同い年〜2歳年下',
  },
  {
    key: 'younger_2_3',
    ko: '2~3살 연하',
    en: '2 to 3 years younger',
    id: '2 sampai 3 tahun lebih muda',
    ja: '2〜3歳年下',
  },
  {
    key: 'younger_1_3_or_gap',
    ko: '1~3살 연하 (또는 나이 차가 느껴지지 않는 감각파 연상)',
    en: '1 to 3 years younger (or youthful, unconventional gap)',
    id: '1 sampai 3 tahun lebih muda (atau berjiwa muda energik)',
    ja: '1〜3歳年下（または年齢差を感じさせない感覚派）',
  },
  {
    key: 'older_3_5_authority',
    ko: '3~5살 연상 (사회적 기반이 먼저 잡힌 상대)',
    en: '3 to 5 years older (already established in career)',
    id: '3 sampai 5 tahun lebih tua (karier & finansial sudah mapan)',
    ja: '3〜5歳年上（社会的基盤が先に整っている相手）',
  },
  {
    key: 'wide_gap_4_plus',
    ko: '4살 이상 나이 차 (연상·연하 폭이 넓은 특별한 인연)',
    en: '4+ years age difference (distinctive cross-stage match)',
    id: 'Selisih usia 4+ tahun (jodoh unik lintas fase hidup)',
    ja: '4歳以上の年の差（枠にとらわれない特別なご縁）',
  },
];

function computeSpouseAgeGap(chart, spousePalaceTenGod, starMeta, locale) {
  const g = starMeta.groups;
  const dB = chart.pillars.day.branch.idx;
  const hBonus = chart.pillars.hour ? chart.pillars.hour.branch.idx % 3 : 0;

  let bandIdx = 4;
  if (spousePalaceTenGod === '정인') {
    bandIdx = g.인성 >= 2.4 ? 0 : 1;
  } else if (spousePalaceTenGod === '편인') {
    bandIdx = dB % 2 === 0 ? 0 : 9;
  } else if (spousePalaceTenGod === '정관') {
    bandIdx = g.인성 > g.식상 ? 1 : 2;
  } else if (spousePalaceTenGod === '편관') {
    bandIdx = starMeta.dynamicScore >= 1.5 ? 8 : 9;
  } else if (spousePalaceTenGod === '비견') {
    bandIdx = hBonus === 2 ? 3 : 4;
  } else if (spousePalaceTenGod === '겁재') {
    bandIdx = g.식상 > g.관성 ? 5 : 4;
  } else if (spousePalaceTenGod === '식신') {
    bandIdx = g.식상 >= 2.0 ? 6 : 5;
  } else if (spousePalaceTenGod === '상관') {
    bandIdx = dB % 2 === 1 ? 6 : 7;
  } else if (spousePalaceTenGod === '정재') {
    bandIdx = chart.pillars.day.stem.polarity === 'Yang' ? 3 : 2;
  } else if (spousePalaceTenGod === '편재') {
    bandIdx = (dB + hBonus) % 2 === 0 ? 7 : 2;
  }

  return AGE_GAP_BANDS[bandIdx][locale];
}

/* ============================================================================
   2. SPOUSE APPEARANCE, PERSONALITY, OCCUPATION, INCOME & INITIAL CLUES
   ============================================================================ */
const BRANCH_FACE_VIBE = [
  // 0: 자(子)
  {
    ko: '맑고 깊은 눈매에 피부가 깨끗하며, 웃을 때 눈꼬리가 부드럽게 휘어지는 세련된 동안 인상',
    en: 'Clear, deep gaze with porcelain-clean skin and a refined, youthful smile around the eyes',
    id: 'Tatapan mata jernih mendalam, kulit bersih terawat, serta senyum lembut yang tampak awet muda',
    ja: '澄んだ深い目元と清潔感のある肌、笑うと目尻が柔らかく下がる洗練された童顔タイプ',
  },
  // 1: 축(丑)
  {
    ko: '선 굵고 단정한 턱선과 묵직한 눈빛, 첫인상은 과묵해 보이나 볼수록 신뢰가 쌓이는 차분한 인상',
    en: 'Composed jawline and steady, reassuring eyes that radiate quiet trustworthiness over time',
    id: 'Garis rahang tegas rapi dan tatapan tenang yang makin lama makin bikin nyaman dan percaya',
    ja: '落ち着いた輪郭と穏やかな眼差しで、会うほどに信頼感が増していく誠実な雰囲気',
  },
  // 2: 인(寅)
  {
    ko: '시원하게 트인 이목구비와 반듯한 어깨선, 어디서든 시선을 끄는 당당하고 생동감 있는 인상',
    en: 'Crisp, open facial proportions and upright posture that naturally command a room',
    id: 'Fitur wajah proporsional tegas dengan postur tegap yang memancarkan rasa percaya diri alami',
    ja: 'はっきりした目鼻立ちと背筋の伸びた佇まいで、自然と周囲の視線を集める華やかな印象',
  },
  // 3: 묘(卯)
  {
    ko: '섬세하고 부드러운 콧날과 다정한 입매, 감각적인 스타일링이 잘 어울리는 도화 결 미남·미녀형',
    en: 'Softly sculpted nose bridge, affectionate lips, and effortless editorial styling charm',
    id: 'Hidung mancung proporsional, senyum ramah saat ngobrol, serta selera outfit yang rapi dan stylish',
    ja: '繊細で柔らかな鼻筋と優しい口元、センスの良い装いが似合う桃花の気品あふれる容姿',
  },
  // 4: 진(辰)
  {
    ko: '품격 있는 이마와 깊은 눈동자, 흔들림 없는 여유와 은근한 카리스마가 공존하는 귀티 나는 인상',
    en: 'Aristocratic brow and resonant gaze blending unhurried poise with subtle charisma',
    id: 'Dahi bersih berwibawa dan sorot mata dalam yang memadukan ketenangan dewasa dengan karisma elegan',
    ja: '品のある額と奥行きのある瞳を持ち、余裕と静かなカリスマが同居する気品ある顔立ち',
  },
  // 5: 사(巳)
  {
    ko: '또렷한 눈매와 세련된 옆선, 도회적이고 지적인 아우라 속에 은근한 섹시함이 묻어나는 인상',
    en: 'Sharp, magnetic eyes and a sleek side profile projecting urban intelligence and allure',
    id: 'Sorot mata tajam memikat dengan siluet wajah modern yang memancarkan kesan cerdas dan berkelas',
    ja: '切れ長の印象的な目元と美しい横顔、都会的で知的な色気が漂うスタイリッシュな雰囲気',
  },
  // 6: 오(午)
  {
    ko: '화사하게 피어나는 미소와 또렷한 눈빛, 표정이 풍부하고 에너지를 밝게 밝혀주는 호감형 인상',
    en: 'Radiant smile and bright, expressive eyes that instantly warm up the atmosphere',
    id: 'Senyum cerah hangat dan mata ekspresif yang langsung mencairkan suasana sejak pertama ketemu',
    ja: 'パッと場を明るくする笑顔と澄んだ瞳、表情豊かで好感度の高い華やかな佇まい',
  },
  // 7: 미(未)
  {
    ko: '온화하고 부드러운 눈빛과 단정한 입꼬리, 곁에 앉기만 해도 긴장이 풀리는 따뜻하고 우아한 인상',
    en: 'Warm, gentle gaze and poised features that put your guard down the moment you sit together',
    id: 'Tatapan mata teduh menenangkan dan raut wajah sopan yang bikin hati langsung terasa aman',
    ja: '穏やかで優しい眼差しと上品な口元、隣にいるだけで緊張がほどける温雅な印象',
  },
  // 8: 신(申)
  {
    ko: '깔끔하고 샤프한 턱선과 총명한 눈빛, 군더더기 없이 정돈된 모던·미니멀 스타일의 세련된 인상',
    en: 'Clean-cut jawline and quick, perceptive eyes suited to sharp, minimalist tailoring',
    id: 'Garis wajah clean-cut tajam dan mata cerdas dengan gaya berpakaian minimalis modern yang bersih',
    ja: 'シャープで端正な輪郭と聡明な瞳、無駄のないミニマルな装いが映える洗練された顔立ち',
  },
  // 9: 유(酉)
  {
    ko: '조각처럼 정교한 이목구비와 맑은 피부 톤, 자기 관리가 철저해 보이는 도도하고 고급스러운 인상',
    en: 'Finely chiseled features and clear complexion signaling high standards and quiet luxury',
    id: 'Fitur wajah rapi terukir dengan kulit bersih yang mencerminkan disiplin merawat diri dan quiet luxury',
    ja: '彫りの整った端麗な顔立ちと透明感のある肌、自己管理が行き届いた気品あふれるクール系',
  },
  // 10: 술(戌)
  {
    ko: '깊고 진중한 눈매와 담백한 분위기, 꾸미지 않아도 단단한 내면과 다정함이 느껴지는 훈훈한 인상',
    en: 'Deep, earnest eyes and understated warmth that convey loyalty without flashy pretense',
    id: 'Mata tulus mendalam dan pembawaan hangat tanpa pamer yang memancarkan kesetiaan kuat',
    ja: '深く誠実な目元と飾らない雰囲気、自然体の中に芯の強さと優しさがにじむ好印象タイプ',
  },
  // 11: 해(亥)
  {
    ko: '선하고 촉촉한 눈망울과 부드러운 얼굴선, 지적이면서도 포근한 반전 매력을 지닌 인상',
    en: 'Kind, luminous eyes and soft facial contours pairing intellectual depth with cozy warmth',
    id: 'Mata lembut berbinar dan garis wajah ramah yang memadukan kecerdasan dengan kehangatan nyaman',
    ja: '潤いのある優しい瞳と柔らかな輪郭、知性と包容力をあわせ持つ癒やし系の佇まい',
  },
];

const ELEMENT_AURA_ADDON = {
  Wood: {
    ko: '키가 크거나 비율이 시원하고 네이비·포레스트 톤의 깔끔한 셔츠·니트 착장이 유독 잘 어울려.',
    en: 'Tall or long-limbed proportions that look effortless in crisp navy shirts and structured knitwear.',
    id: 'Postur tinggi proporsional yang tampak sangat rapi saat memakai kemeja bersih warna navy atau hijau gelap.',
    ja: 'すらりとした好バランスな体型で、ネイビーや深緑の清潔感あるシャツ・ニットがよく似合います。',
  },
  Fire: {
    ko: '눈빛의 온도가 또렷하고 목소리에 생기가 있어 첫 대화 3분 만에 존재감이 각인되는 스타일이야.',
    en: 'Expressive voice and magnetic eye contact that leave an unmistakable impression within three minutes.',
    id: 'Suara ekspresif dan kontak mata hangat yang langsung berkesan kuat dalam tiga menit pertama ngobrol.',
    ja: '声にハリがあり視線に温度が宿るタイプで、出会って数分で強く印象に残る華があります。',
  },
  Earth: {
    ko: '체격과 호흡이 안정되어 있고 베이지·차콜 계열의 콰이어트 럭셔리 무드가 자연스럽게 배어 있어.',
    en: 'Grounded physique and unhurried breathing wrapped in effortless beige-and-charcoal quiet luxury.',
    id: 'Pembawaan tenang stabil dengan selera pakaian warna netral beige dan charcoal yang elegan tanpa mencolok.',
    ja: '体幹と呼吸が安定しており、ベージュやチャコールなど上品なクワイエット・ラグジュアリーが似合います。',
  },
  Metal: {
    ko: '손목시계나 셔츠 깃 하나까지 단정하게 정돈되어 있고 차가워 보이지만 내 사람에겐 눈빛이 무장해제돼.',
    en: 'Impeccable grooming down to watch and collar; cool in public yet visibly disarming in private with you.',
    id: 'Penampilan super rapi sampai ke detail jam tangan dan kerah; terlihat cool di publik tapi hangat khusus ke kamu.',
    ja: '襟元や時計まで端正に整えられており、外ではクールでもあなたの前ではふっと表情が緩むギャップがあります。',
  },
  Water: {
    ko: '낮고 차분한 음성과 깊은 눈빛을 지녔고 밤 시간대 조명 아래서 매력이 배가되는 분위기파야.',
    en: 'Low, velvet voice and perceptive gaze whose magnetism doubles under warm evening lighting.',
    id: 'Suara tenang mendalam dengan daya tarik yang makin memikat di bawah pencahayaan kafe malam.',
    ja: '低く落ち着いた声と深い眼差しを持ち、夜の柔らかな照明の下でいっそう魅力が増す雰囲気派です。',
  },
};

const SPOUSE_PERSONALITY_BY_TENGOD = {
  정관: {
    teaser: {
      ko: '약속과 예의를 생명처럼 여기며, 말보다 일관된 행동으로 내 일상을 안정시켜 주는 반듯한 책임감의 소유자',
      en: 'Honors promises above all else and anchors your life through steady actions rather than flashy words',
      id: 'Menepati janji di atas segalanya dan menenangkan hidupmu lewat tindakan konsisten, bukan sekadar janji manis',
      ja: '約束と礼節を何より重んじ、言葉以上に一貫した行動であなたの日常を守り抜く誠実な人',
    },
    full: {
      ko: '감정 기복으로 상대를 시험하지 않고 갈등이 생겨도 회피 없이 차분히 대화로 풀어내는 성숙한 배우자 결이야.',
      en: 'Never plays immature guessing games; even under stress, they sit down calmly to protect the household first.',
      id: 'Tidak pernah main tarik-ulur kekanakan; saat beda pendapat pun dia memilih duduk tenang menyelesaikannya demi keluarga.',
      ja: '感情の波で相手を試すようなことはせず、意見が食い違っても逃げずに対話で解決できる成熟した伴侶です。',
    },
  },
  편관: {
    teaser: {
      ko: '사회에서는 결단력 있고 만만치 않은 카리스마를 지녔지만, 내 사람 앞에서는 묵묵히 방패가 되어주는 외강내유형',
      en: 'Formidable and decisive in the outside world, yet fiercely protective and unexpectedly tender at home',
      id: 'Tegas dan berkarisma kuat di dunia kerja, tapi jadi pelindung paling lembut dan setia saat di rumah bersamamu',
      ja: '外では決断力と威厳にあふれていますが、自分のパートナーの前では静かに盾となって尽くす外剛内柔タイプ',
    },
    full: {
      ko: '어설픈 사람에겐 곁을 주지 않지만 한 번 내 배우자로 확신하면 집안의 큰 결정과 위기를 앞장서서 책임지는 기둥 같은 사람이야.',
      en: 'Selective with trust, yet once committed to marriage they shoulder major life storms without letting you carry the weight alone.',
      id: 'Sangat selektif membuka hati, namun begitu yakin memilihmu sebagai pasangan hidup, dia selalu pasang badan di setiap badai besar.',
      ja: '誰にでも心を開くわけではありませんが、一度伴侶と決めれば人生の荒波を先頭に立って引き受ける頼もしい存在です。',
    },
  },
  정재: {
    teaser: {
      ko: '현실 감각과 생활력이 탄탄하고 작은 기념일과 컨디션까지 세심하게 챙기는 가정적이고 실속 있는 성향',
      en: 'Financially grounded and attentive to small daily comforts, prioritizing domestic peace over empty bravado',
      id: 'Cerdas mengatur finansial serta peka memperhatikan kenyamanan harianmu dengan kasih sayang yang nyata',
      ja: '堅実な金銭感覚と生活力を備え、日々の体調や小さな記念日まで丁寧に大切にする家庭思いの性格',
    },
    full: {
      ko: '허세나 무리한 투기 대신 차곡차곡 두 사람의 자산을 불려 나가며 결혼 후 심리적 안정감이 해마다 깊어지는 진국이야.',
      en: 'Rejects reckless ego spending in favor of steadily compounding family assets and predictable emotional warmth year after year.',
      id: 'Anti gaya hidup pamer demi membangun aset keluarga yang kokoh sambil memberi ketenangan batin dari tahun ke tahun.',
      ja: '見栄や無謀な賭けを嫌い、二人の資産と暮らしを着実に積み上げながら年々安心感を深めてくれる堅実派です。',
    },
  },
  편재: {
    teaser: {
      ko: '시야가 넓고 센스와 유머가 뛰어나 함께 있으면 지루할 틈이 없으며, 내 성장을 통 크게 응원해 주는 호탕한 성향',
      en: 'Expansive worldview, effortless wit, and generous spirit that actively cheers on your personal ambitions',
      id: 'Berwawasan luas, humoris, dan royal mendukung penuh perkembangan karier maupun impian pribadimu',
      ja: '視野が広くユーモアとセンスにあふれ、あなたの挑戦やキャリアを気前よく応援してくれる器の大きな性格',
    },
    full: {
      ko: '구속하거나 좁은 틀에 가두지 않고 여행·취미·미래 설계를 함께 즐기며 경제적 기회 포착 능력까지 뛰어난 파트너야.',
      en: 'Never cages you in petty control; brings sharp financial opportunity instincts and turns marriage into an exciting partnership.',
      id: 'Tidak pernah mengekang secara sempit; punya insting peluang bisnis tajam dan menjadikan pernikahan seru seperti tim impian.',
      ja: '窮屈な束縛をせず、旅行や将来設計を一緒に楽しみながら経済的なチャンスも機敏につかむ頼れる相棒タイプです。',
    },
  },
  식신: {
    teaser: {
      ko: '다정하고 미식·취향 감각이 깊으며, 퇴근 후 함께 밥 먹는 시간만으로도 마음을 치유해 주는 온기 가득한 성향',
      en: 'Warm-hearted connoisseur of good food and daily rituals whose calm presence melts away your workweek fatigue',
      id: 'Hangat, punya selera kuliner dan gaya hidup nyaman, serta kehadirannya saja langsung melelehkan penat pulang kerja',
      ja: '穏やかで食や暮らしの感性が豊か、一緒に食卓を囲むだけで一日の疲れがほどける温かい癒やし系',
    },
    full: {
      ko: '억지로 꾸미지 않아도 타고난 낙천성과 전문성이 깊어 가정을 항상 웃음과 풍요로운 온기로 채워주는 복덩이 배우자야.',
      en: 'Pairs deep craft mastery with natural optimism, keeping your future home filled with unforced laughter and abundance.',
      id: 'Memadukan keahlian profesional mendalam dengan optimisme alami yang selalu membawa rezeki tenang ke dalam rumah tangga.',
      ja: '自然体の明るさと職人気質の専門性を兼ね備え、結婚後の家庭に穏やかな豊かさと笑顔をもたらす福運の持ち主です。',
    },
  },
  상관: {
    teaser: {
      ko: '두뇌 회전과 감각이 탁월하고 내 속마음을 말하기 전에 먼저 캐치해 주는 섬세하고 매력적인 천재형 성향',
      en: 'Quick-witted, perceptive creative who reads your unspoken mood before you even explain a word',
      id: 'Cerdas, peka luar biasa, dan langsung paham perubahan mood kamu bahkan sebelum kamu sempat cerita',
      ja: '頭の回転と美的感覚に優れ、言葉にする前のあなたの本音まで繊細に察してくれる魅力的な感性派',
    },
    full: {
      ko: '남들과 똑같은 뻔한 방식보다 두 사람만의 특별한 라이프스타일을 가꾸며, 내 자존감을 세련된 표현으로 높여주는 상대야.',
      en: 'Builds a distinctive lifestyle tailored to the two of you while knowing exactly how to affirm your confidence with sincere words.',
      id: 'Membangun gaya hidup unik khas kalian berdua sambil selalu mengangkat rasa percaya dirimu lewat apresiasi tulus.',
      ja: '世間の型にはまらず二人だけの心地よい暮らしをデザインし、言葉と表現であなたの自尊心を満たしてくれる相手です。',
    },
  },
  정인: {
    teaser: {
      ko: '내가 흔들릴 때 판단보다 수용을 먼저 내어주며, 깊은 교양과 인내심으로 내 편이 되어주는 안식처 같은 성향',
      en: 'Listens without judgment when you waver, offering deep emotional shelter backed by wisdom and patience',
      id: 'Mendengarkan tanpa menghakimi saat kamu goyah, menjadi rumah ternyaman yang penuh kesabaran dan kebijaksanaan',
      ja: 'あなたが迷うとき批判より先に受け止めてくれる、深い教養と忍耐力を備えた心の拠り所のような人',
    },
    full: {
      ko: '내가 지치고 예민해진 날에도 묵묵히 온도를 맞춰 주며, 양가 어른들과 주변 사람들로부터도 두루 존중받는 품격 있는 배우자야.',
      en: 'Absorbs sharp days with steady grace and naturally earns genuine respect from both families and lifelong peers.',
      id: 'Menenangkan hari-hari beratmu dengan penuh kelembutan serta dihormati tulus oleh keluarga besar kedua belah pihak.',
      ja: 'あなたが繊細になっている日も静かに歩幅を合わせ、両家の家族や周囲からも自然と信頼される品格の持ち主です。',
    },
  },
  편인: {
    teaser: {
      ko: '남다른 통찰력과 독창적 전문성을 지녔고, 영혼의 결이 통하는 깊은 밤 대화가 완벽히 맞물리는 소울메이트 성향',
      en: 'Possesses rare insight and specialized depth, matching you in late-night soul-level conversations',
      id: 'Punya intuisi tajam dan keahlian spesialis unik, paling nyambung diajak deep talk berdua sampai larut malam',
      ja: '独自の洞察力と専門性を持ち、深夜の深い対話で魂の波長がぴたりと重なるソウルメイト気質',
    },
    full: {
      ko: '가벼운 사교보다 내밀한 정서적 유대를 중시해 한 번 마음이 잠기면 다른 이성에게 눈길조차 주지 않는 순도 높은 집중력을 보여줘.',
      en: 'Values intimate mental resonance over shallow socializing; once locked onto you, outside distractions hold zero pull.',
      id: 'Mengutamakan koneksi batin mendalam dibanding basa-basi sosial; begitu hatinya terkunci padamu, godaan luar sama sekali tak dilirik.',
      ja: '浅い付き合いより深い精神的絆を大切にし、一度心が決まれば他へ目移りしない一途な集中力を持っています。',
    },
  },
  비견: {
    teaser: {
      ko: '가장 친한 친구이자 든든한 동반자처럼 대등하게 소통하며, 서로의 독립성과 커리어를 깊이 존중하는 성향',
      en: 'Communicates eye-to-eye like a lifelong best friend and co-captain who fiercely respects your independence',
      id: 'Berkomunikasi setara layaknya sahabat terbaik seumur hidup yang sangat menghargai kemandirian dan kariermu',
      ja: '親友であり頼れる戦友のように対等な目線で向き合い、互いの自立とキャリアを深く尊重し合える性格',
    },
    full: {
      ko: '누가 일방적으로 희생하는 구도가 아니라 가사와 재정, 미래 목표를 투명하게 함께 설계할 때 시너지가 폭발하는 동반자야.',
      en: 'Thrives on transparent teamwork across finances, home life, and long-term goals rather than lopsided sacrifice.',
      id: 'Membangun kerja sama transparan dalam urusan finansial dan rumah tangga tanpa membiarkan satu pihak berkorban sendirian.',
      ja: 'どちらか一方に負担を強いるのではなく、家計も将来設計も透明に共有することで最高の相乗効果を生むパートナーです。',
    },
  },
  겁재: {
    teaser: {
      ko: '승부욕과 추진력이 강해 목표한 삶의 수준을 기어코 끌어올리며, 위기 앞에서 더욱 단단해지는 역동적 성향',
      en: 'Driven achiever with fierce momentum who elevates your shared standard of living and shines brightest in crunch moments',
      id: 'Ambisius dan gigih menaikkan standar hidup keluarga, justru makin tangguh melindungi rumah tangga saat diuji keadaan',
      ja: '推進力と勝負強さに優れ、目指す生活水準を確実に切り開きながら逆境ほど頼もしさを増す行動派',
    },
    full: {
      ko: '초반에는 강한 개성으로 스파크가 튀지만 서로의 역할 경계를 존중하면 누구보다 빠르게 자산을 일구는 부부 합을 만들어.',
      en: 'Sparks with electric chemistry early on, and once roles are aligned you build upward mobility faster than any ordinary couple.',
      id: 'Memancarkan chemistry kuat sejak awal, dan begitu pembagian peran selaras, kalian mengumpulkan aset jauh lebih cepat dari pasangan biasa.',
      ja: '最初は強い個性同士で火花が散りますが、役割分担が噛み合うと驚くほどのスピードで基盤を築く夫婦になります。',
    },
  },
};

const OCCUPATION_BY_ELEMENT = {
  Wood: {
    ko: '교육 · 브랜드 기획 · 건축/공간 디자인 · 바이오/출판 · 성장 전략 직군',
    en: 'Product & Brand Strategy · Education · Architecture & Design · Biotech / Publishing',
    id: 'Strategi Produk & Brand · Edukasi · Arsitektur & Desain Interior · Kesehatan / Kreatif',
    ja: 'ブランド企画・教育・建築／空間デザイン・バイオ／出版・事業開発職',
  },
  Fire: {
    ko: 'IT/AI 프로덕트 · 미디어/콘텐츠 디렉팅 · 전문 기술직 · 마케팅 총괄 · 외교/홍보 직군',
    en: 'AI & Software Engineering · Media Directing · Specialized Tech · Growth Leadership',
    id: 'Teknologi IT & AI · Media & Creative Directing · Engineering Spesialis · Marketing Lead',
    ja: 'IT／AI開発・メディア／コンテンツ制作・専門技術職・マーケティング統括',
  },
  Earth: {
    ko: '부동산/인프라 개발 · 금융/자산운용 · 공공기관/대기업 경영관리 · 프로젝트 총괄 직군',
    en: 'Real Estate & Asset Management · Corporate Finance · Public Institution / Operations Lead',
    id: 'Properti & Manajemen Aset · Corporate Finance · BUMN / Korporasi Multinasional · Operations Lead',
    ja: '不動産／都市開発・金融／資産運用・公共機関・大手企業の経営管理職',
  },
  Metal: {
    ko: '법조/회계/세무 전문직 · 의료/정밀공학 · 데이터/퀀트 재무 · 핵심 엔지니어링 직군',
    en: 'Law, CPA & Advisory · Healthcare / Medicine · Precision Engineering · Quant & Finance',
    id: 'Hukum, Akuntan Publik & Konsultan · Medis / Dokter · Engineering Presisi · Perbankan & Finansial',
    ja: '法曹／会計／税務専門職・医療・精密エンジニアリング・財務アナリスト',
  },
  Water: {
    ko: '글로벌 비즈니스/무역 · 연구개발(R&D) · 전략 컨설팅 · 플랫폼/지식재산 비즈니스 직군',
    en: 'Global Business & Cross-Border Trade · R&D Scientist · Strategy Consulting · IP Platform',
    id: 'Bisnis Internasional & Ekspor-Impor · Riset R&D · Konsultan Strategi · Founder Platform Digital',
    ja: 'グローバルビジネス／貿易・研究開発(R&D)・戦略コンサルティング・IP事業',
  },
};

const INCOME_TIERS = [
  {
    ko: '6,800만 ~ 8,800만 원대 (안정적 우상향 복리형)',
    en: '$95,000 ~ $122,000 / yr (Steady compounding trajectory)',
    id: 'Rp 360 juta ~ Rp 520 juta / thn (Pertumbuhan karier & aset stabil)',
    ja: '年収 720万〜920万円台（着実に右肩上がりで増える堅実型）',
    counterMetric: { ko: '연 7,800만+', en: '$108K+/yr', id: 'Rp 420Jt+/thn', ja: '年収820万+' },
  },
  {
    ko: '7,600만 ~ 9,800만 원대 (실속 저축·자산 축적형)',
    en: '$105,000 ~ $135,000 / yr (High-retention asset builder)',
    id: 'Rp 420 juta ~ Rp 600 juta / thn (Disiplin menabung & akumulasi aset)',
    ja: '年収 790万〜1,020万円台（貯蓄率が高く資産が残る実利型）',
    counterMetric: { ko: '연 8,700만+', en: '$120K+/yr', id: 'Rp 480Jt+/thn', ja: '年収900万+' },
  },
  {
    ko: '8,500만 ~ 1억 1,000만 원대 (전문성 기반 탄탄한 고소득)',
    en: '$115,000 ~ $145,000 / yr (Specialist high-earning tier)',
    id: 'Rp 480 juta ~ Rp 720 juta / thn (Penghasilan tinggi berbasis keahlian)',
    ja: '年収 850万〜1,150万円台（専門性に裏打ちされた高収入層）',
    counterMetric: { ko: '연 9,800만+', en: '$130K+/yr', id: 'Rp 560Jt+/thn', ja: '年収1,000万+' },
  },
  {
    ko: '9,500만 ~ 1억 2,800만 원대 (결혼 후 급상승하는 재록형)',
    en: '$128,000 ~ $165,000 / yr (Post-marriage wealth surge tier)',
    id: 'Rp 580 juta ~ Rp 860 juta / thn (Rezeki melesat pesat setelah menikah)',
    ja: '年収 960万〜1,280万円台（結婚を機にさらに伸びる財禄型）',
    counterMetric: { ko: '연 1.1억+', en: '$146K+/yr', id: 'Rp 680Jt+/thn', ja: '年収1,120万+' },
  },
  {
    ko: '1억 1,000만 ~ 1억 4,800만 원대 (상위 전문직·핵심 리더권)',
    en: '$142,000 ~ $188,000 / yr (Senior specialist & leadership tier)',
    id: 'Rp 720 juta ~ Rp 1,1 miliar / thn (Level spesialis senior & manajerial)',
    ja: '年収 1,120万〜1,480万円台（上位専門職・中核リーダー層）',
    counterMetric: { ko: '연 1.28억+', en: '$165K+/yr', id: 'Rp 850Jt+/thn', ja: '年収1,300万+' },
  },
  {
    ko: '1억 2,500만 ~ 1억 7,500만 원대 (근로·투자 복합 자산가형)',
    en: '$160,000 ~ $225,000 / yr (Dual salary + equity/asset portfolio)',
    id: 'Rp 900 juta ~ Rp 1,5 miliar / thn (Kombinasi penghasilan utama & portofolio aset)',
    ja: '年収 1,280万〜1,780万円台（本業＋資産運用が噛み合う複合資産型）',
    counterMetric: { ko: '연 1.5억+', en: '$192K+/yr', id: 'Rp 1,1M+/thn', ja: '年収1,520万+' },
  },
];

const PARTNER_SIGNAL_BY_ELEMENT = {
  Wood: {
    initials: { ko: '성씨 초성 ㄱ · ㅋ 계열', en: 'First Initial J · K · L', id: 'Inisial Nama A · K · R', ja: 'イニシャル K · M' },
    spot: {
      ko: '식물과 자연광이 드는 북카페 · 직무 세미나/클래스 · 지인이 부른 소규모 브런치 모임',
      en: 'Sunlit book-cafe lounge, professional workshop/class, or a small brunch hosted by a mutual friend',
      id: 'Kafe teduh bercahaya alami di Senopati atau Kemang, workshop kreatif, atau brunch santai bareng teman dekat',
      ja: '自然光の入るブックカフェ、学びや仕事のセミナー、知人を交えた少人数の食事会',
    },
  },
  Fire: {
    initials: { ko: '성씨 초성 ㄴ · ㄷ · ㄹ 계열', en: 'First Initial D · N · R', id: 'Inisial Nama D · N · Z', ja: 'イニシャル R · T' },
    spot: {
      ko: '활기찬 프로젝트 협업 자리 · 전시/공연/러닝 모임 · 친한 지인의 갑작스러운 합석 제안',
      en: 'Cross-team creative project, exhibition or running club, or an impromptu dinner invite from a close friend',
      id: 'Kolaborasi proyek kreatif, komunitas lari GBK/PIK atau pameran seni Bandung, serta ajakan makan malam dadakan sahabat',
      ja: '活気あるプロジェクト現場、展示会や趣味の集まり、親しい友人からの急な食事の誘い',
    },
  },
  Earth: {
    initials: { ko: '성씨 초성 ㅇ · ㅎ 계열', en: 'First Initial A · E · H', id: 'Inisial Nama F · H · S', ja: 'イニシャル A · Y' },
    spot: {
      ko: '오래 알고 지낸 신뢰할 수 있는 선후배·지인의 정식 소개 · 내 단골 생활권의 조용한 다이닝',
      en: 'A thoughtful 1-on-1 introduction from a long-trusted mentor/friend, or a quiet neighborhood dining spot',
      id: 'Perkenalan hangat dari sahabat atau senior tepercaya, atau restoran tenang kawasan Menteng & Surabaya',
      ja: '長く信頼している知人・先輩からの丁寧な紹介、または生活圏にある落ち着いたダイニング',
    },
  },
  Metal: {
    initials: { ko: '성씨 초성 ㅅ · ㅈ · ㅊ 계열', en: 'First Initial C · S · V', id: 'Inisial Nama B · C · V', ja: 'イニシャル S · N' },
    spot: {
      ko: '전문성이 오가는 업무 미팅/업계 행사 · 정돈된 도심 와인바·호텔 라운지 저녁 약속',
      en: 'Industry networking or client meeting, or an understated downtown wine bar / hotel lounge evening',
      id: 'Meeting profesional atau acara industri di kawasan SCBD/Sudirman, serta lounge hotel modern saat malam hari',
      ja: '専門性が交差する仕事関係・業界の集まり、または都心の洗練されたラウンジでの夜の席',
    },
  },
  Water: {
    initials: { ko: '성씨 초성 ㅁ · ㅂ · ㅍ 계열', en: 'First Initial B · M · W', id: 'Inisial Nama M · P · W', ja: 'イニシャル M · H' },
    spot: {
      ko: '여행지·출장 등 평소 동선을 벗어난 이동 구간 · 강변이나 물가 근처의 심야 다이닝 공간',
      en: 'While traveling or stepping outside your usual commute, or late-evening dining near water/riverside',
      id: 'Saat perjalanan dinas atau liburan ke Bali, maupun makan malam santai di tepi pantai / waterfront PIK',
      ja: '旅行や出張など日常の動線を離れた場所、または水辺・川沿いに近い夜のダイニング空間',
    },
  },
};

/* ============================================================================
   3. WEALTH PORTFOLIO 5-AXIS RADAR & 5-BAR RESPONSIBILITY GAUGE
   ============================================================================ */
function computeWealthRadarAndResponsibility(chart, yongsinProf, starMeta, stageKo, locale) {
  const w = computeWeightedElements(chart);
  const dStem = chart.pillars.day.stem.idx;
  const dBranch = chart.pillars.day.branch.idx;
  const hSeed = chart.pillars.hour ? chart.pillars.hour.stem.idx * 3 + chart.pillars.hour.branch.idx : 5;
  const yong = yongsinProf.yongsin;
  const hui = yongsinProf.huisin;

  // Spouse supplies complementary energy centered on Yongsin + Huisin + Spouse Element
  const boost = (el) => {
    let b = 52;
    if (el === yong) b += 24;
    else if (el === hui) b += 17;
    else if (el === starMeta.spouseElement) b += 15;
    // Complement what user lacks
    const userVal = w[el] || 0;
    if (userVal < 12) b += 11;
    else if (userVal < 22) b += 6;
    else if (userVal > 38) b -= 4;
    return b;
  };

  const clampScore = (v, min = 48, max = 96) => Math.max(min, Math.min(max, Math.round(v)));

  const realEstate = clampScore(boost('Earth') + (dBranch % 4) * 2 + (hSeed % 5));
  const equities = clampScore(boost('Fire') + ((dStem + 2) % 5) * 2 + (starMeta.dynamicScore * 4));
  const cashSavings = clampScore(boost('Metal') + (starMeta.properScore * 5) + ((dBranch + hSeed) % 6));
  const businessIp = clampScore(boost('Wood') + (starMeta.groups.식상 * 3.5) + ((dStem * 3) % 7));
  const stableAssets = clampScore(boost('Water') + (STAGE_VITALITY[stageKo] || 8) * 0.8 + ((hSeed * 2) % 6));

  const radarLabels = {
    ko: ['부동산', '주식·투자', '예적금', '사업·특허', '안정자산'],
    en: ['Real Estate', 'Equities', 'Cash Reserves', 'Business & IP', 'Safe Assets'],
    id: ['Properti', 'Saham & Investasi', 'Dana Tunai', 'Bisnis & IP', 'Aset Aman'],
    ja: ['不動産', '株式・投資', '預貯金', '事業・特許', '安定資産'],
  }[locale];

  const radarAxes = [
    { key: 'realEstate', label: radarLabels[0], score: realEstate },
    { key: 'equities', label: radarLabels[1], score: equities },
    { key: 'cashSavings', label: radarLabels[2], score: cashSavings },
    { key: 'businessIp', label: radarLabels[3], score: businessIp },
    { key: 'stableAssets', label: radarLabels[4], score: stableAssets },
  ];

  // 5-Bar Spouse Responsibility Scores (68..97)
  const harmonyMod = (starMeta.hasNatalPalaceHarmony ? 5 : 0) - (starMeta.hasNatalPalaceClash ? 3 : 0);
  const vit = STAGE_VITALITY[stageKo] || 9;

  const promiseScore = clampScore(76 + starMeta.properScore * 6 + harmonyMod + ((dStem + dBranch) % 7), 70, 97);
  const financeScore = clampScore(74 + (realEstate + cashSavings) * 0.11 + (starMeta.groups.재성 * 2.2) + (hSeed % 5) - 4, 69, 97);
  const familyScore = clampScore(75 + (starMeta.groups.인성 * 3.2) + vit * 0.65 + harmonyMod + (dBranch % 5), 71, 97);
  const conflictScore = clampScore(71 + (stableAssets * 0.14) + (starMeta.hasNatalPalaceWonjin ? -3 : 3) + ((dStem + hSeed) % 6), 68, 96);
  const emotionalScore = clampScore(73 + (starMeta.groups.식상 * 2.6) + (yong === 'Water' || yong === 'Wood' ? 5 : 3) + ((dBranch * 2 + hSeed) % 7), 70, 97);

  const respLabels = {
    ko: ['약속 이행', '경제 책임', '가정 우선', '갈등 해결', '정서 지지'],
    en: ['Commitment', 'Financial Duty', 'Family Priority', 'Conflict Care', 'Emotional Support'],
    id: ['Komitmen Janji', 'Tanggung Jawab Finansial', 'Prioritas Keluarga', 'Solusi Konflik', 'Dukungan Emosi'],
    ja: ['約束の履行', '経済的責任', '家庭最優先', '対話と解決力', '情緒的サポート'],
  }[locale];

  const responsibilityScores = [
    { key: 'promise', label: respLabels[0], score: promiseScore },
    { key: 'finance', label: respLabels[1], score: financeScore },
    { key: 'family', label: respLabels[2], score: familyScore },
    { key: 'conflict', label: respLabels[3], score: conflictScore },
    { key: 'emotional', label: respLabels[4], score: emotionalScore },
  ];

  return { radarAxes, responsibilityScores };
}

/* ============================================================================
   4. 2026-2030 MARRIAGE TIMING SCANNER & 3-YEAR CAUTION WAVE SCANNER
   ============================================================================ */
function computeMarriageAndCautionTimelines(chart, solarDate, gender, yongsinProf, starMeta, locale) {
  const dS = chart.pillars.day.stem.idx;
  const dB = chart.pillars.day.branch.idx;
  const mB = chart.pillars.month.branch.idx;
  const yB = chart.pillars.year.branch.idx;
  const hB = chart.pillars.hour ? chart.pillars.hour.branch.idx : null;

  const yong = yongsinProf.yongsin;
  const hui = yongsinProf.huisin;
  const gi = yongsinProf.gisin;
  const gwiinList = CHEONEUL_GWIIN[dS] || [];
  const hongyeom = HONGYEOM_BRANCH[dS];

  const yearlyCurve = [];
  for (const ap of ANNUAL_PILLARS_2026_2031.slice(0, 5)) {
    const aStem = STEMS[ap.stemIdx];
    const aBranch = BRANCHES[ap.branchIdx];
    const ageAtYear = ap.year - solarDate.year;

    let score = 54 + ((dS * 3 + dB * 5 + ap.year) % 7);
    const signals = [];

    // 1. Heavenly Stem Union with Day Master (천간합)
    if (Math.abs(ap.stemIdx - dS) === 5) {
      score += 19;
      signals.push({
        ko: `세운 천간합(${chart.pillars.day.stem.hanja}${aStem.hanja}合)`,
        en: `Heavenly Stem Union (${chart.pillars.day.stem.hanja}${aStem.hanja})`,
        id: `Harmoni Batang Langit (${chart.pillars.day.stem.hanja}${aStem.hanja})`,
        ja: `歳運干合(${chart.pillars.day.stem.hanja}${aStem.hanja}合)`,
      }[locale]);
    }

    // 2. Spouse Palace Six-Harmony or Trine (일지 육합 / 삼합)
    if (YUKHAP_MAP[ap.branchIdx] === dB) {
      score += 22;
      signals.push({
        ko: `배우자궁 육합(${chart.pillars.day.branch.hanja}${aBranch.hanja}合)`,
        en: `Spouse Palace Six-Harmony (${chart.pillars.day.branch.hanja}${aBranch.hanja})`,
        id: `Harmoni Enam Istana Pasangan (${chart.pillars.day.branch.hanja}${aBranch.hanja})`,
        ja: `配偶者宮支合(${chart.pillars.day.branch.hanja}${aBranch.hanja}合)`,
      }[locale]);
    } else if (ap.branchIdx !== dB && SAMHAP_PARTNERS[dB]?.includes(ap.branchIdx)) {
      score += 15;
      signals.push({
        ko: `배우자궁 삼합(${chart.pillars.day.branch.hanja}${aBranch.hanja}合)`,
        en: `Spouse Palace Trine (${chart.pillars.day.branch.hanja}${aBranch.hanja})`,
        id: `Harmoni Tiga Istana Pasangan (${chart.pillars.day.branch.hanja}${aBranch.hanja})`,
        ja: `配偶者宮三合(${chart.pillars.day.branch.hanja}${aBranch.hanja}合)`,
      }[locale]);
    }

    // 3. Spouse Star Arrival in Annual Stem or Branch
    if (aStem.element === starMeta.spouseElement || aBranch.element === starMeta.spouseElement) {
      score += 14;
      signals.push({
        ko: gender === 'male' ? '정재·편재 처성 유입' : '정관·편관 부성 유입',
        en: 'Spouse Star Transit Activation',
        id: 'Aktivasi Bintang Jodoh Tahunan',
        ja: gender === 'male' ? '妻星（財星）巡来' : '夫星（官星）巡来',
      }[locale]);
    }

    // 4. Yongsin / Huisin & Nobleman
    if (aStem.element === yong || aBranch.element === yong) score += 10;
    else if (aStem.element === hui || aBranch.element === hui) score += 6;
    if (gwiinList.includes(ap.branchIdx)) {
      score += 9;
      signals.push({ ko: '천을귀인 동행', en: 'Nobleman Star', id: 'Bintang Penolong Mulia', ja: '天乙貴人同行' }[locale]);
    }
    if (ap.branchIdx === hongyeom) score += 5;

    // 5. Month / Hour Pillar secondary resonance
    if (YUKHAP_MAP[ap.branchIdx] === mB) score += 6;
    if (hB !== null && YUKHAP_MAP[ap.branchIdx] === hB) score += 5;

    // 6. Age window realism & direct clash friction
    if (ageAtYear < 23) score -= 10;
    else if (ageAtYear >= 26 && ageAtYear <= 42) score += 4;

    let cautionWeight = 32 + ((ap.branchIdx * 7 + dB * 3) % 11);
    if (CHUNG_MAP[ap.branchIdx] === dB) {
      score -= 11;
      cautionWeight += 36;
    }
    if (WONJIN_MAP[ap.branchIdx] === dB) {
      score -= 5;
      cautionWeight += 22;
    }
    if (CHUNG_MAP[ap.branchIdx] === mB) {
      cautionWeight += 18;
    }
    if (hB !== null && CHUNG_MAP[ap.branchIdx] === hB) {
      cautionWeight += 10;
    }
    if (aStem.element === gi || aBranch.element === gi) {
      cautionWeight += 14;
    }

    const finalScore = Math.max(46, Math.min(98, Math.round(score)));
    const finalCaution = Math.max(28, Math.min(96, Math.round(cautionWeight)));

    yearlyCurve.push({
      year: ap.year,
      pillarKo: ap.ko,
      pillarHanja: ap.hanja,
      pillarEn: ap.en,
      stemIdx: ap.stemIdx,
      branchIdx: ap.branchIdx,
      marriageScore: finalScore,
      cautionScore: finalCaution,
      primarySignal: signals[0] || ({
        ko: `${ELEMENT_META[aBranch.element].ko}(${aBranch.hanja}) 혼인 기류 상승`,
        en: `${aBranch.hanja} Marriage Flow Alignment`,
        id: `Alur Jodoh ${aBranch.hanja}`,
        ja: `${aBranch.hanja}の婚姻気流上昇`,
      }[locale]),
    });
  }

  // Pick Optimal Marriage Year (2026..2030)
  let bestYearObj = yearlyCurve[0];
  for (const yObj of yearlyCurve) {
    if (yObj.marriageScore > bestYearObj.marriageScore) bestYearObj = yObj;
  }

  // Scan 12 Solar Months (1..12) inside bestYearObj to find peak marriage month
  // Solar month m (1..12): Feb(2)=In(2), Mar(3)=Myo(3)... Dec(12)=Ja(0), Jan(1)=Chuk(1)
  let bestMonth = 10;
  let bestMonthScore = -999;
  for (let calMonth = 2; calMonth <= 12; calMonth++) {
    const mOrd = calMonth - 2; // 0=In(Feb) .. 10=Ja(Dec)
    const mBranchIdx = (mOrd + 2) % 12;
    const mStemIdx = (((bestYearObj.stemIdx % 5) * 2 + 2) + mOrd) % 10;
    let mScore = 20;
    if (YUKHAP_MAP[mBranchIdx] === dB) mScore += 28;
    else if (mBranchIdx !== dB && SAMHAP_PARTNERS[dB]?.includes(mBranchIdx)) mScore += 19;
    if (Math.abs(mStemIdx - dS) === 5) mScore += 20;
    if (STEMS[mStemIdx].element === starMeta.spouseElement || BRANCHES[mBranchIdx].element === starMeta.spouseElement) mScore += 14;
    if (STEMS[mStemIdx].element === yong || BRANCHES[mBranchIdx].element === yong) mScore += 11;
    if (gwiinList.includes(mBranchIdx)) mScore += 9;
    if (CHUNG_MAP[mBranchIdx] === dB) mScore -= 24;
    if (hB !== null && YUKHAP_MAP[mBranchIdx] === hB) mScore += 7;

    if (mScore > bestMonthScore) {
      bestMonthScore = mScore;
      bestMonth = calMonth;
    }
  }

  // Pick Caution Peak Year & Month across 2026..2028 (3-Year Caution Wave)
  const cautionWave3Yr = yearlyCurve.slice(0, 3).map((y) => ({
    year: y.year,
    pillarKo: y.pillarKo,
    pillarHanja: y.pillarHanja,
    cautionScore: y.cautionScore,
  }));

  let peakCautionYearObj = cautionWave3Yr[0];
  for (const cObj of cautionWave3Yr) {
    if (cObj.cautionScore > peakCautionYearObj.cautionScore) peakCautionYearObj = cObj;
  }

  const cYearFull = yearlyCurve.find((y) => y.year === peakCautionYearObj.year) || yearlyCurve[0];
  let cautionMonth = 5;
  let worstMonthVal = -999;
  for (let calMonth = 1; calMonth <= 12; calMonth++) {
    const mOrd = calMonth === 1 ? 11 : calMonth - 2;
    const mBranchIdx = (mOrd + 2) % 12;
    const mStemIdx = (((cYearFull.stemIdx % 5) * 2 + 2) + mOrd) % 10;
    let cVal = 15 + ((calMonth + dB) % 4);
    if (CHUNG_MAP[mBranchIdx] === dB) cVal += 34;
    if (WONJIN_MAP[mBranchIdx] === dB) cVal += 21;
    if (HYEONG_MAP[mBranchIdx] === dB && mBranchIdx !== dB) cVal += 16;
    if (CHUNG_MAP[mBranchIdx] === mB) cVal += 15;
    if (STEMS[mStemIdx].element === gi || BRANCHES[mBranchIdx].element === gi) cVal += 13;
    if (hB !== null && CHUNG_MAP[mBranchIdx] === hB) cVal += 9;
    // Ensure caution year-month never collides identically with optimal marriage year-month
    if (cYearFull.year === bestYearObj.year && calMonth === bestMonth) cVal -= 60;

    if (cVal > worstMonthVal) {
      worstMonthVal = cVal;
      cautionMonth = calMonth;
    }
  }

  const formatYM = (yr, mo) => {
    if (locale === 'ko') return `${yr}년 ${mo}월`;
    if (locale === 'ja') return `${yr}年${mo}月`;
    return `${MONTH_NAMES[locale][mo - 1]} ${yr}`;
  };

  // Meeting lead-up window (approx 5..8 months prior to commitment peak)
  const meetDate = new Date(Date.UTC(bestYearObj.year, bestMonth - 1 - (5 + (dB % 4)), 1));
  const meetYear = meetDate.getUTCFullYear();
  const meetMonth = meetDate.getUTCMonth() + 1;

  return {
    yearlyCurve,
    optimalYear: bestYearObj.year,
    optimalMonth: bestMonth,
    optimalMarriageYearMonth: formatYM(bestYearObj.year, bestMonth),
    optimalTrigger: bestYearObj.primarySignal,
    meetingWindowLabel: formatYM(meetYear, meetMonth),
    cautionWave3Yr,
    cautionYear: cYearFull.year,
    cautionMonth,
    cautionYearMonth: formatYM(cYearFull.year, cautionMonth),
  };
}

/* ============================================================================
   5. 6 PASSING LOVERS BEFORE MARRIAGE (3D Carousel Cards)
   ============================================================================ */
function buildPassingLovers(chart, gender, yongsinProf, starMeta, locale) {
  const dB = chart.pillars.day.branch.idx;
  const mB = chart.pillars.month.branch.idx;
  const clashBranch = BRANCHES[CHUNG_MAP[dB]];
  const wonjinBranch = BRANCHES[WONJIN_MAP[dB]];
  const monthClashBranch = BRANCHES[CHUNG_MAP[mB]];
  const gisinMeta = ELEMENT_META[yongsinProf.gisin];

  const maleImgs = [
    '/assets/sera/spouse_male.jpg',
    '/assets/yongyong/marriage_spouse_male.png',
    '/assets/sera/spouse_male.jpg',
    '/assets/yongyong/marriage_spouse_male.png',
    '/assets/sera/spouse_male.jpg',
    '/assets/yongyong/marriage_spouse_male.png',
  ];
  const femaleImgs = [
    '/assets/sera/spouse_female.jpg',
    '/assets/yongyong/marriage_spouse_female.png',
    '/assets/sera/spouse_female.jpg',
    '/assets/yongyong/marriage_spouse_female.png',
    '/assets/sera/spouse_female.jpg',
    '/assets/yongyong/marriage_spouse_female.png',
  ];
  const portraits = gender === 'male' ? femaleImgs : maleImgs;

  const cards = [
    // Card 1: Direct Spouse-Palace Clash (일지 육충)
    {
      idx: 1,
      portrait: portraits[0],
      badge: {
        ko: `배우자궁 정면충(${clashBranch.hanja}沖) 인연`,
        en: `Spouse-Palace Clash (${clashBranch.hanja})`,
        id: `Benturan Istana Pasangan (${clashBranch.hanja})`,
        ja: `配偶者宮冲(${clashBranch.hanja}沖)の縁`,
      }[locale],
      ageDiff: {
        ko: dB % 2 === 0 ? '동갑 ~ 1살 차이' : '2살 연상',
        en: dB % 2 === 0 ? 'Same age to 1 yr gap' : '2 years older',
        id: dB % 2 === 0 ? 'Seumuran ~ beda 1 tahun' : '2 tahun lebih tua',
        ja: dB % 2 === 0 ? '同い年〜1歳差' : '2歳年上',
      }[locale],
      whyItFails: {
        ko: `첫눈에 강한 자석처럼 끌리지만 네 일지(${chart.pillars.day.branch.hanja})와 정면으로 부딪혀, 사소한 연락 템포 차이에도 자존심 싸움으로 번지는 인연이야.`,
        en: `Electric first-sight chemistry, yet clashes head-on with your ${chart.pillars.day.branch.hanja} Spouse Palace so minor texting delays escalate into pride battles.`,
        id: `Tarikan pandangan pertamanya kuat banget, tapi berbenturan langsung dengan Istana Pasangan ${chart.pillars.day.branch.hanja} sehingga selisih tempo chat kecil saja gampang memicu adu gengsi.`,
        ja: `一目で強烈に惹かれ合いますが、あなたの日支(${chart.pillars.day.branch.hanja})と正面衝突するため、連絡のテンポ違いから意地の張り合いになりやすい相手です。`,
      }[locale],
      jobVibe: {
        ko: '트렌디한 영업 · 스타트업 · 외부 미팅과 이동이 잦은 역동적 직군',
        en: 'Fast-paced sales, startup founder/ops, or constant travel schedule',
        id: 'Sales cepat, startup dinamis, atau pekerjaan yang sering dinas luar kota',
        ja: 'トレンド系営業・スタートアップ・外出や移動が多いアクティブ職',
      }[locale],
      incomeStyle: {
        ko: '수입 편차가 크고 기분에 따른 과시성 지출이 잦은 스타일',
        en: 'Volatile cashflow paired with impulsive status spending',
        id: 'Arus kas naik-turun drastis dengan pengeluaran impulsif demi gengsi',
        ja: '収入の波が大きく、気分による見栄の出費が増えやすいタイプ',
      }[locale],
      redFlagSignal: {
        ko: '다툰 직후 대화를 피하고 연락을 반나절 이상 끊어버리는 습관',
        en: 'Stonewalling for half a day or longer right after an argument',
        id: 'Kebiasaan silent treatment lebih dari setengah hari tiap habis berdebat',
        ja: '口論の直後に対話を避け、半日以上連絡を途絶えさせる癖',
      }[locale],
    },
    // Card 2: Wonjin Emotional Misread (원진살)
    {
      idx: 2,
      portrait: portraits[1],
      badge: {
        ko: `감정 엇박자 원진(${wonjinBranch.hanja}怨嗔) 인연`,
        en: `Wonjin Misread (${wonjinBranch.hanja})`,
        id: `Salah Paham Halus (${wonjinBranch.hanja})`,
        ja: `すれ違い怨嗔(${wonjinBranch.hanja})の縁`,
      }[locale],
      ageDiff: {
        ko: '1~3살 연하 또는 감수성 예민한 또래',
        en: '1 to 3 years younger (emotionally sensitive)',
        id: '1 sampai 3 tahun lebih muda (perasaan sensitif)',
        ja: '1〜3歳年下（または感受性の強い同世代）',
      }[locale],
      whyItFails: {
        ko: '서로 좋아하면서도 표현 방식이 어긋나, 배려라고 한 말이 서운함으로 쌓이다가 어느 날 조용히 지쳐 끝나는 인연이야.',
        en: 'Mutual affection is real, yet reassurance styles mistranslate so well-meant care quietly piles up as unspoken resentment.',
        id: 'Rasa sayangnya tulus, tapi cara mengekspresikannya sering nggak sinkron sehingga niat peduli malah menumpuk jadi rasa kecewa terpendam.',
        ja: '互いに好きなのに愛情表現の翻訳がずれ、良かれと思った言葉が寂しさとして蓄積して静かに消耗するご縁です。',
      }[locale],
      jobVibe: {
        ko: '디자인 · 예술 · 야간 작업이나 프리랜서 등 생활 패턴이 불규칙한 직군',
        en: 'Creative studio, freelance, or irregular late-night work hours',
        id: 'Studio kreatif, freelancer, atau jam kerja malam yang tidak menentu',
        ja: 'デザイン・芸術・フリーランスなど生活リズムが不規則な職種',
      }[locale],
      incomeStyle: {
        ko: '취향 소비에는 관대하지만 결혼 자금 구체화에는 모호한 태도',
        en: 'Generous on hobbies and aesthetics, vague on concrete marriage savings',
        id: 'Royal untuk hobi dan gaya hidup, tapi selalu mengambang soal tabungan nikah',
        ja: '趣味や美意識への出費は惜しまない一方、結婚資金の計画は曖昧',
      }[locale],
      redFlagSignal: {
        ko: '미래 계획을 물으면 "지금 좋으면 됐지"라며 확답을 미루는 패턴',
        en: 'Deflecting timeline talks with "why ruin the present moment?"',
        id: 'Selalu mengelak bahasan masa depan dengan alasan jalani dulu saja',
        ja: '将来の話を振ると「今が楽しければいいじゃない」と確答を避ける態度',
      }[locale],
    },
    // Card 3: Gisin Draining Energy (기신 과다형)
    {
      idx: 3,
      portrait: portraits[2],
      badge: {
        ko: `${gisinMeta.ko}(${gisinMeta.hanja}) 기운 과부하 인연`,
        en: `Excess ${gisinMeta.en} (${gisinMeta.hanja}) Drain`,
        id: `Kelebihan Elemen ${gisinMeta.id} (${gisinMeta.hanja})`,
        ja: `${gisinMeta.ja}(${gisinMeta.hanja})過多の消耗縁`,
      }[locale],
      ageDiff: {
        ko: '3~5살 연상',
        en: '3 to 5 years older',
        id: '3 sampai 5 tahun lebih tua',
        ja: '3〜5歳年上',
      }[locale],
      whyItFails: {
        ko: `초반엔 의지할 수 있을 것처럼 보이지만 시간이 갈수록 네 기신(${gisinMeta.hanja}) 에너지를 자극해 네가 일방적으로 맞춰 주며 자존감이 깎이는 관계야.`,
        en: `Appears dependable early on, yet amplifies your draining ${gisinMeta.en} element until you find yourself walking on eggshells.`,
        id: `Di awal tampak dewasa dan bisa diandalkan, tapi makin lama memicu elemen penguras ${gisinMeta.id} yang bikin kamu terus mengalah sendiri.`,
        ja: `最初は頼れそうに見えますが、次第にあなたの忌神(${gisinMeta.hanja})を刺激し、あなたばかりが気を遣って自尊心を削られる関係です。`,
      }[locale],
      jobVibe: {
        ko: '위계가 강한 보수적 조직 · 자기 방식과 고집이 확고한 관리자형',
        en: 'Rigid corporate hierarchy or an unbending managerial personality',
        id: 'Korporasi hierarkis kaku atau tipe manajerial yang keras kepala',
        ja: '上下関係の強い保守的組織・自分のやり方を曲げない管理職タイプ',
      }[locale],
      incomeStyle: {
        ko: '소득은 안정적이나 경제권을 통제하려 들거나 인색한 면모',
        en: 'Stable paycheck paired with controlling or score-keeping finances',
        id: 'Penghasilan stabil tapi cenderung hitung-hitungan dan suka mengontrol uang',
        ja: '収入は安定しているものの、お金の主導権で相手を縛ろうとする傾向',
      }[locale],
      redFlagSignal: {
        ko: '조언이라는 이름으로 네 커리어와 인간관계를 은근히 평가절하할 때',
        en: 'Disguising subtle belittling of your career or friends as "advice"',
        id: 'Meremehkan karier atau lingkaran pertemananmu dengan dalih memberi saran',
        ja: '助言を装いながらあなたの仕事や友人関係をさりげなく見下す言動',
      }[locale],
    },
    // Card 4: Peach-Blossom Spotlight Burnout (도화 단기 과열형)
    {
      idx: 4,
      portrait: portraits[3],
      badge: {
        ko: '도화 스파크 단기 과열 인연',
        en: 'Peach-Blossom Flash Burn',
        id: 'Percikan Dohwa Sesaat',
        ja: '桃花スパーク短期過熱の縁',
      }[locale],
      ageDiff: {
        ko: '동갑 ~ 2살 연하',
        en: 'Same age to 2 years younger',
        id: 'Seumuran sampai 2 tahun lebih muda',
        ja: '同い年〜2歳年下',
      }[locale],
      whyItFails: {
        ko: '외모와 말솜씨가 화려해 한 달 만에 급속도로 가까워지지만, 설렘이 일상으로 넘어가는 100일 전후에 책임감 바닥이 드러나는 인연이야.',
        en: 'Dazzling charm accelerates intimacy within weeks, yet responsibility evaporates around the 100-day mark once routine sets in.',
        id: 'Visual dan gaya bicaranya memikat sehingga cepat dekat dalam hitungan minggu, tapi komitmennya langsung luntur begitu lewat 3 bulan.',
        ja: '容姿と会話センスが華やかで急速に距離が縮まりますが、日常に入る3ヶ月前後で責任感の薄さが露呈するタイプです。',
      }[locale],
      jobVibe: {
        ko: '패션 · 뷰티 · 인플루언서 · 사교 모임 중심의 화려한 대면 직군',
        en: 'Fashion, hospitality, social media, or high-visibility nightlife network',
        id: 'Fashion, lifestyle, kreator sosmed, atau pergaulan nightlife yang glamor',
        ja: 'ファッション・美容・接客・華やかな人脈が集まる対人職',
      }[locale],
      incomeStyle: {
        ko: '겉으로 보이는 라이프스타일 대비 실제 순자산은 얇은 편',
        en: 'Polished luxury lifestyle masking thin actual net savings',
        id: 'Gaya hidup tampak mewah di luar padahal tabungan bersih aslinya tipis',
        ja: '華やかな生活ぶりの割に、実際の純資産や蓄えが薄い傾向',
      }[locale],
      redFlagSignal: {
        ko: '이성 지인과의 경계가 모호하고 휴대폰 알림에 유독 방어적일 때',
        en: 'Blurry boundaries with opposite-sex friends and guarded phone habits',
        id: 'Batasan kabur dengan teman lawan jenis dan sangat defensif soal layar HP',
        ja: '異性の知人との境界線が曖昧で、スマホの通知に過剰に敏感なとき',
      }[locale],
    },
    // Card 5: Social-Palace Clash (월지 충돌 · 환경 불일치형)
    {
      idx: 5,
      portrait: portraits[4],
      badge: {
        ko: `가치관·집안 환경 충(${monthClashBranch.hanja}沖) 인연`,
        en: `Family & Lifestyle Clash (${monthClashBranch.hanja})`,
        id: `Benturan Nilai Keluarga (${monthClashBranch.hanja})`,
        ja: `環境・価値観冲(${monthClashBranch.hanja})の縁`,
      }[locale],
      ageDiff: {
        ko: '2~4살 연상',
        en: '2 to 4 years older',
        id: '2 sampai 4 tahun lebih tua',
        ja: '2〜4歳年上',
      }[locale],
      whyItFails: {
        ko: `단둘이 연애할 땐 무난하지만 결혼 이야기가 나오는 순간 양가 분위기·거주지·일과 가정의 우선순위에서 월지(${chart.pillars.month.branch.hanja}) 충돌이 터지는 인연이야.`,
        en: `Smooth while casually dating, yet marriage talks immediately trigger a Month-Branch (${chart.pillars.month.branch.hanja}) clash over family expectations and location.`,
        id: `Saat pacaran berdua terasa aman, tapi begitu masuk pembicaraan nikah langsung muncul benturan ekspektasi keluarga besar dan domisili.`,
        ja: `恋人同士の間は穏やかでも、結婚話が出た途端に両家の価値観や住まい・仕事の優先順位で月支(${chart.pillars.month.branch.hanja})の衝突が起きる縁です。`,
      }[locale],
      jobVibe: {
        ko: '가업 승계 · 지방/해외 순환 근무 · 가족 밀착도가 매우 높은 환경',
        en: 'Family business succession or frequent regional/overseas relocations',
        id: 'Penerus bisnis keluarga atau karier dengan mutasi luar pulau berkala',
        ja: '家業継承・転勤族・実家との結びつきが極端に強い環境',
      }[locale],
      incomeStyle: {
        ko: '기반 자산은 있으나 의사결정권이 본인이 아닌 집안에 묶여 있음',
        en: 'Solid family backing, yet financial decisions remain tied to parents',
        id: 'Punya aset keluarga cukup kuat, tapi keputusan finansial masih disetir orang tua',
        ja: '資産基盤はあるものの、最終決定権が本人ではなく実家に握られている',
      }[locale],
      redFlagSignal: {
        ko: '두 사람의 중요한 결정을 항상 제3자나 부모님 의견 뒤에 숨길 때',
        en: 'Deferring every couple decision behind parents or third-party opinions',
        id: 'Selalu berlindung di balik pendapat keluarga ketimbang kesepakatan berdua',
        ja: '二人の重要な決断をいつも親や周囲の意見の後ろに隠すとき',
      }[locale],
    },
    // Card 6: Wrong-Season Karmic Mirror (시기 미스매치 인연)
    {
      idx: 6,
      portrait: portraits[5],
      badge: {
        ko: '혼기 교차 전 미완의 거울 인연',
        en: 'Pre-Window Timing Mismatch',
        id: 'Cinta Singgah Sebelum Waktunya',
        ja: '婚期到来前のすれ違い鏡縁',
      }[locale],
      ageDiff: {
        ko: '동갑 ~ 1~2살 연상',
        en: 'Same age to 2 years older',
        id: 'Seumuran sampai 2 tahun lebih tua',
        ja: '同い年〜2歳年上',
      }[locale],
      whyItFails: {
        ko: '나쁜 사람은 아니지만 서로 인생의 준비 속도가 달라, 네 진짜 배우자 기준이 무엇인지 또렷하게 깨닫게 해 주고 졸업하는 성장형 인연이야.',
        en: 'Not a bad soul, simply on mismatched life clocks; enters to clarify what you truly need in a life partner before gracefully closing.',
        id: 'Orangnya baik, hanya saja jam kesiapan hidup kalian belum sinkron; hadir untuk memperjelas kriteria pasangan hidup sejati yang benar-benar kamu butuhkan.',
        ja: '決して悪い人ではありませんが人生の準備段階が異なり、本当に選ぶべき伴侶の基準を教えて卒業していく成長のご縁です。',
      }[locale],
      jobVibe: {
        ko: '이직 준비기 · 학위/자격 과정 중이거나 커리어 전환기에 놓인 직군',
        en: 'Mid-career pivot, graduate credentialing, or major transition phase',
        id: 'Sedang fase transisi pindah karier atau menyelesaikan studi lanjutan',
        ja: '転職準備・資格や学位の取得中などキャリア転換期にある職種',
      }[locale],
      incomeStyle: {
        ko: '미래 잠재력은 있으나 당장 결혼 책임을 지기엔 현금흐름이 빠듯한 시기',
        en: 'Long-term upside, yet current cashflow is too stretched for marriage commitments',
        id: 'Potensi masa depannya bagus, tapi arus kas saat ini belum siap memikul pernikahan',
        ja: '将来性はあるものの、現時点では結婚生活を背負う余裕が足りない時期',
      }[locale],
      redFlagSignal: {
        ko: '"내가 자리 잡을 때까지만 기다려 줘"라는 기약 없는 유예가 반복될 때',
        en: 'Repeated open-ended asks to "wait until I figure everything out"',
        id: 'Berulang kali meminta kamu menunggu sampai mapan tanpa kepastian waktu',
        ja: '「落ち着くまで待ってほしい」と期限のない先延ばしが繰り返されるとき',
      }[locale],
    },
  ];

  // Rotate card order deterministically by (dayStem + dayBranch) so different charts feature their #1 primary passing-lover risk up front!
  const shift = (chart.pillars.day.stem.idx + dB) % 6;
  return cards.slice(shift).concat(cards.slice(0, shift)).map((c, i) => ({
    ...c,
    orderLabel: `0${i + 1}`,
  }));
}

/* ============================================================================
   6. NATAL MARRIAGE TEXTS, CAUTION PRESCRIPTION & STEP 5 QUESTION SOLVER
   ============================================================================ */
const DAY_MASTER_MARRIAGE_CORE = [
  // 0: 갑(甲)
  {
    ko: '갑목(甲木) 일간인 너는 사랑에서도 구부러진 타협을 못하는 곧은 나무야. 외로워서 아무나 만나는 법이 없고, 내가 진심으로 존경할 수 있는 성실함과 자기 주관이 있는 사람에게만 마음의 뿌리를 내려.',
    en: 'As a Gap-Wood (甲木) Day Master, you stand tall and refuse crooked compromises in love. Loneliness never makes you settle; you only root deeply with someone whose integrity you genuinely respect.',
    id: 'Sebagai pemilik Pilar Hari Gap-Kayu (甲木), kamu berprinsip teguh dan tidak akan menikah hanya karena kesepian. Hatimu baru benar-benar berlabuh pada sosok berintegritas yang tulus kamu kagumi.',
    ja: '甲木（きのえ）の日干を持つあなたは、恋愛でも妥協を嫌うまっすぐな大樹です。寂しさだけで誰かと結ばれることはなく、心から尊敬できる誠実な相手にだけ深く根を下ろします。',
  },
  // 1: 을(乙)
  {
    ko: '을목(乙木) 일간인 너는 부드러워 보여도 속에는 누구보다 질긴 생명력과 애착의 깊이를 품고 있어. 다정한 말 한마디보다 내 감정의 결을 끝까지 지켜주는 정서적 안정감이 결혼의 절대 조건이야.',
    en: 'As an Eul-Wood (乙木) Day Master, gentle grace conceals remarkable resilience. More than grand gestures, consistent emotional steadiness is the non-negotiable foundation of your marriage.',
    id: 'Sebagai pemilik Pilar Hari Eul-Kayu (乙木), kelembutan luarmu menyimpan daya tahan luar biasa. Ketenangan dan konsistensi emosional adalah fondasi mutlak pernikahan bahagiamu.',
    ja: '乙木（きのと）の日干を持つあなたは、柔らかな印象の奥に強い芯と深い愛情を秘めています。派手な言葉より、心の機微をずっと守り続けてくれる情緒的安定こそが結婚の絶対条件です。',
  },
  // 2: 병(丙)
  {
    ko: '병화(丙火) 일간인 너는 숨김없이 투명하고 따뜻한 태양 같은 에너지를 지녔어. 계산적이거나 속을 알 수 없는 사람과 결혼하면 빛이 바래고, 대화가 맑고 뒤끝 없는 사람과 만날 때 평생 화목한 가정을 이뤄.',
    en: 'As a Byeong-Fire (丙火) Day Master, your warmth is radiant and transparent. Secretive, calculating partners dim your light; an open-hearted communicator builds a joyful lifelong home with you.',
    id: 'Sebagai pemilik Pilar Hari Byeong-Api (丙火), energimu hangat dan transparan seperti matahari. Pasangan yang terbuka tanpa drama tersembunyi akan membangun rumah tangga paling bahagia bersamamu.',
    ja: '丙火（ひのえ）の日干を持つあなたは、裏表のない太陽のような温かさの持ち主。駆け引きの多い相手ではなく、対話が明快で誠実な伴侶と結ばれることで生涯明るい家庭を築けます。',
  },
  // 3: 정(丁)
  {
    ko: '정화(丁火) 일간인 너는 조용히 타오르지만 한 번 품은 사람은 끝까지 데워주는 깊은 촛불이야. 겉치레 스펙보다 단둘이 있을 때의 눈빛과 배려의 밀도가 맞아야 비로소 결혼 결심이 서는 명식이야.',
    en: 'As a Jeong-Fire (丁火) Day Master, you burn like an enduring midnight flame. Surface credentials mean little unless private eye-to-eye tenderness and attentiveness align completely.',
    id: 'Sebagai pemilik Pilar Hari Jeong-Api (丁火), ketulusanmu hangat dan mendalam. Status di atas kertas tidak berarti tanpa ketulusan tatapan mata serta kepekaan halus saat kalian sedang berdua.',
    ja: '丁火（ひのと）の日干を持つあなたは、静かに燃え続け大切な人を温め抜く灯火の気質。表面的な条件以上に、二人きりのときの眼差しと思いやりが重なって初めて結婚を決意する命式です。',
  },
  // 4: 무(戊)
  {
    ko: '무토(戊土) 일간인 너는 쉽게 흔들리지 않는 큰 산처럼 배우자에게 깊은 신뢰감을 주는 명식이야. 그만큼 내 무게에 기대기만 하는 사람보다 내 묵묵함을 알아주고 먼저 다독여 줄 줄 아는 사람을 만나야 해.',
    en: 'As a Mu-Earth (戊土) Day Master, you anchor relationships like a mountain. Avoid partners who merely lean on your strength without reciprocating; marry the one who notices your quiet effort first.',
    id: 'Sebagai pemilik Pilar Hari Mu-Tanah (戊土), kamu menjadi jangkar ketenangan dalam hubungan. Pilihlah pasangan yang peka menghargai perjuangan diammu, bukan yang cuma numpang bersandar.',
    ja: '戊土（つちのえ）の日干を持つあなたは、揺るがない山のように相手へ安心感を与える命式。だからこそ甘えきりの相手ではなく、あなたの静かな頑張りを最初に労わってくれる伴侶を選ぶべきです。',
  },
  // 5: 기(己)
  {
    ko: '기토(己土) 일간인 너는 상대를 세심하게 키워내고 보듬는 비옥한 정원 같은 결혼운을 타고났어. 생활 감각과 약속이 분명한 사람을 만나면 결혼 후 재물운과 가정운이 동시에 두 배로 피어나는 구조야.',
    en: 'As a Gi-Earth (己土) Day Master, your nurturing wisdom turns a household into a thriving garden. Paired with a financially reliable spouse, both wealth and domestic joy double after marriage.',
    id: 'Sebagai pemilik Pilar Hari Gi-Tanah (己土), kasih sayangmu menumbuhkan rumah tangga layaknya taman subur. Bersama pasangan yang disiplin, rezeki dan keharmonisan keluarga mekar dua kali lipat.',
    ja: '己土（つちのと）の日干を持つあなたは、パートナーを細やかに育み支える豊かな大地の結婚運。生活感覚と約束が確かな相手と結ばれると、結婚後に財運と家庭運が同時に花開きます。',
  },
  // 6: 경(庚)
  {
    ko: '경금(庚金) 일간인 너는 의리와 결단이 분명해 애매한 썸이나 기만적인 관계를 가장 경멸해. 말과 행동의 오차가 없고 자기 분야에서 실력이 검증된 배우자를 만날 때 가장 멋지고 단단한 부부가 돼.',
    en: 'As a Gyeong-Metal (庚金) Day Master, loyalty and clarity define your code. You despise ambiguity and build an unbreakable marriage with someone whose competence and word match 100%.',
    id: 'Sebagai pemilik Pilar Hari Gyeong-Logam (庚金), kamu menjunjung tinggi kesetiaan dan kejelasan sikap. Pernikahanmu paling kokoh bersama sosok kompeten yang ucapan dan tindakannya 100% selaras.',
    ja: '庚金（かのえ）の日干を持つあなたは、義理と決断力が明快で曖昧な関係を最も嫌います。言行が一致し、自分の分野で実力を備えた相手と結ばれることで最強の夫婦となります。',
  },
  // 7: 신(辛)
  {
    ko: '신금(辛金) 일간인 너는 세공된 보석처럼 기준이 정교하고 미적·정서적 결벽에 가까운 섬세함이 있어. 아무리 조건이 좋아도 무례하거나 거친 사람과는 못 살고, 나를 귀하게 대접할 줄 아는 품격 있는 배우자가 점지돼 있어.',
    en: 'As a Sin-Metal (辛金) Day Master, like a cut diamond your standards are uncompromisingly refined. Crude energy repels you; your chart reserves marriage for someone of genuine grace who cherishes you.',
    id: 'Sebagai pemilik Pilar Hari Sin-Logam (辛金), standar dan seleramu sehalus permata murni. Kamu ditakdirkan menikah dengan pasangan beretika lembut yang benar-benar memuliakan dirimu.',
    ja: '辛金（かのと）の日干を持つあなたは、磨かれた宝石のように繊細で高い美意識を備えています。どれほど条件が良くても無礼な人とは暮らせず、あなたを大切に扱う品格ある伴侶が定められています。',
  },
  // 8: 임(壬)
  {
    ko: '임수(壬水) 일간인 너는 깊은 바다처럼 포용력과 스케일이 커서 좁은 통제 속에 갇히면 숨이 막히는 사주야. 내 자유로운 사고와 비전을 존중하면서도 현실의 둑을 든든히 잡아주는 지혜로운 배우자와 백년해로해.',
    en: 'As an Im-Water (壬水) Day Master, your ocean-wide mind suffocates under petty control. Long-term bliss arrives with a wise partner who respects your freedom while providing a steady harbor.',
    id: 'Sebagai pemilik Pilar Hari Im-Air (壬水), wawasanmu seluas samudra dan tidak cocok dikekang secara sempit. Kebahagiaan langgeng hadir bersama pasangan bijak yang menjadi pelabuhan tenangmu.',
    ja: '壬水（みずのえ）の日干を持つあなたは、大海のような包容力とスケールを持つ命式。細かい束縛をせず、あなたの自由な発想を尊重しながら現実の堤防となってくれる賢明な伴侶と長く栄えます。',
  },
  // 9: 계(癸)
  {
    ko: '계수(癸水) 일간인 너는 새벽 안개비처럼 직관력이 예리하고 상대의 숨은 진심까지 단번에 읽어내. 겉만 번지르르한 사람에겐 절대 속지 않으며, 속이 깊고 다정한 온기를 지닌 사람과 가장 밀도 높은 부부 인연을 맺어.',
    en: 'As a Gye-Water (癸水) Day Master, your intuition sees straight through hollow charm. You form an extraordinary lifelong bond with a partner of quiet emotional depth and enduring warmth.',
    id: 'Sebagai pemilik Pilar Hari Gye-Air (癸水), intuisi tajammu langsung menembus kepura-puraan. Kamu membangun ikatan pernikahan mendalam bersama sosok berhati tulus dan hangat.',
    ja: '癸水（みずのと）の日干を持つあなたは、朝霧の雫のように直感が鋭く相手の本質を見抜きます。表面だけの華やかさには惑わされず、懐が深く温かい人と最も濃密な夫婦縁を結びます。',
  },
];

function buildNatalMarriageAnalysis(chart, spousePalaceTenGod, yongsinProf, starMeta, locale) {
  const dmIdx = chart.pillars.day.stem.idx;
  const dBranch = chart.pillars.day.branch;
  const tgLabel = TEN_GOD_I18N[spousePalaceTenGod][locale];
  const yongMeta = ELEMENT_META[yongsinProf.yongsin];
  const huiMeta = ELEMENT_META[yongsinProf.huisin];
  const giMeta = ELEMENT_META[yongsinProf.gisin];

  const coreBase = DAY_MASTER_MARRIAGE_CORE[dmIdx][locale];
  const palaceAddon = {
    ko: ` 특히 네 배우자궁(일지)에는 ${dBranch.ko}(${dBranch.hanja}) 지지와 [${tgLabel}] 기운이 자리 잡고 있어서, 결혼 상대가 들어오는 순간 내 삶의 중심축과 현실 기반이 한 단계 도약하도록 설계돼 있어.`,
    en: ` Seated directly in your Spouse Palace is ${dBranch.en} (${dBranch.hanja}) carrying ${tgLabel}, meaning the right marriage partner measurably upgrades your life stability and confidence.`,
    id: ` Tepat di dalam Istana Pasanganmu duduk cabang ${dBranch.en} (${dBranch.hanja}) membawa energi ${tgLabel}, artinya pasangan hidup yang tepat akan menaikkan stabilitas dan kualitas hidupmu secara nyata.`,
    ja: ` さらに配偶者宮（日支）には${dBranch.hanja}と［${tgLabel}］が座しており、正しい伴侶と結ばれることで人生の基盤と安心感が一段階引き上がる構造です。`,
  }[locale];

  // Recurring Dating Trap (Blurred until unlocked)
  let trapText;
  if (starMeta.spouseStarStructure === 'mixed_dual') {
    trapText = {
      ko: '명식에 정성과 편성의 이성 기운이 함께 떠 있어(혼잡 구조), 나를 설레게 하는 나쁜 매력과 나를 지켜주는 결혼 상대를 초반에 혼동하기 쉬워. 조건보다 갈등 상황에서의 태도 일관성을 3계절 이상 확인해야 실패가 없어.',
      en: 'Because both dynamic charm and steady commitment stars coexist in your chart, thrilling chemistry can masquerade as marriage material early on. Test consistency across three seasons before committing.',
      id: 'Karena bintang pesona spontan dan bintang komitmen hadir bersamaan di Sajumu, debaran sesaat di awal sering menyamar seperti jodoh sejati. Uji konsistensi sikapnya melewati tiga musim sebelum melangkah serius.',
      ja: '命式にときめきの星と安定の配偶者星が混在しているため、序盤は刺激的な相手と結婚向きの相手を取り違えやすい傾向があります。季節をまたいで言動の一貫性を見極めることが大切です。',
    }[locale];
  } else if (starMeta.hasNatalPalaceClash || starMeta.hasNatalPalaceWonjin) {
    trapText = {
      ko: `원국 안에 배우자궁(${dBranch.hanja})을 자극하는 역동적 파동이 내장되어 있어, 관계가 깊어질수록 "내가 더 손해 보는 건 아닐까" 하는 방어기제가 먼저 작동하곤 해. 서운함을 침묵으로 쌓지 말고 초반에 생활 규칙을 언어로 합의하는 게 핵심이야.`,
      en: `Your natal chart carries internal tension touching the ${dBranch.hanja} Spouse Palace, triggering preemptive self-defense once intimacy deepens. Voice practical boundaries early rather than testing in silence.`,
      id: `Bagan Saju aslimu memiliki getaran sensitif pada Istana Pasangan ${dBranch.hanja}, membuat refleks pertahanan diri cepat aktif saat hubungan makin dalam. Sepakati batasan praktis sejak awal ketimbang mendiamkan rasa kecewa.`,
      ja: `原局内に配偶者宮(${dBranch.hanja})を揺らす繊細な波長があるため、距離が近づくほど防衛本能が先に働きやすい傾向があります。不満を沈黙で溜めず、早めに言葉ですり合わせることが鍵です。`,
    }[locale];
  } else if (starMeta.spouseStarStructure === 'hidden_late') {
    trapText = {
      ko: '원국 겉면에 배우자성이 과하게 드러나지 않아 이른 나이의 성급한 결혼보다 내 커리어와 자아가 여문 뒤에 만나는 만혼·숙성 인연에서 백년해로 복이 터져. 주변의 조급한 재촉에 떠밀려 기준을 낮추는 것만 경계하면 돼.',
      en: 'Your Spouse Star blooms cleanly through timed transits rather than early rush, making mature-age marriage vastly more prosperous for you. Never lower your bar due to outside social timelines.',
      id: 'Bintang jodohmu justru mekar paling indah saat karier dan jati dirimu sudah matang. Jangan pernah menurunkan standarmu hanya karena tekanan pertanyaan kapan nikah dari lingkungan sekitar.',
      ja: '配偶者星が運気の巡りで美しく開花する構造のため、焦って早い時期に妥協するより、自分の軸が整ってから結ばれる晩成の結婚ほど大きな幸福と財運に恵まれます。',
    }[locale];
  } else {
    trapText = {
      ko: `내 감정을 스스로 잘 추스르다 보니 연인에게도 "말 안 해도 알아주겠지" 하고 혼자 참다가 한 번에 마음을 닫아버리는 패턴이 반복돼. ${giMeta.ko}(${giMeta.hanja}) 기운이 강한 해에는 특히 완벽주의 기준을 반 박자 내려놓아야 진짜 내 사람이 안착해.`,
      en: `Because you self-regulate so well, you often expect partners to read your mind until you abruptly shut the door. Softening perfectionism during heavy ${giMeta.en} transits lets your true partner land safely.`,
      id: `Karena terbiasa memendam perasaan sendiri, kamu sering berharap pasangan otomatis peka tanpa diberitahu lalu tiba-tiba menutup pintu saat lelah. Melunakkan perfeksionisme akan membuat jodoh sejatimu nyaman menetap.`,
      ja: `自分の感情を一人で抱え込める分、「言わなくても察してほしい」と我慢を重ねて突然心を閉ざすパターンに注意が必要です。完璧主義を半歩緩めることで本物の良縁が定着します。`,
    }[locale];
  }

  // Guardian Spouse Element Prescription (Blurred until unlocked)
  const yongsinText = {
    ko: `네 명식의 치우침을 단숨에 잡아주는 최우선 수호 오행은 ${yongMeta.ko}(${yongMeta.hanja})이고 보조 희신은 ${huiMeta.ko}(${huiMeta.hanja})이야. 생년월일이나 성향·직업에 ${yongMeta.ko}·${huiMeta.ko} 기운을 품은 배우자를 만나면 연애 때의 불안이 사라지고 결혼 후 자산과 심리 안정이 동시에 완성돼.`,
    en: `Your primary guardian Yongsin element is ${yongMeta.en} (${yongMeta.hanja}), supported by ${huiMeta.en} (${huiMeta.hanja}). Marrying someone carrying strong ${yongMeta.en}-${huiMeta.en} energy dissolves dating anxiety and locks in mutual prosperity.`,
    id: `Elemen pelindung utama (Yongsin) Sajumu adalah ${yongMeta.id} (${yongMeta.hanja}) didukung oleh ${huiMeta.id} (${huiMeta.hanja}). Menikah dengan sosok yang membawa energi elemen ini akan menghapus kecemasan cinta dan mengunci kemakmuran rumah tangga.`,
    ja: `あなたの命式の均衡を完成させる最優先の守護用神は${yongMeta.ja}(${yongMeta.hanja})、補助の喜神は${huiMeta.ja}(${huiMeta.hanja})です。この気を持つ伴侶と結ばれると恋愛期の不安が消え、結婚後の資産と心の安定が同時に整います。`,
  }[locale];

  return {
    innateMarriageGrain: coreBase + palaceAddon,
    recurringTrap: trapText,
    guardianElementMatch: yongsinText,
  };
}

function buildCautionAndCustomRx(chart, question, timing, yongsinProf, starMeta, voc, locale) {
  const dB = chart.pillars.day.branch;
  const clashB = BRANCHES[CHUNG_MAP[dB.idx]];
  const yongMeta = ELEMENT_META[yongsinProf.yongsin];
  const giMeta = ELEMENT_META[yongsinProf.gisin];

  const boxes = [
    {
      title: { ko: '주의해야 할 시기', en: 'Peak Caution Window', id: 'Periode Paling Perlu Waspada', ja: '注意すべき時期' }[locale],
      body: {
        ko: `${timing.cautionYearMonth} 전후는 배우자궁(${dB.hanja})과 운의 파동이 마찰을 일으키는 구간이야. 이 시기에는 감정적 자존심 대립이나 섣부른 이별·합가 결정을 한 템포 늦추는 것이 상책이야.`,
        en: `Around ${timing.cautionYearMonth}, transit friction presses directly against your ${dB.hanja} Spouse Palace. Delay impulsive ultimatums or rushed living-arrangement decisions during this window.`,
        id: `Sekitar ${timing.cautionYearMonth}, gelombang transit bergesekan langsung dengan Istana Pasangan ${dB.hanja} kamu. Tunda ultimatum emosional atau keputusan drastis soal hubungan di periode ini.`,
        ja: `${timing.cautionYearMonth}前後は配偶者宮(${dB.hanja})に摩擦の波が巡る時期です。感情的な意地の張り合いや、焦って結論を出す選択は一呼吸置くのが最善です。`,
      }[locale],
    },
    {
      title: { ko: '피해야 할 갈등 패턴', en: 'Conflict Pattern to Avoid', id: 'Pola Konflik yang Wajib Dihindari', ja: '避けるべき衝突パターン' }[locale],
      body: {
        ko: `피로가 쌓인 밤 11시 이후의 문자 논쟁과 과거 서운함 소환을 금기시해. 네 명식은 ${giMeta.ko}(${giMeta.hanja}) 기운이 과열될 때 말 한마디가 비수가 되기 쉬우니 다음 날 낮 시간대 대면 대화로 전환해.`,
        en: `Avoid text debates after 11 PM or reopening settled grievances when ${giMeta.en} energy spikes. Shift sensitive talks to daytime face-to-face walks.`,
        id: `Hindari debat lewat chat di atas jam 11 malam saat energi ${giMeta.id} memanas. Alihkan obrolan sensitif ke pertemuan langsung di siang hari saat pikiran segar.`,
        ja: `疲れが溜まる夜11時以降のメッセージ論争や過去の蒸し返しは禁物です。${giMeta.ja}(${giMeta.hanja})の気が過熱した夜は休み、翌日の日中に顔を見て話しましょう。`,
      }[locale],
    },
    {
      title: { ko: '삼가야 할 결혼 선택', en: 'Choice to Refrain From', id: 'Keputusan yang Harus Dijauhi', ja: '控えるべき選択' }[locale],
      body: {
        ko: `주변의 결혼 소식에 조급해져 경제관념과 갈등 회복력이 검증되지 않은 ${clashB.ko}(${clashB.hanja})충 계열 인연과 성급히 식 날짜부터 잡는 선택만큼은 반드시 피해야 해.`,
        en: `Never lock a wedding date out of peer pressure with an untested ${clashB.en}-clash dynamic whose financial transparency and conflict recovery remain unproven.`,
        id: `Jangan pernah mengunci tanggal pernikahan hanya karena tekanan teman sebaya bersama pasangan yang transparansi finansial dan kedewasaan emosinya belum teruji.`,
        ja: `周囲の結婚ラッシュに焦り、金銭感覚と仲直りの仕方が検証できていない${clashB.hanja}冲タイプの相手と式の日取りだけ先に決める選択は避けてください。`,
      }[locale],
    },
    {
      title: { ko: '가정운 개운 처방', en: 'Home & Marriage Luck Rx', id: 'Resep Hoki Rumah Tangga', ja: '家庭運・良縁開運処方' }[locale],
      body: {
        ko: `침실과 거실에 수호 용신인 ${yongMeta.ko}(${yongMeta.hanja}) 기운을 살리는 조명·소품을 두고, 재정 통장과 각자의 자유 시간 규칙을 결혼 초기에 명문화하면 평생 해로하는 귀한 가정을 이뤄.`,
        en: `Anchor your living space with ${yongMeta.en} (${yongMeta.hanja}) guardian accents, and set clear shared-account plus personal-recharge rituals early for a thriving lifelong home.`,
        id: `Hadirkan sentuhan elemen pelindung ${yongMeta.id} (${yongMeta.hanja}) di ruang tempat tinggal serta sepakati aturan rekening bersama dan me-time pribadi sejak awal pernikahan.`,
        ja: `寝室やリビングに守護用神である${yongMeta.ja}(${yongMeta.hanja})の気を取り入れ、結婚初期に家計ルールとお互いの自由時間を明確にしておくと生涯円満な家庭が築けます。`,
      }[locale],
    },
  ];

  // Step 5 Personalized Question Answer
  const qRaw = String(question || '').trim();
  const qLow = qRaw.toLowerCase();
  let rxAnswer;

  if (/언제|시기|몇\s*살|when|timing|year|kapan|bila|tahun|いつ|婚期|時期/.test(qLow)) {
    rxAnswer = {
      ko: `${voc.casualCall}, 가장 궁금해한 결혼 시기에 답할게. 네 배우자궁(${dB.hanja})에 합과 혼인성이 가장 강하게 맞물리는 정점 혼기는 ${timing.optimalMarriageYearMonth} 전후야. ${timing.meetingWindowLabel} 무렵부터 진지한 인연의 윤곽이 잡히기 시작하니 그전까지는 조급함을 내려놓고 내 기반을 다듬고 있으면 돼.`,
      en: `${voc.short}, regarding your exact timing question: your ${dB.hanja} Spouse Palace hits peak marriage resonance around ${timing.optimalMarriageYearMonth}, with serious relationship momentum building from ${timing.meetingWindowLabel}. No need to rush before that gate opens.`,
      id: `${voc.short}, menjawab pertanyaan kapan waktu terbaikmu menikah: Istana Pasangan ${dB.hanja} kamu mencapai puncak harmoni pernikahan sekitar ${timing.optimalMarriageYearMonth}, dengan momentum pertemuan serius mulai terbuka sejak ${timing.meetingWindowLabel}.`,
      ja: `${voc.short}、一番気になっていた婚期について答えるね。あなたの配偶者宮(${dB.hanja})に合と婚姻星が最も強く重なるピークは${timing.optimalMarriageYearMonth}前後。${timing.meetingWindowLabel}頃から真剣なご縁の輪郭が見えてくるから焦らなくて大丈夫よ。`,
    }[locale];
  } else if (/지금|현재|만나는|남친|여친|결혼해도|current|partner|boyfriend|girlfriend|pacar|sekarang|今の彼|今の相手/.test(qLow)) {
    rxAnswer = {
      ko: `${voc.casualCall}, 지금 마음에 둔 사람과 결혼해도 될지 고민이지? 두 가지만 확인해 봐. 첫째, 갈등이 생겼을 때 회피하지 않고 24시간 안에 대화를 복구하는가. 둘째, 네 수호 용신인 ${yongMeta.ko}(${yongMeta.hanja})처럼 네 불안을 재우고 생활·재정 계획을 투명하게 공유하는가. 이 두 기준을 통과한다면 ${timing.optimalMarriageYearMonth} 흐름을 타고 혼담을 진전시켜도 좋아.`,
      en: `${voc.short}, wondering if your current partner is truly the one to marry? Check two non-negotiables: whether they repair conflicts honestly within 24 hours without stonewalling, and whether they bring ${yongMeta.en} (${yongMeta.hanja}) steadiness with transparent financial planning. If yes, ${timing.optimalMarriageYearMonth} strongly supports formalizing your bond.`,
      id: `${voc.short}, sedang menimbang apakah pasanganmu sekarang benar-benar jodoh pernikahan yang tepat? Cek dua hal mutlak: apakah dia mau menyelesaikan konflik dalam 24 jam tanpa silent treatment, serta apakah dia membawa ketenangan elemen ${yongMeta.id} (${yongMeta.hanja}) dan transparan soal rencana finansial.`,
      ja: `${voc.short}、今向き合っている相手と結婚していいか迷っているのね。見極めは二つ。口論のあと逃げずに対話で修復できるか、そしてあなたの守護用神${yongMeta.ja}(${yongMeta.hanja})のように不安を鎮め家計や将来を透明に共有できるか。これを満たすなら${timing.optimalMarriageYearMonth}の流れで前へ進めて吉よ。`,
    }[locale];
  } else if (/재회|전남친|전여친|반전|다시|ex|reunion|past|mantan|masa lalu|kembali|復縁|元彼|元カノ/.test(qLow)) {
    rxAnswer = {
      ko: `${voc.casualCall}, 지나간 인연이나 반전 재회가 결혼으로 이어질지 물었지? 네 명식은 과거의 미련 자체보다 '헤어졌던 근본 원인이 현실에서 수정되었는가'가 핵심이야. ${timing.cautionYearMonth} 전후의 외로움 때문에 흔들리는 재회는 경계하고, 상대가 구체적인 결혼 책임과 생활 변화를 행동으로 증명할 때만 문을 열어 줘.`,
      en: `${voc.short}, asking whether a past or plot-twist connection could lead to marriage: your chart demands real structural change rather than nostalgia. Guard against rebound longing near ${timing.cautionYearMonth}, and only reopen the door if concrete marriage accountability is proven in action.`,
      id: `${voc.short}, soal kemungkinan seseorang dari masa lalu berakhir di pelaminan: Sajumu menuntut perubahan sikap nyata, bukan sekadar nostalgia sesaat apalagi menjelang periode rawan ${timing.cautionYearMonth}. Buka pintu hanya jika komitmen dan tanggung jawabnya terbukti lewat tindakan.`,
      ja: `${voc.short}、過去の縁や復縁が結婚につながるか気になっているのね。あなたの命式は懐かしさではなく「別れの原因が現実に行動で改善されたか」がすべて。${timing.cautionYearMonth}前後の寂しさからの妥協は避け、明確な責任と覚悟が示されたときだけ扉を開いてね。`,
    }[locale];
  } else if (/가정|결혼\s*후|자녀|부부|재물|family|after|marriage|wealth|setelah|finansial|rumah tangga|selepas|keluarga|結婚後|家庭/.test(qLow)) {
    rxAnswer = {
      ko: `${voc.casualCall}, 결혼 후 가정운을 보면 네 사주는 혼인이 곧 삶의 안정판이 되는 대기만성 구조야. 특히 ${yongMeta.ko}(${yongMeta.hanja}) 기운을 지닌 배우자와 가정을 꾸리면 혼자 벌 때보다 자산 저축 속도가 빨라지고 심리적 고독감이 크게 줄어들어 해가 갈수록 단단한 부부 복을 누리게 돼.`,
      en: `${voc.short}, looking at your post-marriage household destiny: marriage acts as a powerful stabilizer in your chart. Partnered with ${yongMeta.en} (${yongMeta.hanja}) energy, net asset accumulation accelerates faster than solo years while inner loneliness melts into steady companionship.`,
      id: `${voc.short}, melihat kondisi finansial dan rumah tanggamu setelah menikah: pernikahan menjadi penopang rezeki besar di Sajumu. Bersama pasangan berelemen ${yongMeta.id} (${yongMeta.hanja}), laju tabungan dan aset keluarga tumbuh jauh lebih cepat dan harmonis dibanding saat masih sendiri.`,
      ja: `${voc.short}、結婚後の家庭運を見ると、あなたの命式は結婚そのものが人生の安定盤となる大器晩成型よ。特に${yongMeta.ja}(${yongMeta.hanja})の気を持つ伴侶と家庭を築くと、一人の頃より資産形成が加速し、年を重ねるほど穏やかな夫婦福に恵まれます。`,
    }[locale];
  } else {
    rxAnswer = {
      ko: `${voc.casualCall}${qRaw ? `, 남겨준 고민("${qRaw}")을 네 원국과 대조해 봤어.` : ', 네 명식 전체를 놓고 핵심 당부를 남길게.'} 너에게 점지된 진짜 배우자는 화려한 말로 혼을 빼놓는 사람이 아니라 네 ${dB.ko}(${dB.hanja}) 배우자궁을 편안하게 감싸고 ${yongMeta.ko}(${yongMeta.hanja}) 수호 기운을 채워주는 사람이야. ${timing.meetingWindowLabel}부터 ${timing.optimalMarriageYearMonth}까지 이어지는 대운·세운의 혼인문을 믿고 네 기준을 당당히 지켜 나가.`,
      en: `${voc.short}${qRaw ? `, cross-checking your question ("${qRaw}") against your natal pillars:` : ', reading your full Four Pillars together:'} your fated spouse is never someone who destabilizes you with flashy games, but one who honors your ${dB.hanja} Spouse Palace with ${yongMeta.en} (${yongMeta.hanja}) steadiness as your ${timing.meetingWindowLabel} to ${timing.optimalMarriageYearMonth} marriage window unfolds.`,
      id: `${voc.short}${qRaw ? `, mencocokkan pertanyaanmu ("${qRaw}") dengan Empat Pilar Sajumu:` : ', membaca keseluruhan bagan Saju kamu:'} jodoh sejatimu bukanlah sosok yang membuatmu terus cemas menebak-nebak, melainkan penenang Istana Pasangan ${dB.hanja} dengan energi ${yongMeta.id} (${yongMeta.hanja}) menuju puncak jodoh ${timing.optimalMarriageYearMonth}.`,
      ja: `${voc.short}${qRaw ? `、書いてくれた相談（「${qRaw}」）を命式と照らし合わせたわ。` : '、命式全体から一番大切な言葉を伝えるね。'}あなたの運命の伴侶は派手な駆け引きで心を揺さぶる人ではなく、${dB.hanja}の配偶者宮を穏やかに包み${yongMeta.ja}(${yongMeta.hanja})の守護を満たしてくれる人。${timing.meetingWindowLabel}から${timing.optimalMarriageYearMonth}へ続く婚姻の扉を信じて自分の基準を貫いてね。`,
    }[locale];
  }

  return { boxes, customQuestion: qRaw, customQuestionRx: rxAnswer };
}

/* ============================================================================
   7. FULL 6-CHAPTER UNLOCKED DOSSIER (24 Detailed Sub-Items Matching TOC)
   ============================================================================ */
function buildFullSixChapters(ctx) {
  const {
    locale, voc, chart, birthTimeKnown, spousePalaceTenGod, stageKo,
    yongsinProf, starMeta, spouseProfile, natalAnalysis, wealthAndResp,
    timing, passingLovers, cautionRx,
  } = ctx;

  const dm = chart.pillars.day.stem;
  const db = chart.pillars.day.branch;
  const yongMeta = ELEMENT_META[yongsinProf.yongsin];
  const huiMeta = ELEMENT_META[yongsinProf.huisin];
  const spouseElMeta = ELEMENT_META[starMeta.spouseElement];
  const tgMeta = TEN_GOD_I18N[spousePalaceTenGod];

  if (locale === 'en') {
    return [
      {
        code: 'CHAPTER 01',
        title: `The Destined Spouse Written in ${voc.possessive} Four Pillars`,
        sections: [
          { subtitle: '01 · Age Difference & First-Impression Aura', body: `Your Spouse Palace (${db.en} · ${db.hanja}) paired with ${tgMeta.en} points cleanly toward a partner ${spouseProfile.ageGap}. Their facial and postural signature carries ${spouseProfile.appearance}` },
          { subtitle: '02 · Core Temperament Behind Closed Doors', body: `${spouseProfile.personalityTeaser}. ${spouseProfile.personalityFull}` },
          { subtitle: '03 · Partner First Initial & Where You Cross Paths', body: `Phonetic and five-element resonance highlights ${spouseProfile.partnerSignal.initials}. Watch closely around: ${spouseProfile.partnerSignal.spot}.` },
          { subtitle: '04 · Unmistakable Recognition Sign on Date Three', body: `Unlike passing attractions that trigger anxiety, conversation with your fated partner slows your breathing down and brings immediate clarity around shared values and daily routines.` },
        ],
      },
      {
        code: 'CHAPTER 02',
        title: `${voc.possessive} Natal Marriage Blueprint & Spouse Palace`,
        sections: [
          { subtitle: '01 · Day Master & Spouse Palace Architecture', body: natalAnalysis.innateMarriageGrain },
          { subtitle: '02 · Four-Pillar Element Balance & Hour Pillar Note', body: `Your chart centers on ${dm.en} (${dm.hanja}) with support strength ${yongsinProf.supportScore}/100 (${birthTimeKnown ? 'full 4-pillar astronomical calibration including Hour Pillar ' + chart.pillars.hour.hanja : 'precision 3-pillar Year-Month-Day calibration with Hour left open'}). Spouse-star energy (${spouseElMeta.en}) scores ${starMeta.totalSpouseStar}.` },
          { subtitle: '03 · Recurring Dating Blind Spot to Break', body: natalAnalysis.recurringTrap },
          { subtitle: '04 · Guardian Yongsin & Huisin Alignment', body: natalAnalysis.guardianElementMatch },
        ],
      },
      {
        code: 'CHAPTER 03',
        title: 'Spouse Career Track, Income Band & Responsibility Index',
        sections: [
          { subtitle: '01 · High-Fit Industry & Professional Role', body: `Anchored by ${yongMeta.en} (${yongMeta.hanja}) and ${spouseElMeta.en} (${spouseElMeta.hanja}), your spouse thrives in: ${spouseProfile.occupation}.` },
          { subtitle: '02 · Annual Income Band & Post-Marriage Trajectory', body: `Projected annual earning band sits at ${spouseProfile.incomeBand}, supported by ${STAGE_I18N[stageKo].en} vitality in your Spouse Palace.` },
          { subtitle: '03 · 5-Axis Wealth Portfolio Structure', body: `Asset allocation strength maps to ${wealthAndResp.radarAxes.map((a) => `${a.label} ${a.score}pt`).join(' · ')}, favoring steady compounding over speculative swings.` },
          { subtitle: '04 · 5-Pillar Household Responsibility Breakdown', body: `Verified chart responsibility scores: ${wealthAndResp.responsibilityScores.map((r) => `${r.label} ${r.score}/100`).join(' · ')}.` },
        ],
      },
      {
        code: 'CHAPTER 04',
        title: `${voc.possessive} Exact Marriage Timing & 5-Year Curve (2026-2030)`,
        sections: [
          { subtitle: '01 · 5-Year Annual Transit Trajectory', body: `2026-2030 Marriage Flow index reads: ${timing.yearlyCurve.map((y) => `${y.year} (${y.pillarHanja}) ${y.marriageScore}pt`).join(' · ')}.` },
          { subtitle: '02 · First Serious Encounter Window', body: `Romantic magnetism and trustworthy introductions open cleanly starting around ${timing.meetingWindowLabel}.` },
          { subtitle: '03 · Optimal Marriage & Proposal Peak', body: `Your highest astrological commitment lock lands in ${timing.optimalMarriageYearMonth}, driven by ${timing.optimalTrigger}.` },
          { subtitle: '04 · Action Strategy Before Your Peak Window', body: `Upgrade your professional and social circles toward ${yongMeta.en}-aligned environments three months prior to ${timing.meetingWindowLabel}.` },
        ],
      },
      {
        code: 'CHAPTER 05',
        title: 'Six Passing Lovers to Filter Out Before Marriage',
        sections: [
          { subtitle: '01 · Primary Clash & Emotional Misread Archetypes', body: `1) ${passingLovers[0].badge} (${passingLovers[0].ageDiff}): ${passingLovers[0].whyItFails} Red flag: ${passingLovers[0].redFlagSignal}. 2) ${passingLovers[1].badge}: ${passingLovers[1].whyItFails}` },
          { subtitle: '02 · Energy-Draining & Flash-Burn Archetypes', body: `3) ${passingLovers[2].badge}: ${passingLovers[2].whyItFails} 4) ${passingLovers[3].badge}: ${passingLovers[3].whyItFails}` },
          { subtitle: '03 · Environment Clash & Timing-Mismatch Archetypes', body: `5) ${passingLovers[4].badge}: ${passingLovers[4].whyItFails} 6) ${passingLovers[5].badge}: ${passingLovers[5].whyItFails}` },
          { subtitle: '04 · Clean Boundary Rule for Fast Filtering', body: `Whenever someone triggers chronic texting anxiety or hides concrete life timelines past month three, step back early to keep your Spouse Palace clear.` },
        ],
      },
      {
        code: 'CHAPTER 06',
        title: 'Final Counselor Prescription & Custom Concern Answer',
        sections: [
          { subtitle: '01 · 3-Year Caution Wave & Peak Friction Month', body: `${cautionRx.boxes[0].body} (3-Year Caution index: ${timing.cautionWave3Yr.map((c) => `${c.year} ${c.cautionScore}pt`).join(' · ')}).` },
          { subtitle: '02 · Conflict & Decision Safeguards', body: `${cautionRx.boxes[1].body} ${cautionRx.boxes[2].body}` },
          { subtitle: '03 · Lifelong Household Luck Prescription', body: cautionRx.boxes[3].body },
          { subtitle: '04 · Bespoke Answer to Your Personal Question', body: cautionRx.customQuestionRx },
        ],
      },
    ];
  }

  if (locale === 'id') {
    return [
      {
        code: 'BAB 01',
        title: `Sosok Jodoh Sejati yang Tertulis di Saju ${voc.short}`,
        sections: [
          { subtitle: '01 · Selisih Usia & Aura Kesan Pertama', body: `Istana Pasanganmu (${db.en} · ${db.hanja}) bersama energi ${tgMeta.id} mengarah kuat pada pasangan ${spouseProfile.ageGap}. Raut wajah dan pembawaannya memancarkan: ${spouseProfile.appearance}` },
          { subtitle: '02 · Karakter Asli Saat Berdua di Rumah', body: `${spouseProfile.personalityTeaser}. ${spouseProfile.personalityFull}` },
          { subtitle: '03 · Inisial Nama & Lokasi Pertemuan Pertama', body: `Resonansi Lima Elemen menyoroti ${spouseProfile.partnerSignal.initials}. Perhatikan peluang pertemuan di sekitar: ${spouseProfile.partnerSignal.spot}.` },
          { subtitle: '04 · Tanda Pasti Jodoh Sejati di Pertemuan Ke-3', body: `Berbeda dengan hubungan singgah yang memicu cemas, ngobrol dengan jodoh sejatimu langsung membuat napas terasa tenang dan visi soal uang serta keluarga langsung klik.` },
        ],
      },
      {
        code: 'BAB 02',
        title: `Struktur Takdir Pernikahan & Istana Pasangan ${voc.short}`,
        sections: [
          { subtitle: '01 · Analisis Pilar Hari & Istana Pasangan', body: natalAnalysis.innateMarriageGrain },
          { subtitle: '02 · Keseimbangan Lima Elemen & Status Pilar Jam', body: `Sajumu berpusat pada ${dm.en} (${dm.hanja}) dengan skor kekuatan ${yongsinProf.supportScore}/100 (${birthTimeKnown ? 'kalibrasi penuh 4 pilar termasuk Pilar Jam ' + chart.pillars.hour.hanja : 'kalibrasi presisi 3 pilar Tahun-Bulan-Hari tanpa mengarang jam lahir'}).` },
          { subtitle: '03 · Pola Cinta Berulang yang Wajib Diputus', body: natalAnalysis.recurringTrap },
          { subtitle: '04 · Kecocokan Elemen Pelindung Yongsin & Huisin', body: natalAnalysis.guardianElementMatch },
        ],
      },
      {
        code: 'BAB 03',
        title: 'Karier, Level Finansial & Indeks Komitmen Pasangan',
        sections: [
          { subtitle: '01 · Bidang Industri & Profesi Paling Selaras', body: `Ditopang oleh elemen ${yongMeta.id} (${yongMeta.hanja}) dan ${spouseElMeta.id} (${spouseElMeta.hanja}), calon pasanganmu berkembang pesat di bidang: ${spouseProfile.occupation}.` },
          { subtitle: '02 · Kisaran Penghasilan Tahunan & Rezeki Pasca-Nikah', body: `Estimasi penghasilan tahunan berada pada kisaran ${spouseProfile.incomeBand} dengan dukungan vitalitas ${STAGE_I18N[stageKo].id}.` },
          { subtitle: '03 · Struktur Portofolio Aset 5 Sumbu', body: `Distribusi kekuatan aset: ${wealthAndResp.radarAxes.map((a) => `${a.label} ${a.score}pt`).join(' · ')}.` },
          { subtitle: '04 · Indeks 5 Pilar Komitmen Rumah Tangga', body: `Skor tanggung jawab pasangan: ${wealthAndResp.responsibilityScores.map((r) => `${r.label} ${r.score}/100`).join(' · ')}.` },
        ],
      },
      {
        code: 'BAB 04',
        title: `Waktu Pernikahan Terbaik ${voc.short} (2026-2030)`,
        sections: [
          { subtitle: '01 · Kurva Alur Pernikahan 5 Tahun', body: `Indeks pernikahan 2026-2030: ${timing.yearlyCurve.map((y) => `${y.year} (${y.pillarHanja}) ${y.marriageScore}pt`).join(' · ')}.` },
          { subtitle: '02 · Periode Awal Pertemuan Serius', body: `Peluang perkenalan bermakna mulai terbuka lebar sekitar ${timing.meetingWindowLabel}.` },
          { subtitle: '03 · Puncak Bulan & Tahun Pernikahan', body: `Titik ikatan komitmen terkuat jatuh pada ${timing.optimalMarriageYearMonth} melalui ${timing.optimalTrigger}.` },
          { subtitle: '04 · Persiapan 3 Bulan Sebelum Pintu Jodoh Terbuka', body: `Perluas pergaulan sosial dan profesional di lingkungan berelemen ${yongMeta.id} tiga bulan sebelum ${timing.meetingWindowLabel}.` },
        ],
      },
      {
        code: 'BAB 05',
        title: 'Enam Tipe Cinta Singgah Sebelum Menikah',
        sections: [
          { subtitle: '01 · Tipe Benturan & Salah Paham Emosi', body: `1) ${passingLovers[0].badge} (${passingLovers[0].ageDiff}): ${passingLovers[0].whyItFails} Red flag: ${passingLovers[0].redFlagSignal}. 2) ${passingLovers[1].badge}: ${passingLovers[1].whyItFails}` },
          { subtitle: '02 · Tipe Penguras Energi & Percikan Sesaat', body: `3) ${passingLovers[2].badge}: ${passingLovers[2].whyItFails} 4) ${passingLovers[3].badge}: ${passingLovers[3].whyItFails}` },
          { subtitle: '03 · Tipe Benturan Keluarga & Belum Waktunya', body: `5) ${passingLovers[4].badge}: ${passingLovers[4].whyItFails} 6) ${passingLovers[5].badge}: ${passingLovers[5].whyItFails}` },
          { subtitle: '04 · Aturan Batasan Diri Agar Tidak Buang Waktu', body: `Jika seseorang sering menghilang tiap habis berdebat atau masih mengambang soal komitmen setelah 3 bulan, mundurlah lebih awal agar kursi Istana Pasanganmu tetap bersih.` },
        ],
      },
      {
        code: 'BAB 06',
        title: 'Pesan Terakhir & Jawaban Khusus Pertanyaanmu',
        sections: [
          { subtitle: '01 · Gelombang Waspada 3 Tahun & Bulan Gesekan', body: `${cautionRx.boxes[0].body}` },
          { subtitle: '02 · Panduan Menghindari Konflik & Keputusan Terburu', body: `${cautionRx.boxes[1].body} ${cautionRx.boxes[2].body}` },
          { subtitle: '03 · Resep Hoki Rumah Tangga Seumur Hidup', body: cautionRx.boxes[3].body },
          { subtitle: '04 · Jawaban Pribadi atas Pertanyaanmu', body: cautionRx.customQuestionRx },
        ],
      },
    ];
  }

  if (locale === 'ja') {
    return [
      {
        code: '第 01 章',
        title: `四柱推命が定める${voc.possessive}運命の結婚相手`,
        sections: [
          { subtitle: '01 · 年齢差と第一印象のオーラ', body: `あなたの配偶者宮（${db.hanja}）と［${tgMeta.ja}］の配置は、${spouseProfile.ageGap}のお相手を明確に示しています。外見と佇まいの特徴：${spouseProfile.appearance}` },
          { subtitle: '02 · 二人きりのときに見せる本質と性格', body: `${spouseProfile.personalityTeaser}。${spouseProfile.personalityFull}` },
          { subtitle: '03 · イニシャルと出会いの場所シグナル', body: `五行音の感応から浮かぶ手がかりは［${spouseProfile.partnerSignal.initials}］。出会いの舞台は［${spouseProfile.partnerSignal.spot}］に注目してください。` },
          { subtitle: '04 · 本物の伴侶を見分ける決定的なサイン', body: `通り過ぎる恋のように連絡頻度で不安にさせるのではなく、3回目の食事を終える頃には呼吸が深まり、金銭感覚と生活リズムが自然に噛み合います。` },
        ],
      },
      {
        code: '第 02 章',
        title: `命式で読み解く${voc.possessive}結婚運と配偶者宮`,
        sections: [
          { subtitle: '01 · 日干と配偶者宮に刻まれた結婚の器', body: natalAnalysis.innateMarriageGrain },
          { subtitle: '02 · 四柱五行バランスと出生時間の反映', body: `日干${dm.hanja}を中心とする身強・身弱エネルギーは${yongsinProf.supportScore}点（${birthTimeKnown ? '時柱「' + chart.pillars.hour.hanja + '」まで含めた四柱完全算出' : '時柱を無理に仮定しない三柱精密算出'}）。配偶者星（${spouseElMeta.ja}）の勢いは${starMeta.totalSpouseStar}です。` },
          { subtitle: '03 · 繰り返しやすい恋愛の落とし穴', body: natalAnalysis.recurringTrap },
          { subtitle: '04 · あなたを生かす守護用神と喜神の伴侶', body: natalAnalysis.guardianElementMatch },
        ],
      },
      {
        code: '第 03 章',
        title: '結婚相手の職業・経済力・家庭への責任感',
        sections: [
          { subtitle: '01 · 適性の高い職業・専門フィールド', body: `守護用神${yongMeta.ja}(${yongMeta.hanja})と配偶者星${spouseElMeta.ja}(${spouseElMeta.hanja})の結合により、［${spouseProfile.occupation}］で安定した実績を築く人物です。` },
          { subtitle: '02 · 年収レンジと結婚後の財運推移', body: `想定される経済力レンジは［${spouseProfile.incomeBand}］。配偶者宮の十二運［${STAGE_I18N[stageKo].ja}］が結婚後の着実な資産形成を後押しします。` },
          { subtitle: '03 · 5軸資産ポートフォリオ分析', body: `資産配分の強みは［${wealthAndResp.radarAxes.map((a) => `${a.label} ${a.score}点`).join(' · ')}］となり、投機より手堅い複利成長に長けています。` },
          { subtitle: '04 · 5大責任感ゲージ精密スコア', body: `結婚後の責任感指数：${wealthAndResp.responsibilityScores.map((r) => `${r.label} ${r.score}点`).join(' · ')}。` },
        ],
      },
      {
        code: '第 04 章',
        title: `${voc.possessive}婚期ピークと5年間の結婚運曲線（2026-2030）`,
        sections: [
          { subtitle: '01 · 2026〜2030年 歳運結婚スコア推移', body: `5年間の婚姻気流スコア：${timing.yearlyCurve.map((y) => `${y.year}年(${y.pillarHanja}) ${y.marriageScore}点`).join(' · ')}。` },
          { subtitle: '02 · 真剣交際につながる出会いの始動期', body: `${timing.meetingWindowLabel}頃から、信頼できる紹介や自然な接点を通じて結婚前提のご縁が動き始めます。` },
          { subtitle: '03 · 最適婚期・プロポーズのピーク月', body: `最も結婚の合が強く結ばれる決定的な婚期は［${timing.optimalMarriageYearMonth}］（作用：${timing.optimalTrigger}）です。` },
          { subtitle: '04 · 婚期を迎える前に整えておくべき準備', body: `${timing.meetingWindowLabel}の3ヶ月前から、${yongMeta.ja}の気が巡る空間や学び・仕事の場に足を運ぶことで良縁の引き寄せが加速します。` },
        ],
      },
      {
        code: '第 05 章',
        title: '結婚前に通り過ぎる6人のご縁と見極め方',
        sections: [
          { subtitle: '01 · 配偶者宮の冲・怨嗔で消耗するタイプ', body: `① ${passingLovers[0].badge}（${passingLovers[0].ageDiff}）：${passingLovers[0].whyItFails} 見極めサイン：${passingLovers[0].redFlagSignal}。② ${passingLovers[1].badge}：${passingLovers[1].whyItFails}` },
          { subtitle: '02 · 忌神過多・短期スパークで終わるタイプ', body: `③ ${passingLovers[2].badge}：${passingLovers[2].whyItFails} ④ ${passingLovers[3].badge}：${passingLovers[3].whyItFails}` },
          { subtitle: '03 · 環境不一致・タイミング違いのタイプ', body: `⑤ ${passingLovers[4].badge}：${passingLovers[4].whyItFails} ⑥ ${passingLovers[5].badge}：${passingLovers[5].whyItFails}` },
          { subtitle: '04 · 傷つかずに卒業するための境界線ルール', body: `交際3ヶ月を過ぎても将来の対話を避けたり、話し合いから逃げて音信不通になる相手には執着せず、配偶者宮の席を空けておくことが最大の開運です。` },
        ],
      },
      {
        code: '第 06 章',
        title: '最後のアドバイスとあなたの悩みへの個別処方',
        sections: [
          { subtitle: '01 · 3年間の注意波長と摩擦ピーク月', body: `${cautionRx.boxes[0].body}` },
          { subtitle: '02 · 避けるべき衝突パターンと選択', body: `${cautionRx.boxes[1].body} ${cautionRx.boxes[2].body}` },
          { subtitle: '03 · 夫婦円満と家庭運を高める開運処方', body: cautionRx.boxes[3].body },
          { subtitle: '04 · あなたの質問に対する個別鑑定回答', body: cautionRx.customQuestionRx },
        ],
      },
    ];
  }

  // Default KO
  return [
    {
      code: '제 01 장',
      title: `사주가 점지한 ${voc.possessive} 운명의 배우자`,
      sections: [
        { subtitle: '01 · 점지된 나이대와 첫인상 아우라', body: `네 배우자궁(${db.ko} · ${db.hanja})과 [${tgMeta.ko}] 십성의 결을 종합하면 결혼 상대는 ${spouseProfile.ageGap} 흐름이 가장 강해. 외모와 분위기는 ${spouseProfile.appearance}` },
        { subtitle: '02 · 단둘이 있을 때 드러나는 진짜 성향', body: `${spouseProfile.personalityTeaser}. ${spouseProfile.personalityFull}` },
        { subtitle: '03 · 성씨 초성 단서와 첫 만남 장소 신호', body: `훈민정음 오행음과 용신 감응으로 잡히는 단서는 [${spouseProfile.partnerSignal.initials}]이며, 인연이 트이는 생활 동선은 [${spouseProfile.partnerSignal.spot}]이야.` },
        { subtitle: '04 · 스쳐가는 사람과 구별되는 3번째 만남의 확신', body: `밀당으로 애태우게 만드는 인연과 달리, 이 사람과는 세 번째 식사 자리를 마칠 때쯤 마음이 고요해지면서 돈·가족·일상의 대화 결이 막힘없이 맞물리는 걸 체감하게 돼.` },
      ],
    },
    {
      code: '제 02 장',
      title: `사주 명식으로 본 ${voc.possessive} 타고난 결혼운`,
      sections: [
        { subtitle: '01 · 일간과 배우자궁에 새겨진 결혼의 결', body: natalAnalysis.innateMarriageGrain },
        { subtitle: '02 · 원국 오행 분포와 시주(출생시간) 정밀도', body: `${dm.ko}(${dm.hanja}) 일간 기준 일간 세력은 ${yongsinProf.supportScore}점이며, ${birthTimeKnown ? '시주(' + chart.pillars.hour.ko + ' · ' + chart.pillars.hour.hanja + ')까지 포함한 4기둥 8글자 완전체로' : '모르는 시간을 억지 자시로 꾸미지 않은 정밀 3기둥 6글자 기준으로'} 산출했어. 원국 내 배우자성(${spouseElMeta.ko}) 세력은 ${starMeta.totalSpouseStar}점이야.` },
        { subtitle: '03 · 결혼 전 반드시 끊어내야 할 연애 함정', body: natalAnalysis.recurringTrap },
        { subtitle: '04 · 나를 살리는 수호 용신 · 희신 배우자 결', body: natalAnalysis.guardianElementMatch },
      ],
    },
    {
      code: '제 03 장',
      title: '결혼 상대의 직업 · 경제력 · 책임감 정밀 진단',
      sections: [
        { subtitle: '01 · 궁합이 극대화되는 배우자 직업군', body: `수호 용신 ${yongMeta.ko}(${yongMeta.hanja})과 배우자성 ${spouseElMeta.ko}(${spouseElMeta.hanja})이 맞물려 [${spouseProfile.occupation}] 분야에서 탄탄한 전문성을 쌓아가는 인물이야.` },
        { subtitle: '02 · 연소득 구간과 결혼 후 재물 우상향 흐름', body: `예상 경제력 구간은 [${spouseProfile.incomeBand}]이며, 배우자궁 십이운성 [${stageKo}]의 뒷심이 받쳐주어 결혼 후 공동 자산을 합친 뒤 복리 속도가 더욱 빨라져.` },
        { subtitle: '03 · 5축 자산 포트폴리오 구성비', body: `배우자의 자산 형성 강점은 [${wealthAndResp.radarAxes.map((a) => `${a.label} ${a.score}점`).join(' · ')}] 구조로, 무리한 한 방보다 실물·현금흐름 균형이 뛰어나.` },
        { subtitle: '04 · 5대 가정 책임감 지수 상세 풀이', body: `결혼 생활 핵심 책임감 지표는 [${wealthAndResp.responsibilityScores.map((r) => `${r.label} ${r.score}점`).join(' · ')}]으로 검증돼.` },
      ],
    },
    {
      code: '제 04 장',
      title: `${voc.possessive} 혼인 적기와 향후 5년 결혼운 곡선`,
      sections: [
        { subtitle: '01 · 2026~2030 세운 결혼운 점수 흐름', body: `향후 5년 연도별 혼인 기류는 [${timing.yearlyCurve.map((y) => `${y.year}년(${y.pillarKo}) ${y.marriageScore}점`).join(' · ')}] 흐름을 그려.` },
        { subtitle: '02 · 결혼 전제 인연이 들어오는 첫 만남 창구', body: `${timing.meetingWindowLabel} 무렵부터 가벼운 스침이 아닌 진지한 소개와 생활권 접점이 자연스럽게 열리기 시작해.` },
        { subtitle: '03 · 프러포즈와 혼담이 결실을 맺는 최적의 달', body: `배우자궁과 세운·월운의 합이 정점에 달하는 최적 결혼 적기는 [${timing.optimalMarriageYearMonth}] (${timing.optimalTrigger} 작동)이야.` },
        { subtitle: '04 · 적기가 오기 3개월 전 준비할 실전 개운법', body: `${timing.meetingWindowLabel} 석 달 전부터 ${yongMeta.ko}(${yongMeta.hanja}) 기운이 흐르는 모임·직무 환경으로 동선을 넓혀 두면 점지된 인연과 가장 매끄럽게 연결돼.` },
      ],
    },
    {
      code: '제 05 장',
      title: '결혼 전 스쳐 지나갈 6명의 인연과 손절 기준',
      sections: [
        { subtitle: '01 · 배우자궁 충·원진으로 감정 소모가 큰 인연', body: `첫째, ${passingLovers[0].badge}(${passingLovers[0].ageDiff}): ${passingLovers[0].whyItFails} 결정적 손절 신호는 '${passingLovers[0].redFlagSignal}'이야. 둘째, ${passingLovers[1].badge}: ${passingLovers[1].whyItFails}` },
        { subtitle: '02 · 기신 과부하 및 도화 단기 과열 인연', body: `셋째, ${passingLovers[2].badge}: ${passingLovers[2].whyItFails} 넷째, ${passingLovers[3].badge}: ${passingLovers[3].whyItFails}` },
        { subtitle: '03 · 집안·환경 충돌 및 시기 미스매치 인연', body: `다섯째, ${passingLovers[4].badge}: ${passingLovers[4].whyItFails} 여섯째, ${passingLovers[5].badge}: ${passingLovers[5].whyItFails}` },
        { subtitle: '04 · 진짜 배우자 자리를 비워두는 현명한 거리두기', body: `교제 3개월이 지나도록 미래 계획 대화를 회피하거나 갈등 때마다 연락을 끊는 사람에게 네 귀한 혼기를 소모하지 말고 배우자궁 자리를 깨끗이 비워 둬.` },
      ],
    },
    {
      code: '제 06 장',
      title: '마지막 당부와 고민 맞춤 명리 처방전',
      sections: [
        { subtitle: '01 · 향후 3년 주의 파동과 최고 경계 시기', body: `${cautionRx.boxes[0].body} (3년 주의 파동 지수: ${timing.cautionWave3Yr.map((c) => `${c.year}년 ${c.cautionScore}점`).join(' · ')}).` },
        { subtitle: '02 · 피해야 할 갈등 습관과 성급한 선택', body: `${cautionRx.boxes[1].body} ${cautionRx.boxes[2].body}` },
        { subtitle: '03 · 평생 해로하는 부부·가정운 개운 처방', body: cautionRx.boxes[3].body },
        { subtitle: '04 · 남겨준 고민에 대한 1:1 맞춤 해답', body: cautionRx.customQuestionRx },
      ],
    },
  ];
}

/* ============================================================================
   8. MAIN PUBLIC ENTRYPOINT: buildMarriageReport(input)
   ============================================================================ */
export function buildMarriageReport(rawInput = {}) {
  const locale = normalizeLocale(rawInput.locale);
  const gender = rawInput.gender === 'male' ? 'male' : 'female';
  const voc = parseVocative(rawInput.name, locale);

  const inYear = Math.max(1940, Math.min(2012, Number(rawInput.year) || 1996));
  const inMonth = Math.max(1, Math.min(12, Number(rawInput.month) || 5));
  const inDay = Math.max(1, Math.min(31, Number(rawInput.day) || 15));
  const calendarType = rawInput.calendarType === 'lunar' ? 'lunar' : 'solar';
  const isLeapMonth = Boolean(rawInput.isLeapMonth);

  const birthTimeKnown =
    rawInput.timeUnknown === true
      ? false
      : rawInput.birthTimeKnown !== undefined
      ? Boolean(rawInput.birthTimeKnown)
      : true;

  const hour = birthTimeKnown && rawInput.hour !== undefined && rawInput.hour !== null && rawInput.hour !== ''
    ? Math.max(0, Math.min(23, Number(rawInput.hour)))
    : 12;
  const minute = birthTimeKnown && rawInput.minute !== undefined && rawInput.minute !== null && rawInput.minute !== ''
    ? Math.max(0, Math.min(59, Number(rawInput.minute)))
    : 0;

  const solarDate =
    calendarType === 'lunar'
      ? convertLunarToSolarKst(inYear, inMonth, inDay, isLeapMonth)
      : { year: inYear, month: inMonth, day: inDay };

  const chart = calculateSaju({
    year: solarDate.year,
    month: solarDate.month,
    day: solarDate.day,
    hour,
    minute,
    birthTimeKnown,
    cityKey: 'SEOUL',
  });

  const weightedElements = computeWeightedElements(chart);
  const rawElements = computeRawElementCounts(chart);
  const elementPcts = computeElementPercentages(weightedElements);
  const yongsinProf = determineYongsinProfile(chart, weightedElements, rawElements);
  const starMeta = analyzeTenGodsAndSpouseStar(chart, gender);

  const dayStem = chart.pillars.day.stem;
  const dayBranch = chart.pillars.day.branch;
  const spousePalaceTenGod = getBranchTenGod(dayStem, dayBranch.idx);
  const stageKo = getTwelveStage(dayStem.idx, dayBranch.idx);

  // Build 4-column visual Manse-ryeok grid: Hour | Day | Month | Year
  const colLabels = {
    ko: ['시주', '일주', '월주', '년주'],
    en: ['Hour Pillar', 'Day Pillar', 'Month Pillar', 'Year Pillar'],
    id: ['Pilar Jam', 'Pilar Hari', 'Pilar Bulan', 'Pilar Tahun'],
    ja: ['時柱', '日柱', '月柱', '年柱'],
  }[locale];

  const unknownLabel = {
    ko: '시간 미상',
    en: 'Time Unknown',
    id: 'Jam Tidak Tahu',
    ja: '時間不明',
  }[locale];

  const formatPillarCol = (key, colIdx) => {
    const p = chart.pillars[key];
    if (!p) {
      return {
        key,
        colIdx,
        colLabel: colLabels[colIdx],
        known: false,
        unknownLabel,
      };
    }
    const isDay = key === 'day';
    const sEl = ELEMENT_META[p.stem.element];
    const bEl = ELEMENT_META[p.branch.element];
    const sTen = isDay ? '일간' : getTenGod(dayStem, p.stem);
    const bTen = getBranchTenGod(dayStem, p.branch.idx);
    const stg = getTwelveStage(dayStem.idx, p.branch.idx);

    return {
      key,
      colIdx,
      colLabel: colLabels[colIdx],
      known: true,
      ko: p.ko,
      hanja: p.hanja,
      en: p.en,
      stem: {
        ko: p.stem.ko,
        hanja: p.stem.hanja,
        en: p.stem.en,
        element: p.stem.element,
        elementLabel: sEl[locale],
        elementHanja: sEl.hanja,
        css: sEl.css,
        tenGod: TEN_GOD_I18N[sTen][locale],
      },
      branch: {
        idx: p.branch.idx,
        ko: p.branch.ko,
        hanja: p.branch.hanja,
        en: p.branch.en,
        animalLabel: ANIMAL_I18N[p.branch.idx][locale],
        element: p.branch.element,
        elementLabel: bEl[locale],
        elementHanja: bEl.hanja,
        css: bEl.css,
        tenGod: TEN_GOD_I18N[bTen][locale],
        twelveStage: STAGE_I18N[stg][locale],
      },
    };
  };

  const pillarGrid = ['hour', 'day', 'month', 'year'].map((k, idx) => formatPillarCol(k, idx));

  const stemColor = STEM_COLOR_I18N[dayStem.idx][locale];
  const animalName = ANIMAL_I18N[dayBranch.idx][locale];
  const iljuTitle = {
    ko: `${chart.pillars.day.ko}(${chart.pillars.day.hanja}) 일주 · ${stemColor} ${animalName}`,
    en: `${chart.pillars.day.en} (${chart.pillars.day.hanja}) Day Pillar · ${stemColor} ${animalName}`,
    id: `Pilar Hari ${chart.pillars.day.en} (${chart.pillars.day.hanja}) · ${animalName} ${stemColor}`,
    ja: `${chart.pillars.day.hanja}日柱 · ${stemColor}の${animalName}`,
  }[locale];

  // Chapter 1: Destined Spouse Profile
  const spouseAgeGap = computeSpouseAgeGap(chart, spousePalaceTenGod, starMeta, locale);
  const spouseCoreElement = yongsinProf.yongsin;
  const appearance = `${BRANCH_FACE_VIBE[dayBranch.idx][locale]}. ${ELEMENT_AURA_ADDON[spouseCoreElement][locale]}`;
  const persObj = SPOUSE_PERSONALITY_BY_TENGOD[spousePalaceTenGod] || SPOUSE_PERSONALITY_BY_TENGOD.정관;

  // Deterministic Income Tier (0..5)
  const rawIncomeScore =
    (STAGE_VITALITY[stageKo] || 8) * 0.22 +
    starMeta.totalSpouseStar * 0.9 +
    starMeta.groups.재성 * 0.45 +
    (starMeta.hasNatalPalaceHarmony ? 0.8 : 0) +
    (birthTimeKnown ? ((chart.pillars.hour.stem.idx + chart.pillars.hour.branch.idx) % 3) * 0.45 : 0);
  const incomeTierIdx = Math.max(0, Math.min(INCOME_TIERS.length - 1, Math.floor(rawIncomeScore) % INCOME_TIERS.length));
  const incomeObj = INCOME_TIERS[incomeTierIdx];

  const sigObj = PARTNER_SIGNAL_BY_ELEMENT[spouseCoreElement];
  const spousePortrait =
    gender === 'male'
      ? '/assets/yongyong/marriage_spouse_female.png'
      : '/assets/yongyong/marriage_spouse_male.png';

  const spouseProfile = {
    portrait: spousePortrait,
    targetGender: gender === 'male' ? 'female' : 'male',
    ageGap: spouseAgeGap,
    appearance,
    personalityTeaser: persObj.teaser[locale],
    personalityFull: persObj.full[locale],
    occupation: OCCUPATION_BY_ELEMENT[spouseCoreElement][locale],
    incomeBand: incomeObj[locale],
    incomeCounter: incomeObj.counterMetric[locale],
    coreElement: spouseCoreElement,
    coreElementLabel: `${ELEMENT_META[spouseCoreElement][locale]}(${ELEMENT_META[spouseCoreElement].hanja})`,
    partnerSignal: {
      initials: sigObj.initials[locale],
      spot: sigObj.spot[locale],
    },
  };

  // Chapter 2: Natal Marriage Analysis
  const natalAnalysis = buildNatalMarriageAnalysis(chart, spousePalaceTenGod, yongsinProf, starMeta, locale);

  // Chapter 3: Wealth Radar & Responsibility Scores
  const wealthAndResp = computeWealthRadarAndResponsibility(chart, yongsinProf, starMeta, stageKo, locale);

  // Chapter 4 & 6: Marriage Peak Year/Month & Caution Wave
  const timing = computeMarriageAndCautionTimelines(chart, solarDate, gender, yongsinProf, starMeta, locale);

  // Chapter 5: 6 Passing Lovers
  const passingLovers = buildPassingLovers(chart, gender, yongsinProf, starMeta, locale);

  // Chapter 6: Caution Matrix + Custom Step 5 Question Prescription
  const cautionRx = buildCautionAndCustomRx(
    chart,
    rawInput.question || '',
    timing,
    yongsinProf,
    starMeta,
    voc,
    locale
  );

  // Scene 0 Visual-Novel Opening Dialogue
  const scene0 = {
    bubble1: {
      ko: `${voc.casualCall}, 앉아봐`,
      en: `${voc.short}, take a seat`,
      id: `${voc.short}, duduk sebentar ya`,
      ja: `${voc.short}、少し座って`,
    }[locale],
    bubble2: {
      ko: '진지하게 얘기할 거 있어',
      en: 'I need to tell you something serious',
      id: 'Ada hal serius soal jodohmu',
      ja: '結婚について真剣に話したいことがあるの',
    }[locale],
    headline: {
      ko: '너, 진짜 아무나 결혼하면 안 돼',
      en: 'You Truly Cannot Marry Just Anyone',
      id: 'Kamu Nggak Boleh Nikah Sembarangan',
      ja: 'あなた、本当に誰とでも結婚しちゃダメよ',
    }[locale],
    subWhisper: {
      ko: `${chart.pillars.day.ko}(${chart.pillars.day.hanja}) 일주에 [${TEN_GOD_I18N[spousePalaceTenGod].ko}]을 깔고 태어난 명식이야. 누구와 묶이느냐에 따라 인생의 격이 완전히 달라져.`,
      en: `Born under the ${chart.pillars.day.en} (${chart.pillars.day.hanja}) Day Pillar with ${TEN_GOD_I18N[spousePalaceTenGod].en} in your Spouse Palace: who you marry reshapes your entire life trajectory.`,
      id: `Lahir di bawah Pilar Hari ${chart.pillars.day.en} (${chart.pillars.day.hanja}) dengan ${TEN_GOD_I18N[spousePalaceTenGod].id} di Istana Pasanganmu: siapa yang kamu nikahi menentukan naik-turunnya seluruh kualitas hidupmu.`,
      ja: `${chart.pillars.day.hanja}日柱の配偶者宮に［${TEN_GOD_I18N[spousePalaceTenGod].ja}］を宿す命式。誰と結ばれるかで人生の格がまるで変わってしまうの。`,
    }[locale],
  };

  const fullChapters = buildFullSixChapters({
    locale,
    voc,
    chart,
    birthTimeKnown,
    spousePalaceTenGod,
    stageKo,
    yongsinProf,
    starMeta,
    spouseProfile,
    natalAnalysis,
    wealthAndResp,
    timing,
    passingLovers,
    cautionRx,
  });

  return {
    locale,
    profile: {
      name: voc.full,
      shortName: voc.short,
      vocative: voc,
      gender,
      inputDate: { year: inYear, month: inMonth, day: inDay, calendarType, isLeapMonth },
      solarDate,
      birthTimeKnown,
      hour: birthTimeKnown ? hour : null,
      minute: birthTimeKnown ? minute : null,
      question: String(rawInput.question || '').trim(),
      contact: String(rawInput.contact || '').trim(),
    },
    ilju: chart.pillars.day.ko,
    iljuHanja: chart.pillars.day.hanja,
    iljuTitle,
    zodiacIdx: dayBranch.idx,
    zodiacAnimal: animalName,
    spousePalaceTenGod: TEN_GOD_I18N[spousePalaceTenGod][locale],
    yongsinElement: yongsinProf.yongsin,
    yongsinLabel: `${ELEMENT_META[yongsinProf.yongsin][locale]}(${ELEMENT_META[yongsinProf.yongsin].hanja})`,
    pillarGrid,
    elementPcts,
    weightedElements,
    scene0,
    spouseAgeGap,
    spouseProfile,
    natalAnalysis,
    wealthRadar: wealthAndResp.radarAxes,
    responsibilityScores: wealthAndResp.responsibilityScores,
    optimalMarriageYearMonth: timing.optimalMarriageYearMonth,
    optimalYear: timing.optimalYear,
    optimalMonth: timing.optimalMonth,
    meetingWindowLabel: timing.meetingWindowLabel,
    optimalTrigger: timing.optimalTrigger,
    marriageCurve5Yr: timing.yearlyCurve,
    passingLovers,
    cautionYearMonth: timing.cautionYearMonth,
    cautionWave3Yr: timing.cautionWave3Yr,
    cautionBoxes: cautionRx.boxes,
    customQuestionRx: cautionRx.customQuestionRx,
    fullChapters,
  };
}
