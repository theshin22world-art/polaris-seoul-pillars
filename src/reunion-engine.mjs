// GUARDIAN REUNION SAJU ENGINE (나를 지키는 재회사주 — Bot 880063 & /reunion)
// 100% Real Astronomical 2-Person Saju Compatibility, Cross-Pillar Attraction/Collision Matrix,
// 90-Day Transit Golden-Time Scanner, Emotional Thermometer, and Multi-Locale (KO/EN/ID/JA) Prescription Generator.

import {
  STEMS,
  BRANCHES,
  gregorianToJdn,
  makePillar,
  calculateSaju,
  calculateCompatibility,
  apparentSolarLongitude,
} from './saju-engine.mjs';

export const YUKHAP_MAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
export const CHUNG_MAP = { 0: 6, 6: 0, 1: 7, 7: 1, 2: 8, 8: 2, 3: 9, 9: 3, 4: 10, 10: 4, 5: 11, 11: 5 };
export const WONJIN_MAP = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 9, 9: 2, 3: 8, 8: 3, 4: 11, 11: 4, 5: 10, 10: 5 };
export const SAMHAP_PARTNERS = {
  0: [8, 4], 8: [0, 4], 4: [8, 0],
  1: [5, 9], 5: [9, 1], 9: [5, 1],
  2: [6, 10], 6: [2, 10], 10: [2, 6],
  3: [11, 7], 11: [3, 7], 7: [11, 3],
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

const DTF_DANGI_PROBE = new Intl.DateTimeFormat('en-US-u-ca-dangi', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

const DTF_CHINESE_KST = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

const LUNAR_FORMATTER_KST =
  DTF_DANGI_PROBE.resolvedOptions().calendar === 'dangi' ? DTF_DANGI_PROBE : DTF_CHINESE_KST;

/**
 * Deterministic Korean Lunar to Gregorian Solar converter (KST meridian, 1900..2100).
 */
export function convertLunarToSolarKst(lunarYear, lunarMonth, lunarDay, isLeapMonth = false) {
  const ly = Number(lunarYear);
  const lm = Math.max(1, Math.min(12, Number(lunarMonth)));
  const ld = Math.max(1, Math.min(30, Number(lunarDay)));
  const wantLeap = Boolean(isLeapMonth);

  if (!Number.isFinite(ly) || ly < 1900 || ly > 2100) {
    return { year: 1998, month: lm, day: Math.min(28, ld) };
  }

  const baseNoonKstUtcMs = Date.UTC(ly, lm - 1, 1, 3, 0, 0);
  let fallbackNonLeap = null;
  let lastDayInTargetMonth = null;

  for (let offset = -15; offset <= 95; offset++) {
    const probe = new Date(baseNoonKstUtcMs + offset * 86400000);
    const parts = Object.fromEntries(LUNAR_FORMATTER_KST.formatToParts(probe).map((p) => [p.type, p.value]));
    const relatedYear = Number(parts.relatedYear ?? parts.year);
    const rawMonth = String(parts.month || '');
    const isBis = rawMonth.includes('bis') || /leap/i.test(rawMonth);
    const monthNum = parseInt(rawMonth, 10);
    const dayNum = Number(parts.day);

    if (relatedYear === ly && monthNum === lm) {
      const greg = {
        year: probe.getUTCFullYear(),
        month: probe.getUTCMonth() + 1,
        day: probe.getUTCDate(),
      };
      if (isBis === wantLeap) {
        lastDayInTargetMonth = greg;
      } else if (!lastDayInTargetMonth) {
        lastDayInTargetMonth = greg;
      }
      if (dayNum === ld) {
        if (isBis === wantLeap) return greg;
        if (!fallbackNonLeap) fallbackNonLeap = greg;
      }
    }
  }

  if (fallbackNonLeap) return fallbackNonLeap;
  if (lastDayInTargetMonth) return lastDayInTargetMonth;
  return { year: ly, month: lm, day: Math.min(28, ld) };
}

/**
 * Batchim-aware Korean vocative & particle resolver + clean international fallback.
 */
export function parseKoreanVocative(rawName, fallback = '서연') {
  const cleaned = String(rawName || '').trim().replace(/\s+/g, '');
  const target = cleaned || fallback;
  const isHangul = /^[가-힣]+$/.test(target);
  let short = target;
  if (isHangul && target.length === 3) {
    short = target.slice(1);
  } else if (isHangul && target.length === 4) {
    const twoCharSurnames = ['남궁', '황보', '제갈', '사공', '선우', '독고', '서문'];
    short = twoCharSurnames.some((s) => target.startsWith(s)) ? target.slice(2) : target.slice(1);
  } else if (!isHangul) {
    short = String(rawName || fallback).trim().split(/\s+/)[0] || target;
  }

  const lastCode = short.charCodeAt(short.length - 1);
  const hasBatchim = lastCode >= 0xac00 && lastCode <= 0xd7a3 ? (lastCode - 0xac00) % 28 !== 0 : false;

  return {
    full: String(rawName || fallback).trim() || fallback,
    short,
    hasBatchim,
    casualCall: isHangul ? `${short}${hasBatchim ? '아' : '야'}` : short,
    topic: isHangul ? `${short}${hasBatchim ? '이는' : '는'}` : short,
    subject: isHangul ? `${short}${hasBatchim ? '이가' : '가'}` : short,
    object: isHangul ? `${short}${hasBatchim ? '이를' : '를'}` : short,
    withWa: isHangul ? `${short}${hasBatchim ? '과' : '와'}` : short,
    withYi: isHangul ? `${short}${hasBatchim ? '이' : ''}` : short,
    toPerson: isHangul ? `${short}${hasBatchim ? '이한테' : '한테'}` : short,
  };
}

export function getTenGod(dayStem, targetStem) {
  const ds = typeof dayStem === 'number' ? STEMS[((dayStem % 10) + 10) % 10] : dayStem;
  const ts = typeof targetStem === 'number' ? STEMS[((targetStem % 10) + 10) % 10] : targetStem;
  const samePol = ds.polarity === ts.polarity;
  const dEl = ds.element;
  const tEl = ts.element;
  if (dEl === tEl) return samePol ? '비견' : '겁재';
  if (PRODUCES[dEl] === tEl) return samePol ? '식신' : '상관';
  if (CONTROLS[dEl] === tEl) return samePol ? '편재' : '정재';
  if (CONTROLLED_BY[dEl] === tEl) return samePol ? '편관' : '정관';
  if (PRODUCED_BY[dEl] === tEl) return samePol ? '편인' : '정인';
  return '비견';
}

function getDominantTenGodGroup(chart) {
  const dm = chart.pillars.day.stem;
  const groups = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  const mapGroup = (tg) => {
    if (tg === '비견' || tg === '겁재') return '비겁';
    if (tg === '식신' || tg === '상관') return '식상';
    if (tg === '편재' || tg === '정재') return '재성';
    if (tg === '편관' || tg === '정관') return '관성';
    return '인성';
  };

  const pillars = [chart.pillars.year, chart.pillars.month, chart.pillars.day, chart.pillars.hour].filter(Boolean);
  pillars.forEach((p, idx) => {
    if (idx !== 2) {
      groups[mapGroup(getTenGod(dm, p.stem))] += 1.0;
    }
    // Main stem equivalent of branch element
    const branchRepStem = STEMS.find((s) => s.element === p.branch.element && s.polarity === p.branch.polarity) || STEMS[0];
    const weight = idx === 1 ? 1.6 : idx === 2 ? 1.4 : 1.1;
    groups[mapGroup(getTenGod(dm, branchRepStem))] += weight;
  });

  let bestKey = '비겁';
  let bestVal = -1;
  for (const [k, v] of Object.entries(groups)) {
    if (v > bestVal) {
      bestVal = v;
      bestKey = k;
    }
  }
  return { dominantGroup: bestKey, scores: groups };
}

function computeYongsinElement(chart) {
  const dmEl = chart.pillars.day.stem.element;
  const resourceEl = PRODUCED_BY[dmEl];
  const outputEl = PRODUCES[dmEl];
  const wealthEl = CONTROLS[dmEl];
  const officerEl = CONTROLLED_BY[dmEl];

  const monthEl = chart.pillars.month.branch.element;
  const seasonalBonus = monthEl === dmEl ? 1.8 : monthEl === resourceEl ? 1.4 : 0;
  const supportScore = (chart.elements[dmEl] || 0) + (chart.elements[resourceEl] || 0) + seasonalBonus;
  const drainScore = (chart.elements[outputEl] || 0) + (chart.elements[wealthEl] || 0) + (chart.elements[officerEl] || 0);

  // Climate balance (조후) check: winter (해자축) needs Fire, summer (사오미) needs Water
  const mBranch = chart.pillars.month.branch.idx;
  if ([11, 0, 1].includes(mBranch) && (chart.elements.Fire || 0) < 1.2) {
    return 'Fire';
  }
  if ([5, 6, 7].includes(mBranch) && (chart.elements.Water || 0) < 1.2) {
    return 'Water';
  }

  if (supportScore >= drainScore + 0.6) {
    // Strong Day Master -> pick weakest among Output / Wealth / Officer to channel smoothly
    const candidates = [outputEl, wealthEl, officerEl];
    candidates.sort((a, b) => (chart.elements[a] || 0) - (chart.elements[b] || 0));
    return candidates[0];
  }
  // Weak Day Master -> pick weaker between Resource and Peer
  return (chart.elements[resourceEl] || 0) <= (chart.elements[dmEl] || 0) ? resourceEl : dmEl;
}

const STEM_HAP_INFO = {
  '0-5': { ko: '갑기합토(甲己合土)', en: 'Gap-Gi Earth Union', id: 'Harmoni Tanah Gap-Gi', ja: '甲己合土' },
  '5-0': { ko: '갑기합토(甲己合土)', en: 'Gap-Gi Earth Union', id: 'Harmoni Tanah Gap-Gi', ja: '甲己合土' },
  '1-6': { ko: '을경합금(乙庚合金)', en: 'Eul-Gyeong Metal Union', id: 'Harmoni Logam Eul-Gyeong', ja: '乙庚合金' },
  '6-1': { ko: '을경합금(乙庚合金)', en: 'Eul-Gyeong Metal Union', id: 'Harmoni Logam Eul-Gyeong', ja: '乙庚合金' },
  '2-7': { ko: '병신합수(丙辛合水)', en: 'Byeong-Sin Water Union', id: 'Harmoni Air Byeong-Sin', ja: '丙辛合水' },
  '7-2': { ko: '병신합수(丙辛合水)', en: 'Byeong-Sin Water Union', id: 'Harmoni Air Byeong-Sin', ja: '丙辛合水' },
  '3-8': { ko: '정임합목(丁壬合木)', en: 'Jeong-Im Wood Union', id: 'Harmoni Kayu Jeong-Im', ja: '丁壬合木' },
  '8-3': { ko: '정임합목(丁壬合木)', en: 'Jeong-Im Wood Union', id: 'Harmoni Kayu Jeong-Im', ja: '丁壬合木' },
  '4-9': { ko: '무계합화(戊癸合火)', en: 'Mu-Gye Fire Union', id: 'Harmoni Api Mu-Gye', ja: '戊癸合火' },
  '9-4': { ko: '무계합화(戊癸合火)', en: 'Mu-Gye Fire Union', id: 'Harmoni Api Mu-Gye', ja: '戊癸合火' },
};

const PILLAR_COL_LABELS = {
  ko: ['시주', '일주', '월주', '년주'],
  en: ['Hour', 'Day', 'Month', 'Year'],
  id: ['Jam', 'Hari', 'Bulan', 'Tahun'],
  ja: ['時柱', '日柱', '月柱', '年柱'],
};

function normalizeLocale(raw) {
  const s = String(raw || 'ko').toLowerCase().trim();
  if (s.startsWith('en')) return 'en';
  if (s === 'id' || s.startsWith('id-') || s === 'in' || s.startsWith('ms') || s.startsWith('my')) return 'id';
  if (s.startsWith('ja') || s.startsWith('jp')) return 'ja';
  return 'ko';
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function resolvePersonChart(person = {}, fallbackDefaults = {}) {
  const rawYear = Number(person.year) || fallbackDefaults.year || 1998;
  const rawMonth = Math.max(1, Math.min(12, Number(person.month) || fallbackDefaults.month || 5));
  const rawDay = Math.max(1, Math.min(31, Number(person.day) || fallbackDefaults.day || 15));
  const calendarType = person.calendarType === 'lunar' ? 'lunar' : 'solar';
  const isLeapMonth = Boolean(person.isLeapMonth);
  const birthTimeKnown = person.birthTimeKnown !== undefined ? Boolean(person.birthTimeKnown) : false;
  const hour = birthTimeKnown && person.hour !== undefined && person.hour !== null && person.hour !== ''
    ? Math.max(0, Math.min(23, Number(person.hour)))
    : 12;
  const minute = birthTimeKnown && person.minute !== undefined && person.minute !== null && person.minute !== ''
    ? Math.max(0, Math.min(59, Number(person.minute)))
    : 0;

  const solarDate = calendarType === 'lunar'
    ? convertLunarToSolarKst(rawYear, rawMonth, rawDay, isLeapMonth)
    : { year: rawYear, month: rawMonth, day: rawDay };

  const chart = calculateSaju({
    year: solarDate.year,
    month: solarDate.month,
    day: solarDate.day,
    hour,
    minute,
    birthTimeKnown,
    cityKey: 'SEOUL',
  });

  return {
    name: String(person.name || fallbackDefaults.name || '').trim() || fallbackDefaults.name,
    gender: person.gender === 'male' ? 'male' : 'female',
    inputDate: { year: rawYear, month: rawMonth, day: rawDay, calendarType, isLeapMonth },
    solarDate,
    hour: birthTimeKnown ? hour : null,
    minute: birthTimeKnown ? minute : null,
    birthTimeKnown,
    chart,
  };
}

/**
 * Computes real cross-pillar attractions (합) and collisions (충·원진) across the 4 visual columns:
 * Column indices: 0 = hour (시주), 1 = day (일주), 2 = month (월주), 3 = year (년주).
 */
function computeCrossPillarMatrix(selfResolved, partnerResolved, locale) {
  const colKeys = ['hour', 'day', 'month', 'year'];
  const colLabels = PILLAR_COL_LABELS[locale] || PILLAR_COL_LABELS.ko;

  const formatTile = (pillar) => {
    if (!pillar) return { known: false, stem: null, branch: null };
    const sEl = ELEMENT_META[pillar.stem.element];
    const bEl = ELEMENT_META[pillar.branch.element];
    const subLabel = (item, elMeta) => {
      if (locale === 'ko') return `${item.ko} · ${elMeta.ko}`;
      if (locale === 'ja') return `${item.hanja} · ${elMeta.ja}`;
      if (locale === 'id') return `${item.en} · ${elMeta.id}`;
      return `${item.en} · ${elMeta.en}`;
    };
    return {
      known: true,
      ko: pillar.ko,
      hanja: pillar.hanja,
      stem: {
        idx: pillar.stem.idx,
        hanja: pillar.stem.hanja,
        ko: pillar.stem.ko,
        en: pillar.stem.en,
        element: pillar.stem.element,
        css: sEl.css,
        sub: subLabel(pillar.stem, sEl),
      },
      branch: {
        idx: pillar.branch.idx,
        hanja: pillar.branch.hanja,
        ko: pillar.branch.ko,
        en: pillar.branch.en,
        animal: pillar.branch.animal,
        element: pillar.branch.element,
        css: bEl.css,
        sub: subLabel(pillar.branch, bEl),
      },
    };
  };

  const selfCols = colKeys.map((key, colIdx) => ({
    colIdx,
    key,
    colLabel: colLabels[colIdx],
    ...formatTile(selfResolved.chart.pillars[key]),
  }));

  const partnerCols = colKeys.map((key, colIdx) => ({
    colIdx,
    key,
    colLabel: colLabels[colIdx],
    ...formatTile(partnerResolved.chart.pillars[key]),
  }));

  const attractions = [];
  const collisions = [];

  for (let sCol = 0; sCol < 4; sCol++) {
    const sP = selfResolved.chart.pillars[colKeys[sCol]];
    if (!sP) continue;
    for (let pCol = 0; pCol < 4; pCol++) {
      const pP = partnerResolved.chart.pillars[colKeys[pCol]];
      if (!pP) continue;

      const sStem = sP.stem;
      const pStem = pP.stem;
      const sBranch = sP.branch;
      const pBranch = pP.branch;

      // 1. Heavenly Stem Union (천간합)
      const hapKey = `${sStem.idx}-${pStem.idx}`;
      if (STEM_HAP_INFO[hapKey]) {
        const info = STEM_HAP_INFO[hapKey];
        const labelMap = {
          ko: `${colLabels[sCol]}·${colLabels[pCol]} ${info.ko}`,
          en: `${colLabels[sCol]} / ${colLabels[pCol]} ${info.en} (${sStem.hanja}${pStem.hanja})`,
          id: `${colLabels[sCol]} / ${colLabels[pCol]} ${info.id} (${sStem.hanja}${pStem.hanja})`,
          ja: `${colLabels[sCol]}・${colLabels[pCol]} ${info.ja}`,
        };
        attractions.push({
          selfColIdx: sCol,
          partnerColIdx: pCol,
          selfPillarKey: colKeys[sCol],
          partnerPillarKey: colKeys[pCol],
          layer: 'stem',
          kind: 'stem_hap',
          type: '合',
          hanjaPair: `${sStem.hanja}${pStem.hanja}`,
          weight: sCol === 1 && pCol === 1 ? 1.5 : 1.0,
          label: labelMap[locale],
        });
      }

      // 2. Earthly Branch Six-Harmony (지지 육합)
      if (YUKHAP_MAP[sBranch.idx] === pBranch.idx) {
        const labelMap = {
          ko: `${colLabels[sCol]}·${colLabels[pCol]} ${sBranch.ko}${pBranch.ko} 육합(${sBranch.hanja}${pBranch.hanja}合)`,
          en: `${colLabels[sCol]} / ${colLabels[pCol]} Six-Harmony (${sBranch.hanja}${pBranch.hanja}合)`,
          id: `${colLabels[sCol]} / ${colLabels[pCol]} Harmoni Enam (${sBranch.hanja}${pBranch.hanja}合)`,
          ja: `${colLabels[sCol]}・${colLabels[pCol]} ${sBranch.hanja}${pBranch.hanja}支合`,
        };
        attractions.push({
          selfColIdx: sCol,
          partnerColIdx: pCol,
          selfPillarKey: colKeys[sCol],
          partnerPillarKey: colKeys[pCol],
          layer: 'branch',
          kind: 'yukhap',
          type: '合',
          hanjaPair: `${sBranch.hanja}${pBranch.hanja}`,
          weight: sCol === 1 && pCol === 1 ? 1.6 : 1.1,
          label: labelMap[locale],
        });
      } else if (sBranch.idx !== pBranch.idx && SAMHAP_PARTNERS[sBranch.idx]?.includes(pBranch.idx)) {
        // 3. Earthly Branch Three-Harmony (지지 삼합 반합)
        const labelMap = {
          ko: `${colLabels[sCol]}·${colLabels[pCol]} ${sBranch.ko}${pBranch.ko} 삼합(${sBranch.hanja}${pBranch.hanja}合)`,
          en: `${colLabels[sCol]} / ${colLabels[pCol]} Trine Harmony (${sBranch.hanja}${pBranch.hanja}合)`,
          id: `${colLabels[sCol]} / ${colLabels[pCol]} Harmoni Tiga (${sBranch.hanja}${pBranch.hanja}合)`,
          ja: `${colLabels[sCol]}・${colLabels[pCol]} ${sBranch.hanja}${pBranch.hanja}三合`,
        };
        attractions.push({
          selfColIdx: sCol,
          partnerColIdx: pCol,
          selfPillarKey: colKeys[sCol],
          partnerPillarKey: colKeys[pCol],
          layer: 'branch',
          kind: 'samhap',
          type: '合',
          hanjaPair: `${sBranch.hanja}${pBranch.hanja}`,
          weight: sCol === 1 && pCol === 1 ? 1.3 : 0.9,
          label: labelMap[locale],
        });
      }

      // 4. Earthly Branch Six-Clash (지지 육충)
      if (CHUNG_MAP[sBranch.idx] === pBranch.idx) {
        const labelMap = {
          ko: `${colLabels[sCol]}·${colLabels[pCol]} ${sBranch.ko}${pBranch.ko}충(${sBranch.hanja}${pBranch.hanja}沖)`,
          en: `${colLabels[sCol]} / ${colLabels[pCol]} Direct Clash (${sBranch.hanja}${pBranch.hanja}沖)`,
          id: `${colLabels[sCol]} / ${colLabels[pCol]} Benturan (${sBranch.hanja}${pBranch.hanja}沖)`,
          ja: `${colLabels[sCol]}・${colLabels[pCol]} ${sBranch.hanja}${pBranch.hanja}冲`,
        };
        collisions.push({
          selfColIdx: sCol,
          partnerColIdx: pCol,
          selfPillarKey: colKeys[sCol],
          partnerPillarKey: colKeys[pCol],
          layer: 'branch',
          kind: 'chung',
          type: '沖',
          hanjaPair: `${sBranch.hanja}${pBranch.hanja}`,
          weight: sCol === 1 && pCol === 1 ? 1.6 : 1.1,
          label: labelMap[locale],
        });
      }

      // 5. Earthly Branch Wonjin Friction (원진살)
      if (WONJIN_MAP[sBranch.idx] === pBranch.idx) {
        const labelMap = {
          ko: `${colLabels[sCol]}·${colLabels[pCol]} ${sBranch.ko}${pBranch.ko} 원진(${sBranch.hanja}${pBranch.hanja}怨嗔)`,
          en: `${colLabels[sCol]} / ${colLabels[pCol]} Emotional Misread (${sBranch.hanja}${pBranch.hanja} Wonjin)`,
          id: `${colLabels[sCol]} / ${colLabels[pCol]} Salah Paham Halus (${sBranch.hanja}${pBranch.hanja} Wonjin)`,
          ja: `${colLabels[sCol]}・${colLabels[pCol]} ${sBranch.hanja}${pBranch.hanja}怨嗔`,
        };
        collisions.push({
          selfColIdx: sCol,
          partnerColIdx: pCol,
          selfPillarKey: colKeys[sCol],
          partnerPillarKey: colKeys[pCol],
          layer: 'branch',
          kind: 'wonjin',
          type: '沖',
          hanjaPair: `${sBranch.hanja}${pBranch.hanja}`,
          weight: sCol === 1 && pCol === 1 ? 1.4 : 1.0,
          label: labelMap[locale],
        });
      }
    }
  }

  // Deduplicate visual connector lines per (selfColIdx, partnerColIdx) prioritizing 沖 and Day-pillar links
  const linkMap = new Map();
  for (const item of [...collisions, ...attractions]) {
    const key = `${item.selfColIdx}-${item.partnerColIdx}-${item.type}`;
    if (!linkMap.has(key)) {
      linkMap.set(key, item);
    }
  }

  const selfHighlightCols = {
    chung: [...new Set(collisions.map((c) => c.selfColIdx))],
    hap: [...new Set(attractions.map((a) => a.selfColIdx))],
  };
  const partnerHighlightCols = {
    chung: [...new Set(collisions.map((c) => c.partnerColIdx))],
    hap: [...new Set(attractions.map((a) => a.partnerColIdx))],
  };

  return {
    colLabels,
    selfCols,
    partnerCols,
    attractions,
    collisions,
    visualLinks: [...linkMap.values()].slice(0, 7),
    selfHighlightCols,
    partnerHighlightCols,
  };
}

/**
 * Scans upcoming 90 days to find the exact 5-day Golden Time window where daily/monthly transit pillars
 * form heavenly stem unions (천간합) or spouse-palace harmonies (육합/삼합) with Partner's Day Pillar.
 */
function computeGoldenTimeWindow(selfChart, partnerChart, referenceDateInput, locale) {
  const ref = referenceDateInput ? new Date(referenceDateInput) : new Date();
  const baseUtcMs = Number.isNaN(ref.getTime()) ? Date.now() : ref.getTime();
  // Shift to KST date anchor
  const kstNow = new Date(baseUtcMs + 9 * 3600000);
  const startProbeUtc = Date.UTC(kstNow.getUTCFullYear(), kstNow.getUTCMonth(), kstNow.getUTCDate());

  const pDayStem = partnerChart.pillars.day.stem.idx;
  const pDayBranch = partnerChart.pillars.day.branch.idx;
  const sDayStem = selfChart.pillars.day.stem.idx;
  const sDayBranch = selfChart.pillars.day.branch.idx;
  const selfYongsin = computeYongsinElement(selfChart);

  const dailyRecords = [];
  for (let offset = 6; offset <= 92; offset++) {
    const dUtc = new Date(startProbeUtc + offset * 86400000);
    const y = dUtc.getUTCFullYear();
    const m = dUtc.getUTCMonth() + 1;
    const d = dUtc.getUTCDate();

    const jdn = gregorianToJdn(y, m, d);
    const dayGapja = ((jdn + 49) % 60 + 60) % 60;
    const tStemIdx = dayGapja % 10;
    const tBranchIdx = dayGapja % 12;
    const tStem = STEMS[tStemIdx];
    const tBranch = BRANCHES[tBranchIdx];

    // Solar month branch at noon KST
    const sunLon = apparentSolarLongitude(dUtc.getTime() + 3 * 3600000);
    const monthOrd = Math.floor((((sunLon - 315) % 360) + 360) % 360 / 30);
    const mBranchIdx = (monthOrd + 2) % 12;

    let dayScore = 10;
    const triggers = [];

    if (Math.abs(tStemIdx - pDayStem) === 5) {
      dayScore += 22;
      triggers.push(STEM_HAP_INFO[`${tStemIdx}-${pDayStem}`][locale]);
    }
    if (YUKHAP_MAP[tBranchIdx] === pDayBranch) {
      dayScore += 25;
      triggers.push(
        locale === 'ko'
          ? `${tBranch.ko}${partnerChart.pillars.day.branch.ko} 육합(${tBranch.hanja}${partnerChart.pillars.day.branch.hanja}合)`
          : `${tBranch.hanja}${partnerChart.pillars.day.branch.hanja} Six-Harmony`
      );
    } else if (tBranchIdx !== pDayBranch && SAMHAP_PARTNERS[pDayBranch]?.includes(tBranchIdx)) {
      dayScore += 14;
      triggers.push(
        locale === 'ko'
          ? `${tBranch.ko}${partnerChart.pillars.day.branch.ko} 삼합(${tBranch.hanja}${partnerChart.pillars.day.branch.hanja}合)`
          : `${tBranch.hanja}${partnerChart.pillars.day.branch.hanja} Trine`
      );
    }

    if (YUKHAP_MAP[tBranchIdx] === sDayBranch || Math.abs(tStemIdx - sDayStem) === 5) {
      dayScore += 11;
    }
    if (YUKHAP_MAP[mBranchIdx] === pDayBranch || SAMHAP_PARTNERS[pDayBranch]?.includes(mBranchIdx)) {
      dayScore += 13;
    }
    if (tStem.element === selfYongsin || tBranch.element === selfYongsin) {
      dayScore += 7;
    }
    if (CHUNG_MAP[tBranchIdx] === pDayBranch) {
      dayScore -= 19;
    }
    if (CHUNG_MAP[tBranchIdx] === sDayBranch) {
      dayScore -= 12;
    }

    dailyRecords.push({
      offset,
      year: y,
      month: m,
      day: d,
      pillar: makePillar(tStemIdx, tBranchIdx),
      monthBranchIdx: mBranchIdx,
      score: dayScore,
      triggers,
    });
  }

  // Find highest-scoring 5-consecutive-day window (preferring single calendar month for crisp 14-day calendar display)
  let bestStart = 0;
  let bestWindowScore = -9999;

  for (let i = 0; i <= dailyRecords.length - 5; i++) {
    const slice = dailyRecords.slice(i, i + 5);
    const sameMonth = slice[0].month === slice[4].month;
    // Also ensure there are at least 2 days before or after in the same month if possible
    const sum = slice.reduce((acc, r) => acc + r.score, 0) + (sameMonth ? 18 : 0);
    if (sum > bestWindowScore) {
      bestWindowScore = sum;
      bestStart = i;
    }
  }

  const goldenSlice = dailyRecords.slice(bestStart, bestStart + 5);
  let peakRec = goldenSlice[0];
  for (const r of goldenSlice) {
    if (r.score > peakRec.score) peakRec = r;
  }

  const targetYear = peakRec.year;
  const targetMonth = peakRec.month;
  const daysInTargetMonth = new Date(Date.UTC(targetYear, targetMonth, 0)).getUTCDate();

  // Build 14-day calendar strip centered around the 5-day golden window inside targetMonth
  const firstGoldenInMonth = goldenSlice.find((r) => r.month === targetMonth)?.day || goldenSlice[0].day;
  let gridStartDay = Math.max(1, firstGoldenInMonth - 4);
  if (gridStartDay + 13 > daysInTargetMonth) {
    gridStartDay = Math.max(1, daysInTargetMonth - 13);
  }

  const goldenDaySet = new Set(goldenSlice.filter((r) => r.month === targetMonth).map((r) => r.day));
  const calendarGrid = [];
  for (let i = 0; i < 14; i++) {
    const dNum = gridStartDay + i;
    if (dNum > daysInTargetMonth) break;
    const isGolden = goldenDaySet.has(dNum);
    const prevGolden = goldenDaySet.has(dNum - 1);
    const nextGolden = goldenDaySet.has(dNum + 1);
    calendarGrid.push({
      day: dNum,
      month: targetMonth,
      isGolden,
      isStripStart: isGolden && (!prevGolden || i === 0 || i === 7),
      isStripEnd: isGolden && (!nextGolden || i === 6 || i === 13),
      isPeak: dNum === peakRec.day && peakRec.month === targetMonth,
    });
  }

  const allTriggers = [...new Set(goldenSlice.flatMap((r) => r.triggers))];
  const fallbackTrigger = {
    ko: `${partnerChart.pillars.day.branch.ko}지 배우자궁 합(合)`,
    en: `${partnerChart.pillars.day.branch.hanja} Spouse-Palace Harmony`,
    id: `Harmoni Istana Pasangan ${partnerChart.pillars.day.branch.hanja}`,
    ja: `${partnerChart.pillars.day.branch.hanja}配偶者宮の合`,
  }[locale];

  const triggerLabel = allTriggers[0] || fallbackTrigger;
  const nextChanceMonths = 2 + ((pDayBranch + sDayStem + targetMonth) % 4); // 2 ~ 5 months

  const monthNamesEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthNamesId = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const formattedMonth = {
    ko: `${targetMonth}월`,
    en: monthNamesEn[targetMonth - 1],
    id: monthNamesId[targetMonth - 1],
    ja: `${targetMonth}月`,
  }[locale];

  const startD = goldenSlice[0];
  const endD = goldenSlice[4];
  const formattedRange = {
    ko: `${startD.month}월 ${startD.day}일 ~ ${endD.month}월 ${endD.day}일 (피크 ${peakRec.month}월 ${peakRec.day}일)`,
    en: `${monthNamesEn[startD.month - 1]} ${startD.day} to ${monthNamesEn[endD.month - 1]} ${endD.day} (Peak: ${monthNamesEn[peakRec.month - 1]} ${peakRec.day})`,
    id: `${startD.day} ${monthNamesId[startD.month - 1]} s/d ${endD.day} ${monthNamesId[endD.month - 1]} (Puncak: ${peakRec.day} ${monthNamesId[peakRec.month - 1]})`,
    ja: `${startD.month}月${startD.day}日〜${endD.month}月${endD.day}日（ピーク：${peakRec.month}月${peakRec.day}日）`,
  }[locale];

  return {
    year: targetYear,
    month: targetMonth,
    monthLabel: formattedMonth,
    days: goldenSlice.map((r) => ({ month: r.month, day: r.day, gapjaKo: r.pillar.ko, gapjaHanja: r.pillar.hanja })),
    peakDay: { month: peakRec.month, day: peakRec.day, gapjaKo: peakRec.pillar.ko, gapjaHanja: peakRec.pillar.hanja },
    rangeLabel: formattedRange,
    triggerLabel,
    nextChanceMonths,
    calendarGrid,
  };
}

// 10 Day Master Partner Inner-Mind Profiles (갑=0 .. 계=9)
const PARTNER_DM_MIND = [
  // 0: 갑(甲)
  {
    ko: {
      trait: '자존심이 곧 버팀목인 갑목(甲木) 일간',
      outer: '한 번 뱉은 이별의 말을 스스로 뒤집는 걸 무척 어색해하며 겉으로는 평소보다 더 바쁘고 단단한 척 지내고 있어.',
      hesitationBlur: '먼저 고개를 숙였다가 네가 이미 마음을 접었을까 봐 자존심이 무너질까',
      coreNeed: '누가 이기고 지는 관계가 아니라 여전히 네가 자신을 존중한다는 조용한 신호',
      scriptCore: '요즘 문득 네가 추천해 줬던 곳이 생각나서 짧게 안부만 남겨. 밥 잘 챙겨 먹어.',
    },
    en: {
      trait: 'Gap-Wood (甲木) Day Master — Pride as Armor',
      outer: 'Outwardly acting busier and firmer than usual because reversing a decision feels heavy on their pride.',
      hesitationBlur: 'reaching out first only to find you have already moved on completely',
      coreNeed: 'a calm signal of respect without blame or score-keeping',
      scriptCore: 'Passed by that place you once recommended and hoped your week has been treating you well.',
    },
    id: {
      trait: 'Pilar Hari Gap-Kayu (甲木) · Gengsi Tinggi Sebagai Perisai',
      outer: 'Dari luar kelihatan makin sibuk dan tegas karena gengsinya berat kalau harus menarik kembali kata putus.',
      hesitationBlur: 'gengsinya runtuh kalau dia chat duluan tapi ternyata kamu sudah move on',
      coreNeed: 'sinyal respek yang tenang tanpa menyalahkan siapa pun',
      scriptCore: 'Tadi sempat lewat tempat yang pernah kamu rekomendasiin, semoga minggu kamu lancar terus ya.',
    },
    ja: {
      trait: 'プライドが心の支柱である甲木（きのえ）の日干',
      outer: '一度口にした別れを自分から撤回するのが不器用で、表向きは普段より忙しく平気なふりをしています。',
      hesitationBlur: '自分から連絡して冷たく突き放されたら立ち直れないと思って',
      coreNeed: '勝ち負けではなく、今も相手を尊重しているという静かなサイン',
      scriptCore: 'ふと前に教えてくれたお店を思い出して、一言だけ。体調に気をつけて過ごしてね。',
    },
  },
  // 1: 을(乙)
  {
    ko: {
      trait: '관계의 여운을 가장 길게 품는 을목(乙木) 일간',
      outer: '사람들 앞에서는 유연하게 웃지만 밤이 되면 너와 나눴던 카톡과 사진 흔적을 몰래 다시 훑어보는 날이 많아.',
      hesitationBlur: '다시 이어졌다가 또 같은 문제로 상처받고 무너질까 봐',
      coreNeed: '추궁 없는 다정한 공기와 이번에는 다를 거라는 정서적 안전감',
      scriptCore: '날씨가 바뀌니까 문득 네 생각이 나더라. 부담 갖지 말고 요즘 잘 지내는지만 궁금했어.',
    },
    en: {
      trait: 'Eul-Wood (乙木) Day Master — Deep Lingering Vines',
      outer: 'Smiling socially by day, yet quietly revisiting old messages and shared memories late at night.',
      hesitationBlur: 'reopening the bond only to get hurt by the exact same cycle again',
      coreNeed: 'gentle warmth with zero pressure and emotional safety',
      scriptCore: 'The change in weather reminded me of you—no pressure to reply fast, just hoping you are well.',
    },
    id: {
      trait: 'Pilar Hari Eul-Kayu (乙木) · Kenangan yang Sulit Lepas',
      outer: 'Tetap ramah di depan teman-teman, tapi malam hari sering diam-diam baca ulang chat lama kalian.',
      hesitationBlur: 'takut kalau balikan nanti bakal terluka lagi oleh masalah yang sama',
      coreNeed: 'sapaan hangat tanpa tuntutan dan rasa aman secara emosional',
      scriptCore: 'Cuaca belakangan berubah terus jadi sempat kepikiran kamu. Nggak usah buru-buru balas, semoga sehat selalu ya.',
    },
    ja: {
      trait: '絆の余韻を誰보다長く抱く乙木（きのと）の日干',
      outer: '人前では柔らかく笑っていますが、夜になると昔のトーク履歴や写真を何度も見返しています。',
      hesitationBlur: 'やり直してもまた同じすれ違いで傷つくのではないかと怖くて',
      coreNeed: '責めない優しい空気と、今度は穏やかでいられるという安心感',
      scriptCore: '季節の変わり目でふと気になって。返信は気負わなくて大丈夫、元気にしてるかな。',
    },
  },
  // 2: 병(丙)
  {
    ko: {
      trait: '뜨겁게 타오르고 뒤늦게 공허함이 몰려오는 병화(丙火) 일간',
      outer: '헤어진 직후엔 홧김에 단호한 척했지만, 감정의 열기가 빠진 지금 네 빈자리가 가장 크게 체감되고 있어.',
      hesitationBlur: '화해의 말을 꺼내는 순간 자신이 너무 가벼워 보일까 봐',
      coreNeed: '무거운 사과문보다 밝고 산뜻하게 다시 숨통을 틔워 주는 한마디',
      scriptCore: '오늘 우연히 네가 좋아하던 거 보니까 반갑더라. 요즘 바쁜 거 좀 지나갔어?',
    },
    en: {
      trait: 'Byeong-Fire (丙火) Day Master — Sudden Post-Breakup Hollowness',
      outer: 'Acted decisive in the heat of the breakup, yet now feels your absence sharpest once the adrenaline faded.',
      hesitationBlur: 'worrying an apology right now might look impulsive or awkward',
      coreNeed: 'a bright, light-hearted opening rather than a heavy interrogation',
      scriptCore: 'Saw something you used to love today and smiled—has your busy schedule calmed down lately?',
    },
    id: {
      trait: 'Pilar Hari Byeong-Api (丙火) · Kehampaan Setelah Emosi Reda',
      outer: 'Sempat kelihatan tegas waktu putus karena emosi sesaat, tapi sekarang justru paling merasa kosong tanpa kamu.',
      hesitationBlur: 'khawatir kalau mulai chat duluan bakal terasa canggung atau terkesan plin-plan',
      coreNeed: 'pembuka obrolan yang ringan dan cerah, bukan bahasan berat',
      scriptCore: 'Tadi nggak sengaja lihat hal favoritmu jadi senyum sendiri. Kerjaan sibukmu kemarin sudah mulai santai?',
    },
    ja: {
      trait: '情熱が引いた後に深い空白を感じる丙火（ひのえ）の日干',
      outer: '別れた直後は勢いで強がっていたものの、熱が落ち着いた今になってあなたの不在を痛感しています。',
      hesitationBlur: '今さら連絡したら気まずい空気になりそうで切り出せずに',
      coreNeed: '重たい話し合いではなく、明るく自然に風穴を開ける一言',
      scriptCore: '今日たまたま好きだったものを見かけて懐かしくなったよ。忙しいのは少し落ち着いた？',
    },
  },
  // 3: 정(丁)
  {
    ko: {
      trait: '꺼진 듯 보여도 속불씨가 가장 오래 남는 정화(丁火) 일간',
      outer: '겉으로는 차분히 일상을 유지하지만, 혼자 불 끄고 누운 밤이면 너와의 마지막 대화를 수십 번 복기하고 있어.',
      hesitationBlur: '먼저 연락했다가 네가 차갑게 밀어낼까 봐 상처받기 두려워서',
      coreNeed: '섬세한 진심이 담긴 짧은 온기와 재촉하지 않는 기다림',
      scriptCore: '그동안 마음 정리가 조금 됐는데, 미웠던 기억보다 고마웠던 게 먼저 생각나네. 잘 지내지?',
    },
    en: {
      trait: 'Jeong-Fire (丁火) Day Master — Quiet Midnight Ember',
      outer: 'Composed during the day, yet replaying your last conversation over and over once the lights go out.',
      hesitationBlur: 'reaching out first and being met with a cold, distant wall',
      coreNeed: 'sincere, understated warmth and unhurried patience',
      scriptCore: 'As the dust settled, the moments I felt grateful for came back stronger than the hard ones. Hope you are well.',
    },
    id: {
      trait: 'Pilar Hari Jeong-Api (丁火) · Bara Rindu Tengah Malam',
      outer: 'Siang hari tampak tenang menjalani aktivitas, tapi tiap lampu kamar mati selalu memutar ulang obrolan terakhir kalian.',
      hesitationBlur: 'takut direspon dingin dan cuek kalau dia beranikan diri chat duluan',
      coreNeed: 'kehangatan tulus yang singkat serta kesabaran tanpa mendesak',
      scriptCore: 'Setelah pikiran lebih tenang, ternyata hal-hal baik dari kamu yang paling sering keingat. Semoga kamu baik-baik saja ya.',
    },
    ja: {
      trait: '消えたようで心の種火が最も長く残る丁火（ひのと）の日干',
      outer: '昼間は落ち着いて見えますが、夜ひとりで横になると最後の会話を何度も頭の中で繰り返しています。',
      hesitationBlur: '自分から連絡して素っ気なく突き放されるのが怖くて',
      coreNeed: '繊細な本心が伝わる短い温もりと、急かさない余白',
      scriptCore: '少し時間が経って、辛かったことよりありがたかった記憶ばかり思い出してる。元気にしてる？',
    },
  },
  // 4: 무(戊)
  {
    ko: {
      trait: '산처럼 무겁게 입을 닫지만 정이 쉽게 안 빠지는 무토(戊土) 일간',
      outer: '감정 변화가 느린 사람이라 이별 후에도 한동안 덤덤해 보였겠지만, 시간이 지날수록 후회가 묵직하게 쌓이는 중이야.',
      hesitationBlur: '현실적인 문제를 해결할 확신 없이 흔들었다가 무책임해 보일까 봐',
      coreNeed: '감정 기복 없이 안정된 네 근황과 편안한 현실 대화의 물꼬',
      scriptCore: '문득 전에 물어보려던 게 생각나서 연락했어. 요즘 일이나 컨디션은 좀 어때?',
    },
    en: {
      trait: 'Mu-Earth (戊土) Day Master — Silent Mountain Gravity',
      outer: 'Slow to show emotion at first, yet regret builds heavier with every passing week rather than fading.',
      hesitationBlur: 'reaching out before feeling confident that practical issues can be solved',
      coreNeed: 'steady emotional composure and an easy, grounded topic to reply to',
      scriptCore: 'Remembered something practical I meant to ask—how have work and your energy been lately?',
    },
    id: {
      trait: 'Pilar Hari Mu-Tanah (戊土) · Gunung Pendiam yang Susah Move On',
      outer: 'Awalnya tampak datar karena lambat memproses emosi, tapi makin lama justru rasa menyesalnya makin menumpuk berat.',
      hesitationBlur: 'takut terlihat tidak bertanggung jawab kalau belum yakin masalah kemarin bisa beres',
      coreNeed: 'sikap tenang yang stabil dan topik praktis sehari-hari yang gampang dibalas',
      scriptCore: 'Tiba-tiba keingat satu hal yang kemarin sempat mau kutanyain. Kerjaan dan kondisi kamu belakangan gimana?',
    },
    ja: {
      trait: '山のように寡黙でも情が深く残る戊土（つちのえ）の日干',
      outer: '感情の動きがゆっくりな分、別れた直後より時間が経つほど後悔が重く積み上がっています。',
      hesitationBlur: '現実的な問題を解決できる確信がないまま連絡するのは無責任だと思って',
      coreNeed: '感情の波がない落ち着いた近況と、答えやすい日常のきっかけ',
      scriptCore: 'ふと前に聞こうと思っていたことを思い出して。最近お仕事や体調はどう？',
    },
  },
  // 5: 기(己)
  {
    ko: {
      trait: '익숙한 온기와 손길을 끝내 못 잊는 기토(己土) 일간',
      outer: '네가 당연하게 챙겨 주던 사소한 습관들이 일상 곳곳에 걸려 있어서, 밥을 먹거나 귀가할 때마다 허전함을 삼키고 있어.',
      hesitationBlur: '서운했던 기억을 다시 꺼내게 될까 봐 말을 고르느라',
      coreNeed: '다그치지 않는 다정한 안부와 여전히 내 편이 되어 줄 것 같은 포근함',
      scriptCore: '오늘 저녁 공기 보니까 너랑 자주 걷던 길이 생각나네. 감기 조심하고 따뜻한 하루 보내.',
    },
    en: {
      trait: 'Gi-Earth (己土) Day Master — Craving Familiar Warmth',
      outer: 'Every small daily routine still carries your imprint, leaving quiet waves of emptiness on the way home.',
      hesitationBlur: 'overthinking the right words so old disappointments do not resurface',
      coreNeed: 'gentle everyday care that feels safe and welcoming',
      scriptCore: 'The evening air reminded me of our usual walk—stay warm and take good care this week.',
    },
    id: {
      trait: 'Pilar Hari Gi-Tanah (己土) · Merindukan Kehangatan yang Akrab',
      outer: 'Kebiasaan kecil sehari-hari masih mengingatkan dia padamu, bikin hati terasa sepi tiap perjalanan pulang.',
      hesitationBlur: 'kebanyakan mikir memilih kata supaya kekecewaan lama nggak kebuka lagi',
      coreNeed: 'perhatian kecil yang tulus, hangat, dan menenangkan',
      scriptCore: 'Angin sore hari ini ngingetin jalan yang biasa kita lewatin bareng. Jaga kesehatan dan jangan telat makan ya.',
    },
    ja: {
      trait: '慣れ親しんだ温もりを忘れられない己土（つちのと）の日干',
      outer: '日常の小さな習慣のあちこちにあなたの記憶が残っていて、帰り道や食事のたびに寂しさを噛みしめています。',
      hesitationBlur: '昔のわだかまりを蒸し返すことになりそうで言葉を選びすぎて',
      coreNeed: '急かさない優しい気遣いと、ホッとできる穏やかな一言',
      scriptCore: '今日の夜風でよく一緒に歩いた道を思い出したよ。風邪ひかないように暖かくしてね。',
    },
  },
  // 6: 경(庚)
  {
    ko: {
      trait: '칼처럼 단호해 보여도 내 사람에겐 의리가 깊은 경금(庚金) 일간',
      outer: '결단할 땐 차갑게 선을 그은 것처럼 보이지만, 속으로는 자신이 너무 모질게 말했던 순간을 계속 자책하고 있어.',
      hesitationBlur: '스스로 그은 선을 번복할 명분이 마땅치 않아서',
      coreNeed: '감정 호소 대신 깔끔하고 담백한 명분 하나를 슬쩍 건네주는 센스',
      scriptCore: '잠깐 확인할 게 있어서 연락했어. 지난번에 말했던 그 건은 잘 마무리됐는지 궁금해서.',
    },
    en: {
      trait: 'Gyeong-Metal (庚金) Day Master — Sharp Edge, Deep Loyalty',
      outer: 'Drew a sharp boundary during the breakup, yet secretly regrets speaking too harshly in that final moment.',
      hesitationBlur: 'lacking a clean, dignified pretext to cross the line they drew themselves',
      coreNeed: 'a crisp, practical reason to reply rather than heavy emotional pleading',
      scriptCore: 'Quick check-in—just wondered how that matter you mentioned last month ended up.',
    },
    id: {
      trait: 'Pilar Hari Gyeong-Logam (庚金) · Tegas di Luar, Setia di Dalam',
      outer: 'Waktu putus kelihatan menarik garis tegas, padahal dalam hati terus menyesali ucapannya yang terlalu keras.',
      hesitationBlur: 'belum menemukan alasan praktis yang pas buat melewati batas yang dia buat sendiri',
      coreNeed: 'alasan singkat yang rapi dan dewasa tanpa drama emosional panjang',
      scriptCore: 'Mau nanya sebentar, urusan yang waktu itu sempat kamu ceritain bulan lalu sudah beres dengan lancar?',
    },
    ja: {
      trait: '鋭く見えても一度結んだ縁に義理堅い庚金（かのえ）の日干',
      outer: '別れ際はきっぱり線を引いたように見えますが、内心では言い過ぎた言葉をずっと悔やんでいます。',
      hesitationBlur: '自分で引いた線を越えるための自然な口実が見つからなくて',
      coreNeed: '感情的な訴えよりも、さっぱりと返信しやすい具体的な口実',
      scriptCore: 'ちょっと確認したくて連絡したよ。前に話していた件、その後うまく片付いたかな？',
    },
  },
  // 7: 신(辛)
  {
    ko: {
      trait: '예민하고 도도한 방어막 뒤에 상처를 숨긴 신금(辛金) 일간',
      outer: '상처받기 싫어서 일부러 더 차갑고 완벽한 척 방어벽을 세웠지만, 사실 네 SNS나 프사 변화를 누구보다 예민하게 체크해.',
      hesitationBlur: '먼저 다가갔다가 거절당하면 감당할 수 없을 만큼 자존심이 다칠까 봐',
      coreNeed: '네가 한층 정돈되고 매력적으로 잘 지내는 모습과 부드러운 호의 한 스푼',
      scriptCore: '문득 네 안목이면 알 것 같아서 가볍게 물어봐. 요즘은 좀 평안하게 지내고 있어?',
    },
    en: {
      trait: 'Sin-Metal (辛金) Day Master — Crystal Armor Over Tender Pride',
      outer: 'Put up an icy shield to avoid getting hurt, while quietly noticing every subtle change in your profile.',
      hesitationBlur: 'fearing a painful sting to their delicate self-respect if rejected',
      coreNeed: 'seeing you poised and thriving, paired with a tasteful, low-stakes compliment',
      scriptCore: 'Thought of your taste on something today and wanted to say hi—hope life has been peaceful lately.',
    },
    id: {
      trait: 'Pilar Hari Sin-Logam (辛金) · Perisai Dingin Penutup Rasa Kangen',
      outer: 'Sengaja pasang tembok dingin biar nggak sakit hati, padahal dia yang paling peka ngecek perubahan foto profil dan story kamu.',
      hesitationBlur: 'takut harga dirinya hancur kalau dia mulai duluan tapi dicuekin',
      coreNeed: 'melihat kamu tampil rapi dan bahagia, ditambah sapaan halus yang menghargai seleranya',
      scriptCore: 'Tadi kepikiran selera kamu soal sesuatu dan pengen nyapa sebentar. Semoga hari-harimu tenang belakangan ini.',
    },
    ja: {
      trait: '繊細で凛とした防御壁の裏に傷を隠す辛金（かのと）の日干',
      outer: '傷つきたくなくて冷たく完璧なふりをしていますが、実は誰よりもあなたのSNSや変化を気にしています。',
      hesitationBlur: '自分から歩み寄って拒絶されたらプライドが耐えられないと思って',
      coreNeed: '落ち着いて魅力的に過ごすあなたの姿と、センスを認める柔らかな一言',
      scriptCore: 'あなたのセンスなら詳しいかなと思ってふと思い出したよ。最近は穏やかに過ごせてる？',
    },
  },
  // 8: 임(壬)
  {
    ko: {
      trait: '깊은 바다처럼 속내를 감추고 밤마다 파도치는 임수(壬水) 일간',
      outer: '어디서든 태연하게 잘 어울리는 듯 보이지만, 깊은 속마음은 아무에게도 털어놓지 못한 채 혼자 그리움을 삼키고 있어.',
      hesitationBlur: '감정이 한 번 터지면 걷잡을 수 없이 흔들릴 자신을 알아서',
      coreNeed: '구속하거나 답을 강요하지 않는 넓은 여백과 자연스러운 밤 시간의 공명',
      scriptCore: '밤공기가 차분해서 문득 잘 지내나 궁금했어. 답장 부담 갖지 말고 오늘도 좋은 밤 보내.',
    },
    en: {
      trait: 'Im-Water (壬水) Day Master — Still Ocean Surface, Deep Undertow',
      outer: 'Effortlessly social on the surface, yet keeping deep longing locked inside without telling a single friend.',
      hesitationBlur: 'knowing once those held-back feelings open up, the wave will overwhelm them',
      coreNeed: 'spacious freedom without pressure for labels, timed gently in the evening',
      scriptCore: 'Quiet night air made me wonder how you have been—no rush to answer, just wishing you a restful evening.',
    },
    id: {
      trait: 'Pilar Hari Im-Air (壬水) · Permukaan Tenang, Ombak Rindu di Dasar',
      outer: 'Di luar kelihatan santai bergaul seperti biasa, tapi memendam rasa kangen sendirian tanpa cerita ke satu teman pun.',
      hesitationBlur: 'sadar kalau perasaannya dibuka sedikit saja, gelombang rindunya bakal sulit ditahan',
      coreNeed: 'ruang lega tanpa desakan status, dikirim lembut pada malam yang tenang',
      scriptCore: 'Udara malam ini tenang banget jadi sempat kepikiran kabar kamu. Santai aja balasnya, selamat istirahat malam ini ya.',
    },
    ja: {
      trait: '深い海のように本音を秘めて夜ごとに揺れる壬水（みずのえ）の日干',
      outer: '誰とでも平然と過ごしているように見えて、本当の恋しさは誰にも打ち明けず一人で抱え込んでいます。',
      hesitationBlur: '一度感情の堰を切ったら歯止めが利かなくなる自分が分かっていて',
      coreNeed: '答えを急かさず束縛しない余白と、静かな夜の時間に届く一言',
      scriptCore: '夜の空気が静かでふと元気かなと思って。返信は気楽でいいからね、ゆっくり休んでね。',
    },
  },
  // 9: 계(癸)
  {
    ko: {
      trait: '작은 기억 하나에도 마음이 젖어드는 계수(癸水) 일간',
      outer: '사소하게 스친 노래나 계절 냄새에도 네 기억이 선명하게 올라와서, 사실 마음속에선 아직 이별이 끝나지 않았어.',
      hesitationBlur: '네가 이미 새 일상으로 완전히 넘어갔을까 봐 혼자 겁이 나서',
      coreNeed: '차가운 거리감을 녹여 주는 다정한 기척과 아직 미워하지 않는다는 안도감',
      scriptCore: '우연히 우리가 같이 듣던 노래가 나와서 잠깐 멈췄어. 요즘 별일 없이 평안하지?',
    },
    en: {
      trait: 'Gye-Water (癸水) Day Master — Morning Mist Soaked in Memory',
      outer: 'A single song or seasonal scent still brings you back vividly; inwardly, the chapter has not closed at all.',
      hesitationBlur: 'quietly fearing you have already stepped into a brand-new life without them',
      coreNeed: 'a tender sign that there is no resentment left between you',
      scriptCore: 'A song we used to listen to came on today and made me smile—hope your days have been gentle.',
    },
    id: {
      trait: 'Pilar Hari Gye-Air (癸水) · Embun Pagi yang Penuh Ingatan',
      outer: 'Satu lagu atau aroma hujan saja langsung bikin ingatannya tentangmu hidup lagi; di dalam hatinya cerita kalian belum selesai.',
      hesitationBlur: 'diam-diam takut kamu sudah benar-benar bahagia di hidup baru tanpanya',
      coreNeed: 'tanda hangat bahwa sudah tidak ada rasa marah atau dendam di antara kalian',
      scriptCore: 'Tadi lagu yang dulu sering kita dengerin bareng tiba-tiba keputar dan bikin senyum. Semoga kamu sehat dan tenang terus ya.',
    },
    ja: {
      trait: '小さな記憶ひとつで心が潤み揺れる癸水（みずのと）の日干',
      outer: 'ふと流れた曲や季節の匂いだけで記憶が鮮明によみがえり、心の中ではまだ別れが終わっていません。',
      hesitationBlur: 'あなたがもう新しい日常へ完全に進んでしまったのではないかと臆病になって',
      coreNeed: '冷たい距離を溶かす優しい気配と、嫌われていないという安心感',
      scriptCore: 'たまたまよく聴いていた曲が流れて懐かしくなったよ。最近変わりなく穏やかに過ごしてる？',
    },
  },
];

const THERMOMETER_STAGES = {
  ko: ['정리', '무심', '미련', '그리움', '재회 희망'],
  en: ['Moving On', 'Guarded', 'Lingering', 'Deep Longing', 'Hoping to Reunite'],
  id: ['Mulai Move On', 'Jaga Jarak', 'Gagal Move On', 'Kangen Berat', 'Pengen Balikan'],
  ja: ['整理', '無心', '未練', '恋しさ', '復縁希望'],
};

const THERMOMETER_CALLOUTS = {
  ko: [
    '감정을 깊숙이 눌러뒀어',
    '괜찮은 척 방어하고 있어',
    '문득문득 네 흔적을 찾아',
    '아직 너를 떠올려',
    '다시 시작할 틈을 보고 있어',
  ],
  en: [
    'Suppressing feelings deep down',
    'Hiding behind a cool shield',
    'Quietly checking your traces',
    'Still thinking of you at night',
    'Waiting for a sign to restart',
  ],
  id: [
    'Memendam perasaan jauh di dalam',
    'Pura-pura kuat di balik sikap dingin',
    'Diam-diam masih kepoin jejakmu',
    'Masih sering keingat kamu tiap malam',
    'Menunggu celah aman buat mulai lagi',
  ],
  ja: [
    '感情を奥深くに押し込めている',
    '平気なふりで防御している',
    'ふとした瞬間に面影を探している',
    'まだあなたを思い出している',
    'やり直すきっかけを待っている',
  ],
};

const YONGSIN_RX = {
  Wood: {
    ko: {
      color: '포레스트 민트 · 올리브 그린',
      direction: '동쪽 창가 · 식물과 나무 결이 살아 있는 카페',
      itemToClear: '침대 머리맡에 방치된 마른 꽃이나 멈춘 시계, 오래된 영수증 더미',
      vibe: '아침 햇살처럼 산뜻하고 생동감 있는 프로필 사진',
    },
    en: {
      color: 'Forest Mint & Olive Green',
      direction: 'East-facing window or a botanical wood-toned cafe',
      itemToClear: 'Dried flowers, stopped watches, or cluttered paper receipts near your bedside',
      vibe: 'Fresh, sunlit profile photo showing natural forward momentum',
    },
    id: {
      color: 'Hijau Mint & Olive Green',
      direction: 'Jendela menghadap Timur atau kafe bernuansa kayu dan tanaman hijau',
      itemToClear: 'Bunga kering, jam mati, atau tumpukan struk lama di dekat tempat tidurmu',
      vibe: 'Foto profil cerah dengan cahaya pagi alami yang segar',
    },
    ja: {
      color: 'フォレストミント・オリーブグリーン',
      direction: '東向きの窓辺・観葉植物と木の温もりがあるカフェ',
      itemToClear: '枕元のドライフラワーや止まった時計、古いレシートの束',
      vibe: '朝の光のように爽やかで自然なプロフィール写真',
    },
  },
  Fire: {
    ko: {
      color: '로즈 코랄 · 웜 버건디',
      direction: '남쪽 방향 · 따뜻한 간접 조명이 켜진 라운지',
      itemToClear: '서랍 깊숙이 구겨 넣은 전 연인 관련 메모와 어둡고 습한 현관 신발장 정리',
      vibe: '따뜻한 조명 아래 미소가 살짝 감도는 생기와 온기',
    },
    en: {
      color: 'Rose Coral & Warm Burgundy',
      direction: 'Southward direction or a lounge lit with warm ambient lamps',
      itemToClear: 'Crumpled old notes in dark drawers and clutter blocking your entryway',
      vibe: 'Warm-toned lighting that highlights effortless vitality',
    },
    id: {
      color: 'Rose Coral & Merah Burgundy Hangat',
      direction: 'Arah Selatan atau lounge dengan pencahayaan lampu kuning hangat',
      itemToClear: 'Catatan lama yang kusut di dalam laci gelap serta sepatu berantakan di pintu masuk',
      vibe: 'Pencahayaan hangat yang memancarkan senyum tenang dan energi positif',
    },
    ja: {
      color: 'ローズコーラル・ウォームバーガンディ',
      direction: '南の方角・暖色系の間接照明が灯るラウンジ',
      itemToClear: '引き出しの奥の古いメモや、暗く散らかった玄関まわり',
      vibe: '暖かい照明の下で自然な血色と余裕が伝わる雰囲気',
    },
  },
  Earth: {
    ko: {
      color: '소프트 아이보리 · 샴페인 골드',
      direction: '익숙한 동네 중심가 · 세라믹과 베이지 톤 공간',
      itemToClear: '깨지거나 이가 나간 머그컵, 쓰지 않으면서 쌓아 둔 옛 선물 포장지',
      vibe: '흔들림 없이 정돈된 일상과 편안한 여유가 느껴지는 무드',
    },
    en: {
      color: 'Soft Ivory & Champagne Gold',
      direction: 'Familiar neighborhood center or a serene ceramic-and-beige space',
      itemToClear: 'Chipped mugs and unused old gift boxes gathering dust',
      vibe: 'Grounded, unhurried calm that radiates emotional stability',
    },
    id: {
      color: 'Soft Ivory & Champagne Gold',
      direction: 'Area favorit yang tenang seperti kafe bernuansa krem dan keramik hangat',
      itemToClear: 'Gelas retak serta kotak kado lama berdebu yang tidak terpakai',
      vibe: 'Ketenangan dewasa yang rapi, stabil, dan bebas kesan galau',
    },
    ja: {
      color: 'ソフトアイボリー・シャンパンゴールド',
      direction: '馴染みのある街の中心・ベージュや陶器の落ち着いた空間',
      itemToClear: '欠けたマグカップや、使わずに溜め込んだ古いギフト箱',
      vibe: '揺らぎのない整った日常と穏やかな余裕が漂うムード',
    },
  },
  Metal: {
    ko: {
      color: '크리스프 화이트 · 실버 펄',
      direction: '서쪽 방향 · 미니멀하고 시야가 탁 트인 공간',
      itemToClear: '휴대폰 갤러리의 감정 섞인 캡처본과 거울 위의 얼룩',
      vibe: '군더더기 없이 단정하고 세련된 실루엣의 근황 한 컷',
    },
    en: {
      color: 'Crisp White & Silver Pearl',
      direction: 'Westward direction or a clean, minimalist space with open views',
      itemToClear: 'Anxious chat screenshots in your phone gallery and smudges on your bedroom mirror',
      vibe: 'Clean, poised silhouette with understated confidence',
    },
    id: {
      color: 'Putih Bersih & Silver Pearl',
      direction: 'Arah Barat atau ruangan minimalis dengan pemandangan terbuka',
      itemToClear: 'Screenshot chat lama yang menguras emosi di galeri HP serta cermin kamar yang buram',
      vibe: 'Siluet rapi dan elegan yang memancarkan rasa percaya diri',
    },
    ja: {
      color: 'クリスプホワイト・シルバーパール',
      direction: '西の方角・ミニマルで視界がすっきり開けた空間',
      itemToClear: 'スマホ内の不安なスクショ画像と、部屋の鏡の曇り',
      vibe: '無駄のない凛とした洗練が伝わる近況ショット',
    },
  },
  Water: {
    ko: {
      color: '미드나잇 네이비 · 옵시디언 블랙',
      direction: '북쪽 방향 · 물가 산책로나 밤 공기가 조용한 창가',
      itemToClear: '세탁을 미룬 침구류와 밤마다 불안을 키우던 알림 켜진 부계정',
      vibe: '깊고 차분한 밤의 여운처럼 궁금증을 자아내는 절제된 피드',
    },
    en: {
      color: 'Midnight Navy & Obsidian Black',
      direction: 'Northward direction, waterside paths, or a quiet evening window',
      itemToClear: 'Unwashed bedding and late-night notification triggers that fuel overthinking',
      vibe: 'Quiet, mysterious composure that invites curiosity rather than explaining everything',
    },
    id: {
      color: 'Midnight Navy & Hitam Obsidian',
      direction: 'Arah Utara, area tepi air/pantai, atau jendela malam yang tenang',
      itemToClear: 'Sprei lama yang belum diganti dan notifikasi akun kedua yang memicu overthinking tengah malam',
      vibe: 'Ketenangan misterius yang bikin dia penasaran sama kabarmu sekarang',
    },
    ja: {
      color: 'ミッドナイトネイビー・オブシディアンブラック',
      direction: '北の方角・水辺の遊歩道や夜風が静かな窓際',
      itemToClear: '後回しにしていた寝具の洗濯と、夜更けに不安を煽る通知設定',
      vibe: 'すべてを語らず静かな余韻で興味を引き寄せる落ち着いた投稿',
    },
  },
};

const OPTIMAL_HOUR_SLOTS = [
  { branchIdx: 0, ko: '자시 직전 밤 22:40 ~ 23:30', en: '10:40 PM to 11:30 PM', id: '22.40 s/d 23.30 WIB (malam)', ja: '夜 22:40〜23:30' },
  { branchIdx: 1, ko: '밤 21:50 ~ 22:40', en: '9:50 PM to 10:40 PM', id: '21.50 s/d 22.40 WIB (malam)', ja: '夜 21:50〜22:40' },
  { branchIdx: 2, ko: '아침 08:10 ~ 09:00', en: '8:10 AM to 9:00 AM', id: '08.10 s/d 09.00 WIB (pagi)', ja: '朝 08:10〜09:00' },
  { branchIdx: 3, ko: '저녁 20:15 ~ 21:15', en: '8:15 PM to 9:15 PM', id: '20.15 s/d 21.15 WIB (malam)', ja: '夜 20:15〜21:15' },
  { branchIdx: 4, ko: '오후 17:30 ~ 18:30', en: '5:30 PM to 6:30 PM', id: '17.30 s/d 18.30 WIB (sore)', ja: '夕方 17:30〜18:30' },
  { branchIdx: 5, ko: '오후 16:00 ~ 17:10', en: '4:00 PM to 5:10 PM', id: '16.00 s/d 17.10 WIB (sore)', ja: '午後 16:00〜17:10' },
  { branchIdx: 6, ko: '오후 14:10 ~ 15:10', en: '2:10 PM to 3:10 PM', id: '14.10 s/d 15.10 WIB (siang)', ja: '午後 14:10〜15:10' },
  { branchIdx: 7, ko: '점심 직후 12:30 ~ 13:20', en: '12:30 PM to 1:20 PM', id: '12.30 s/d 13.20 WIB (siang)', ja: '昼 12:30〜13:20' },
  { branchIdx: 8, ko: '오전 10:20 ~ 11:20', en: '10:20 AM to 11:20 AM', id: '10.20 s/d 11.20 WIB (pagi)', ja: '午前 10:20〜11:20' },
  { branchIdx: 9, ko: '오전 09:10 ~ 10:00', en: '9:10 AM to 10:00 AM', id: '09.10 s/d 10.00 WIB (pagi)', ja: '午前 09:10〜10:00' },
  { branchIdx: 10, ko: '저녁 19:20 ~ 20:10', en: '7:20 PM to 8:10 PM', id: '19.20 s/d 20.10 WIB (malam)', ja: '夜 19:20〜20:10' },
  { branchIdx: 11, ko: '밤 21:10 ~ 22:10', en: '9:10 PM to 10:10 PM', id: '21.10 s/d 22.10 WIB (malam)', ja: '夜 21:10〜22:10' },
];

function buildActionRules(selfVoc, partnerVoc, breakupStatus, partnerTenGodGroup, goldenTime, locale) {
  const sName = selfVoc.short;
  const pName = partnerVoc.short;
  const harmonyBranchIdx = YUKHAP_MAP[0] ?? 1;

  if (locale === 'ko') {
    const rule1ByStatus = {
      recent: {
        title: `${partnerVoc.toPerson} 지금 연락하면 안 돼`,
        visible: `${selfVoc.casualCall}, ${partnerVoc.withWa} 헤어진 지 얼마 안 됐다고 했지. 지금 ${partnerVoc.topic} 아직 감정이 굳어 있어서, 이때 먼저 연락하면 헤어진 이유만 다시 떠올리게 돼.`,
        blur1: `${goldenTime.monthLabel} 골든타임 전까지는 SNS 염탐도 멈추고 완전히 침묵을 지켜`,
        mid: '그래야 ',
        blur2: `${partnerVoc.subject} 먼저 네 빈자리를 불안하게 체감하게 돼`,
      },
      still_talking: {
        title: `연락이 이어진다고 연인처럼 다 주면 안 돼`,
        visible: `${selfVoc.casualCall}, 헤어진 뒤에도 ${partnerVoc.withWa} 연락이 닿고 있구나. 반가운 신호지만 지금처럼 애매한 온도로 다 받아주면 재회 결단을 오히려 미루게 돼.`,
        blur1: `답장 간격을 지금보다 1.5배 늦추고 밤 11시 이후 감정 대화는 먼저 끊어`,
        mid: '그래야 ',
        blur2: `${partnerVoc.subject} 너를 완전히 놓칠까 봐 조급해져`,
      },
      long_no_contact: {
        title: `갑자기 장문의 사과나 추억 이야기부터 꺼내면 안 돼`,
        visible: `${selfVoc.casualCall}, 연락이 끊긴 시간이 길었던 만큼 첫 단추가 정말 중요해. 쌓였던 마음을 한 번에 쏟아내면 ${partnerVoc.topic} 다시 방어벽부터 올리게 돼.`,
        blur1: `${goldenTime.monthLabel} ${goldenTime.days[0].day}일 전까지는 프로필 분위기를 먼저 산뜻하게 바꿔 둬`,
        mid: '그래야 ',
        blur2: `짧은 한 줄 연락에도 ${partnerVoc.subject} 경계 없이 답장을 보내`,
      },
      blocked: {
        title: `우회 계정이나 다른 번호로 절대 두드리면 안 돼`,
        visible: `${selfVoc.casualCall}, 차단이라는 벽 앞에서 마음이 많이 무너졌지. 하지만 차단은 감정이 완전히 식어서가 아니라 지금 감당할 자신이 없다는 강한 방어 반응이야.`,
        blur1: `최소 ${goldenTime.monthLabel} 골든타임까지는 어떤 우회 접촉도 멈추고 숨을 고르자`,
        mid: '그래야 ',
        blur2: `${partnerVoc.subject} 스스로 차단을 풀고 네 근황을 확인하러 들어와`,
      },
    };

    const r1 = rule1ByStatus[breakupStatus] || rule1ByStatus.recent;

    const rule2ByTenGod = {
      비겁: {
        title: `${pName}의 자존심을 건드리는 잘잘못 따지기 금지`,
        body: `${partnerVoc.topic} 사주에 비겁(자존심·주체성) 기운이 강해서, 누가 더 잘못했는지 따지는 순간 마음이 닫혀 버려. 골든타임에 다시 대화가 열리면 과거 시시비비 대신 "그땐 나도 여유가 없었네"라는 짧은 인정 한마디로 상대가 내려올 계단을 놓아 줘.`,
      },
      식상: {
        title: `무겁고 우울한 분위기 대신 생기와 호기심 남기기`,
        body: `${partnerVoc.topic} 식상(표현·감각) 기운이 발달해 있어서 무거운 감정 추궁을 가장 버거워해. 프로필이나 근황에서 슬픈 티를 완전히 지우고, 네가 새로운 취미나 일상에 집중하며 환하게 지내는 한 컷을 남겨 두면 ${partnerVoc.subject} 먼저 궁금증을 참지 못하게 돼.`,
      },
      재성: {
        title: `막연한 감정 호소보다 달라진 현실 리듬 보여주기`,
        body: `${partnerVoc.topic} 재성(현실 감각·결과)이 강해 말뿐인 약속보다 눈에 보이는 변화를 믿어. 둘이 자주 부딪혔던 생활 패턴이나 연락 습관이 실제로 정돈됐다는 인상을 줄 때, ${partnerVoc.topic} "이번엔 진짜 다를 수 있겠다"고 확신하게 돼.`,
      },
      관성: {
        title: `선 넘는 재촉을 멈추고 예의 있는 거리감 유지하기`,
        body: `${partnerVoc.topic} 관성(책임·체면·기준) 기운이 중심을 잡고 있어서 감정적으로 몰아붙이면 큰 부담을 느껴. 답장이 조금 늦더라도 재촉하지 않고 담백하고 정돈된 말투를 유지해야 ${partnerVoc.subject} 너를 다시 신뢰할 수 있는 파트너로 바라봐.`,
      },
      인성: {
        title: `생각이 많은 ${pName}에게 확답을 재촉하지 않기`,
        body: `${partnerVoc.topic} 인성(사유·수용·신중함)이 깊어 마음은 이미 흔들려도 행동으로 옮기기까지 예열 시간이 필요해. 첫 연락 후 바로 "우리 다시 만날 거야?"라고 묻기보다 두세 번 편안한 일상 안부를 주고받으며 안전한 온도를 깔아 줘야 해.`,
      },
    };

    const r2 = rule2ByTenGod[partnerTenGodGroup] || rule2ByTenGod.비겁;
    const r3 = {
      title: `골든타임 첫 답장이 오면 20분 여백 뒤 짧게 받기`,
      body: `${goldenTime.rangeLabel} 구간에 ${partnerVoc.subject} 반응하거나 네 메시지에 답장이 오면, 1분 만에 바로 장문으로 덮치지 마. 15~25분 정도 숨을 고른 뒤 상대의 답장 길이와 비슷한 호흡으로 가볍게 받아야 대화가 끊기지 않고 자연스럽게 만남 약속으로 이어져.`,
    };

    return [
      { num: '01', ...r1 },
      { num: '02', ...r2 },
      { num: '03', ...r3 },
    ];
  }

  if (locale === 'id') {
    const r1Map = {
      recent: {
        title: `Jangan buru-buru chat ${pName} sekarang`,
        visible: `${sName}, karena kalian baru saja putus, pertahanan emosi ${pName} masih kaku. Kalau kamu memaksa chat sekarang, dia malah cuma teringat alasan bertengkar kemarin.`,
        blur1: `berhenti kepoin sosmed dia dan jaga jeda tenang sampai Golden Window ${goldenTime.monthLabel}`,
        mid: 'Dengan begitu, ',
        blur2: `${pName} justru bakal duluan merasa kehilangan kamu`,
      },
      still_talking: {
        title: `Jangan kasih perhatian penuh seolah masih pacaran`,
        visible: `${sName}, masih bisa chat sama ${pName} itu sinyal bagus, tapi kalau kamu selalu siap sedia kapan pun, dia malah menunda keputusan buat balikan resmi.`,
        blur1: `beri jeda balas 1,5x lebih santai dan akhiri duluan obrolan baper lewat jam 11 malam`,
        mid: 'Dengan begitu, ',
        blur2: `${pName} bakal mulai takut kehilangan kamu beneran`,
      },
      long_no_contact: {
        title: `Hindari chat panjang yang tiba-tiba mengungkit masa lalu`,
        visible: `${sName}, setelah lama lost contact, kalimat pertama menentukan segalanya. Chat curhat berat secara mendadak bakal bikin ${pName} langsung pasang tembok lagi.`,
        blur1: `rapikan dulu vibe foto profilmu dengan segar sebelum masuk bulan ${goldenTime.monthLabel}`,
        mid: 'Dengan begitu, ',
        blur2: `satu kalimat sapaan ringan pun bakal dibalas ${pName} tanpa rasa curiga`,
      },
      blocked: {
        title: `Jangan pernah pakai nomor kedua atau akun fake`,
        visible: `${sName}, diblokir memang bikin sesak, tapi blokir biasanya tanda dia belum sanggup mengatur emosinya sendiri, bukan karena perasaannya nol.`,
        blur1: `hentikan semua usaha menghubungi lewat jalur lain sampai Golden Window ${goldenTime.monthLabel}`,
        mid: 'Dengan begitu, ',
        blur2: `${pName} sendiri yang bakal membuka blokir untuk mengecek kabarmu`,
      },
    };
    const r1 = r1Map[breakupStatus] || r1Map.recent;
    return [
      { num: '01', ...r1 },
      {
        num: '02',
        title: `Sentuh kode psikologi Saju ${pName} tanpa menyalahkan`,
        body: `Berdasarkan struktur Sepuluh Bintang (${partnerTenGodGroup}) di Saju ${pName}, berdebat soal siapa yang salah hanya menutup pintu hatinya. Tunjukkan keseharianmu yang tenang dan tertata supaya rasa penasarannya bangkit sendiri.`,
      },
      {
        num: '03',
        title: `Jaga jeda tenang 20 menit saat balasan pertamanya masuk`,
        body: `Saat komunikasi terbuka di periode ${goldenTime.rangeLabel}, jangan langsung membalas panjang dalam 1 menit. Tarik napas 15 sampai 25 menit lalu balas dengan panjang kalimat yang seimbang supaya obrolan mengalir alami ke janji ketemu.`,
      },
    ];
  }

  if (locale === 'ja') {
    const r1Map = {
      recent: {
        title: `今すぐ${pName}に連絡してはいけない`,
        visible: `${sName}、別れて間もない今は${pName}の感情がまだ固まっている時期。ここで焦って連絡すると、別れた理由ばかりを思い出させてしまいます。`,
        blur1: `${goldenTime.monthLabel}のゴールデンタイムまではSNSの詮索も止めて静かな沈黙を守ること`,
        mid: 'そうしてこそ、',
        blur2: `${pName}の方から先にあなたの不在を強く意識し始めます`,
      },
      still_talking: {
        title: `連絡が続いていても恋人時代と同じ温度で尽くさない`,
        visible: `${sName}、別れた後も連絡が取れるのは良い兆しですが、曖昧なまま全てを受け止めると復縁の決断を先延ばしにさせてしまいます。`,
        blur1: `返信の間隔を少し空け、深夜の感情的なやり取りは自分から切り上げること`,
        mid: 'そうしてこそ、',
        blur2: `${pName}の中に「本当に失うかもしれない」という焦りが生まれます`,
      },
      long_no_contact: {
        title: `いきなり長文の謝罪や思い出話を送らない`,
        visible: `${sName}、空白期間が長かった分、最初の一言がすべてを左右します。溜めていた想いを一度にぶつけると${pName}は再び警戒してしまいます。`,
        blur1: `${goldenTime.monthLabel}に入る前にまずプロフィールの雰囲気を明るく整えておくこと`,
        mid: 'そうしてこそ、',
        blur2: `短い一言の連絡にも${pName}が構えずに返信できるようになります`,
      },
      blocked: {
        title: `別アカウントや別の番号から絶対に追いかけない`,
        visible: `${sName}、ブロックという壁に深く傷ついたよね。でもブロックは無関心ではなく、揺れる感情を処理しきれない強い防衛反応です。`,
        blur1: `${goldenTime.monthLabel}のゴールデンタイムまでは迂回連絡を一切やめて自分の呼吸を取り戻すこと`,
        mid: 'そうしてこそ、',
        blur2: `${pName}が自らブロックを解除してあなたの近況を確かめに来ます`,
      },
    };
    const r1 = r1Map[breakupStatus] || r1Map.recent;
    return [
      { num: '01', ...r1 },
      {
        num: '02',
        title: `${pName}の通変星（${partnerTenGodGroup}）に合わせた距離感を守る`,
        body: `${pName}の命式は過去の正しさを詰められるほど心を閉ざす構造です。悲壮感を消し、日常を整えて穏やかに過ごす気配を見せることで、相手の無意識の未練と好奇心が自然に動き出します。`,
      },
      {
        num: '03',
        title: `ゴールデンタイムの初返信には20分の余白を置く`,
        body: `${goldenTime.rangeLabel}の間に反応が返ってきても、即座に長文で返さないでください。15〜25分ほど呼吸を置き、相手と同じ文量・温度感で返すことで再会の約束までスムーズに繋がります。`,
      },
    ];
  }

  // Default English ('en')
  const r1EnMap = {
    recent: {
      title: `Do not text ${pName} right now`,
      visible: `${sName}, since the breakup is still fresh, ${pName}'s emotional defenses are still rigid. Reaching out too early only reactivates the reason you separated.`,
      blur1: `pause social-media checking and hold complete radio silence until the ${goldenTime.monthLabel} Golden Window`,
      mid: 'Only then will ',
      blur2: `${pName} feel the weight of your absence first`,
    },
    still_talking: {
      title: `Stop offering relationship perks in a gray zone`,
      visible: `${sName}, staying in touch with ${pName} keeps the door ajar, but giving full emotional access right now removes their urgency to commit again.`,
      blur1: `slow your reply cadence by 1.5x and end late-night emotional chats first`,
      mid: 'Only then will ',
      blur2: `${pName} realize they could truly lose you`,
    },
    long_no_contact: {
      title: `Never open with a heavy apology paragraph`,
      visible: `${sName}, after a long silence, the first touchpoint decides everything. Pouring out months of emotion at once will immediately raise ${pName}'s guard.`,
      blur1: `refresh your profile aura quietly ahead of ${goldenTime.monthLabel}`,
      mid: 'Only then will ',
      blur2: `${pName} reply naturally to a light one-line opener`,
    },
    blocked: {
      title: `Never bypass a block with backup accounts`,
      visible: `${sName}, seeing a block hurts deeply—yet in Saju psychology, blocking is an overwhelm shield, not indifference.`,
      blur1: `cease every indirect attempt until the ${goldenTime.monthLabel} transit softens their Spouse Palace`,
      mid: 'Only then will ',
      blur2: `${pName} unblock quietly to check how you are doing`,
    },
  };
  const r1En = r1EnMap[breakupStatus] || r1EnMap.recent;
  return [
    { num: '01', ...r1En },
    {
      num: '02',
      title: `Disarm ${pName}'s core Ten-God defense without blame`,
      body: `${pName}'s chart carries strong protective pride—debating who was right or wrong shuts the door immediately. Let your visible routine look calm, poised, and self-possessed so curiosity replaces defensiveness.`,
    },
    {
      num: '03',
      title: `Match their pace with a 20-minute breathing gap`,
      body: `When contact reopens during ${goldenTime.rangeLabel}, resist sending a wall of text within sixty seconds. Give it 15–25 minutes and mirror their message length so the exchange flows naturally into meeting in person.`,
    },
  ];
}

function buildSixChapters({
  locale,
  selfResolved,
  partnerResolved,
  selfVoc,
  partnerVoc,
  compatibility,
  matrix,
  reunionProbability,
  thermometer,
  goldenTime,
  selfYongsin,
  partnerTenGodGroup,
  openingLuckRx,
  breakupStatus,
}) {
  const sDay = selfResolved.chart.pillars.day;
  const pDay = partnerResolved.chart.pillars.day;
  const sElMeta = ELEMENT_META[sDay.stem.element];
  const pElMeta = ELEMENT_META[pDay.stem.element];
  const yongMeta = ELEMENT_META[selfYongsin];
  const dmMind = PARTNER_DM_MIND[pDay.stem.idx][locale];

  const attractionSummary = matrix.attractions.length > 0
    ? matrix.attractions.map((a) => a.label).join(', ')
    : (locale === 'ko' ? '오행 상호 보완 인력' : locale === 'ja' ? '五行の相互補完引力' : locale === 'id' ? 'tarikan saling melengkapi Lima Elemen' : 'complementary Five-Element pull');

  const collisionSummary = matrix.collisions.length > 0
    ? matrix.collisions.map((c) => c.label).join(', ')
    : (locale === 'ko' ? '미세한 감정 속도 차이' : locale === 'ja' ? '繊細な感情速度のズレ' : locale === 'id' ? 'perbedaan ritme emosi yang halus' : 'subtle emotional pacing shifts');

  // Next new-love window calculation (distinct from ex reunion golden time)
  const newLoveMonth = ((goldenTime.month + 1) % 12) + 1;
  const partnerIdealEl = ELEMENT_META[selfYongsin];

  if (locale === 'ko') {
    return [
      {
        num: '01',
        code: 'Chapter 01',
        title: '두 사람의 성향',
        accentTitle: '두 사람의 성향',
        tocItems: [
          '연애할 때 나의 진짜 기질과 애착 방식',
          `연애할 때 ${partnerVoc.short}의 숨겨진 본성`,
          '처음 서로에게 강하게 끌렸던 명리학적 이유',
          '사랑하면서도 감정 속도가 어긋났던 지점',
        ],
        paragraphs: [
          `${selfVoc.casualCall}, 네 명식의 중심인 일주는 ${sDay.ko}(${sDay.hanja})일주야. ${sDay.stem.ko}${sElMeta.ko}(${sDay.stem.hanja}${sElMeta.hanja}) 일간을 타고난 너는 마음을 열기 전엔 신중하지만, 한 번 내 사람이라고 확신하면 내 에너지를 아낌없이 내어주는 깊은 애착을 가지고 있어. 배우자궁인 일지 ${sDay.branch.ko}(${sDay.branch.hanja}) 자리 역시 관계의 진정성과 정서적 교감을 무엇보다 중요하게 여기는 구조야.`,
          `반면 ${partnerVoc.topic} ${pDay.ko}(${pDay.hanja})일주로, ${dmMind.trait}의 결을 지녔어. 연애 초반에는 자신의 매력을 분명하게 보여주며 다가오지만, 관계가 깊어지고 갈등이나 스트레스가 찾아오면 감정을 말로 풀기보다 자기만의 동굴이나 침묵 속으로 숨어 버리는 방어 패턴을 가지고 있지.`,
          `두 사람이 처음 만났을 때 자석처럼 끌렸던 건 우연이 아니야. 두 사람의 명식을 겹쳐 보면 ${attractionSummary} 작용을 포함해 총 ${matrix.attractions.length}곳의 합(合)과 오행 보완 고리가 작동하고 있거든. 내가 갖지 못한 결을 상대가 채워 주기 때문에 스쳐 지나가기 힘든 강한 잔상이 남는 인연이야.`,
          `하지만 끌림이 강한 만큼 기대치도 높았어. 너는 불안할수록 대화로 바로 확인하고 안심하고 싶어 하는 반면, ${partnerVoc.topic} 감정이 과부하되면 일단 거리를 두고 식히려는 성향이라 '확인하려는 마음'과 '숨으려는 마음'이 어긋나며 피로가 쌓였던 거야.`,
        ],
      },
      {
        num: '02',
        code: 'Chapter 02',
        title: '이별의 진짜 이유와 그 사람의 속마음',
        accentTitle: `${partnerVoc.short}의 진짜 속마음`,
        tocItems: [
          `${partnerVoc.subject} 이별 직전 말하지 못했던 한계`,
          '지금 밤마다 떠오르는 너에 대한 기억',
          '연락을 망설이게 만드는 자존심과 두려움',
          `마음 온도계(${thermometer.stageLabel})가 다시 오르는 결정적 조건`,
        ],
        paragraphs: [
          `겉으로 내세운 이별 사유 뒤에 숨은 진짜 이유는 '애정이 식어서'라기보다 '내가 이 관계를 잘 해낼 수 있을까' 하는 심리적 탈진에 가까웠어. ${partnerVoc.short} 명식의 중심 십성인 ${partnerTenGodGroup} 기운이 압박을 받을 때, 상대를 실망시키는 자기 모습을 견디기 힘들어 먼저 손을 놓는 선택을 하곤 해.`,
          `그래서 지금 ${partnerVoc.short} 마음 온도계는 5단계 중 '${thermometer.stageLabel}' 구간에 머물러 있어. ${dmMind.outer} 특히 하루 일과가 끝나고 긴장이 풀리는 밤 시간대마다 네가 해줬던 다정한 말이나 함께 웃던 사소한 장면이 불쑥 치고 올라와 마음을 흔들고 있어.`,
          `그런데도 선뜻 카톡이나 전화를 못 걸고 있는 건 ${dmMind.hesitationBlur} 망설이고 있기 때문이야. 두 사람의 재회 확률이 ${reunionProbability}%로 산출된 핵심 근거도 바로 이 미완의 감정선과 배우자궁의 잔류 인력에 있어.`,
          `${partnerVoc.short}의 닫힌 방어막이 풀리려면 지금 필요한 건 눈물 섞인 설득이 아니야. ${dmMind.coreNeed}이 느껴질 때, 비로소 상대는 자신이 세워 둔 벽을 스스로 허물고 한 발짝 다가오게 돼.`,
        ],
      },
      {
        num: '03',
        code: 'Chapter 03',
        title: '재회 골든타임과 연락 시나리오',
        accentTitle: '재회 골든타임 시나리오',
        tocItems: [
          `왜 하필 ${goldenTime.rangeLabel}이 골든타임인가`,
          '상대가 먼저 연락할 흐름 vs 내가 먼저 건네야 할 타이밍',
          `${pDay.stem.ko}목/화/토/금/수 일간 맞춤 답장을 부르는 첫 한 줄`,
          '첫 답장 이후 재회 약속까지 이어가는 3단계 대화 호흡',
        ],
        paragraphs: [
          `향후 90일간의 일진과 월운 천문 궤도를 전수 대조한 결과, 두 사람에게 가장 강력하게 문이 열리는 재회 골든타임은 ${goldenTime.rangeLabel}이야. 이 닷새 동안 세운과 일진에서 ${goldenTime.triggerLabel} 기운이 ${partnerVoc.short}의 일주(${pDay.hanja})를 직접 감싸 안으면서, 평소 억누르던 그리움과 회귀 본능이 최고조에 달하거든.`,
          `특히 피크일인 ${goldenTime.peakDay.month}월 ${goldenTime.peakDay.day}일(${goldenTime.peakDay.gapjaKo}일) 전후에는 ${partnerVoc.subject} 먼저 네 프로필을 반복 확인하거나 우연을 가장한 신호를 보낼 가능성이 가장 높아. 만약 피크일 저녁까지 먼저 연락이 오지 않는다면, 그때가 바로 네가 준비된 한 줄을 먼저 던져야 할 정확한 골든 타이밍이야.`,
          `첫 연락 문장은 절대 길면 안 돼. ${openingLuckRx.optimalTimeSlot} 시간대에 맞춰 "${openingLuckRx.firstMessageScript}"처럼 답장 부담을 덜어 주면서도 따뜻한 여운만 남기는 한 줄이 가장 치명적이야. 이 시기를 그냥 흘려보내면 다음 합(合) 운은 약 ${goldenTime.nextChanceMonths}개월 뒤에야 다시 돌아와.`,
          `답장이 오면 1단계는 가벼운 근황 2~3회 주고받기, 2단계는 상대가 편안해하는 짧은 공감("맞아, 너 원래 그랬지")으로 옛 친밀감 깨우기, 3단계는 "이번 주 잠깐 커피 한 잔 마실래?"처럼 30~40분짜리 가벼운 낮·초저녁 만남으로 연결하는 거야. 재회 이야기는 반드시 직접 얼굴을 보고 눈을 맞춘 뒤에 꺼내야 해.`,
        ],
      },
      {
        num: '04',
        code: 'Chapter 04',
        title: '재회 확률을 높이는 행동 수칙 & 개운 처방',
        accentTitle: '재회 행동 수칙 & 개운법',
        tocItems: [
          '현재 이별 상태에서 절대 밟으면 안 되는 지뢰',
          '골든타임 전까지 SNS·프로필 정밀 세팅법',
          `내 용신(${yongMeta.ko}·${yongMeta.hanja})을 살리는 공간·색상 개운 처방`,
          '상대의 무의식적 추격 본능을 다시 깨우는 법',
        ],
        paragraphs: [
          `지금 네 상황에서 가장 경계해야 할 금기는 불안함을 달래려고 상대의 감정을 시험하거나 공동 지인을 통해 근황을 캐묻는 행동이야. 귀가 예민한 시기에 제3자를 통한 소문이 들어가면 ${partnerVoc.topic} 다시 마음을 걸어 잠그게 돼.`,
          `SNS와 메신저 프로필은 '슬픈 이별 노래·의미심장한 저격 글귀·과장된 유흥 사진' 세 가지를 모두 지워야 해. 대신 ${openingLuckRx.vibe}으로 딱 한 장만 단정하게 걸어 두고, 스토리 업로드는 주 1회 이하로 줄여 '잘 지내는 것 같은데 정확히 뭘 하는지 궁금한 여백'을 만들어 줘.`,
          `네 사주의 균형을 살려 주는 핵심 수호 기운인 용신(用神)은 ${yongMeta.ko}(${yongMeta.hanja}) 오행이야. 먼저 방 안에서 ${openingLuckRx.itemToClear}부터 말끔히 비워 정체된 이별의 탁기를 걷어 내자. 그리고 일상 착장이나 소품에 ${openingLuckRx.color} 포인트를 더하고, ${openingLuckRx.direction}에서 시간을 보내면 네 본연의 매력이 빠르게 회복돼.`,
          `사람은 누구나 '나만 바라보며 무너져 있는 사람'보다 '나 없이도 단단하게 빛나는데 여전히 나에게 작은 온기를 남겨 둔 사람'을 다시 잡고 싶어 해. 네 페이스를 되찾는 순간, 관계의 주도권은 자연스럽게 네 손으로 돌아오게 되어 있어.`,
        ],
      },
      {
        num: '05',
        code: 'Chapter 05',
        title: '다시 만나도 같은 상처를 반복하지 않으려면',
        accentTitle: '충·원진 해독 처방',
        tocItems: [
          `두 사람 사주에서 부딪히는 ${matrix.collisions.length}곳의 충돌 지점 해부`,
          '다툼이 시작될 때 작동하는 서로의 무의식 방어기제',
          '재회 직후 가장 중요한 첫 3개월 대화 처방전',
          '나를 깎아먹지 않고 나를 지키는 사랑의 원칙',
        ],
        paragraphs: [
          `재회보다 더 중요한 건 다시 만났을 때 똑같은 이유로 또 울지 않는 거야. 두 사람의 명식 매트릭스를 보면 ${collisionSummary} 흐름이 놓여 있어. 평소에는 서로를 강하게 자극하는 매력이 되지만, 피곤하거나 예민한 날에는 상대의 무심한 말투 하나를 '나를 덜 사랑한다는 증거'로 오해하기 쉬운 자리야.`,
          `갈등이 생기면 너는 그 자리에서 바로 풀어야 숨이 쉬어지고, ${partnerVoc.topic} 최소 반나절은 혼자 생각을 정리해야 말이 나오는 기질이야. 이 시차를 모른 채 몰아붙이거나 입을 닫아 버렸던 게 지난 이별의 가장 아픈 도화선이었어.`,
          `다시 손을 잡게 된다면 첫 3개월 동안 딱 하나의 약속만 정해 둬. 감정이 올라올 때 "지금 당장 결론 내지 말고 오늘 밤 10시에 다시 이야기하자"라고 '감정 냉각 시간'을 예고하는 거야. 연락 두절이 아니라 돌아올 시간을 못 박아 두는 것만으로도 두 사주의 충(沖) 에너지는 70% 이상 중화돼.`,
          `무엇보다 재회했다고 해서 상대의 기분을 맞추느라 네 기준을 전부 낮추지 마. 네가 네 감정과 일상을 소중히 대할 때 ${partnerVoc.short} 역시 너를 함부로 대하지 못하고 오래도록 아끼게 돼.`,
        ],
      },
      {
        num: '06',
        code: 'Chapter 06',
        title: '재회 vs 새 인연, 나를 지키는 최종 선택',
        accentTitle: '재회 vs 새 인연',
        tocItems: [
          '내게 다가올 새로운 인연의 결',
          '새 인연을 만나기 좋은 시기',
          '나와 가장 편안하게 잘 맞는 사람의 성향',
          '재회 vs 새 인연, 나에게 맞는 최종 선택',
        ],
        paragraphs: [
          `${selfVoc.casualCall}, ${partnerVoc.withWa} 다시 이어질 확률이 ${reunionProbability}%로 분명히 살아 있지만, 간호사 언니로서 꼭 해주고 싶은 말이 있어. 네 사주 원국에는 ${partnerVoc.short} 말고도 앞으로 다가올 새로운 정인·정관 계열의 반듯한 인연운 역시 분명히 준비되어 있어.`,
          `만약 새 인연으로 시선을 돌린다면, 네 배우자궁이 새로운 도화와 합을 맺는 ${newLoveMonth}월 무렵부터 소개나 새로운 모임, 일적인 연결 고리를 통해 너를 한결 편안하게 아껴 줄 사람이 들어오기 시작해.`,
          `너와 가장 오래 안정적으로 맞는 사람은 네 용신인 ${partnerIdealEl.ko}(${partnerIdealEl.hanja}) 기운을 넉넉히 품어 감정 기복이 적고, 문제가 생겼을 때 회피하지 않고 다정한 말로 먼저 안심시켜 주는 성향의 사람이야.`,
          `최종 처방을 내릴게. ${goldenTime.rangeLabel} 골든타임까지는 오늘 처방전대로 차분히 준비해서 후회 없이 딱 한 번만 문을 두드려 봐. 그때 ${partnerVoc.subject} 자신의 몫만큼 걸어 나온다면 성숙해진 2막을 시작하면 되고, 만약 그때도 여전히 회피한다면 미련 없이 손을 놓고 ${newLoveMonth}월의 새 인연을 맞이해도 좋아. 어떤 선택을 하든 제일 소중한 건 언제나 '너 자신'이니까.`,
        ],
      },
    ];
  }

  if (locale === 'id') {
    return [
      {
        num: '01',
        code: 'Chapter 01',
        title: 'Karakter Cinta Dua Hati',
        accentTitle: 'Karakter Cinta Dua Hati',
        tocItems: [
          'Karakter asli & gaya sayang kamu saat pacaran',
          `Sifat tersembunyi ${partnerVoc.short} saat menghadapi tekanan`,
          'Alasan Saju kenapa kalian langsung klik sejak awal',
          'Titik perbedaan ritme emosi yang memicu kelelahan',
        ],
        paragraphs: [
          `${selfVoc.short}, Pilar Hari kamu adalah ${sDay.en} (${sDay.hanja}) berelemen ${sElMeta.id}. Kamu tipe yang hati-hati sebelum benar-benar membuka hati, tapi begitu percaya pada seseorang, kamu memberikan ketulusan dan kesetiaan yang luar biasa dalam.`,
          `Sebaliknya, ${partnerVoc.short} membawa Pilar Hari ${pDay.en} (${pDay.hanja}), yaitu ${dmMind.trait}. Saat stres atau terjadi salah paham, dia cenderung menarik diri ke ruang diamnya sendiri dibanding langsung membicarakan perasaan.`,
          `Chemistry kuat di awal pertemuan kalian bukan kebetulan. Matriks Empat Pilar menunjukkan ${matrix.attractions.length} titik Harmoni (合: ${attractionSummary}) yang saling mengisi kekosongan elemen di Saju masing-masing.`,
          `Namun saat kamu butuh kepastian lewat obrolan langsung sedangkan ${partnerVoc.short} butuh waktu menyendiri untuk mendinginkan kepala, selisih ritme inilah yang pelan-pelan menumpuk jadi salah paham.`,
        ],
      },
      {
        num: '02',
        code: 'Chapter 02',
        title: 'Alasan Sebenarnya Putus & Isi Hati Mantan',
        accentTitle: `Isi Hati ${partnerVoc.short}`,
        tocItems: [
          `Kelelahan batin yang tidak sempat diucapkan ${partnerVoc.short}`,
          'Kenangan tentangmu yang paling sering muncul tiap malam',
          'Gengsi dan rasa takut yang menahannya chat duluan',
          `Kunci utama menaikkan lagi termometer rindu (${thermometer.stageLabel})`,
        ],
        paragraphs: [
          `Di balik alasan yang terucap di permukaan, akar perpisahan kalian sebenarnya lebih dekat ke kelelahan mental dibanding hilangnya rasa sayang. Saat energi ${partnerTenGodGroup} di Saju ${partnerVoc.short} tertekan, dia memilih mundur duluan karena takut terus mengecewakan ekspektasimu.`,
          `Malam ini, termometer hati ${partnerVoc.short} berada di tahap '${thermometer.stageLabel}'. ${dmMind.outer}`,
          `Kenapa dia belum berani chat duluan? Karena ${dmMind.hesitationBlur}. Peluang balikan sebesar ${reunionProbability}% ditopang kuat oleh tarikan Istana Pasangan kalian yang masih aktif.`,
          `Untuk meluluhkan tembok pertahanannya, yang dia butuhkan bukanlah desakan emosional panjang, melainkan ${dmMind.coreNeed}.`,
        ],
      },
      {
        num: '03',
        code: 'Chapter 03',
        title: 'Golden Window Balikan & Skenario Chat Pertama',
        accentTitle: 'Skenario Golden Window',
        tocItems: [
          `Kenapa ${goldenTime.rangeLabel} adalah Golden Window terbaik kalian`,
          'Peluang dia chat duluan vs momen terbaik kamu memulai',
          'Contoh chat 1 baris yang dirancang pas untuk Pilar Hari dia',
          '3 langkah obrolan santai sampai berhasil ngopi bareng lagi',
        ],
        paragraphs: [
          `Hasil pemindaian transit astronomi 90 hari ke depan menunjukkan pintu terkuat kalian terbuka pada ${goldenTime.rangeLabel}. Selama 5 hari ini, energi ${goldenTime.triggerLabel} menyentuh langsung Pilar Hari ${partnerVoc.short} (${pDay.hanja}) dan mengangkat rasa kangennya ke titik puncak.`,
          `Khususnya sekitar hari puncak ${goldenTime.peakDay.day}/${goldenTime.peakDay.month}, peluang ${partnerVoc.short} mengecek profilmu atau memberi kode halus sangat tinggi. Kalau sampai malam hari puncak dia masih gengsi memulai, itulah waktu paling tepat buat kamu mengirim satu kalimat pembuka.`,
          `Kirimkan di jam terbaik ${openingLuckRx.optimalTimeSlot}: "${openingLuckRx.firstMessageScript}". Jika periode 5 hari ini terlewat begitu saja, gelombang Harmoni serupa berikutnya baru datang sekitar ${goldenTime.nextChanceMonths} bulan lagi.`,
          `Begitu dia membalas: (1) balas santai 2 sampai 3 chat ringan soal kabar harian, (2) selipkan satu kalimat hangat yang membangkitkan keakraban lama tanpa membahas putus, lalu (3) ajak ngopi santai 30 sampai 40 menit di kafe yang nyaman. Simpan obrolan soal hubungan sampai kalian tatap muka langsung.`,
        ],
      },
      {
        num: '04',
        code: 'Chapter 04',
        title: 'Aturan Sikap & Resep Hoki Lima Elemen (Yongsin)',
        accentTitle: 'Aturan Sikap & Resep Hoki',
        tocItems: [
          'Pantangan terbesar sesuai kondisi putus kalian saat ini',
          'Cara mengatur vibe Instagram & profil WA sebelum Golden Window',
          `Resep warna & ruang Elemen Pelindung (${yongMeta.id} · ${yongMeta.hanja})`,
          'Membangkitkan kembali insting mengejar di hati dia',
        ],
        paragraphs: [
          `Hindari mencari tahu kabarnya lewat teman bersama atau mengunggah story sindiran galau. Tekanan tidak langsung seperti itu justru membuat ${partnerVoc.short} kembali mengunci diri.`,
          `Pastikan foto profil dan story kamu memancarkan ${openingLuckRx.vibe}: tenang, terawat, dan menyisakan sedikit ruang penasaran yang positif.`,
          `Elemen Pelindung (Yongsin) Sajumu adalah ${yongMeta.id} (${yongMeta.hanja}). Singkirkan ${openingLuckRx.itemToClear}, tambahkan aksen warna ${openingLuckRx.color}, dan luangkan waktu di ${openingLuckRx.direction} untuk memulihkan magnet pesona alamilah dirimu.`,
          `Begitu kamu kembali bersinar dengan ritmemu sendiri tanpa terlihat hancur, daya tarik hubungan ini otomatis berbalik memihak padamu.`,
        ],
      },
      {
        num: '05',
        code: 'Chapter 05',
        title: 'Cara Memutus Siklus Agar Luka Lama Tidak Terulang',
        accentTitle: 'Penawar Benturan Saju',
        tocItems: [
          `Membedah ${matrix.collisions.length} titik gesekan (沖) di antara dua Saju`,
          'Refleks pertahanan bawah sadar saat kalian mulai berdebat',
          'Resep komunikasi 3 bulan pertama setelah resmi balikan',
          'Prinsip mencintai tanpa mengorbankan harga dirimu sendiri',
        ],
        paragraphs: [
          `Yang jauh lebih penting dari sekadar balikan adalah memastikan kamu tidak menangis lagi karena masalah yang sama. Matriks Saju kalian mencatat titik gesekan: ${collisionSummary}. Di hari yang lelah, balasan singkat mudah disalahartikan sebagai tanda cinta yang berkurang.`,
          `Kamu cenderung ingin menyelesaikan masalah detik itu juga supaya tenang, sedangkan ${partnerVoc.short} butuh jeda setengah hari sendirian sebelum bisa bicara jernih.`,
          `Sepakati satu aturan sederhana selama 3 bulan pertama setelah balikan: setiap kali emosi naik, sebutkan jam kembali ("Kita jeda dulu ya, lanjut ngobrol jam 10 malam ini") alih-alih diam tanpa kepastian. Satu kebiasaan ini meredam lebih dari 70% energi benturan Saju kalian.`,
          `Jangan pernah menurunkan standar dan harga dirimu demi menjaga mood pasangan. Semakin tenang kamu menghargai batasanmu sendiri, semakin tulus pula ${partnerVoc.short} menghormati dan menjagamu.`,
        ],
      },
      {
        num: '06',
        code: 'Chapter 06',
        title: 'Balikan vs Cinta Baru: Keputusan Terbaik untuk Hatimu',
        accentTitle: 'Balikan vs Cinta Baru',
        tocItems: [
          'Sinyal jodoh baru yang juga sedang mendekat ke Sajumu',
          'Bulan terbaik pintu cinta baru mulai terbuka',
          'Tipe pasangan yang paling menenangkan Istana Pasanganmu',
          'Resep penutup: kapan bertahan dan kapan melangkah maju',
        ],
        paragraphs: [
          `${selfVoc.short}, meskipun peluang balikan dengan ${partnerVoc.short} masih kuat di angka ${reunionProbability}%, kamu tidak pernah terjebak hanya pada satu jalan. Sajumu juga menyimpan jalur jodoh baru yang dewasa dan siap menghargaimu.`,
          `Jika kamu memilih membuka lembaran baru, energi pertemuan baru mulai aktif sekitar bulan ke-${newLoveMonth} lewat kolaborasi kerja, komunitas, atau kenalan sahabat tepercaya.`,
          `Sosok yang paling menenangkan batinmu adalah seseorang yang kaya akan elemen ${partnerIdealEl.id} (${partnerIdealEl.hanja}): stabil secara emosi, tidak suka ghosting saat ada masalah, dan menenangkan lewat komunikasi hangat.`,
          `Resep akhir untukmu: ikuti panduan ini dengan tenang sampai Golden Window ${goldenTime.rangeLabel} dan ketuk pintunya satu kali saja tanpa penyesalan. Kalau ${partnerVoc.short} melangkah menyambutmu, bangun babak kedua yang lebih dewasa; kalau dia masih menghindar, lepaskan dengan kepala tegak dan sambut kebahagiaan barumu di bulan ke-${newLoveMonth}.`,
        ],
      },
    ];
  }

  if (locale === 'ja') {
    return [
      {
        num: '01',
        code: 'Chapter 01',
        title: '二人の本質と恋愛傾向',
        accentTitle: '二人の本質と恋愛傾向',
        tocItems: [
          '恋愛におけるあなたの本当の魅力と愛着スタイル',
          `恋をしたときに現れる${partnerVoc.short}の隠れた本性`,
          '最初にお互いが強く惹かれ合った命理学的な理由',
          '愛し合いながらも感情の速度がすれ違ったポイント',
        ],
        paragraphs: [
          `${selfVoc.short}、あなたの命式の中心である日柱は${sDay.hanja}（${sElMeta.ja}の気）。心を開くまでは慎重ですが、一度信じた相手には惜しみなく愛情を注ぐ深い誠実さを持っています。配偶者宮である日支（${sDay.branch.hanja}）も、表面的な駆け引きより心の結びつきを重視する構造です。`,
          `一方、${partnerVoc.short}は${pDay.hanja}の日柱で、${dmMind.trait}を持っています。ストレスや葛藤が限界に達すると、言葉で説明する前に自分の殻や沈黙に閉じこもってしまう防衛パターンがあります。`,
          `二人が出会った瞬間に強く惹かれ合ったのは偶然ではありません。二つの命式を重ねると、${attractionSummary}をはじめ計${matrix.attractions.length}箇所の「合」と五行の補完関係が働いており、簡単には忘れられない強い引力が刻まれています。`,
          `ただ、不安なときほどすぐ話し合って安心したいあなたと、感情が溢れると一度距離を置いて冷まそうとする${partnerVoc.short}の間で、「確かめたい心」と「隠れたい心」の時差が重なったことがすれ違いの原因でした。`,
        ],
      },
      {
        num: '02',
        code: 'Chapter 02',
        title: '別れの本当の理由とあの人の本音',
        accentTitle: `${partnerVoc.short}の本当の本音`,
        tocItems: [
          `${partnerVoc.short}が別れ際に言えなかった心の限界`,
          '今、夜ごとによみがえっているあなたの記憶',
          '連絡をためらわせているプライドと恐れ',
          `心の温度計（${thermometer.stageLabel}）が再び上がる決定的な条件`,
        ],
        paragraphs: [
          `表向きの別れの理由の裏にある本音は、「愛情が冷めた」というより「このまま関係をうまく続けられる自信がない」という心の消耗に近いものでした。${partnerVoc.short}の中心通変星（${partnerTenGodGroup}）がプレッシャーを受けると、相手を失望させる自分に耐えられず先に手を離してしまうことがあります。`,
          `そのため現在、${partnerVoc.short}の心の温度計は5段階のうち「${thermometer.stageLabel}」にあります。${dmMind.outer}`,
          `それでも自分から連絡できずにいるのは、${dmMind.hesitationBlur}ためらっているからです。復縁確率が${reunionProbability}%と算出された最大の根拠も、この未完の感情と配偶者宮に残る引力にあります。`,
          `頑なな防御壁を解く鍵は、涙ながらの説得ではなく${dmMind.coreNeed}です。それを感じ取ったとき、相手は自ら壁を下ろして歩み寄ってきます。`,
        ],
      },
      {
        num: '03',
        code: 'Chapter 03',
        title: '復縁ゴールデンタイムと連絡シナリオ',
        accentTitle: '復縁ゴールデンタイム',
        tocItems: [
          `なぜ${goldenTime.rangeLabel}がゴールデンタイムなのか`,
          '相手から連絡が来る流れ vs 自分から送るべきタイミング',
          `${pDay.stem.hanja}日干の心を動かす最初の一行メッセージ`,
          '初返信から再会の約束まで繋げる3ステップの呼吸',
        ],
        paragraphs: [
          `今後90日間の日辰と月運の天文軌道を照合した結果、二人の扉が最も強く開く復縁ゴールデンタイムは${goldenTime.rangeLabel}です。この5日間、運気から${goldenTime.triggerLabel}の気が${partnerVoc.short}の日柱（${pDay.hanja}）を包み込み、抑えていた恋しさがピークに達します。`,
          `特にピーク日の${goldenTime.peakDay.month}月${goldenTime.peakDay.day}日（${goldenTime.peakDay.gapjaHanja}日）前後は、相手からプロフィールを見に来たり小さなサインが届く可能性が最も高まります。ピーク日の夜までに動きがなければ、あなたから一通目を送る絶好のタイミングです。`,
          `連絡は${openingLuckRx.optimalTimeSlot}の時間帯に、「${openingLuckRx.firstMessageScript}」のように返信の負担を与えず温かい余韻だけを残す一行が最適です。この時期を逃すと次の強い合の運気は約${goldenTime.nextChanceMonths}ヶ月後になります。`,
          `返信が来たら、①軽い近況を2〜3往復、②昔の親しみが蘇る短い共感、③「今週少しだけお茶しない？」と30〜40分の軽い対面に繋げましょう。復縁の核心は必ず直接会って目を見てから切り出してください。`,
        ],
      },
      {
        num: '04',
        code: 'Chapter 04',
        title: '復縁確率を高める行動ルール＆開運処方',
        accentTitle: '行動ルール＆開運法',
        tocItems: [
          '現在の別れ状態で絶対に踏んではいけない地雷',
          'ゴールデンタイムまでのSNS・プロフィール設定術',
          `あなたの用神（${yongMeta.ja}）を活かす空間・カラーの開運処方`,
          '相手の無意識の「追いかけたい本能」を呼び覚ます方法',
        ],
        paragraphs: [
          `今もっとも避けるべき禁忌は、不安を埋めるために共通の知人を通じて近況を探ったり、SNSで意味深な投稿をして相手の反応を試すことです。第三者経由の気配は${partnerVoc.short}の警戒心を強めてしまいます。`,
          `SNSやアイコンからは悲壮感を完全に消し、${openingLuckRx.vibe}を一つだけ整えておきましょう。「元気そうだけれど今何をしているのか気になる余白」が最大の引力になります。`,
          `あなたの命式のバランスを整える守護五行（用神）は「${yongMeta.ja}」です。まずは部屋から${openingLuckRx.itemToClear}を片付けて停滞した別れの気を払い、${openingLuckRx.color}を身につけて${openingLuckRx.direction}で過ごすと本来の魅力が一気に蘇ります。`,
          `人は「自分のことばかり考えて崩れている相手」より、「自分がいなくても凛と輝いているのに、小さな温もりを残してくれている相手」をもう一度掴みたいと願うものです。`,
        ],
      },
      {
        num: '05',
        code: 'Chapter 05',
        title: 'やり直しても同じ傷を繰り返さないために',
        accentTitle: '冲・怨嗔の解毒処方',
        tocItems: [
          `二人の命式でぶつかり合う${matrix.collisions.length}箇所の衝突ポイント解剖`,
          '喧嘩が始まるときに作動するお互いの防衛機制',
          '復縁直後の最初の3ヶ月を乗り切る対話の処方箋',
          '自分を削らずに自分を守る愛の基準',
        ],
        paragraphs: [
          `復縁そのものより大切なのは、再び手を取った後に同じ理由で泣かないことです。二人の命式マトリックスには${collisionSummary}の作用があり、余裕がない日ほど相手の素っ気ない一言を「愛されていない証拠」と誤解しやすい構造があります。`,
          `問題が起きたとき、すぐ話し合って解消したいあなたと、最低でも半日は一人で頭を整理したい${partnerVoc.short}の「冷却時間の差」を知っておくだけで衝突の大半は防げます。`,
          `再開後の最初の3ヶ月は、「今すぐ結論を出さず、今日の夜10時にまた話そう」と再開時刻を約束してクールダウンするルールを一つだけ決めてください。これだけで命式の冲（沖）の摩擦は7割以上和らぎます。`,
          `何より、復縁したからといって相手の機嫌を取るために自分の基準をすべて下げないこと。あなたが自分の心と日常を大切に扱うほど、${partnerVoc.short}もあなたを丁寧に大切にするようになります。`,
        ],
      },
      {
        num: '06',
        code: 'Chapter 06',
        title: '復縁 vs 新しいご縁、私を守る最終選択',
        accentTitle: '復縁 vs 新しい恋',
        tocItems: [
          'あなたの命式に近づいている新しいご縁の質',
          '新しい恋の扉が開く正確な時期',
          'あなたを最も安心させてくれる相手の傾向',
          '復縁か新しい恋か、今のあなたに最も幸せな最終処方',
        ],
        paragraphs: [
          `${selfVoc.short}、${partnerVoc.short}との復縁確率は${reunionProbability}%と確かに生きていますが、あなたの命式にはそれだけでなく、これから巡ってくる誠実な新しい良縁の流れもしっかり用意されています。`,
          `もし新しい恋へ目を向けるなら、配偶者宮に新しい合が巡る${newLoveMonth}月頃から、紹介や仕事・新しい集まりを通じて自然体であなたを大切にしてくれるご縁が入り始めます。`,
          `あなたと最も長く穏やかに合うのは、用神である「${partnerIdealEl.ja}」の気を豊かに持ち、感情の波が穏やかで、問題が起きても逃げずに優しい言葉で安心させてくれるタイプです。`,
          `最終処方です。${goldenTime.rangeLabel}のゴールデンタイムまではこの処方箋通りに準備し、後悔のないよう一度だけ静かに扉をノックしてみてください。相手も歩み寄ってくるなら成熟した第2章を、もしそれでも逃げるなら迷わず手を離して${newLoveMonth}月の新しい幸せを迎えて大丈夫。どんな選択でも一番大切なのは「あなた自身」なのですから。`,
        ],
      },
    ];
  }

  // English ('en')
  return [
    {
      num: '01',
      code: 'Chapter 01',
      title: 'Two Natal Temperaments in Love',
      accentTitle: 'Two Natal Temperaments',
      tocItems: [
        'Your true attachment style & romantic core',
        `${partnerVoc.short}'s hidden nature under emotional stress`,
        'Why the initial magnetic pull between you felt undeniable',
        'Where your emotional pacing quietly drifted out of sync',
      ],
      paragraphs: [
        `${selfVoc.short}, the anchor of your Four Pillars is the ${sDay.en} (${sDay.hanja}) Day Pillar—${sElMeta.en} energy. You guard your heart carefully at first, yet once someone earns your trust, your devotion runs deep and unmistakable. Your Spouse Palace (${sDay.branch.hanja}) craves emotional honesty and genuine presence over games.`,
        `By contrast, ${partnerVoc.short} carries the ${pDay.en} (${pDay.hanja}) Day Pillar: ${dmMind.trait}. Charming and attentive when things feel light, their instinctive stress response is retreating into silence rather than voicing vulnerability out loud.`,
        `The chemistry that pulled you together was written clearly across your charts. Overlaying all active pillars reveals ${matrix.attractions.length} harmonic locks (${attractionSummary}) plus elemental complementarity—leaving an imprint neither of you can casually erase.`,
        `Yet high chemistry also magnified pacing friction: when anxious, you seek immediate dialogue to feel safe, whereas ${partnerVoc.short} shuts down to cool off. That clash between "reaching to confirm" and "pulling back to breathe" created the exhaustion behind your breakup.`,
      ],
    },
    {
      num: '02',
      code: 'Chapter 02',
      title: `The Real Breakup Trigger & ${partnerVoc.short}'s Inner Mind`,
      accentTitle: `${partnerVoc.short}'s Hidden Heart`,
      tocItems: [
        `The unspoken overwhelm ${partnerVoc.short} felt right before the split`,
        'Which memories of you still surface late at night',
        'The pride and fear stopping them from texting first',
        `What raises their heart thermometer (${thermometer.stageLabel}) again`,
      ],
      paragraphs: [
        `Beneath the surface excuse, this breakup stemmed less from lost affection and far more from emotional overwhelm. When ${partnerVoc.short}'s dominant Ten-God structure (${partnerTenGodGroup}) feels cornered, fear of failing expectations pushes them to let go prematurely.`,
        `Right now, ${partnerVoc.short}'s emotional thermometer sits at '${thermometer.stageLabel}'. ${dmMind.outer}`,
        `Why haven't they reached out yet? Because they are ${dmMind.hesitationBlur}. Your ${reunionProbability}% reunion probability reflects how much unfinished gravity remains active inside both Spouse Palaces.`,
        `Melting that defensive wall does not take dramatic pleading—it takes ${dmMind.coreNeed}. Once they sense that safety, their own longing does the heavy lifting.`,
      ],
    },
    {
      num: '03',
      code: 'Chapter 03',
      title: 'Reunion Golden Time & First-Contact Playbook',
      accentTitle: 'Golden Time Playbook',
      tocItems: [
        `Why ${goldenTime.rangeLabel} is your astronomical Golden Window`,
        'Will they text first vs when you should send the opener',
        `The exact one-line text tailored to ${partnerVoc.short}'s ${pDay.stem.hanja} Day Master`,
        '3-step pacing from first reply to an effortless coffee meetup',
      ],
      paragraphs: [
        `Scanning 90 days of solar-lunar transits against both charts pinpoints your strongest opening: ${goldenTime.rangeLabel}. Across these five days, ${goldenTime.triggerLabel} wraps directly around ${partnerVoc.short}'s Day Pillar (${pDay.hanja}), softening pride and amplifying nostalgia.`,
        `Around the peak date (${goldenTime.peakDay.month}/${goldenTime.peakDay.day}, ${goldenTime.peakDay.gapjaHanja} day), the odds of ${partnerVoc.short} checking your profile or dropping an indirect signal hit their maximum. If they still hesitate by that evening, your window to send one clean opener is wide open.`,
        `Send your message during ${openingLuckRx.optimalTimeSlot}: "${openingLuckRx.firstMessageScript}". Keep it to one breathable line—if this five-day window passes untouched, the next comparable harmony transit arrives roughly ${goldenTime.nextChanceMonths} months later.`,
        `Once they reply: Step 1 is 2–3 light exchanges about everyday life; Step 2 is one warm nod to shared familiarity without rehashing the breakup; Step 3 is proposing a casual 35-minute coffee. Save relationship talks until you are face-to-face.`,
      ],
    },
    {
      num: '04',
      code: 'Chapter 04',
      title: 'Action Rules & Five-Element Luck Prescription',
      accentTitle: 'Rules & Yongsin Rx',
      tocItems: [
        'Critical taboos for your current breakup stage',
        'Curating your social feed & profile before Golden Time',
        `Activating your Guardian Element (${yongMeta.en} · ${yongMeta.hanja})`,
        'Reawakening their natural instinct to pursue you',
      ],
      paragraphs: [
        `The fastest way to stall a high-probability reunion is asking mutual friends for intel or posting cryptic quotes aimed at ${partnerVoc.short}. Indirect pressure immediately re-triggers avoidance.`,
        `Clear out sad songs, subtle digs, or forced party photos. Instead, let your profile reflect ${openingLuckRx.vibe}—calm, thriving, and leaving just enough mystery to spark curiosity.`,
        `Your chart's balancing Guardian Element (Yongsin) is ${yongMeta.en} (${yongMeta.hanja}). First, clear away ${openingLuckRx.itemToClear} to release stagnant breakup energy. Wear subtle accents of ${openingLuckRx.color} and spend time near ${openingLuckRx.direction} to restore your natural magnetism.`,
        `People rarely chase someone who appears shattered without them—they chase the person who regained poised radiance yet still left one warm crack in the door.`,
      ],
    },
    {
      num: '05',
      code: 'Chapter 05',
      title: 'Breaking the Cycle So Old Wounds Never Repeat',
      accentTitle: 'Healing Pillar Clashes',
      tocItems: [
        `Decoding the ${matrix.collisions.length} friction points (沖) between your charts`,
        'Each partner’s subconscious defense reflex during arguments',
        'Your first-90-days communication prescription after reuniting',
        'Standards that protect your self-worth inside love',
      ],
      paragraphs: [
        `Getting back together only matters if it stops hurting the way it used to. Your 4-pillar matrix shows friction across ${collisionSummary}—zones that create electric attraction on good days, but cause short replies on tired days to feel like rejection.`,
        `Knowing your nervous-system mismatch changes everything: you regulate by talking immediately, while ${partnerVoc.short} regulates by taking half a day of quiet space before speaking.`,
        `During the first three months back together, adopt one golden rule: whenever tension spikes, name a return time ("Let's pause and talk at 10 PM tonight") instead of silence without an endpoint. That single ritual neutralizes over 70% of your chart clash.`,
        `Above all, never shrink your standards to walk on eggshells after reuniting. The more calmly you honor your own boundaries, the more deeply ${partnerVoc.short} respects and cherishes your place in their life.`,
      ],
    },
    {
      num: '06',
      code: 'Chapter 06',
      title: 'Reunion vs New Love: Protecting Your Heart First',
      accentTitle: 'Reunion vs New Love',
      tocItems: [
        'The signature of new romantic destiny approaching your chart',
        'When your next new-love window opens',
        'Traits of a partner who brings effortless peace to your Spouse Palace',
        'Your final guardian prescription: holding on vs letting go',
      ],
      paragraphs: [
        `${selfVoc.short}, while your reunion probability with ${partnerVoc.short} stands strong at ${reunionProbability}%, you are never trapped in only one path. Your natal chart also holds clear upcoming transits for a grounded, restorative new connection.`,
        `Should you choose a fresh chapter, new romantic momentum activates around Month ${newLoveMonth}, entering naturally through work collaborations, trusted introductions, or a new creative circle.`,
        `A partner rich in ${partnerIdealEl.en} (${partnerIdealEl.hanja}) energy brings your Spouse Palace the deepest ease—someone steady in temperament who reassures with words rather than disappearing under stress.`,
        `Here is your final prescription: follow this guide calmly through the ${goldenTime.rangeLabel} Golden Window and knock once with dignity and zero regret. If ${partnerVoc.short} meets you halfway, build Chapter Two wiser than before; if they still hide, release the thread proudly and step into Month ${newLoveMonth}'s new horizon—because protecting you always comes first.`,
      ],
    },
  ];
}

/**
 * Main exported engine entrypoint: buildReunionReport(input = {})
 */
export function buildReunionReport(input = {}) {
  const locale = normalizeLocale(input.locale);
  const breakupStatus = ['recent', 'still_talking', 'long_no_contact', 'blocked'].includes(input.breakupStatus)
    ? input.breakupStatus
    : 'recent';

  const selfResolved = resolvePersonChart(input.self || {}, {
    name: locale === 'ko' ? '김민지' : locale === 'ja' ? '美咲' : locale === 'id' ? 'Nadia' : 'Minji',
    year: 1998,
    month: 5,
    day: 15,
  });

  const partnerResolved = resolvePersonChart(input.partner || {}, {
    name: locale === 'ko' ? '박준호' : locale === 'ja' ? '蓮' : locale === 'id' ? 'Dimas' : 'Junho',
    year: 1996,
    month: 11,
    day: 22,
    gender: 'male',
  });

  const selfVoc = parseKoreanVocative(selfResolved.name, '민지');
  const partnerVoc = parseKoreanVocative(partnerResolved.name, '준호');

  const compatibility = calculateCompatibility(selfResolved.chart, partnerResolved.chart);
  const matrix = computeCrossPillarMatrix(selfResolved, partnerResolved, locale);
  const selfYongsin = computeYongsinElement(selfResolved.chart);
  const partnerTenGodInfo = getDominantTenGodGroup(partnerResolved.chart);

  // Dynamic Reunion Probability (54% ~ 95%, deterministic, 100% chart + breakupStatus driven)
  const sDayB = selfResolved.chart.pillars.day.branch.idx;
  const pDayB = partnerResolved.chart.pillars.day.branch.idx;
  const sDayGapja = selfResolved.chart.pillars.day.gapjaIdx;
  const pDayGapja = partnerResolved.chart.pillars.day.gapjaIdx;
  const sMonthGapja = selfResolved.chart.pillars.month.gapjaIdx;
  const pMonthGapja = partnerResolved.chart.pillars.month.gapjaIdx;

  let spousePalaceMod = 0;
  if (YUKHAP_MAP[sDayB] === pDayB) spousePalaceMod += 6;
  else if (sDayB !== pDayB && SAMHAP_PARTNERS[sDayB]?.includes(pDayB)) spousePalaceMod += 4;
  if (CHUNG_MAP[sDayB] === pDayB) spousePalaceMod -= 4;
  if (WONJIN_MAP[sDayB] === pDayB) spousePalaceMod -= 3;
  if (
    partnerResolved.chart.pillars.day.stem.element === selfYongsin ||
    (partnerResolved.chart.elements[selfYongsin] || 0) >= 2.2
  ) {
    spousePalaceMod += 4;
  }

  const statusModMap = {
    recent: 6,
    still_talking: 9,
    long_no_contact: -5,
    blocked: -11,
  };
  const statusMod = statusModMap[breakupStatus] ?? 0;

  const activePairScale = (selfResolved.birthTimeKnown ? 4 : 3) * (partnerResolved.birthTimeKnown ? 4 : 3);
  const normScale = 9 / activePairScale; // Normalizes 16-pair (4x4) charts to 9-pair (3x3) baseline
  const weightedHap = matrix.attractions.reduce((sum, a) => sum + (a.weight || 1), 0) * normScale;
  const weightedChung = matrix.collisions.reduce((sum, c) => sum + (c.weight || 1), 0) * normScale;

  const attractionBonus = Math.min(16, Math.round(weightedHap * 3.8));
  const collisionPenalty = Math.min(15, Math.round(weightedChung * 2.4));
  const gapjaMicro = ((sDayGapja * 7 + pDayGapja * 13 + sMonthGapja * 3 + pMonthGapja * 5) % 9) - 4;

  const rawProbability = Math.round(
    compatibility.score * 0.68 +
    16 +
    attractionBonus -
    collisionPenalty +
    spousePalaceMod +
    statusMod +
    gapjaMicro
  );
  const maxCap = breakupStatus === 'blocked' ? 84 : 95;
  const reunionProbability = Math.max(54, Math.min(maxCap, rawProbability));

  // Emotional Thermometer Stage (0..4 -> 정리, 무심, 미련, 그리움, 재회 희망)
  let stageIdx = 2;
  if (reunionProbability >= 89) stageIdx = 4;
  else if (reunionProbability >= 80) stageIdx = 3;
  else if (reunionProbability >= 69) stageIdx = 2;
  else if (reunionProbability >= 60) stageIdx = 1;
  else stageIdx = 0;

  // Water/Fire Day Masters hold warmer lingering embers even under low scores
  if (stageIdx === 0 && ['Water', 'Fire'].includes(partnerResolved.chart.pillars.day.stem.element) && breakupStatus !== 'blocked') {
    stageIdx = 1;
  }

  const fillPercentages = [22, 40, 58, 77, 94];
  const thermometer = {
    stageIdx,
    stages: THERMOMETER_STAGES[locale],
    stageLabel: THERMOMETER_STAGES[locale][stageIdx],
    fillPercent: fillPercentages[stageIdx],
    callout: THERMOMETER_CALLOUTS[locale][stageIdx],
  };

  // Partner Inner-Mind Diagnosis
  const pDayStemIdx = partnerResolved.chart.pillars.day.stem.idx;
  const dmMind = PARTNER_DM_MIND[pDayStemIdx][locale];
  const pSpouseBranch = partnerResolved.chart.pillars.day.branch;

  const partnerMind = (() => {
    if (locale === 'ko') {
      return {
        heading: `${partnerVoc.short} 마음에 남은 네 자리`,
        tempHeading: `${partnerVoc.short} 마음에 남은 온도`,
        leadVisible: `${partnerVoc.topic} 겉으로는 괜찮은 척하고 있지만, 사실 너를 아직 완전히 정리하지 못했어. ${dmMind.outer} 연락을 못 하는 건 마음이 없어서가 아니라, `,
        hesitationBlur: dmMind.hesitationBlur,
        tailVisible: ` 망설이는 거야. 사주 일간(${partnerResolved.chart.pillars.day.stem.hanja})과 배우자궁(${pSpouseBranch.hanja})을 봐도 감정을 쉽게 들키지 않으려 애쓰는 사람이라, 네가 정확한 타이밍에 작은 틈을 보여주길 기다리고 있어.`,
      };
    }
    if (locale === 'id') {
      return {
        heading: `Posisi Kamu di Dalam Hati ${partnerVoc.short}`,
        tempHeading: `Suhu Rindu di Dalam Hati ${partnerVoc.short}`,
        leadVisible: `${partnerVoc.short} kelihatan santai di permukaan, tapi sebenarnya belum benar-benar bisa melepas kamu. ${dmMind.outer} Dia belum menghubungi duluan bukan karena sudah tidak sayang, melainkan karena `,
        hesitationBlur: dmMind.hesitationBlur,
        tailVisible: `. Dilihat dari Pilar Hari (${partnerResolved.chart.pillars.day.stem.hanja}) dan Istana Pasangannya (${pSpouseBranch.hanja}), dia tipe yang menjaga gengsi dan menunggu celah waktu yang tepat.`,
      };
    }
    if (locale === 'ja') {
      return {
        heading: `${partnerVoc.short}の心に残るあなたの居場所`,
        tempHeading: `${partnerVoc.short}の心に残る温度`,
        leadVisible: `${partnerVoc.short}は表向き平気なふりをしていますが、実はまだあなたを整理しきれていません。${dmMind.outer}連絡できないのは気持ちがないからではなく、`,
        hesitationBlur: dmMind.hesitationBlur,
        tailVisible: `ためらっているからです。日干（${partnerResolved.chart.pillars.day.stem.hanja}）と配偶者宮（${pSpouseBranch.hanja}）を見ても本音を簡単に見せない人だからこそ、正しいタイミングの小さなきっかけを待っています。`,
      };
    }
    return {
      heading: `Your Place Inside ${partnerVoc.short}'s Heart`,
      tempHeading: `Temperature Left in ${partnerVoc.short}'s Heart`,
      leadVisible: `${partnerVoc.short} acts composed on the surface, yet has not truly let you go. ${dmMind.outer} The silence is not from a lack of feeling—they are hesitating for fear of `,
      hesitationBlur: dmMind.hesitationBlur,
      tailVisible: `. With a ${partnerResolved.chart.pillars.day.stem.hanja} Day Master and ${pSpouseBranch.hanja} Spouse Palace, they guard vulnerability closely and wait for a safe opening.`,
    };
  })();

  // Golden Time 5-Day Window
  const goldenTime = computeGoldenTimeWindow(
    selfResolved.chart,
    partnerResolved.chart,
    input.referenceDate,
    locale
  );

  // Opening Luck Rx (Ch 05)
  const yongRx = YONGSIN_RX[selfYongsin][locale];
  const harmonyBranchForPartner = YUKHAP_MAP[pDayB] ?? 0;
  const optimalSlotObj = OPTIMAL_HOUR_SLOTS.find((s) => s.branchIdx === harmonyBranchForPartner) || OPTIMAL_HOUR_SLOTS[0];
  const rawScript = dmMind.scriptCore;
  const splitPoint = Math.max(10, Math.floor(rawScript.length * 0.44));

  const openingLuckRx = {
    yongsinElement: selfYongsin,
    yongsinLabel: `${ELEMENT_META[selfYongsin][locale] || ELEMENT_META[selfYongsin].en} (${ELEMENT_META[selfYongsin].hanja})`,
    color: yongRx.color,
    direction: yongRx.direction,
    itemToClear: yongRx.itemToClear,
    vibe: yongRx.vibe,
    optimalTimeSlot: optimalSlotObj[locale],
    firstMessageScript: rawScript,
    scriptPreviewVisible: rawScript.slice(0, splitPoint),
    scriptPreviewBlur: rawScript.slice(splitPoint),
  };

  // 3 Action Rules (Ch 04)
  const actionRules = buildActionRules(
    selfVoc,
    partnerVoc,
    breakupStatus,
    partnerTenGodInfo.dominantGroup,
    goldenTime,
    locale
  );

  // 6 Full Unlocked Prescription Chapters
  const chapters = buildSixChapters({
    locale,
    selfResolved,
    partnerResolved,
    selfVoc,
    partnerVoc,
    compatibility,
    matrix,
    reunionProbability,
    thermometer,
    goldenTime,
    selfYongsin,
    partnerTenGodGroup: partnerTenGodInfo.dominantGroup,
    openingLuckRx,
    breakupStatus,
  });

  const calTypeLabel = (cal) => {
    if (locale === 'ko') return cal === 'lunar' ? '음력' : '양력';
    if (locale === 'ja') return cal === 'lunar' ? '旧暦' : '陽暦';
    if (locale === 'id') return cal === 'lunar' ? 'Imlek' : 'Masehi';
    return cal === 'lunar' ? 'Lunar' : 'Solar';
  };

  const formatDateDot = (dObj, cal) =>
    `${dObj.year}.${pad2(dObj.month)}.${pad2(dObj.day)} · ${calTypeLabel(cal)}`;

  const redThreadLabel = (() => {
    if (locale === 'ko') {
      if (matrix.attractions.length >= 3) return `강한 홍연(紅緣) · 끌림 ${matrix.attractions.length}곳`;
      if (matrix.attractions.length >= 1) return `미완의 인연줄 · 끌림 ${matrix.attractions.length}곳`;
      return '오행 보완 인연줄';
    }
    if (locale === 'ja') return `紅縁の糸（引力${matrix.attractions.length}箇所）`;
    if (locale === 'id') return `Benang Merah (${matrix.attractions.length} Titik Tarikan)`;
    return `Red-Thread Bond (${matrix.attractions.length} Harmonic Locks)`;
  })();

  return {
    meta: {
      botId: '880063',
      locale,
      breakupStatus,
      contact: String(input.contact || '').trim(),
      generatedAt: new Date().toISOString(),
    },
    self: {
      name: selfResolved.name,
      shortName: selfVoc.short,
      vocative: selfVoc,
      gender: selfResolved.gender,
      birthDisplay: formatDateDot(selfResolved.inputDate, selfResolved.inputDate.calendarType),
      solarDate: selfResolved.solarDate,
      birthTimeKnown: selfResolved.birthTimeKnown,
      dayPillarKo: selfResolved.chart.pillars.day.ko,
      dayPillarHanja: selfResolved.chart.pillars.day.hanja,
      yongsin: selfYongsin,
      chart: selfResolved.chart,
    },
    partner: {
      name: partnerResolved.name,
      shortName: partnerVoc.short,
      vocative: partnerVoc,
      gender: partnerResolved.gender,
      birthDisplay: formatDateDot(partnerResolved.inputDate, partnerResolved.inputDate.calendarType),
      solarDate: partnerResolved.solarDate,
      birthTimeKnown: partnerResolved.birthTimeKnown,
      dayPillarKo: partnerResolved.chart.pillars.day.ko,
      dayPillarHanja: partnerResolved.chart.pillars.day.hanja,
      dominantTenGodGroup: partnerTenGodInfo.dominantGroup,
      chart: partnerResolved.chart,
    },
    reunionProbability,
    redThreadLabel,
    compatibility,
    matrix,
    thermometer,
    partnerMind,
    goldenTime,
    actionRules,
    openingLuckRx,
    chapters,
  };
}
