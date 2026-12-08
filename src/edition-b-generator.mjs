// SEOUL PILLARS Edition B: Korean #1 High-Conversion Paid Love-Saju Funnel Structure Adapted for US Buyers (#190)
// Features: 4 Situation Tracks (Reunion / Situationship / Solo / Couple), Real 5-Element % Bars & Missing-Element Diagnosis,
// 4 Love Trait Gauges, 3 Gut-Punch Tags, 4 Full Free Chapters (01-04), and 12 Server-Redacted Cliffhanger Chapters (05-16).
// Strict compliance: zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

const ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

const ELEMENT_LABEL_KO = {
  Wood: '목(나무 · 직진과 성장)',
  Fire: '화(불꽃 · 열정과 표현)',
  Earth: '토(대지 · 신뢰와 인내)',
  Metal: '금(보석 · 기준과 결단)',
  Water: '수(깊은 물 · 직관과 여운)',
};

const ELEMENT_LABEL_EN = {
  Wood: 'Wood (Drive & Autonomy)',
  Fire: 'Fire (Spark & Presence)',
  Earth: 'Earth (Loyalty & Grounding)',
  Metal: 'Metal (Standards & Precision)',
  Water: 'Water (Depth & Intuition)',
};

const MISSING_CRAVING_EN = {
  Wood: 'Because Wood is lowest in your chart, you secretly crave someone decisive who brings fresh momentum and pulls you out of overthinking.',
  Fire: 'Because Fire runs quiet in your chart, you fall fast for warm, expressive people whose laughter and eye contact light up a room.',
  Earth: 'Because Earth is scarce in your chart, your heart aches for unshakeable consistency: someone whose actions stay steady even on hard weeks.',
  Metal: 'Because Metal is underrepresented in your chart, you are magnetized by people with clean boundaries, sharp taste, and unmistakable self-respect.',
  Water: 'Because Water runs low in your chart, you are drawn almost helplessly to deep, intuitive listeners who read your mood without needing ten explanations.',
};

const MISSING_CRAVING_KO = {
  Wood: '내 사주에 가장 부족한 목(나무) 기운을 채우려다 보니, 망설임 없이 나를 이끌어 주고 생동감을 불어넣는 직진형 상대에게 유독 약해집니다.',
  Fire: '내 원국에서 화(불꽃) 기운이 목마르다 보니, 다정한 눈웃음과 솔직한 애정 표현으로 내 마음을 단숨에 데워주는 사람에게 속수무책으로 끌립니다.',
  Earth: '내 사주에 토(대지) 기운이 부족하다 보니, 말과 행동이 한결같고 어떤 순간에도 내 편에서 흔들리지 않는 묵직한 안정감을 가진 사람을 갈구합니다.',
  Metal: '내 원국에 금(보석) 기운이 약하다 보니, 아무에게나 흔들리지 않는 깔끔한 자기 기준과 단정한 매력을 가진 사람에게 강한 정복욕을 느낍니다.',
  Water: '내 사주에 수(깊은 물) 기운이 부족하다 보니, 내가 길게 말하지 않아도 눈빛만으로 내 지친 속내를 알아채 주는 깊은 공감형 상대에게 빠져듭니다.',
};

const EXCESS_TRAIT_EN = {
  Wood: 'Strong Wood energy makes you fiercely independent on the surface, yet prone to carrying the whole relationship on your shoulders early on.',
  Fire: 'High Fire energy gives you unforgettable charisma, yet makes sudden silence or lukewarm replies feel ten times louder than they really are.',
  Earth: 'Abundant Earth energy makes you the safe harbor everyone leans on, while tempting you to swallow disappointments silently for months.',
  Metal: 'Concentrated Metal energy gives you rare loyalty and high standards, yet triggers self-protective coolness right when you care most.',
  Water: 'Deep Water energy grants you near-psychic emotional radar, yet pulls you into 2 a.m. mental scenarios whenever someone tone shifts.',
};

const EXCESS_TRAIT_KO = {
  Wood: '타고난 목(나무) 기운이 강해 초반에 내가 먼저 마음을 쏟고 리드하다가, 상대가 내 속도를 못 따라오면 혼자 급격히 지쳐버리기 쉽습니다.',
  Fire: '화(불꽃) 기운이 선명해 누구보다 뜨거운 매력을 흘리지만, 상대의 답장 온도나 미묘한 침묵 하나에도 마음이 크게 출렁이는 예민함이 함께 있습니다.',
  Earth: '토(대지) 기운이 두터워 상대의 단점까지 묵묵히 받아주지만, 서운함을 말하지 않고 속으로만 점수를 깎다가 어느 날 단칼에 끝내버리곤 합니다.',
  Metal: '금(보석) 기운이 또렷해 한 번 내 사람에게는 깊은 의리를 지키지만, 상처받기 싫은 자존심 때문에 좋아할수록 오히려 더 차갑게 구는 반전이 있습니다.',
  Water: '수(깊은 물) 기운이 깊어 상대의 속내를 귀신같이 읽으면서도, 정작 내 약점은 들키기 싫어 밤마다 혼자 수십 가지 시나리오를 쓰며 속을 태웁니다.',
};

const SITUATION_META_EN = {
  reunion: {
    badge: 'NO-CONTACT & EX REUNION DOSSIER',
    snapTitle: 'Chapter 04 · Why This Breakup Still Feels Unfinished',
    snapBody: (dayEn, el) =>
      `A ${dayEn} heart rarely lingers over someone who meant nothing. What keeps pulling your mind back is the gap between how strongly the chemistry started and how abruptly communication shut down once ${el}-element pride and unspoken hurt collided. This bond is sitting in a classic compressed pause rather than simple indifference.`,
  },
  situationship: {
    badge: 'SITUATIONSHIP & MIXED-SIGNALS DOSSIER',
    snapTitle: 'Chapter 04 · Why They Act Warm In Person Yet Pull Back Over Text',
    snapBody: (dayEn, el) =>
      `Right now your ${dayEn} chart is projecting enough warmth and emotional safety that the other person feels assured of your interest without having to lock down a label yet. Understanding how your ${el} energy unintentionally cushions their ambiguity is the exact lever that flips this dynamic.`,
  },
  solo: {
    badge: 'PEACH-BLOSSOM & NEXT LOVE TIMING DOSSIER',
    snapTitle: 'Chapter 04 · Why Past Connections Stalled Right Before Real Depth',
    snapBody: (dayEn, el) =>
      `Your ${dayEn} chart has never lacked attraction pull; the bottleneck has always been filtering out people drawn solely to your ${el} surface energy before they drain your patience. Your chart is now entering a cycle where selective standards attract a dramatically higher-caliber match.`,
  },
  couple: {
    badge: 'COUPLE SYNASTRY & LONG-TERM RED-THREAD DOSSIER',
    snapTitle: 'Chapter 04 · The Invisible Rhythm Holding You Two Together',
    snapBody: (dayEn, el) =>
      `Beneath everyday habits, your ${dayEn} Day Pillar seeks deep reassurance without losing self-respect. Whenever your ${el} energy feels unheard, minor misunderstandings sound heavier than intended, yet the underlying magnetic hook between your charts remains unusually resilient.`,
  },
};

const SITUATION_META_KO = {
  reunion: {
    badge: '이별 · 재회 가능성 및 연락 시기 집중 해독',
    snapTitle: '무료 공개 04 · 머리로는 끝났다면서 아직 이 인연이 정리되지 않는 진짜 이유',
    snapBody: (dayKo, elKo) =>
      `${dayKo} 일주인 당신은 아무에게나 미련을 남기는 사람이 아닙니다. 자꾸 그 사람이 떠오르는 이유는 초반에 서로 강하게 끌어당겼던 감정의 온도와 마지막에 자존심·방어벽 때문에 삼켜버린 말 사이의 간극이 너무 컸기 때문입니다. 단순한 끝이 아니라 서로 눈치를 보며 감정이 눌려 있는 정체 구간에 가깝습니다.`,
  },
  situationship: {
    badge: '썸 · 연락 온도차 및 그 사람의 숨은 본심 해독',
    snapTitle: '무료 공개 04 · 만나면 다정한데 돌아서면 연락이 애매해지는 결정적 이유',
    snapBody: (dayKo, elKo) =>
      `지금 ${dayKo} 일주인 당신이 보여주는 배려와 반응이 상대방에게는 "굳이 지금 조급하게 확신을 안 줘도 나를 떠나지 않겠구나"라는 안도감을 주고 있을 가능성이 큽니다. 내 ${elKo} 에너지가 무심코 만들어 준 안전지대를 살짝만 거두어도 상대의 조급함이 바로 수면 위로 올라옵니다.`,
  },
  solo: {
    badge: '솔로 · 내 도화살 매력과 2027 다가올 진짜 인연 해독',
    snapTitle: '무료 공개 04 · 그동안 사람이 없었던 게 아니라 내 마음 같지 않았던 이유',
    snapBody: (dayKo, elKo) =>
      `${dayKo} 일주는 이성을 끌어당기는 도화력이 부족한 사주가 절대 아닙니다. 다만 내 ${elKo} 기운의 겉모습만 보고 가볍게 다가온 사람에게 초반 에너지를 쓰느라 정작 나를 아껴줄 진국 인연을 만날 체력을 소진해 왔을 뿐입니다. 이제 그 흐름이 2027년을 기점으로 완전히 바뀝니다.`,
  },
  couple: {
    badge: '연애 중 · 권태기 돌파 및 결혼까지 갈 홍연 궁합 해독',
    snapTitle: '무료 공개 04 · 두 사람 사이를 보이지 않게 붙잡고 있는 진짜 인연의 끈',
    snapBody: (dayKo, elKo) =>
      `익숙함 속에서 사소한 말투로 서운해질 때가 있어도, ${dayKo} 일주인 당신이 원하는 것은 거창한 이벤트가 아니라 내 편이라는 흔들림 없는 확신입니다. 내 ${elKo} 기질이 지칠 때 보내는 무언의 신호만 서로 정확히 번역해도 불필요한 감정 소모가 절반 이하로 줄어듭니다.`,
  },
};

export function computeFiveElementDistribution(chartA) {
  const counts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const pillars = [chartA.pillars.year, chartA.pillars.month, chartA.pillars.day, chartA.pillars.hour].filter(Boolean);
  let totalWeight = 0;

  pillars.forEach((p, idx) => {
    const stemWeight = idx === 2 ? 1.5 : 1.0;
    const branchWeight = idx === 1 ? 1.5 : 1.1;
    if (p.stem?.element && counts[p.stem.element] !== undefined) {
      counts[p.stem.element] += stemWeight;
      totalWeight += stemWeight;
    }
    if (p.branch?.element && counts[p.branch.element] !== undefined) {
      counts[p.branch.element] += branchWeight;
      totalWeight += branchWeight;
    }
  });

  const bars = ELEMENTS.map((el) => ({
    key: el,
    pct: totalWeight > 0 ? Math.max(6, Math.round((counts[el] / totalWeight) * 100)) : 20,
    raw: counts[el],
  }));

  const sorted = [...bars].sort((a, b) => b.raw - a.raw);
  const dominant = sorted[0].key;
  const missing = sorted[sorted.length - 1].key;

  return { bars, dominant, missing };
}

export function buildEditionBReport({
  chartA,
  chartB = null,
  compatibility = null,
  baseReport,
  situation = 'situationship',
  nameA = 'Claire',
  nameB = 'Partner',
  lang = 'en',
}) {
  const normSit = ['reunion', 'situationship', 'solo', 'couple'].includes(situation) ? situation : 'situationship';
  const dist = computeFiveElementDistribution(chartA);
  const dayEl = chartA.archetype.dayMasterElement;
  const dohwaScore = chartA.dohwasal.score;
  const matchScore = compatibility ? compatibility.score : dohwaScore;
  const targetName = chartB && nameB ? nameB : (lang === 'ko' ? '그 사람' : 'them');

  const gauges = [
    {
      id: 'g1',
      label: lang === 'ko' ? '첫인상 도화 흡입력' : 'First-Sight Peach-Blossom Pull',
      value: Math.min(97, Math.max(64, dohwaScore + 8)),
    },
    {
      id: 'g2',
      label: lang === 'ko' ? '속마음 자존심 방어벽' : 'Inner Guard & Pride Armor',
      value: dayEl === 'Metal' || dayEl === 'Water' ? 89 : dayEl === 'Earth' ? 84 : 76,
    },
    {
      id: 'g3',
      label: lang === 'ko' ? '마음 열렸을 때 올인·퍼주기 지수' : 'All-In Devotion & Overgiving Heat',
      value: dayEl === 'Fire' || dayEl === 'Wood' ? 92 : 83,
    },
    {
      id: 'g4',
      label: lang === 'ko' ? '2027년 연애 판도 급변 지수' : '2027 Love Turning-Point Intensity',
      value: Math.min(98, Math.max(78, 74 + (chartA.pillars.day.gapjaIdx % 23))),
    },
  ];

  const elementBars = dist.bars.map((b) => ({
    key: b.key,
    label: lang === 'ko' ? ELEMENT_LABEL_KO[b.key] : ELEMENT_LABEL_EN[b.key],
    pct: b.pct,
    isDominant: b.key === dist.dominant,
    isMissing: b.key === dist.missing,
  }));

  if (lang === 'ko') {
    const sitKo = SITUATION_META_KO[normSit];
    const dayName = `${chartA.pillars.day.hanja}(${chartA.pillars.day.ko || chartA.pillars.day.en})`;
    const freeBase = baseReport.freeSections || [baseReport.freeInsight];
    const lockedBase = baseReport.lockedSections || [];

    const tags = [
      `겉은_차분한데_속은_깊은_${chartA.pillars.day.hanja}일주`,
      `도화매력_상위권_${dohwaScore}점`,
      `부족한_${dist.missing}_기운에_강하게_끌림`,
    ];

    const oneLineVerdict =
      normSit === 'reunion'
        ? `"${nameA}님은 이미 끝난 인연에 매달리는 게 아닙니다. 마지막 순간 삼켜버린 본심 때문에 두 사람 모두 아직 마침표를 못 찍은 사주입니다."`
        : normSit === 'situationship'
          ? `"${nameA}님이 조금만 덜 맞춰주고 여백을 두는 순간, 오히려 ${targetName} 쪽에서 먼저 안달 나게 되어 있는 도화 구조입니다."`
          : `"${nameA}님은 적당히 가벼운 연애를 못 하는 사주입니다. 한 번 제대로 꽂히면 깊게 가기 때문에 처음 사람 고르는 눈이 평생 연애운을 결정합니다."`;

    const freeChapters = [
      {
        num: '01',
        part: 'PART 1 · 무료 본질 해독',
        title: '남들이 보는 내 첫인상 vs 사랑에 빠진 밤의 진짜 나',
        body: freeBase[0]?.body || '',
      },
      {
        num: '02',
        part: 'PART 1 · 무료 도화살 해독',
        title: '내가 가만히 있어도 이성이 꼬이는 결정적 매력 무기',
        body: freeBase[1]?.body || '',
      },
      {
        num: '03',
        part: 'PART 1 · 무료 오행 불균형 판독',
        title: `과다한 ${ELEMENT_LABEL_KO[dist.dominant]} 기운과 부족한 ${ELEMENT_LABEL_KO[dist.missing]} 기운이 연애에 미치는 영향`,
        body: `${EXCESS_TRAIT_KO[dist.dominant]} ${MISSING_CRAVING_KO[dist.missing]}`,
      },
      {
        num: '04',
        part: 'PART 1 · 현재 상황 무료 진단',
        title: sitKo.snapTitle.replace('무료 공개 04 · ', ''),
        body: sitKo.snapBody(dayName, ELEMENT_LABEL_KO[dayEl]),
      },
    ];

    const lockedChapters = [
      {
        num: '05',
        part: 'PART 2 · 그 사람의 본심과 인연 판정',
        title: `${targetName}이(가) 나에게 말하지 않고 숨기고 있는 진짜 속마음`,
        teaser: `겉으로 보이는 연락 속도나 무덤덤한 말투 뒤에 ${targetName}이(가) 혼자 재고 있는 진짜 감정은 따로 있습니다.`,
        body: lockedBase[1]?.body || lockedBase[0]?.body || '',
      },
      {
        num: '06',
        part: 'PART 2 · 그 사람의 본심과 인연 판정',
        title: '이 인연은 잠깐 스쳐 갈 불꽃일까, 끝까지 함께 갈 진짜 홍연일까',
        teaser: `${dayName} 일주인 당신에게 이 관계가 상처로 남을지 오래 갈 내 편이 될지는 딱 한 가지 기준으로 갈립니다.`,
        body: lockedBase[0]?.body || '',
      },
      {
        num: '07',
        part: 'PART 2 · 그 사람의 본심과 인연 판정',
        title: '나를 평생 불안한 을로 만드는 나쁜 인연의 초반 경고 신호 3가지',
        teaser: `처음 2주 동안 유독 다정해 보이지만 결국 당신의 자존감을 갉아먹는 위험한 상대는 반드시 이 말버릇을 보입니다.`,
        body: `${EXCESS_TRAIT_KO[dist.dominant]} 특히 초반부터 감정 속도만 급하게 올리면서 정작 본인의 일상이나 주말 동선은 불투명하게 숨기는 상대를 만나면 당신의 순정이 일방적으로 소모됩니다. 말이 아닌 "약속 변경 시 대처 태도" 하나만 봐도 90퍼센트 걸러낼 수 있습니다.`,
      },
      {
        num: '08',
        part: 'PART 2 · 그 사람의 본심과 인연 판정',
        title: '내 신경계를 가장 편안하게 감싸줄 진짜 운명의 상대 특징과 외모·분위기 결',
        teaser: `억지로 애쓰지 않아도 나를 가장 귀하게 대접해 줄 진짜 인연은 당신의 부족한 ${ELEMENT_LABEL_KO[dist.missing]} 기운을 가진 사람입니다.`,
        body: `${MISSING_CRAVING_KO[dist.missing]} 첫 만남에서 과한 허세를 부리기보다 목소리와 태도가 단정하고, 당신이 말한 사소한 취향을 기억해 다음 만남에 반영하는 세심한 행동파 상대를 만났을 때 가장 오래 흔들림 없는 사랑을 하게 됩니다.`,
      },
      {
        num: '09',
        part: 'PART 3 · 주도권 역전과 연락·재회 골든타임',
        title: '내가 매달리지 않아도 상대가 먼저 밤마다 내 생각을 하게 만드는 반전 행동',
        teaser: `불안할 때 무심코 하던 이 행동 하나만 오늘부터 끊어도 상대방이 느끼는 당신의 존재감이 두 배로 커집니다.`,
        body: lockedBase[1]?.body || '',
      },
      {
        num: '10',
        part: 'PART 3 · 주도권 역전과 연락·재회 골든타임',
        title: '보내면 바로 읽씹·방어벽 부르는 금지 연락 vs 상대 마음을 여는 한 줄 연락법',
        teaser: `감정이 올라온 밤 11시 이후의 긴 카톡은 독이 되며, 상대의 방어벽을 단번에 낮추는 타이밍은 따로 있습니다.`,
        body: `서운함이나 관계 확인을 요구하는 장문의 메시지는 상대에게 "대답해야 할 숙제"처럼 느껴져 회피 본능을 자극합니다. 대신 평일 오후 4시에서 7시 사이, 답장 부담을 뺀 짧은 근황이나 상대가 잘 아는 주제의 가벼운 질문 한 줄로 물꼬를 튼 뒤 먼저 대화를 기분 좋게 끊어주는 것이 가장 강력한 후폭풍을 남깁니다.`,
      },
      {
        num: '11',
        part: 'PART 3 · 주도권 역전과 연락·재회 골든타임',
        title: '앞으로 14일 안에 이 사람을 계속 기다릴지 깨끗이 접을지 판별하는 실전 기준',
        teaser: `더 이상 혼자 희망 고문 당하지 않도록 딱 2주 안에 상대의 진심을 100퍼센트 확인하는 현실 리트머스 시험법입니다.`,
        body: lockedBase[2]?.body || '',
      },
      {
        num: '12',
        part: 'PART 3 · 주도권 역전과 연락·재회 골든타임',
        title: '스킨십·애정 표현·갈등 화해에서 두 사람이 절대 어기면 안 되는 불문율',
        teaser: `가까워진 뒤에 어이없이 틀어지는 커플들의 80퍼센트는 서로의 애정 확인 방식이 다르다는 걸 몰라서 깨집니다.`,
        body: `${dayName} 일주는 다툼 직후 차갑게 방치되는 시간을 가장 견디기 힘들어합니다. 당장 결론이 안 나더라도 "내가 화난 게 아니라 생각을 정리하고 오늘 안에 다시 이야기하자"라는 한마디 안전장치만 합의해 두면 어떤 갈등도 이별로 번지지 않습니다.`,
      },
      {
        num: '13',
        part: 'PART 4 · 2027년 월별 인연 D-Day 타임라인',
        title: '2027년 상반기(2월 설날·밸런타인 ~ 5월) 갑작스러운 연락운과 도화살 폭발 주간',
        teaser: `2027년 2월 입춘 절기가 바뀌자마자 당신의 대인관계와 이성운에 가장 먼저 찾아오는 눈에 띄는 변화입니다.`,
        body: `${ baseReport.calendarAddon?.[0]?.focus || '' } 이어지는 5월 초여름 구간에는 ${ baseReport.calendarAddon?.[1]?.focus || '' } 집에만 머물기보다 새로운 모임이나 초대에 얼굴을 비출수록 강한 인연이 연결됩니다.`,
      },
      {
        num: '14',
        part: 'PART 4 · 2027년 월별 인연 D-Day 타임라인',
        title: baseReport.lockedSections?.[3]?.title || '2027년 내 연애운이 가장 강하게 뒤바뀌는 최고의 달과 만남 장소',
        teaser: baseReport.lockedSections?.[3]?.teaser || '2027년 중 가장 결정적인 인연이 들어오는 시기와 구체적인 만남 경로입니다.',
        body: lockedBase[3]?.body || '',
      },
      {
        num: '15',
        part: 'PART 4 · 2027년 월별 인연 D-Day 타임라인',
        title: '2027년 하반기(8월 ~ 11월) 가장 조심해야 할 이별·감정 소모 주의 달과 확약의 달',
        teaser: `잘 가던 관계도 한 번쯤 시험대에 오르는 8월 고비와, 연중 가장 깊은 정착운이 들어오는 11월 활용법입니다.`,
        body: `8월 무렵에는 ${ baseReport.calendarAddon?.[2]?.focus || '' } 이 시기 자존심 싸움으로 홧김에 이별을 말하지 않도록 주의하세요. 이 고비를 넘기거나 가짜 인연을 정리하고 나면 11월에는 ${ baseReport.calendarAddon?.[3]?.focus || '' }`,
      },
      {
        num: '16',
        part: 'PART 4 · 2027년 월별 인연 D-Day 타임라인',
        title: '내 연애운을 즉각 끌어올리는 맞춤 개운 행동 · 피해야 할 장소 · 데이트 무드 처방',
        teaser: `오늘 당장 일상에서 바꿀 수 있는 작은 분위기 전환 하나가 당신에게 들어오는 이성의 결을 완전히 바꾸어 놓습니다.`,
        body: `부족한 ${ELEMENT_LABEL_KO[dist.missing]} 에너지를 채우기 위해 시끄럽고 어수선한 술자리보다 조명이 차분하고 대화가 또렷하게 들리는 공간에서 첫 세 번의 만남을 가지세요. 내 일정을 100퍼센트 상대에게 비워두지 않고 나만의 고정 루틴 하나를 지키는 모습이 당신의 도화 매력을 가장 비싸게 만들어 줍니다.`,
      },
    ];

    return {
      edition: 'b',
      lang: 'ko',
      situation: normSit,
      situationBadge: sitKo.badge,
      headline: `${nameA}님 · ${dayName} 일주 16장 정밀 연애 리포트`,
      score: matchScore,
      scoreLabel: compatibility ? '홍연 궁합 지수' : '도화살 매력 지수',
      oneLineVerdict,
      tags,
      elementBars,
      dominantElementLabel: ELEMENT_LABEL_KO[dist.dominant],
      missingElementLabel: ELEMENT_LABEL_KO[dist.missing],
      gauges,
      freeChapters,
      lockedChapters,
      calendarAddon: baseReport.calendarAddon || [],
    };
  }

  // US English Edition B (Primary US Market Conversion Funnel)
  const sitEn = SITUATION_META_EN[normSit];
  const freeBaseEn = baseReport.freeSections || [baseReport.freeInsight];
  const lockedBaseEn = baseReport.lockedSections || [];

  const tagsEn = [
    `${chartA.archetype.title.replace(/\s+/g, '_')}`,
    `PeachBlossom_${dohwaScore}pt_Magnetism`,
    `Craves_${dist.missing}_Grounding`,
  ];

  const oneLineVerdictEn =
    normSit === 'reunion'
      ? `"${nameA}, you are not crazy for still thinking about this. Your chart shows a bond interrupted mid-sentence by pride and self-protection rather than genuine indifference."`
      : normSit === 'situationship'
        ? `"${nameA}, the moment you pull back the 20% extra warmth you have been giving for free, ${targetName} is wired to feel the vacuum and chase."`
        : `"${nameA}, you were never built for lukewarm half-love. Once you let someone behind your wall you give deeply, which is why choosing the right chart early changes everything."`;

  const freeChaptersEn = [
    {
      num: '01',
      part: 'PART 1 · FREE CORE IDENTITY',
      title: 'Who People Meet On Date One vs. Who You Become At Midnight',
      body: freeBaseEn[0]?.body || '',
    },
    {
      num: '02',
      part: 'PART 1 · FREE PEACH-BLOSSOM CHARM',
      title: 'Your Unspoken Peach-Blossom Weapon (Why People Get Hooked On You)',
      body: freeBaseEn[1]?.body || '',
    },
    {
      num: '03',
      part: 'PART 1 · FREE FIVE-ELEMENT BALANCE',
      title: `How High ${dist.dominant} & Low ${dist.missing} Energy Shape Who You Fall For`,
      body: `${EXCESS_TRAIT_EN[dist.dominant]} ${MISSING_CRAVING_EN[dist.missing]}`,
    },
    {
      num: '04',
      part: 'PART 1 · FREE SITUATION DIAGNOSIS',
      title: sitEn.snapTitle.replace('Chapter 04 · ', ''),
      body: sitEn.snapBody(chartA.archetype.title, dayEl),
    },
  ];

  const lockedChaptersEn = [
    {
      num: '05',
      part: 'PART 2 · THEIR SECRET MIND & RED-THREAD VERDICT',
      title: `What ${targetName} Is Actually Thinking Behind Recent Silence Or Mixed Signals`,
      teaser: `Behind surface reply speed and casual tone, what is actually running through ${targetName} mind looks very different from your 2 a.m. fear.`,
      body: lockedBaseEn[1]?.body || lockedBaseEn[0]?.body || '',
    },
    {
      num: '06',
      part: 'PART 2 · THEIR SECRET MIND & RED-THREAD VERDICT',
      title: 'Passing Chemistry Lesson Or True Red-Thread Partner Built To Stay?',
      teaser: `For a ${chartA.archetype.title} chart, one specific dynamic separates a draining situationship from a bond that lasts years.`,
      body: lockedBaseEn[0]?.body || '',
    },
    {
      num: '07',
      part: 'PART 2 · THEIR SECRET MIND & RED-THREAD VERDICT',
      title: '3 Early Red Flags Of The Exact Type That Leaves You Exhausted',
      teaser: `The person who gives you the fastest butterflies in Week 1 yet drains your self-esteem by Month 3 always shows this early habit.`,
      body: `${EXCESS_TRAIT_EN[dist.dominant]} Watch closely for anyone who accelerates late-night intimacy while keeping daytime weekend plans blurry. Auditing how someone handles a small schedule change in the first three weeks saves you six months of heartbreak.`,
    },
    {
      num: '08',
      part: 'PART 2 · THEIR SECRET MIND & RED-THREAD VERDICT',
      title: `Your True Soul-Match Signature: Vibe, Personality & ${dist.missing}-Element Aura`,
      teaser: `Love stops feeling like anxious work the day you meet someone carrying the ${dist.missing} energy missing from your birth chart.`,
      body: `${MISSING_CRAVING_EN[dist.missing]} You will recognize them within three dates by an unusual physical calm: zero guessing games, remembered small details, and steady follow-through that lets your guard drop naturally.`,
    },
    {
      num: '09',
      part: 'PART 3 · FLIPPING THE CHASE & EXACT ACTION RULES',
      title: 'The Single Behavioral Shift That Makes Them Think About You Non-Stop',
      teaser: `Stopping one automatic habit you fall into whenever you start caring immediately flips who initiates contact.`,
      body: lockedBaseEn[1]?.body || '',
    },
    {
      num: '10',
      part: 'PART 3 · FLIPPING THE CHASE & EXACT ACTION RULES',
      title: 'Texts That Trigger Instant Pullback vs. The One Message Tone That Opens Their Guard',
      teaser: `Sending an emotional status-check paragraph after 11 p.m. backfires on this chart; use this specific daytime window instead.`,
      body: `Long midnight paragraphs asking for reassurance register as pressure and trigger instant avoidance. Instead, send one light, zero-pressure observation between 4 p.m. and 7 p.m. tied to an inside joke or shared interest, then end the exchange warmly first so curiosity stays on their side.`,
    },
    {
      num: '11',
      part: 'PART 3 · FLIPPING THE CHASE & EXACT ACTION RULES',
      title: 'The 14-Day Litmus Test: How To Know Whether To Stay Open Or Walk Away Clean',
      teaser: `Stop losing months to maybes: use this two-week calendar rule to force real intentions into the daylight without begging.`,
      body: lockedBaseEn[2]?.body || '',
    },
    {
      num: '12',
      part: 'PART 3 · FLIPPING THE CHASE & EXACT ACTION RULES',
      title: 'Intimacy, Conflict Repair & The Unspoken Rule That Keeps Attraction Alive',
      teaser: `Eighty percent of promising matches for your Day Pillar break over one avoidable misunderstanding during minor arguments.`,
      body: `A ${chartA.archetype.title} heart handles honest disagreement fine, yet freezes when met with cold stonewalling. Establishing one simple rule early ("tell me you need two hours to cool down rather than disappearing") protects deep trust permanently.`,
    },
    {
      num: '13',
      part: 'PART 4 · 2027 MONTH-BY-MONTH LOVE D-DAY TIMELINE',
      title: 'Early 2027 (Feb Valentine Shift To May): Unexpected Messages & Attraction Spikes',
      teaser: `Right as the Korean solar year turns in early February 2027, your social and romantic inbox hits its first major surge.`,
      body: `${baseReport.calendarAddon?.[0]?.focus || ''} Moving into May, ${baseReport.calendarAddon?.[1]?.focus || ''} Say yes to low-pressure invitations where you normally would have stayed home.`,
    },
    {
      num: '14',
      part: 'PART 4 · 2027 MONTH-BY-MONTH LOVE D-DAY TIMELINE',
      title: lockedBaseEn[3]?.title || 'Your #1 Highest-Probability Romantic Peak Month & Where You Meet',
      teaser: lockedBaseEn[3]?.teaser || 'Your sharpest 2027 romantic turning window and the real-world setting most likely to spark it.',
      body: lockedBaseEn[3]?.body || '',
    },
    {
      num: '15',
      part: 'PART 4 · 2027 MONTH-BY-MONTH LOVE D-DAY TIMELINE',
      title: 'Late 2027 (August Caution Window To November Commitment Lock-In)',
      teaser: `How to navigate the August pride-clash test so you arrive ready for November deepest commitment window.`,
      body: `Around August 2027, ${baseReport.calendarAddon?.[2]?.focus || ''} Avoid impulsive ultimatums during tired weeks. Clearing out half-hearted noise in August directly sets up November: ${baseReport.calendarAddon?.[3]?.focus || ''}`,
    },
    {
      num: '16',
      part: 'PART 4 · 2027 MONTH-BY-MONTH LOVE D-DAY TIMELINE',
      title: `Personal Luck Prescription: First-Date Settings & Habits That Replenish Your ${dist.missing} Energy`,
      teaser: `One small shift in where you meet dates and how you guard your week raises the caliber of people pursuing you.`,
      body: `To replenish your low ${dist.missing} element, skip chaotic loud bars for your first three dates in favor of quiet, warm spaces with water, art, or unhurried conversation. Keeping one non-negotiable personal evening routine every week makes your presence feel magnetic and rare.`,
    },
  ];

  return {
    edition: 'b',
    lang: 'en',
    situation: normSit,
    situationBadge: sitEn.badge,
    headline: `${nameA} · ${chartA.archetype.title} 16-Chapter Love Dossier`,
    score: matchScore,
    scoreLabel: compatibility ? 'RED-THREAD SCORE' : 'DOHWASAL PULL',
    oneLineVerdict: oneLineVerdictEn,
    tags: tagsEn,
    elementBars,
    dominantElementLabel: ELEMENT_LABEL_EN[dist.dominant],
    missingElementLabel: ELEMENT_LABEL_EN[dist.missing],
    gauges,
    freeChapters: freeChaptersEn,
    lockedChapters: lockedChaptersEn,
    calendarAddon: baseReport.calendarAddon || [],
  };
}
