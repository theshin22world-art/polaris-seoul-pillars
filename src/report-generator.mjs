// SEOUL PILLARS: Bilingual (EN / KO) Behavioral-Economics Report & Preview Copy Generator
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

const ELEMENT_ROMANCE_PSYCHOLOGY_KO = {
  Wood: {
    unconsciousHook:
      '초반에는 추진력 있는 다정함과 보호 본능으로 상대를 단숨에 무장해제시키지만, 상대가 당신의 자율성을 통제하거나 감정 확인을 독촉하는 순간 하루아침에 마음의 셔터를 내려버립니다.',
    blindSpot:
      '상대의 혼란을 해결해 주거나 구원해 주는 감정을 깊은 사랑으로 착각하기 쉬워, 관계가 안정기에 접어들면 급격한 피로감을 느끼는 패턴이 반복됩니다.',
    magneticTrigger:
      '상대 일정에 맞춰 몸을 기울일 때보다 본인만의 일과 세계에 몰입해 있을 때 상대방의 추격 본능과 도화살 인력이 가장 강하게 폭발합니다.',
    idealCounterpart:
      '밀당 없이 깔끔한 경계선을 존중해 주는 단단한 토(土) 기운이나 명쾌한 결단력을 지닌 금(金) 기운의 상대와 가장 오래 안정적인 합을 이룹니다.',
  },
  Fire: {
    unconsciousHook:
      '단 3초 만에 공간의 감정 온도를 읽고 처음 만난 사람도 세상의 주인공처럼 느끼게 만들지만, 정작 본인이 방전된 조용한 날의 민낯까지 감당할 수 있는 사람인지 속으로 냉정하게 시험합니다.',
    blindSpot:
      '첫 스파크와 에너지가 워낙 선명하다 보니 상대방이 당신을 상처받지 않는 강한 사람으로 오해해 정작 당신이 지쳤을 때 먼저 기대지 못하는 사각지대가 생깁니다.',
    magneticTrigger:
      '의도적인 여백이 핵심입니다. 타고난 호의와 표현을 20퍼센트만 아껴도 상대 쪽에서 먼저 공백을 메우려 다가오는 강한 인력 진공이 만들어집니다.',
    idealCounterpart:
      '당신의 감정 파동이 높아질 때도 흔들림 없이 받아내는 깊은 수(水)의 침착함이나 묵직한 토(土)의 안정감을 가진 사람과 신경계가 편안히 맞물립니다.',
  },
  Earth: {
    unconsciousHook:
      '흔들리지 않는 분위기 덕분에 상대가 두 번만 만나도 속내를 털어놓지만, 정작 당신은 상대가 정말 안전한 사람인지 수개월 동안 말없이 감점표를 기록하며 지켜봅니다.',
    blindSpot:
      '미세한 서운함과 균형 붕괴를 너무 오래 참아 넘기다가 임계점을 넘는 순간 외과수술처럼 단번에 관계를 정리해 상대방을 충격에 빠뜨리곤 합니다.',
    magneticTrigger:
      '초반에 타협할 수 없는 본인만의 기준 한 가지를 차분한 목소리로 밝혀두는 것입니다. 불안한 연애 시장에서 당신의 고요한 확신은 곧 대체 불가능한 가치로 읽힙니다.',
    idealCounterpart:
      '당신이 모든 배려와 일정을 혼자 짊어지지 않도록 먼저 표현하고 결단력 있게 리드하는 따뜻한 화(火) 기운이나 정교한 금(金) 기운의 상대가 최적입니다.',
  },
  Metal: {
    unconsciousHook:
      '아무에게나 시선을 주지 않는 선별적 태도 덕분에 당신의 호감은 거저 얻는 것이 아니라 인정받아 쟁취하는 트로피처럼 느껴집니다. 차분한 표면 아래 타협 없는 미감과 원칙이 읽힙니다.',
    blindSpot:
      '진심으로 마음이 열릴수록 오히려 상처받기 전에 미래의 결점부터 감사하듯 점검하느라 정작 지금 이 순간의 설렘을 온전히 누리지 못하는 경향이 있습니다.',
    magneticTrigger:
      '침묵 끝에 건네는 계산 없는 구체적 칭찬 한마디입니다. 빈말을 하지 않는 사람이라는 인식이 강해 당신이 툭 던진 한 문장이 상대 머릿속에 수주일 동안 남습니다.',
    idealCounterpart:
      '당신의 경계선을 무례하게 침범하지 않으면서도 방어적인 격식을 자연스럽게 녹여주는 유연한 수(水)의 공감력이나 솔직한 화(火)의 온기를 지닌 사람이 맞습니다.',
  },
  Water: {
    unconsciousHook:
      '상대의 호흡과 감정을 거울처럼 매끄럽게 비춰주면서도 가장 깊은 내면의 방은 쉽게 열지 않습니다. 상대는 당신에게 깊이 이해받았다고 느낀 직후, 정작 당신을 완전히 파악하지 못했다는 사실에 빠져듭니다.',
    blindSpot:
      '상대가 말하지 않은 기분 변화까지 스펀지처럼 흡수한 뒤 그날 바로 말하지 않고 혼자 머릿속 시뮬레이션으로 후퇴해 감정을 소모하는 습관이 있습니다.',
    magneticTrigger:
      '아무거나 괜찮다는 배려 대신 단호한 취향과 선택을 드러내는 순간입니다. 부드러운 수용성과 예리한 결단력이 교차할 때 도화살 매력이 극대화됩니다.',
    idealCounterpart:
      '당신의 깊은 생각과 감수성을 현실의 실행력으로 단단히 접지시켜 주는 구조적인 토(土) 기운이나 생동감 넘치는 목(木) 기운의 파트너와 최고의 시너지를 냅니다.',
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

const BRANCH_PALACE_DYNAMICS_KO = {
  Rat: '과시적인 이벤트보다 밤늦게 이어지는 지적인 대화와 날카로운 유머 코드가 당신의 배우자궁을 가장 빠르게 여는 열쇠입니다.',
  Ox: '화려한 구애보다 말없이 이어지는 일관성과 함께 있을 때의 신체적·정서적 편안함이 결국 마지막까지 살아남는 인연을 가릅니다.',
  Tiger: '인간적으로 존경할 수 있는 사람이어야만 마음이 유지되며, 존경심이 식는 순간 이성적 끌림도 동시에 증발합니다.',
  Rabbit: '목소리 톤, 디테일한 매너, 미적 감각이 만난 지 5분 안에 호감과 비호감을 결정짓는 예민한 배우자궁을 지녔습니다.',
  Dragon: '평범하고 예측 가능한 연애 각본보다 서로의 야망과 세계를 키우는 파트너십에서 가장 강한 결속을 느낍니다.',
  Snake: '가벼운 스몰토크 열 마디보다 단 둘만 아는 시선의 밀도와 감각적 텐션, 심리적 깊이가 열 배 더 중요하게 작동합니다.',
  Horse: '자유로운 이동성, 생동감 있는 리듬, 그리고 서로를 시시콜콜 간섭하지 않는 신뢰가 장기 연애의 생명줄입니다.',
  Goat: '온화하고 배려심 깊은 외면 아래 정서적 헌신과 세련된 취향에 대한 확고한 기준이 자리 잡고 있습니다.',
  Monkey: '티키타카가 살아 있는 대화 속도, 재치, 그리고 문제를 유연하게 풀어내는 센스가 타협 불가능한 필수 조건입니다.',
  Rooster: '자기관리, 약속 이행의 정교함, 사소한 디테일을 챙기는 태도에서 진짜 인연과 스쳐 갈 사람을 즉각 구분합니다.',
  Dog: '거짓 없는 솔직함과 내 사람이라고 확신했을 때 끝까지 편이 되어주는 의리가 애착의 핵심 축을 이룹니다.',
  Pig: '풍부한 애정 표현과 숨김없는 정서적 투명함이 맞물릴 때 누구도 대체할 수 없는 깊은 친밀감이 완성됩니다.',
};

const TEN_GOD_RELATION_KO = {
  'Peer Twin Pillar (Bi-Gyeon)': '비견 좌정 일주 (동등한 주체성)',
  'Rival Edge Pillar (Geop-Jae)': '겁재 좌정 일주 (강렬한 승부욕)',
  'Sensory Craft Pillar (Sik-Sin)': '식신 좌정 일주 (감각과 미식의 결)',
  'Rebel Spark Pillar (Sang-Gwan)': '상관 좌정 일주 (비범한 직관과 파격)',
  'Dynamic Conquest Pillar (Pyeon-Jae)': '편재 좌정 일주 (확장하는 스케일)',
  'Devoted Stewardship Pillar (Jeong-Jae)': '정재 좌정 일주 (단단한 신의와 결실)',
  'High-Stakes Authority Pillar (Pyeon-Gwan)': '편관 좌정 일주 (고밀도 카리스마)',
  'Honor Covenant Pillar (Jeong-Gwan)': '정관 좌정 일주 (품격과 명예의 기준)',
  'Esoteric Intuition Pillar (Pyeon-In)': '편인 좌정 일주 (초감각 통찰력)',
  'Sanctuary Grace Pillar (Jeong-In)': '정인 좌정 일주 (깊은 수용과 안식)',
};

const TEN_GOD_NUANCE_KO = {
  'Peer Twin Pillar (Bi-Gyeon)':
    '일간과 배우자궁이 동일한 오행의 결을 공유해 자립심이 매우 강하며, 구속이 아닌 대등한 동맹으로 느껴지는 관계에서만 마음을 완전히 정착시킵니다.',
  'Rival Edge Pillar (Geop-Jae)':
    '배우자궁 안에 승부사적 매력이 자리해 미지근한 호감에는 쉽게 흥미를 잃고, 본인만의 확실한 주관을 가진 상대에게 깊게 매료됩니다.',
  'Sensory Craft Pillar (Sik-Sin)':
    '다정한 스킨십, 좋은 취향, 여유로운 일상의 즐거움이 애정의 연료이며 감정 표현에 인색하거나 사사건건 날을 세우는 상대에게는 마음이 빠르게 식습니다.',
  'Rebel Spark Pillar (Sang-Gwan)':
    '뻔한 작업 멘트를 몇 초 만에 간파하는 예리한 감각을 지녔으며, 꾸밈없는 솔직함과 지적인 자극이 살아 있는 사람에게 강하게 끌립니다.',
  'Dynamic Conquest Pillar (Pyeon-Jae)':
    '마음이 열리면 아낌없이 베푸는 넓은 스케일을 지녔고, 형식적인 안부 연락보다 함께 새로운 경험을 개척하는 속도감 속에서 사랑이 깊어집니다.',
  'Devoted Stewardship Pillar (Jeong-Jae)':
    '말뿐인 약속보다 실제로 지켜지는 행동과 일상의 성실함을 가장 높게 평가하며, 한 번 확신이 서면 상대의 삶 전체를 지탱하는 든든한 축이 됩니다.',
  'High-Stakes Authority Pillar (Pyeon-Gwan)':
    '절제된 긴장감과 보호 본능을 동시에 풍겨 수준 높은 이성들의 호기심을 자극하며, 단둘이 있을 때는 경계를 내려놓을 수 있는 안식처 같은 상대를 원합니다.',
  'Honor Covenant Pillar (Jeong-Gwan)':
    '예의, 상호 존중, 깨끗한 신뢰가 사랑의 중심축이어서 한 번 신뢰를 깨뜨리는 언행은 관계 전체의 평가를 영구적으로 바꾸어 놓습니다.',
  'Esoteric Intuition Pillar (Pyeon-In)':
    '상대가 말로 꺼내기 전의 미묘한 기류 변화를 육감처럼 먼저 읽어내므로, 솔직하고 투명한 감정 공유가 장기 관계의 필수 전제입니다.',
  'Sanctuary Grace Pillar (Jeong-In)':
    '주변 사람의 긴장을 풀어주는 깊은 포용력을 지녔으나, 당신의 다정함을 당연하게 소비하기만 하는 사람을 초기에 걸러내는 기준이 반드시 필요합니다.',
};

const DOHWASAL_TYPE_KO = {
  'Subtle Slow-Burn Gravity': '은은하게 스며들어 빠져나올 수 없는 만유인력형 도화',
  'Inner Palace Velvet Magnetism (Il-ju Dohwa)': '배우자궁에 직접 각인된 고밀도 일주 진도화',
  'First-Sight Spotlight Aura (Jin-Dohwa)': '첫 대면에서 시선을 단숨에 장악하는 스포트라이트 년살 도화',
  'Radiant Expressive Spark': '공간의 온도를 단숨에 끌어올리는 발산형 화기 도화',
  'Untouchable Cool-Luxury Pull': '쉽게 다가갈 수 없어 더 정복하고 싶게 만드는 냉미형 도화',
};

const BOND_LABEL_KO = {
  'Complementary Growth Mirrors': '서로의 결핍 오행을 채워주는 상호 성장형 거울 궁합',
  'Heaven-and-Earth Twin Pillar Lock (Cheon-Ji Hap)': '천간과 지지가 동시에 맞물리는 희귀 천지합(天地合) 홍연',
  'Instant Mind-to-Mind Soul Lock': '첫 대화부터 정신적 주파수가 직결되는 천간합 인연',
  'Deep Physical & Emotional Gravity': '배우자궁끼리 자연스럽게 끌어당기는 지지 육합·삼합 결속',
  'High-Voltage Magnetic Opposites': '강렬한 끌림과 스파크가 교차하는 고전압 충(沖) 자석 궁합',
};

const PEAK_WINDOW_KO = {
  'May 2027 (Snake Month)': '2027년 5월 (입하 · 사화 절기)',
  'June 2027 (Horse Month)': '2027년 6월 (망종 · 오화 절기)',
  'September 2027 (Rooster Month)': '2027년 9월 (백로 · 유금 절기)',
};

const ANIMAL_KO = {
  Rat: '자(쥐)', Ox: '축(소)', Tiger: '인(호랑이)', Rabbit: '묘(토끼)',
  Dragon: '진(용)', Snake: '사(뱀)', Horse: '오(말)', Goat: '미(양)',
  Monkey: '신(원숭이)', Rooster: '유(닭)', Dog: '술(개)', Pig: '해(돼지)',
};

const CALENDAR_2027_WINDOWS = [
  { month: 'February 2027 (Ipchun / Lunar New Year Shift)', focus: 'First impression spike: social invitations and unexpected DMs carry unusually high conversion into real dates.' },
  { month: 'May 2027 (Ipha / Early Summer Fire)', focus: 'High-chemistry collision window: strong physical attraction, ideal for decisive confession or relationship reset.' },
  { month: 'August 2027 (Ipchu / Metal Clarity)', focus: 'Boundary audit month: unspoken resentments surface so weak situationships clear out to make room for serious commitment.' },
  { month: 'November 2027 (Ipdong / Deep Water)', focus: 'Long-term lock-in phase: highest probability window of the year for exclusivity, cohabitation talks, or reunion.' },
];

const CALENDAR_2027_WINDOWS_KO = [
  { month: '2027년 2월 (입춘 · 설날 세운 전환기)', focus: '첫인상 도화 급등 구간: 모임 초대와 예상치 못한 연락이 실제 깊은 만남으로 이어질 확률이 연중 가장 빠르게 치솟습니다.' },
  { month: '2027년 5월 (입하 · 초여름 화기 상승기)', focus: '고밀도 스파크 구간: 감각적 끌림이 강하게 충돌하는 시기로, 애매한 썸의 확정이나 관계 재정립에 최적의 타이밍입니다.' },
  { month: '2027년 8월 (입추 · 금기 경계선 정비기)', focus: '관계 옥석 가리기 구간: 묵혀둔 불균형이 수면 위로 드러나 소모적인 인연이 정리되고 진짜 인연의 자리가 열립니다.' },
  { month: '2027년 11월 (입동 · 심층 수기 결속기)', focus: '장기 확약 구간: 연중 깊은 신뢰 확정, 미래 약속, 혹은 의미 있는 재회 논의가 가장 단단하게 성사되는 시기입니다.' },
];

function build2027TransitKo(chart) {
  const stem = chart.pillars.day.stem;
  const branch = chart.pillars.day.branch;
  const isStemHarmony = stem.idx === 8;
  const isBranchHarmony = branch.idx === 6 || branch.idx === 11 || branch.idx === 3;
  const isBranchClash = branch.idx === 1;

  if (isStemHarmony && isBranchHarmony) {
    return `2027 정미년 희귀 천지합 구간: 본인의 일간(${stem.hanja})과 배우자궁(${branch.hanja})이 모두 2027 정미년 세운과 직접 합을 이루어 향후 10년 중 가장 강력한 인연 결속운이 들어옵니다.`;
  }
  if (isStemHarmony) {
    return `2027 정미년 천간합 구간: 본인의 ${stem.hanja} 일간이 세운 정화(丁火)와 직접 맞물려 주목도가 급상승하고 빠르게 호감이 진전되는 만남이 열립니다.`;
  }
  if (isBranchHarmony) {
    return `2027 정미년 배우자궁 합(合) 구간: 일지 ${branch.hanja} 궁이 세운 미토(未土)와 조화를 이루어 정서적 안정감과 현실적인 관계 진전이 동시에 따라옵니다.`;
  }
  if (isBranchClash) {
    return `2027 정미년 배우자궁 개방 충(沖) 구간: 정체되어 있던 애매한 관계가 단번에 정리되는 동시에 이동·환경 변화를 계기로 전혀 새로운 결의 강렬한 인연이 유입됩니다.`;
  }
  return `2027 정미년 세운 전환기 동안 본인의 ${chart.pillars.day.hanja} 일주는 타협 없는 연애 기준을 세울수록 더 수준 높은 상대를 끌어당기는 정밀 재조정 구간에 진입합니다.`;
}

export function buildSoloReport(chart, lang = 'en') {
  const el = chart.archetype.dayMasterElement;
  const spouseAnimal = chart.pillars.day.branch.animal;
  const gapja60 = getGapjaProfile(chart.pillars.day.gapjaIdx);

  if (lang === 'ko') {
    const psychKo = ELEMENT_ROMANCE_PSYCHOLOGY_KO[el];
    const spouseKo = BRANCH_PALACE_DYNAMICS_KO[spouseAnimal];
    const relKo = TEN_GOD_RELATION_KO[gapja60.relation] || gapja60.relation;
    const nuanceKo = TEN_GOD_NUANCE_KO[gapja60.relation] || '';
    const dohwaKo = DOHWASAL_TYPE_KO[chart.dohwasal.type] || chart.dohwasal.type;
    const peachAnimalKo = ANIMAL_KO[chart.dohwasal.personalPeachBranch] || chart.dohwasal.personalPeachBranch;
    const peakKo = PEAK_WINDOW_KO[chart.dohwasal.peak2027Window] || chart.dohwasal.peak2027Window;

    return {
      mode: 'solo',
      lang: 'ko',
      headline: `${chart.pillars.day.hanja}(${chart.pillars.day.ko || chart.pillars.day.en}) 일주: 도화살 인력 지수 ${chart.dohwasal.score}/100`,
      subheadline: `${dohwaKo} · ${relKo} (태양 황경 ${chart.meta.solarLongitude}도 정밀 보정)`,
      freeInsight: {
        label: '무료 공개 진단 01: 첫인상과 본심 사이의 역설',
        body: `${psychKo.unconsciousHook} ${nuanceKo}`,
      },
      lockedSections: [
        {
          id: 'sec-02',
          label: '정밀 진단 02: 당신의 숨겨진 도화살 발동 스위치',
          title: '왜 어떤 사람은 당신에게 속수무책으로 빠지고 어떤 사람은 침묵을 오해할까',
          body: `${psychKo.magneticTrigger} ${spouseKo} 특히 당신의 고유 도화 방위는 ${peachAnimalKo} 기운과 맞물려 있어, 본인의 의도를 구구절절 설명하지 않을 때 오히려 상대의 호기심이 가장 날카롭게 증폭됩니다.`,
        },
        {
          id: 'sec-03',
          label: '정밀 진단 03: 반복되는 애착 사각지대',
          title: '만남 3주 차에서 3개월 사이에 관계 주도권을 갉아먹는 무의식 패턴',
          body: psychKo.blindSpot,
        },
        {
          id: 'sec-04',
          label: '정밀 진단 04: 신경계가 가장 편안히 맞물리는 파트너 원국',
          title: '당신의 매력을 무디게 만들지 않으면서 정서적 안정감을 주는 사람',
          body: `${psychKo.idealCounterpart} 특히 ${peachAnimalKo} 월·일주이거나 당신의 부족 오행을 자연스럽게 보완하는 상대를 만나면 첫 대화부터 꾸며낼 필요 없는 묘한 해방감을 느끼게 됩니다.`,
        },
        {
          id: 'sec-05',
          label: '정밀 진단 05: 2027 정미년 도화살 최고조 골든타임',
          title: `핵심 전환 시기: ${peakKo}`,
          body: `${build2027TransitKo(chart)} 수동적으로 기다리기보다 ${peakKo} 시작 2주 전부터 중요한 만남이나 대화의 물꼬를 먼저 여는 것이 가장 유리합니다.`,
        },
      ],
      calendarAddon: CALENDAR_2027_WINDOWS_KO,
    };
  }

  const psych = ELEMENT_ROMANCE_PSYCHOLOGY[el];
  const spouseNote = BRANCH_PALACE_DYNAMICS[spouseAnimal];

  return {
    mode: 'solo',
    lang: 'en',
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

export function buildCoupleReport(chartA, chartB, comp, nameA = 'Person A', nameB = 'Person B', lang = 'en') {
  if (lang === 'ko') {
    const psychAKo = ELEMENT_ROMANCE_PSYCHOLOGY_KO[chartA.archetype.dayMasterElement];
    const psychBKo = ELEMENT_ROMANCE_PSYCHOLOGY_KO[chartB.archetype.dayMasterElement];
    const bondKo = BOND_LABEL_KO[comp.bondLabel] || comp.bondLabel;
    const peakKo = PEAK_WINDOW_KO[chartA.dohwasal.peak2027Window] || chartA.dohwasal.peak2027Window;
    const teaserKo = comp.signals.magneticClashTension
      ? '처음 마주친 순간부터 강한 스파크가 튀는 인력 구조이나, 피로가 쌓인 날 반복되기 쉬운 감정 소통 사각지대 한 곳이 뚜렷하게 포착됩니다.'
      : '한 사람이 깊게 고민하는 지점을 다른 한 사람이 자연스럽게 안정시켜 주는 리듬 합이 돋보이는 궁합입니다.';

    return {
      mode: 'couple',
      lang: 'ko',
      headline: `${nameA} & ${nameB}: 홍연 결속 지수 ${comp.score}/100`,
      subheadline: `${chartA.pillars.day.hanja} 일주와 ${chartB.pillars.day.hanja} 일주 사이의 ${bondKo}`,
      freeInsight: {
        label: '무료 공개 진단 01: 두 사람의 핵심 케미스트리 엔진',
        body: `${teaserKo} ${nameA}님은 ${chartA.pillars.day.hanja} 고유의 기질로 움직이고, ${nameB}님은 ${chartB.pillars.day.hanja} 고유의 리듬으로 반응합니다.`,
      },
      lockedSections: [
        {
          id: 'sec-02',
          label: '정밀 진단 02: 무의식적 관계 주도권 밸런스',
          title: '갈등이 올라올 때 실제로 감정 핸들을 쥐고 있는 사람은 누구인가',
          body: `${nameA}님의 무의식 방어기제: ${psychAKo.blindSpot} 반면 ${nameB}님의 무의식 방어기제: ${psychBKo.blindSpot} 두 반응 모두 애정이 식어서가 아니라 각자의 일주 방어 방식임을 이해하는 순간 불필요한 냉전의 80퍼센트가 사라집니다.`,
        },
        {
          id: 'sec-03',
          label: '정밀 진단 03: 배우자궁 공명과 마찰 스위치',
          title: comp.signals.magneticClashTension
            ? '고전압 자석 충(沖) 케미: 신뢰를 태우지 않고 열정을 유지하는 법'
            : '안정적 배우자궁 공명: 익숙함에 무뎌지지 않고 친밀감을 깊게 만드는 법',
          body: comp.signals.magneticClashTension
            ? '두 사람의 일지(배우자궁)가 정면으로 부딪히며 강한 자기장을 만듭니다. 끌림은 즉각적이지만 밤늦게 피곤한 상태에서의 말다툼은 급격히 과열되기 쉬우므로, 서운함이 올라올 때 딱 20분만 숨을 고른 뒤 대화하면 갈등이 오히려 깊은 애착으로 전환됩니다.'
            : '두 사람의 일주가 서로를 구조적으로 지탱하는 형태입니다. 의견 차이가 생겨도 몇 시간씩 무거운 감정 소모를 하기보다, 짧은 산책이나 공간 전환만으로도 관계 온도가 빠르게 회복됩니다.',
        },
        {
          id: 'sec-04',
          label: '정밀 진단 04: 10초 만에 방어벽을 낮추는 대화 번역 프로토콜',
          title: '서로의 신경계가 거절감 없이 즉시 수용하는 화법 공식',
          body: `${nameA}님에게는 감정 설명보다 핵심 의도를 먼저 명확히 전달할 때 안심하고, ${nameB}님에게는 자율성을 먼저 존중해 준 뒤 부탁을 건넬 때 통제가 아닌 신뢰로 받아들입니다. ${psychAKo.magneticTrigger}`,
        },
        {
          id: 'sec-05',
          label: '정밀 진단 05: 2027 설날·밸런타인 및 하반기 관계 전망',
          title: `결정적 합(合) 타이밍: ${peakKo}`,
          body: `2027년 설날(2월 7일)과 밸런타인 시즌을 기점으로 두 사람의 합산 세운은 모호한 관계 정의보다 구체적인 공동 계획을 세울 때 강하게 결속됩니다. ${peakKo} 이전에 서로의 기대치를 투명하게 맞추어 두면 향후 18개월의 관계 축이 단단히 고정됩니다.`,
        },
      ],
      calendarAddon: CALENDAR_2027_WINDOWS_KO,
    };
  }

  const psychA = ELEMENT_ROMANCE_PSYCHOLOGY[chartA.archetype.dayMasterElement];
  const psychB = ELEMENT_ROMANCE_PSYCHOLOGY[chartB.archetype.dayMasterElement];

  return {
    mode: 'couple',
    lang: 'en',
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
