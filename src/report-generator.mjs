// SEOUL PILLARS: Behavioral-Economics Report & Preview Copy Generator
// Generates deterministic, high-converting clinical Saju insights from Four Pillars & Compatibility structures.
// Strict compliance: zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

import { getGapjaProfile } from './gapja-60-catalog.mjs';

const ELEMENT_ROMANCE_PSYCHOLOGY = {
  Wood: {
    unconsciousHook:
      'You project rapid forward motion and protective warmth early on, yet the moment a partner tries to corner your autonomy or demand constant reassurance, an internal shutter drops overnight.',
    blindSpot:
      'You mistake rescuing someone or fixing their chaos for deep romantic chemistry, leaving you exhausted once the chase settles into routine.',
    magneticTrigger:
      'People fall hardest for you when you are visibly absorbed in your own craft rather than leaning forward to accommodate their schedule.',
    idealCounterpart:
      'Someone with grounded Earth stability or refined Metal clarity who respects clean boundaries without playing hot-and-cold games.',
  },
  Fire: {
    unconsciousHook:
      'You can read the emotional temperature of a room within three seconds and make a stranger feel like the only person alive, yet you privately test whether anyone can handle your quiet low-battery days.',
    blindSpot:
      'Because your opening spark is so vivid, partners assume you are invulnerable and fail to ask what you actually need when pressure builds.',
    magneticTrigger:
      'Strategic pauses. Restraining twenty percent of your natural warmth creates an immediate gravity vacuum that pulls pursuers toward you.',
    idealCounterpart:
      'Someone with deep Water composure or steady Earth presence who never panics when your intensity spikes.',
  },
  Earth: {
    unconsciousHook:
      'Others instinctively confess secrets to you within the first two meetings because your presence feels unshakeable, yet you silently keep score for months before deciding if someone is truly safe.',
    blindSpot:
      'You tolerate subtle reciprocity imbalances far too long, then sever the bond with surgical finality that shocks the other person.',
    magneticTrigger:
      'Stating a non-negotiable standard early in a calm voice. Your quiet certainty signals high value in an anxious dating market.',
    idealCounterpart:
      'Someone with expressive Fire warmth or crisp Metal precision who initiates plans decisively so you do not carry all the logistics.',
  },
  Metal: {
    unconsciousHook:
      'Your selective attention makes approval from you feel earned rather than handed out. People sense an uncompromising aesthetic and moral code underneath your composed surface.',
    blindSpot:
      'When you feel genuine affection, you often audit the relationship for future flaws instead of letting vulnerability register in real time.',
    magneticTrigger:
      'A single unfiltered compliment delivered after silence. Because you rarely flatter, one specific observation lingers in their mind for weeks.',
    idealCounterpart:
      'Someone with fluid Water emotional intelligence or warm Fire candor who melts defensive formality without crossing your boundaries.',
  },
  Water: {
    unconsciousHook:
      'You mirror people effortlessly while keeping your deepest room locked. Admirers feel profoundly understood by you before realizing they still cannot predict your next move.',
    blindSpot:
      'You absorb a partner unspoken moods like a sponge and retreat into mental over-analysis instead of naming friction the day it starts.',
    magneticTrigger:
      'Revealing a decisive preference instead of saying anything works. Contrast between your soft adaptability and sudden clarity is magnetic.',
    idealCounterpart:
      'Someone with structured Earth reliability or vitality-rich Wood momentum who anchors your imagination in concrete action.',
  },
};

const BRANCH_PALACE_DYNAMICS = {
  Rat: 'Late-night intellectual intimacy and sharp wit unlock your spouse palace faster than grand public gestures.',
  Ox: 'Loyalty built through quiet consistency and physical comfort outlasts every flashy courtship.',
  Tiger: 'You need a partner you actively admire; the moment respect fades, attraction evaporates with it.',
  Rabbit: 'Aesthetic sensitivity, tone of voice, and micro-manners decide attraction for you within five minutes.',
  Dragon: 'You are wired for an unconventional power-couple dynamic rather than a predictable domestic script.',
  Snake: 'Sensory chemistry, private glances, and psychological depth carry ten times more weight than small talk.',
  Horse: 'Spontaneity, shared movement, and zero micromanagement keep your romantic spark alive long term.',
  Goat: 'Beneath gentle diplomacy sits an uncompromising need for emotional devotion and refined taste.',
  Monkey: 'Playful banter, rapid mental sparring, and problem-solving agility are non-negotiable prerequisites.',
  Rooster: 'Precision in details, grooming, and follow-through immediately separates real contenders from noise.',
  Dog: 'Protective honesty and fierce ride-or-die allegiance form the core of your attachment style.',
  Pig: 'Deep sensual generosity paired with complete emotional transparency creates an unforgettable bond.',
};

const CALENDAR_2027_WINDOWS = [
  { month: 'February 2027 (Ipchun / Lunar New Year Shift)', focus: 'First impression spike: social invitations and unexpected DMs carry unusually high conversion into real dates.' },
  { month: 'May 2027 (Ipha / Early Summer Fire)', focus: 'High-chemistry collision window: strong physical attraction, ideal for decisive confession or relationship reset.' },
  { month: 'August 2027 (Ipchu / Metal Clarity)', focus: 'Boundary audit month: unspoken resentments surface so weak situationships clear out to make room for serious commitment.' },
  { month: 'November 2027 (Ipdong / Deep Water)', focus: 'Long-term lock-in phase: highest probability window of the year for exclusivity, cohabitation talks, or reunion.' },
];

export function buildSoloReport(chart) {
  const el = chart.archetype.dayMasterElement;
  const psych = ELEMENT_ROMANCE_PSYCHOLOGY[el];
  const spouseAnimal = chart.pillars.day.branch.animal;
  const spouseNote = BRANCH_PALACE_DYNAMICS[spouseAnimal];
  const gapja60 = getGapjaProfile(chart.pillars.day.gapjaIdx);

  return {
    mode: 'solo',
    headline: `${chart.archetype.title}: Dohwasal Attraction Score ${chart.dohwasal.score}/100`,
    subheadline: `${chart.dohwasal.type} (${gapja60.relation}) calibrated via solar longitude ${chart.meta.solarLongitude} deg.`,
    freeInsight: {
      label: 'UNLOCKED DIAGNOSTIC 01: FIRST-IMPRESSION PARADOX',
      body: `${psych.unconsciousHook} ${gapja60.palaceNuance}`,
    },
    lockedSections: [
      {
        id: 'sec-02',
        label: 'SECTION 02: YOUR HIDDEN DOHWASAL TRIGGER',
        title: 'Why certain people become obsessed while others misread your silence',
        body: `${psych.magneticTrigger} ${spouseNote} Your personal Peach Blossom vector aligns with the ${chart.dohwasal.personalPeachBranch} archetype, meaning attraction accelerates sharpest when you stop over-explaining your intentions.`,
      },
      {
        id: 'sec-03',
        label: 'SECTION 03: REPEATING ATTACHMENT BLIND SPOT',
        title: 'The exact pattern that drains your leverage between Week 3 and Month 3',
        body: psych.blindSpot,
      },
      {
        id: 'sec-04',
        label: 'SECTION 04: HIGHEST-COMPATIBILITY PARTNER SIGNATURE',
        title: 'Who stabilizes your nervous system without dulling your edge',
        body: `${psych.idealCounterpart} Watch closely for partners born in ${chart.dohwasal.personalPeachBranch} or complementary element months: initial conversation feels strangely effortless rather than performative.`,
      },
      {
        id: 'sec-05',
        label: 'SECTION 05: 2027 JEONG-MI YEAR ROMANTIC PEAK WINDOW',
        title: `Primary Turning Point: ${chart.dohwasal.peak2027Window}`,
        body: `${gapja60.transit2027Note} Initiate key conversations two weeks before ${chart.dohwasal.peak2027Window} rather than waiting passively.`,
      },
    ],
    calendarAddon: CALENDAR_2027_WINDOWS,
  };
}

export function buildCoupleReport(chartA, chartB, comp, nameA = 'Person A', nameB = 'Person B') {
  const psychA = ELEMENT_ROMANCE_PSYCHOLOGY[chartA.archetype.dayMasterElement];
  const psychB = ELEMENT_ROMANCE_PSYCHOLOGY[chartB.archetype.dayMasterElement];

  return {
    mode: 'couple',
    headline: `${nameA} & ${nameB}: Hongyeon Red-Thread Index ${comp.score}/100`,
    subheadline: `${comp.bondLabel} across ${chartA.pillars.day.en} and ${chartB.pillars.day.en} Day Pillars.`,
    freeInsight: {
      label: 'UNLOCKED DIAGNOSTIC 01: CORE CHEMISTRY ENGINE',
      body: `${comp.freeTeaser} ${nameA} operates as ${chartA.archetype.title} while ${nameB} moves as ${chartB.archetype.title}.`,
    },
    lockedSections: [
      {
        id: 'sec-02',
        label: 'SECTION 02: UNCONSCIOUS POWER BALANCE',
        title: 'Who secretly holds the emotional steering wheel when tension rises',
        body: `${nameA} instinct: ${psychA.blindSpot} Meanwhile, ${nameB} instinct: ${psychB.blindSpot} Recognizing that neither reaction is deliberate rejection prevents eighty percent of avoidable cold wars.`,
      },
      {
        id: 'sec-03',
        label: 'SECTION 03: SPOUSE PALACE HARMONY & FRICTION TRIGGER',
        title: comp.signals.magneticClashTension
          ? 'High-voltage clash chemistry: how to keep passion without burning trust'
          : 'Natural palace resonance: how to deepen intimacy without falling into routine',
        body: comp.signals.magneticClashTension
          ? 'Your Day Branches sit in direct magnetic opposition. Physical and emotional pull is immediate, yet tired late-night arguments escalate fast unless you pause twenty minutes before replying.'
          : 'Your Day Pillars lock into structural support. Even after disagreements, repairing connection requires a brief change of environment rather than hours of heavy verbal processing.',
      },
      {
        id: 'sec-04',
        label: 'SECTION 04: COMMUNICATION TRANSLATION PROTOCOL',
        title: 'Exact phrasing shift that disarms defensiveness in under ten seconds',
        body: `With ${nameA}, lead with clear intent before emotional detail. With ${nameB}, acknowledge autonomy first so requests never sound like control. ${psychA.magneticTrigger}`,
      },
      {
        id: 'sec-05',
        label: 'SECTION 05: 2027 VALENTINE & LUNAR NEW YEAR COMMITMENT OUTLOOK',
        title: `Critical Alignment Window: ${chartA.dohwasal.peak2027Window}`,
        body: `Across the 2027 Lunar New Year (Feb 7) and Valentine season, your combined chart favors decisive shared plans over ambiguous labels. Clear expectations set before ${chartA.dohwasal.peak2027Window} anchor the next eighteen months.`,
      },
    ],
    calendarAddon: CALENDAR_2027_WINDOWS,
  };
}
