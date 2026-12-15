// Verification Gate for Fated Marriage Saju Engine (Bot 880039 & /marriage)
// Tests 8 diverse profiles across 4 locales (KO, EN, ID, JA), solar/lunar conversion,
// known time vs timeUnknown 3-pillar handling, mirror byte-identity, and GEMINI.md Sec 5 symbol compliance.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMarriageReport } from '../src/marriage-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');

const PROFILES = [
  {
    id: 'P1_1988_F_Solar_Known',
    name: '김지현',
    gender: 'female',
    year: 1988,
    month: 8,
    day: 18,
    calendarType: 'solar',
    birthTimeKnown: true,
    hour: 9,
    minute: 30,
    question: '결혼이 언제쯤 가능할지 궁금해요',
  },
  {
    id: 'P2_1990_M_Lunar_Known',
    name: '박성훈',
    gender: 'male',
    year: 1990,
    month: 2,
    day: 14,
    calendarType: 'lunar',
    birthTimeKnown: true,
    hour: 21,
    minute: 15,
    question: '어떤 배우자를 만나게 될지 궁금해요',
  },
  {
    id: 'P3_1993_F_Solar_Unknown',
    name: '이수빈',
    gender: 'female',
    year: 1993,
    month: 11,
    day: 5,
    calendarType: 'solar',
    timeUnknown: true,
    question: '지금 만나는 사람과 결혼해도 될까요',
  },
  {
    id: 'P4_1995_M_Solar_Known',
    name: '정우진',
    gender: 'male',
    year: 1995,
    month: 4,
    day: 22,
    calendarType: 'solar',
    birthTimeKnown: true,
    hour: 6,
    minute: 10,
    question: '결혼 후 가정운이 궁금해요',
  },
  {
    id: 'P5_1997_F_Lunar_Unknown',
    name: '최예린',
    gender: 'female',
    year: 1997,
    month: 7,
    day: 7,
    calendarType: 'lunar',
    timeUnknown: true,
    question: '재회 · 반전 인연이 들어올까요',
  },
  {
    id: 'P6_1999_M_Solar_Known',
    name: '강민석',
    gender: 'male',
    year: 1999,
    month: 12,
    day: 29,
    calendarType: 'solar',
    birthTimeKnown: true,
    hour: 16,
    minute: 45,
    question: '결혼 적기가 궁금합니다',
  },
  {
    id: 'P7_2001_F_Solar_Known',
    name: '윤하은',
    gender: 'female',
    year: 2001,
    month: 3,
    day: 11,
    calendarType: 'solar',
    birthTimeKnown: true,
    hour: 11,
    minute: 20,
    question: '배우자 직업과 경제력이 궁금해요',
  },
  {
    id: 'P8_2003_M_Lunar_Unknown',
    name: '한도윤',
    gender: 'male',
    year: 2003,
    month: 9,
    day: 19,
    calendarType: 'lunar',
    timeUnknown: true,
    question: '어떤 인연을 조심해야 할까요',
  },
];

const LOCALES = ['ko', 'en', 'id', 'ja'];
const FORBIDDEN_CHARS_RE = /[\u2013\u2014\u2190-\u2199\u2039\u203A\u00AB\u00BB]|\p{Extended_Pictographic}/u;

function assertSymbolClean(text, label) {
  const m = String(text).match(FORBIDDEN_CHARS_RE);
  assert.equal(m, null, `Forbidden symbol "${m ? m[0] : ''}" found in ${label}`);
  assert.equal(String(text).includes('->'), false, `Forbidden text arrow found in ${label}`);
}

console.log('=== [1/4] Verifying Mirror Byte-Identity & Symbol Constitution across 5 Files ===');
const srcEnginePath = path.join(APP_ROOT, 'src', 'marriage-engine.mjs');
const pubEnginePath = path.join(APP_ROOT, 'public', 'src', 'marriage-engine.mjs');
const srcBuf = fs.readFileSync(srcEnginePath);
const pubBuf = fs.readFileSync(pubEnginePath);
assert.equal(Buffer.compare(srcBuf, pubBuf), 0, 'src/marriage-engine.mjs and public/src/marriage-engine.mjs must be identical');

const FILES_TO_AUDIT = [
  'src/marriage-engine.mjs',
  'public/src/marriage-engine.mjs',
  'public/marriage.html',
  'public/css/marriage.css',
  'public/js/marriage-app.js',
];
for (const rel of FILES_TO_AUDIT) {
  const content = fs.readFileSync(path.join(APP_ROOT, rel), 'utf8');
  assertSymbolClean(content, rel);
}
console.log('PASS: All 5 files verified byte-clean with zero emojis, zero em/en-dashes, zero text arrows, zero angle quotes.');

console.log('\n=== [2/4] Testing 8 Diverse Profiles x 4 Locales (32 Full Reports) ===');
const koReports = [];

for (const prof of PROFILES) {
  for (const loc of LOCALES) {
    const rep = buildMarriageReport({ ...prof, locale: loc });
    assert.ok(rep.ilju && rep.iljuHanja, `${prof.id}/${loc} missing ilju`);
    assert.equal(rep.pillarGrid.length, 4, `${prof.id}/${loc} must have 4 pillar columns`);
    assert.equal(rep.wealthRadar.length, 5, `${prof.id}/${loc} must have 5 wealth radar axes`);
    assert.equal(rep.responsibilityScores.length, 5, `${prof.id}/${loc} must have 5 responsibility scores`);
    assert.equal(rep.marriageCurve5Yr.length, 5, `${prof.id}/${loc} must have 5-year marriage curve`);
    assert.equal(rep.passingLovers.length, 6, `${prof.id}/${loc} must have 6 passing lovers`);
    assert.equal(rep.cautionWave3Yr.length, 3, `${prof.id}/${loc} must have 3-year caution wave`);
    assert.equal(rep.cautionBoxes.length, 4, `${prof.id}/${loc} must have 4 caution prescription boxes`);
    assert.equal(rep.fullChapters.length, 6, `${prof.id}/${loc} must have 6 full chapters`);
    const totalSubSections = rep.fullChapters.reduce((acc, ch) => acc + ch.sections.length, 0);
    assert.equal(totalSubSections, 24, `${prof.id}/${loc} must have 24 full sub-sections`);

    // Verify Hour Pillar timeUnknown handling
    if (prof.timeUnknown) {
      assert.equal(rep.profile.birthTimeKnown, false, `${prof.id} birthTimeKnown must be false`);
      assert.equal(rep.pillarGrid[0].known, false, `${prof.id} Hour Pillar must be marked unknown (not fake 자시)`);
    } else {
      assert.equal(rep.profile.birthTimeKnown, true, `${prof.id} birthTimeKnown must be true`);
      assert.equal(rep.pillarGrid[0].known, true, `${prof.id} Hour Pillar must be computed`);
    }

    // Verify Lunar conversion changed solarDate from raw lunar input
    if (prof.calendarType === 'lunar') {
      const sameAsRaw =
        rep.profile.solarDate.year === prof.year &&
        rep.profile.solarDate.month === prof.month &&
        rep.profile.solarDate.day === prof.day;
      assert.equal(sameAsRaw, false, `${prof.id} lunar date must convert to distinct Gregorian solar date`);
    }

    // Verify Target Spouse Portrait Gender Routing
    if (prof.gender === 'female') {
      assert.equal(rep.spouseProfile.portrait, '/assets/yongyong/marriage_spouse_male.png');
    } else {
      assert.equal(rep.spouseProfile.portrait, '/assets/yongyong/marriage_spouse_female.png');
    }

    // Verify Localized Currency Band
    if (loc === 'ko') assert.ok(rep.spouseProfile.incomeBand.includes('원'), 'KO income must use KRW 원');
    if (loc === 'en') assert.ok(rep.spouseProfile.incomeBand.includes('$'), 'EN income must use USD $');
    if (loc === 'id') assert.ok(rep.spouseProfile.incomeBand.includes('Rp'), 'ID income must use IDR Rp');
    if (loc === 'ja') assert.ok(rep.spouseProfile.incomeBand.includes('円'), 'JA income must use JPY 円');

    // Verify Symbol Constitution on generated payload
    assertSymbolClean(JSON.stringify(rep), `Report(${prof.id}, ${loc})`);

    if (loc === 'ko') koReports.push({ id: prof.id, rep });
  }
}

console.log('\n=== [3/4] Asserting Dynamic Astrological Diversity Across 8 Profiles ===');
const setIlju = new Set(koReports.map((x) => x.rep.ilju));
const setAgeGap = new Set(koReports.map((x) => x.rep.spouseAgeGap));
const setOptYM = new Set(koReports.map((x) => x.rep.optimalMarriageYearMonth));
const setResp = new Set(koReports.map((x) => x.rep.responsibilityScores.map((r) => r.score).join('-')));
const setRadar = new Set(koReports.map((x) => x.rep.wealthRadar.map((a) => a.score).join('-')));
const setCaution = new Set(koReports.map((x) => x.rep.cautionYearMonth));

for (const { id, rep } of koReports) {
  console.log(
    `  ${id.padEnd(24)} | 일주:${rep.ilju}(${rep.iljuHanja}) | 나이대:${rep.spouseAgeGap} | 적기:${rep.optimalMarriageYearMonth} | 주의:${rep.cautionYearMonth} | 레이더:${rep.wealthRadar.map((a) => a.score).join('/')} | 책임:${rep.responsibilityScores.map((r) => r.score).join('/')}`
  );
}

assert.ok(setIlju.size >= 6, `Expected >= 6 distinct ilju across 8 profiles, got ${setIlju.size}`);
assert.ok(setAgeGap.size >= 4, `Expected >= 4 distinct spouseAgeGap bands, got ${setAgeGap.size}`);
assert.ok(setOptYM.size >= 4, `Expected >= 4 distinct optimalMarriageYearMonth, got ${setOptYM.size}`);
assert.equal(setResp.size, 8, `Expected 8/8 unique responsibilityScores vectors, got ${setResp.size}`);
assert.equal(setRadar.size, 8, `Expected 8/8 unique wealthRadar vectors, got ${setRadar.size}`);
assert.ok(setCaution.size >= 4, `Expected >= 4 distinct cautionYearMonth, got ${setCaution.size}`);

console.log('\n=== [4/4] Verifying Known Birth Time vs Unknown Birth Time Delta on Same Date ===');
const knownRep = buildMarriageReport({ name: '테스트', gender: 'female', year: 1996, month: 5, day: 15, hour: 21, minute: 30, birthTimeKnown: true, locale: 'ko' });
const unknownRep = buildMarriageReport({ name: '테스트', gender: 'female', year: 1996, month: 5, day: 15, timeUnknown: true, locale: 'ko' });
assert.equal(knownRep.ilju, unknownRep.ilju, 'Day Pillar prior to 23:00 must stay consistent');
assert.equal(knownRep.pillarGrid[0].known, true);
assert.equal(unknownRep.pillarGrid[0].known, false);
assert.notDeepEqual(knownRep.elementPcts, unknownRep.elementPcts, '4-pillar vs 3-pillar element percentages must differ');
assert.notDeepEqual(knownRep.wealthRadar, unknownRep.wealthRadar, '4-pillar vs 3-pillar wealth radar must differ');

const legacyMsRep = buildMarriageReport({ ...PROFILES[0], locale: 'ms' });
assert.equal(legacyMsRep.locale, 'id', 'Legacy ?lang=ms must alias cleanly to Bahasa Indonesia (id)');
assert.ok(legacyMsRep.spouseProfile.incomeBand.includes('Rp'), 'Legacy ms alias must output IDR Rp');

console.log('\nALL MARRIAGE SAJU VERIFICATION GATES PASSED 100%!');
