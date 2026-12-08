// SEOUL PILLARS: Bilingual (EN / KO) High-Conversion Saju Love & Red-Thread Report Engine
// Designed for visceral midnight emotional resonance: 3 generous free cold-read chapters + 4 half-open cliffhanger chapters.
// Strict compliance: zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

import { getGapjaProfile } from './gapja-60-catalog.mjs';

const ELEMENT_ROMANCE_EN = {
  Wood: {
    outerVsInner:
      'People think you are independent, upbeat, and impossible to rattle. What almost nobody sees is how quickly your heart goes all-in once someone feels like home, and how fast an invisible shutter drops the second you feel cornered, guilted, or taken for granted.',
    charmWeapon:
      'You are most magnetic when you are not trying to be. The moment you get absorbed in your own work, laugh without filtering yourself, or walk away from half-hearted effort, admirers suddenly feel an urgent pull to win your attention back.',
    repeatingTrap:
      'You confuse "helping someone through their mess" with deep fate. You pour energy into potential, carry the emotional momentum for the first few weeks, and then hit a sudden wall of exhaustion right around Week 3 to Month 3 when they fail to match your pace.',
    toxicWarning:
      'Beware the chronic hot-and-cold charmer who leans heavily on your warmth during their hard weeks, then acts suffocated the moment you ask for basic consistency.',
    realMatch:
      'You thrive with grounded Earth steadiness or crisp Metal clarity: someone who keeps their word without drama, respects your personal space, and initiates real plans instead of endless texting.',
    flipSwitch:
      'Stop rescuing quiet stretches in the conversation. When someone pulls back twenty percent, resist the urge to fill the gap with extra warmth; step back into your own schedule for seventy-two hours and let them feel the absence of your momentum.',
  },
  Fire: {
    outerVsInner:
      'You can walk into any room, read the mood in three seconds, and make someone feel like the most interesting person alive. Yet behind that warm, effortless spark, you quietly wonder if anyone will stay just as devoted on the nights your battery hits zero.',
    charmWeapon:
      'Your contrast is lethal. Because your eyes, reactions, and laughter feel so vivid when you are interested, holding back just twenty percent of your attention creates an immediate vacuum that makes the other person obsess over what you are thinking.',
    repeatingTrap:
      'Because you look bright and resilient, partners lazily assume you never hurt. You brush off small disappointments with a smile until one random night the accumulated loneliness snaps, and your heart goes ice-cold all at once.',
    toxicWarning:
      'Avoid the passive admirer who drinks up your brightness like free sunlight yet shuts down or changes the subject the first time you share an honest worry.',
    realMatch:
      'Your nervous system finally relaxes around deep Water composure or steady Earth reliability: someone calm enough to hold your highest highs without flinching and perceptive enough to check on you before you even ask.',
    flipSwitch:
      'Never over-explain why something bothered you twice. State how you feel in one calm sentence, drop the playful cushion, and watch whether they step toward you with action rather than pretty apologies.',
  },
  Earth: {
    outerVsInner:
      'People confess secrets to you on the second date because being near you feels safe and unshakeable. What they completely miss is that while you smile and listen calmly, you are quietly keeping a mental ledger for months before letting anyone truly inside.',
    charmWeapon:
      'In a dating world full of anxious game-playing, your calm self-respect feels rare and expensive. When you state a preference plainly without apologizing, high-value partners immediately recognize you as someone they cannot afford to lose.',
    repeatingTrap:
      'You forgive small broken promises and uneven effort far too many times without saying a word. By the time the other person realizes something is wrong, you have already finished grieving the relationship in silence and walked out for good.',
    toxicWarning:
      'Watch out for fast-talking romantics who flood you with big future promises in week two while leaving you to handle ninety percent of the actual effort and emotional patience.',
    realMatch:
      'You pair best with expressive Fire warmth or decisive Metal follow-through: someone who plans dates proactively, speaks plainly instead of making you guess, and treats small promises as sacred.',
    flipSwitch:
      'Drop the habit of saying "it is fine" when plans shift last minute. Naming one small boundary early filters out time-wasters in days instead of months and makes serious contenders respect you ten times more.',
  },
  Metal: {
    outerVsInner:
      'On the surface you look composed, selective, and completely fine on your own. Underneath that clean armor, once you actually let someone past your guard, your loyalty runs deeper and softer than almost anyone around you realizes.',
    charmWeapon:
      'Attention from you feels earned, never handed out for free. Because you never flatter people just to fill silence, one sincere, specific compliment from you replays in someone head for weeks.',
    repeatingTrap:
      'The deeper you fall for someone, the faster your brain starts scanning for reasons it might fail later. Out of fear of looking foolish, you sometimes act cooler than you actually feel, accidentally convincing the person you want that you are uninterested.',
    toxicWarning:
      'Steer clear of ego-driven testers who try to provoke jealousy or play late-reply games to crack your composure; disrespect kills your attraction permanently.',
    realMatch:
      'You unlock completely around warm Fire honesty or emotionally fluent Water tenderness: someone who melts stiff formality without crossing your boundaries and never forces you to play guessing games.',
    flipSwitch:
      'When someone genuinely moves you, let one unguarded sentence show within twenty-four hours instead of waiting for the perfect moment. A flash of real softness behind your high standards is unforgettable.',
  },
  Water: {
    outerVsInner:
      'You read unspoken shifts in tone, text timing, and eye contact better than anyone, making people feel deeply understood within minutes. Yet you keep your own deepest room locked tight, afraid that showing how much you care will hand over all your power.',
    charmWeapon:
      'People get hooked on the combination of your soft, intuitive warmth and the sudden realization that they still cannot fully read you. You linger in people minds long after the night ends.',
    repeatingTrap:
      'You absorb the other person moods like a sponge. Instead of asking directly why their energy shifted today, you retreat into midnight overthinking, write three scenarios in your head, and pull back before they even know what happened.',
    toxicWarning:
      'Avoid vague, non-committal drifters who love late-night emotional intimacy with you at midnight yet turn blurry whenever real-world commitment comes up.',
    realMatch:
      'You need structured Earth grounding or decisive Wood vitality: a partner whose actions match their words every single week so your mind never has to spiral over mixed signals.',
    flipSwitch:
      'Stop matching vague energy with polite adaptability. Express a clear preference on small things first, and pause late-night emotional availability for anyone who has not earned daytime consistency.',
  },
};

const ELEMENT_ROMANCE_KO = {
  Wood: {
    outerVsInner:
      '주변에서는 당신을 자기 삶 잘 챙기고 털털하며 멘탈이 강한 사람으로 봅니다. 하지만 진짜 속마음은 정반대입니다. 내 사람이다 싶으면 계산 없이 진심을 다 퍼주면서도, 상대가 내 자유를 구속하거나 당연하게 여기는 기색이 보이면 하루아침에 마음의 문을 닫아버리는 단호함이 숨어 있습니다.',
    charmWeapon:
      '당신이 가장 치명적으로 보일 때는 잘 보이려고 애쓸 때가 아닙니다. 내 일과 취향에 푹 빠져서 눈이 반짝일 때, 그리고 미지근한 태도 앞에서 미련 없이 돌아설 때 상대방은 갑자기 조급해지며 당신에게 매달리기 시작합니다.',
    repeatingTrap:
      '상대의 아픔이나 부족함을 내가 채워주고 구원해 주는 감정을 운명적인 사랑으로 착각하기 쉽습니다. 초반에는 내가 더 에너지를 쏟으며 관계를 끌고 가다가, 썸 3주 차나 연애 3개월 즈음 상대가 내 진심의 속도를 못 따라오면 혼자 급격히 지쳐버리는 패턴이 반복됩니다.',
    toxicWarning:
      '본인이 힘들 때만 당신의 다정함에 기대어 위로를 다 뽑아먹고, 정작 당신이 확신이나 일관성을 요구하면 부담스럽다며 발을 빼는 회피형 상대를 가장 조심해야 합니다.',
    realMatch:
      '말만 앞세우지 않고 약속한 시간과 행동을 묵직하게 지키는 단단한 토(土) 기운, 혹은 밀당 없이 선이 깔끔한 금(金) 기운의 사람을 만날 때 비로소 불안 없이 오래 사랑받습니다.',
    flipSwitch:
      '연락 템포가 미묘하게 느려졌을 때 먼저 분위기를 띄우려 애쓰는 습관만 딱 멈추세요. 내가 먼저 메우던 20퍼센트의 여백을 거두고 3일만 내 일상에 몰입하면, 상대 쪽에서 먼저 공백을 견디지 못하고 다가옵니다.',
  },
  Fire: {
    outerVsInner:
      '처음 만난 자리에서도 3초 만에 분위기를 읽고 상대를 세상의 주인공처럼 만들어 주는 특별한 온기가 있습니다. 하지만 그렇게 밝고 다정하게 웃은 뒤 집에 돌아와 혼자 남으면, 아무도 내 지친 민낯까지 끝까지 감당해 주지는 못할 거라 생각하며 남몰래 외로움을 삼킵니다.',
    charmWeapon:
      '당신의 진짜 무기는 온도 차입니다. 평소 눈빛과 리액션이 워낙 생생하고 따뜻하다 보니, 호감 표현을 딱 20퍼센트만 아끼고 여백을 두면 상대는 밤새 당신의 속마음을 궁금해하며 머릿속에서 당신을 지우지 못합니다.',
    repeatingTrap:
      '당신이 늘 밝고 에너지가 넘쳐 보이다 보니, 상대방이 당신을 상처받지 않는 강한 사람으로 착각하고 무심해집니다. 작은 서운함을 웃으며 넘기다가 어느 날 임계점을 넘는 순간 마음이 한순간에 차갑게 식어버려 상대방을 당황하게 만듭니다.',
    toxicWarning:
      '당신이 주는 밝은 에너지와 애정 표현은 당연하게 받아먹으면서, 정작 당신이 힘든 이야기를 꺼내면 대화를 피하거나 가볍게 넘기는 이기적인 사람에게 마음을 주면 크게 소모됩니다.',
    realMatch:
      '당신의 감정이 뜨거워질 때도 당황하지 않고 차분하게 안아주는 깊은 수(水) 기운, 혹은 말하지 않아도 컨디션부터 먼저 챙겨주는 듬직한 토(土) 기운의 상대를 만날 때 비로소 을이 되지 않는 연애를 합니다.',
    flipSwitch:
      '서운한 점을 웃음이나 장난으로 포장해 두 번 세 번 돌려서 말하지 마세요. 차분한 한 문장으로 내 기분을 정확히 말한 뒤 침묵을 지키면, 진짜 인연은 변명 대신 행동으로 바로 태도를 바꿉니다.',
  },
  Earth: {
    outerVsInner:
      '차분하고 흔들림 없는 분위기 덕분에 상대방이 만난 지 두 번 만에 자기 속얘기를 다 털어놓습니다. 하지만 사람들은 모릅니다. 당신이 다정하게 웃으며 들어주는 그 순간에도, 속으로는 이 사람이 진짜 믿을 만한 사람인지 몇 달째 조용히 점수를 매기며 시험하고 있다는 사실을 말입니다.',
    charmWeapon:
      '가볍게 찔러보고 재는 사람이 넘치는 요즘 연애판에서, 당신 특유의 차분한 여유와 흔들리지 않는 자기 기준은 그 자체로 귀하고 고급스러운 매력으로 읽힙니다. 조급해하지 않는 태도 하나만으로 수준 높은 상대의 승부욕을 자극합니다.',
    repeatingTrap:
      '사소한 약속 변경이나 연락 불균형을 겉으로 티 내지 않고 너무 오래 참아줍니다. 상대는 아무 문제 없는 줄 알고 방심하지만, 당신은 마음속 감점표가 다 차는 날 미련 한 톨 없이 단칼에 관계를 끝내버려 늘 혼자 참고 혼자 정리하는 연애를 하기 쉽습니다.',
    toxicWarning:
      '만난 지 이주일도 안 돼서 달콤한 미래 약속과 말만 화려하게 쏟아내고, 정작 현실의 배려와 일정 조율은 전부 당신에게 떠넘기는 말만 앞서는 유형을 가장 경계해야 합니다.',
    realMatch:
      '당신이 혼자 참고 맞추지 않도록 먼저 데이트와 대화를 시원하게 리드하는 따뜻한 화(火) 기운, 혹은 사소한 약속 하나도 칼같이 지키는 깔끔한 금(金) 기운의 사람과 만날 때 가장 깊은 안정감을 느낍니다.',
    flipSwitch:
      '상대가 약속이나 연락을 흐트러뜨렸을 때 괜찮다며 넘어가는 습관을 버리세요. 초반에 차분한 목소리로 내가 중요하게 여기는 기준 딱 한 가지만 분명히 그어두면, 가벼운 사람은 알아서 걸러지고 진심인 사람은 당신을 함부로 대하지 못합니다.',
  },
  Metal: {
    outerVsInner:
      '겉으로 보기엔 혼자서도 너무 잘 지내고, 기준이 뚜렷하며, 쉽게 빈틈을 안 줄 것 같은 단정한 인상을 줍니다. 하지만 일단 내 사람이라고 인정해 마음의 경계를 허물면, 그 누구보다 깊고 순수하게 한 사람만 바라보는 의외의 순정이 숨어 있습니다.',
    charmWeapon:
      '아무에게나 호감을 흘리지 않는 선별적인 눈빛이 최고의 도화살입니다. 빈말이나 아부를 절대 안 할 것 같은 당신이 툭 건네는 진심 어린 칭찬 한마디는 상대방의 심장에 박혀 몇 주 동안 계속 떠오르게 만듭니다.',
    repeatingTrap:
      '진짜 좋아하는 사람이 생길수록 오히려 상처받기 싫은 방어 본능이 먼저 켜집니다. 나중에 실망할 포인트를 미리 찾으려 하거나 괜히 더 아무렇지 않은 척 쿨하게 굴다가, 정작 잡고 싶었던 상대에게 나한테 관심 없나 보다라는 오해를 사서 타이밍을 놓치곤 합니다.',
    toxicWarning:
      '당신의 자존심을 건드려 질투를 유발하려 하거나 일부러 답장을 늦게 하며 떠보는 유치한 밀당형 상대와는 절대 맞지 않습니다. 존중이 깨지는 순간 당신의 애정은 복구되지 않습니다.',
    realMatch:
      '당신의 선을 무례하게 넘지 않으면서도 특유의 긴장감을 다정하게 녹여주는 솔직한 화(火) 기운, 혹은 말하지 않은 미묘한 감정까지 섬세하게 알아채 주는 유연한 수(水) 기운의 사람을 만날 때 마음이 완전히 놓입니다.',
    flipSwitch:
      '마음이 움직였을 때 완벽한 타이밍을 재느라 표현을 미루지 마세요. 단정한 태도 사이로 솔직한 호감 한 문장을 24시간 안에 살짝 내비치는 반전 하나가 상대를 단숨에 당신 쪽으로 끌어당깁니다.',
  },
  Water: {
    outerVsInner:
      '상대의 말투, 답장 간격, 스치는 표정 변화까지 귀신같이 읽어내서 누구와 대화해도 금방 깊은 공감대를 만듭니다. 그런데 정작 당신의 가장 깊은 본심은 끝까지 잠가둡니다. 내가 얼마나 좋아하는지 들키는 순간 관계의 약자가 될까 봐 두렵기 때문입니다.',
    charmWeapon:
      '다정하게 다 맞춰주는 것 같다가도 속을 다 알 수 없는 묘한 신비감이 사람을 미치게 만듭니다. 함께 있을 때는 한없이 편안한데 돌아서면 자꾸 생각이 나서 밤늦게 연락하고 싶게 만드는 전형적인 잔상형 도화살입니다.',
    repeatingTrap:
      '상대의 사소한 기분 변화를 스펀지처럼 다 흡수해 버립니다. 오늘 왜 말투가 평소와 다른지 바로 물어보는 대신 밤새 혼자 최악의 시나리오를 세 편씩 쓰며 속을 태우다가, 상대는 영문도 모른 채 거리가 벌어지는 일이 잦습니다.',
    toxicWarning:
      '새벽 감성 대화나 스킨십 텐션만 깊게 즐기면서, 정작 낮의 일상과 관계 정의는 흐릿하게 뭉개는 애매한 썸 중독형 상대를 만나면 누구보다 길고 고통스럽게 에너지를 빼앗깁니다.',
    realMatch:
      '말과 행동이 매주 한결같아서 당신이 밤마다 혼자 소설을 쓸 필요가 없게 만들어 주는 묵직한 토(土) 기운, 혹은 생각을 바로 실행으로 옮겨 확신을 주는 추진력 있는 목(木) 기운의 상대가 최고의 짝입니다.',
    flipSwitch:
      '상대의 애매한 태도에 부드럽게 맞춰주지 마세요. 사소한 메뉴나 일정부터 내 취향을 또렷하게 말하고, 낮의 성실함으로 증명되지 않은 상대에게 밤늦은 감정 상담 창구를 내어주는 일만 멈춰도 연애의 급이 달라집니다.',
  },
};

const BRANCH_LOVE_STYLE_EN = {
  Rat: 'Late-night 1-on-1 conversations and sharp humor open your heart ten times faster than flashy public gestures.',
  Ox: 'Quiet loyalty, physical comfort, and keeping small daily promises matter infinitely more to you than dramatic speeches.',
  Tiger: 'You cannot stay attracted to someone you do not respect; the day admiration fades, romance disappears with it.',
  Rabbit: 'Voice tone, small manners, and aesthetic taste decide attraction for you within the first five minutes.',
  Dragon: 'You get bored by ordinary routines and come alive with someone who matches your ambition and individuality.',
  Snake: 'Unspoken eye contact, sensory chemistry, and private depth carry far more weight than surface small talk.',
  Horse: 'Freedom, lively momentum, and zero nagging keep your affection burning long after the honeymoon phase.',
  Goat: 'Behind your gentle manners sits a fierce standard for emotional devotion and thoughtful detail.',
  Monkey: 'Quick wit, playful banter, and agile problem-solving are non-negotiable for keeping your interest.',
  Rooster: 'Clean self-care, punctuality, and precise follow-through instantly separate real contenders from noise.',
  Dog: 'Zero tolerance for fake behavior: once someone earns your trust, your loyalty is fiercely protective.',
  Pig: 'Warm physical affection paired with 100 percent emotional honesty creates a bond you never forget.',
};

const BRANCH_LOVE_STYLE_KO = {
  Rat: '화려한 이벤트 열 번보다 밤늦게 단둘이 나누는 깊은 대화와 통하는 유머 코드에 마음이 훨씬 빨리 열립니다.',
  Ox: '번지르르한 말보다 매일 변함없는 연락 템포와 함께 있을 때 몸과 마음이 편안한 온기가 결국 끝까지 갈 사람을 가릅니다.',
  Tiger: '내가 인간적으로 멋있다고 느끼고 존경할 수 있어야 사랑이 유지되며, 실망해서 존경심이 식는 순간 설렘도 같이 끝납니다.',
  Rabbit: '만난 지 5분 안에 상대의 목소리 톤, 사소한 말버릇, 깔끔한 센스에서 이미 속으로 호감과 비호감 판정이 끝납니다.',
  Dragon: '누구나 하는 뻔한 연애보다 서로의 세계와 성장을 자극해 주는 특별한 파트너십에서 가장 뜨겁게 몰입합니다.',
  Snake: '가벼운 수다 백 마디보다 단둘만 아는 눈빛, 묘한 긴장감, 깊은 속내를 나눌 때 걷잡을 수 없이 빠져듭니다.',
  Horse: '구속하거나 시시콜콜 간섭하지 않고 함께 기분 좋은 활력을 나눌 수 있는 사람 곁에서 애정이 가장 오래 갑니다.',
  Goat: '겉으로는 부드럽게 맞춰주지만 속으로는 섬세한 다정함과 정서적 헌신에 대한 기준이 누구보다 확고합니다.',
  Monkey: '대화가 막힘없이 통하는 센스, 재치 있는 티키타카, 답답하지 않은 일 처리가 연애의 필수 조건입니다.',
  Rooster: '자기관리, 약속 시간, 사소한 말을 기억해 챙기는 디테일에서 진짜 내 사람과 스쳐 갈 사람을 단번에 구분합니다.',
  Dog: '가식이나 거짓말을 가장 싫어하며, 한 번 내 편이라고 확신한 사람에게는 끝까지 흔들리지 않는 의리와 사랑을 줍니다.',
  Pig: '숨김없이 투명한 마음 표현과 따뜻한 스킨십이 맞물릴 때 다른 누구로도 대체되지 않는 깊은 애착이 만들어집니다.',
};

const TEN_GOD_NUANCE_KO = {
  'Peer Twin Pillar (Bi-Gyeon)':
    '특히 내 일주 안에 주체성이 단단하게 자리 잡고 있어, 누가 나를 휘두르려 하면 바로 반감이 생기고 친구처럼 대등하게 존중해 주는 사람에게만 본심을 엽니다.',
  'Rival Edge Pillar (Geop-Jae)':
    '미지근하거나 너무 쉽게 다가오는 사람에게는 금방 흥미를 잃고, 자기 세계가 확실해 은근한 긴장감을 주는 사람에게 강하게 승부욕이 발동합니다.',
  'Sensory Craft Pillar (Sik-Sin)':
    '함께 맛있는 것을 먹고 기분 좋게 웃는 일상의 다정함이 사랑의 연료이며, 감정 표현에 인색하거나 예민하게 날을 세우는 사람 곁에서는 마음이 빠르게 말라버립니다.',
  'Rebel Spark Pillar (Sang-Gwan)':
    '상대의 뻔한 계산이나 가벼운 작업 멘트를 몇 초 만에 꿰뚫어 보며, 꾸밈없이 솔직하고 뇌가 섹시한 사람에게만 마음이 움직입니다.',
  'Dynamic Conquest Pillar (Pyeon-Jae)':
    '한 번 마음이 열리면 아낌없이 챙기고 표현하는 시원한 사랑법을 가졌으며, 지지부진하게 재는 관계보다 함께 설레는 경험을 넓혀가는 연애에서 빛이 납니다.',
  'Devoted Stewardship Pillar (Jeong-Jae)':
    '입으로만 하는 사랑 고백보다 실제로 약속을 지키는 성실함을 가장 높게 보며, 확신이 서면 흔들림 없이 관계를 지키는 진국 같은 매력이 있습니다.',
  'High-Stakes Authority Pillar (Pyeon-Gwan)':
    '쉽게 범접하기 어려운 세련된 아우라 덕분에 이성들의 호기심을 강하게 자극하며, 단둘이 있을 때만 무장을 해제할 수 있는 안전한 내 편을 간절히 원합니다.',
  'Honor Covenant Pillar (Jeong-Gwan)':
    '예의와 신뢰가 사랑의 절대 기준이어서, 아무리 끌려도 거짓말이나 무례함으로 한 번 신뢰가 깨지면 뒤도 돌아보지 않고 마음을 접습니다.',
  'Esoteric Intuition Pillar (Pyeon-In)':
    '상대가 말로 꺼내기도 전의 미묘한 공기 변화를 직감으로 먼저 알아채기 때문에, 숨기는 것 없이 속내를 투명하게 보여주는 사람을 만나야 마음이 편해집니다.',
  'Sanctuary Grace Pillar (Jeong-In)':
    '주변 사람을 편안하게 무장해제시키는 따뜻한 포용력이 있지만, 내 다정함을 당연한 권리처럼 소비하는 나쁜 인연을 초기에 쳐내는 것이 평생의 핵심 과제입니다.',
};

const DOHWASAL_TYPE_KO = {
  'Subtle Slow-Burn Gravity': '처음엔 편안한데 갈수록 머릿속에서 안 지워지는 스며듦형 도화살',
  'Inner Palace Velvet Magnetism (Il-ju Dohwa)': '단둘이 마주 앉는 순간 상대를 무장해제시키는 타고난 일주 진도화',
  'First-Sight Spotlight Aura (Jin-Dohwa)': '가만히 있어도 시선과 연락이 먼저 꼬이는 첫인상 스포트라이트 도화살',
  'Radiant Expressive Spark': '웃음과 눈빛 하나로 분위기를 단숨에 휘어잡는 불꽃형 도화살',
  'Untouchable Cool-Luxury Pull': '쉽게 안 넘어올 것 같아서 더 정복하고 싶게 만드는 냉미남·냉미녀형 도화살',
};

const BOND_LABEL_KO = {
  'Complementary Growth Mirrors': '서로 없는 매력을 채워주며 갈수록 깊어지는 보완형 인연',
  'Heaven-and-Earth Twin Pillar Lock (Cheon-Ji Hap)': '겉과 속이 동시에 강하게 끌어당기는 상위 3퍼센트 천지합(天地合) 홍연',
  'Instant Mind-to-Mind Soul Lock': '처음 대화한 날부터 이상하게 오래 알고 지낸 듯 통하는 정신적 짝꿍',
  'Deep Physical & Emotional Gravity': '옆에 있으면 긴장이 풀리고 자꾸 스킨십과 일상이 당기는 밀착형 궁합',
  'High-Voltage Magnetic Opposites': '미치게 끌리다가도 한 번씩 강하게 부딪히는 자석 같은 애증 스파크 궁합',
};

const PEAK_WINDOW_KO = {
  'May 2027 (Snake Month)': '2027년 5월 초여름 전환기',
  'June 2027 (Horse Month)': '2027년 6월 한여름 정점기',
  'September 2027 (Rooster Month)': '2027년 9월 초가을 확정기',
};

const ANIMAL_KO = {
  Rat: '쥐띠·12월생(자수)', Ox: '소띠·1월생(축토)', Tiger: '호랑이띠·2월생(인목)', Rabbit: '토끼띠·3월생(묘목)',
  Dragon: '용띠·4월생(진토)', Snake: '뱀띠·5월생(사화)', Horse: '말띠·6월생(오화)', Goat: '양띠·7월생(미토)',
  Monkey: '원숭이띠·8월생(신금)', Rooster: '닭띠·9월생(유금)', Dog: '개띠·10월생(술토)', Pig: '돼지띠·11월생(해수)',
};

const CALENDAR_2027_WINDOWS = [
  { month: 'February 2027 (Lunar New Year & Valentine Turn)', focus: 'Sudden spotlight month: unexpected messages, reunions, and introductions turn romantic much faster than usual.' },
  { month: 'May 2027 (Early Summer Spark)', focus: 'Peak chemistry window: intense mutual pull and clear momentum to turn an ambiguous situationship into a real commitment.' },
  { month: 'August 2027 (Late Summer Truth Check)', focus: 'Clean-up month: draining half-efforts naturally expose themselves so space opens for someone genuinely serious about you.' },
  { month: 'November 2027 (Late Autumn Lock-In)', focus: 'Deepest commitment window of the year for exclusivity, future plans, or sealing a lasting relationship.' },
];

const CALENDAR_2027_WINDOWS_KO = [
  { month: '2027년 2월 (설날 · 밸런타인 인연 급상승기)', focus: '뜻밖의 연락과 소개, 우연한 마주침이 실제 설레는 만남으로 가장 빠르게 이어지는 첫 번째 골든타임입니다.' },
  { month: '2027년 5월 (초여름 스파크 폭발기)', focus: '이성적 매력이 최고조로 올라와 애매하던 썸의 결론이 나거나 강하게 끌리는 새 인연이 들어오는 시기입니다.' },
  { month: '2027년 8월 (소모적인 인연 정리기)', focus: '나만 애쓰던 불공평한 관계의 민낯이 드러나며, 감정 낭비를 끊어낸 자리에 진짜 내 사람이 들어올 공간이 열립니다.' },
  { month: '2027년 11월 (깊은 확약 · 정착기)', focus: '연중 가장 단단한 신뢰와 진지한 미래 약속, 혹은 흔들림 없는 재회와 정착이 성사되는 결정적 달입니다.' },
];

function build2027TransitKo(chart) {
  const stem = chart.pillars.day.stem;
  const branch = chart.pillars.day.branch;
  const isStemHarmony = stem.idx === 8;
  const isBranchHarmony = branch.idx === 6 || branch.idx === 11 || branch.idx === 3;
  const isBranchClash = branch.idx === 1;

  if (isStemHarmony && isBranchHarmony) {
    return `특히 2027년은 당신의 타고난 기질(${stem.hanja})과 연애·배우자 자리(${branch.hanja})가 동시에 해의 기운과 맞물리는 10년에 한 번 올까 말까 한 강한 인연 확정운입니다.`;
  }
  if (isStemHarmony) {
    return `2027년에는 당신을 주목하는 시선이 부쩍 늘어나며, 오래 재지 않고도 첫 만남부터 급격히 가까워지는 강한 스파크가 들어옵니다.`;
  }
  if (isBranchHarmony) {
    return `2027년에는 당신의 배우자 자리(${branch.hanja})에 안정적인 합이 들어와, 불안한 밀당 대신 마음을 편안하게 정착시킬 현실적인 인연운이 크게 열립니다.`;
  }
  if (isBranchClash) {
    return `2027년에는 당신의 연애 자리(${branch.hanja})가 크게 요동치며 오래 끌던 애매한 관계가 단번에 정리되고, 평소 내 바운더리 밖에서 전혀 새로운 인연이 훅 들어옵니다.`;
  }
  return `2027년에는 외로움 때문에 기준을 낮추지만 않으면 오히려 이전보다 훨씬 결이 잘 맞고 수준 높은 상대를 골라 만날 수 있는 판갈이 운이 들어옵니다.`;
}

export function buildSoloReport(chart, lang = 'en') {
  const el = chart.archetype.dayMasterElement;
  const spouseAnimal = chart.pillars.day.branch.animal;
  const gapja60 = getGapjaProfile(chart.pillars.day.gapjaIdx);

  if (lang === 'ko') {
    const psychKo = ELEMENT_ROMANCE_KO[el];
    const spouseKo = BRANCH_LOVE_STYLE_KO[spouseAnimal];
    const nuanceKo = TEN_GOD_NUANCE_KO[gapja60.relation] || '';
    const dohwaKo = DOHWASAL_TYPE_KO[chart.dohwasal.type] || chart.dohwasal.type;
    const peachAnimalKo = ANIMAL_KO[chart.dohwasal.personalPeachBranch] || chart.dohwasal.personalPeachBranch;
    const peakKo = PEAK_WINDOW_KO[chart.dohwasal.peak2027Window] || chart.dohwasal.peak2027Window;
    const dayName = `${chart.pillars.day.hanja}(${chart.pillars.day.ko || chart.pillars.day.en})`;

    const freeSections = [
      {
        id: 'free-01',
        label: '무료 해독 01 · 남들이 보는 나 vs 사랑 앞의 진짜 나',
        body: `${psychKo.outerVsInner} ${nuanceKo}`,
      },
      {
        id: 'free-02',
        label: '무료 해독 02 · 나도 모르게 이성을 끌어당기는 도화살 무기',
        body: `당신은 "${dohwaKo}"(도화 매력 지수 ${chart.dohwasal.score}점)를 타고났습니다. ${psychKo.charmWeapon}`,
      },
      {
        id: 'free-03',
        label: '무료 해독 03 · 연애할 때마다 똑같이 발목 잡히는 결정적 패턴',
        body: `${psychKo.repeatingTrap} ${spouseKo}`,
      },
    ];

    return {
      mode: 'solo',
      lang: 'ko',
      headline: `${dayName} 일주 · 도화살 매력 지수 ${chart.dohwasal.score}/100`,
      subheadline: dohwaKo,
      freeInsight: freeSections[0],
      freeSections,
      lockedSections: [
        {
          id: 'sec-02',
          label: '잠긴 핵심 해답 01 · 독이 되는 상대 vs 진짜 내 사람',
          title: '나를 늘 불안한 을로 만드는 사람과, 내 마음을 가장 편하게 해줄 진짜 인연 구별법',
          teaser: `${dayName} 일주인 당신이 첫눈에 강하게 끌리지만 결국 감정만 다 빨리고 상처받기 쉬운 최악의 유형에는 뚜렷한 초반 특징이 있습니다.`,
          body: `${psychKo.toxicWarning} 반대로 당신이 애쓰지 않아도 자연스럽게 아낌받는 진짜 인연은 다음과 같습니다. ${psychKo.realMatch} 특히 ${peachAnimalKo} 기운을 가졌거나 초반부터 말과 행동의 속도가 일치하는 사람을 만나면 첫 세 번의 만남 안에 이상할 만큼 마음이 놓이는 경험을 하게 됩니다.`,
        },
        {
          id: 'sec-03',
          label: '잠긴 핵심 해답 02 · 좋아하는 사람이 먼저 매달리게 만드는 스위치',
          title: '내가 조급해하지 않아도 그 사람이 밤마다 내 생각을 하게 만드는 단 하나의 태도 변화',
          teaser: `마음이 커질수록 당신이 무심코 하게 되는 이 행동 하나만 멈춰도, 연락을 기다리던 입장에서 연락을 받는 입장으로 흐름이 뒤집힙니다.`,
          body: `${psychKo.flipSwitch} 당신의 사주는 내가 먼저 정답을 다 보여줄 때보다 80퍼센트의 호감 뒤에 20퍼센트의 자기 세계를 남겨둘 때 상대의 추격 본능을 가장 강하게 건드립니다. 불안할 때 확인하려 들지 않고 내 리듬을 지키는 순간 상대의 태도가 가장 먼저 달라집니다.`,
        },
        {
          id: 'sec-04',
          label: '잠긴 핵심 해답 03 · 지금 머릿속에 있는 그 사람과의 현실 판정',
          title: '애매한 거리감과 연락 템포, 조금 더 기다려볼 인연인지 지금 접어야 할 인연인지 가르는 기준',
          teaser: `지금 당신이 신경 쓰고 있는 그 사람이 단순한 타이밍 문제로 느린 것인지, 아니면 어장 속에서 간을 보고 있는 것인지는 딱 2주 안에 판별됩니다.`,
          body: `상대의 말이나 밤늦은 감성 연락이 아니라 "낮 시간의 구체적인 약속 제안" 하나만 보세요. ${dayName} 일주는 상대의 사정을 너무 깊이 이해해 주다가 타이밍을 놓치기 쉽습니다. 먼저 가볍게 여지를 한 번 연 뒤에도 향후 14일 안에 상대가 구체적인 날짜와 시간을 가져오지 않는다면, 그 자리는 비워야 2027년 진짜 인연이 막히지 않고 들어옵니다.`,
        },
        {
          id: 'sec-05',
          label: '잠긴 핵심 해답 04 · 2027년 내 진짜 인연이 들어오는 정확한 달과 장소',
          title: `2027년 연애운이 가장 강하게 터지는 골든타임: ${peakKo}`,
          teaser: `2027년 중 당신의 연애 판도가 가장 극적으로 바뀌는 시기는 ${peakKo} 전후이며, 억지 소개팅보다 특정 경로에서 인연이 시작될 확률이 높습니다.`,
          body: `${build2027TransitKo(chart)} 특히 ${peakKo} 시작 2주 전부터는 일과 취미, 새로운 배움이나 지인 모임처럼 당신이 본인의 매력을 자연스럽게 드러내는 자리에서 들어오는 연락과 초대를 절대 거절하지 마세요. 스치듯 시작된 대화가 2027년 하반기 가장 깊은 관계로 이어질 핵심 열쇠입니다.`,
        },
      ],
      calendarAddon: CALENDAR_2027_WINDOWS_KO,
    };
  }

  const psych = ELEMENT_ROMANCE_EN[el];
  const spouseNote = BRANCH_LOVE_STYLE_EN[spouseAnimal];

  const freeSections = [
    {
      id: 'free-01',
      label: 'FREE READING 01 · WHO PEOPLE SEE VS. HOW YOU ACTUALLY LOVE',
      body: `${psych.outerVsInner} ${gapja60.palaceNuance}`,
    },
    {
      id: 'free-02',
      label: 'FREE READING 02 · YOUR UNSPOKEN PEACH-BLOSSOM MAGNETISM',
      body: `Your chart carries "${chart.dohwasal.type}" (${chart.dohwasal.score}/100 Dohwasal pull). ${psych.charmWeapon}`,
    },
    {
      id: 'free-03',
      label: 'FREE READING 03 · THE REPEATING TRAP IN YOUR LOVE LIFE',
      body: `${psych.repeatingTrap} ${spouseNote}`,
    },
  ];

  return {
    mode: 'solo',
    lang: 'en',
    headline: `${chart.archetype.title} · Dohwasal Magnetism ${chart.dohwasal.score}/100`,
    subheadline: chart.dohwasal.type,
    freeInsight: freeSections[0],
    freeSections,
    lockedSections: [
      {
        id: 'sec-02',
        label: 'LOCKED ANSWER 01 · WHO DRAINS YOU VS. YOUR REAL MATCH',
        title: 'How to spot the exact type that leaves you anxious versus the partner built to last with you',
        teaser: `For a ${chart.archetype.title} chart, the person who sparks instant butterflies yet drains you dry always shows one unmistakable early tell.`,
        body: `${psych.toxicWarning} By contrast, here is who actually makes love feel easy for you: ${psych.realMatch} Pay special attention to people born around ${chart.dohwasal.personalPeachBranch} energy or complementary elements, where conversation feels effortless rather than like an audition.`,
      },
      {
        id: 'sec-03',
        label: 'LOCKED ANSWER 02 · HOW TO FLIP THE CHASE NATURALLY',
        title: 'The single shift that makes the person you want lean in without playing childish games',
        teaser: `Stopping one instinctive habit you fall into whenever you really like someone immediately reverses who chases whom.`,
        body: `${psych.flipSwitch} Your chart creates the strongest romantic gravity when eighty percent warmth is paired with twenty percent untouchable personal momentum. The moment you stop cushioning silence for them, their curiosity locks back onto you.`,
      },
      {
        id: 'sec-04',
        label: 'LOCKED ANSWER 03 · THE PERSON ON YOUR MIND RIGHT NOW',
        title: 'How to tell within 14 days whether their distance is temporary stress or a dead end',
        teaser: `If someone is giving you mixed signals right now, your chart says do not listen to their midnight texts; look at one daytime test instead.`,
        body: `Because a ${chart.archetype.title} heart tends to over-empathize with someone excuses, measure one thing only over the next fourteen days: concrete calendar initiative. Leave the door slightly open once with zero pressure; if they do not step through with a real plan in two weeks, clearing that space is what unlocks your actual 2027 match.`,
      },
      {
        id: 'sec-05',
        label: 'LOCKED ANSWER 04 · YOUR EXACT 2027 PEAK LOVE MONTHS',
        title: `Highest-Probability Romantic Turning Window: ${chart.dohwasal.peak2027Window}`,
        teaser: `Your love life shifts sharpest around ${chart.dohwasal.peak2027Window}, and your strongest encounter enters through a specific real-world setting rather than random swiping.`,
        body: `${gapja60.transit2027Note} Starting two weeks before ${chart.dohwasal.peak2027Window}, say yes to invitations tied to your craft, travel, or close-friend circles. What begins as an unforced conversation in that window carries the strongest long-term lock-in energy of your 2027 chart.`,
      },
    ],
    calendarAddon: CALENDAR_2027_WINDOWS,
  };
}

export function buildCoupleReport(chartA, chartB, comp, nameA = 'Person A', nameB = 'Person B', lang = 'en') {
  if (lang === 'ko') {
    const psychAKo = ELEMENT_ROMANCE_KO[chartA.archetype.dayMasterElement];
    const psychBKo = ELEMENT_ROMANCE_KO[chartB.archetype.dayMasterElement];
    const bondKo = BOND_LABEL_KO[comp.bondLabel] || comp.bondLabel;
    const peakKo = PEAK_WINDOW_KO[chartA.dohwasal.peak2027Window] || chartA.dohwasal.peak2027Window;
    const sparkIntro = comp.signals.magneticClashTension
      ? `두 사람은 처음 눈이 마주치거나 대화가 시작된 순간부터 서로를 쉽게 무시할 수 없는 강한 자석 같은 끌림을 가지고 있습니다.`
      : `두 사람은 억지로 꾸미지 않아도 서로의 빈자리를 묘하게 채워주며, 알면 알수록 스며드는 깊은 인연의 결을 가지고 있습니다.`;

    const freeSections = [
      {
        id: 'free-01',
        label: '무료 궁합 해독 01 · 두 사람이 서로에게 유독 신경 쓰이고 끌린 진짜 이유',
        body: `${sparkIntro} ${nameA}님(${chartA.pillars.day.hanja} 일주)에게 없는 결을 ${nameB}님(${chartB.pillars.day.hanja} 일주)이 가지고 있어, 머리로는 그만 신경 쓰자고 해도 시선과 마음이 자꾸 향하게 되는 구조입니다.`,
      },
      {
        id: 'free-02',
        label: '무료 궁합 해독 02 · 겉으로 보이는 표현과 실제 속마음의 온도 차',
        body: `${nameA}님은 마음이 깊어질수록 확신과 선명한 태도를 원하지만, ${nameB}님은 감정이 커질수록 오히려 자기 페이스를 지키며 신중해지거나 속내를 한 박자 늦게 꺼내는 경향이 맞물려 있습니다.`,
      },
      {
        id: 'free-03',
        label: '무료 궁합 해독 03 · 두 사람 사이가 서먹해질 때 반드시 터지는 경고 신호',
        body: comp.signals.magneticClashTension
          ? '끌림이 강한 만큼 사소한 말투나 답장 타이밍 하나에 자존심 싸움이 붙기 쉽습니다. 서로 좋아하는 마음이 식어서가 아니라 상처받기 싫은 방어벽이 동시에 올라오는 것이 가장 큰 함정입니다.'
          : '큰 싸움 없이 괜찮아 보이다가도 한쪽이 서운함을 말하지 않고 혼자 삼키면서 서서히 마음의 거리가 벌어지는 조용한 냉각기를 가장 주의해야 합니다.',
      },
    ];

    return {
      mode: 'couple',
      lang: 'ko',
      headline: `${nameA} & ${nameB} · 홍연(붉은 실) 궁합 지수 ${comp.score}/100`,
      subheadline: bondKo,
      freeInsight: freeSections[0],
      freeSections,
      lockedSections: [
        {
          id: 'sec-02',
          label: '잠긴 궁합 해답 01 · 스쳐 갈 인연일까, 끝까지 함께 갈 진짜 홍연일까',
          title: '잠깐 불타고 끝날 스파크인지, 시간을 넘겨 결국 서로에게 정착할 인연인지에 대한 최종 판정',
          teaser: `${chartA.pillars.day.hanja} 일주와 ${chartB.pillars.day.hanja} 일주가 만났을 때 이 관계가 짧은 인연으로 끝나는가 오래 이어지는가를 가르는 결정적 열쇠가 하나 있습니다.`,
          body: comp.signals.magneticClashTension
            ? `두 사람의 배우자 자리는 강한 자석처럼 정면으로 끌어당기는 구조입니다. 가볍게 스쳐 지나가기엔 서로에게 남기는 잔상이 너무 강하지만, 초반 기싸움만 넘기면 누구보다 단단한 내 편이 됩니다. 밤늦게 피곤한 상태에서의 감정 추궁만 피하고 낮 시간의 만남 위주로 신뢰를 쌓으면 오래 갈 홍연으로 단단히 묶입니다.`
            : `두 사람의 일주는 서로의 불안을 잠재워 주는 안정적인 결속 구조를 이루고 있습니다. 자극적인 밀당보다 함께 시간을 보낼수록 대체 불가능한 편안함이 깊어지는 진국 궁합이므로, 조급하게 결론을 재촉하기보다 일상의 리듬을 자주 공유할수록 쉽게 끊어지지 않는 장기 인연으로 이어집니다.`,
        },
        {
          id: 'sec-03',
          label: '잠긴 궁합 해답 02 · 연락이 뜸하거나 다툴 때 그 사람이 속으로 진짜 하는 생각',
          title: `${nameB}님이 입을 다물거나 한 걸음 물러설 때 절대 오해하면 안 되는 진짜 속마음`,
          teaser: `${nameB}님이 갑자기 조용해지거나 표현이 줄어들 때, ${nameA}님이 흔히 생각하는 이유와 실제 ${nameB}님의 머릿속은 완전히 다릅니다.`,
          body: `${nameB}님의 타고난 연애 방어기제는 다음과 같습니다. ${psychBKo.repeatingTrap} 반면 ${nameA}님은 ${psychAKo.repeatingTrap} 즉 상대의 침묵을 "나에 대한 마음이 식었구나"로 단정 짓고 추궁하거나 똑같이 차갑게 닫아버리는 순간만 막아도 두 사람 사이의 억울한 오해 80퍼센트가 즉시 사라집니다.`,
        },
        {
          id: 'sec-04',
          label: '잠긴 궁합 해답 03 · 이 관계에서 상대가 먼저 다정하게 다가오게 만드는 한 수',
          title: `${nameA}님이 매달리지 않고도 ${nameB}님의 마음을 다시 움직이게 만드는 실전 대화·행동 법칙`,
          teaser: `${nameB}님의 사주 기질상 백 마디 감정 호소보다 단번에 방어벽을 무너뜨리고 먼저 연락하게 만드는 정확한 접근법이 따로 있습니다.`,
          body: `${nameB}님에게는 왜 서운한지 길게 설명하기보다, 선택권을 존중해 주는 짧은 한마디 뒤에 기분 좋은 여백을 남기는 것이 열 배 더 강력하게 먹힙니다. ${psychAKo.flipSwitch} 상대가 스스로 다가올 공간을 열어줄 때 ${nameB}님의 숨은 애정과 책임감이 가장 빠르게 살아납니다.`,
        },
        {
          id: 'sec-05',
          label: '잠긴 궁합 해답 04 · 2027년 두 사람에게 찾아올 결정적 고비의 달과 확정의 달',
          title: `2027년 관계의 결론이 나는 핵심 타이밍: ${peakKo}`,
          teaser: `2027년 설날과 밸런타인을 지나 ${peakKo}로 넘어가는 구간에 두 사람의 관계가 한 단계 깊어지거나 완전히 재정립되는 분기점이 찾아옵니다.`,
          body: `2027년 상반기에는 애매한 말보다 둘만의 구체적인 약속이나 짧은 여행, 현실적인 계획을 함께 세울 때 결속력이 급격히 올라갑니다. 특히 ${peakKo} 전후 3주 동안은 자존심을 세우기보다 솔직한 바람을 담백하게 공유하세요. 이 시기의 합의가 향후 2년간 두 사람의 관계를 흔들림 없이 붙잡아 주는 닻이 됩니다.`,
        },
      ],
      calendarAddon: CALENDAR_2027_WINDOWS_KO,
    };
  }

  const psychA = ELEMENT_ROMANCE_EN[chartA.archetype.dayMasterElement];
  const psychB = ELEMENT_ROMANCE_EN[chartB.archetype.dayMasterElement];

  const freeSections = [
    {
      id: 'free-01',
      label: 'FREE SYNASTRY 01 · WHY YOU TWO COULD NOT IGNORE EACH OTHER',
      body: `${comp.freeTeaser} ${nameA} (${chartA.archetype.title}) carries the exact emotional frequency that wakes up ${nameB} (${chartB.archetype.title}), making this bond unusually hard to shake off.`,
    },
    {
      id: 'free-02',
      label: 'FREE SYNASTRY 02 · THE HIDDEN TEMPERATURE GAP BETWEEN YOU',
      body: `When feelings deepen, ${nameA} looks for unmistakable clarity and presence, whereas ${nameB} instinctively slows down to protect emotional footing before opening all the way.`,
    },
    {
      id: 'free-03',
      label: 'FREE SYNASTRY 03 · THE EXACT FRICTION LOOP THAT CREATES DISTANCE',
      body: comp.signals.magneticClashTension
        ? 'Strong chemistry comes with sharp pride. Small shifts in reply speed or tone quickly trigger mutual self-protection, making both of you act cooler than you actually feel.'
        : 'Things look smooth on the surface until unspoken small disappointments pile up quietly on one side, creating sudden distance out of nowhere.',
    },
  ];

  return {
    mode: 'couple',
    lang: 'en',
    headline: `${nameA} & ${nameB} · Red-Thread Compatibility ${comp.score}/100`,
    subheadline: comp.bondLabel,
    freeInsight: freeSections[0],
    freeSections,
    lockedSections: [
      {
        id: 'sec-02',
        label: 'LOCKED SYNASTRY 01 · PASSING SPARK OR REAL RED-THREAD BOND?',
        title: 'Whether your charts point to a short-lived rush or a bond that actually goes the distance',
        teaser: `When ${chartA.pillars.day.en} and ${chartB.pillars.day.en} cross paths, one specific dynamic decides whether this burns out fast or locks in for years.`,
        body: comp.signals.magneticClashTension
          ? 'Your Day Pillars sit in high-voltage magnetic polarity. You leave far too strong an imprint on each other for a casual fling, and once you stop fighting late-night pride battles and anchor trust in daytime plans, this turns into an unbreakable ride-or-die alliance.'
          : 'Your Day Pillars naturally quiet each other nervous systems. Rather than dramatic highs and crashes, attraction deepens the more real life you share, making this one of the strongest long-term Red-Thread structures when neither side rushes labels prematurely.',
      },
      {
        id: 'sec-03',
        label: 'LOCKED SYNASTRY 02 · WHAT THEY ARE ACTUALLY THINKING WHEN THEY GO QUIET',
        title: `What silence or emotional pullback really means inside ${nameB} chart`,
        teaser: `When ${nameB} suddenly gets quiet or hard to read, what ${nameA} assumes is happening is almost the opposite of what is inside ${nameB} head.`,
        body: `Here is ${nameB} core defense pattern: ${psychB.repeatingTrap} Meanwhile, ${nameA} tends toward this: ${psychA.repeatingTrap} Realizing that quiet moments come from self-protection rather than lost attraction eliminates eighty percent of avoidable cold wars overnight.`,
      },
      {
        id: 'sec-04',
        label: 'LOCKED SYNASTRY 03 · HOW TO MAKE THEM LEAN IN FIRST',
        title: `The exact move that lowers ${nameB} guard without chasing or begging`,
        teaser: `Long emotional paragraphs trigger ${nameB} defenses, whereas one calm shift immediately pulls their focus back toward you.`,
        body: `Acknowledge ${nameB} space first in one warm, unhurried line, then step back into your own rhythm. ${psychA.flipSwitch} Giving them room to miss your presence wakes up their natural initiative ten times faster than asking "where do we stand?" at midnight.`,
      },
      {
        id: 'sec-05',
        label: 'LOCKED SYNASTRY 04 · YOUR 2027 MAKE-OR-BREAK MONTHS TOGETHER',
        title: `Decisive Relationship Window: ${chartA.dohwasal.peak2027Window}`,
        teaser: `Between 2027 Valentine season and ${chartA.dohwasal.peak2027Window}, your combined chart hits the turning point that defines the next two years.`,
        body: `In early 2027, shared real-world plans bond you far faster than heavy status talks. During the three weeks leading into ${chartA.dohwasal.peak2027Window}, drop defensiveness and state what you genuinely want together; clear alignment in that window locks in the next eighteen to twenty-four months.`,
      },
    ],
    calendarAddon: CALENDAR_2027_WINDOWS,
  };
}
