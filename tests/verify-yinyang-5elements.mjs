// 605-Assertion Deterministic Verification Suite for Yin-Yang, Five Elements,
// Yeonhae-Japyeong Hidden Stems, Twelve Life Stages, Climate/Suppression Yongsin,
// Korean KASI Lunar-to-Solar Conversion, Privacy Sanitization, and Symbol Constitution.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STEMS, BRANCHES, calculateSaju } from '../src/saju-engine.mjs';
import {
  SAJU_CONCEPT_DICTIONARY,
  HIDDEN_STEMS,
  TWELVE_STAGES,
  convertLunarToSolarKst,
  parseKoreanVocative,
  getTenGod,
  getBranchTenGod,
  getTwelveStage,
  computeElementPercentages,
  buildSeraNoirReport,
  answerSeraQuestion,
} from '../src/sera-noir-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');

const EMOJI_RE = /\p{Extended_Pictographic}/u;
const FORBIDDEN_SYMBOLS = [
  '\u2014', // em-dash
  '\u2013', // en-dash
  '&' + 'mdash;',
  '&' + 'ndash;',
  '-' + '>',
  '<' + '-',
  '\u2192',
  '\u2190',
  '\u25B6',
  '\u25C0',
  '\u00AB',
  '\u00BB',
  '\u3008',
  '\u3009',
  '\u300A',
  '\u300B',
  '\u300C',
  '\u300D',
  '\u300E',
  '\u300F',
];

// Encoded via Unicode escapes and split literals so this test file itself also contains zero personal strings
const FORBIDDEN_PERSONAL_TOKENS = [
  '\uC804\uC720\uC9C4', // former default full name
  '1998' + '.04.08',
  '1998' + '-04-08',
  '\uC548\uD0DC\uC6B1', // former comment name
  '010-' + '7107-0246',
];

function assertCleanText(text, label) {
  assert.equal(EMOJI_RE.test(text), false, `Forbidden emoji in ${label}`);
  for (const sym of FORBIDDEN_SYMBOLS) {
    assert.equal(text.includes(sym), false, `Forbidden symbol (${sym}) in ${label}`);
  }
  for (const tok of FORBIDDEN_PERSONAL_TOKENS) {
    assert.equal(text.includes(tok), false, `Forbidden personal token in ${label}`);
  }
}

let passed = 0;
function check(name, fn) {
  try {
    fn();
    passed += 1;
  } catch (err) {
    console.error(`FAILED [${name}]:`, err.message);
    throw err;
  }
}

// --- GROUP A (1 check): Existing 200-case KASI astronomical suite passes 200/200 ---
check('Existing verify-200.mjs suite passes 200/200', () => {
  const out = execFileSync(process.execPath, [path.join(__dirname, 'verify-200.mjs')], {
    encoding: 'utf8',
  });
  assert.ok(out.includes('VERIFICATION_SUCCESS: 200 / 200'), `Unexpected verify-200 output: ${out}`);
});

// --- GROUP B (100 checks): All 10 x 10 Heavenly Stem Ten-God combinations ---
const EXPECTED_STEM_TENGOD = [
  // target: 갑, 을, 병, 정, 무, 기, 경, 신, 임, 계
  ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'], // 0 갑
  ['겁재', '비견', '상관', '식신', '정재', '편재', '정관', '편관', '정인', '편인'], // 1 을
  ['편인', '정인', '비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관'], // 2 병
  ['정인', '편인', '겁재', '비견', '상관', '식신', '정재', '편재', '정관', '편관'], // 3 정
  ['편관', '정관', '편인', '정인', '비견', '겁재', '식신', '상관', '편재', '정재'], // 4 무
  ['정관', '편관', '정인', '편인', '겁재', '비견', '상관', '식신', '정재', '편재'], // 5 기
  ['편재', '정재', '편관', '정관', '편인', '정인', '비견', '겁재', '식신', '상관'], // 6 경
  ['정재', '편재', '정관', '편관', '정인', '편인', '겁재', '비견', '상관', '식신'], // 7 신
  ['식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인', '비견', '겁재'], // 8 임
  ['상관', '식신', '정재', '편재', '정관', '편관', '정인', '편인', '겁재', '비견'], // 9 계
];

for (let d = 0; d < 10; d++) {
  for (let t = 0; t < 10; t++) {
    check(`Stem Ten-God ${STEMS[d].ko} vs ${STEMS[t].ko}`, () => {
      assert.equal(getTenGod(STEMS[d], STEMS[t]), EXPECTED_STEM_TENGOD[d][t]);
      assert.equal(getTenGod(d, t), EXPECTED_STEM_TENGOD[d][t]);
    });
  }
}

// --- GROUP C (120 checks): All 10 x 12 Earthly Branch Ten-God combinations (with Water/Fire Che-Yong conversion) ---
// Branches: 0:자(계,음수), 1:축(기,음토), 2:인(갑,양목), 3:묘(을,음목), 4:진(무,양토), 5:사(병,양화),
//           6:오(정,음화), 7:미(기,음토), 8:신(경,양금), 9:유(신,음금), 10:술(무,양토), 11:해(임,양수)
const EXPECTED_BRANCH_TENGOD = [
  ['정인', '정재', '비견', '겁재', '편재', '식신', '상관', '정재', '편관', '정관', '편재', '편인'], // 0 갑
  ['편인', '편재', '겁재', '비견', '정재', '상관', '식신', '편재', '정관', '편관', '정재', '정인'], // 1 을
  ['정관', '상관', '편인', '정인', '식신', '비견', '겁재', '상관', '편재', '정재', '식신', '편관'], // 2 병
  ['편관', '식신', '정인', '편인', '상관', '겁재', '비견', '식신', '정재', '편재', '상관', '정관'], // 3 정
  ['정재', '겁재', '편관', '정관', '비견', '편인', '정인', '겁재', '식신', '상관', '비견', '편재'], // 4 무
  ['편재', '비견', '정관', '편관', '겁재', '정인', '편인', '비견', '상관', '식신', '겁재', '정재'], // 5 기
  ['상관', '정인', '편재', '정재', '편인', '편관', '정관', '정인', '비견', '겁재', '편인', '식신'], // 6 경
  ['식신', '편인', '정재', '편재', '정인', '정관', '편관', '편인', '겁재', '비견', '정인', '상관'], // 7 신
  ['겁재', '정관', '식신', '상관', '편관', '편재', '정재', '정관', '편인', '정인', '편관', '비견'], // 8 임
  ['비견', '편관', '상관', '식신', '정관', '정재', '편재', '편관', '정인', '편인', '정관', '겁재'], // 9 계
];

for (let d = 0; d < 10; d++) {
  for (let b = 0; b < 12; b++) {
    check(`Branch Ten-God ${STEMS[d].ko} vs ${BRANCHES[b].ko}`, () => {
      const actual = getBranchTenGod(STEMS[d], b);
      assert.equal(actual, EXPECTED_BRANCH_TENGOD[d][b]);
      // Explicit Che-Yong assertions for 자(0), 사(5), 오(6), 해(11)
      if (b === 0) assert.equal(actual, getTenGod(STEMS[d], STEMS[9])); // 자: 계(음수)
      if (b === 5) assert.equal(actual, getTenGod(STEMS[d], STEMS[2])); // 사: 병(양화)
      if (b === 6) assert.equal(actual, getTenGod(STEMS[d], STEMS[3])); // 오: 정(음화)
      if (b === 11) assert.equal(actual, getTenGod(STEMS[d], STEMS[8])); // 해: 임(양수)
    });
  }
}

// --- GROUP D (120 checks): All 10 x 12 Classical Twelve Life Stages (십이운성) ---
const EXPECTED_TWELVE_STAGES = [
  ['목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양', '장생'], // 0 갑 (장생:해, 순행)
  ['병', '쇠', '제왕', '건록', '관대', '목욕', '장생', '양', '태', '절', '묘', '사'], // 1 을 (장생:오, 역행)
  ['태', '양', '장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절'], // 2 병 (장생:인, 순행)
  ['절', '묘', '사', '병', '쇠', '제왕', '건록', '관대', '목욕', '장생', '양', '태'], // 3 정 (장생:유, 역행)
  ['태', '양', '장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절'], // 4 무 (화토동법, 순행)
  ['절', '묘', '사', '병', '쇠', '제왕', '건록', '관대', '목욕', '장생', '양', '태'], // 5 기 (화토동법, 역행)
  ['사', '묘', '절', '태', '양', '장생', '목욕', '관대', '건록', '제왕', '쇠', '병'], // 6 경 (장생:사, 순행)
  ['장생', '양', '태', '절', '묘', '사', '병', '쇠', '제왕', '건록', '관대', '목욕'], // 7 신 (장생:자, 역행)
  ['제왕', '쇠', '병', '사', '묘', '절', '태', '양', '장생', '목욕', '관대', '건록'], // 8 임 (장생:신, 순행)
  ['건록', '관대', '목욕', '장생', '양', '태', '절', '묘', '사', '병', '쇠', '제왕'], // 9 계 (장생:묘, 역행)
];

for (let d = 0; d < 10; d++) {
  for (let b = 0; b < 12; b++) {
    check(`Twelve Life Stage ${STEMS[d].ko} at ${BRANCHES[b].ko}`, () => {
      assert.equal(TWELVE_STAGES.length, 12);
      assert.equal(getTwelveStage(d, b), EXPECTED_TWELVE_STAGES[d][b]);
      assert.equal(getTwelveStage(STEMS[d], BRANCHES[b]), EXPECTED_TWELVE_STAGES[d][b]);
    });
  }
}

// --- GROUP E (24 checks): All 12 Branches Yeonhae-Japyeong Hidden Stems (지장간) & 30-day proportions ---
const EXPECTED_HIDDEN_STEMS_KO = [
  ['임', '계'],       // 0 자
  ['계', '신', '기'], // 1 축
  ['무', '병', '갑'], // 2 인
  ['갑', '을'],       // 3 묘
  ['을', '계', '무'], // 4 진
  ['무', '경', '병'], // 5 사
  ['병', '기', '정'], // 6 오
  ['정', '을', '기'], // 7 미
  ['무', '임', '경'], // 8 신
  ['경', '신'],       // 9 유
  ['신', '정', '무'], // 10 술
  ['무', '갑', '임'], // 11 해
];

for (let b = 0; b < 12; b++) {
  check(`Hidden Stems sequence for ${BRANCHES[b].ko}`, () => {
    const entry = HIDDEN_STEMS[b];
    assert.ok(Array.isArray(entry) && (entry.length === 2 || entry.length === 3));
    assert.deepEqual(
      entry.map((x) => x.ko),
      EXPECTED_HIDDEN_STEMS_KO[b]
    );
  });
  check(`Hidden Stems 30-day weight & Che-Yong polarity alignment for ${BRANCHES[b].ko}`, () => {
    const entry = HIDDEN_STEMS[b];
    const daySum = entry.reduce((a, x) => a + x.days, 0);
    const weightSum = entry.reduce((a, x) => a + x.weight, 0);
    assert.equal(daySum, 30);
    assert.ok(Math.abs(weightSum - 1.0) < 1e-9);
    const mainHidden = entry[entry.length - 1];
    assert.equal(mainHidden.role, '정기');
    assert.equal(STEMS[mainHidden.stemIdx].polarity, BRANCHES[b].polarity);
  });
}

// --- GROUP F (40 checks): Korean KASI Lunar-to-Solar Dates (1940..2025, regular + leap + year-crossing) ---
const KASI_LUNAR_SOLAR_CASES = [
  [1940, 1, 1, false, 1940, 2, 8],
  [1945, 7, 8, false, 1945, 8, 15],
  [1950, 1, 1, false, 1950, 2, 17],
  [1955, 3, 15, true, 1955, 5, 6],
  [1960, 1, 1, false, 1960, 1, 28],
  [1964, 8, 15, false, 1964, 9, 20],
  [1968, 1, 1, false, 1968, 1, 30],
  [1971, 5, 15, true, 1971, 7, 7],
  [1974, 8, 15, false, 1974, 9, 30],
  [1979, 6, 10, true, 1979, 8, 2],
  [1980, 1, 1, false, 1980, 2, 16],
  [1984, 10, 15, true, 1984, 12, 7],
  [1984, 12, 30, false, 1985, 2, 19],
  [1987, 6, 16, true, 1987, 8, 10],
  [1988, 8, 7, false, 1988, 9, 17],
  [1990, 1, 1, false, 1990, 1, 27],
  [1990, 5, 15, true, 1990, 7, 7],
  [1992, 8, 15, false, 1992, 9, 11],
  [1995, 8, 15, false, 1995, 9, 9],
  [1995, 8, 15, true, 1995, 10, 9],
  [1996, 8, 2, false, 1996, 9, 14],
  [1997, 1, 1, false, 1997, 2, 8],
  [2000, 1, 1, false, 2000, 2, 5],
  [2001, 4, 10, true, 2001, 6, 1],
  [2004, 2, 15, true, 2004, 4, 4],
  [2006, 7, 15, false, 2006, 8, 8],
  [2006, 7, 15, true, 2006, 9, 7],
  [2010, 1, 1, false, 2010, 2, 14],
  [2012, 3, 1, false, 2012, 3, 22],
  [2012, 3, 1, true, 2012, 4, 21],
  [2014, 9, 10, true, 2014, 11, 2],
  [2017, 5, 10, true, 2017, 7, 3],
  [2020, 4, 1, false, 2020, 4, 23],
  [2020, 4, 1, true, 2020, 5, 23],
  [2023, 2, 15, false, 2023, 3, 6],
  [2023, 2, 15, true, 2023, 4, 5],
  [2024, 1, 1, false, 2024, 2, 10],
  [2024, 8, 15, false, 2024, 9, 17],
  [2025, 1, 1, false, 2025, 1, 29],
  [2025, 6, 1, true, 2025, 7, 25],
];

for (const [ly, lm, ld, leap, sy, sm, sd] of KASI_LUNAR_SOLAR_CASES) {
  check(`KASI Lunar ${ly}-${lm}-${ld} (leap=${leap}) to Solar ${sy}-${sm}-${sd}`, () => {
    const actual = convertLunarToSolarKst(ly, lm, ld, leap);
    assert.deepEqual(actual, { year: sy, month: sm, day: sd });
  });
}

// --- GROUP G (20 checks): Unit Contracts, Dictionary, Privacy Default, Percentage Math & Q&A ---
check('Exact 8-character percentage rounding (3,1,2,2,0) yields (38,12,25,25,0)', () => {
  const pct = computeElementPercentages({ Wood: 3, Fire: 1, Earth: 2, Metal: 2, Water: 0 });
  assert.deepEqual(pct, { Wood: 38, Fire: 12, Earth: 25, Metal: 25, Water: 0 });
});

check('Exact 6-character percentage rounding (2,2,1,1,0) yields (33,33,17,17,0) with 0 preserved', () => {
  const pct = computeElementPercentages({ Wood: 2, Fire: 2, Earth: 1, Metal: 1, Water: 0 });
  assert.deepEqual(pct, { Wood: 33, Fire: 33, Earth: 17, Metal: 17, Water: 0 });
});

check('Single-element 8-character edge case (8,0,0,0,0) yields (100,0,0,0,0)', () => {
  const pct = computeElementPercentages({ Wood: 8, Fire: 0, Earth: 0, Metal: 0, Water: 0 });
  assert.deepEqual(pct, { Wood: 100, Fire: 0, Earth: 0, Metal: 0, Water: 0 });
});

check('Uniform 8-character distribution (2,2,2,1,1) sums to 100', () => {
  const pct = computeElementPercentages({ Wood: 2, Fire: 2, Earth: 2, Metal: 1, Water: 1 });
  assert.equal(pct.Wood + pct.Fire + pct.Earth + pct.Metal + pct.Water, 100);
  assert.equal(pct.Wood, 25);
  assert.equal(pct.Fire, 25);
  assert.equal(pct.Earth, 25);
});

for (const dictKey of ['음양', '오행', '지장간', '십이운성']) {
  check(`SAJU_CONCEPT_DICTIONARY includes enriched entry for ${dictKey}`, () => {
    const entry = SAJU_CONCEPT_DICTIONARY[dictKey];
    assert.ok(entry && typeof entry === 'object');
    assert.ok(entry.category && entry.title && entry.summary && entry.detailIntro && entry.detailEasy && entry.detailRead);
    assertCleanText(JSON.stringify(entry), `dictionary.${dictKey}`);
  });
}

check('parseKoreanVocative empty fallback uses fictional 김서윤', () => {
  const v = parseKoreanVocative('');
  assert.equal(v.full, '김서윤');
  assert.equal(v.short, '서윤');
  assert.equal(v.casualCall, '서윤아');
  assert.equal(v.topic, '서윤이는');
});

check('parseKoreanVocative handles two-char and three-char Korean names cleanly', () => {
  const v1 = parseKoreanVocative('이도현');
  assert.equal(v1.short, '도현');
  assert.equal(v1.casualCall, '도현아');
  const v2 = parseKoreanVocative('최지우');
  assert.equal(v2.short, '지우');
  assert.equal(v2.casualCall, '지우야');
});

check('Default buildSeraNoirReport() uses fictional 김서윤 (1996.09.14 19:30) and zero CEO data', () => {
  const defRep = buildSeraNoirReport();
  assert.equal(defRep.meta.input.name, '김서윤');
  assert.equal(defRep.meta.input.year, 1996);
  assert.equal(defRep.meta.input.month, 9);
  assert.equal(defRep.meta.input.day, 14);
  assert.equal(defRep.meta.input.hour, 19);
  assert.equal(defRep.meta.input.minute, 30);
  assert.equal(defRep.meta.input.contact, 'seoyun@example.com');
  assert.equal(defRep.meta.calendarType, 'solar');
  assert.equal(defRep.meta.resolvedSolarDate, '1996.09.14');
  assertCleanText(JSON.stringify(defRep), 'default buildSeraNoirReport');
});

check('Lunar 1996-08-02 report matches Solar 1996-09-14 report 100% in Saju pillars and sajuDetail', () => {
  const solarRep = buildSeraNoirReport({
    name: '김서윤',
    calendarType: 'solar',
    year: 1996,
    month: 9,
    day: 14,
    hour: 19,
    minute: 30,
  });
  const lunarRep = buildSeraNoirReport({
    name: '김서윤',
    calendarType: 'lunar',
    year: 1996,
    month: 8,
    day: 2,
    hour: 19,
    minute: 30,
  });
  assert.equal(lunarRep.meta.calendarType, 'lunar');
  assert.equal(lunarRep.meta.resolvedSolarDate, '1996.09.14');
  assert.equal(lunarRep.chart.pillars.year.ko, solarRep.chart.pillars.year.ko);
  assert.equal(lunarRep.chart.pillars.month.ko, solarRep.chart.pillars.month.ko);
  assert.equal(lunarRep.chart.pillars.day.ko, solarRep.chart.pillars.day.ko);
  assert.equal(lunarRep.chart.pillars.hour.ko, solarRep.chart.pillars.hour.ko);
  assert.deepEqual(lunarRep.sajuDetail, solarRep.sajuDetail);
  assert.deepEqual(lunarRep.rawElementCounts, solarRep.rawElementCounts);
  assert.deepEqual(lunarRep.elementPercentages, solarRep.elementPercentages);
  assert.deepEqual(lunarRep.yinYangProfile, solarRep.yinYangProfile);
});

check('input.calendar === "lunar" alias also triggers Lunar-to-Solar conversion', () => {
  const rep = buildSeraNoirReport({
    name: '박민준',
    gender: 'male',
    calendar: 'lunar',
    year: 2024,
    month: 1,
    day: 1,
    hour: 12,
    minute: 0,
  });
  assert.equal(rep.meta.calendarType, 'lunar');
  assert.equal(rep.meta.resolvedSolarDate, '2024.02.10');
  assert.equal(rep.chart.pillars.day.ko, '갑진');
});

check('Leap lunar month report (2023 leap 2nd month day 15) differs from non-leap (2023-03-06 vs 2023-04-05)', () => {
  const nonLeap = buildSeraNoirReport({ calendarType: 'lunar', isLeapMonth: false, year: 2023, month: 2, day: 15 });
  const leap = buildSeraNoirReport({ calendarType: 'lunar', isLeapMonth: true, year: 2023, month: 2, day: 15 });
  assert.equal(nonLeap.meta.resolvedSolarDate, '2023.03.06');
  assert.equal(leap.meta.resolvedSolarDate, '2023.04.05');
  assert.notEqual(nonLeap.chart.pillars.day.ko, leap.chart.pillars.day.ko);
});

check('Winter climate Johoo Yongsin prioritizes Fire when born in winter with weak Fire', () => {
  // 2000-12-20 23:30 (경진년 무자월 임자일 경자시: winter 자월, zero Fire!)
  const rep = buildSeraNoirReport({ year: 2000, month: 12, day: 20, hour: 23, minute: 30 });
  assert.equal(rep.yongsinProfile.johooNeeded, true);
  assert.equal(rep.yongsinProfile.yongsin, 'Fire');
  assert.notEqual(rep.yongsinProfile.yongsin, rep.yongsinProfile.gisin);
});

check('Summer climate Johoo Yongsin prioritizes Water when born in summer with weak Water', () => {
  // 2026-06-15 12:30 (병오년 갑오월: summer 오월, heavy Fire, zero Water!)
  const rep = buildSeraNoirReport({ year: 2026, month: 6, day: 15, hour: 12, minute: 30 });
  assert.equal(rep.yongsinProfile.johooNeeded, true);
  assert.equal(rep.yongsinProfile.yongsin, 'Water');
  assert.notEqual(rep.yongsinProfile.yongsin, rep.yongsinProfile.gisin);
});

check('answerSeraQuestion honors lunar reportInput and live lunar partner birthdate', () => {
  const ans = answerSeraQuestion({
    reportInput: { name: '김서윤', calendarType: 'lunar', year: 1996, month: 8, day: 2, hour: 19, minute: 30 },
    question: '음력 1994.08.02 밤 9시 이도현 오빠랑 궁합 어때?',
  });
  assert.equal(ans.ok, true);
  assert.equal(ans.mode, 'partner_compatibility_live');
  assertCleanText(JSON.stringify(ans), 'answerSeraQuestion lunar live compatibility');
});

check('answerSeraQuestion wealth and methodology modes stay clean and accurate', () => {
  const wAns = answerSeraQuestion({
    reportInput: { name: '김서윤', year: 1996, month: 9, day: 14 },
    question: '내 연봉이랑 재물 자산 흐름은 어때?',
  });
  assert.equal(wAns.mode, 'wealth_career_bridge');
  assertCleanText(JSON.stringify(wAns), 'answerSeraQuestion wealth');

  const mAns = answerSeraQuestion({
    reportInput: { name: '김서윤', year: 1996, month: 9, day: 14 },
    question: '상위 퍼센트 점수 산출 기준과 알고리즘 근거가 뭐야?',
  });
  assert.equal(mAns.mode, 'methodology_transparency');
  assertCleanText(JSON.stringify(mAns), 'answerSeraQuestion methodology');
});

check('Source file sera-noir-engine.mjs passes strict GEMINI.md Sec 5 Symbol & Privacy Audit', () => {
  const srcText = fs.readFileSync(path.join(APP_ROOT, 'src', 'sera-noir-engine.mjs'), 'utf8');
  assertCleanText(srcText, 'src/sera-noir-engine.mjs');
  // Also ensure standalone former short name default is completely removed from sera-noir-engine.mjs
  assert.equal(srcText.includes('\uC720\uC9C4'), false, 'Former short name found in sera-noir-engine.mjs');
});

check('Source file verify-yinyang-5elements.mjs passes strict GEMINI.md Sec 5 Symbol & Privacy Audit', () => {
  const testText = fs.readFileSync(path.join(__dirname, 'verify-yinyang-5elements.mjs'), 'utf8');
  assertCleanText(testText, 'tests/verify-yinyang-5elements.mjs');
});

// --- GROUP H (180 checks): 180 Diverse buildSeraNoirReport End-to-End Runs ---
const STATUS_LIST = ['솔로', '썸타는 중', '연애 중', '부부예요', '얼마 전에 헤어졌어요'];
const SAMPLE_NAMES = ['김서윤', '이도현', '박민준', '최지우', '정하윤', '강태오', '윤서아', '한지민', '송현우', '남궁민'];
const ELEMENT_KEYS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

for (let i = 0; i < 180; i++) {
  const isLunar = i % 3 === 1;
  const isLeap = i === 46 || i === 106; // 2023 leap 2nd month & 2020 leap 4th month probes
  const birthTimeKnown = i % 4 !== 3;
  const gender = i % 2 === 0 ? 'female' : 'male';
  const status = STATUS_LIST[i % STATUS_LIST.length];
  const name = SAMPLE_NAMES[i % SAMPLE_NAMES.length];

  let year = 1952 + ((i * 11) % 55); // 1952..2006
  let month = (i % 12) + 1;
  let day = ((i * 5) % 27) + 1;
  if (i === 46) {
    year = 2023;
    month = 2;
    day = 15;
  } else if (i === 106) {
    year = 2020;
    month = 4;
    day = 10;
  }
  const hour = (i * 3) % 24;
  const minute = (i * 17) % 60;

  check(
    `Report invariant #${i + 1} (${isLunar ? 'lunar' : 'solar'} ${year}-${month}-${day}, known=${birthTimeKnown}, ${gender}, ${status})`,
    () => {
      const rep = buildSeraNoirReport({
        name,
        gender,
        calendarType: isLunar ? 'lunar' : 'solar',
        isLeapMonth: isLeap,
        year,
        month,
        day,
        hour,
        minute,
        birthTimeKnown,
        status,
        userQuestion: i % 5 === 0 ? '올해 안에 진지하게 만날 사람이 들어올까요?' : '',
      });

      const expectedActiveChars = birthTimeKnown ? 8 : 6;

      // 1. Raw surface element counts sum to 8 or 6
      const rawSum = ELEMENT_KEYS.reduce((acc, k) => acc + rep.rawElementCounts[k], 0);
      assert.equal(rawSum, expectedActiveChars);

      // 2. Integer elementPercentages sum === 100 and 0-count elements remain 0
      const pctSum = ELEMENT_KEYS.reduce((acc, k) => acc + rep.elementPercentages[k], 0);
      assert.equal(pctSum, 100);
      for (const k of ELEMENT_KEYS) {
        assert.equal(Number.isInteger(rep.elementPercentages[k]), true);
        if (rep.rawElementCounts[k] === 0) {
          assert.equal(rep.elementPercentages[k], 0, `0-count element ${k} must have 0%`);
        }
      }

      // 3. Weighted elements sum to ~100.0
      const weightedSum = ELEMENT_KEYS.reduce((acc, k) => acc + rep.weightedElements[k], 0);
      assert.ok(Math.abs(weightedSum - 100) <= 0.2, `weightedSum drift: ${weightedSum}`);

      // 4. Yin-Yang profile invariants
      assert.equal(rep.yinYangProfile.yangCount + rep.yinYangProfile.yinCount, expectedActiveChars);
      assert.equal(rep.yinYangProfile.yangPct + rep.yinYangProfile.yinPct, 100);
      assert.ok(rep.yinYangProfile.balanceTitle.length >= 4);
      assert.ok(rep.yinYangProfile.loveInterpretation.length >= 20);

      // 5. Yongsin profile invariants (distinct yongsin, huisin, gisin)
      assert.notEqual(rep.yongsinProfile.yongsin, rep.yongsinProfile.gisin);
      assert.notEqual(rep.yongsinProfile.yongsin, rep.yongsinProfile.huisin);
      assert.notEqual(rep.yongsinProfile.huisin, rep.yongsinProfile.gisin);
      assert.equal(typeof rep.yongsinProfile.johooNeeded, 'boolean');
      assert.ok(rep.yongsinProfile.reasonKo.length >= 20);

      // 6. sajuDetail per-pillar completeness
      for (const pKey of ['year', 'month', 'day']) {
        const pd = rep.sajuDetail[pKey];
        assert.ok(pd, `Missing sajuDetail.${pKey}`);
        assert.ok(pd.stemTenGod && pd.branchTenGod);
        assert.ok(Array.isArray(pd.hiddenStemsKo) && pd.hiddenStemsKo.length >= 2);
        assert.ok(TWELVE_STAGES.includes(pd.twelveStage));
        assert.ok(['양', '음'].includes(pd.stemPolarityKo));
        assert.ok(['양', '음'].includes(pd.branchPolarityKo));
        assert.ok(['목', '화', '토', '금', '수'].includes(pd.stemElementKo));
        assert.ok(['목', '화', '토', '금', '수'].includes(pd.branchElementKo));
      }
      if (birthTimeKnown) {
        assert.ok(rep.sajuDetail.hour && TWELVE_STAGES.includes(rep.sajuDetail.hour.twelveStage));
      } else {
        assert.equal(rep.sajuDetail.hour, null);
      }

      // 7. Calendar metadata & 13 chapters structure
      assert.equal(rep.meta.calendarType, isLunar ? 'lunar' : 'solar');
      assert.match(rep.meta.resolvedSolarDate, /^\d{4}\.\d{2}\.\d{2}$/);
      assert.equal(rep.chapters.length, 13);

      // 8. Symbol Constitution & Zero CEO Personal Data across entire serialized report
      assertCleanText(JSON.stringify(rep), `report #${i + 1}`);
    }
  );
}

assert.ok(passed >= 600, `Expected 600+ assertions, got ${passed}`);
console.log(
  `YINYANG_5ELEMENTS_VERIFICATION_SUCCESS: ${passed} / ${passed} deterministic Yin-Yang, Five-Element, Hidden-Stem, Twelve-Stage, Lunar-KASI & Constitution assertions passed (100.0%).`
);
