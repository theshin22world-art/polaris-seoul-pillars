// SERA NOIR ENGINE: Korean Dark-Cinema 13-Chapter Love Saju, Pinpoint Blur Teaser,
// Inline Saju Concept Dictionary, and Real-Time Partner-Chart-Aware Q&A Engine.
// Powered by the 200-case KASI astronomical engine (saju-engine.mjs).
// Strictly adheres to GEMINI.md Sec 5 symbol constitution (no emojis, em-dashes, text arrows, or angle quotes).

import { STEMS, BRANCHES, gregorianToJdn, makePillar, calculateSaju, calculateCompatibility } from './saju-engine.mjs';

const ELEMENT_KO = {
  Wood: '목',
  Fire: '화',
  Earth: '토',
  Metal: '금',
  Water: '수',
};

const ELEMENT_HANJA = {
  Wood: '木',
  Fire: '火',
  Earth: '土',
  Metal: '金',
  Water: '水',
};

const ELEMENT_COLOR_CLASS = {
  Wood: 'wood',
  Fire: 'fire',
  Earth: 'earth',
  Metal: 'metal',
  Water: 'water',
};

// Hunminjeongeum Five-Element Phonetic Initials + Representative Korean Surnames & Global Initials
const ELEMENT_SURNAME_CLUES = {
  Wood: {
    initials: 'ㄱ · ㅋ',
    globalInitials: 'J · K',
    previewSingle: '김 · 강',
    examples: '김 · 강 · 고 · 권 · 구',
    phoneticRule: '훈민정음 오행음 기준 목(木) 기운에 감응하는 아음(어금닛소리) 계열 초성이다.',
  },
  Fire: {
    initials: 'ㄴ · ㄷ · ㄹ',
    globalInitials: 'D · R',
    previewSingle: '남 · 도',
    examples: '남 · 노 · 도 · 류 · 나',
    phoneticRule: '훈민정음 오행음 기준 화(火) 기운에 감응하는 설음(혓소리) 계열 초성이다.',
  },
  Earth: {
    initials: 'ㅇ · ㅎ',
    globalInitials: 'A · H',
    previewSingle: '이 · 한',
    examples: '이 · 윤 · 안 · 오 · 한 · 황',
    phoneticRule: '훈민정음 오행음 기준 토(土) 기운에 감응하는 후음(목구멍소리) 계열 초성이다.',
  },
  Metal: {
    initials: 'ㅈ · ㅅ',
    globalInitials: 'S · C',
    previewSingle: '정 · 송',
    examples: '정 · 조 · 장 · 송 · 신 · 서',
    phoneticRule: '훈민정음 오행음 기준 금(金) 기운에 감응하는 치음(잇소리) 계열 초성이다.',
  },
  Water: {
    initials: 'ㅂ · ㅁ',
    globalInitials: 'M · W',
    previewSingle: '박 · 문',
    examples: '박 · 배 · 백 · 문 · 민',
    phoneticRule: '훈민정음 오행음 기준 수(水) 기운에 감응하는 순음(입술소리) 계열 초성이다.',
  },
};

const PRODUCES = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CONTROLS = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };
const PRODUCED_BY = { Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal', Wood: 'Water' };
const CONTROLLED_BY = { Earth: 'Wood', Metal: 'Fire', Water: 'Earth', Wood: 'Metal', Fire: 'Water' };

const YUKHAP_MAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
const CHUNG_MAP = { 0: 6, 6: 0, 1: 7, 7: 1, 2: 8, 8: 2, 3: 9, 9: 3, 4: 10, 10: 4, 5: 11, 11: 5 };
const WONJIN_MAP = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 9, 9: 2, 3: 8, 8: 3, 4: 11, 11: 4, 5: 10, 10: 5 };
const SAMHAP_PARTNERS = {
  0: [8, 4], 8: [0, 4], 4: [8, 0],
  1: [5, 9], 5: [9, 1], 9: [5, 1],
  2: [6, 10], 6: [2, 10], 10: [2, 6],
  3: [11, 7], 11: [3, 7], 7: [11, 3],
};

const WEEKDAY_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

export const SAJU_CONCEPT_DICTIONARY = {
  명식: {
    category: '기초 개념',
    title: '명식 · 태어난 순간의 여덟 글자 지도',
    summary: '태어난 연·월·일·시 네 기둥(사주)에 놓인 여덟 글자(팔자) 전체 판을 뜻해요. 타고난 기질과 인연이 언제 들어오고 흔들리는지 읽는 설계도입니다.',
    detailIntro: '명식은 한 사람의 시간이 찍힌 천문 좌표표입니다. 연주·월주·일주·시주 네 기둥 위에 하늘의 기운(천간 4글자)과 땅의 자리(지지 4글자)가 맞물려 작동합니다.',
    detailEasy: '같은 생년월일이라도 태어난 달의 절기와 시간에 따라 여덟 글자의 온도 차가 완전히 달라집니다. 명식을 본다는 건 막연한 운이 아니라 내 감정 패턴과 상대방이 앉을 자리를 구조로 읽는 일입니다.',
    detailRead: '리포트에서는 내 중심축인 일간을 기준으로 배우자궁(일지)에 어떤 기운이 앉아 있는지, 그리고 다가오는 달과 날이 이 자리를 어떻게 건드리는지 추적합니다.',
  },
  일간: {
    category: '기초 개념',
    title: '일간 · 사주 전체의 주인공',
    summary: '사주 여덟 글자 중 태어난 날의 천간으로, 사주 전체의 주인공이자 나 자신을 뜻해요. 나머지 일곱 글자는 모두 일간과의 관계로 해석합니다.',
    detailIntro: '영화를 볼 때 주인공이 누구인지 알아야 주변 인물의 역할이 보이듯, 사주에서는 일간이 곧 나 자신의 본체입니다.',
    detailEasy: '갑·을(나무), 병·정(불), 무·기(흙), 경·신(금속), 임·계(물) 열 가지 기운 중 하나가 내 일간이 됩니다. 겉으로 보이는 사회용 얼굴과 달리 사랑 앞에서 드러나는 진짜 속결을 보여줍니다.',
    detailRead: '리포트 상단과 플랫폼 배지에 표시되는 일간을 기준으로 나에게 부족한 오행(용신)과 나를 강하게 끌어당기는 인연의 글자를 찾아냅니다.',
  },
  배우자궁: {
    category: '인연 핵심',
    title: '배우자궁(일지) · 내 짝이 앉는 가장 내밀한 자리',
    summary: '태어난 날의 아래 글자(일지)는 내가 연인이나 배우자와 단둘이 있을 때 드러나는 속마음이자, 내 인생에 들어올 짝의 모습을 담고 있는 자리예요.',
    detailIntro: '일간이 나 자신이라면, 바로 그 발밑을 받치고 있는 일지(태어난 날의 지지)는 내 침실이자 내 연인이 앉는 전용석입니다.',
    detailEasy: '밖에서는 아무리 유하고 사교적인 사람도 배우자궁에 날카로운 글자가 앉아 있으면 연인에게만큼은 기준이 엄격해집니다. 반대로 이 자리가 합으로 묶이는 달에는 닫혔던 경계가 자연스럽게 풀립니다.',
    detailRead: '만남이 시작되는 피크 날짜와 다툼·이별수가 도지는 위험 주간 모두 이 배우자궁과 세운·월운·일진의 반응으로 계산합니다.',
  },
  일지: {
    category: '인연 핵심',
    title: '일지 · 태어난 날의 지지이자 배우자 자리',
    summary: '일주의 아래쪽 글자로 배우자궁과 같은 자리예요. 내 무의식적 애착 방식과 내가 본능적으로 끌리는 이성의 결을 결정합니다.',
    detailIntro: '사주 네 기둥 중 나 자신(일간)과 가장 밀착된 땅의 글자입니다.',
    detailEasy: '일지가 안정되어 있으면 관계가 흔들려도 쉽게 무너지지 않고, 일지가 충을 맞는 시기에는 평소 참던 서운함이 한꺼번에 터지기 쉽습니다.',
    detailRead: '리포트의 시기 예언과 위기 관리 달력은 일지가 언제 합(열림)을 만나고 언제 충(흔들림)을 만나는지 정밀 추적해 산출됩니다.',
  },
  십성: {
    category: '관계 역학',
    title: '십성 · 나(일간)와 다른 글자 사이의 심리 역할',
    summary: '일간인 나를 기준으로 나머지 글자들이 내게 어떤 작용(표현, 재물, 이성, 방어, 지지)을 하는지 열 가지 역할로 분류한 명리학의 핵심 심리 도구예요.',
    detailIntro: '오행의 생극제화(살리고 극하는 관계)와 음양의 같고 다름을 조합하면 정확히 열 가지 관계 코드가 나옵니다.',
    detailEasy: '비겁은 자존심과 경쟁, 식상은 매력 발산과 화법, 재성은 현실 감각과 다정함, 관성은 나를 긴장시키는 이성과 책임감, 인성은 수용과 생각을 뜻합니다.',
    detailRead: '내 명식에 어느 십성이 강하고 비어 있는지를 보면 왜 늘 비슷한 유형에게 끌리고 비슷한 지점에서 지치는지 정확히 드러납니다.',
  },
  편관: {
    category: '이성·매력 코드',
    title: '편관 · 서릿발 같은 긴장감과 치명적인 끌림',
    summary: '나를 강하게 긴장시키고 단련시키는 매섭고 카리스마 있는 기운이에요. 연애에서는 만만하지 않은 아우라, 높은 눈높이, 한 번 꽂히면 강렬한 인연을 뜻합니다.',
    detailIntro: '관성 중에서도 음양이 부딪치며 강렬한 스파크를 만드는 기운입니다.',
    detailEasy: '명식에 편관이 자리하면 어설프거나 가벼운 사람에게는 마음이 동하지 않습니다. 겉으로는 도도하고 철벽처럼 보이지만, 내 기준을 통과한 사람 앞에서는 깊은 헌신을 보입니다.',
    detailRead: '여성 명식에서는 나를 강하게 흔드는 이성 인연으로, 남성 명식에서는 관계 속 책임감과 자기 통제력으로 함께 읽습니다.',
  },
  정관: {
    category: '이성·매력 코드',
    title: '정관 · 반듯한 신뢰와 오래 지속되는 정식 인연',
    summary: '예의, 약속, 안정감을 중시하는 바른 기운이에요. 가벼운 스침보다 미래를 약속할 수 있는 듬직하고 일관된 인연을 끌어당깁니다.',
    detailIntro: '나(일간)와 음양이 조화를 이루며 안정적인 테두리를 만들어 주는 기운입니다.',
    detailEasy: '정관이 살아나는 시기에는 감정 소모만 큰 나쁜 인연이 정리되고, 말과 행동이 일치하는 성숙한 사람이 곁에 남습니다.',
    detailRead: '결혼운이나 장기 연애로 굳어지는 달을 판별할 때 정관과 배우자궁의 결합 여부를 핵심 지표로 삼습니다.',
  },
  상관: {
    category: '이성·매력 코드',
    title: '상관 · 반전의 솔직함과 상대를 무장해제시키는 언변',
    summary: '틀에 박힌 걸 싫어하고 감각적이며 솔직하게 감정을 쏘아 올리는 매력 기운이에요. 예상 못 한 한마디로 상대의 방어막을 단번에 깨뜨립니다.',
    detailIntro: '내 안의 에너지를 밖으로 가장 화려하고 날카롭게 표출하는 표현의 별입니다.',
    detailEasy: '평소 차가워 보이던 사람이 상관의 기운을 쓰면 의외의 직구와 유머, 솔직한 호불호가 튀어나와 상대가 강한 반전 매력을 느낍니다. 다만 감정이 격해질 땐 독설이 될 수 있어 수위 조절이 중요합니다.',
    detailRead: '제11장 상대방 공략법에서 언제 빈틈을 보여주고 어떤 톤으로 말을 던져야 하는지 설계할 때 활용됩니다.',
  },
  용신: {
    category: '개운 핵심',
    title: '용신 · 내 사주의 불균형을 단번에 살려주는 핵심 열쇠',
    summary: '내 명식에서 너무 과한 기운은 덜어주고 부족한 기운은 채워 전체 판의 균형을 맞춰주는 가장 유리한 수호 오행이에요.',
    detailIntro: '아무리 좋은 차도 냉각수가 없으면 과열되듯, 사주 여덟 글자의 치우침을 잡아주는 결정적 조율자입니다.',
    detailEasy: '내 용신이 수(물)라면 밤 시간대·차분한 조명·블랙 계열 착장에서 내 매력이 극대화되고, 용신이 화(불)라면 낮 시간·밝은 에너지·직접 대면 자리에서 인연이 쉽게 열립니다.',
    detailRead: '연락해야 하는 최적의 요일·시간대와 데이트 장소, 위기 주간에 감정을 식히는 처방 모두 용신 오행을 기준으로 도출됩니다.',
  },
  합: {
    category: '시기·궁합 작용',
    title: '합(육합·삼합) · 닫힌 경계를 풀고 두 사람을 묶는 인력',
    summary: '서로 다른 글자가 만나 자석처럼 강하게 끌어당기고 결속하는 작용이에요. 운에서 배우자궁에 합이 들어오는 날이 곧 인연의 문이 열리는 디데이입니다.',
    detailIntro: '천간합은 정신적·첫인상 스파크를, 지지 육합과 삼합은 현실적인 밀착과 관계 진전을 만듭니다.',
    detailEasy: '평소 경계심이 90점이 넘는 사람도 배우자궁에 합이 걸리는 달과 날에는 이상하리만큼 마음이 편해지고 낯선 자리에서도 자연스럽게 대화가 이어집니다.',
    detailRead: '제2장에서 찍어주는 스치는 날·시작되는 날·굳어지는 날은 모두 배우자궁 합과 인연 십성이 겹치는 특이점입니다.',
  },
  충: {
    category: '시기·궁합 작용',
    title: '충(沖) · 정면으로 부딪쳐 판을 흔들고 예민함을 깨우는 파동',
    summary: '정반대 방향의 두 기운이 정면충돌해 기존 상태를 흔들어 깨우는 작용이에요. 배우자궁에 충이 드는 주간에는 사소한 연락 지연에도 방어기제가 폭주하기 쉽습니다.',
    detailIntro: '지지 12글자 중 자오충, 묘유충, 인신충, 사해충, 진술충, 축미충 여섯 쌍의 정면 충돌을 뜻합니다.',
    detailEasy: '충이 무조건 나쁜 것만은 아닙니다. 썩은 고인 물을 깨고 새 판을 열기도 하지만, 한창 썸이나 연애가 무르익는 피크 직후에 일지 충이 오면 혼자 오해하고 먼저 차단하는 실수가 터집니다.',
    detailRead: '제7장과 제8장의 12일 간격 위험 날짜는 해당 월 안에서 일진까지 배우자궁 충을 중첩시키는 날을 정밀 계산해 경고합니다.',
  },
  대운: {
    category: '장기 흐름',
    title: '대운 · 10년마다 갈아입는 인생과 연애의 큰 계절',
    summary: '크게 대박 나는 운이라는 뜻이 아니라, 10년 단위로 바뀌며 내 인생 전체의 배경 온도와 인연의 성격을 결정하는 장기 계절 흐름이에요.',
    detailIntro: '월주를 출발점으로 삼아 10년마다 새로운 천간·지지 기둥이 들어와 내 원국 여덟 글자와 상호작용합니다.',
    detailEasy: '1년짜리 세운이나 한 달짜리 월운이 그날의 날씨라면, 대운은 지금 내가 봄을 지나고 있는지 겨울을 지나고 있는지 알려주는 기후입니다.',
    detailRead: '제3장 평생 연애운 흐름 그래프에서 10년 단위 대운마다 내 배우자궁 안정도가 어떻게 우상향하거나 변화하는지 보여줍니다.',
  },
  음양: {
    category: '기초 개념',
    title: '음양 · 연애의 주도권과 수용성을 가르는 두 호흡',
    summary: '사주 글자가 밖으로 발산하는 양(陽)의 기운인지, 안으로 응집하고 수용하는 음(陰)의 기운인지 나누는 명리학의 가장 근원적인 축이에요.',
    detailIntro: '천간 열 글자와 지지 열두 글자는 각각 양과 음의 극성을 품으며, 특히 지지는 실제 작용하는 정기(용) 기준의 수화 체용 전환까지 반영해 읽습니다.',
    detailEasy: '양 기운이 강하면 호불호와 표현이 분명해 관계를 먼저 리드하고, 음 기운이 깊으면 관찰력과 정서적 밀착력이 뛰어나 상대가 내 안으로 걸어 들어오게 만듭니다.',
    detailRead: '내 명식의 음양 비율을 통해 연애 초반 내가 먼저 다가가야 유리한지, 반 박자 여백을 두어 추격 본능을 깨워야 유리한지 판별합니다.',
  },
  오행: {
    category: '기초 개념',
    title: '오행 · 목·화·토·금·수 다섯 기운의 순환과 균형',
    summary: '우주와 인간의 에너지를 나무(목), 불(화), 흙(토), 금속(금), 물(수) 다섯 가지 성질로 나누어 서로 살리고 제어하는 역학을 읽는 틀이에요.',
    detailIntro: '목은 성장과 직진, 화는 열정과 표현, 토는 신뢰와 중재, 금은 결단과 기준, 수는 지혜와 깊은 감응을 상징합니다.',
    detailEasy: '특정 오행이 많으면 그 기질이 내 가장 강력한 매력이 되지만 과하면 고집이 되고, 비어 있는 오행은 역설적으로 내가 상대방에게서 강하게 갈망하는 결이 됩니다.',
    detailRead: '겉으로 드러난 여덟 글자의 오행 개수뿐 아니라 태어난 계절(월령)과 지장간 뿌리 가중치까지 합산해 진짜 에너지 밀도를 정밀 계산합니다.',
  },
  지장간: {
    category: '심층 구조',
    title: '지장간 · 땅의 글자(지지) 아래 숨겨진 진짜 속마음',
    summary: '사주 아래쪽 지지 글자 속에 감춰진 하늘의 기운(천간)들로, 겉모습 뒤에 숨은 무의식적 본심과 결정적 순간 드러나는 잠재력을 뜻해요.',
    detailIntro: '연해자평 정통 원리에 따라 열두 지지 각각에는 이전 계절의 남은 기운(여기), 중간 기운(중기), 핵심 본체 기운(정기)이 두세 글자씩 내장되어 있습니다.',
    detailEasy: '천간에 드러난 글자가 남들에게 보여주는 내 사회용 얼굴이라면, 배우자궁(일지)과 월지 속 지장간은 단둘이 남았을 때만 열리는 은밀한 내면과 뿌리입니다.',
    detailRead: '겉으로 비어 보이는 오행도 지장간에 단단히 뿌리(통근)를 내리고 있으면 실제 연애와 위기 상황에서 흔들리지 않는 뒷심을 발휘합니다.',
  },
  십이운성: {
    category: '에너지 강약',
    title: '십이운성 · 일간이 각 자리에서 발휘하는 생명력 단계',
    summary: '나 자신(일간)이 사주 네 기둥의 지지와 만났을 때 에너지가 막 태어나는지, 전성기를 맞는지, 고요히 갈무리되는지 열두 단계로 나타낸 지표예요.',
    detailIntro: '사람의 일생처럼 장생·목욕·관대·건록·제왕·쇠·병·사·묘·절·태·양 열두 마디로 기운의 성쇠와 심리적 태도를 측정합니다.',
    detailEasy: '건록·제왕이 놓이면 자존감과 주도권이 강하고, 장생·목욕이 놓이면 도화 같은 생동감과 주목도가 높으며, 묘·절·태가 놓이면 섬세한 직관과 내면 집중력이 깊어집니다.',
    detailRead: '특히 배우자궁(일지)에 놓인 십이운성을 통해 내가 연인 앞에서 어떤 온도와 에너지로 관계의 중심을 잡는지 정밀하게 읽어냅니다.',
  },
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
 * Deterministic Korean Lunar to Gregorian Solar converter (KST meridian, 1900..2050).
 * Scans Gregorian noon-KST instants around [Date.UTC(lunarYear, lunarMonth - 1, 1) - 15d .. + 95d]
 * and matches formatToParts (relatedYear, month including leap "bis", day).
 */
export function convertLunarToSolarKst(lunarYear, lunarMonth, lunarDay, isLeapMonth = false) {
  const ly = Number(lunarYear);
  const lm = Math.max(1, Math.min(12, Number(lunarMonth)));
  const ld = Math.max(1, Math.min(30, Number(lunarDay)));
  const wantLeap = Boolean(isLeapMonth);

  if (!Number.isFinite(ly) || ly < 1900 || ly > 2100) {
    throw new Error(`Unsupported lunarYear: ${lunarYear}`);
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
        if (isBis === wantLeap) {
          return greg;
        }
        if (!fallbackNonLeap) {
          fallbackNonLeap = greg;
        }
      }
    }
  }

  if (fallbackNonLeap) return fallbackNonLeap;
  if (lastDayInTargetMonth) return lastDayInTargetMonth;
  throw new Error(`Unable to resolve Korean lunar date: ${ly}-${lm}-${ld} (leap=${wantLeap})`);
}

export function parseKoreanVocative(rawName) {
  const cleaned = String(rawName || '').trim().replace(/\s+/g, '');
  if (!cleaned) {
    return { full: '김서윤', short: '서윤', casualCall: '서윤아', topic: '서윤이는', withYi: '서윤이' };
  }
  const isHangul = /^[가-힣]+$/.test(cleaned);
  let short = cleaned;
  if (isHangul && cleaned.length === 3) {
    short = cleaned.slice(1);
  } else if (isHangul && cleaned.length === 4) {
    const twoCharSurnames = ['남궁', '황보', '제갈', '사공', '선우', '독고', '서문'];
    short = twoCharSurnames.some((s) => cleaned.startsWith(s)) ? cleaned.slice(2) : cleaned.slice(1);
  }
  const lastCode = short.charCodeAt(short.length - 1);
  const hasBatchim = lastCode >= 0xac00 && lastCode <= 0xd7a3 ? (lastCode - 0xac00) % 28 !== 0 : false;
  return {
    full: cleaned,
    short,
    casualCall: isHangul ? `${short}${hasBatchim ? '아' : '야'}` : short,
    topic: isHangul ? `${short}${hasBatchim ? '이는' : '는'}` : short,
    withYi: isHangul ? `${short}${hasBatchim ? '이' : ''}` : short,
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

// Classical Yeonhae-Japyeong (연해자평) Hidden Stems (지장간 여기·중기·정기, 30-day proportions)
// 자:임/계, 축:계/신/기, 인:무/병/갑, 묘:갑/을, 진:을/계/무, 사:무/경/병,
// 오:병/기/정, 미:정/을/기, 신:무/임/경, 유:경/신, 술:신/정/무, 해:무/갑/임
export const HIDDEN_STEMS = [
  // 0: 자(子) - 임(10), 계(20)
  [
    { role: '여기', stemIdx: 8, ko: '임', hanja: '壬', days: 10, weight: 10 / 30 },
    { role: '정기', stemIdx: 9, ko: '계', hanja: '癸', days: 20, weight: 20 / 30 },
  ],
  // 1: 축(丑) - 계(9), 신(3), 기(18)
  [
    { role: '여기', stemIdx: 9, ko: '계', hanja: '癸', days: 9, weight: 9 / 30 },
    { role: '중기', stemIdx: 7, ko: '신', hanja: '辛', days: 3, weight: 3 / 30 },
    { role: '정기', stemIdx: 5, ko: '기', hanja: '己', days: 18, weight: 18 / 30 },
  ],
  // 2: 인(寅) - 무(7), 병(7), 갑(16)
  [
    { role: '여기', stemIdx: 4, ko: '무', hanja: '戊', days: 7, weight: 7 / 30 },
    { role: '중기', stemIdx: 2, ko: '병', hanja: '丙', days: 7, weight: 7 / 30 },
    { role: '정기', stemIdx: 0, ko: '갑', hanja: '甲', days: 16, weight: 16 / 30 },
  ],
  // 3: 묘(卯) - 갑(10), 을(20)
  [
    { role: '여기', stemIdx: 0, ko: '갑', hanja: '甲', days: 10, weight: 10 / 30 },
    { role: '정기', stemIdx: 1, ko: '을', hanja: '乙', days: 20, weight: 20 / 30 },
  ],
  // 4: 진(辰) - 을(9), 계(3), 무(18)
  [
    { role: '여기', stemIdx: 1, ko: '을', hanja: '乙', days: 9, weight: 9 / 30 },
    { role: '중기', stemIdx: 9, ko: '계', hanja: '癸', days: 3, weight: 3 / 30 },
    { role: '정기', stemIdx: 4, ko: '무', hanja: '戊', days: 18, weight: 18 / 30 },
  ],
  // 5: 사(巳) - 무(7), 경(7), 병(16)
  [
    { role: '여기', stemIdx: 4, ko: '무', hanja: '戊', days: 7, weight: 7 / 30 },
    { role: '중기', stemIdx: 6, ko: '경', hanja: '庚', days: 7, weight: 7 / 30 },
    { role: '정기', stemIdx: 2, ko: '병', hanja: '丙', days: 16, weight: 16 / 30 },
  ],
  // 6: 오(午) - 병(10), 기(9), 정(11)
  [
    { role: '여기', stemIdx: 2, ko: '병', hanja: '丙', days: 10, weight: 10 / 30 },
    { role: '중기', stemIdx: 5, ko: '기', hanja: '己', days: 9, weight: 9 / 30 },
    { role: '정기', stemIdx: 3, ko: '정', hanja: '丁', days: 11, weight: 11 / 30 },
  ],
  // 7: 미(未) - 정(9), 을(3), 기(18)
  [
    { role: '여기', stemIdx: 3, ko: '정', hanja: '丁', days: 9, weight: 9 / 30 },
    { role: '중기', stemIdx: 1, ko: '을', hanja: '乙', days: 3, weight: 3 / 30 },
    { role: '정기', stemIdx: 5, ko: '기', hanja: '己', days: 18, weight: 18 / 30 },
  ],
  // 8: 신(申) - 무(7), 임(7), 경(16)
  [
    { role: '여기', stemIdx: 4, ko: '무', hanja: '戊', days: 7, weight: 7 / 30 },
    { role: '중기', stemIdx: 8, ko: '임', hanja: '壬', days: 7, weight: 7 / 30 },
    { role: '정기', stemIdx: 6, ko: '경', hanja: '庚', days: 16, weight: 16 / 30 },
  ],
  // 9: 유(酉) - 경(10), 신(20)
  [
    { role: '여기', stemIdx: 6, ko: '경', hanja: '庚', days: 10, weight: 10 / 30 },
    { role: '정기', stemIdx: 7, ko: '신', hanja: '辛', days: 20, weight: 20 / 30 },
  ],
  // 10: 술(戌) - 신(9), 정(3), 무(18)
  [
    { role: '여기', stemIdx: 7, ko: '신', hanja: '辛', days: 9, weight: 9 / 30 },
    { role: '중기', stemIdx: 3, ko: '정', hanja: '丁', days: 3, weight: 3 / 30 },
    { role: '정기', stemIdx: 4, ko: '무', hanja: '戊', days: 18, weight: 18 / 30 },
  ],
  // 11: 해(亥) - 무(7), 갑(7), 임(16)
  [
    { role: '여기', stemIdx: 4, ko: '무', hanja: '戊', days: 7, weight: 7 / 30 },
    { role: '중기', stemIdx: 0, ko: '갑', hanja: '甲', days: 7, weight: 7 / 30 },
    { role: '정기', stemIdx: 8, ko: '임', hanja: '壬', days: 16, weight: 16 / 30 },
  ],
];

// 정기(Main Stem) per branch with Che-Yong conversion (자:계(음수), 해:임(양수), 사:병(양화), 오:정(음화))
const BRANCH_MAIN_STEM = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8];

export function getBranchTenGod(dayStem, branchIdx) {
  const bIdx = typeof branchIdx === 'object' && branchIdx !== null ? branchIdx.idx : Number(branchIdx);
  return getTenGod(dayStem, STEMS[BRANCH_MAIN_STEM[((bIdx % 12) + 12) % 12]]);
}

// Classical Twelve Life Stages (십이운성): Yang forward, Yin reverse (화토동법: 병/무 동궁, 정/기 동궁)
// 장생지: 갑:해(11), 을:오(6), 병:인(2), 정:유(9), 무:인(2), 기:유(9), 경:사(5), 신:자(0), 임:신(8), 계:묘(3)
export const TWELVE_STAGES = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
const JANGSAENG_BRANCH_BY_STEM = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

export function getTwelveStage(dayStemIdx, branchIdx) {
  const sIdx =
    typeof dayStemIdx === 'object' && dayStemIdx !== null
      ? ((dayStemIdx.idx % 10) + 10) % 10
      : ((Number(dayStemIdx) % 10) + 10) % 10;
  const bIdx =
    typeof branchIdx === 'object' && branchIdx !== null
      ? ((branchIdx.idx % 12) + 12) % 12
      : ((Number(branchIdx) % 12) + 12) % 12;
  const startBranch = JANGSAENG_BRANCH_BY_STEM[sIdx];
  const isYangStem = sIdx % 2 === 0;
  const stageIdx = isYangStem
    ? ((bIdx - startBranch) % 12 + 12) % 12
    : ((startBranch - bIdx) % 12 + 12) % 12;
  return TWELVE_STAGES[stageIdx];
}

function getGapjaForGregorianDate(y, m, d) {
  const jdn = gregorianToJdn(y, m, d);
  const idx = ((jdn + 49) % 60 + 60) % 60;
  return makePillar(idx % 10, idx % 12);
}

function daysInMonth(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function formatYmdKo(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  const wd = WEEKDAY_KO[dt.getUTCDay()];
  return {
    iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    koFull: `${y}년 ${m}월 ${d}일 ${wd}`,
    koShort: `${y}년 ${m}월 ${d}일`,
    monthDay: `${m}월 ${d}일`,
    slash: `${m}/${d}`,
    year: y,
    month: m,
    day: d,
    weekday: wd,
    weekdayIdx: dt.getUTCDay(),
  };
}

function addDaysUtc(y, m, d, delta) {
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return formatYmdKo(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

export function computeRawElementCounts(chart) {
  const counts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const activePillars = [
    chart.pillars.year,
    chart.pillars.month,
    chart.pillars.day,
    ...(chart.pillars.hour ? [chart.pillars.hour] : []),
  ];
  for (const p of activePillars) {
    counts[p.stem.element] += 1;
    counts[p.branch.element] += 1;
  }
  return counts;
}

/**
 * Exact integer percentage distribution via Hamilton Largest Remainder Method.
 * Guarantees sum === 100 and strictly preserves 0 for 0-count elements.
 * Example: { Wood: 3, Fire: 1, Earth: 2, Metal: 2, Water: 0 } out of 8 yields
 * { Wood: 38, Fire: 12, Earth: 25, Metal: 25, Water: 0 }.
 */
export function computeElementPercentages(elementsObj) {
  const keys = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const total = keys.reduce((acc, k) => acc + Math.max(0, Number(elementsObj[k]) || 0), 0);
  if (total <= 0) {
    return { Wood: 20, Fire: 20, Earth: 20, Metal: 20, Water: 20 };
  }
  const entries = keys.map((key, idx) => {
    const val = Math.max(0, Number(elementsObj[key]) || 0);
    if (val === 0) {
      return { key, idx, val: 0, pct: 0, rem: 0 };
    }
    const exact = (val * 100) / total;
    const floored = Math.floor(exact + 1e-9);
    const rem = Math.max(0, exact - floored);
    return { key, idx, val, pct: floored, rem };
  });
  let deficit = 100 - entries.reduce((acc, e) => acc + e.pct, 0);
  const nonZero = entries
    .filter((e) => e.val > 0)
    .sort((a, b) => {
      if (Math.abs(b.rem - a.rem) > 1e-9) return b.rem - a.rem;
      if (b.val !== a.val) return b.val - a.val;
      return a.idx - b.idx;
    });
  let cursor = 0;
  while (deficit > 0 && nonZero.length > 0) {
    nonZero[cursor % nonZero.length].pct += 1;
    cursor += 1;
    deficit -= 1;
  }
  return Object.fromEntries(entries.map((e) => [e.key, e.pct]));
}

/**
 * Weighted Root & Seasonal Energy (0..100 normalized scale).
 * Incorporates Month-Branch seasonal command (월령 2.5x), Day-Branch spouse palace root (1.5x),
 * Year/Hour Branch roots (1.0x each) distributed across Yeonhae-Japyeong Hidden Stems (지장간),
 * plus active Heavenly Stems (1.0x each).
 */
export function computeWeightedElements(chart) {
  const rawScores = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const slots = [
    { pillar: chart.pillars.year, stemWeight: 1.0, branchWeight: 1.0 },
    { pillar: chart.pillars.month, stemWeight: 1.0, branchWeight: 2.5 },
    { pillar: chart.pillars.day, stemWeight: 1.0, branchWeight: 1.5 },
    ...(chart.pillars.hour ? [{ pillar: chart.pillars.hour, stemWeight: 1.0, branchWeight: 1.0 }] : []),
  ];

  let totalWeight = 0;
  for (const slot of slots) {
    rawScores[slot.pillar.stem.element] += slot.stemWeight;
    totalWeight += slot.stemWeight;

    const hiddenList = HIDDEN_STEMS[slot.pillar.branch.idx];
    for (const hs of hiddenList) {
      const el = STEMS[hs.stemIdx].element;
      rawScores[el] += slot.branchWeight * hs.weight;
    }
    totalWeight += slot.branchWeight;
  }

  const denom = totalWeight || 1;
  const keys = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const normalized = {};
  let sumRounded = 0;
  let maxKey = 'Wood';
  for (const k of keys) {
    const val = Number(((rawScores[k] / denom) * 100).toFixed(1));
    normalized[k] = val;
    sumRounded += val;
    if (val > normalized[maxKey]) maxKey = k;
  }
  const drift = Number((100 - sumRounded).toFixed(1));
  if (Math.abs(drift) >= 0.1) {
    normalized[maxKey] = Number(Math.max(0, normalized[maxKey] + drift).toFixed(1));
  }
  return normalized;
}

/**
 * Computes Yin-Yang polarity profile across active 8 (or 6 when birth hour is unknown) characters.
 * Stems use stem polarity; Branches use classical functional polarity (용/정기 기준: 자=음, 해=양, 사=양, 오=음,
 * matching BRANCHES[idx].polarity in saju-engine.mjs).
 */
export function computeYinYangProfile(chart) {
  const activePillars = [
    chart.pillars.year,
    chart.pillars.month,
    chart.pillars.day,
    ...(chart.pillars.hour ? [chart.pillars.hour] : []),
  ];
  let yangCount = 0;
  let yinCount = 0;
  for (const p of activePillars) {
    if (p.stem.polarity === 'Yang') yangCount += 1;
    else yinCount += 1;
    if (p.branch.polarity === 'Yang') yangCount += 1;
    else yinCount += 1;
  }
  const total = yangCount + yinCount || 1;
  const yangPct = Math.round((yangCount / total) * 100);
  const yinPct = 100 - yangPct;

  let balanceTitle;
  let loveInterpretation;
  if (yangPct >= 75) {
    balanceTitle = '양기 응집 · 직진 주도형';
    loveInterpretation =
      '호감이 생기면 에둘러 떠보기보다 스스로 판과 속도를 주도하는 직진 에너지가 강해. 설렘의 점화가 빠른 대신 상대의 느린 템포에 답답함을 느끼기 쉬우니 반 박자 여백을 둘 때 관계 주도권이 완성돼.';
  } else if (yangPct >= 58) {
    balanceTitle = '양기 우세 · 능동 리드형';
    loveInterpretation =
      '분명한 자기 표현과 상황 판단력을 겸비해 관계의 공기를 자연스럽게 리드하는 구조야. 관심 있는 상대 앞에서 솔직한 호감 신호를 먼저 쏘아 올리면서도 선을 잃지 않는 매력이 돋보여.';
  } else if (yangPct > 42) {
    balanceTitle = '음양 조화 · 중용 밀당형';
    loveInterpretation =
      '먼저 다가가는 발산력(양)과 상대를 깊게 받아들이는 수용력(음)이 균형을 이룬 이상적인 비율이야. 상대 성향에 맞춰 리드와 여백을 유연하게 오가며 자연스러운 긴장감을 유지해.';
  } else if (yangPct > 25) {
    balanceTitle = '음기 우세 · 깊은 수용·관찰형';
    loveInterpretation =
      '쉽게 속을 다 드러내지 않고 상대의 일관성과 진심을 섬세하게 관찰한 뒤 마음을 여는 외유내강 구조야. 요란하게 어필하지 않아도 은근한 분위기와 깊은 공감력으로 상대가 먼저 다가오게 만들어.';
  } else {
    balanceTitle = '음기 응집 · 신비 자력·신중형';
    loveInterpretation =
      '내면의 밀도와 방어선이 깊어 가벼운 호감에는 거의 흔들리지 않는 신비로운 자력을 지녔어. 초반에는 먼저 패를 꺼내지 않지만 한 번 신뢰가 잠기면 누구도 대체할 수 없는 깊은 정서적 결속을 만들어.';
  }

  return {
    yangCount,
    yinCount,
    yangPct,
    yinPct,
    balanceTitle,
    loveInterpretation,
    polarityBasis: '천간 음양 및 지지 정기(용) 기준 수화 체용 전환 적용',
  };
}

export function buildSajuDetail(chart) {
  const dm = chart.pillars.day.stem;
  const describePillar = (pillar, isDay = false) => {
    if (!pillar) return null;
    const hiddenList = HIDDEN_STEMS[pillar.branch.idx];
    return {
      stemTenGod: isDay ? '일간(나)' : getTenGod(dm, pillar.stem),
      branchTenGod: getBranchTenGod(dm, pillar.branch.idx),
      hiddenStemsKo: hiddenList.map((h) => h.ko),
      twelveStage: getTwelveStage(dm.idx, pillar.branch.idx),
      stemPolarityKo: pillar.stem.polarity === 'Yang' ? '양' : '음',
      branchPolarityKo: pillar.branch.polarity === 'Yang' ? '양' : '음',
      stemElementKo: ELEMENT_KO[pillar.stem.element],
      branchElementKo: ELEMENT_KO[pillar.branch.element],
    };
  };

  return {
    year: describePillar(chart.pillars.year, false),
    month: describePillar(chart.pillars.month, false),
    day: describePillar(chart.pillars.day, true),
    hour: describePillar(chart.pillars.hour, false),
  };
}

/**
 * Determines Suppression & Support (억부) + Seasonal Climate (조후) Yongsin profile.
 * Uses weighted root & seasonal energy (월령 2.5x, 일지 1.5x, 지장간 통근) and winter/summer climate rules.
 */
export function determineYongsinProfile(chart, weightedOrPcts, rawElementCounts = null) {
  const weights = weightedOrPcts || computeWeightedElements(chart);
  const rawCounts = rawElementCounts || computeRawElementCounts(chart);
  const dm = chart.pillars.day.stem.element;
  const dmKo = ELEMENT_KO[dm];
  const monthBranch = chart.pillars.month.branch;
  const mbIdx = monthBranch.idx;

  const supportScore = Number(((weights[dm] || 0) + (weights[PRODUCED_BY[dm]] || 0)).toFixed(1));
  const isStrong = supportScore >= 46;

  const isWinterMonth = mbIdx === 11 || mbIdx === 0 || mbIdx === 1; // 해·자·축 겨울철
  const isSummerMonth = mbIdx === 5 || mbIdx === 6 || mbIdx === 7;  // 사·오·미 여름철
  const fireWeak = (weights.Fire || 0) < 16 || (rawCounts.Fire || 0) === 0;
  const waterWeak = (weights.Water || 0) < 16 || (rawCounts.Water || 0) === 0;

  let yongsin;
  let huisin;
  let gisin;
  let johooNeeded = false;
  let reasonKo;

  if (isWinterMonth && fireWeak) {
    johooNeeded = true;
    yongsin = 'Fire';
    huisin = 'Wood';
    gisin = 'Water';
    reasonKo = `한겨울 ${monthBranch.ko}월(${monthBranch.hanja}) 월령의 차가운 한기를 녹여 명식의 순환과 연애 온도를 깨우는 화(火) 조후용신이 최우선으로 작동해.`;
  } else if (isSummerMonth && waterWeak) {
    johooNeeded = true;
    yongsin = 'Water';
    huisin = 'Metal';
    gisin = (weights.Fire || 0) >= (weights.Earth || 0) ? 'Fire' : 'Earth';
    reasonKo = `한여름 ${monthBranch.ko}월(${monthBranch.hanja}) 월령의 뜨거운 조열함을 식히고 감정의 깊이와 여유를 살려주는 수(水) 조후용신이 최우선으로 작동해.`;
  } else if (isStrong) {
    const drainCandidates = [PRODUCES[dm], CONTROLS[dm], CONTROLLED_BY[dm]].sort(
      (a, b) => (weights[a] || 0) - (weights[b] || 0)
    );
    yongsin = drainCandidates[0];
    if (yongsin === PRODUCES[dm]) huisin = CONTROLS[dm];
    else if (yongsin === CONTROLS[dm]) huisin = PRODUCES[dm];
    else huisin = CONTROLS[dm];
    gisin = (weights[dm] || 0) >= (weights[PRODUCED_BY[dm]] || 0) ? dm : PRODUCED_BY[dm];
    reasonKo = `월령 ${monthBranch.ko}월(2.5배)과 일지·지장간 뿌리를 합산한 일간 세력이 ${supportScore}점(신강)으로 탄탄해, 넘치는 ${dmKo} 기운을 세련되게 발산·조율하는 ${ELEMENT_KO[yongsin]}(${ELEMENT_HANJA[yongsin]}) 억부용신이 균형을 완성해.`;
  } else {
    const supportCandidates = [PRODUCED_BY[dm], dm].sort((a, b) => (weights[a] || 0) - (weights[b] || 0));
    yongsin = supportCandidates[0];
    huisin = supportCandidates[1];
    const drainers = [CONTROLLED_BY[dm], CONTROLS[dm], PRODUCES[dm]].sort(
      (a, b) => (weights[b] || 0) - (weights[a] || 0)
    );
    gisin = drainers[0];
    reasonKo = `월령 ${monthBranch.ko}월(2.5배)과 지장간 통근 기준 일간 세력이 ${supportScore}점(신약)으로 섬세해, 내 중심축과 자존감을 든든하게 생조하는 ${ELEMENT_KO[yongsin]}(${ELEMENT_HANJA[yongsin]}) 억부용신이 핵심 수호 기운이 돼.`;
  }

  return {
    isStrong,
    supportScore,
    yongsin,
    huisin,
    gisin,
    johooNeeded,
    reasonKo,
  };
}

const YONGSIN_TIMING_PRESCRIPTION = {
  Water: {
    bestWeekday: '수요일',
    bestWindow: '밤 9시~11시',
    secondChoice: '금요일 오후 4시~7시',
    atmosphere: '어둠이 내려앉은 밤, 조명이 은은하고 물 기운이 감도는 조용한 라운지나 바',
    outfit: '블랙 또는 차콜 계열의 군더더기 없는 실루엣',
    energyDesc: '정적이면서도 깊게 스며드는 수(水) 용신 기운이 살아나는 밤 시간대',
  },
  Metal: {
    bestWeekday: '금요일',
    bestWindow: '저녁 7시~9시',
    secondChoice: '수요일 밤 9시~10시 30분',
    atmosphere: '통유리 야경이나 모던한 금속·우드 톤이 정돈된 도심 와인바·카페',
    outfit: '아이보리·실버 포인트가 들어간 미니멀하고 선이 또렷한 착장',
    energyDesc: '단호하고 세련된 금(金) 용신 기운이 선명하게 응집되는 저녁 시간대',
  },
  Wood: {
    bestWeekday: '목요일',
    bestWindow: '오후 6시~8시',
    secondChoice: '일요일 오후 2시~5시',
    atmosphere: '산책로가 이어진 골목 브런치 공간이나 식물이 있는 개방감 있는 테라스',
    outfit: '자연스러운 니트 질감이나 다크 그린·네이비 톤의 부드러운 착장',
    energyDesc: '생동감과 호기심을 깨우는 목(木) 용신 기운이 뻗어 올라오는 초저녁 시간대',
  },
  Fire: {
    bestWeekday: '화요일',
    bestWindow: '오후 7시 30분~9시 30분',
    secondChoice: '토요일 오후 3시~6시',
    atmosphere: '따뜻한 캔들 조명이나 음악과 열기가 적당히 살아 있는 감각적인 다이닝 공간',
    outfit: '버건디나 웜톤 포인트로 시선을 한곳에 모으는 당당한 착장',
    energyDesc: '표현력과 설렘의 온도를 단숨에 끌어올리는 화(火) 용신 기운이 타오르는 시간대',
  },
  Earth: {
    bestWeekday: '토요일',
    bestWindow: '오후 5시~8시',
    secondChoice: '목요일 밤 8시 30분~10시',
    atmosphere: '소란스럽지 않고 좌석 간격이 넓은 프라이빗 다이닝이나 서재형 카페',
    outfit: '베이지·모카·블랙이 어우러진 차분하고 고급스러운 착장',
    energyDesc: '상대의 경계심을 편안하게 무장해제시키는 토(土) 용신 기운이 무르익는 시간대',
  },
};

function scan12MonthsAndDates(chart, gender = 'female') {
  const dayBranch = chart.pillars.day.branch.idx;
  const dayStem = chart.pillars.day.stem;
  const spouseElement = gender === 'male' ? CONTROLS[dayStem.element] : CONTROLLED_BY[dayStem.element];

  // Start window: 2026-12 through 2027-11 (12 months matching live seasonal horizon)
  const monthsSpec = [
    { y: 2026, m: 12, pillar: makePillar(6, 0) }, // 경자
    { y: 2027, m: 1, pillar: makePillar(7, 1) },  // 신축
    { y: 2027, m: 2, pillar: makePillar(8, 2) },  // 임인
    { y: 2027, m: 3, pillar: makePillar(9, 3) },  // 계묘
    { y: 2027, m: 4, pillar: makePillar(0, 4) },  // 갑진
    { y: 2027, m: 5, pillar: makePillar(1, 5) },  // 을사
    { y: 2027, m: 6, pillar: makePillar(2, 6) },  // 병오
    { y: 2027, m: 7, pillar: makePillar(3, 7) },  // 정미
    { y: 2027, m: 8, pillar: makePillar(4, 8) },  // 무신
    { y: 2027, m: 9, pillar: makePillar(5, 9) },  // 기유
    { y: 2027, m: 10, pillar: makePillar(6, 10) }, // 경술
    { y: 2027, m: 11, pillar: makePillar(7, 11) }, // 신해
  ];

  const monthlyFlow = monthsSpec.map((ms) => {
    const mb = ms.pillar.branch.idx;
    const msEl = ms.pillar.stem.element;
    const mbEl = ms.pillar.branch.element;
    let score = 58 + ((dayBranch * 5 + ms.m * 7) % 11);
    let reasonTag = '평온 탐색기';
    const isYukhap = YUKHAP_MAP[dayBranch] === mb;
    const isSamhap = SAMHAP_PARTNERS[dayBranch]?.includes(mb);
    const isChung = CHUNG_MAP[dayBranch] === mb;
    const isWonjin = WONJIN_MAP[dayBranch] === mb;

    if (isYukhap) {
      score += 24;
      reasonTag = '배우자궁 육합 결속';
    } else if (isSamhap) {
      score += 19;
      reasonTag = '배우자궁 삼합 개방';
    }
    if (msEl === spouseElement) {
      score += 11;
      if (!isYukhap && !isSamhap) reasonTag = '인연성 천간 투출';
    }
    if (mbEl === spouseElement) {
      score += 6;
    }
    if (isChung) {
      score -= 26;
      reasonTag = '배우자궁 정면 충(沖)';
    } else if (isWonjin) {
      score -= 12;
      reasonTag = '감정 예민 원진 구간';
    }
    score = Math.max(24, Math.min(97, score));
    return {
      year: ms.y,
      month: ms.m,
      label: `${ms.m}월`,
      pillarKo: ms.pillar.ko,
      pillarHanja: ms.pillar.hanja,
      score,
      isYukhap,
      isSamhap,
      isChung,
      isWonjin,
      reasonTag,
    };
  });

  // Pick peak month in near-term actionable window (prefer 2027-01..2027-06 top scorer, or overall top in 2027)
  const candidates2027 = monthlyFlow.filter((x) => x.year === 2027);
  const peakMonthObj = candidates2027.reduce((best, cur) => (cur.score > best.score ? cur : best), candidates2027[0]);

  // Pick clash danger month (exact Chung month, fallback to lowest score month)
  const clashMonthObj =
    monthlyFlow.find((x) => x.isChung && (x.year > peakMonthObj.year || x.month !== peakMonthObj.month)) ||
    monthlyFlow.reduce((worst, cur) => (cur.score < worst.score ? cur : worst), monthlyFlow[2]);

  // Scan all days inside peakMonthObj to find exact highest-affinity D-Day (Iljin Yukhap/Samhap + Spouse Element + Fri/Sat/Sun bonus)
  const totalDaysPeak = daysInMonth(peakMonthObj.year, peakMonthObj.month);
  let bestDay = 1;
  let bestDayScore = -999;
  let bestDayPillar = getGapjaForGregorianDate(peakMonthObj.year, peakMonthObj.month, 1);

  for (let d = 1; d <= totalDaysPeak; d++) {
    const dp = getGapjaForGregorianDate(peakMonthObj.year, peakMonthObj.month, d);
    const db = dp.branch.idx;
    const wd = new Date(Date.UTC(peakMonthObj.year, peakMonthObj.month - 1, d)).getUTCDay();
    let s = 60;
    if (YUKHAP_MAP[dayBranch] === db) s += 25;
    else if (SAMHAP_PARTNERS[dayBranch]?.includes(db)) s += 19;
    if (dp.stem.element === spouseElement) s += 12;
    if (dp.branch.element === spouseElement) s += 7;
    if (wd === 5 || wd === 6 || wd === 0) s += 5; // 주말·금요일 실제 만남 확률 가중
    if (CHUNG_MAP[dayBranch] === db) s -= 30;
    if (s > bestDayScore) {
      bestDayScore = s;
      bestDay = d;
      bestDayPillar = dp;
    }
  }

  const peakDate = formatYmdKo(peakMonthObj.year, peakMonthObj.month, bestDay);
  const sparkDate = addDaysUtc(peakMonthObj.year, peakMonthObj.month, bestDay, -19);
  const lockDate = addDaysUtc(peakMonthObj.year, peakMonthObj.month, bestDay, 39);

  // Build 5-day Iljin strip around peakDate (-3, -2, -1, 0, +1 or -2..+2)
  const fiveDayStrip = [-2, -1, 0, 1, 2].map((offset) => {
    const info = addDaysUtc(peakMonthObj.year, peakMonthObj.month, bestDay, offset);
    const gp = getGapjaForGregorianDate(info.year, info.month, info.day);
    return {
      slash: info.slash,
      iljinKo: `${gp.ko}일`,
      elementKo: ELEMENT_KO[gp.stem.element],
      isPeak: offset === 0,
    };
  });

  // Build calendar grid metadata for peakMonthObj (for Act 2 blurred calendar with glowing red dot!)
  const firstDow = new Date(Date.UTC(peakMonthObj.year, peakMonthObj.month - 1, 1)).getUTCDay();
  const calendarCells = [];
  for (let i = 0; i < firstDow; i++) calendarCells.push({ empty: true });
  for (let d = 1; d <= totalDaysPeak; d++) {
    calendarCells.push({
      empty: false,
      day: d,
      isPeak: d === bestDay,
    });
  }

  // Exact 12-day-cycle clash dates inside clashMonthObj (where daily branch clashes with user's dayBranch!)
  const totalDaysClash = daysInMonth(clashMonthObj.year, clashMonthObj.month);
  const clashDays = [];
  for (let d = 1; d <= totalDaysClash; d++) {
    const dp = getGapjaForGregorianDate(clashMonthObj.year, clashMonthObj.month, d);
    if (dp.branch.idx === CHUNG_MAP[dayBranch]) {
      clashDays.push(formatYmdKo(clashMonthObj.year, clashMonthObj.month, d));
    }
  }
  // Ensure 3 dates (12-day Earthly Branch cycle produces 2 or 3 hits per month; if 2 hits, add +12 days into early next month)
  while (clashDays.length < 3) {
    const last = clashDays[clashDays.length - 1] || formatYmdKo(clashMonthObj.year, clashMonthObj.month, 3);
    clashDays.push(addDaysUtc(last.year, last.month, last.day, 12));
  }

  return {
    spouseElement,
    monthlyFlow,
    peakMonthObj,
    clashMonthObj,
    peakDate,
    peakDayPillar: bestDayPillar,
    peakDayScore: Math.min(96, Math.max(81, bestDayScore)),
    sparkDate,
    lockDate,
    fiveDayStrip,
    calendarCells,
    clashDates: clashDays.slice(0, 3),
  };
}

function computePillarRelations(pillars) {
  const list = [
    { key: 'year', label: '년', p: pillars.year },
    { key: 'month', label: '월', p: pillars.month },
    { key: 'day', label: '일', p: pillars.day },
    ...(pillars.hour ? [{ key: 'hour', label: '시', p: pillars.hour }] : []),
  ];
  const badges = [
    {
      type: 'ilju',
      left: pillars.day.hanja,
      right: '',
      name: `${pillars.day.ko}일주`,
      desc: `${ELEMENT_KO[pillars.day.stem.element]}(${pillars.day.stem.hanja}) 일간이 ${ELEMENT_KO[pillars.day.branch.element]}(${pillars.day.branch.hanja}) 배우자궁 위에 앉은 고유 일주야.`,
      highlight: '타고난 자기 결이 분명해서 어설픈 호감에는 쉽게 흔들리지 않는 중심축을 만들어 줘.',
    },
  ];

  const db = pillars.day.branch.idx;
  for (const item of list) {
    if (item.key === 'day') continue;
    const ob = item.p.branch.idx;
    if (YUKHAP_MAP[db] === ob && badges.length < 3) {
      badges.push({
        type: 'hap',
        left: item.p.branch.hanja,
        right: pillars.day.branch.hanja,
        name: `${item.p.branch.ko}${pillars.day.branch.ko}육합`,
        desc: `${item.label}지 ${item.p.branch.ko}(${item.p.branch.hanja})와 배우자궁 ${pillars.day.branch.ko}(${pillars.day.branch.hanja})가 자석처럼 단단히 묶인 구조야.`,
        highlight: '한 번 내 사람이라고 인정하면 쉽게 놓지 않는 깊은 결속력과 인연 흡입력을 만들어 줘.',
      });
    } else if (WONJIN_MAP[db] === ob && badges.length < 3) {
      badges.push({
        type: 'wonjin',
        left: item.p.branch.hanja,
        right: pillars.day.branch.hanja,
        name: `${item.p.branch.ko}${pillars.day.branch.ko}원진`,
        desc: `${item.label}지 ${item.p.branch.ko}(${item.p.branch.hanja})와 일지 ${pillars.day.branch.ko}(${pillars.day.branch.hanja}) 사이에 예민한 긴장과 애증이 함께 도는 자리야.`,
        highlight: '상대의 미세한 온도 변화와 거짓 신호를 남들보다 세 배는 먼저 눈치채는 날카로운 촉을 줘.',
      });
    } else if (CHUNG_MAP[db] === ob && badges.length < 3) {
      badges.push({
        type: 'chung',
        left: item.p.branch.hanja,
        right: pillars.day.branch.hanja,
        name: `${item.p.branch.ko}${pillars.day.branch.ko}충`,
        desc: `${item.label}지와 배우자궁이 맞부딪치며 정체된 관계를 깨고 강렬한 스파크를 일으키는 구조야.`,
        highlight: '미지근한 관계는 못 견디고 확실한 설렘과 선명한 태도를 가진 사람만 남기게 해 줘.',
      });
    }
  }

  if (badges.length < 3) {
    const mb = pillars.month.branch;
    badges.push({
      type: 'wol',
      left: pillars.month.stem.hanja,
      right: mb.hanja,
      name: `월주 ${pillars.month.ko} 격국`,
      desc: `사회적 매력과 연애 무드를 결정하는 월주에 ${pillars.month.ko}(${pillars.month.hanja}) 기운이 자리했어.`,
      highlight: '첫인상에서 풍기는 분위기와 실제 가까워졌을 때의 반전 온도 차를 만들어 내는 원천이야.',
    });
  }
  return badges;
}

function computeDaeunCurve(chart, spouseElement) {
  const mStem = chart.pillars.month.stem.idx;
  const mBranch = chart.pillars.month.branch.idx;
  const ages = [1, 11, 21, 31, 41, 51, 61, 71];
  return ages.map((age, i) => {
    const p = makePillar(mStem + i + 1, mBranch + i + 1);
    let score = 56 + ((i * 7 + p.gapjaIdx) % 15);
    if (p.stem.element === spouseElement || p.branch.element === spouseElement) score += 16;
    if (YUKHAP_MAP[chart.pillars.day.branch.idx] === p.branch.idx) score += 14;
    if (SAMHAP_PARTNERS[chart.pillars.day.branch.idx]?.includes(p.branch.idx)) score += 10;
    if (CHUNG_MAP[chart.pillars.day.branch.idx] === p.branch.idx) score -= 9;
    score = Math.max(44, Math.min(96, score));
    return {
      ageLabel: `${age}세`,
      ageStart: age,
      pillarKo: p.ko,
      pillarHanja: p.hanja,
      score,
    };
  });
}

const PARTNER_ARCHETYPE_BY_ELEMENT = {
  Metal: {
    vibeShort: '단정하고 서늘한데 내 앞에선 묵직한 결',
    mbti: 'ISTJ 또는 INTJ 계열',
    heightFemaleTarget: '178cm~182cm 내외',
    heightMaleTarget: '163cm~167cm 내외',
    personality: '빈말을 싫어하고 감정이 흔들려도 약속과 선을 정확히 지키는 원칙주의 성향',
    career: '전문직 · IT 엔지니어링 · 금융 · 연구 · 공공 전략 계열',
    tags: ['날렵한 턱선', '서늘한 눈매', '절제된 말투', '군더더기 없는 셔츠핏', '지적인 긴장감', '묵직한 책임감'],
    faceBody: '각이 깔끔하게 정돈된 갸름한 턱선과 맑고 얇은 눈매를 가졌어. 웃지 않을 때는 다소 차가워 보이지만 시선을 마주칠 때 눈빛의 밀도가 깊고, 화려한 장식보다 핏이 잘 맞는 셔츠나 니트·슬랙스가 유독 잘 어울리는 체형이야.',
    speechHeart: '말수가 많지 않고 낮고 차분한 톤으로 핵심만 짚어 말해. 달콤한 말로 환심을 사기보다 네가 흘려 말한 사소한 일정을 기억해 행동으로 먼저 해결해 주는 사람이라 네 고질적인 불안감을 조용히 잠재워 줄 거야.',
    portraitMood: 'metal',
  },
  Water: {
    vibeShort: '유연하고 다정한데 속을 다 안 보여주는 깊은 결',
    mbti: 'INFJ 또는 ENFJ 계열',
    heightFemaleTarget: '177cm~181cm 내외',
    heightMaleTarget: '162cm~166cm 내외',
    personality: '공감 감도가 높고 상대의 기분을 먼저 읽으면서도 자기 중심은 절대 흐트러지지 않는 외유내강 성향',
    career: '기획 · 브랜딩 · 의료·심리 · 콘텐츠 · 글로벌 비즈니스 계열',
    tags: ['깊은 눈동자', '부드러운 콧날', '낮고 나긋한 음성', '여유 있는 실루엣', '섬세한 관찰력', '흔들림 없는 포용력'],
    faceBody: '선명하면서도 모나지 않은 부드러운 이목구비에 촉촉하고 깊은 눈매가 인상을 지배해. 첫인상은 유하고 세련됐는데 대화할수록 만만하지 않은 깊이가 느껴지는 분위기 미남·미녀형이야.',
    speechHeart: '네 말을 끊지 않고 끝까지 들어준 뒤 가장 정확한 한 문장으로 마음을 짚어주는 화법을 써. 네가 날을 세워도 맞받아 싸우지 않고 여유 있게 감싸 안아 결국 네가 먼저 무장해제되게 만드는 사람이야.',
    portraitMood: 'water',
  },
  Wood: {
    vibeShort: '맑고 반듯한데 추진력이 단단한 성장형 결',
    mbti: 'ENTJ 또는 ENFP 계열',
    heightFemaleTarget: '179cm~184cm 내외',
    heightMaleTarget: '164cm~168cm 내외',
    personality: '솔직하고 뒤끝이 없으며 자기 일에 대한 자부심과 애정 표현이 모두 분명한 직진 성향',
    career: '창업·사업 · 교육 · 건축·디자인 · 미디어 · 법률 계열',
    tags: ['시원한 이마와 눈매', '훤칠한 비율', '솔직한 직구 화법', '깔끔한 캐주얼 수트', '건강한 생동감', '확실한 애정 표현'],
    faceBody: '이목구비 선이 시원하고 비율이 곧게 뻗어 멀리서도 눈에 띄는 훤칠한 인상이야. 표정이 투명하고 웃을 때 인상이 확 풀려서 주변 사람들에게 호감을 쉽게 얻는 타입이지.',
    speechHeart: '밀당이나 떠보기 없이 좋으면 좋다, 보고 싶으면 보고 싶다고 투명하게 표현해. 네가 혼자 시나리오를 쓰며 의심할 틈 자체를 주지 않고 관계를 건강한 양지로 끌어올려 줄 사람이야.',
    portraitMood: 'wood',
  },
  Fire: {
    vibeShort: '화려한 존재감 뒤에 의외의 순정을 숨긴 결',
    mbti: 'ENTP 또는 ESFJ 계열',
    heightFemaleTarget: '177cm~181cm 내외',
    heightMaleTarget: '162cm~166cm 내외',
    personality: '센스와 유머로 좌중을 리드하지만 내 사람에게만큼은 자존심을 내려놓고 몰입하는 열정 성향',
    career: '크리에이티브 디렉팅 · 마케팅 · 방송·예술 · 세일즈 전략 · 스타트업 계열',
    tags: ['선명한 눈빛', '매력적인 입매', '센스 있는 티키타카', '트렌디한 스타일링', '강한 첫인상', '내 사람 한정 직진'],
    faceBody: '눈빛과 입매가 또렷해 가만히 있어도 시선을 끄는 화려한 온기가 있어. 세련된 스타일링 감각을 타고났고 첫 만남 3분 안에 분위기를 주도하는 에너지가 분명한 사람이야.',
    speechHeart: '대화의 템포가 빠르고 재치 있어서 같이 있으면 시간 가는 줄 모르게 만들어. 밖에서는 인기가 많아 보여도 일단 너에게 꽂히면 주변 여지를 스스로 싹 정리하고 확신을 주는 타입이야.',
    portraitMood: 'fire',
  },
  Earth: {
    vibeShort: '느긋하고 듬직해서 곁에 있으면 호흡이 편해지는 결',
    mbti: 'ISFJ 또는 ESTJ 계열',
    heightFemaleTarget: '178cm~182cm 내외',
    heightMaleTarget: '163cm~167cm 내외',
    personality: '감정 기복이 거의 없고 한 번 마음먹은 인연은 끝까지 책임지며 울타리가 되어주는 안정 성향',
    career: '부동산·자산운용 · 대기업 관리 · 공학 · 의료 · 안정적 사업 계열',
    tags: ['안정감 있는 골격', '온화한 눈매', '신뢰감 있는 중저음', '클래식한 착장', '기복 없는 태도', '단단한 생활력'],
    faceBody: '어깨선과 골격이 탄탄하고 눈매가 깊고 차분해서 첫인상부터 믿음직스러운 기품이 흘러. 유행을 타는 화려함보다 시간이 갈수록 질리지 않는 클래식한 매력을 가진 얼굴이야.',
    speechHeart: '감정이 격해지는 순간에도 목소리 톤을 높이지 않고 차분하게 문제를 정리해. 네가 예민해져서 날을 세울 때도 흔들리지 않고 제자리를 지켜 결국 네가 가장 깊은 안도감을 느끼게 해 줄 짝이야.',
    portraitMood: 'earth',
  },
};

const MEETING_ROUTE_BY_BRANCH_GROUP = {
  0: { short: '새 모임 · 취미·온라인·처음 가는 자리', detail: '기존 인맥의 반복이 아니라 평소 안 가던 취미 클래스, 프라이빗 소모임, 혹은 관심사 기반 온라인 커뮤니티에서 오프라인으로 이어지는 낯선 자리' },
  1: { short: '지인 건너 소개 · 검증된 프라이빗 모임', detail: '가까운 친구 한 다리 건너 연결되는 저녁 자리나 업무·프로젝트 지인이 자연스럽게 합석시킨 소규모 모임' },
  2: { short: '이동·출장·새로운 공간 · 세미나·전시', detail: '일상 동선을 벗어난 전시·강연·비즈니스 미팅이나 여행·이동 중 처음 들른 감각적인 라운지·카페 공간' },
};

export function buildSeraNoirReport(input = {}) {
  const nameRaw = input.name || '김서윤';
  const gender = input.gender === 'male' ? 'male' : 'female';
  const rawYear = Number(input.year) || 1996;
  const rawMonth = Number(input.month) || 9;
  const rawDay = Number(input.day) || 14;
  const isLunarInput =
    input.calendarType === 'lunar' ||
    input.calendar === 'lunar' ||
    input.calendarType === 'lunar_leap' ||
    input.calendar === 'lunar_leap';
  const calendarType = isLunarInput ? 'lunar' : 'solar';
  const isLeapMonth = Boolean(
    input.isLeapMonth ||
      input.leapMonth ||
      input.calendarType === 'lunar_leap' ||
      input.calendar === 'lunar_leap'
  );
  const resolvedSolar = isLunarInput
    ? convertLunarToSolarKst(rawYear, rawMonth, rawDay, isLeapMonth)
    : { year: rawYear, month: rawMonth, day: rawDay };
  const year = resolvedSolar.year;
  const month = resolvedSolar.month;
  const day = resolvedSolar.day;
  const resolvedSolarDate = `${year}.${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}`;

  const birthTimeKnown = input.birthTimeKnown !== false;
  const hour = birthTimeKnown ? (Number.isFinite(Number(input.hour)) ? Number(input.hour) : 19) : 12;
  const minute = birthTimeKnown ? (Number.isFinite(Number(input.minute)) ? Number(input.minute) : 30) : 0;
  const status = input.status || '썸타는 중'; // 솔로 | 썸타는 중 | 연애 중 | 부부예요 | 얼마 전에 헤어졌어요
  const primaryTopic = input.primaryTopic || '다음 연애 시기';
  const occupation = input.occupation || '직장인이에요';
  const userQuestion = String(input.userQuestion || '').trim();
  const contact = String(input.contact || 'seoyun@example.com').trim();

  const voc = parseKoreanVocative(nameRaw);
  const chart = calculateSaju({ year, month, day, hour, minute, birthTimeKnown, cityKey: 'SEOUL' });
  const rawElementCounts = computeRawElementCounts(chart);
  const pcts = computeElementPercentages(rawElementCounts);
  const weightedElements = computeWeightedElements(chart);
  const yinYangProfile = computeYinYangProfile(chart);
  const sajuDetail = buildSajuDetail(chart);
  const yongsinProfile = determineYongsinProfile(chart, weightedElements, rawElementCounts);
  const timing = scan12MonthsAndDates(chart, gender);
  const pillarBadges = computePillarRelations(chart.pillars);
  const daeunCurve = computeDaeunCurve(chart, timing.spouseElement);

  const dm = chart.pillars.day.stem;
  const db = chart.pillars.day.branch;
  const mp = chart.pillars.month;
  const yp = chart.pillars.year;
  const hp = chart.pillars.hour;

  const dayBranchTenGod = getBranchTenGod(dm, db.idx);
  const monthStemTenGod = getTenGod(dm, mp.stem);
  const surnameClue = ELEMENT_SURNAME_CLUES[timing.spouseElement];
  const partnerSpec = PARTNER_ARCHETYPE_BY_ELEMENT[timing.spouseElement];
  const routeSpec = MEETING_ROUTE_BY_BRANCH_GROUP[db.idx % 3];
  const yongsinRx = YONGSIN_TIMING_PRESCRIPTION[yongsinProfile.yongsin];

  // Deterministic consistent quantitative metrics across all 13 chapters
  const seed = chart.pillars.day.gapjaIdx * 13 + chart.pillars.month.gapjaIdx * 7 + day;
  const charmTotal = Math.max(82, Math.min(96, chart.dohwasal.score >= 78 ? chart.dohwasal.score : 82 + (seed % 11)));
  const topPercent = Math.max(3, Math.min(12, 100 - charmTotal));
  const charmAxes = {
    firstImpression: Math.max(78, Math.min(96, charmTotal + ((seed % 7) - 2))),
    vibe: Math.max(76, Math.min(95, charmTotal - 3 + (seed % 6))),
    conversation: Math.max(79, Math.min(96, charmTotal - 1 + ((seed >> 1) % 6))),
    magnetism: Math.max(88, Math.min(98, charmTotal + 6 + (seed % 4))),
  };

  const tendencyAxes = {
    attachment: 56 + (seed % 17),
    expression: 54 + ((seed * 3) % 19),
    guard: 87 + (seed % 9), // 높은 경계심 핵심 진단 축 (87~95)
    trust: 58 + ((seed * 5) % 15),
    passion: 81 + (seed % 12), // 확신 후 높은 몰입도 (81~92)
    patience: 51 + ((seed * 7) % 16),
  };

  const currentAge = Math.max(19, 2027 - year + 1);
  const activeDaeun = daeunCurve.reduce((acc, cur) => (currentAge >= cur.ageStart ? cur : acc), daeunCurve[2]);

  // Status-aware narrative adapter (fixes Yongyong's status mismatch!)
  const isCoupled = status === '연애 중' || status === '부부예요';
  const isReunion = status === '얼마 전에 헤어졌어요';
  const isSituationship = status === '썸타는 중';

  const statusHookLabel = isCoupled
    ? '지금 관계의 판이 완전히 새로 굳어지는 날'
    : isReunion
      ? '끊어진 감정의 기류가 다시 맞물리거나 새 판이 열리는 날'
      : isSituationship
        ? '애매한 썸의 주도권이 네 손으로 넘어와 확정되는 날'
        : '네 다음 진짜 연애가 시작되는 날';

  const statusContextSentence = isCoupled
    ? `지금 ${status}인 상태에서도 네 완벽주의적인 기준 때문에 상대가 정말 내 평생의 울타리가 맞는지 속으로 끊임없이 저울질하고 있구나.`
    : isReunion
      ? '얼마 전 이별을 겪으면서도 네가 유독 지쳤던 건 상대에게 다 퍼주다가도 마지막 순간 네 높은 방어벽 뒤에 혼자 숨어버렸기 때문이야.'
      : isSituationship
        ? '지금 썸타는 중에도 상대의 작은 연락 템포 하나에 속으로 점수를 매기고 거리감을 재느라 마음을 100% 풀지 못하고 있구나.'
        : '지금 혼자이면서도 아무나 만나기 싫어 철벽을 치고 있는 건 외로움보다 어설픈 감정 소모를 더 극도로 싫어하는 네 명식 탓이야.';

  // 4-Pillar display blocks (Right-to-Left traditional or Hour/Day/Month/Year)
  const fourPillarsTable = [
    hp
      ? {
          slot: '시주',
          shortSlot: '시',
          chessRole: '폰 · 말년과 은밀한 본심',
          stemKo: hp.stem.ko,
          stemHanja: hp.stem.hanja,
          stemElKo: ELEMENT_KO[hp.stem.element],
          stemPolarityKo: sajuDetail.hour.stemPolarityKo,
          stemColor: ELEMENT_COLOR_CLASS[hp.stem.element],
          stemTenGod: sajuDetail.hour.stemTenGod,
          branchKo: hp.branch.ko,
          branchHanja: hp.branch.hanja,
          branchElKo: ELEMENT_KO[hp.branch.element],
          branchPolarityKo: sajuDetail.hour.branchPolarityKo,
          branchColor: ELEMENT_COLOR_CLASS[hp.branch.element],
          branchTenGod: sajuDetail.hour.branchTenGod,
          hiddenStemsKo: sajuDetail.hour.hiddenStemsKo,
          twelveStage: sajuDetail.hour.twelveStage,
        }
      : {
          slot: '시주',
          shortSlot: '시',
          chessRole: '폰 · 생시 미상 보정',
          stemKo: '미상',
          stemHanja: '?',
          stemElKo: '보정',
          stemPolarityKo: '미상',
          stemColor: 'metal',
          stemTenGod: '삼주판독',
          branchKo: '미상',
          branchHanja: '?',
          branchElKo: '보정',
          branchPolarityKo: '미상',
          branchColor: 'metal',
          branchTenGod: '일지중심',
          hiddenStemsKo: [],
          twelveStage: '미상',
        },
    {
      slot: '일주',
      shortSlot: '일',
      chessRole: '퀸 · 나 자신과 배우자궁',
      isCore: true,
      stemKo: chart.pillars.day.stem.ko,
      stemHanja: chart.pillars.day.stem.hanja,
      stemElKo: ELEMENT_KO[chart.pillars.day.stem.element],
      stemPolarityKo: sajuDetail.day.stemPolarityKo,
      stemColor: ELEMENT_COLOR_CLASS[chart.pillars.day.stem.element],
      stemTenGod: '일간(나)',
      branchKo: db.ko,
      branchHanja: db.hanja,
      branchElKo: ELEMENT_KO[db.element],
      branchPolarityKo: sajuDetail.day.branchPolarityKo,
      branchColor: ELEMENT_COLOR_CLASS[db.element],
      branchTenGod: dayBranchTenGod,
      hiddenStemsKo: sajuDetail.day.hiddenStemsKo,
      twelveStage: sajuDetail.day.twelveStage,
    },
    {
      slot: '월주',
      shortSlot: '월',
      chessRole: '나이트 · 연애 무드와 매력 무기',
      stemKo: mp.stem.ko,
      stemHanja: mp.stem.hanja,
      stemElKo: ELEMENT_KO[mp.stem.element],
      stemPolarityKo: sajuDetail.month.stemPolarityKo,
      stemColor: ELEMENT_COLOR_CLASS[mp.stem.element],
      stemTenGod: monthStemTenGod,
      branchKo: mp.branch.ko,
      branchHanja: mp.branch.hanja,
      branchElKo: ELEMENT_KO[mp.branch.element],
      branchPolarityKo: sajuDetail.month.branchPolarityKo,
      branchColor: ELEMENT_COLOR_CLASS[mp.branch.element],
      branchTenGod: sajuDetail.month.branchTenGod,
      hiddenStemsKo: sajuDetail.month.hiddenStemsKo,
      twelveStage: sajuDetail.month.twelveStage,
    },
    {
      slot: '연주',
      shortSlot: '년',
      chessRole: '룩 · 첫인상과 타고난 배경',
      stemKo: yp.stem.ko,
      stemHanja: yp.stem.hanja,
      stemElKo: ELEMENT_KO[yp.stem.element],
      stemPolarityKo: sajuDetail.year.stemPolarityKo,
      stemColor: ELEMENT_COLOR_CLASS[yp.stem.element],
      stemTenGod: sajuDetail.year.stemTenGod,
      branchKo: yp.branch.ko,
      branchHanja: yp.branch.hanja,
      branchElKo: ELEMENT_KO[yp.branch.element],
      branchPolarityKo: sajuDetail.year.branchPolarityKo,
      branchColor: ELEMENT_COLOR_CLASS[yp.branch.element],
      branchTenGod: sajuDetail.year.branchTenGod,
      hiddenStemsKo: sajuDetail.year.hiddenStemsKo,
      twelveStage: sajuDetail.year.twelveStage,
    },
  ];

  // Free Teaser (4-Act Webtoon + Pinpoint Blur Architecture)
  const freeTeaser = {
    openingHook: {
      line1: `${voc.casualCall} 보니까,`,
      blurMonth: `${timing.peakDate.month}`,
      blurDay: `${timing.peakDate.day}`,
      line3: isCoupled ? '관계 판이 완전히 굳어지겠네' : isReunion ? '인연의 불씨가 다시 붙겠네' : '연애 시작하겠네',
      subLabel: statusHookLabel,
    },
    act1Person: {
      narration: isCoupled
        ? `오호...\n네 배우자궁에 진짜로 남을 결,\n겉으로 보이던 모습보다\n훨씬 단단한 사람이야.`
        : `오호...\n너의 다음 인연,\n그동안 너를 지치게 했던 사람들과\n결부터가 완전히 달라.`,
      bubble1: '이런 사람이야.\n네 옆에 설 사람.',
      clues: {
        vibeFree: partnerSpec.vibeShort,
        personalityBlur: partnerSpec.personality,
        routeBlur: routeSpec.short,
        surnameFree: ['en', 'id', 'ms', 'ja'].includes(String(input.locale || '').toLowerCase())
          ? surnameClue.globalInitials
          : surnameClue.previewSingle,
        partnerInitialGlobal: surnameClue.globalInitials,
      },
      summary: '이 사람은 네가 불안해서 먼저 연락을 확인하게 만들지 않아. 오히려 네 날 선 경계심을 조용히 내려놓게 만들고 원래의 당당한 네 모습으로 되돌려 놓는 결이야.',
      bubble2Left: '사람 결까지 봤는데',
      bubble2Right: '정확히 몇 월 며칠\n어디서 맞물리는지\n궁금하지 않아?',
    },
    act2Timing: {
      headline: isCoupled
        ? '너희 관계의 확신,\n무조건 이 날 판가름 나.'
        : '너 무조건 이 날\n그 사람과 맞물리게 돼 있어.',
      monthTitle: `${timing.peakDate.month}월`,
      calendarCells: timing.calendarCells,
      bubbleLeft: '날짜만\n찍어주고\n끝낼 리 없잖아.',
      bubbleRight: '마주치는 자리와\n첫 신호까지\n다 짚어줄게.',
      blurredSpotPreview: routeSpec.short,
    },
    act3Crisis: {
      headline: `${voc.casualCall}, 근데 하나는\n미리 경고할게.`,
      cardTitle: `${voc.short}을 예민하게 흔들 충(沖)의 파동`,
      blurClashMonth: `${timing.clashMonthObj.month}`,
      freeExplanation: `네 명식 볼게. 네 일지 ${db.ko}(${db.hanja}) 자리가 바로 배우자궁, 인연이 앉는 자리야. 그런데 저 달에 거기로 정면 충(沖)이 치고 들어와. 앉으려던 인연의 의자를 통째로 흔드는 기운이라, 하필 운이 열린 직후에 네 경계심(${tendencyAxes.guard}점)이 폭발해 버려.`,
      dangers: [
        { text: '답장 템포가 조금만 늦어져도 속으로 먼저 감점하고 몰아붙이는 것', blurTag: `${timing.clashDates[0].monthDay} 전후` },
        { text: '상처받기 싫어서 확신 없는 척 네가 먼저 차갑게 선 그어버리는 것', blurTag: `${timing.clashDates[1].monthDay} 전후` },
        { text: '어차피 다 똑같다며 혼자 결론 내리고 연락을 끊어버리는 것', blurTag: `${timing.clashDates[2].monthDay} 전후` },
      ],
      bubbleWarn1Prefix: '네가',
      bubbleWarn1Blur: `${timing.clashMonthObj.month}월 첫째 주`,
      bubbleWarn1Suffix: '에 날 세우면,\n그 사람 놓쳐.',
      bubbleWarn2Prefix: '그 판 깨지면\n앞으로',
      bubbleWarn2Blur: ['1년 8개월', '2년 1개월', '2년 4개월', '2년 7개월', '1년 11개월'][seed % 5],
      bubbleWarn2Suffix: '은\n제대로 된 사람 못 만나.',
    },
    act4Strategy: {
      rescueHeadline: '그러니까 겁먹지 마.\n내가 날짜부터 공략법까지\n전부 네 손에 쥐여줄게.',
      charmBlurTopPct: `${topPercent}`,
      charmBars: [
        { label: '첫인상', pct: charmAxes.firstImpression },
        { label: '분위기', pct: charmAxes.vibe },
        { label: '대화력', pct: charmAxes.conversation },
        { label: '치명적 끌림', pct: charmAxes.magnetism },
      ],
      egoStroke: '이 점수면 너는 연애를 못 하는 게 아니라, 네 성에 안 차서 매력을 아껴두고 안 썼던 거야.',
      lockedStrategies: [
        { title: '상대가 너한테 무너지는 결정적 급소', previewBlur: '월주 상관의 반전 직구와 단둘이 있을 때의 온도 차' },
        { title: '네 매력이 최고조로 터지는 시간과 착장', previewBlur: `${yongsinRx.bestWeekday} ${yongsinRx.bestWindow} 블랙 톤 라운지` },
        { title: '먼저 연락 던져야 하는 정확한 요일과 시간대', previewBlur: `${yongsinRx.bestWeekday} ${yongsinRx.bestWindow} 짧은 물음표 한 줄` },
      ],
    },
  };

  // Chapter 13 User Question Resolution (with anti-gibberish cold-reading defense!)
  const isMeaningfulQuestion = userQuestion.length >= 4 && /[가-힣a-zA-Z]{2,}/.test(userQuestion) && !/^[a-zA-Zㄱ-ㅎㅏ-ㅣ]{1,5}$/.test(userQuestion);
  const ch13AnswerParagraphs = isMeaningfulQuestion
    ? [
        `네가 남겨준 "${userQuestion}"라는 고민의 핵심을 네 명식 일지 ${db.ko}(${db.hanja}) ${dayBranchTenGod}과 대조해 봤어.`,
        `[HIGHLIGHT]결론부터 말하면 네가 지금 이 질문을 던진 건 마음이 약해서가 아니라, 헛된 감정 소모를 절대 용납하지 않는 네 배우자궁의 높은 기준이 작동하고 있기 때문이야.[/HIGHLIGHT]`,
        `${dm.ko}${ELEMENT_KO[dm.element]}(${dm.hanja}) 일간인 너는 겉으로는 유연하게 맞춰주는 듯 보여도 속으로는 상대의 말과 행동이 일치하는지 매 순간 정밀하게 채점하고 있어.`,
        `조급하게 네 패를 먼저 다 까보이며 확답을 독촉하지 마. ${timing.peakDate.koFull} 전후로 판의 주도권은 자연스럽게 네 쪽으로 기울게 되어 있어.`,
      ]
    : [
        userQuestion
          ? `네가 입력한 질문("${userQuestion}")은 짧은 기호처럼 적혀 들어왔지만, 네 명식을 펼쳐보면 지금 네가 진짜 확인받고 싶어 하는 본질은 숨길 수가 없지.`
          : `질문 칸을 비워둔 채 넘어왔지만, 네 명식의 경계 지수 ${tendencyAxes.guard}점을 보면 머릿속에 맴도는 질문은 이미 하나로 정해져 있어.`,
        `[HIGHLIGHT]지금 네 마음을 쓰는 이 흐름이 과연 확신을 걸 만한 진짜 인연인지, 또 나 혼자 지치는 판은 아닌지 그게 제일 알고 싶은 거잖아.[/HIGHLIGHT]`,
        `네 일지 ${db.ko}(${db.hanja}) ${dayBranchTenGod}은 어설픈 사람을 절대 네 안방에 들이지 않는 서릿발 같은 감별사야. 지금까지 안 풀렸던 건 네 매력이 부족해서가 아니라 네 명식이 가짜를 걸러냈기 때문이야.`,
        `사주는 상대를 감시하는 도구가 아니라 네가 언제 패를 던져야 이기는지 알려주는 시간표야. 내가 찍어준 타이밍만 정확히 밟아.`,
      ];

  // Full 13 Chapters + Epilogue (exact 4-Part + 13-Chapter + Closing Letter structure)
  const chapters = [
    {
      num: 1,
      partLabel: '제 1 부 · 문이 열리는 때',
      title: '세라가 본 너',
      artKey: 'closeup_gaze',
      openingQuote: `"${voc.short}, 네 배우자궁에 서린 ${dayBranchTenGod}의 결은 헛된 인연을 쳐내고 진짜 짝만 남기는 눈이야."`,
      cards: [
        {
          type: 'prose',
          title: '네 명식, 인연이 앉는 자리',
          paragraphs: [
            `${voc.short}, 네 명식에서 사랑의 기준과 배우자 복을 쥐고 있는 핵심 글자는 일지 ${db.ko}${ELEMENT_KO[db.element]}(${db.hanja})에 자리한 ${dayBranchTenGod}이야.`,
            `[HIGHLIGHT]배우자궁인 일지 ${db.ko}(${db.hanja})에 자기 색채가 뚜렷한 기운이 묵직하게 박혀 있으니, 너는 아무리 외로워도 내 기준에 못 미치는 사람에겐 절대 마음을 안 열어.[/HIGHLIGHT] [EVIDENCE:근거 1]`,
            `${dm.ko}${ELEMENT_KO[dm.element]}(${dm.hanja}) 일간인 너는 겉으로는 세련되고 부드럽게 웃어넘겨도, 속으로는 꺾이지 않는 자존심과 분명한 선을 품고 있어.`,
            `네가 가장 원하면서도 쉽게 만나지 못했던 '감정 기복 없이 내 속도를 버텨줄 듬직한 사람', 그 기준이 네 명식에서는 틀린 게 아니라 정답이야.`,
          ],
        },
        {
          type: 'pillars_widget',
          title: '네 명식 한눈에',
          pillars: fourPillarsTable,
          badges: pillarBadges,
        },
        {
          type: 'elements_donut',
          title: '네 다섯 기운',
          subtitle: '네 명식에 담긴 목·화·토·금·수 오행 밀도와 음양 균형이야. 각 기운을 눌러 봐.',
          percentages: pcts,
          rawCounts: rawElementCounts,
          weightedElements,
          yinYangProfile,
          yongsinKo: ELEMENT_KO[yongsinProfile.yongsin],
          huisinKo: ELEMENT_KO[yongsinProfile.huisin],
          gisinKo: ELEMENT_KO[yongsinProfile.gisin],
          yongsinReasonKo: yongsinProfile.reasonKo,
        },
        {
          type: 'prose',
          title: '네가 사랑에 빠지는 방식',
          paragraphs: [
            `너는 상대가 아무리 화려한 말로 다가와도 그 사람의 말과 행동이 끝까지 일치하는지부터 조용히 검증하려 들어.`,
            `경계 지수가 ${tendencyAxes.guard}점으로 아주 높아서, 마음의 빗장을 완전히 풀기 전까지는 우아한 거리감을 유지한 채 상대를 관찰하지.`,
            `[HIGHLIGHT]상대가 조금이라도 애매하게 굴거나 확신을 미루면 상처받기 전에 네가 먼저 차갑게 돌아서서 문을 잠가버리는 편이야.[/HIGHLIGHT]`,
            `하지만 일단 내 사람이라는 검증이 끝나면 열정 ${tendencyAxes.passion}점답게 누구보다 깊고 진지하게 관계를 끌고 가는 반전의 순정을 갖고 있어.`,
          ],
        },
      ],
      closingQuote: `"네 높은 경계심은 흠이 아니라 너를 지키는 갑옷이야. 이제 그 문을 열 정확한 날짜만 알면 돼."`,
    },
    {
      num: 2,
      partLabel: '제 1 부 · 문이 열리는 때',
      title: '문이 열리는 때',
      artKey: 'hero_match',
      openingQuote: `"${voc.short}, ${timing.peakDate.koShort} 네 배우자궁의 잠긴 빗장이 정면으로 풀린다."`,
      cards: [
        {
          type: 'prose',
          title: '앞으로 1년, 인연의 문이 열리는 달',
          paragraphs: [
            `${voc.short}, 네 연애운을 실질적으로 움직이는 인연 오행인 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]}) 기운이 언제 네 배우자궁 ${db.ko}(${db.hanja})와 맞물리는지 월별로 전부 대조했어.`,
            `[HIGHLIGHT]가장 강력한 인연 피크는 ${timing.peakMonthObj.year}년 ${timing.peakMonthObj.month}월(${timing.peakMonthObj.pillarKo}월)로, 월운과 일진이 네 배우자궁을 감싸 안으며 경계심을 자연스럽게 녹이는 시기야.[/HIGHLIGHT]`,
            `이 달에는 평소라면 그냥 스쳐 보냈을 자리에서도 이상하리만큼 시선이 꽂히고 대화가 막힘없이 이어지는 물리적 인력이 작동해.`,
            `${isCoupled ? '현재 만나고 있는 사람과 미래에 대한 확신과 약속이 단단히 재정립되는 결정적 변곡점이기도 해.' : '단순히 가벼운 호감으로 끝나는 게 아니라 네 까다로운 기준을 통과할 무게감 있는 사람이 정면으로 들어오는 때야.'}`,
          ],
        },
        {
          type: 'monthly_chart',
          title: '앞으로 12개월 연애 흐름',
          subtitle: '인연 십성이 네 배우자궁을 깨우는 월별 수치야. 각 달의 점을 눌러 확인해 봐.',
          months: timing.monthlyFlow,
        },
        {
          type: 'prose',
          title: '왜 하필 이 달인지',
          paragraphs: [
            `${timing.peakMonthObj.month}월 ${timing.peakMonthObj.pillarKo}(${timing.peakMonthObj.pillarHanja})월이 최고점으로 찍히는 이유는 네 명식이 기다리던 인연 기운과 합(合)의 파동이 정확히 겹치기 때문이야.`,
            `[HIGHLIGHT]운의 지지가 네 배우자궁 일지 ${db.ko}(${db.hanja})를 부드럽게 결속시켜 굳게 닫혀 있던 방어막을 안에서부터 열어젖히는 작용을 일으켜.[/HIGHLIGHT]`,
            `이 시기에는 평소의 포커페이스를 고집하기보다 네 월주 ${monthStemTenGod}의 감각적인 대화를 한 박자 먼저 꺼내 놓을수록 판이 빠르게 네 쪽으로 넘어와.`,
          ],
        },
        {
          type: 'dday_trio',
          eyebrow: '세라가 찍은 날',
          headline: timing.peakDate.koFull,
          subtitle: '배우자궁과 인연의 십성이 가장 강하게 교차하는 세 단계 날짜야.',
          items: [
            { stage: '스치는 날', date: timing.sparkDate.monthDay, desc: `${timing.sparkDate.iso} · 첫 시그널과 묘한 기류 변화가 먼저 감지되는 날이야.` },
            { stage: '시작되는 날', date: timing.peakDate.koShort, desc: `${timing.peakDate.iso} ${timing.peakDate.weekday} ${timing.peakDayPillar.ko}(${timing.peakDayPillar.hanja}) (${timing.peakDayScore}점) · 강한 끌림으로 실제 관계의 문이 열리는 핵심 디데이야.`, isMain: true },
            { stage: '굳어지는 날', date: timing.lockDate.koShort, desc: `${timing.lockDate.iso} · 두 사람 사이의 확신과 관계의 온도가 단단하게 자리 잡는 날이야.` },
          ],
        },
        {
          type: 'iljin_strip',
          title: '그날, 네가 있어야 할 자리',
          strip: timing.fiveDayStrip,
          paragraphs: [
            `핵심 디데이인 ${timing.peakDate.koFull}은 일진 ${timing.peakDayPillar.ko}(${timing.peakDayPillar.hanja})의 기운이 네 배우자궁과 정교하게 공명하는 날이야.`,
            `[HIGHLIGHT]만나는 경로는 '${routeSpec.short}' 범주로, 늘 가던 익숙한 공간보다 새로운 공기가 흐르는 자리에서 첫 눈맞춤이 이뤄질 가능성이 가장 높아.[/HIGHLIGHT]`,
            `상대의 성씨 초성은 ${surnameClue.initials} (예: ${surnameClue.examples}) 흐름에 강하게 걸려 있고, 과장되지 않은 단정한 태도로 네 시선을 단번에 붙잡게 돼.`,
            `${timing.sparkDate.monthDay} 무렵부터 들어오는 새로운 약속이나 모임 제안은 귀찮더라도 거절하지 말고 가볍게 발을 들여놓아 봐.`,
          ],
        },
      ],
      closingQuote: `"망설이다 방 안에만 있지 마. ${timing.peakDate.koShort}, 그 자리에서 눈이 마주쳐야 네 판이 시작된다."`,
    },
    {
      num: 3,
      partLabel: '제 1 부 · 문이 열리는 때',
      title: '네 평생 연애운의 모양',
      artKey: 'chessboard',
      openingQuote: `"${voc.short}, 네 10년 대운은 가벼운 스침을 걷어내고 배우자궁에 진짜 내 편을 안착시키는 흐름이야."`,
      cards: [
        {
          type: 'prose',
          title: '대운으로 보는 연애 계절',
          paragraphs: [
            `${voc.short}, 10년마다 옷을 갈아입는 대운의 큰 계절 속에서 지금 너는 ${activeDaeun.ageLabel}부터 시작된 ${activeDaeun.pillarKo}(${activeDaeun.pillarHanja}) 대운 구간을 지나고 있어.`,
            `[HIGHLIGHT]이 대운은 스쳐 가는 불장난 같은 인연을 자연스럽게 걸러내고, 네 현실과 감정을 함께 버텨줄 무게감 있는 사람을 배우자궁 안으로 끌어들이는 계절이야.[/HIGHLIGHT]`,
            `인연 십성인 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]}) 기운이 일간 ${dm.ko}(${dm.hanja}) 곁에서 조급함 없이 단단하게 뿌리를 내리도록 판을 받쳐주고 있어. [EVIDENCE:근거 2]`,
            `어릴 때 겪었던 소모적인 감정 줄다리기와는 결이 다른, 훨씬 안정적이고 성숙한 관계로 진입하는 길목에 서 있다는 뜻이야.`,
          ],
        },
        {
          type: 'daeun_chart',
          title: '평생 연애운 흐름',
          subtitle: '10년 대운 단위로 배우자궁과 인연성의 결속력이 변하는 궤적이야. 각 나이를 눌러 봐.',
          decades: daeunCurve,
          currentAgeStart: activeDaeun.ageStart,
        },
        {
          type: 'prose',
          title: '지금 네가 서 있는 지점',
          paragraphs: [
            `[HIGHLIGHT]너는 지금 ${activeDaeun.pillarKo} 대운의 상승 능선을 타고 있어서, 나이가 들수록 오히려 인연의 급과 배우자운의 안정감이 훨씬 좋아지는 구조를 갖고 있어.[/HIGHLIGHT]`,
            `30대와 40대 대운으로 넘어갈수록 내 명식의 용신(${ELEMENT_KO[yongsinProfile.yongsin]})과 인연성이 조화를 이뤄 관계에서 네가 주도권과 존중을 동시에 쥐게 돼.`,
            `지나간 인연에서 겪은 피로감 때문에 '나는 연애운이 없나 봐'라고 자책할 필요가 전혀 없어. 지금 열리는 길목에서 제대로 된 한 사람만 정확히 고르면 돼.`,
          ],
        },
      ],
      closingQuote: `"대운이 네 배우자궁을 든든하게 받치고 있으니, 지나간 오답에 미련 두지 말고 다가올 정답을 맞이해."`,
      triggerMidFeedback: true,
    },
    {
      num: 4,
      partLabel: '제 2 부 · 네 앞에 설 얼굴',
      title: '네 앞에 설 얼굴',
      artKey: 'mirror_silhouette',
      openingQuote: `"${voc.short}, 네 짝은 겉으론 서늘한 칼날 같아 보여도 네 앞에서는 가장 단단한 바위가 되는 사람이야."`,
      cards: [
        {
          type: 'partner_portrait',
          title: '세라가 그린 네 짝의 관상',
          subtitle: '배우자궁 일지와 인연 십성의 오행 밀도로 복원한 그 사람의 인상이야.',
          genderBadge: gender === 'male' ? '여성' : '남성',
          ageBadge: currentAge <= 26 ? '20대 중후반' : currentAge <= 33 ? '20대 후반~30대 초반' : '30대 중후반',
          portraitMood: partnerSpec.portraitMood,
          intro: `${voc.short}, 네 배우자궁 ${db.ko}(${db.hanja})의 정돈된 기운과 인연 오행 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]})의 결을 그대로 머금은 사람이야. 첫인상은 선이 깔끔하고 만만치 않아 보이지만, 눈을 맞추고 대화하면 기품과 여유가 느껴지지.`,
          specs: [
            { label: 'MBTI', value: partnerSpec.mbti },
            { label: '키 · 체형', value: gender === 'male' ? partnerSpec.heightMaleTarget : partnerSpec.heightFemaleTarget },
            { label: '성격의 결', value: partnerSpec.personality },
            { label: '직업 계열', value: partnerSpec.career },
          ],
          tags: partnerSpec.tags,
        },
        {
          type: 'prose',
          title: '얼굴형과 분위기',
          paragraphs: [
            `${voc.short}, 네 짝의 이목구비는 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]}) 오행 특유의 정제된 밀도를 닮아 흐릿하지 않고 선이 분명해.`,
            `[HIGHLIGHT]${partnerSpec.faceBody}[/HIGHLIGHT]`,
            `과하게 꾸민 티를 내기보다 셔츠 소매나 시계, 신발 끝처럼 사소한 디테일이 깔끔하게 관리되어 있어 네 까다로운 심미안을 단번에 통과할 거야.`,
          ],
        },
        {
          type: 'prose',
          title: '말투와 마음의 결',
          paragraphs: [
            `이 사람은 감정을 과장해서 떠벌리기보다 한마디를 해도 무게감 있게 내뱉는 편이야.`,
            `[HIGHLIGHT]${partnerSpec.speechHeart}[/HIGHLIGHT]`,
            `네가 높은 경계심 때문에 초반에 거리를 두더라도 재촉하거나 삐치지 않고 자기 속도로 묵직하게 곁을 지켜줄 사람이야.`,
          ],
        },
      ],
      closingQuote: `"첫인상의 서늘함에 속아 지나치지 마. 그 단정한 침착함이 네 불안을 잠재울 진짜 울타리니까."`,
    },
    {
      num: 5,
      partLabel: '제 2 부 · 네 앞에 설 얼굴',
      title: '성씨 초성과 만나는 경로',
      artKey: 'neon_alley',
      openingQuote: `"${voc.short}, ${surnameClue.initials} 초성을 가진 그 사람은 소란스러운 공간 속 차분한 정적으로 네 시선을 끌 거야."`,
      cards: [
        {
          type: 'clue_table',
          eyebrow: '그 사람의 단서',
          headline: `${voc.short}, 네 인연을 특정하는 네 가지 명리적 단서야`,
          subtitle: `네 명식의 인연 오행 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]})과 배우자궁 합(合)의 궤적이 가리키는 실제 단서다.`,
          rows: [
            { label: '성씨 초성', value: `${surnameClue.initials} (예: ${surnameClue.examples})`, basis: surnameClue.phoneticRule },
            { label: '만나는 경로', value: routeSpec.short, basis: `월주 ${mp.ko}(${mp.hanja})와 배우자궁 ${db.ko}(${db.hanja})의 교류가 작동하는 외부 접점이다.` },
            { label: '나이 차이', value: '동갑이거나 1~3살 연상(또는 정신연령이 성숙한 연하)', basis: `일주 ${chart.pillars.day.ko}의 자존감과 대등하게 균형을 이루는 눈높이다.` },
            { label: '첫 만남 인상', value: partnerSpec.vibeShort, basis: `일지 ${dayBranchTenGod}의 긴장감과 용신 ${ELEMENT_KO[yongsinProfile.yongsin]}의 조화가 만드는 첫 감각이다.` },
          ],
        },
        {
          type: 'prose',
          title: '어디서, 어떻게 마주치는지',
          paragraphs: [
            `성씨 초성이 ${surnameClue.initials} 계열로 수렴하는 건 네 배우자궁이 가장 강하게 공명하는 파동이 ${ELEMENT_KO[timing.spouseElement]}(${ELEMENT_HANJA[timing.spouseElement]}) 오행에 놓여 있기 때문이야.`,
            `[HIGHLIGHT]만남이 성사되는 구체적 무대는 ${routeSpec.detail}일 확률이 가장 높게 찍혀 있어.[/HIGHLIGHT]`,
            `평소라면 피곤하다며 거절했을 자리에 ${timing.peakDate.koShort} 전후로 가볍게 나섰다가, 억지로 텐션을 높이지 않고도 대화가 묘하게 잘 통하는 상대를 마주하게 될 거야.`,
          ],
        },
        {
          type: 'tri_subcards',
          eyebrow: '첫 만남 감별법',
          headline: '첫 자리에서 이 사람임을 알아채는 세 가지 신호',
          subtitle: '스쳐 가는 사람과 진짜 인연을 30분 안에 구분하는 행동 단서야.',
          items: [
            { title: '주변이 어수선해도 흔들리지 않는 태도', body: '다들 자기 어필하느라 바쁜 자리에서도 혼자 여유로운 호흡으로 좌중을 살피는 차분함이 보여.' },
            { title: '빈말 없이 네 말의 핵심을 되짚는 질문', body: '가벼운 농담으로 흘리지 않고 네가 방금 한 말의 의도를 정확히 짚어 되물어 주는 대화 밀도가 있어.' },
            { title: '말보다 반 박자 먼저 움직이는 배려', body: '생색내지 않고 물잔이나 자리 동선, 귀가 시간을 자연스럽게 먼저 챙기는 몸에 밴 매너가 드러나.' },
          ],
        },
      ],
      closingQuote: `"단서는 이미 네 명식에 다 찍혀 있어. 낯선 자리에서 눈이 편해지는 그 사람을 절대 놓치지 마."`,
    },
    {
      num: 6,
      partLabel: '제 3 부 · 연애 비수기',
      title: '네가 지쳤던 이유',
      artKey: 'chessboard',
      openingQuote: `"${voc.short}, 네가 지난 사랑에서 지쳤던 건 마음이 식어서가 아니라 칼날 같은 기준으로 상대를 끝없이 시험했기 때문이야."`,
      cards: [
        {
          type: 'prose',
          title: '네가 반복해 온 연애 패턴',
          paragraphs: [
            `${voc.short}, 네 일지 ${db.ko}(${db.hanja}) ${dayBranchTenGod}의 예민한 감각은 관계에서 타협 없는 기준표를 만들어. [EVIDENCE:근거 3] 상대의 사소한 말실수나 연락 온도 차가 네 기준선에서 조금만 벗어나도 속으로 조용히 감점을 매겼을 거야.`,
            `[HIGHLIGHT]서운하다고 말로 풀기보다 혼자 속으로 판결을 끝내고 어느 날 갑자기 차갑게 문을 닫아버리는 패턴이 반복됐겠지.[/HIGHLIGHT]`,
            `열정 지수는 ${tendencyAxes.passion}점이라 한 번 마음 주면 깊게 타오르는데, 경계 지수가 ${tendencyAxes.guard}점이라 상대의 작은 빈틈에도 금방 방어벽을 올리느라 네 에너지를 네가 다 태워버린 거야.`,
            statusContextSentence,
          ],
        },
        {
          type: 'radar_6',
          title: '네 연애 성향 여섯 축',
          subtitle: '명식의 십성 분포로 정밀 계산한 네 연애 에너지 밸런스야.',
          axes: [
            { label: '애착', value: tendencyAxes.attachment },
            { label: '표현', value: tendencyAxes.expression },
            { label: '경계', value: tendencyAxes.guard },
            { label: '신뢰', value: tendencyAxes.trust },
            { label: '열정', value: tendencyAxes.passion },
            { label: '인내', value: tendencyAxes.patience },
          ],
        },
        {
          type: 'prose',
          title: '지난 연애가 네게 남긴 흉터와 면죄부',
          paragraphs: [
            `경계 ${tendencyAxes.guard}점이 보여주듯 지난 관계들이 네게 남긴 가장 큰 흔적은 '내가 먼저 상처받기 전에 내가 먼저 끊는다'는 선제 방어기제야.`,
            `[HIGHLIGHT]이건 네 성격이 모나서가 아니라, 네 명식이 스스로의 자존감을 지키기 위해 과하게 경보기를 울려왔기 때문이야.[/HIGHLIGHT]`,
            `인내 지수가 ${tendencyAxes.patience}점으로 다소 낮다 보니 관계가 단단해지기 전의 어색한 공백을 못 견디고 혼자 최악의 시나리오를 썼던 거지.`,
            `이제는 상대를 채점하던 빨간 펜을 내려놓고 반 박자만 여백을 줘 봐. 네가 칼날만 살짝 거둬도 네 본연의 따뜻한 매력은 훨씬 크게 전달돼.`,
          ],
        },
      ],
      closingQuote: `"스스로를 지키려 세운 성벽을 반 뼘만 낮춰. 네 일지의 단단함이 유연해질 때 진짜 인연이 뿌리내린다."`,
    },
    {
      num: 7,
      partLabel: '제 3 부 · 연애 비수기',
      title: '연애를 쉬어야 하는 때',
      artKey: 'cracked_heart',
      openingQuote: `"${voc.short}, 배우자궁이 충으로 흔들리는 달에는 결판을 내려 하지 말고 한 걸음 물러서 있는 게 이기는 거야."`,
      cards: [
        {
          type: 'prose',
          title: '인연 자리가 정면으로 흔들리는 달',
          paragraphs: [
            `${voc.short}, 네 배우자궁 일지 ${db.ko}(${db.hanja})가 ${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월(${timing.clashMonthObj.pillarKo}월)에 들어서면 정면 충(沖)의 파동을 맞이해.`,
            `[HIGHLIGHT]운에서 들어온 글자가 네 인연석을 세게 흔드는 시기라, 별일 아닌 연락 지연이나 말투 하나에도 네 안의 불안과 경계심이 날카롭게 튀어나오기 쉬워.[/HIGHLIGHT]`,
            `${timing.peakDate.month}월에 잘 열어둔 소중한 인연의 온기를 네 손으로 깨뜨리지 않으려면, ${timing.clashMonthObj.month}월 한 달만큼은 관계의 결론을 서둘러 내리지 않는 브레이크가 꼭 필요해.`,
          ],
        },
        {
          type: 'danger_timeline',
          title: '위기 구간 세 번',
          subtitle: '충(沖)의 파동이 배우자궁을 강하게 치는 주간과 그때 딱 잡아야 할 행동이야.',
          weeks: [
            { week: `${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월 첫째 주`, level: '위험', rule: '상대의 바쁜 침묵을 변심으로 단정 짓고 차갑게 선 긋기 절대 금물' },
            { week: `${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월 셋째 주`, level: '위험', rule: '과거의 서운함까지 끌어와 상대를 시험대에 올리는 추궁 멈추기' },
            { week: `${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월 마지막 주`, level: '경고', rule: '확인받고 싶은 조급함에 홧김에 관계 정리 통보하지 않기' },
          ],
        },
        {
          type: 'tri_subcards',
          eyebrow: '이 시기의 금기',
          headline: `${timing.clashMonthObj.month}월 비수기에 절대 저지르면 안 되는 세 가지`,
          subtitle: '일지 충의 감정 폭주만 넘기면 그 다음 달부터 결속력은 오히려 두 배로 단단해져.',
          items: [
            { title: '상대의 동굴 시간을 거절로 오해하기', body: '상대가 일이나 컨디션 때문에 잠시 숨 고르는 걸 나를 덜 좋아하는 증거로 몰아가지 마.' },
            { title: '어디까지 버티나 보자며 독설로 찌르기', body: '네 불안함을 감추려고 일부러 더 차갑고 아픈 말을 던져 상대의 진심을 테스트하지 마.' },
            { title: '선제 차단으로 퇴로 끊어버리기', body: '내가 차이기 전에 먼저 끝내겠다는 자존심 때문에 멀쩡한 인연의 다리를 불태우지 마.' },
          ],
        },
      ],
      closingQuote: `"충(沖)이 부는 달에는 칼을 뽑지 않는 사람이 승자야. 그 파도만 넘기면 관계는 흔들리지 않는다."`,
    },
    {
      num: 8,
      partLabel: '제 3 부 · 연애 비수기',
      title: '피크 주간에 도지는 습관',
      artKey: 'closeup_gaze',
      openingQuote: `"${voc.short}, 네 방어기제가 폭주하는 날짜는 12일 주기로 정확히 정해져 있어. 미리 알면 절대 안 당해."`,
      cards: [
        {
          type: 'prose',
          title: '충이 들어오는 날 네가 무의식중에 하는 짓',
          paragraphs: [
            `네 배우자궁 ${db.ko}(${db.hanja})가 일진에서까지 충을 맞는 날에는 평소의 세련된 여유가 사라지고 날 선 공격성이 불쑥 올라와.`,
            `[HIGHLIGHT]상대가 잘못해서가 아니라, 그날의 일진 파동이 네 경계 지수(${tendencyAxes.guard}점)의 스위치를 강제로 눌러버리기 때문이야.[/HIGHLIGHT]`,
            `이 메커니즘을 모르면 '역시 내 촉이 맞았어, 이 사람도 별로야'라며 네 손으로 복을 걷어차게 돼.`,
          ],
        },
        {
          type: 'clash_dates',
          eyebrow: '습관이 도지는 날짜',
          headline: `${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월, 방어기제가 폭주하는 세 날짜`,
          subtitle: '12지지 일진 순환에 따라 네 배우자궁이 정면 충돌하는 12일 간격 특이일이야.',
          dates: [
            { order: '첫 번째 주의일', date: timing.clashDates[0].koFull, action: '상대의 짧은 답장을 비꼬아 해석하고 먼저 읽씹·차단하려는 충동 멈추기' },
            { order: '두 번째 주의일', date: timing.clashDates[1].koFull, action: '우리 무슨 사이냐며 그날 당장 확답을 받아내려는 취조식 질문 미루기' },
            { order: '세 번째 주의일', date: timing.clashDates[2].koFull, action: '감정이 울컥 올라올 때 장문 카톡 쓰지 말고 휴대폰 덮고 밤 산책 나가기' },
          ],
        },
        {
          type: 'prose',
          title: '그날 네가 딱 붙잡아야 할 처방',
          paragraphs: [
            `위에 찍어준 세 날짜에는 중요한 관계 대화나 서운함 토로를 무조건 하루 뒤로 미뤄.`,
            `[HIGHLIGHT]네가 그날 밤 하루만 감정을 삼키고 용신(${ELEMENT_KO[yongsinProfile.yongsin]})의 여유로 호흡을 고르면, 다음 날 아침 아무 일도 아니었다는 듯 상대가 먼저 다정하게 다가와.[/HIGHLIGHT]`,
          ],
        },
      ],
      closingQuote: `"달력에 저 세 날짜만 표시해 둬. 내 감정의 지뢰밭을 아는 사람은 절대 같은 자리에서 넘어지지 않아."`,
    },
    {
      num: 9,
      partLabel: '제 3 부 · 연애 비수기',
      title: '공백기 인연이 독인 이유',
      artKey: 'mirror_silhouette',
      openingQuote: `"${voc.short}, 진짜 운이 열리기 직전 공백기에 외롭다고 아무에게나 옆자리를 내주면 정작 진짜 짝이 못 앉아."`,
      cards: [
        {
          type: 'prose',
          title: '공백기의 시작과 끝',
          paragraphs: [
            `네 명식에서 ${timing.peakDate.koShort} 본운이 활짝 열리기 전까지의 어중간한 정체기는 비워두어야 복이 되는 공백기야.`,
            `[HIGHLIGHT]이 시기에 외로움이나 오기 때문에 애매한 사람을 배우자궁에 앉혀두면, 네 ${dayBranchTenGod} 기질만 닳아서 정작 진짜 인연이 왔을 때 마음을 열 에너지가 고갈돼.[/HIGHLIGHT]`,
            `네 자리는 아무나 무료로 앉았다 가는 벤치가 아니야. 주인이 올 때까지 비워두는 것 자체가 가장 강력한 개운법이야. [EVIDENCE:근거 4]`,
          ],
        },
        {
          type: 'tri_subcards',
          eyebrow: '독이 되는 인연 감별',
          headline: '공백기에 네 에너지를 갉아먹는 세 가지 독성 유형',
          subtitle: `네 기신(${ELEMENT_KO[yongsinProfile.gisin]}) 에너지를 자극해 자존감을 깎아내리는 사람들은 초반에 바로 걸러내.`,
          items: [
            { title: '말로만 미래를 그리고 행동은 미루는 사람', body: '초반 호감 표현은 요란한데 정작 주말 약속이나 관계 정의에서는 발을 빼며 네 불안만 키우는 유형이야.' },
            { title: '네 신중함을 예민함이나 집착으로 모는 사람', body: '자기 잘못된 연락 습관은 감추고 네 정당한 기준을 까다롭다며 가스라이팅하는 사람은 즉시 손절해.' },
            { title: '자기 감정 기복을 네게 투사하는 사람', body: '일이나 기분에 따라 다정했다 차가웠다 널뛰기하며 네 평온한 일상을 흔드는 유형은 네 명식에 백해무익해.' },
          ],
        },
      ],
      closingQuote: `"빈자리를 두려워하지 마. 어설픈 오답을 비워내야 ${timing.peakDate.koShort} 네 진짜 정답이 그 자리에 앉는다."`,
    },
    {
      num: 10,
      partLabel: '제 4 부 · 상대방 공략법',
      title: '사주에서 보이는 네 연애지수',
      artKey: 'incense_heart',
      openingQuote: `"${voc.short}, 넌 연애를 못 하는 게 아니라 상위 ${topPercent}%짜리 무기를 품에 숨겨두고 안 꺼냈을 뿐이야."`,
      cards: [
        {
          type: 'charm_score_gauge',
          title: '세라가 매긴 네 매력 점수',
          subtitle: `명식의 도화와 표현성·배우자궁 밀도로 환산한 상위 ${topPercent}% 지표야.`,
          score: charmTotal,
          topPercent,
          statusWord: '치명적 개화',
        },
        {
          type: 'charm_radar_4',
          title: '매력 네 축',
          subtitle: '첫인상 · 분위기 · 대화력 · 치명적 끌림',
          axes: charmAxes,
        },
        {
          type: 'prose',
          title: '네 매력이 어디서 뿜어져 나오는지',
          paragraphs: [
            `${voc.short}, 네 매력 종합 점수는 ${charmTotal}점으로 또래 중 상위 ${topPercent}% 안에 드는 아주 밀도 높은 명식이야.`,
            `[HIGHLIGHT]네 매력이 안 먹혔던 게 아니라, 네가 굳이 아쉬운 티를 내며 매력을 흘리고 다니지 않았을 뿐이지.[/HIGHLIGHT]`,
            `배우자궁 ${db.ko}(${db.hanja})의 선명한 아우라에서 첫인상 ${charmAxes.firstImpression}%가 나오고, 월주 ${mp.stem.ko}(${mp.stem.hanja}) ${monthStemTenGod}의 감각에서 대화력 ${charmAxes.conversation}%가 단단히 받쳐주고 있어.`,
            `무엇보다 한 번 눈이 맞은 상대를 밤새 생각나게 만드는 끌림 지수가 ${charmAxes.magnetism}%로 극상위에 찍혀 있어.`,
          ],
        },
        {
          type: 'prose',
          title: '네 매력이 제일 세게 터지는 순간과 자리',
          paragraphs: [
            `네 명식의 불균형을 단숨에 조율해 매력을 증폭시키는 용신은 바로 ${ELEMENT_KO[yongsinProfile.yongsin]}(${ELEMENT_HANJA[yongsinProfile.yongsin]}) 오행이야.`,
            `[HIGHLIGHT]${yongsinRx.energyDesc}, 특히 ${yongsinRx.bestWindow}에 ${yongsinRx.atmosphere}에 앉아 있을 때 네 아우라가 최고조로 살아나.[/HIGHLIGHT]`,
            `${yongsinRx.outfit}을 갖추고, 네가 먼저 말을 많이 하기보다 잔을 들고 상대의 눈을 2초만 가만히 바라보며 미소 지을 때 상대의 방어선이 무너져.`,
          ],
        },
      ],
      closingQuote: `"끌림 ${charmAxes.magnetism}%의 무기를 썩히지 마. 네 용신의 시간과 조명을 빌리면 주도권은 처음부터 네 거야."`,
    },
    {
      num: 11,
      partLabel: '제 4 부 · 상대방 공략법',
      title: '상대가 너한테 빠져드는 포인트',
      artKey: 'incense_heart',
      openingQuote: `"${voc.short}, 네가 애쓰지 않고 무심하게 툭 건네는 솔직한 한마디에 상대는 밤새 네 생각을 하게 돼."`,
      cards: [
        {
          type: 'prose',
          title: '그 사람이 결정적으로 무너지는 급소',
          paragraphs: [
            `상대가 너에게 속수무책으로 빠져드는 지점은 도도해 보이는 첫인상과 단둘이 남았을 때 드러나는 솔직한 온기의 '반전 낙차'야.`,
            `[HIGHLIGHT]평소 일지 ${db.ko}(${db.hanja})의 단정하고 만만치 않은 선을 유지하다가, 결정적인 순간 가식 없이 툭 던지는 직구 한마디가 상대의 심장을 정확히 찌른다.[/HIGHLIGHT]`,
            `다들 잘 보이려고 애쓰는 판에서 너 혼자 흔들림 없이 자기 주관을 말할 때, 상대는 너를 '내가 정복하고 싶고 인정받고 싶은 단 한 사람'으로 인식하게 돼.`,
          ],
        },
        {
          type: 'tri_subcards',
          eyebrow: '세라의 실전 공략법',
          headline: '상대가 먼저 안달 나게 만드는 세 가지 스위치',
          subtitle: '네 명식의 긴장감과 표현력을 조합해 상대가 먼저 다가오게 만드는 기술이야.',
          items: [
            { title: '빈틈을 살짝 열어주는 구체적 칭찬 한 줄', body: '외모 칭찬 대신 상대가 은근히 신경 쓴 말투나 일 처리 센스 하나만 콕 집어 담백하게 인정해 줘.' },
            { title: '질문은 깊게 던지고 내 대답은 여운 남기기', body: '상대의 가치관을 묻는 질문을 던진 뒤, 네 이야기는 80%만 들려주고 미소로 마무리해 궁금증을 남겨.' },
            { title: '여럿일 때와 단둘일 때의 명확한 온도 차', body: '모임에서는 차분하고 예의 바른 거리를 두다가 단둘이 눈이 마주칠 때만 톤을 낮춰 특별 대우의 확신을 줘.' },
          ],
        },
      ],
      closingQuote: `"먼저 매달릴 필요 없어. 네 고고한 선 위에 반전의 온기 한 방울만 떨어뜨리면 상대가 먼저 걸어 들어온다."`,
    },
    {
      num: 12,
      partLabel: '제 4 부 · 상대방 공략법',
      title: '연락해야 하는 요일과 시간대',
      artKey: 'neon_alley',
      openingQuote: `"${voc.short}, 네 용신의 시간이 열릴 때 장문 대신 짧고 무심한 한 문장만 던져. 그걸로 충분해."`,
      cards: [
        {
          type: 'contact_timing',
          eyebrow: '네가 보내야 하는 골든타임',
          headline: `네 용신 ${ELEMENT_KO[yongsinProfile.yongsin]}(${ELEMENT_HANJA[yongsinProfile.yongsin]})과 희신 ${ELEMENT_KO[yongsinProfile.huisin]}(${ELEMENT_HANJA[yongsinProfile.huisin]}) 기운이 가장 세게 꽂히는 시간`,
          subtitle: '이 시간대에 보낸 짧은 메시지가 상대의 답장 속도와 호감도를 가장 높게 끌어올려.',
          slots: [
            { label: '최적 요일', value: yongsinRx.bestWeekday, desc: `${ELEMENT_KO[yongsinProfile.yongsin]} 용신의 리듬이 살아나 네 말투에 여유와 여운이 실리는 날이야.` },
            { label: '최적 시간대', value: yongsinRx.bestWindow, desc: '상대의 하루 긴장이 풀리고 감성 수용도가 열려 네 한 줄이 가장 깊게 박히는 구간이야.' },
            { label: '두 번째 타이밍', value: yongsinRx.secondChoice, desc: '주말 약속이나 자연스러운 다음 만남의 물꼬를 트기에 가장 매끄러운 보조 시간대야.' },
          ],
        },
        {
          type: 'prose',
          title: '어떻게 보내야 주도권을 쥐는지',
          paragraphs: [
            `${voc.short}, 네 명식에서 연락의 핵심은 '길이'가 아니라 '타이밍과 여백'이야.`,
            `[HIGHLIGHT]${yongsinRx.bestWeekday} ${yongsinRx.bestWindow} 사이에 구구절절한 안부 대신 상대가 가볍게 대답할 수 있는 짧은 질문이나 사진 한 장만 툭 던져.[/HIGHLIGHT]`,
            `대화가 가장 즐거울 때 네가 반 박자 먼저 '오늘 얘기 재밌었어, 잘 자'라고 끊어주면 그날 밤 상대의 머릿속은 온통 너로 채워지게 돼.`,
          ],
        },
        {
          type: 'tri_subcards',
          eyebrow: '연락 절대 금기',
          headline: '네 매력을 순식간에 깎아먹는 메시지 습관 세 가지',
          subtitle: '불안이 올라올 때 이 세 가지만 안 해도 관계의 갑을 관계가 절대 뒤집히지 않아.',
          items: [
            { title: '새벽 감성에 쓰는 서운함 장문 톡', body: '답장이 늦어졌다고 밤늦게 감정 해명서를 보내는 순간 네 고급스러운 긴장감은 바로 증발해.' },
            { title: '상대 속마음을 넘겨짚는 유도심문', body: '바쁘면 바쁘다고 말하라며 퇴로를 막는 질문은 상대의 입을 더 굳게 닫게 만들 뿐이야.' },
            { title: '연속 두세 개 추가 메시지 던지기', body: '한 번 던졌으면 공이 넘어올 때까지 네 일상에 집중해. 정적을 견디는 쪽이 무조건 주도권을 가져가.' },
          ],
        },
      ],
      closingQuote: `"${yongsinRx.bestWeekday} ${yongsinRx.bestWindow}, 짧은 한 줄이면 돼. 조급함을 뺀 여백이 상대를 네 앞으로 불러들인다."`,
    },
    {
      num: 13,
      partLabel: '제 4 부 · 상대방 공략법',
      title: '네가 남긴 질문에 대한 세라의 직답',
      artKey: 'hero_match',
      openingQuote: `"${voc.short}, 네가 마지막까지 마음에 걸려 하던 그 질문, 내 명리 판 위에서 숨김없이 마침표를 찍어줄게."`,
      cards: [
        {
          type: 'question_echo',
          title: '네가 남긴 질문',
          questionText: userQuestion || '(직접 적지 않고 마음속으로만 품고 넘어온 고민)',
          bridge: `${voc.casualCall}, 네 원국 ${chart.pillars.day.ko}일주와 앞으로 12개월 운의 흐름을 겹쳐서 바로 답할게.`,
        },
        {
          type: 'prose',
          title: '세라의 판독',
          paragraphs: ch13AnswerParagraphs,
        },
        {
          type: 'prose',
          title: '오늘부터 당장 실행할 한 가지',
          paragraphs: [
            `상대의 반응 하나하나에 네 하루 기분을 저당 잡히지 마.`,
            `[HIGHLIGHT]다가오는 ${yongsinRx.bestWeekday} ${yongsinRx.bestWindow}, 내가 알려준 짧은 호흡으로 가볍게 신호만 던지고 상대가 그 템포를 어떻게 받아내는지 느긋하게 관찰해.[/HIGHLIGHT]`,
            `${timing.peakDate.koShort}의 큰 물결은 이미 네 쪽으로 들어오고 있어. 너는 네 자리의 품격만 지키고 있으면 돼.`,
          ],
        },
      ],
      closingQuote: `"답은 이미 네 손안에 들어왔어. 흔들리지 말고 네 페이스대로 판을 움직여."`,
    },
  ];

  const epilogue = {
    references: [
      "1. 심효첨, '자평진전' 격국·용신론",
      "2. 서승 편, '연해자평' 일주·배우자궁 합충론",
      '3. 한국천문연구원(KASI) 태양 황경 24절기 정밀 만세력 기준',
    ],
    title: '세라의 마지막 편지',
    artKey: 'closeup_gaze',
    letterParagraphs: [
      `${voc.short}, 네 배우자궁 일지 ${db.ko}(${db.hanja})에 새겨진 그 서늘하고도 단단한 기준을 절대 부끄러워하지 마.`,
      `네 인연의 문이 정면으로 열리는 핵심 날짜는 ${timing.peakDate.koFull}, 성씨 초성 ${surnameClue.initials} 결을 품은 그 사람이야. '${routeSpec.short}'의 낯선 공기 속에서 단정한 태도로 네 시선에 걸리게 되어 있어.`,
      `다만 ${timing.clashMonthObj.year}년 ${timing.clashMonthObj.month}월, 특히 ${timing.clashDates[0].monthDay} · ${timing.clashDates[1].monthDay} · ${timing.clashDates[2].monthDay}에 들어오는 배우자궁 충(沖)의 날에는 혼자 넘겨짚고 먼저 문을 걸어 잠그는 그 오래된 습관만 딱 붙잡아.`,
      `${yongsinRx.bestWeekday} ${yongsinRx.bestWindow}, 네 용신 ${ELEMENT_KO[yongsinProfile.yongsin]}(${ELEMENT_HANJA[yongsinProfile.yongsin]}) 기운을 타고 짧고 여백 있게 던지는 한 문장이 관계의 주도권을 온전히 네 손에 쥐여줄 거야.`,
      `외로움에 타협해 네 눈높이를 낮추지 마. 네가 품은 상위 ${topPercent}%의 끌림(${charmAxes.magnetism}%)을 믿고 덤덤하게 판을 깔아두면, ${timing.peakDate.koShort} 네 사랑은 완전히 새로운 계절로 넘어간다.`,
      `내가 네 연애 판의 날짜와 지뢰밭을 전부 짚어줬으니, 이제 흔들리지 말고 당당하게 걸어가.`,
    ],
    signOff: '세라 씀',
    sealHanja: '世羅命理',
  };

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      vocative: voc,
      calendarType,
      isLeapMonth,
      resolvedSolarDate,
      input: {
        name: nameRaw,
        gender,
        calendarType,
        isLeapMonth,
        year: rawYear,
        month: rawMonth,
        day: rawDay,
        hour,
        minute,
        birthTimeKnown,
        status,
        primaryTopic,
        occupation,
        userQuestion,
        contact,
      },
      dayMasterBadge: `${dm.hanja}${ELEMENT_HANJA[dm.element]} ${voc.short}님 · ${dm.ko}${ELEMENT_KO[dm.element]} 일간`,
      iljuLabel: `${chart.pillars.day.ko}일주 (${chart.pillars.day.hanja})`,
    },
    chart,
    sajuDetail,
    yinYangProfile,
    rawElementCounts,
    elementPercentages: pcts,
    weightedElements,
    yongsinProfile,
    timing,
    scores: {
      charmTotal,
      topPercent,
      charmAxes,
      tendencyAxes,
    },
    freeTeaser,
    chapters,
    epilogue,
    dictionary: SAJU_CONCEPT_DICTIONARY,
  };
}

/**
 * Context-Aware Saju Q&A Engine ("세라에게 물어봐")
 * Fixes BOTH of Yongyong's paid Q&A flaws:
 * 1) Real-time Partner Birthdate Detection: parses YYYY.MM.DD / YYYY-MM-DD / YY년 M월 D일 in chat and runs calculateSaju + calculateCompatibility live!
 * 2) Wealth/Career Questions: actually analyzes Wealth Star (재성) & Career Star (관성) + Yongsin from user's KASI chart instead of refusing!
 * 3) Algorithm/Source Audit Questions: transparently explains the internal Saju ten-god & five-element scoring formula in-character!
 */
export function answerSeraQuestion({ reportInput, question, chapterNum = 10, quotedSentence = '' }) {
  const full = buildSeraNoirReport(reportInput || {});
  const voc = full.meta.vocative;
  const dm = full.chart.pillars.day.stem;
  const db = full.chart.pillars.day.branch;
  const q = String(question || '').trim();
  const rx = YONGSIN_TIMING_PRESCRIPTION[full.yongsinProfile.yongsin];

  // 1. Check if user included a partner's birthdate in the chat question (e.g. "1994.11.08 밤 9시 이도현 오빠랑 어때")
  const dateMatch = q.match(/(19\d{2}|20[0-2]\d)\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/);
  if (dateMatch) {
    const rawPYear = Number(dateMatch[1]);
    const rawPMonth = Math.max(1, Math.min(12, Number(dateMatch[2])));
    const rawPDay = Math.max(1, Math.min(31, Number(dateMatch[3])));
    const isPartnerLunar = /음력/.test(q);
    const isPartnerLeap = /윤달|윤\s*\d/.test(q);
    const pSolar = isPartnerLunar
      ? convertLunarToSolarKst(rawPYear, rawPMonth, rawPDay, isPartnerLeap)
      : { year: rawPYear, month: rawPMonth, day: rawPDay };
    const pYear = pSolar.year;
    const pMonth = pSolar.month;
    const pDay = pSolar.day;
    const hourMatch = q.match(/(밤|오후|저녁|새벽|오전)?\s*(\d{1,2})\s*시/);
    let pHour = 12;
    let pKnown = false;
    if (hourMatch) {
      pKnown = true;
      pHour = Number(hourMatch[2]);
      const mer = hourMatch[1] || '';
      if ((mer === '밤' || mer === '오후' || mer === '저녁') && pHour < 12) pHour += 12;
      if (mer === '새벽' && pHour === 12) pHour = 0;
    }
    const partnerChart = calculateSaju({ year: pYear, month: pMonth, day: pDay, hour: pHour, minute: 0, birthTimeKnown: pKnown, cityKey: 'SEOUL' });
    const comp = calculateCompatibility(full.chart, partnerChart);
    const pDm = partnerChart.pillars.day.stem;
    const pDb = partnerChart.pillars.day.branch;

    const relationNote = comp.signals.heavenlyStemUnion
      ? `두 사람 일간이 ${dm.ko}(${dm.hanja})와 ${pDm.ko}(${pDm.hanja}) 천간합으로 강하게 스파크가 튀는 천생 호감 구조야.`
      : comp.signals.spousePalaceHarmony
        ? `네 배우자궁 ${db.ko}(${db.hanja})와 그 사람 일지 ${pDb.ko}(${pDb.hanja})가 합으로 묶여 속궁합과 정서적 밀착도가 아주 깊어.`
        : comp.signals.magneticClashTension
          ? `네 일지 ${db.ko}(${db.hanja})와 그 사람 일지 ${pDb.ko}(${pDb.hanja})가 맞부딪치는 충·긴장 구조라 초반 끌림은 강렬한데 자존심 싸움이 불붙기 쉬워.`
          : `네 ${dm.ko}${ELEMENT_KO[dm.element]} 일간과 그 사람 ${pDm.ko}${ELEMENT_KO[pDm.element]} 일간이 서로 없는 오행을 보완해 주며 서서히 스며드는 관계야.`;

    return {
      ok: true,
      mode: 'partner_compatibility_live',
      partnerSummary: `${pYear}.${String(pMonth).padStart(2, '0')}.${String(pDay).padStart(2, '0')} · ${partnerChart.pillars.day.ko}일주(${partnerChart.pillars.day.hanja}) · 궁합 ${comp.score}점`,
      paragraphs: [
        `${voc.short}, 방금 네가 준 생년월일(${pYear}년 ${pMonth}월 ${pDay}일${pKnown ? ` ${pHour}시` : ''})로 그 사람 만세력 원국을 바로 뽑아 대조했어. 그 사람은 ${partnerChart.pillars.day.ko}일주(${partnerChart.pillars.day.hanja}), ${pDm.ko}${ELEMENT_KO[pDm.element]} 일간이야.`,
        `[HIGHLIGHT]두 사람의 명식 궁합 점수는 ${comp.score}점이야. ${relationNote}[/HIGHLIGHT]`,
        `그 사람은 겉으론 자기 페이스가 단단해 보여도 일지 ${pDb.ko}(${pDb.hanja}) 기운 때문에 상대가 추궁하듯 몰아붙이면 입을 닫는 특성이 있어. 반대로 네 경계 지수(${full.scores.tendencyAxes.guard}점)를 살짝만 늦추고 여백을 주면 이쪽에서 먼저 다가와.`,
        `[HIGHLIGHT]이번 주 ${rx.bestWeekday} ${rx.bestWindow}에 확인하려 들지 말고 가벼운 근황 한 줄만 툭 던져 봐. 그 사람의 답장 온도와 질문 유무에서 바로 진심이 드러날 거야.[/HIGHLIGHT]`,
      ],
      followUps: [
        '이 사람이 나한테 먼저 확신을 표현할 시기는 언제야?',
        '이 사람과 절대 부딪치지 않으려면 어떤 말투를 피해야 해?',
        '내가 먼저 데이트 약속을 제안해도 주도권 안 뺏길까?',
      ],
    };
  }

  // 2. Check if user asks about methodology / score source / % evidence
  if (/근거|출처|통계|상위|링크|기준|알고리즘|믿을|40%/.test(q)) {
    return {
      ok: true,
      mode: 'methodology_transparency',
      paragraphs: [
        `${voc.short}, 매력 ${full.scores.charmTotal}점과 상위 ${full.scores.topPercent}% 수치는 외부 인구 통계청 문서에서 가져온 숫자가 아니야. 숨기지 않고 산출 기준 그대로 말해줄게.`,
        `[HIGHLIGHT]네 원국의 일지 배우자궁 ${db.ko}(${db.hanja}) 도화 가중치, 월주 ${full.chart.pillars.month.ko}의 표현 십성 밀도, 그리고 오행 편중·수화 긴장도를 KASI 절기 만세력 위에서 정량 환산한 내부 명리 스코어링 결과야.[/HIGHLIGHT]`,
        `도화 글자(자·오·묘·유)가 비어 있고 오행이 한쪽으로 고립된 명식은 실제로 50점대(상위 40% 밖)로 산출되기도 해. 네 점수가 높게 찍힌 건 배우자궁과 표현축의 존재감이 그만큼 선명하다는 뜻이야.`,
        `[HIGHLIGHT]숫자 자체보다 중요한 건 네가 가진 끌림 ${full.scores.charmAxes.magnetism}%짜리 무기를 ${rx.bestWeekday} ${rx.bestWindow} 실전 판에서 제대로 써먹는 거야.[/HIGHLIGHT]`,
      ],
      followUps: [
        '그럼 내 사주에서 가장 약한 점수를 보완하는 방법은 뭐야?',
        `${full.timing.peakDate.month}월 피크 주간에 내 매력을 극대화할 장소는 어디야?`,
        '상대가 내 도도한 첫인상을 어려워할 땐 어떻게 풀어줘?',
      ],
    };
  }

  // 3. Check if user asks about wealth / money / career / 순자산 (fixes Yongyong's domain refusal!)
  if (/돈|자산|재물|부자|투자|억|연봉|직장|이직|사업|커리어/.test(q)) {
    const wealthEl = CONTROLS[dm.element];
    const wealthPct = full.elementPercentages[wealthEl] || 0;
    return {
      ok: true,
      mode: 'wealth_career_bridge',
      paragraphs: [
        `${voc.short}, 연애 판을 보러 왔다가도 내 통장과 커리어 체급이 언제 커지는지 궁금한 게 당연하지. 네 명식에서 재물을 뜻하는 재성 오행은 ${ELEMENT_KO[wealthEl]}(${ELEMENT_HANJA[wealthEl]}, 원국 비중 ${wealthPct}%)이야.`,
        `[HIGHLIGHT]네 명식은 남에게 아쉬운 소리 안 하고 내 전문성과 기준으로 돈을 벌어들일 때 재물 그릇이 가장 크게 열리는 구조야. 특히 지금 지나는 대운과 용신(${ELEMENT_KO[full.yongsinProfile.yongsin]}) 흐름이 맞물릴 때 자산 증식 속도가 붙어.[/HIGHLIGHT]`,
        `재밌는 건 네 사주에서 재물운과 연애 주도권이 하나로 연결되어 있다는 점이야. 네 일과 현금흐름이 단단할수록 이상한 남자에게 휘둘리지 않고 상위 1% 결의 파트너만 정확히 골라내게 돼.`,
        `[HIGHLIGHT]단기 유행성 투기보다 네 본업의 몸값과 현금 파이프라인을 ${full.timing.peakMonthObj.year}년 상반기에 집중해서 굳혀 놔. 돈과 사람 둘 다 네가 고르는 위치에 서게 될 거야.[/HIGHLIGHT]`,
      ],
      followUps: [
        '내 재물운까지 같이 올려주는 좋은 배우자의 조건은 뭐야?',
        `${full.timing.peakDate.koShort}에 들어올 인연도 경제력과 책임감이 탄탄한 사람이야?`,
        '일과 연애 에너지를 균형 있게 쓰려면 어디에 집중해야 해?',
      ],
    };
  }

  // 4. Default deep relationship / chapter-context / quoted-sentence answer
  const quoteContext = quotedSentence
    ? `네가 콕 집어 물어본 "${quotedSentence.slice(0, 48)}${quotedSentence.length > 48 ? '...' : ''}" 구절을 네 원국에 더 깊게 대입해 볼게.`
    : `${chapterNum}장 내용을 읽다가 "${q || '지금 내 상황에서 어떻게 움직여야 할지'}"가 마음에 걸렸구나.`;

  return {
    ok: true,
    mode: 'chapter_relationship_coaching',
    paragraphs: [
      `${voc.short}, ${quoteContext}`,
      `[HIGHLIGHT]네 일간 ${dm.ko}${ELEMENT_KO[dm.element]}(${dm.hanja})과 배우자궁 ${db.ko}(${db.hanja})의 조합은 네가 조급하게 확신을 구걸할 때 매력이 반감되고, 한 박자 여유 있게 자기 자리를 지킬 때 상대의 추격 본능을 깨우는 구조야.[/HIGHLIGHT]`,
      `${full.timing.peakDate.koFull}에 가까워질수록 인연 오행인 ${ELEMENT_KO[full.timing.spouseElement]}(${ELEMENT_HANJA[full.timing.spouseElement]}) 기운이 강해지면서 상대 쪽에서 먼저 신호를 보내거나 접점이 선명해질 거야. 단, ${full.timing.clashMonthObj.month}월(${full.timing.clashDates[0].monthDay} 전후)에 올라오는 혼자만의 감점 버릇만 누르면 돼.`,
      `[HIGHLIGHT]가장 빠른 실전 해답은 ${rx.bestWeekday} ${rx.bestWindow}에 무겁지 않은 짧은 질문 한 줄로 공만 넘겨두고, 상대가 네 템포에 맞춰 걸어 들어오는지 지켜보는 거야.[/HIGHLIGHT]`,
    ],
    followUps: [
      '구체적으로 어떤 첫 문장을 보내면 상대가 바로 반응할까?',
      `${full.timing.peakDate.koShort} 전에 미리 피해야 할 나쁜 인연 신호는 뭐야?`,
      '상대방 생년월일을 넣으면 나랑 속궁합·결속력도 바로 봐줄 수 있어?',
    ],
  };
}
