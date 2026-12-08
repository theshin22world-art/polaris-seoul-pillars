// Complete 60-Gapja (Sexagenary Cycle 0..59) Stem-over-Branch Clinical Romance & Dohwasal Signatures
// Maps every single one of the 60 Day Pillars (Gap-Ja #0 through Gye-Hae #59) to a distinct internal pillar dynamic.
// Strict compliance: zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

import { STEMS, BRANCHES } from './saju-engine.mjs';

// Five-Element Ten-God relation between Day Stem (sEl) and Day Branch (bEl)
function getTenGodRelation(sEl, sPol, bEl, bPol) {
  const ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const sIdx = ORDER.indexOf(sEl);
  const bIdx = ORDER.indexOf(bEl);
  const diff = (bIdx - sIdx + 5) % 5;
  const samePol = sPol === bPol;

  if (diff === 0) return samePol ? 'Peer Twin Pillar (Bi-Gyeon)' : 'Rival Edge Pillar (Geop-Jae)';
  if (diff === 1) return samePol ? 'Sensory Craft Pillar (Sik-Sin)' : 'Rebel Spark Pillar (Sang-Gwan)';
  if (diff === 2) return samePol ? 'Dynamic Conquest Pillar (Pyeon-Jae)' : 'Devoted Stewardship Pillar (Jeong-Jae)';
  if (diff === 3) return samePol ? 'High-Stakes Authority Pillar (Pyeon-Gwan)' : 'Honor Covenant Pillar (Jeong-Gwan)';
  return samePol ? 'Esoteric Intuition Pillar (Pyeon-In)' : 'Sanctuary Grace Pillar (Jeong-In)';
}

const TEN_GOD_ROMANCE_NUANCE = {
  'Peer Twin Pillar (Bi-Gyeon)':
    'Your Day Stem and Spouse Palace share identical elemental polarity, creating fierce self-sufficiency: you only stay where partnership feels like an alliance of equals, never a cage.',
  'Rival Edge Pillar (Geop-Jae)':
    'Competitive charisma sits right inside your marriage palace; lukewarm suitors bore you instantly, whereas someone with independent ambition triggers deep loyalty.',
  'Sensory Craft Pillar (Sik-Sin)':
    'Your spouse palace runs on refined taste, physical warmth, and unhurried pleasure; stinginess with affection or petty nitpicking shuts your attraction off permanently.',
  'Rebel Spark Pillar (Sang-Gwan)':
    'Electric wit and unconventional standards govern your heart: you see through scripted dating lines in seconds and crave raw, unfiltered intellectual honesty.',
  'Dynamic Conquest Pillar (Pyeon-Jae)':
    'Expansive romantic generosity pairs with an allergy to monotony; shared adventures and decisive momentum bond you ten times faster than routine check-in texts.',
  'Devoted Stewardship Pillar (Jeong-Jae)':
    'You value tangible follow-through over poetic promises; when you commit, your reliability becomes the anchor your partner builds their entire life around.',
  'High-Stakes Authority Pillar (Pyeon-Gwan)':
    'Magnetic intensity and protective composure define your aura; you attract high-caliber admirers yet privately need a sanctuary where you do not have to stay on guard.',
  'Honor Covenant Pillar (Jeong-Gwan)':
    'Dignity, mutual respect, and clean reputation sit at the center of your attachment code; broken word once permanently alters how you view someone.',
  'Esoteric Intuition Pillar (Pyeon-In)':
    'Uncanny sixth-sense perception lets you feel unspoken shifts before a partner says a word, making emotional transparency non-negotiable for long-term peace.',
  'Sanctuary Grace Pillar (Jeong-In)':
    'Your inner palace radiates receptive calm that makes high-strung people exhale around you, though you must guard against partners who only take without replenishing you.',
};

// Build deterministic 60-pillar lookup table (indices 0..59)
export const GAPJA_60_PROFILES = Array.from({ length: 60 }, (_, gapjaIdx) => {
  const stem = STEMS[gapjaIdx % 10];
  const branch = BRANCHES[gapjaIdx % 12];
  const relation = getTenGodRelation(stem.element, stem.polarity, branch.element, branch.polarity);
  const palaceNuance = TEN_GOD_ROMANCE_NUANCE[relation];

  // Check 2027 Jeong-Mi (stem 3 Yin Fire, branch 7 Yin Earth Goat) specific interaction with this Day Pillar
  const is2027StemHarmony = stem.idx === 8; // Im (8) + Jeong (3) = Five-Combination Wood!
  const is2027BranchHarmony = branch.idx === 6 || branch.idx === 11 || branch.idx === 3; // O-Mi Yukhap, Hae-Myo-Mi Samhap
  const is2027BranchClash = branch.idx === 1; // Chuk-Mi Clash

  let transit2027Note = `During the 2027 Jeong-Mi cycle, your ${stem.en}-${branch.en} pillar enters a clarifying calibration phase that rewards decisive romantic standards.`;
  if (is2027StemHarmony && is2027BranchHarmony) {
    transit2027Note = `Rare Double Lock in 2027: both your Heavenly Stem (${stem.en}) and Spouse Branch (${branch.en}) form direct classical harmony with 2027 Jeong-Mi, marking one of your strongest commitment years of the decade.`;
  } else if (is2027StemHarmony) {
    transit2027Note = `Heavenly Stem Union in 2027: your ${stem.en} Day Master locks directly with 2027 Jeong Fire, bringing high-visibility introductions and rapid romantic recognition.`;
  } else if (is2027BranchHarmony) {
    transit2027Note = `Spouse Palace Harmony in 2027: your ${branch.animal} branch resonates directly with the 2027 Mi (Goat) palace, stabilizing intimacy and turning chemistry into tangible plans.`;
  } else if (is2027BranchClash) {
    transit2027Note = `Spouse Palace Awakening Clash in 2027: 2027 Mi (Goat) shakes open your ${branch.animal} palace, ending stagnant situationships abruptly while sparking unexpected new encounters through travel or career shifts.`;
  }

  return {
    gapjaIdx,
    code: `${stem.en}-${branch.en}`,
    hanja: `${stem.hanja}${branch.hanja}`,
    relation,
    palaceNuance,
    transit2027Note,
  };
});

export function getGapjaProfile(gapjaIdx) {
  return GAPJA_60_PROFILES[((gapjaIdx % 60) + 60) % 60];
}
