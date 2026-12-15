// SEOUL PILLARS: High-Precision Astronomical K-Saju (Four Pillars), Dohwasal & Hongyeon Engine
// Solves apparent solar longitude (Jean Meeus Ch. 25), historical Korean DST & meridian shifts,
// global IANA timezones, true solar time longitude offset, Birth-Time-Unknown mode, and 60-Gapja archetypes.

export const STEMS = [
  { idx: 0, ko: '갑', hanja: '甲', en: 'Gap', element: 'Wood', polarity: 'Yang', color: 'Emerald Pine' },
  { idx: 1, ko: '을', hanja: '乙', en: 'Eul', element: 'Wood', polarity: 'Yin', color: 'Wild Vine' },
  { idx: 2, ko: '병', hanja: '丙', en: 'Byeong', element: 'Fire', polarity: 'Yang', color: 'High Noon Sun' },
  { idx: 3, ko: '정', hanja: '丁', en: 'Jeong', element: 'Fire', polarity: 'Yin', color: 'Midnight Candle' },
  { idx: 4, ko: '무', hanja: '戊', en: 'Mu', element: 'Earth', polarity: 'Yang', color: 'Granite Peak' },
  { idx: 5, ko: '기', hanja: '己', en: 'Gi', element: 'Earth', polarity: 'Yin', color: 'Fertile Garden' },
  { idx: 6, ko: '경', hanja: '庚', en: 'Gyeong', element: 'Metal', polarity: 'Yang', color: 'Forged Blade' },
  { idx: 7, ko: '신', hanja: '辛', en: 'Sin', element: 'Metal', polarity: 'Yin', color: 'Cut Diamond' },
  { idx: 8, ko: '임', hanja: '壬', en: 'Im', element: 'Water', polarity: 'Yang', color: 'Deep Ocean' },
  { idx: 9, ko: '계', hanja: '癸', en: 'Gye', element: 'Water', polarity: 'Yin', color: 'Morning Mist' },
];

export const BRANCHES = [
  { idx: 0, ko: '자', hanja: '子', en: 'Ja', animal: 'Rat', element: 'Water', polarity: 'Yin', peachGroup: 'Water' },
  { idx: 1, ko: '축', hanja: '丑', en: 'Chuk', animal: 'Ox', element: 'Earth', polarity: 'Yin', peachGroup: 'Metal' },
  { idx: 2, ko: '인', hanja: '寅', en: 'In', animal: 'Tiger', element: 'Wood', polarity: 'Yang', peachGroup: 'Fire' },
  { idx: 3, ko: '묘', hanja: '卯', en: 'Myo', animal: 'Rabbit', element: 'Wood', polarity: 'Yin', peachGroup: 'Wood' },
  { idx: 4, ko: '진', hanja: '辰', en: 'Jin', animal: 'Dragon', element: 'Earth', polarity: 'Yang', peachGroup: 'Water' },
  { idx: 5, ko: '사', hanja: '巳', en: 'Sa', animal: 'Snake', element: 'Fire', polarity: 'Yang', peachGroup: 'Metal' },
  { idx: 6, ko: '오', hanja: '午', en: 'O', animal: 'Horse', element: 'Fire', polarity: 'Yin', peachGroup: 'Fire' },
  { idx: 7, ko: '미', hanja: '未', en: 'Mi', animal: 'Goat', element: 'Earth', polarity: 'Yin', peachGroup: 'Wood' },
  { idx: 8, ko: '신', hanja: '申', en: 'Sin', animal: 'Monkey', element: 'Metal', polarity: 'Yang', peachGroup: 'Water' },
  { idx: 9, ko: '유', hanja: '酉', en: 'Yu', animal: 'Rooster', element: 'Metal', polarity: 'Yin', peachGroup: 'Metal' },
  { idx: 10, ko: '술', hanja: '戌', en: 'Sul', animal: 'Dog', element: 'Earth', polarity: 'Yang', peachGroup: 'Fire' },
  { idx: 11, ko: '해', hanja: '亥', en: 'Hae', animal: 'Pig', element: 'Water', polarity: 'Yang', peachGroup: 'Wood' },
];

export const JEOLGI_MONTHS = [
  { m: 0, nameKo: '입춘', nameEn: 'Ipchun', lon: 315, branch: 2 },
  { m: 1, nameKo: '경칩', nameEn: 'Gyeongchip', lon: 345, branch: 3 },
  { m: 2, nameKo: '청명', nameEn: 'Cheongmyeong', lon: 15, branch: 4 },
  { m: 3, nameKo: '입하', nameEn: 'Ipha', lon: 45, branch: 5 },
  { m: 4, nameKo: '망종', nameEn: 'Mangjong', lon: 75, branch: 6 },
  { m: 5, nameKo: '소서', nameEn: 'Soseo', lon: 105, branch: 7 },
  { m: 6, nameKo: '입추', nameEn: 'Ipchu', lon: 135, branch: 8 },
  { m: 7, nameKo: '백로', nameEn: 'Baengno', lon: 165, branch: 9 },
  { m: 8, nameKo: '한로', nameEn: 'Hallo', lon: 195, branch: 10 },
  { m: 9, nameKo: '입동', nameEn: 'Ipdong', lon: 225, branch: 11 },
  { m: 10, nameKo: '대설', nameEn: 'Daeseol', lon: 255, branch: 0 },
  { m: 11, nameKo: '소한', nameEn: 'Sohan', lon: 285, branch: 1 },
];

// City presets covering Tier-1 English + K-culture markets + Korea
export const CITY_PRESETS = {
  SEOUL: { label: 'Seoul, South Korea', tz: 'Asia/Seoul', lon: 126.978, isKorea: true },
  NEW_YORK: { label: 'New York, USA', tz: 'America/New_York', lon: -74.006, isKorea: false },
  LOS_ANGELES: { label: 'Los Angeles, USA', tz: 'America/Los_Angeles', lon: -118.2437, isKorea: false },
  CHICAGO: { label: 'Chicago, USA', tz: 'America/Chicago', lon: -87.6298, isKorea: false },
  TORONTO: { label: 'Toronto, Canada', tz: 'America/Toronto', lon: -79.3832, isKorea: false },
  VANCOUVER: { label: 'Vancouver, Canada', tz: 'America/Vancouver', lon: -123.1207, isKorea: false },
  LONDON: { label: 'London, UK', tz: 'Europe/London', lon: -0.1276, isKorea: false },
  SYDNEY: { label: 'Sydney, Australia', tz: 'Australia/Sydney', lon: 151.2093, isKorea: false },
  MELBOURNE: { label: 'Melbourne, Australia', tz: 'Australia/Melbourne', lon: 144.9631, isKorea: false },
  SINGAPORE: { label: 'Singapore', tz: 'Asia/Singapore', lon: 103.8198, isKorea: false },
  JAKARTA: { label: 'Jakarta, Indonesia', tz: 'Asia/Jakarta', lon: 106.8456, isKorea: false },
  BANDUNG: { label: 'Bandung, Indonesia', tz: 'Asia/Jakarta', lon: 107.6191, isKorea: false },
  SURABAYA: { label: 'Surabaya, Indonesia', tz: 'Asia/Jakarta', lon: 112.7521, isKorea: false },
  BALI: { label: 'Bali, Indonesia', tz: 'Asia/Makassar', lon: 115.2126, isKorea: false },
  MANILA: { label: 'Manila, Philippines', tz: 'Asia/Manila', lon: 120.9842, isKorea: false },
  KUALA_LUMPUR: { label: 'Kuala Lumpur, Malaysia', tz: 'Asia/Kuala_Lumpur', lon: 101.6869, isKorea: false },
  PARIS: { label: 'Paris, France', tz: 'Europe/Paris', lon: 2.3522, isKorea: false },
  BERLIN: { label: 'Berlin, Germany', tz: 'Europe/Berlin', lon: 13.405, isKorea: false },
  TOKYO: { label: 'Tokyo, Japan', tz: 'Asia/Tokyo', lon: 139.6917, isKorea: false },
  HONOLULU: { label: 'Honolulu, Hawaii', tz: 'Pacific/Honolulu', lon: -157.8583, isKorea: false },
};

// Official KASI Historical Korean Daylight Saving Time intervals (local wall-clock time)
const KOREA_DST_PERIODS = [
  ['1948-06-01T00:00', '1948-09-13T00:00'],
  ['1949-04-03T00:00', '1949-09-11T00:00'],
  ['1950-04-01T00:00', '1950-09-10T00:00'],
  ['1951-05-06T00:00', '1951-09-09T00:00'],
  ['1955-05-05T00:00', '1955-09-09T00:00'],
  ['1956-05-20T00:00', '1956-09-30T00:00'],
  ['1957-05-05T00:00', '1957-09-22T00:00'],
  ['1958-05-04T00:00', '1958-09-21T00:00'],
  ['1959-05-03T00:00', '1959-09-20T00:00'],
  ['1960-05-01T00:00', '1960-09-18T00:00'],
  ['1987-05-10T02:00', '1987-10-11T03:00'],
  ['1988-05-08T02:00', '1988-10-09T03:00'],
];

const DEG2RAD = Math.PI / 180;
const norm360 = (deg) => ((deg % 360) + 360) % 360;

/**
 * Jean Meeus Astronomical Algorithms Ch. 25: Apparent Geocentric Solar Longitude (degrees, 0..360)
 * Includes equation of center, nutation, aberration, and ΔT dynamical time correction.
 */
export function apparentSolarLongitude(utcMs) {
  const deltaTSeconds = 65; // Mean ΔT (TT - UTC) across modern era
  const jd = (utcMs + deltaTSeconds * 1000) / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;

  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * DEG2RAD;

  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);

  const sunTrueLon = L0 + C;
  const omega = (125.04 - 1934.136 * T) * DEG2RAD;
  const lambda = sunTrueLon - 0.00569 - 0.00478 * Math.sin(omega);
  return norm360(lambda);
}

/**
 * Finds exact UTC timestamp (ms) when apparent solar longitude crosses targetLon near approxUtcMs.
 */
export function findSolarTermUtcMs(year, targetLon) {
  // Approximate day-of-year for targetLon (Ipchun 315 deg is around Feb 4)
  const degFromVernal = norm360(targetLon);
  const approxDaysAfterMar21 = (degFromVernal / 360) * 365.2422;
  let baseYear = year;
  if (targetLon >= 285) {
    // Sohan (Jan) and Ipchun/Gyeongchip (Feb/Mar) belong to Jan-Mar of `year`
    baseYear = year - 1;
  }
  const mar21Utc = Date.UTC(baseYear, 2, 21, 0, 0, 0);
  let lo = mar21Utc + (approxDaysAfterMar21 - 5) * 86400000;
  let hi = mar21Utc + (approxDaysAfterMar21 + 5) * 86400000;

  const angleDiff = (ms) => {
    let d = apparentSolarLongitude(ms) - targetLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return d;
  };

  for (let i = 0; i < 42; i++) {
    const mid = 0.5 * (lo + hi);
    if (angleDiff(mid) < 0) lo = mid;
    else hi = mid;
  }
  return Math.round(0.5 * (lo + hi));
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function isKoreaHistoricalDst(year, month, day, hour, minute) {
  const stamp = `${year}-${pad2(month)}-${pad2(day)}T${pad2(hour)}:${pad2(minute)}`;
  return KOREA_DST_PERIODS.some(([start, end]) => stamp >= start && stamp < end);
}

function isKorea1954To1961HalfZone(year, month, day) {
  const d = `${year}-${pad2(month)}-${pad2(day)}`;
  return d >= '1954-03-21' && d <= '1961-08-09';
}

/**
 * Resolves local civil wall-clock time in an IANA timezone to UTC ms and standard offset hours.
 */
export function resolveBirthTime({
  year,
  month,
  day,
  hour = 12,
  minute = 0,
  cityKey = 'SEOUL',
  tz = null,
  lon = null,
  useTrueSolarTime = true,
}) {
  const preset = CITY_PRESETS[cityKey] || CITY_PRESETS.SEOUL;
  const timeZone = tz || preset.tz;
  const longitude = typeof lon === 'number' ? lon : preset.lon;
  const isKorea = timeZone === 'Asia/Seoul';

  if (isKorea) {
    const dstApplied = isKoreaHistoricalDst(year, month, day, hour, minute);
    const baseOffsetHours = isKorea1954To1961HalfZone(year, month, day) ? 8.5 : 9.0;
    const totalOffsetMinutes = Math.round(baseOffsetHours * 60 + (dstApplied ? 60 : 0));
    const wallAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0);
    const utcMs = wallAsUtcMs - totalOffsetMinutes * 60000;

    // Standard meridian for non-DST zone (135E for +9, 127.5E for +8.5)
    const stdMeridian = baseOffsetHours * 15;
    const lonCorrectionMin = useTrueSolarTime ? (longitude - stdMeridian) * 4 : 0;
    // Subtract DST (60m) and apply longitude equation to get True Solar Clock
    const solarClockMs = wallAsUtcMs - (dstApplied ? 60 : 0) * 60000 + Math.round(lonCorrectionMin * 60000);

    return {
      utcMs,
      solarClockMs,
      dstApplied,
      offsetMinutes: totalOffsetMinutes,
      lonCorrectionMin: Number(lonCorrectionMin.toFixed(1)),
      timeZone,
      longitude,
    };
  }

  // Generic IANA timezone solver via Intl.DateTimeFormat
  const wallAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  const getTzOffsetMinutes = (probeUtcMs) => {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const parts = Object.fromEntries(dtf.formatToParts(new Date(probeUtcMs)).map((p) => [p.type, p.value]));
    const h = Number(parts.hour) === 24 ? 0 : Number(parts.hour);
    const tzWallMs = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), h, Number(parts.minute), Number(parts.second));
    return Math.round((tzWallMs - probeUtcMs) / 60000);
  };

  let offsetMin = getTzOffsetMinutes(wallAsUtcMs);
  let utcMs = wallAsUtcMs - offsetMin * 60000;
  offsetMin = getTzOffsetMinutes(utcMs);
  utcMs = wallAsUtcMs - offsetMin * 60000;

  // Detect standard (winter) offset in January/July to identify active DST
  const janOffset = getTzOffsetMinutes(Date.UTC(year, 0, 15, 12, 0, 0));
  const julOffset = getTzOffsetMinutes(Date.UTC(year, 6, 15, 12, 0, 0));
  const stdOffsetMin = Math.min(janOffset, julOffset);
  const dstMinutes = Math.max(0, offsetMin - stdOffsetMin);
  const stdMeridian = (stdOffsetMin / 60) * 15;
  const lonCorrectionMin = useTrueSolarTime ? (longitude - stdMeridian) * 4 : 0;
  const solarClockMs = wallAsUtcMs - dstMinutes * 60000 + Math.round(lonCorrectionMin * 60000);

  return {
    utcMs,
    solarClockMs,
    dstApplied: dstMinutes > 0,
    offsetMinutes: offsetMin,
    lonCorrectionMin: Number(lonCorrectionMin.toFixed(1)),
    timeZone,
    longitude,
  };
}

/**
 * Gregorian civil date to Julian Day Number (noon integer JDN).
 * Verified anchor: 2024-01-01 -> JDN 2460311 -> (2460311 + 49) % 60 = 0 (Gap-Ja Day).
 */
export function gregorianToJdn(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const y1 = y + 4800 - a;
  const m1 = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * m1 + 2) / 5) +
    365 * y1 +
    Math.floor(y1 / 4) -
    Math.floor(y1 / 100) +
    Math.floor(y1 / 400) -
    32045
  );
}

export function makePillar(stemIdx, branchIdx) {
  const stem = STEMS[((stemIdx % 10) + 10) % 10];
  const branch = BRANCHES[((branchIdx % 12) + 12) % 12];
  // Sexagenary index 0..59 where idx % 10 == stem.idx and idx % 12 == branch.idx
  let gapjaIdx = 0;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stem.idx && i % 12 === branch.idx) {
      gapjaIdx = i;
      break;
    }
  }
  return {
    gapjaIdx,
    ko: `${stem.ko}${branch.ko}`,
    hanja: `${stem.hanja}${branch.hanja}`,
    en: `${stem.en}-${branch.en}`,
    archetypeTitle: `${stem.color} ${branch.animal}`,
    stem,
    branch,
  };
}

const ARCHETYPE_TAGLINES = {
  Wood: 'Unstoppable upward momentum with magnetic emotional warmth',
  Fire: 'High-voltage charisma that commands attention in under three seconds',
  Earth: 'Grounded gravity and quiet luxury that people instinctively trust',
  Metal: 'Razor-sharp standards and cool mystique that trigger pursuit',
  Water: 'Deep intuitive pull and effortless adaptability under pressure',
};

/**
 * Calculates Full Four Pillars (or 3 Pillars if birthTimeKnown === false) + Dohwasal Profile.
 */
export function calculateSaju({
  year,
  month,
  day,
  hour = 12,
  minute = 0,
  birthTimeKnown = true,
  cityKey = 'SEOUL',
  tz = null,
  lon = null,
  useTrueSolarTime = true,
  rolloverAt23 = true,
}) {
  const effHour = birthTimeKnown ? hour : 12;
  const effMin = birthTimeKnown ? minute : 0;

  const timeMeta = resolveBirthTime({
    year,
    month,
    day,
    hour: effHour,
    minute: effMin,
    cityKey,
    tz,
    lon,
    useTrueSolarTime,
  });

  // 1. Year & Month Pillars from exact Astronomical Apparent Solar Longitude at birth UTC instant
  const sunLon = apparentSolarLongitude(timeMeta.utcMs);
  const ipchunUtcThisYear = findSolarTermUtcMs(year, 315);
  const sajuYear = timeMeta.utcMs < ipchunUtcThisYear ? year - 1 : year;

  const yearGapja = ((sajuYear - 4) % 60 + 60) % 60;
  const yearPillar = makePillar(yearGapja % 10, yearGapja % 12);

  const shiftedLon = norm360(sunLon - 315);
  const monthOrd = Math.floor(shiftedLon / 30); // 0 = In-wol (Tiger) .. 11 = Chuk-wol (Ox)
  const monthBranchIdx = (monthOrd + 2) % 12;
  const monthStemIdx = (((yearPillar.stem.idx % 5) * 2 + 2) + monthOrd) % 10;
  const monthPillar = makePillar(monthStemIdx, monthBranchIdx);

  // 2. Day & Hour Pillars from True Solar Clock
  const solarDate = new Date(timeMeta.solarClockMs);
  let sYear = solarDate.getUTCFullYear();
  let sMonth = solarDate.getUTCMonth() + 1;
  let sDay = solarDate.getUTCDate();
  const sHour = solarDate.getUTCHours();
  const sMinute = solarDate.getUTCMinutes();
  const totalSolarMin = sHour * 60 + sMinute;

  let jdn = gregorianToJdn(sYear, sMonth, sDay);
  if (birthTimeKnown && rolloverAt23 && totalSolarMin >= 23 * 60) {
    jdn += 1;
  }

  const dayGapja = ((jdn + 49) % 60 + 60) % 60;
  const dayPillar = makePillar(dayGapja % 10, dayGapja % 12);

  let hourPillar = null;
  if (birthTimeKnown) {
    const hourBranchIdx = Math.floor(((totalSolarMin + 60) % 1440) / 120);
    const hourStemIdx = (((dayPillar.stem.idx % 5) * 2) + hourBranchIdx) % 10;
    hourPillar = makePillar(hourStemIdx, hourBranchIdx);
  }

  // 3. Five-Element Balance & Dohwasal (Peach Blossom Attraction) Engine
  const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
  const elementCounts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  for (const p of activePillars) {
    elementCounts[p.stem.element] += 1;
    elementCounts[p.branch.element] += 1.2; // Earthly branches carry seasonal root weight
  }

  // Classic Peach Blossom branches: Ja (0), O (6), Myo (3), Yu (9)
  const PEACH_BRANCHES = new Set([0, 3, 6, 9]);
  // Personalnyeon-sal / Il-sal specific Peach Blossom target from Year & Day branches:
  // In-O-Sul (2,6,10) -> Myo (3); Sa-Yu-Chuk (5,9,1) -> O (6); Sin-Ja-Jin (8,0,4) -> Yu (9); Hae-Myo-Mi (11,3,7) -> Ja (0)
  const targetPeachFor = (bIdx) => {
    if ([2, 6, 10].includes(bIdx)) return 3;
    if ([5, 9, 1].includes(bIdx)) return 6;
    if ([8, 0, 4].includes(bIdx)) return 9;
    return 0;
  };
  const personalTargets = new Set([
    targetPeachFor(yearPillar.branch.idx),
    targetPeachFor(dayPillar.branch.idx),
  ]);

  let peachHits = 0;
  let exactNyeonsalHits = 0;
  activePillars.forEach((p, idx) => {
    if (PEACH_BRANCHES.has(p.branch.idx)) {
      peachHits += idx === 2 ? 1.5 : 1.0; // Day branch (Spouse Palace) carries extra romantic weight
    }
    if (personalTargets.has(p.branch.idx)) {
      exactNyeonsalHits += 1;
    }
  });

  // Base magnetic score calibrated to 54..97 range with deterministic precision
  const fireWaterTension = Math.min(12, Math.round((elementCounts.Fire + elementCounts.Water) * 2.2));
  const rawScore =
    58 +
    Math.round(peachHits * 11) +
    exactNyeonsalHits * 7 +
    fireWaterTension +
    ((dayPillar.gapjaIdx * 7 + monthPillar.gapjaIdx * 3) % 7);
  const dohwasalScore = Math.max(54, Math.min(98, rawScore));

  let dohwasalType = 'Subtle Slow-Burn Gravity';
  if (PEACH_BRANCHES.has(dayPillar.branch.idx)) {
    dohwasalType = 'Inner Palace Velvet Magnetism (Il-ju Dohwa)';
  } else if (exactNyeonsalHits > 0) {
    dohwasalType = 'First-Sight Spotlight Aura (Jin-Dohwa)';
  } else if (elementCounts.Fire >= 2.2) {
    dohwasalType = 'Radiant Expressive Spark';
  } else if (elementCounts.Metal >= 2.2) {
    dohwasalType = 'Untouchable Cool-Luxury Pull';
  }

  return {
    meta: {
      input: { year, month, day, hour: birthTimeKnown ? hour : null, minute: birthTimeKnown ? minute : null, birthTimeKnown, cityKey },
      sajuYear,
      solarLongitude: Number(sunLon.toFixed(4)),
      ipchunUtcIso: new Date(ipchunUtcThisYear).toISOString(),
      ...timeMeta,
    },
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    archetype: {
      code: dayPillar.en,
      hanja: dayPillar.hanja,
      title: `The ${dayPillar.archetypeTitle}`,
      dayMasterElement: dayPillar.stem.element,
      dayMasterPolarity: dayPillar.stem.polarity,
      tagline: ARCHETYPE_TAGLINES[dayPillar.stem.element],
    },
    elements: Object.fromEntries(Object.entries(elementCounts).map(([k, v]) => [k, Number(v.toFixed(1))])),
    dohwasal: {
      score: dohwasalScore,
      type: dohwasalType,
      personalPeachBranch: BRANCHES[targetPeachFor(dayPillar.branch.idx)].animal,
      peak2027Window: ['May 2027 (Snake Month)', 'June 2027 (Horse Month)', 'September 2027 (Rooster Month)'][
        dayPillar.branch.idx % 3
      ],
    },
  };
}

/**
 * Calculates Hongyeon (Red-Thread Destiny Compatibility) between two Saju profiles.
 */
export function calculateCompatibility(chartA, chartB) {
  const sA = chartA.pillars.day.stem.idx;
  const sB = chartB.pillars.day.stem.idx;
  const bA = chartA.pillars.day.branch.idx;
  const bB = chartB.pillars.day.branch.idx;

  // Heavenly Stem Five-Combinations (천간합: |sA - sB| === 5)
  const isStemHap = Math.abs(sA - sB) === 5;

  // Earthly Branch Six-Harmony pairs (육합): (0,1), (2,11), (3,10), (4,9), (5,8), (6,7)
  const YUKHAP = new Set(['0-1', '1-0', '2-11', '11-2', '3-10', '10-3', '4-9', '9-4', '5-8', '8-5', '6-7', '7-6']);
  const isBranchYukhap = YUKHAP.has(`${bA}-${bB}`);

  // Three-Harmony trines (삼합): (8,0,4), (11,3,7), (2,6,10), (5,9,1)
  const TRINES = [
    [8, 0, 4],
    [11, 3, 7],
    [2, 6, 10],
    [5, 9, 1],
  ];
  const isBranchSamhap = bA !== bB && TRINES.some((t) => t.includes(bA) && t.includes(bB));

  // Direct Clash (충: |bA - bB| === 6)
  const isDayClash = Math.abs(bA - bB) === 6;

  // Complementary Element Score (what A lacks, B supplies)
  let complementBonus = 0;
  for (const el of ['Wood', 'Fire', 'Earth', 'Metal', 'Water']) {
    if (chartA.elements[el] < 0.8 && chartB.elements[el] >= 2.0) complementBonus += 6;
    if (chartB.elements[el] < 0.8 && chartA.elements[el] >= 2.0) complementBonus += 6;
  }

  let score = 66 + complementBonus;
  if (isStemHap) score += 14;
  if (isBranchYukhap) score += 13;
  else if (isBranchSamhap) score += 9;
  if (isDayClash) score -= 7; // High electric chemistry, high friction

  score = Math.max(52, Math.min(99, score));

  let bondLabel = 'Complementary Growth Mirrors';
  if (isStemHap && (isBranchYukhap || isBranchSamhap)) {
    bondLabel = 'Heaven-and-Earth Twin Pillar Lock (Cheon-Ji Hap)';
  } else if (isStemHap) {
    bondLabel = 'Instant Mind-to-Mind Soul Lock';
  } else if (isBranchYukhap || isBranchSamhap) {
    bondLabel = 'Deep Physical & Emotional Gravity';
  } else if (isDayClash) {
    bondLabel = 'High-Voltage Magnetic Opposites';
  }

  return {
    score,
    bondLabel,
    signals: {
      heavenlyStemUnion: isStemHap,
      spousePalaceHarmony: isBranchYukhap || isBranchSamhap,
      magneticClashTension: isDayClash,
      elementComplementBonus: complementBonus,
    },
    freeTeaser: isDayClash
      ? 'Unmistakable instant chemistry paired with one recurring communication blind spot under stress.'
      : 'Strong natural rhythm alignment where one partner stabilizes what the other overthinks.',
  };
}
