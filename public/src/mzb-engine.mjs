// MZ법사 정통사주 (Bot 880066) — Authentic Korean Manse-ryeok Ten-Gods, 12-Unseong & 10-Chapter Narrative Engine
// Consumes real astronomical Four Pillars from ./saju-engine.mjs and Korean Lunar KST conversion from ./sera-noir-engine.mjs,
// producing deeply branched preview cards + 10-chapter report across Day Master (10), Day Branch (12), Season (4), Ten-Gods (5), and Locales (ko/en/id/ja).

import { STEMS, BRANCHES, gregorianToJdn, makePillar, calculateSaju } from './saju-engine.mjs';
import { convertLunarToSolarKst } from './sera-noir-engine.mjs';

export const ELEMENT_META = {
  Wood: {
    ko: '목',
    en: 'Wood',
    id: 'Kayu',
    ja: '木',
    hanja: '木',
    color: '#2e8b57',
    bg: 'rgba(46, 139, 87, 0.22)',
    border: '#3da86d',
    trait: '성장과 추진력, 어진 생명력',
    luckyColorKo: '딥 그린 · 네이비 포인트',
    luckyDirKo: '동쪽(東) · 아침 산책로와 숲길',
  },
  Fire: {
    ko: '화',
    en: 'Fire',
    id: 'Api',
    ja: '火',
    hanja: '火',
    color: '#e03e2d',
    bg: 'rgba(224, 62, 45, 0.24)',
    border: '#f25544',
    trait: '열정과 표현력, 화려한 존재감',
    luckyColorKo: '버건디 레드 · 웜 코랄 포인트',
    luckyDirKo: '남쪽(南) · 햇살이 잘 드는 밝은 라운지',
  },
  Earth: {
    ko: '토',
    en: 'Earth',
    id: 'Tanah',
    ja: '土',
    hanja: '土',
    color: '#d49b27',
    bg: 'rgba(212, 155, 39, 0.22)',
    border: '#e6ae38',
    trait: '신뢰와 포용력, 단단한 중심',
    luckyColorKo: '샌드 베이지 · 앰버 골드 포인트',
    luckyDirKo: '중앙·남서쪽 · 층고가 안정된 서재형 공간',
  },
  Metal: {
    ko: '금',
    en: 'Metal',
    id: 'Logam',
    ja: '金',
    hanja: '金',
    color: '#c8cdd6',
    bg: 'rgba(200, 205, 214, 0.20)',
    border: '#dce1ea',
    trait: '결단력과 분별력, 예리한 기준',
    luckyColorKo: '실버 · 아이보리 화이트 포인트',
    luckyDirKo: '서쪽(西) · 모던한 도심 스카이라인 공간',
  },
  Water: {
    ko: '수',
    en: 'Water',
    id: 'Air',
    ja: '水',
    hanja: '水',
    color: '#3b6fd4',
    bg: 'rgba(59, 111, 212, 0.24)',
    border: '#5589ef',
    trait: '통찰력과 유연함, 깊은 지혜',
    luckyColorKo: '미드나잇 블랙 · 차콜 블루 포인트',
    luckyDirKo: '북쪽(北) · 강변·바닷가 등 물 기운이 흐르는 곳',
  },
};

const ELEMENT_ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const PRODUCES = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CONTROLS = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };
const CONTROLLED_BY = { Earth: 'Wood', Metal: 'Fire', Water: 'Earth', Wood: 'Metal', Fire: 'Water' };
const PRODUCED_BY = { Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal', Wood: 'Water' };

const YUKHAP_MAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
const CHUNG_MAP = { 0: 6, 6: 0, 1: 7, 7: 1, 2: 8, 8: 2, 3: 9, 9: 3, 4: 10, 10: 4, 5: 11, 11: 5 };
const SAMHAP_PARTNERS = {
  0: [8, 4], 8: [0, 4], 4: [8, 0],
  1: [5, 9], 5: [9, 1], 9: [5, 1],
  2: [6, 10], 6: [2, 10], 10: [2, 6],
  3: [11, 7], 11: [3, 7], 7: [11, 3],
};

export const PARTNER_INITIAL_GLOBAL = {
  Wood: 'J · K',
  Fire: 'D · R',
  Earth: 'A · H',
  Metal: 'S · C',
  Water: 'M · W',
};

// Ten-Gods (십성) calculation relative to Day Master (일간)
export function getTenGodKo(dayStem, targetElement, targetPolarity) {
  const sIdx = ELEMENT_ORDER.indexOf(dayStem.element);
  const tIdx = ELEMENT_ORDER.indexOf(targetElement);
  const diff = (tIdx - sIdx + 5) % 5;
  const samePol = dayStem.polarity === targetPolarity;

  if (diff === 0) return samePol ? '비견' : '겁재';
  if (diff === 1) return samePol ? '식신' : '상관';
  if (diff === 2) return samePol ? '편재' : '정재';
  if (diff === 3) return samePol ? '편관' : '정관';
  return samePol ? '편인' : '정인';
}

const TEN_GOD_TO_GROUP = {
  비견: '비겁',
  겁재: '비겁',
  식신: '식상',
  상관: '식상',
  편재: '재성',
  정재: '재성',
  편관: '관성',
  정관: '관성',
  편인: '인성',
  정인: '인성',
};

// Classical Ziping (자평진전) 12운성
const UNSEONG_NAMES = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
const UNSEONG_START = [
  { start: 11, dir: 1 }, // 甲
  { start: 6, dir: -1 }, // 乙
  { start: 2, dir: 1 },  // 丙
  { start: 9, dir: -1 }, // 丁
  { start: 2, dir: 1 },  // 戊
  { start: 9, dir: -1 }, // 己
  { start: 5, dir: 1 },  // 庚
  { start: 0, dir: -1 }, // 辛
  { start: 8, dir: 1 },  // 壬
  { start: 3, dir: -1 }, // 癸
];

export function getTwelveUnseong(dayStemIdx, branchIdx) {
  const rule = UNSEONG_START[((dayStemIdx % 10) + 10) % 10];
  const offset = (((branchIdx - rule.start) * rule.dir) % 12 + 12) % 12;
  return UNSEONG_NAMES[offset];
}

// Hidden stems (지장간 정기) for authentic branch polarity in Korean Manse-ryeok
const BRANCH_MAIN_STEM_IDX = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8];

export function getBranchTenGodKo(dayStem, branchIdx) {
  const mainStem = STEMS[BRANCH_MAIN_STEM_IDX[((branchIdx % 12) + 12) % 12]];
  return getTenGodKo(dayStem, mainStem.element, mainStem.polarity);
}

// 10 Distinct Hero Verdicts by Day Master (일간 0..9)
export const HERO_VERDICTS = {
  0: {
    ko: '우뚝 선 거목의 우두머리 팔자',
    en: 'Born as a Towering Pine Leader',
    id: 'Takdir Pemimpin Pohon Raksasa',
    ja: '天を突く巨木のリーダー宿命',
  },
  1: {
    ko: '바람에도 꺾이지 않는 외유내강 팔자',
    en: 'Unbreakable Silk-Over-Steel Destiny',
    id: 'Takdir Lembut di Luar, Baja di Dalam',
    ja: '嵐にも折れない外柔内剛の宿命',
  },
  2: {
    ko: '어딜 가나 판의 중심에 서는 태양 팔자',
    en: 'Radiant High-Noon Sun Centerpiece',
    id: 'Takdir Matahari Pusat Perhatian',
    ja: 'どこにいても主役になる太陽の宿命',
  },
  3: {
    ko: '조용히 핵심을 꿰뚫는 촛불·달빛 팔자',
    en: 'Laser-Focused Midnight Flame Destiny',
    id: 'Takdir Cahaya Bulan Penembus Inti',
    ja: '静かに本質を射抜く月光・灯火の宿命',
  },
  4: {
    ko: '사람과 돈이 모여드는 큰 산의 팔자',
    en: 'Grand Mountain Magnet for People & Wealth',
    id: 'Takdir Gunung Agung Magnet Rezeki & Relasi',
    ja: '人と富が集まる泰山の宿命',
  },
  5: {
    ko: '실속과 문서를 알차게 품는 옥토 팔자',
    en: 'Fertile Earth Keeper of Prime Assets',
    id: 'Takdir Tanah Subur Pengumpul Aset Nyata',
    ja: '実利と資産を着実に育てる沃土の宿命',
  },
  6: {
    ko: '한 번 결단하면 판을 뒤집는 원석 팔자',
    en: 'Game-Changing Forged Blade Destiny',
    id: 'Takdir Baja Tempa Pembalik Keadaan',
    ja: '一度決断すれば盤面を覆す原石の宿命',
  },
  7: {
    ko: '예리한 안목으로 귀한 대접 받는 보석 팔자',
    en: 'Razor-Sharp Royal Diamond Destiny',
    id: 'Takdir Permata Tajam Berkelas Tinggi',
    ja: '鋭い審美眼で貴ばれる宝石の宿命',
  },
  8: {
    ko: '스케일이 남다른 큰 바다의 승부사 팔자',
    en: 'Deep-Ocean High-Stakes Strategist',
    id: 'Takdir Samudra Luas Strategis Skala Besar',
    ja: '桁違いの器を持つ大海原の勝負師宿命',
  },
  9: {
    ko: '사람 마음을 읽고 스며드는 지략가 팔자',
    en: 'Mind-Reading Mist Tactician Destiny',
    id: 'Takdir Embun Cerdas Pembaca Pikiran',
    ja: '人の心を読み解き浸透する知略家の宿命',
  },
};

// Complete 10 Day Masters (갑~계) deep MZ-Monk archetypes & hidden weaknesses
export const DAY_MASTER_SECRETS = {
  0: {
    ko: '갑목',
    hanja: '甲',
    nature: '하늘을 찌르고 올라가는 거목(巨木)',
    hookTop: '넌 누구 밑에 고개 숙이고는',
    hookRed: '절대 못 사는 우두머리 나무야',
    talent: '판이 어지러울수록 제일 먼저 방향을 잡고 사람들을 끌고 가는 추진력',
    metaphor: '네 일간은 갑목(甲木). 화분 속 분재가 아니라 비바람을 정면으로 맞고 서 있는 거대한 소나무 기운이야.',
    weaknessKeyword: '부러질지언정 휘어지지 않는 자존심',
    lossKeyword: '평생의 아군과 큰 문서 계약',
    blindSpotTrigger: '만만한 사람에겐 한없이 퍼주면서 정작 네가 힘들 땐 죽어도 약한 소리를 못 하는 병',
    deepWeakness:
      '겉으로는 시원시원하고 멘탈이 강해 보이지? 사실 네 제일 무서운 약점은 한번 자존심에 금이 가면 손해를 보더라도 판을 엎어버리는 데 있어. 도움을 청하면 될 일도 혼자 끙끙 앓다가 한 번에 번아웃이 오거든.',
    advice: '고개를 살짝 숙이는 건 지는 게 아니라 더 큰 판을 먹는 기술이야. 특히 가까운 사람 앞에서 완벽해 보이려는 강박부터 내려놔.',
    careerFit: '조직의 우두머리, 신사업 개척, 브랜드 디렉팅, 독립 사업·전문직',
  },
  1: {
    ko: '을목',
    hanja: '乙',
    nature: '바위틈도 파고들어 끝내 꽃을 피우는 덩굴(藤蘿)',
    hookTop: '넌 부드럽게 웃으면서 결국',
    hookRed: '네 뜻대로 판을 휘감는 꽃초야',
    talent: '어디에 던져놔도 기어코 살아남아 사람 마음을 자기 편으로 만드는 무서운 적응력',
    metaphor: '네 일간은 을목(乙木). 태풍에도 부러지지 않고 끝까지 살아남아 담장을 넘어가는 질긴 생명력의 화초 기운이야.',
    weaknessKeyword: '겉으론 맞춰주면서 속으로 점수 매기는 냉정함',
    lossKeyword: '오래 갈 귀인과 안정적 현금흐름',
    blindSpotTrigger: '거절을 못 해서 억지로 웃어주다가 어느 날 예고 없이 관계를 싹둑 끊어버리는 습관',
    deepWeakness:
      '사람들은 네가 순하고 다정한 줄만 알지만, 네 속에는 서늘한 계산기가 하나 들어 있어. 상처받기 싫어서 먼저 선을 긋고, 상대가 선을 넘는 순간 말 한마디 없이 마음의 문을 잠가버리지.',
    advice: '참다가 폭발하듯 손절하지 말고, 불편한 건 초장에 가볍게 흘려보내는 연습을 해. 네 에너지는 사람 눈치 보느라 쓰기엔 너무 아까워.',
    careerFit: '협상·커뮤니케이션, 콘텐츠·디자인, 플랫폼 제휴, 심리·교육·컨설팅',
  },
  2: {
    ko: '병화',
    hanja: '丙',
    nature: '숨기려 해도 온 세상에 드러나는 태양(太陽)',
    hookTop: '넌 가만히 구석에 있어도',
    hookRed: '시선이 꽂히는 뜨거운 태양이야',
    talent: '단 3분 만에 얼어붙은 분위기를 녹이고 사람들의 시선을 네 쪽으로 끌어당기는 존재감',
    metaphor: '네 일간은 병화(丙火). 구름 뒤에 숨어도 빛이 새어 나오는 한낮의 태양 같은 기운이야.',
    weaknessKeyword: '순간 화력으로 다 태워버리는 급한 성미',
    lossKeyword: '다 잡아놓은 목돈과 결정적 타이밍',
    blindSpotTrigger: '앞뒤 재지 않고 진심을 다 보여줬다가 열기가 식으면 허무함에 급격히 차가워지는 기복',
    deepWeakness:
      '뒤끝도 없고 거짓말도 얼굴에 다 써지는 투명한 영혼이지. 그런데 너무 밝아서 정작 네 발밑의 그림자를 못 봐. 사람을 너무 빨리 믿고 비밀까지 다 털어놨다가 뒤통수를 맞는 일이 반복될 수 있어.',
    advice: '열정이 올라올 때 결정하지 말고 딱 하룻밤만 재워둬. 네 빛을 당연하게 여기는 사람에겐 구름 뒤에 숨는 밀당도 필요해.',
    careerFit: '미디어·마케팅, 무대·세일즈 총괄, 트렌드 리더, 프론트엔드 비즈니스',
  },
  3: {
    ko: '정화',
    hanja: '丁',
    nature: '어둠 속에서 가장 매섭게 타오르는 촛불과 달빛(燈燭)',
    hookTop: '넌 조용히 웃고 있지만 속엔',
    hookRed: '쇠도 녹이는 푸른 불꽃을 품었어',
    talent: '남들이 놓치는 미세한 표정 변화와 핵심을 단번에 꿰뚫어 보는 섬세한 집중력',
    metaphor: '네 일간은 정화(丁火). 겉보기엔 은은한 촛불 같지만, 한 점에 모이면 강철도 녹여버리는 고열의 불꽃 기운이야.',
    weaknessKeyword: '혼자 밤새 생각을 곱씹으며 속을 태우는 예민함',
    lossKeyword: '찾아온 로맨스와 알짜 투자 기회',
    blindSpotTrigger: '겉으론 아무렇지 않은 척하면서 속으론 서운함을 차곡차곡 쌓아두는 내면의 화기',
    deepWeakness:
      '배려심 깊고 다정해서 주변에 사람이 끊이지 않지. 하지만 네 안에는 누구에게도 들키고 싶지 않은 날카로운 기준선이 있어. 한번 실망하면 겉으론 웃어주면서도 속으론 이미 남보다 못한 사람으로 정리해버리잖아.',
    advice: '네 머릿속 시뮬레이션의 80%는 일어나지 않을 걱정이야. 불꽃을 네 속을 태우는 데 쓰지 말고 딱 하나의 전문 무기를 벼리는 데 써.',
    careerFit: '정밀 기획·데이터, 전문 기술·연구, 크리에이티브 디렉팅, 브랜딩·전략',
  },
  4: {
    ko: '무토',
    hanja: '戊',
    nature: '구름과 바람을 버텨내는 거대한 태산(泰山)',
    hookTop: '넌 흔들리는 척해도 속은',
    hookRed: '누구도 못 옮기는 거대한 산이야',
    talent: '위기 상황에서 오히려 침착해지고 주변 사람들이 본능적으로 기대게 만드는 묵직한 무게감',
    metaphor: '네 일간은 무토(戊土). 웬만한 비바람에는 꿈쩍도 하지 않고 만물을 품어주는 거대한 산맥의 기운이야.',
    weaknessKeyword: '한번 고집이 박히면 황소도 못 꺾는 완고함',
    lossKeyword: '눈앞에 온 스카우트와 인연의 신호',
    blindSpotTrigger: '타이밍을 재고 신중을 기하다가 눈앞에 온 기회까지 남에게 양보해버리는 느린 시동',
    deepWeakness:
      '속이 넓어서 남의 비밀도 다 받아주고 중재자 역할을 기가 막히게 해내지. 문제는 네 속마음은 정작 아무에게도 안 보여준다는 거야. 외로움을 엄청나게 타면서도 먼저 손 내미는 법을 몰라 혼자 고립되곤 해.',
    advice: '산은 가만히 있어도 사람이 오지만, 진짜 귀인은 네가 먼저 문을 열어야 들어와. 완벽히 준비될 때까지 기다리지 말고 70%만 되면 바로 움직여.',
    careerFit: '부동산·인프라·자산운용, 총괄 매니지먼트, 중재·플랫폼 사업, 공공·대형 조직',
  },
  5: {
    ko: '기토',
    hanja: '己',
    nature: '무엇이든 심으면 길러내는 비옥한 대지(田園)',
    hookTop: '넌 다 받아주는 척하면서 결국',
    hookRed: '알짜배기 실속을 다 챙기는 땅이야',
    talent: '사람의 재능과 현실적인 돈의 흐름을 실속 있게 키워내는 생활 밀착형 감각',
    metaphor: '네 일간은 기토(己土). 겉으론 부드러운 정원의 흙 같지만 그 안에 온갖 씨앗과 보석을 품어 키우는 비옥한 땅이야.',
    weaknessKeyword: '정(情)에 약해 끊어야 할 인연을 못 끊는 미련',
    lossKeyword: '모아둔 종잣돈과 내 몫의 권리',
    blindSpotTrigger: '내 사람을 챙기느라 정작 내 몫을 뒤로 미뤘다가 나중에 혼자 억울해지는 소모전',
    deepWeakness:
      '현실 감각도 좋고 자기 관리도 똑 부러지게 하는데, 유독 한번 내 사람이다 싶으면 밑 빠진 독에 물을 붓듯 챙겨줘. 그러다 상대가 당연하게 여기면 속으로 피눈물을 흘리면서도 단칼에 못 자르지.',
    advice: '네 다정함에도 가격표를 붙여야 해. 네 호의를 권리로 아는 사람만 걸러내도 네 재물운과 연애운이 동시에 두 배로 뛴다.',
    careerFit: '재무·회계·세무, 교육·육성, 실속형 커머스, 운영 총괄·PM·문서 자산가',
  },
  6: {
    ko: '경금',
    hanja: '庚',
    nature: '불길을 거쳐 명검으로 태어나는 원석(原石)',
    hookTop: '넌 애매한 걸 제일 싫어하는',
    hookRed: '서늘하고 단단한 강철 원석이야',
    talent: '복잡하게 꼬인 문제를 단칼에 정리하고 내 사람만큼은 끝까지 책임지는 결단력과 의리',
    metaphor: '네 일간은 경금(庚金). 불에 달궈지고 망치로 두드려질수록 더 날카로운 명검으로 완성되는 무쇠의 기운이야.',
    weaknessKeyword: '맞는 말로 사람 숨 막히게 만드는 직설',
    lossKeyword: '굴러들어온 복덩이 인연과 협력자',
    blindSpotTrigger: '옳고 그름이 너무 뚜렷해서 내 편과 남의 편을 흑백으로 딱 잘라버리는 냉혹함',
    deepWeakness:
      '빈말 못 하고 아부 못 하고, 거짓말하는 꼴을 눈앞에서 못 보지. 네 말이 백번 맞는데도 그 서늘한 표정과 한마디 때문에 굴러들어온 복이나 인연이 상처받고 튕겨 나간 적이 한두 번이 아닐 거야.',
    advice: '칼은 칼집 안에 있을 때 제일 무섭고 귀한 법이야. 맞는 말일수록 온도를 3도만 높여서 건네봐, 세상이 네 편으로 돌아선다.',
    careerFit: '법무·감사·금융 결단, 엔지니어링·IT 아키텍처, 구조조정·경영 전략, 승부형 사업',
  },
  7: {
    ko: '신금',
    hanja: '辛',
    nature: '세공을 마쳐 차갑게 빛나는 보석과 예리한 메스(珠玉)',
    hookTop: '넌 웃는 얼굴 뒤에 누구보다',
    hookRed: '까다로운 심미안을 숨긴 보석이야',
    talent: '1mm의 오차와 가짜를 단번에 구별해 내는 독보적인 안목과 디테일',
    metaphor: '네 일간은 신금(辛金). 이미 세공을 마쳐 진흙 속에 떨어져도 빛을 잃지 않는 다이아몬드이자 예리한 은장도의 기운이야.',
    weaknessKeyword: '스스로와 타인을 동시에 찌르는 완벽주의',
    lossKeyword: '진심 어린 배우자감과 심리적 평온',
    blindSpotTrigger: '사소한 무례나 흠결 하나에 정이 뚝 떨어져 평생 기억 속에서 지워버리는 결벽',
    deepWeakness:
      '깔끔하고 세련된 인상이지만 네 기준을 통과할 수 있는 사람은 세상에 몇 없어. 남에게 상처 주는 것도 싫어하지만, 내가 무시당하거나 자존심 다치는 일에는 잠을 못 잘 만큼 예민하게 반응하거든.',
    advice: '보석은 스스로를 긁지 않아. 90점을 해내고도 못 한 10점 때문에 자책하는 버릇만 고치면, 넌 어디서든 귀빈 대접을 받을 팔자야.',
    careerFit: '하이엔드 브랜딩·뷰티·예술, 의료·법률·정밀 분석, 큐레이션·특허·전문 자격직',
  },
  8: {
    ko: '임수',
    hanja: '壬',
    nature: '모든 강물을 삼키고 흐르는 깊고 검은 대해(大海)',
    hookTop: '넌 사람 마음 밑바닥까지',
    hookRed: '스며드는 큰 바다를 타고났어',
    talent: '상대가 입을 열기도 전에 기분을 알아채고 결국 네가 원하는 방향으로 판을 흐르게 만드는 통찰력',
    metaphor: '네 일간은 임수(壬水). 고여 있는 웅덩이가 아니라, 바닥까지 스며들어 거침없이 흐르는 거대한 바다에 비유되는 기운이야.',
    weaknessKeyword: '겉으론 태연하지만 속을 알 수 없는 깊은 심연',
    lossKeyword: '손에 쥔 현금과 정착할 타이밍',
    blindSpotTrigger: '생각이 너무 많아 밤마다 수만 가지 시나리오에 잠기다가 한순간 감정 해일에 휩쓸리는 파도',
    deepWeakness:
      '유연하고 머리 회전이 빨라 누구와도 잘 어울리지. 그런데 정작 네 깊은 속바닥에는 아무도 못 들어오게 방파제를 쳐놨어. 쿨한 척 넘기지만 한번 감정이 범람하면 스스로도 감당 못 할 만큼 깊게 빠져들곤 해.',
    advice: '물은 고이면 썩고, 둑이 있어야 발전소가 돼. 네 큰 스케일을 현실의 결과물로 가둬줄 명확한 마감일과 목표치를 세워둬.',
    careerFit: '글로벌 무역·유통·해외 비즈니스, IT·AI·미디어 플랫폼, 대규모 투자·전략 기획',
  },
  9: {
    ko: '계수',
    hanja: '癸',
    nature: '소리 없이 대지를 적시는 봄비와 새벽안개(雨露)',
    hookTop: '넌 아무도 눈치 못 채는 사이에',
    hookRed: '상대의 심장까지 적시는 단비야',
    talent: '영감에 가까운 직관력과 사람의 가장 약한 틈을 파고들어 무장해제시키는 매력',
    metaphor: '네 일간은 계수(癸水). 바위를 쪼개진 않지만, 바위틈 아주 작은 균열까지 스며들어 마음을 적시는 봄비와 안개의 기운이야.',
    weaknessKeyword: '분위기와 감정에 순식간에 전염되는 예민한 파동',
    lossKeyword: '내 멘탈 주도권과 알짜 실속 계약',
    blindSpotTrigger: '남의 아픔과 기분까지 스펀지처럼 흡수해버려 혼자 있을 때 급격히 방전되는 기운',
    deepWeakness:
      '눈치가 너무 빨라서 안 봐도 될 사람의 속내까지 다 보여 피곤한 팔자야. 겉으론 영리하고 담백해 보여도, 사랑이나 인간관계에서 한번 서운함이 스며들면 안개처럼 끝없이 우울감이 번지거든.',
    advice: '네 직관은 99% 맞아떨어지니 처음 쎄한 느낌이 든 사람은 절대 곁에 두지 마. 맑은 사람 옆에 있을 때 네 재능은 천재성을 발휘해.',
    careerFit: '심리·기획·스토리텔링, R&D·데이터 인사이트, 세밀한 금융·자문, 예술·크리에이티브',
  },
};

// Spouse Palace (일지 배우자궁 12지지) — 12 completely distinct partner dynamics, features & first-impression quotes
const SPOUSE_BRANCH_TRAITS = {
  0: {
    branchKo: '자수(子水)',
    vibe: '도화 기운이 서린 청초하고 세련된 인상',
    lookM: '180cm · 맑은 눈매의 사슴·강아지상',
    lookF: '165cm · 맑고 투명한 토끼·사슴상',
    placePrefix: '물가·라운지 근처',
    place: '강변 야경이 보이거나 조명이 은은한 와인바·라운지 카페',
    mbti: 'ENFP / INFJ',
    surname: '김·박',
    feature: '밤 시간대 깊은 대화로 급격히 가까워져 정서적 단짝이 될 상대',
    firstImpressionQuote: '처음 눈이 마주친 순간, 오래전 꿈에서 본 것처럼 묘한 설렘이 감도는 사람이야.',
    marriageDynamic: '서로의 사생활과 감수성을 존중할수록 애정이 깊어지는 감성 밀착형 부부 인연',
  },
  1: {
    branchKo: '축토(丑土)',
    vibe: '묵직하고 성실하며 볼수록 신뢰가 가는 인상',
    lookM: '179cm · 단단한 체격의 곰·대형견상',
    lookF: '163cm · 단아하고 차분한 강아지상',
    placePrefix: '업무·스터디 공간 근처',
    place: '직무 관련 미팅이나 자격·어학 스터디, 차분한 세미나 공간',
    mbti: 'ISTJ / ISFJ',
    surname: '이·정',
    feature: '말보다 행동과 통장으로 증명하며 결혼 후 자산을 함께 불릴 상대',
    firstImpressionQuote: '화려한 말주변은 없어도, 네가 한 말을 하나도 안 놓치고 기억해 주는 듬직한 사람이야.',
    marriageDynamic: '결혼과 동시에 부동산·문서운이 함께 묶이며 가정이 든든한 금고가 되는 실속형 인연',
  },
  2: {
    branchKo: '인목(寅木)',
    vibe: '어디서나 눈에 띄는 시원한 이목구비와 리더십',
    lookM: '183cm · 선이 굵고 훤칠한 호랑이·늑대상',
    lookF: '167cm · 시원하고 세련된 고양이상',
    placePrefix: '새 프로젝트·여행지 근처',
    place: '새로운 프로젝트 현장이나 출장·여행지, 활기찬 시작의 자리',
    mbti: 'ENTJ / ENFJ',
    surname: '강·조',
    feature: '네 인생의 스케일을 한 단계 넓혀주고 앞장서서 길을 여는 리더형 상대',
    firstImpressionQuote: '걸어 들어올 때부터 공기가 달라져서, 네가 먼저 호기심을 느끼게 될 사람이야.',
    marriageDynamic: '서로의 커리어 성장을 자극하며 맞벌이·공동 사업에서 시너지가 폭발하는 파워 커플형 인연',
  },
  3: {
    branchKo: '묘목(卯木)',
    vibe: '다정하고 감각적이며 옷차림이 세련된 동안 인상',
    lookM: '181cm · 웃을 때 눈매가 접히는 다정한 강아지상',
    lookF: '164cm · 사랑스럽고 감각적인 토끼·여우상',
    placePrefix: '전시·취향 모임 근처',
    place: '전시회·북토크·취향 소모임이나 감각적인 골목 단골 브런치 카페',
    mbti: 'ENFP / ESFP',
    surname: '최·윤',
    feature: '다정한 표현과 섬세한 스킨십으로 네 방어벽을 스르르 녹일 로맨티스트',
    firstImpressionQuote: '웃는 얼굴이 너무 해맑고 다정해서, 네가 세워둔 경계심이 첫날부터 무너질 사람이야.',
    marriageDynamic: '연애하듯 알콩달콩 취미를 공유하며 평생 친구이자 연인으로 살아가는 도화 로맨스형 인연',
  },
  4: {
    branchKo: '진토(辰土)',
    vibe: '스케일이 크고 묘한 카리스마가 흐르는 인상',
    lookM: '182cm · 콧대가 높고 분위기 있는 공룡·늑대상',
    lookF: '166cm · 도도하면서도 우아한 여우상',
    placePrefix: '대형 행사·지인 소개 자리',
    place: '사람이 많이 모이는 업계 행사나 신뢰하는 지인이 주선한 저녁 자리',
    mbti: 'ENTP / INTJ',
    surname: '장·임',
    feature: '평범한 틀에 갇히지 않는 야망가로, 네게 넓은 세상을 선물할 상대',
    firstImpressionQuote: '처음엔 조금 어려워 보이는데, 대화를 시작하면 의외의 유머에 빨려 들어가게 될 사람이야.',
    marriageDynamic: '큰 파도를 함께 넘으며 중년 이후 사회적 명예와 자산을 크게 일구는 대기만성형 부부 인연',
  },
  5: {
    branchKo: '사화(巳火)',
    vibe: '지적이고 섹시하며 대화가 막힘없이 통하는 인상',
    lookM: '180cm · 날렵한 턱선의 스마트한 여우·고양이상',
    lookF: '166cm · 세련되고 매혹적인 고양이상',
    placePrefix: '도심 다이닝·네트워킹 자리',
    place: '도심 핫플레이스 다이닝이나 직무 네트워킹·공항·역세권 라운지',
    mbti: 'ENTP / ESTJ',
    surname: '한·오',
    feature: '센스와 경제 관념이 모두 뛰어나 연애와 현실을 완벽히 챙기는 능력자',
    firstImpressionQuote: '말 한마디 한마디에 센스가 넘쳐서, 시간 가는 줄 모르고 밤새 대화하게 될 사람이야.',
    marriageDynamic: '서로의 프라이버시와 세련된 라이프스타일을 지켜주는 도회적 파트너십 부부 인연',
  },
  6: {
    branchKo: '오화(午火)',
    vibe: '화려한 도화살과 솔직한 에너지가 넘치는 호감형',
    lookM: '182cm · 시원한 미소의 하이틴 배우상',
    lookF: '165cm · 화사하고 시선을 끄는 사슴·여우상',
    placePrefix: '공연·활기찬 핫플 근처',
    place: '콘서트·페스티벌·스포츠 관람이나 에너지가 살아있는 루프탑·펍',
    mbti: 'ESFJ / ENFP',
    surname: '서·신',
    feature: '밀당 없이 직진으로 호감을 표현해 네 심장을 다시 뛰게 만들 열정파',
    firstImpressionQuote: '숨기지 않는 직진 눈빛 때문에 첫 만남 직후부터 네 머릿속을 온통 채울 사람이야.',
    marriageDynamic: '감정을 숨기지 않고 뜨겁게 사랑하며 집안에 활기와 웃음이 끊이지 않는 태양형 부부 인연',
  },
  7: {
    branchKo: '미토(未土)',
    vibe: '온화하고 품위 있으며 정서적 안정감을 주는 인상',
    lookM: '178cm · 부드럽고 젠틀한 온미남 사슴상',
    lookF: '163cm · 따뜻하고 분위기 있는 단아한 사슴상',
    placePrefix: '오랜 지인 모임·서점 근처',
    place: '오래 알고 지낸 지인 모임이나 조용한 독립서점·숲길 산책로 카페',
    mbti: 'INFJ / ISFP',
    surname: '권·황',
    feature: '네 예민함과 상처까지 조용히 감싸 안아 끝내 결혼을 결심하게 할 안식처',
    firstImpressionQuote: '자극적인 스파크보다, 곁에 앉아만 있어도 호흡이 편안해지는 온기를 가진 사람이야.',
    marriageDynamic: '비바람 부는 날 가장 든든한 내 편이 되어주며 말년으로 갈수록 해로하는 백년해로형 인연',
  },
  8: {
    branchKo: '신금(申金)',
    vibe: '일머리가 뛰어나고 유머 감각이 세련된 능력자 인상',
    lookM: '181cm · 깔끔한 셔츠핏의 냉미남·여우상',
    lookF: '166cm · 똑 부러지고 세련된 냉미녀상',
    placePrefix: '협업·비즈니스 허브 근처',
    place: '이직·외부 협업 미팅이나 도심 금융·IT 상권의 모던한 카페·와인바',
    mbti: 'ESTP / ENTJ',
    surname: '송·안',
    feature: '문제 해결력이 탁월해 네가 위기일 때 가장 현실적인 해답을 줄 파트너',
    firstImpressionQuote: '일 처리하는 깔끔한 태도와 여유로운 눈빛에 네가 먼저 호감을 느끼게 될 사람이야.',
    marriageDynamic: '감정 소모 없이 합리적으로 소통하며 두 사람의 소득과 자산을 빠르게 증식시키는 스마트 부부 인연',
  },
  9: {
    branchKo: '유금(酉金)',
    vibe: '자기 관리가 철저하고 하얗고 반듯한 귀티 인상',
    lookM: '180cm · 피부가 깨끗하고 단정한 귀공자상',
    lookF: '164cm · 새하얗고 정교한 이목구비의 고양이상',
    placePrefix: '프라이빗 모임·운동 클래스',
    place: '프라이빗 와인·테니스·골프·필라테스 등 자기관리 클래스나 파인다이닝',
    mbti: 'ISTP / INTJ',
    surname: '유·전',
    feature: '아무에게나 곁을 안 주지만, 한 번 내 사람으로 인정하면 순정을 다하는 도화 귀인',
    firstImpressionQuote: '차가운 듯 단정한 첫인상 뒤에, 너에게만 보여주는 다정한 반전 미소가 치명적인 사람이야.',
    marriageDynamic: '높은 안목과 품격을 공유하며 주변의 부러움을 사는 귀빈(貴賓)형 부부 인연',
  },
  10: {
    branchKo: '술토(戌土)',
    vibe: '한번 내 사람이면 끝까지 지키는 듬직한 순정파 인상',
    lookM: '182cm · 선이 깊고 눈빛이 진중한 대형견상',
    lookF: '165cm · 차분하고 깊은 분위기의 강아지상',
    placePrefix: '생활권 동선·오랜 인맥 자리',
    place: '집 근처 익숙한 생활권 동선이나 옛 인연·동문·오랜 지인이 엮인 자리',
    mbti: 'ENFJ / ISTJ',
    surname: '홍·고',
    feature: '가벼운 유혹에 절대 흔들리지 않고 네 곁을 평생의 성벽처럼 지킬 의리파',
    firstImpressionQuote: '처음 본 순간부터 이상하게 오래 알고 지낸 사람처럼 마음 한구석이 놓이는 사람이야.',
    marriageDynamic: '시간이 흐를수록 신뢰가 깊어지고 가정의 울타리를 무엇보다 소중히 여기는 수호성 부부 인연',
  },
  11: {
    branchKo: '해수(亥水)',
    vibe: '다정다감하고 포용력이 깊어 대화가 편안한 인상',
    lookM: '181cm · 선하고 부드러운 눈웃음의 대형견상',
    lookF: '164cm · 부드럽고 청순한 물망초 같은 인상',
    placePrefix: '저녁 미식 모임·여행지 근처',
    place: '분위기 좋은 심야 미식 공간이나 바닷가·휴양지 여행, 문화 예술 모임',
    mbti: 'INFP / ENFJ',
    surname: '문·양',
    feature: '풍부한 공감력과 재복(財福)을 함께 품고 들어와 네 삶을 풍요롭게 할 복덩이',
    firstImpressionQuote: '목소리 톤과 웃음소리가 유독 듣기 좋아서, 헤어지고 집 가는 길에 계속 생각날 사람이야.',
    marriageDynamic: '정서적 교감과 식복·재물복이 함께 따라붙어 결혼 후 삶의 여유가 커지는 풍요형 부부 인연',
  },
};

// 4 Seasonal Birth Commands (월령 계절 조후 분기)
const SEASON_META = {
  spring: {
    labelKo: '봄철 목왕절(寅·卯·辰월)',
    climateKo: '만물이 땅을 뚫고 솟구치는 봄의 생동감(木旺)을 월령에 품고 태어나, 새로운 판을 기획하고 시작하는 추진력과 회복 탄력성이 남달라.',
    johooAdviceKo: '봄 기운이 강할수록 가지를 치듯 우선순위를 솎아내야 열매가 굵어진다. 벌여놓은 일을 수확으로 묶어줄 화(火)의 표현력과 금(金)의 결단력이 들어올 때 인생이 크게 점프해.',
  },
  summer: {
    labelKo: '여름철 화왕절(巳·午·未월)',
    climateKo: '태양이 가장 높이 치솟는 여름의 열기(火旺)를 월령에 품고 태어나, 어디서든 존재감이 뚜렷하고 속도감 있게 승부를 보는 폭발력이 강해.',
    johooAdviceKo: '열기가 과열되면 번아웃이나 성급한 결정이 따르기 쉬우니, 머리를 차갑게 식혀줄 수(水)의 조후(調候) 여유와 현금을 묶어두는 냉정한 시스템이 네 평생의 수호신이야.',
  },
  autumn: {
    labelKo: '가을철 금왕절(申·酉·戌월)',
    climateKo: '알곡을 추수하고 서리가 내리는 가을의 결실기(金旺)에 태어나, 공사 구분이 명확하고 허세보다 실질적인 결과와 완성도를 중시하는 프로 기질이 뼈대에 박혀 있어.',
    johooAdviceKo: '기준이 너무 서늘해지면 사람이 어려워할 수 있으니, 온기를 불어넣는 화(火)의 소통과 유연하게 흐르는 수(水)의 포용력을 더할 때 큰 재물과 귀인이 동시에 머문다.',
  },
  winter: {
    labelKo: '겨울철 수왕절(亥·子·丑월)',
    climateKo: '깊은 밤과 응축된 에너지를 품은 겨울의 지혜기(水旺)에 태어나, 겉으론 조용해 보여도 남들이 못 보는 판의 이면과 본질을 꿰뚫는 통찰력이 압도적이야.',
    johooAdviceKo: '생각이 깊어 몸이 늦게 움직이면 기회를 놓칠 수 있으니, 얼어붙은 땅을 녹여줄 화(火)의 실행력과 목(木)의 도전 정신을 점화하는 순간 잠재력이 거대한 폭발을 일으킨다.',
  },
};

// 5 Dominant Ten-God Group Narratives (십성 주도 세력 분기)
const TENGOD_GROUP_META = {
  비겁: {
    nameKo: '비겁(比劫 · 주체·독립성)',
    loveTimelineTitle: '내 자존심을 내려놓게 만들 강렬한 맞수 인연이 들어오는 달',
    careerTimelineTitle: '남의 밑을 벗어나 내 이름값과 주도권이 우뚝 서는 달',
    interpersonalKo: '주체성이 워낙 뚜렷해 상하 관계보다 대등하게 실력을 인정하는 파트너에게만 곁을 내주는 스타일이야. 어설프게 너를 통제하려는 사람과는 반드시 부딪히니 독립적인 거리를 아는 사람이 귀인이 돼.',
    lovePatternKo: '연애에서도 대등한 텐션과 리스펙트가 핵심이야. 구속하려 들면 도망가고 싶고, 각자의 영역을 멋지게 지키는 사람에게 오히려 순정을 다 바치게 돼.',
    careerStrategyKo: '누군가의 지시를 그대로 따르는 부품 역할보다는 독립 프로젝트, 전문 프리랜서, 내 지분이 걸린 사업·성과급 포지션에서 남들의 두세 배 에너지를 뽑아낸다.',
  },
  식상: {
    nameKo: '식상(食傷 · 표현·천재성)',
    loveTimelineTitle: '네 매력과 도화 스파크가 폭발해 상대가 먼저 다가오는 달',
    careerTimelineTitle: '네 감각과 기술이 입소문을 타며 몸값·단가가 급등하는 달',
    interpersonalKo: '말 한마디, 센스 하나로 사람의 호감을 단숨에 사는 매력이 있어. 다만 틀에 박힌 권위주의자나 답답하고 눈치 없는 유형과 함께 있으면 기운이 급격히 빨려 나가니 일찌감치 선을 그어야 해.',
    lovePatternKo: '티키타카와 감각적인 코드가 안 맞으면 아무리 조건이 좋아도 마음이 안 움직여. 네 솔직한 표현과 유머를 사랑스럽게 받아주는 사람과 만날 때 최고의 로맨스가 열린다.',
    careerStrategyKo: '기획, 콘텐츠, 기술, 브랜딩, 세일즈, 교육처럼 네 머리와 입, 손끝에서 직접 가치를 만들어내는 분야에서 대체 불가능한 무기를 쥐게 될 명식이야.',
  },
  재성: {
    nameKo: '재성(財星 · 현실·재물감각)',
    loveTimelineTitle: '현실 감각과 다정함을 겸비한 결혼 적령기 인연이 열리는 달',
    careerTimelineTitle: '묶여 있던 자금이 풀리고 굵직한 현금·인센티브가 꽂히는 달',
    interpersonalKo: '빈말보다 실질적인 결과와 기브앤테이크가 분명한 깔끔한 인간관계를 선호해. 감정만 앞세워 징징대거나 돈 계산이 흐릿한 사람은 본능적으로 멀리하는 현명함이 있어.',
    lovePatternKo: '설렘만큼이나 상대의 생활력, 미래 계획, 현실적인 안정감을 중요하게 봐. 함께 미래의 자산과 라이프스타일을 설계할 수 있는 사람에게 가장 깊게 정착한다.',
    careerStrategyKo: '돈의 흐름과 시장의 수요를 읽는 후각이 탁월해. 재무, 유통, 투자, 커머스, 비즈니스 개발처럼 숫자로 성과가 찍히는 최전선에서 가장 빠르게 부를 축적한다.',
  },
  관성: {
    nameKo: '관성(官星 · 명예·책임감)',
    loveTimelineTitle: '반듯한 신뢰와 책임감을 갖춘 정식 배우자 인연이 맺어지는 달',
    careerTimelineTitle: '승진·합격·이직 스카우트 등 사회적 타이틀이 격상되는 달',
    interpersonalKo: '예의와 선, 약속을 지키는 태도를 가장 먼저 보지. 덕분에 윗사람이나 사회적 지위가 있는 귀인들에게 신임을 크게 얻지만, 네가 모든 책임을 혼자 떠안느라 피로해지기 쉬워.',
    lovePatternKo: '가볍게 스쳐 가는 인스턴트 연애는 체질에 안 맞아. 사회적으로도 반듯하고 말과 행동이 일치하는 사람, 내 사람에게 확실한 명분과 확신을 주는 인연과 길게 간다.',
    careerStrategyKo: '탄탄한 시스템이 있는 조직, 공공·대기업·전문 라이선스 영역, 혹은 명확한 직함과 권한이 주어지는 리더 포지션에서 명예와 연봉이 함께 따라붙는다.',
  },
  인성: {
    nameKo: '인성(印星 · 지혜·문서복)',
    loveTimelineTitle: '네 깊은 속내를 말없이 알아주고 감싸줄 정신적 귀인이 오는 달',
    careerTimelineTitle: '자격·학위·부동산·장기 계약 등 평생 갈 문서운이 잡히는 달',
    interpersonalKo: '사람의 의도를 깊게 읽고 품어주는 어른스러운 아우라가 있어 주변에서 고민 상담을 많이 해올 거야. 다만 받기만 하고 당연하게 여기는 에너지 뱀파이어는 단호히 걸러내야 해.',
    lovePatternKo: '외모보다 대화의 깊이와 정서적 안정감, 나를 진심으로 아껴주고 배려해 주는 온기에 마음이 열려. 내가 먼저 애쓰기보다 나를 귀하게 대접해 주는 사람과 만날 때 복이 터진다.',
    careerStrategyKo: '단기 체력전보다 지식, 라이선스, IP(지식재산), 연구·기획, 부동산·문서 권리처럼 시간이 지날수록 가치가 쌓이는 무형·유형 자산을 쥐어야 크게 성공한다.',
  },
};

// 5 Distinct Wealth Archetypes (재물 그릇 유형 분기)
const WEALTH_ARCHETYPES = {
  siksang_brand: {
    key: 'siksang_brand',
    nameKo: '식상생재 기술·브랜드 폭발형',
    nameEn: 'Skill & Personal-Brand Multiplier',
    nameId: 'Pengganda Keahlian & Personal Brand',
    nameJa: '食傷生財・技術ブランド爆発型',
    headlineTop: '넌 내 기술과 이름값이 곧 돈이 되는',
    headlineRed: '식상생재 브랜드 폭발형 팔자구나',
    headlineTopEn: 'Your rare skill & personal brand ignite',
    headlineRedEn: 'exponential creator-wealth flow',
    headlineTopId: 'Keahlian dan nama pribadimu memicu',
    headlineRedId: 'lonjakan rezeki personal brand yang pesat',
    headlineTopJa: 'あなたの技術と名前そのものが富を生む',
    headlineRedJa: '食傷生財のブランド爆発型宿命だ',
    baseGauge: 64,
    strategySummary: '남의 월급봉투만 쳐다볼 사주가 아니야. 네 기획력·전문 기술·콘텐츠가 입소문을 타는 순간 단가와 현금흐름이 계단식으로 점프하는 구조다.',
    strategySummaryEn: 'Your output stars directly feed your wealth palace: monetizing specialized skills, IP, or your own brand unlocks nonlinear income jumps.',
    strategySummaryId: 'Bintang ekspresi kamu langsung mengaliri Istana Finansial: monetisasi keahlian khusus, karya kreatif, atau personal brand membuka lonjakan penghasilan berkali lipat.',
  },
  pyeonjae_scale: {
    key: 'pyeonjae_scale',
    nameKo: '편재대발 사업·투자 스케일형',
    nameEn: 'Venture & Market-Wave High-Scaler',
    nameId: 'Penggerak Skala Bisnis & Investasi Besar',
    nameJa: '偏財大発・事業投資スケール型',
    headlineTop: '넌 푼돈이 아니라 큰 물결을 타서',
    headlineRed: '한 번에 자릿수를 바꿀 큰 그릇이야',
    headlineTopEn: 'Built not for pennies, but for riding',
    headlineRedEn: 'major market waves into 7-figure scale',
    headlineTopId: 'Bukan cuma recehan, kamu ditakdirkan',
    headlineRedId: 'menangkap gelombang pasar ke skala miliaran',
    headlineTopJa: '小銭ではなく大きな潮流を掴んで',
    headlineRedJa: '一気に桁を変える偏財大発の器だ',
    baseGauge: 76,
    strategySummary: '고정급보다 시장의 흐름, 사업 확장, 인센티브, 우량 투자 타이밍을 잡았을 때 목돈이 덩어리로 꽂히는 편재(偏財) 승부사 구조야.',
    strategySummaryEn: 'Dynamic windfall wealth (Pyeonjae) dominates your chart: strategic deals, equity, and market expansion multiply your net worth rapidly.',
    strategySummaryId: 'Rezeki skala besar (Pyeonjae) mendominasi Sajumu: ekspansi bisnis, komisi strategis, dan momentum investasi melipatgandakan nilai asetmu dengan cepat.',
  },
  jeongjae_asset: {
    key: 'jeongjae_asset',
    nameKo: '정재축적 문서·알짜자산 수성형',
    nameEn: 'Prime Real-Asset & Document Compounder',
    nameId: 'Pengumpul Properti & Aset Kokoh',
    nameJa: '正財蓄積・不動産優良資産守成型',
    headlineTop: '넌 새는 돈 없이 차곡차곡 문서를 쥐어',
    headlineRed: '결국 알짜 건물·자산가가 될 팔자야',
    headlineTopEn: 'Zero leakage, steady compounding into',
    headlineRedEn: 'prime real estate & sovereign assets',
    headlineTopId: 'Tanpa kebocoran uang, aset dan sertifikat terkumpul',
    headlineRedId: 'menjadi kekayaan properti yang kokoh',
    headlineTopJa: '漏れなく着実に権利と文書を積み上げ',
    headlineRedJa: '最終的に優良資産家になる正財宿命だ',
    baseGauge: 52,
    strategySummary: '일확천금 투기보다 흔들리지 않는 현금흐름을 부동산·청약·배당·우량 문서로 잠가둘 때 누구도 못 건드리는 알짜 부자가 되는 정재(正財) 명식이야.',
    strategySummaryEn: 'Orthodox wealth (Jeongjae) anchors your chart: locking cashflow into real estate, deeds, and compounding assets builds an unshakable fortress.',
    strategySummaryId: 'Rezeki stabil (Jeongjae) menjadi jangkar Sajumu: mengunci arus kas ke properti, sertifikat, dan instrumen jangka panjang membangun benteng finansial anti-guncang.',
  },
  gwanin_jump: {
    key: 'gwanin_jump',
    nameKo: '관인상생 명예·연봉 점프형',
    nameEn: 'Prestige, License & Executive Jump',
    nameId: 'Lonjakan Karier, Jabatan & Penghasilan Eksekutif',
    nameJa: '官印相生・名誉年収ジャンプ型',
    headlineTop: '넌 직함과 라이선스가 올라갈수록',
    headlineRed: '몸값과 문서복이 함께 터지는 팔자야',
    headlineTopEn: 'Rising titles, credentials & authority',
    headlineRedEn: 'unlock executive compensation & deeds',
    headlineTopId: 'Semakin tinggi jabatan dan kredibilitasmu,',
    headlineRedId: 'semakin melesat lonjakan gaji & asetmu',
    headlineTopJa: '肩書きと資格・信頼が高まるほど',
    headlineRedJa: '報酬と文書運が一気に跳ねる官印宿命だ',
    baseGauge: 58,
    strategySummary: '돈을 무리하게 쫓기보다 내 직함·자격·스카우트 명예를 높이면 고연봉과 고급 정보, 문서 자산이 자연스럽게 따라붙는 관인상생(官印相生) 구조야.',
    strategySummaryEn: 'Authority and Seal stars align: upgrading your title, credentials, and institutional leverage attracts top-tier compensation and prime property.',
    strategySummaryId: 'Bintang Otoritas dan Lisensi selaras: menaikkan posisi, sertifikasi, dan reputasi profesional otomatis menarik kompensasi level atas serta aset properti.',
  },
  bigeop_indep: {
    key: 'bigeop_indep',
    nameKo: '비겁독립 내 이름값·독립 파이프라인형',
    nameEn: 'Sovereign Founder & Independent Pipeline',
    nameId: 'Founder Mandiri & Sumber Cuan Atas Nama Sendiri',
    nameJa: '比劫独立・自己名義パイプライン型',
    headlineTop: '넌 남 좋은 일 시키는 걸 끝내고',
    headlineRed: '내 명의 파이프라인으로 크게 일굴 팔자야',
    headlineTopEn: 'Once you stop building others’ dreams,',
    headlineRedEn: 'your own sovereign pipeline scales fast',
    headlineTopId: 'Begitu membangun bisnis atas nama sendiri,',
    headlineRedId: 'arus finansial mandirimu langsung melesat kencang',
    headlineTopJa: '他人のための労働を卒業し自分の名義で',
    headlineRedJa: '独立パイプラインを築いて大成する宿命だ',
    baseGauge: 68,
    strategySummary: '동업이나 애매한 배분보다 100% 네 주도권과 지분이 명확한 독립 파이프라인을 구축할 때 수입의 상한선이 사라지는 독립군 재물 구조야.',
    strategySummaryEn: 'Self-star power demands full ownership: solo ventures, equity control, and direct monetization outperform shared partnerships.',
    strategySummaryId: 'Energi mandiri menuntut kendali penuh: usaha milik sendiri, kepemilikan saham jelas, dan monetisasi langsung jauh lebih cuan dibanding bagi hasil abu-abu.',
  },
};

// 6 Classical Branch Clash Pairs (육충 위기 유형 분기 by dayBranch.idx)
const CRISIS_CLASH_PAIRS = {
  ja_o: {
    key: 'ja_o',
    clashNameKo: '자오충(子午沖) · 멘탈·수면 과열과 성급한 결정',
    headlineTop: '머릿속 열기가 과열되는 분기점엔',
    headlineRed: '수면 리듬과 욱하는 결정을 조심해야 해',
    headlineTopEn: 'When the Rat-Horse fire-water clash peaks,',
    headlineRedEn: 'guard against burnout & impulsive exits',
    headlineTopId: 'Saat benturan Api-Air memuncak tajam,',
    headlineRedId: 'jaga kualitas tidur & hindari keputusan impulsif',
    headlineTopJa: '子午の気が激しくぶつかる転換期には',
    headlineRedJa: '睡眠不足と衝動的な決断を最も警戒せよ',
    dipYear: 2026,
    seals: ['수면·번아웃 멘탈 과열 주의', '홧김에 던지는 사표·이별 금물'],
    sealsEn: ['Guard Sleep & Nervous Burnout', 'No Impulsive Resignation / Breakup'],
    sealsId: ['Jaga Tidur & Cegah Burnout Mental', 'Hindari Resign atau Putus Saat Emosi'],
    sealsJa: ['睡眠・メンタル過熱に注意', '感情的な退職・別れは厳禁'],
    detailKo: '물(子)과 불(午)이 정면으로 맞부딪치는 자오충 기운이 건드려질 땐, 평소 침착하던 너도 밤잠이 얕아지고 한순간 감정 스파크로 판을 엎고 싶어져. 밤 11시 이후에 내리는 결정은 무조건 다음 날 아침으로 미뤄야 손해를 막는다.',
  },
  chuk_mi: {
    key: 'chuk_mi',
    clashNameKo: '축미충(丑未沖) · 지인 금전·보증과 가족 문서',
    headlineTop: '인정(人情)이 발목을 잡는 시기엔',
    headlineRed: '지인 금전 거래와 가족 문서를 조심해',
    headlineTopEn: 'During the Ox-Goat earth-vault clash,',
    headlineRedEn: 'never mix personal loans or family deeds',
    headlineTopId: 'Saat benturan Tanah mengguncang brankas aset,',
    headlineRedId: 'hindari pinjaman teman & urusan surat keluarga',
    headlineTopJa: '丑未の庫が開く転換期には',
    headlineRedJa: '知人との金銭貸借と家族文書に要注意だ',
    dipYear: 2027,
    seals: ['지인 금전 대여·보증 절대 금물', '가족·친척 공동명의 문서 주의'],
    sealsEn: ['Zero Personal Loans or Co-Signing', 'Verify Family & Joint Property Deeds'],
    sealsId: ['Jangan Pinjamkan Uang ke Teman', 'Cek Teliti Dokumen Aset Keluarga'],
    sealsJa: ['知人への金銭貸借・保証は厳禁', '親族・共同名義の契約書に注意'],
    detailKo: '축토와 미토가 부딪치면 잠겨 있던 금고(墓庫)가 흔들려. 남이 아니라 꼭 가까운 지인, 선후배, 가족이 아쉬운 소리를 하며 돈이나 명의를 빌려달라고 할 때가 최대 고비야. 차라리 소액을 선물하고 말지 대출·보증·공동명의는 절대 엮이지 마.',
  },
  in_sin: {
    key: 'in_sin',
    clashNameKo: '인신충(寅申沖) · 급격한 이동·이직과 계약 분쟁',
    headlineTop: '역마와 이동수가 거세지는 해엔',
    headlineRed: '성급한 이직과 계약서 독소조항을 조심해',
    headlineTopEn: 'When Tiger-Monkey movement energy surges,',
    headlineRedEn: 'audit every contract clause before leaping',
    headlineTopId: 'Saat energi perpindahan karier memuncak,',
    headlineRedId: 'cek setiap pasal kontrak sebelum pindah',
    headlineTopJa: '寅申の駅馬が激しく動く時期には',
    headlineRedJa: '性急な転職と契約書の条項に目を光らせよ',
    dipYear: 2028,
    seals: ['계약서 특약·독소조항 정밀 확인', '급한 이동·운전 및 과속 주의'],
    sealsEn: ['Audit Fine Print & Exit Clauses', 'Caution in Travel, Driving & Moves'],
    sealsId: ['Periksa Pasal Tersembunyi di Kontrak', 'Hati-hati Saat Perjalanan & Pindah Kerja'],
    sealsJa: ['契約書の特約・不利条項を精査', '急な移動・運転・スケジュール過密注意'],
    detailKo: '인목과 신금이 부딪치는 인신충 시기에는 자리 변동, 부서 이동, 스카우트, 이사처럼 몸이 바쁘게 움직이는 일이 몰려와. 겉만 화려한 조건에 도장부터 찍지 말고 지분·위약금·업무 범위를 문서로 못 박아야 뒤탈이 없다.',
  },
  myo_yu: {
    key: 'myo_yu',
    clashNameKo: '묘유충(卯酉沖) · 인간관계 구설과 예민한 손절',
    headlineTop: '도화와 시선이 집중되는 전환기엔',
    headlineRed: '가까운 사이 구설수와 예민한 손절을 조심해',
    headlineTopEn: 'As spotlight and Peach-Blossom tension rise,',
    headlineRedEn: 'watch out for gossip & razor-sharp fallouts',
    headlineTopId: 'Saat sorotan dan daya tarik meningkat,',
    headlineRedId: 'waspadai gosip orang dekat & salah paham',
    headlineTopJa: '卯酉の桃花と視線が集まる時期には',
    headlineRedJa: '身近な口舌トラブルと鋭すぎる絶縁に注意',
    dipYear: 2027,
    seals: ['사생활·비밀 공유 구설수 주의', '사소한 오해로 인한 귀인 손절 주의'],
    sealsEn: ['Keep Private Plans Confidential', 'Avoid Cutting Ties Over Minor Friction'],
    sealsId: ['Jaga Privasi Rencana Besarmu', 'Hindari Putus Relasi karena Salah Paham Kecil'],
    sealsJa: ['秘密の共有・口舌トラブル注意', '些細な誤解での人間関係リセット注意'],
    detailKo: '묘목과 유금이 맞서는 묘유충 구간에는 네가 잘나갈수록 주변의 은근한 시기와 말 옮기기가 끼어들기 쉬워. 아직 확정되지 않은 이직·연애·돈 자랑은 입 밖으로 내지 말고, 연인이나 동료에게 날 선 팩폭 한마디만 참으면 액운이 비켜간다.',
  },
  jin_sul: {
    key: 'jin_sul',
    clashNameKo: '진술충(辰戌沖) · 부동산·묶인 자금과 고집 충돌',
    headlineTop: '판의 주도권이 맞부딪치는 시기엔',
    headlineRed: '묶이는 목돈과 자존심 기싸움을 조심해야 해',
    headlineTopEn: 'When Dragon-Dog authority clashes arrive,',
    headlineRedEn: 'keep cash liquid & drop ego standoffs',
    headlineTopId: 'Saat benturan otoritas terjadi,',
    headlineRedId: 'amankan dana tunai cair & redam adu ego',
    headlineTopJa: '辰戌の主導権がぶつかる転換期には',
    headlineRedJa: '資金の固定化と意地の張り合いに警戒せよ',
    dipYear: 2028,
    seals: ['현금 유동성 확보·묶인 자금 주의', '동업자·상사와의 자존심 대립 금물'],
    sealsEn: ['Protect Cash Liquidity Reserves', 'Avoid Ego Standoffs With Bosses/Partners'],
    sealsId: ['Siapkan Cadangan Dana Tunai Likuid', 'Hindari Adu Ego dengan Atasan atau Partner'],
    sealsJa: ['現金の流動性確保・塩漬け投資注意', '上司やパートナーとの意地の衝突厳禁'],
    detailKo: '진토와 술토가 충돌하는 진술충 흐름에서는 내 고집과 상대의 고집이 정면으로 맞붙거나 현금이 긴 기간 묶이는 일이 생기기 쉬워. 현금 비중을 최소 30% 이상 비워두고, 이기는 말싸움보다 실리를 챙기는 유연함을 택해.',
  },
  sa_hae: {
    key: 'sa_hae',
    clashNameKo: '사해충(巳亥沖) · 과로·번아웃과 변동성 투기',
    headlineTop: '생각과 스케줄이 동시에 폭주할 땐',
    headlineRed: '체력 방전과 단기 투기 유혹을 조심해야겠어',
    headlineTopEn: 'When Snake-Pig velocity overloads your schedule,',
    headlineRedEn: 'reject high-risk speculation & overwork',
    headlineTopId: 'Saat jadwal dan pikiran terlalu padat,',
    headlineRedId: 'tolak spekulasi berisiko tinggi & kelelahan fisik',
    headlineTopJa: '巳亥の変動気が渦巻く時期には',
    headlineRedJa: '過労バーンアウトと短期投機の誘惑を断て',
    dipYear: 2026,
    seals: ['무리한 단타·레버리지 투기 금지', '면역력·소화기 과로 신호 주의'],
    sealsEn: ['No High-Leverage Short-Term Bets', 'Watch Immunity & Overwork Signals'],
    sealsId: ['Hindari Spekulasi Instan Berisiko Tinggi', 'Jaga Imunitas & Sinyal Kelelahan Tubuh'],
    sealsJa: ['短期ハイリスク投機・レバレッジ厳禁', '過労による免疫・胃腸シグナルに注意'],
    detailKo: '사화와 해수가 부딪치는 사해충 구간에는 벌려놓은 일은 많은데 마음이 조급해져 한 방에 만회하려는 단타·변동성 유혹이 들어오기 쉬워. 몸의 배터리가 먼저 깎이면 판단력이 흐려지니 스케줄을 70%로 줄이고 본업 현금흐름만 단단히 잠가둬.',
  },
};

function getClashPairByBranch(branchIdx) {
  const idx = ((branchIdx % 12) + 12) % 12;
  if (idx === 0 || idx === 6) return CRISIS_CLASH_PAIRS.ja_o;
  if (idx === 1 || idx === 7) return CRISIS_CLASH_PAIRS.chuk_mi;
  if (idx === 2 || idx === 8) return CRISIS_CLASH_PAIRS.in_sin;
  if (idx === 3 || idx === 9) return CRISIS_CLASH_PAIRS.myo_yu;
  if (idx === 4 || idx === 10) return CRISIS_CLASH_PAIRS.jin_sul;
  return CRISIS_CLASH_PAIRS.sa_hae;
}

function getSeasonKeyByMonthBranch(branchIdx) {
  const idx = ((branchIdx % 12) + 12) % 12;
  if (idx === 2 || idx === 3 || idx === 4) return 'spring';
  if (idx === 5 || idx === 6 || idx === 7) return 'summer';
  if (idx === 8 || idx === 9 || idx === 10) return 'autumn';
  return 'winter';
}

const LOVE_STATUS_MENT = {
  '솔로예요': '지금 혼자라고 조급해할 필요 전혀 없어. 어설픈 인연을 비워둔 자리에 제대로 된 대운의 인연이 들어오려고 판이 짜이는 중이거든.',
  '짝사랑·썸': '지금 신경 쓰이는 그 사람 때문에 마음이 꽤 복잡하겠군. 밀고 당기는 기류 속에서 누가 주도권을 쥐게 될지 사주에 선명하게 나와 있어.',
  '애인 있어요': '지금 만나는 사람과 이대로 쭉 가도 될지, 아니면 새로운 변수가 생길지 은근히 마음 한구석이 걸렸을 거야. 배우자궁의 합충이 답을 쥐고 있어.',
  '재회 원해요': '끊어진 듯 끊어지지 않은 인연의 실이 아직 네 명식에 남아 있군. 그 사람에게 다시 연락운이 열리는 달과 재회 후의 결말까지 냉정하게 봐줄게.',
  '결혼했어요': '결혼은 끝이 아니라 두 사주가 맞물려 돌아가는 진짜 대운의 시작이지. 배우자와의 재물 합과 다가올 가정 내 전환점을 정확히 짚어줄게.',
};

const JOB_STATUS_MENT = {
  '학생이에요': '지금 준비하는 공부와 진로가 네 평생 밥그릇의 첫 단추야. 네 식상과 관성이 어느 분야에서 가장 큰 보상을 터뜨리는지 딱 정해줄게.',
  '구직 중이에요': '문서운(인성)과 직장운(관성)이 맞물리는 달이 따로 있어. 아무 데나 원서 넣으며 멘탈 깎지 말고, 합격운이 열리는 정확한 시기를 노려야 해.',
  '직장 다녀요': '지금 회사에 남을지, 몸값을 올려 움직일지 고민될 시기지. 네 사주는 남의 밑에서 월급만 받기엔 아까운 무기가 꿈틀거리고 있어.',
  '사업해요': '내 이름으로 판을 벌이는 사주답군. 매출이 폭발하는 시기와 사람·계약서 때문에 현금이 새는 시기만 피하면 자릿수가 달라질 명식이야.',
  '프리랜서예요': '조직의 틀보다 네 기술과 이름값으로 먹고사는 기운이 뚜렷해. 단가를 두 배로 올릴 귀인과 계약운이 언제 붙는지 봐줄게.',
  '잠깐 쉬고 있어요': '지금 멈춰 있는 건 뒤처지는 게 아니라 대운이 바뀌기 직전의 숨 고르기야. 다시 엔진을 걸어야 할 정확한 달을 알려줄게.',
};

/**
 * Extracts Korean given name without family surname for intimate monk dialogue
 */
export function parseKoreanName(rawName = '김민지') {
  const trimmed = String(rawName || '김민지').trim() || '김민지';
  const noSpace = trimmed.replace(/\s+/g, '');
  const isHangul = /^[가-힣]+$/.test(noSpace);
  if (!isHangul) {
    const firstToken = trimmed.split(/\s+/)[0] || trimmed;
    return { full: trimmed, given: firstToken, spaced: `${firstToken}...` };
  }
  const clean = noSpace;
  const twoCharSurnames = ['남궁', '황보', '제갈', '사공', '선우', '독고', '동방', '서문'];
  let given = clean;
  if (clean.length >= 3 && twoCharSurnames.some((s) => clean.startsWith(s))) {
    given = clean.slice(2);
  } else if (clean.length >= 3) {
    given = clean.slice(1);
  }
  const chars = [...given];
  const spaced = chars.length >= 2 ? `${chars[0]}... ${chars.slice(1).join('')}...` : `${given}...`;
  return { full: clean, given, spaced };
}

function getDailyGapja(y, m, d) {
  const jdn = gregorianToJdn(y, m, d);
  const idx = (((jdn + 49) % 60) + 60) % 60;
  return makePillar(idx % 10, idx % 12);
}

function daysInGregorianMonth(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/**
 * Scans astronomical daily Gapja across 2026-2028 to pinpoint authentic Love, Wealth & Caution dates
 * strictly derived from the user's natal Day Stem, Day Branch (Spouse Palace), and Month Branch.
 */
function scanAstronomicalDates(saju, gender, cautionYear) {
  const dayStem = saju.pillars.day.stem;
  const dayBranchIdx = saju.pillars.day.branch.idx;
  const monthBranchIdx = saju.pillars.month.branch.idx;
  const hourBranchIdx = saju.pillars.hour ? saju.pillars.hour.branch.idx : -1;

  const spouseElement = gender === 'male' ? CONTROLS[dayStem.element] : CONTROLLED_BY[dayStem.element];
  const wealthElement = CONTROLS[dayStem.element];
  const outputElement = PRODUCES[dayStem.element];

  //Approximate lunar/solar month branch mapping for 2027 (1..12 Gregorian months -> branch around (m + 0) % 12)
  const monthBranchFor2027 = (m) => (m % 12); // Jan=1(축), Feb=2(인), Mar=3(묘)... Dec=0(자)

  // 1. Scan 2027 months for Love Month & Love Day
  let bestLoveMonth = 3;
  let bestLoveMonthScore = -999;
  for (let m = 1; m <= 12; m++) {
    const mb = monthBranchFor2027(m);
    const mbEl = BRANCHES[mb].element;
    let sc = 0;
    if (YUKHAP_MAP[dayBranchIdx] === mb) sc += 35;
    if ((SAMHAP_PARTNERS[dayBranchIdx] || []).includes(mb)) sc += 26;
    if (mbEl === spouseElement) sc += 22;
    if (CHUNG_MAP[dayBranchIdx] === mb) sc -= 30;
    // Tie-breaker using natal gapja so distinct charts split cleanly across months
    sc += ((saju.pillars.day.gapjaIdx * 5 + saju.pillars.year.gapjaIdx * 3 + m * 7) % 11);
    if (sc > bestLoveMonthScore) {
      bestLoveMonthScore = sc;
      bestLoveMonth = m;
    }
  }

  let bestLoveDay = 14;
  let bestLoveDayScore = -999;
  const loveMaxD = daysInGregorianMonth(2027, bestLoveMonth);
  for (let d = 2; d <= loveMaxD; d++) {
    const p = getDailyGapja(2027, bestLoveMonth, d);
    let sc = 0;
    if (YUKHAP_MAP[dayBranchIdx] === p.branch.idx) sc += 40;
    if ((SAMHAP_PARTNERS[dayBranchIdx] || []).includes(p.branch.idx)) sc += 28;
    if (p.stem.element === spouseElement) sc += 24;
    if (p.branch.element === spouseElement) sc += 16;
    if (CHUNG_MAP[dayBranchIdx] === p.branch.idx) sc -= 40;
    if (hourBranchIdx >= 0 && YUKHAP_MAP[hourBranchIdx] === p.branch.idx) sc += 12;
    sc += ((d * 7 + saju.pillars.month.gapjaIdx + (hourBranchIdx >= 0 ? hourBranchIdx * 3 : 0)) % 9);
    if (sc > bestLoveDayScore) {
      bestLoveDayScore = sc;
      bestLoveDay = d;
    }
  }

  // 2. Scan 2027 months for Wealth Month & Wealth Day (distinct from bestLoveMonth)
  let bestWealthMonth = bestLoveMonth === 10 ? 5 : 10;
  let bestWealthMonthScore = -999;
  for (let m = 1; m <= 12; m++) {
    if (m === bestLoveMonth) continue;
    const mb = monthBranchFor2027(m);
    const mbEl = BRANCHES[mb].element;
    let sc = 0;
    if (mbEl === wealthElement) sc += 32;
    if (mbEl === outputElement) sc += 22;
    if (YUKHAP_MAP[monthBranchIdx] === mb) sc += 20;
    if ((SAMHAP_PARTNERS[monthBranchIdx] || []).includes(mb)) sc += 16;
    if (CHUNG_MAP[monthBranchIdx] === mb) sc -= 25;
    sc += ((saju.pillars.month.gapjaIdx * 7 + saju.pillars.day.gapjaIdx * 3 + m * 5) % 11);
    if (sc > bestWealthMonthScore) {
      bestWealthMonthScore = sc;
      bestWealthMonth = m;
    }
  }

  let bestWealthDay = 11;
  let bestWealthDayScore = -999;
  const wealthMaxD = daysInGregorianMonth(2027, bestWealthMonth);
  for (let d = 2; d <= wealthMaxD; d++) {
    const p = getDailyGapja(2027, bestWealthMonth, d);
    let sc = 0;
    if (p.stem.element === wealthElement) sc += 34;
    if (p.branch.element === wealthElement) sc += 24;
    if (p.stem.element === outputElement) sc += 18;
    if (YUKHAP_MAP[monthBranchIdx] === p.branch.idx || YUKHAP_MAP[dayBranchIdx] === p.branch.idx) sc += 20;
    if (CHUNG_MAP[dayBranchIdx] === p.branch.idx) sc -= 30;
    sc += ((d * 5 + saju.pillars.year.gapjaIdx + (hourBranchIdx >= 0 ? hourBranchIdx * 2 : 0)) % 9);
    if (sc > bestWealthDayScore) {
      bestWealthDayScore = sc;
      bestWealthDay = d;
    }
  }

  // 3. Scan Caution Month & Caution Day in cautionYear where actual branch clash hits Day/Month branch
  let bestCautionMonth = 7;
  let bestCautionMonthScore = -999;
  for (let m = 1; m <= 12; m++) {
    if (cautionYear === 2027 && (m === bestLoveMonth || m === bestWealthMonth)) continue;
    const mb = monthBranchFor2027(m);
    let sc = 0;
    if (CHUNG_MAP[dayBranchIdx] === mb) sc += 44;
    if (CHUNG_MAP[monthBranchIdx] === mb) sc += 32;
    if (BRANCHES[mb].element === CONTROLLED_BY[dayStem.element]) sc += 18;
    sc += ((saju.pillars.day.gapjaIdx * 3 + m * 11 + saju.pillars.year.branch.idx) % 10);
    if (sc > bestCautionMonthScore) {
      bestCautionMonthScore = sc;
      bestCautionMonth = m;
    }
  }

  let bestCautionDay = 16;
  let bestCautionDayScore = -999;
  const cautionMaxD = daysInGregorianMonth(cautionYear, bestCautionMonth);
  for (let d = 2; d <= cautionMaxD; d++) {
    const p = getDailyGapja(cautionYear, bestCautionMonth, d);
    let sc = 0;
    if (CHUNG_MAP[dayBranchIdx] === p.branch.idx) sc += 45;
    if (CHUNG_MAP[monthBranchIdx] === p.branch.idx) sc += 28;
    if (p.stem.element === CONTROLLED_BY[dayStem.element]) sc += 18;
    sc += ((d * 3 + saju.pillars.month.branch.idx + (hourBranchIdx >= 0 ? hourBranchIdx : 0)) % 8);
    if (sc > bestCautionDayScore) {
      bestCautionDayScore = sc;
      bestCautionDay = d;
    }
  }

  // Career turning month (distinct strategic month)
  let careerMonth = ((bestWealthMonth + 2) % 12) + 1;
  if (careerMonth === bestLoveMonth) careerMonth = ((careerMonth + 1) % 12) + 1;

  return {
    spouseElement,
    loveMonth: bestLoveMonth,
    loveDay: bestLoveDay,
    wealthMonth: bestWealthMonth,
    wealthDay: bestWealthDay,
    cautionMonth: bestCautionMonth,
    cautionDay: bestCautionDay,
    careerMonth,
  };
}

/**
 * Computes weighted Ten-God scores across the 4 pillars and selects Dominant Ten-God Group + Wealth Archetype
 */
function analyzeTenGodStructure(saju) {
  const dayStem = saju.pillars.day.stem;
  const specific = {
    비견: 0, 겁재: 0,
    식신: 0, 상관: 0,
    편재: 0, 정재: 0,
    편관: 0, 정관: 0,
    편인: 0, 정인: 0,
  };

  const addPillar = (pillar, isDay, stemW, branchW) => {
    if (!pillar) return;
    if (!isDay) {
      const tgTop = getTenGodKo(dayStem, pillar.stem.element, pillar.stem.polarity);
      specific[tgTop] = (specific[tgTop] || 0) + stemW;
    }
    const tgBot = getBranchTenGodKo(dayStem, pillar.branch.idx);
    specific[tgBot] = (specific[tgBot] || 0) + branchW;
  };

  addPillar(saju.pillars.year, false, 1.0, 1.0);
  addPillar(saju.pillars.month, false, 1.2, 2.4); // Month command carries strongest structural weight
  addPillar(saju.pillars.day, true, 0, 1.6);     // Day branch spouse/inner root
  addPillar(saju.pillars.hour, false, 1.0, 1.2);

  const groups = {
    비겁: Number((specific.비견 + specific.겁재).toFixed(2)),
    식상: Number((specific.식신 + specific.상관).toFixed(2)),
    재성: Number((specific.편재 + specific.정재).toFixed(2)),
    관성: Number((specific.편관 + specific.정관).toFixed(2)),
    인성: Number((specific.편인 + specific.정인).toFixed(2)),
  };

  const sortedGroups = Object.entries(groups).sort((a, b) => b[1] - a[1]);
  const dominantGroup = sortedGroups[0][0];
  const secondaryGroup = sortedGroups[1][0];

  // Determine 1 of 5 distinct Wealth Archetypes from actual Ten-God balance
  let wealthArchKey = 'jeongjae_asset';
  if (dominantGroup === '식상' || (groups.식상 >= 1.8 && groups.재성 >= 1.4)) {
    wealthArchKey = 'siksang_brand';
  } else if (dominantGroup === '재성') {
    wealthArchKey = specific.편재 > specific.정재 ? 'pyeonjae_scale' : 'jeongjae_asset';
  } else if (dominantGroup === '비겁') {
    wealthArchKey = groups.식상 >= groups.관성 ? 'bigeop_indep' : 'pyeonjae_scale';
  } else if (dominantGroup === '관성' || dominantGroup === '인성') {
    if (specific.정재 > 1.3 && groups.관성 < 2.0) {
      wealthArchKey = 'jeongjae_asset';
    } else {
      wealthArchKey = 'gwanin_jump';
    }
  }

  return {
    specific,
    groups,
    dominantGroup,
    secondaryGroup,
    wealthArchetype: WEALTH_ARCHETYPES[wealthArchKey],
  };
}

function buildLocalizedChaptersEn(ctx) {
  const {
    nameInfo, saju, dayPillarHanja, dmSecret, strongestEl, weakestEl,
    spouseTrait, partnerLook, partnerInitialGlobal, dates,
    wealthArch, wealthEstimateGlobal, clashPair, cautionYear,
    curve2026, curve2027, curve2028, curve2029, concern, seasonKey, tenGodInfo,
  } = ctx;
  const dmEn = `${saju.pillars.day.stem.en} ${ELEMENT_META[saju.pillars.day.stem.element].en}`;
  return [
    {
      num: '01',
      seal: '壹',
      title: `${nameInfo.full}'s Natal Four Pillars (${dayPillarHanja})`,
      subtitle: 'Core Day Master temperament, Five-Element balance & hidden blind spot',
      subs: ['壹 · Core Five-Element balance & Guardian Yongsin', '貳 · Outer persona vs. midnight inner nature', '參 · Your single biggest blind spot & remedy'],
      body: [
        `${nameInfo.full}, your central pillar is ${dayPillarHanja} (${dmEn}), born in the ${seasonKey} seasonal command (${saju.pillars.month.hanja}). Across your natal chart, ${ELEMENT_META[strongestEl.key].en} (${strongestEl.hanja}, ${strongestEl.pct}%) sets the dominant rhythm.`,
        `Dominant Ten-God energy (${tenGodInfo.dominantGroup}) gives you decisive charisma under pressure, while replenishing your lowest element, ${ELEMENT_META[weakestEl.key].en} (${weakestEl.hanja}, ${weakestEl.pct}%), unlocks long-term stability.`,
        `Watch your core Day-Master blind spot: pushing solo until burnout instead of delegating early. Softening your delivery by 10% multiplies allies immediately.`,
      ],
    },
    {
      num: '02',
      seal: '貳',
      title: 'Peach-Blossom Magnetism & Benefactors',
      subtitle: `Attraction score (${saju.dohwasal.score}/100) and who elevates your destiny`,
      subs: [`壹 · Natal Peach-Blossom aura (${saju.dohwasal.score} pts)`, '貳 · Energy-draining types to filter out early', '參 · Nobleman (Cheoneul-Gwiin) traits'],
      body: [
        `Your natal attraction index registers at ${saju.dohwasal.score}/100. Without forcing charm, people naturally gravitate toward your presence and composure.`,
        `Filter out chronic time-wasters who overpromise without clear numbers. Your true benefactors carry initials around ${partnerInitialGlobal} and bring clean execution.`,
      ],
    },
    {
      num: '03',
      seal: '參',
      title: 'Romantic Instincts & Relationship Pattern',
      subtitle: `Spouse Palace (${saju.pillars.day.branch.hanja}) chemistry and recurring love triggers`,
      subs: ['壹 · Toxic attraction vs. soul-aligned partner', '貳 · Spouse Palace habits in deep intimacy', '參 · Communicating without pride standoffs'],
      body: [
        `Your Spouse Palace sits on ${saju.pillars.day.branch.hanja} (${saju.pillars.day.branch.animal}). You lose interest in clingy pursuers and fall for competent partners who reveal warmth only to you.`,
        `Never test a partner silently for more than three days: clear, unguarded honesty transforms your relationship longevity.`,
      ],
    },
    {
      num: '04',
      seal: '肆',
      title: `${nameInfo.full}'s Destined Partner & Marriage Window`,
      subtitle: `Around 2027.${String(dates.loveMonth).padStart(2, '0')}.${String(dates.loveDay).padStart(2, '0')} · who enters your life`,
      subs: [`壹 · Appearance, initials (${partnerInitialGlobal}) & MBTI montage`, '貳 · Exact meeting timing & setting', '參 · Optimal marriage commitment window'],
      body: [
        `Your Spouse Palace forms its strongest astronomical harmony around 2027-${String(dates.loveMonth).padStart(2, '0')}-${String(dates.loveDay).padStart(2, '0')}.`,
        `Expect someone with ${spouseTrait.mbti} energy, initials ${partnerInitialGlobal}, and an aura best met near creative lounges, travel, or curated gatherings (${partnerLook}).`,
      ],
    },
    {
      num: '05',
      seal: '伍',
      title: `Lifetime Wealth Vessel: ${wealthArch.nameEn}`,
      subtitle: `2027 to 2028 cashflow surge & ${wealthEstimateGlobal}+ asset roadmap`,
      subs: ['壹 · Active income vs. compounding asset deeds', '貳 · Sealing financial leakage windows', `參 · Peak harvest month: 2027.${String(dates.wealthMonth).padStart(2, '0')}`],
      body: [
        `${wealthArch.strategySummaryEn} Your chart supports a medium-to-long-term wealth vessel targeting the ${wealthEstimateGlobal}+ tier.`,
        `Your strongest liquidity and contract breakthrough arrives around ${dates.wealthMonth}/${dates.wealthDay}/2027. Lock windfalls into illiquid prime assets immediately.`,
      ],
    },
    {
      num: '06',
      seal: '陸',
      title: 'True Calling, Career Pivot & Leverage',
      subtitle: 'Positioning your Month Pillar for 2x market value',
      subs: ['壹 · Highest-ROI industries for your chart', '貳 · Optimal pivot & negotiation month', '參 · Managing allies and rivals at work'],
      body: [
        `With ${saju.pillars.month.hanja} anchoring your career palace, routine micromanagement drains you while ownership over strategy, brand, or specialized execution triples your output.`,
        `Use 2027 Month ${dates.careerMonth} to negotiate higher compensation, equity, or an independent expansion.`,
      ],
    },
    {
      num: '07',
      seal: '柒',
      title: 'Upcoming Clash & Risk Defense',
      subtitle: `${cautionYear}.${String(dates.cautionMonth).padStart(2, '0')}.${String(dates.cautionDay).padStart(2, '0')} · ${clashPair.headlineRedEn}`,
      subs: ['壹 · Key dip window on your 2026 to 2029 curve', '貳 · Contract, loan & burnout early warnings', '參 · Physical & mental reset protocol'],
      body: [
        `Authentic Saju warns before storms hit: watch ${cautionYear}-${String(dates.cautionMonth).padStart(2, '0')}-${String(dates.cautionDay).padStart(2, '0')}, when ${clashPair.sealsEn.join(' and ')} become critical.`,
        `Avoid co-signing, verbal-only deals, or post-midnight emotional decisions during that month.`,
      ],
    },
    {
      num: '08',
      seal: '捌',
      title: '2026 to 2029 Annual Curve & 10-Year Luck Cycle',
      subtitle: 'Year-by-year offensive and defensive playbook',
      subs: ['壹 · 2026 to 2027 ignition phase', '貳 · 2028 to 2029 consolidation & harvest', '參 · Your 10-year Daeun destination'],
      body: [
        `[2026 (${curve2026} pts)] Foundation pruning and energy alignment. [2027 (${curve2027} pts)] Major relationship and liquidity activation.`,
        `[2028 (${curve2028} pts) through 2029 (${curve2029} pts)] Steady upward consolidation in status, net worth, and partnership stability.`,
      ],
    },
    {
      num: '09',
      seal: '玖',
      title: "MZ Monk's Direct Verdict on Your Question",
      subtitle: concern ? `Direct answer to: "${concern}"` : 'Targeted prescription for your current crossroads',
      subs: ['壹 · Root Saju cause behind your current tension', '貳 · Two immediate actions this month', '參 · Where you stand 6 months from now'],
      body: [
        concern
          ? `Regarding your concern ("${concern}"), your natal Day Branch and incoming annual Luck show this friction is outgrowing an old shell, not failure.`
          : `Even without a long confession, your chart shows a fierce hunger to outgrow your current ceiling.`,
        `Focus 100% of your fire on one primary target over the next 90 days; Months ${dates.loveMonth} and ${dates.wealthMonth} will reward your discipline.`,
      ],
    },
    {
      num: '10',
      seal: '拾',
      title: 'Final Talisman Message from Cheongang',
      subtitle: 'Only those who read the tide command the ship',
      subs: ['壹 · Your lifelong guiding maxim', '貳 · Lucky element, color & timing remedies', '參 · Final blessing'],
      body: [
        `Saju is not a prison: it is a marine weather map. Replenish ${ELEMENT_META[weakestEl.key].en} (${weakestEl.hanja}) energy and make key decisions with a clear morning mind.`,
        `Born under ${dayPillarHanja}, you were never meant for a small, apologetic life. Step onto center stage.`,
      ],
    },
  ];
}

function buildLocalizedChaptersId(ctx) {
  const {
    nameInfo, saju, dayPillarHanja, strongestEl, weakestEl,
    spouseTrait, partnerInitialGlobal, dates,
    wealthArch, clashPair, cautionYear,
    curve2026, curve2027, curve2028, curve2029, concern,
  } = ctx;
  const dmId = `${ELEMENT_META[saju.pillars.day.stem.element].id} (${saju.pillars.day.stem.hanja})`;
  return [
    {
      num: '01',
      seal: '壹',
      title: `Empat Pilar Saju Asli ${nameInfo.full} (${dayPillarHanja})`,
      subtitle: 'Karakter inti Pilar Hari, keseimbangan Lima Elemen & titik buta tersembunyi',
      subs: ['壹 · Keseimbangan Lima Elemen & Pelindung Yongsin', '貳 · Persona luar vs sifat asli saat tengah malam', '參 · Titik lemah terbesar & cara mengatasinya'],
      body: [
        `${nameInfo.full}, pilar pusat dirimu adalah ${dayPillarHanja} (${dmId}) dengan komando musim di Pilar Bulan ${saju.pillars.month.hanja}. Di dalam Sajumu, elemen ${ELEMENT_META[strongestEl.key].id} (${strongestEl.hanja}, ${strongestEl.pct}%) menjadi penggerak paling dominan.`,
        `Karisma alami membuatmu tegas saat menghadapi tekanan, sedangkan mengisi ulang elemen terendahmu yaitu ${ELEMENT_META[weakestEl.key].id} (${weakestEl.hanja}, ${weakestEl.pct}%) adalah kunci stabilitas jangka panjangmu.`,
        `Waspadai kebiasaan memikul semuanya sendirian sampai kelelahan. Belajar mendelegasikan lebih awal dan melunakkan nada bicara 10% akan melipatgandakan dukungan orang-orang penting.`,
      ],
    },
    {
      num: '02',
      seal: '貳',
      title: 'Daya Tarik Dohwa & Filter Relasi',
      subtitle: `Skor pesona alami (${saju.dohwasal.score}/100) serta sosok pembawa hoki dalam hidupmu`,
      subs: [`壹 · Aura pesona bawaan (${saju.dohwasal.score} poin)`, '貳 · Tipe penguras energi yang wajib dijauhi', '參 · Ciri sosok penolong (Cheoneul-Gwiin)'],
      body: [
        `Skor daya tarik alamilah Sajumu mencapai ${saju.dohwasal.score}/100. Tanpa perlu cari perhatian berlebihan, orang otomatis tertarik pada pembawaan dan ketenanganmu.`,
        `Jauhi orang yang hanya manis di janji tanpa kejelasan angka. Sosok pembawa peluang terbaikmu punya kaitan erat dengan inisial ${partnerInitialGlobal} dan gaya kerja rapi.`,
      ],
    },
    {
      num: '03',
      seal: '參',
      title: 'Insting Asmara & Pola Hubungan Berulang',
      subtitle: `Chemistry Istana Pasangan (${saju.pillars.day.branch.hanja}) dan pemicu baper`,
      subs: ['壹 · Tarikan toxic vs pasangan yang menenangkan jiwa', '貳 · Sikap asli Istana Pasangan saat hubungan makin dalam', '參 · Cara komunikasi tanpa adu gengsi'],
      body: [
        `Istana Pasanganmu berada di cabang ${saju.pillars.day.branch.hanja}. Kamu cepat ilfeel pada orang yang terlalu posesif tanpa arah, dan justru jatuh hati pada sosok kompeten yang hangat khusus padamu.`,
        `Jangan pernah mendiamkan pasangan lebih dari 3 hari sebagai ujian diam-diam. Kejujuran hangat tanpa gengsi akan mengubah total ketahanan hubunganmu.`,
      ],
    },
    {
      num: '04',
      seal: '肆',
      title: `Sosok Jodoh & Waktu Pernikahan ${nameInfo.full}`,
      subtitle: `Sekitar 2027.${String(dates.loveMonth).padStart(2, '0')}.${String(dates.loveDay).padStart(2, '0')} · saat pintu jodoh terbuka kuat`,
      subs: [`壹 · Aura wajah, inisial (${partnerInitialGlobal}) & karakter MBTI`, '貳 · Tanggal & suasana pertemuan pertama', '參 · Periode terbaik menuju komitmen serius'],
      body: [
        `Istana Pasanganmu membentuk harmoni astronomi terkuat sekitar tanggal 2027-${String(dates.loveMonth).padStart(2, '0')}-${String(dates.loveDay).padStart(2, '0')}.`,
        `Sosok ini membawa energi ${spouseTrait.mbti} dengan petunjuk inisial ${partnerInitialGlobal}, paling mudah ditemui di kafe kreatif kawasan Senopati, Kemang, PIK, Bandung, atau lewat proyek kolaborasi.`,
      ],
    },
    {
      num: '05',
      seal: '伍',
      title: `Wadah Finansial Seumur Hidup: ${wealthArch.nameId}`,
      subtitle: 'Lonjakan arus kas 2027 hingga 2028 & peta akumulasi aset jangka panjang',
      subs: ['壹 · Penghasilan aktif vs aset properti & investasi', '貳 · Menutup celah kebocoran uang', `參 · Bulan puncak panen rezeki: 2027.${String(dates.wealthMonth).padStart(2, '0')}`],
      body: [
        `${wealthArch.strategySummaryId}`,
        `Momentum likuiditas dan kontrak terbesar berikutnya terbuka sekitar ${dates.wealthDay}/${dates.wealthMonth}/2027. Segera kunci dana segar ke instrumen aset riil agar tidak habis untuk pengeluaran sesaat.`,
      ],
    },
    {
      num: '06',
      seal: '陸',
      title: 'Karier Terbaik & Strategi Menaikkan Nilai Diri 2x Lipat',
      subtitle: 'Memaksimalkan kekuatan Pilar Bulan untuk lompatan posisi & penghasilan',
      subs: ['壹 · Bidang industri paling menguntungkan untuk Sajumu', '貳 · Bulan terbaik negosiasi gaji & ekspansi', '參 · Strategi menghadapi rekan kerja & pesaing'],
      body: [
        `Dengan ${saju.pillars.month.hanja} menopang Istana Kariermu, pekerjaan monoton yang terlalu dikekang hanya menguras tenagamu, sedangkan otonomi di bidang strategi, brand, atau keahlian spesialis melipatgandakan hasilmu.`,
        `Manfaatkan bulan ke-${dates.careerMonth} tahun 2027 untuk negosiasi kenaikan penghasilan, promosi posisi, atau ekspansi bisnis mandiri.`,
      ],
    },
    {
      num: '07',
      seal: '柒',
      title: 'Peringatan Benturan & Penangkal Risiko',
      subtitle: `${cautionYear}.${String(dates.cautionMonth).padStart(2, '0')}.${String(dates.cautionDay).padStart(2, '0')} · ${clashPair.headlineRedId}`,
      subs: ['壹 · Titik rawan utama pada kurva 2026 hingga 2029', '貳 · Peringatan dini kontrak, pinjaman & kelelahan', '參 · Protokol pemulihan energi fisik & mental'],
      body: [
        `Saju Korea sejati memberi peringatan sebelum badai tiba: waspadai periode sekitar ${cautionYear}-${String(dates.cautionMonth).padStart(2, '0')}-${String(dates.cautionDay).padStart(2, '0')}, saat aturan ${clashPair.sealsId.join(' serta ')} wajib dijaga ketat.`,
        `Hindari meminjamkan uang karena sungkan, perjanjian lisan tanpa hitam di atas putih, atau mengambil keputusan besar lewat tengah malam.`,
      ],
    },
    {
      num: '08',
      seal: '捌',
      title: 'Kurva Tahunan 2026 hingga 2029 & Siklus Hoki 10 Tahun',
      subtitle: 'Panduan strategi menyerang dan bertahan dari tahun ke tahun',
      subs: ['壹 · Fase pemanasan & peluang 2026 hingga 2027', '貳 · Fase panen & penguatan aset 2028 hingga 2029', '參 · Arah besar siklus 10 tahun (Daeun)'],
      body: [
        `[2026 (${curve2026} poin)] Fase merapikan fondasi dan membuang relasi toksik. [2027 (${curve2027} poin)] Fase aktivasi besar untuk jodoh dan lonjakan finansial.`,
        `[2028 (${curve2028} poin) menuju 2029 (${curve2029} poin)] Penguatan stabil dalam reputasi karier, nilai aset bersih, dan keharmonisan pasangan.`,
      ],
    },
    {
      num: '09',
      seal: '玖',
      title: 'Jawaban Jujur Master Saju MZ atas Pertanyaanmu',
      subtitle: concern ? `Jawaban langsung untuk: "${concern}"` : 'Solusi tajam untuk persimpangan hidupmu saat ini',
      subs: ['壹 · Akar penyebab dari sudut pandang Empat Pilar', '貳 · Dua langkah nyata bulan ini', '參 · Posisi hidupmu 6 bulan dari sekarang'],
      body: [
        concern
          ? `Tentang kegelisahanmu ("${concern}"), struktur Pilar Hari dan siklus tahunan menunjukkan rasa sesak ini muncul karena wadahmu sudah terlalu besar untuk zona nyaman lama, bukan karena kegagalan.`
          : `Meski kamu tidak menulis curhatan panjang, Sajumu menunjukkan ambisi kuat untuk menembus batas pencapaianmu saat ini.`,
        `Fokuskan 100% energimu pada satu prioritas utama selama 90 hari ke depan; bulan ke-${dates.loveMonth} dan bulan ke-${dates.wealthMonth} akan membayar tuntas kedisiplinanmu.`,
      ],
    },
    {
      num: '10',
      seal: '拾',
      title: 'Pesan Penutup & Penjaga Hoki Lima Elemen',
      subtitle: 'Hanya yang membaca arah arus yang mampu mengendalikan kapal',
      subs: ['壹 · Prinsip pegangan seumur hidupmu', '貳 · Elemen, warna & waktu pembuka keberuntungan', '參 · Pesan penguat terakhir'],
      body: [
        `Saju bukanlah penjara takdir, melainkan peta cuaca samudra. Isi ulang energi ${ELEMENT_META[weakestEl.key].id} (${weakestEl.hanja}) dalam keseharianmu dan ambil keputusan penting di pagi hari saat pikiran jernih.`,
        `Lahir di bawah pilar ${dayPillarHanja}, kamu sama sekali tidak ditakdirkan hidup kecil atau ragu-ragu. Melangkahlah dengan kepala tegak.`,
      ],
    },
  ];
}

/**
 * Builds the complete dynamic MZ법사 정통사주 report from user profile & calculated Saju
 */
export function buildMzbReport(profile = {}, precomputedSaju = null) {
  const rawYear = Number(profile.year) || 1998;
  const rawMonth = Number(profile.month) || 5;
  const rawDay = Number(profile.day) || 15;
  const isLunarInput =
    profile.calendarType === 'lunar' ||
    profile.calendar === 'lunar' ||
    profile.calendarType === 'lunar_leap' ||
    profile.calendar === 'lunar_leap';
  const isLeapMonth = Boolean(
    profile.isLeapMonth ||
      profile.leapMonth ||
      profile.calendarType === 'lunar_leap' ||
      profile.calendar === 'lunar_leap'
  );

  const resolvedSolar = isLunarInput
    ? convertLunarToSolarKst(rawYear, rawMonth, rawDay, isLeapMonth)
    : { year: rawYear, month: rawMonth, day: rawDay };

  const solarYear = resolvedSolar.year;
  const solarMonth = resolvedSolar.month;
  const solarDay = resolvedSolar.day;
  const resolvedSolarDate = `${solarYear}.${String(solarMonth).padStart(2, '0')}.${String(solarDay).padStart(2, '0')}`;

  const birthTimeKnown = profile.birthTimeKnown !== undefined ? Boolean(profile.birthTimeKnown) : true;
  const hour = birthTimeKnown && profile.hour !== null && profile.hour !== undefined && profile.hour !== 'unknown'
    ? Number(profile.hour)
    : 12;
  const minute = birthTimeKnown && profile.minute !== null && profile.minute !== undefined
    ? Number(profile.minute)
    : 0;

  // Always guarantee exact astronomical pillars matching resolvedSolarDate + birthTimeKnown
  const canReusePrecomputed =
    precomputedSaju &&
    !isLunarInput &&
    precomputedSaju.input &&
    Number(precomputedSaju.input.year) === solarYear &&
    Number(precomputedSaju.input.month) === solarMonth &&
    Number(precomputedSaju.input.day) === solarDay &&
    Boolean(precomputedSaju.input.birthTimeKnown) === birthTimeKnown &&
    (!birthTimeKnown || Number(precomputedSaju.input.hour) === hour);

  const saju = canReusePrecomputed
    ? precomputedSaju
    : calculateSaju({
        year: solarYear,
        month: solarMonth,
        day: solarDay,
        hour,
        minute,
        birthTimeKnown,
        cityKey: 'SEOUL',
      });

  const rawLocale = String(profile.locale || profile.lang || 'ko').toLowerCase();
  const locale = rawLocale === 'ms' || rawLocale.startsWith('ms-') || rawLocale === 'my' ? 'id' : rawLocale;
  const isGlobalLocale = locale === 'en' || locale === 'id' || locale === 'ja';

  const nameInfo = parseKoreanName(profile.name || '김민지');
  const gender = profile.gender === 'male' ? 'male' : 'female';
  const sameSex = Boolean(profile.sameSex);
  const loveStatus = profile.loveStatus || '솔로예요';
  const job = profile.job || '직장 다녀요';
  const concern = (profile.concern || '').trim();
  const phone = profile.phone || '010-0000-0000';

  const dayStem = saju.pillars.day.stem;
  const dayBranch = saju.pillars.day.branch;
  const monthBranch = saju.pillars.month.branch;

  const dmSecret = DAY_MASTER_SECRETS[dayStem.idx] || DAY_MASTER_SECRETS[8];
  const heroVerdictObj = HERO_VERDICTS[dayStem.idx] || HERO_VERDICTS[0];
  const heroVerdict = heroVerdictObj[locale] || heroVerdictObj.ko;

  const spouseTrait = SPOUSE_BRANCH_TRAITS[dayBranch.idx] || SPOUSE_BRANCH_TRAITS[10];
  const seasonKey = getSeasonKeyByMonthBranch(monthBranch.idx);
  const seasonMeta = SEASON_META[seasonKey];

  const tenGodInfo = analyzeTenGodStructure(saju);
  const tgGroupMeta = TENGOD_GROUP_META[tenGodInfo.dominantGroup] || TENGOD_GROUP_META['식상'];
  const wealthArch = tenGodInfo.wealthArchetype;
  const clashPair = getClashPairByBranch(dayBranch.idx);

  // Build 4-column natal board (時 / 日 / 月 / 年 from left to right)
  const buildCol = (labelHanja, labelKo, pillar, isDay = false) => {
    if (!pillar) {
      return {
        labelHanja,
        labelKo,
        unknown: true,
        topTenGod: '미상',
        bottomTenGod: '미상',
        unseong: '-',
        stem: { hanja: '?', ko: '미상', element: 'Earth', meta: ELEMENT_META.Earth },
        branch: { hanja: '?', ko: '미상', element: 'Earth', meta: ELEMENT_META.Earth },
      };
    }
    return {
      labelHanja,
      labelKo,
      unknown: false,
      isDay,
      ko: pillar.ko,
      hanja: pillar.hanja,
      topTenGod: isDay ? '일원' : getTenGodKo(dayStem, pillar.stem.element, pillar.stem.polarity),
      bottomTenGod: getBranchTenGodKo(dayStem, pillar.branch.idx),
      unseong: getTwelveUnseong(dayStem.idx, pillar.branch.idx),
      stem: {
        ...pillar.stem,
        elKo: ELEMENT_META[pillar.stem.element].ko,
        elHanja: ELEMENT_META[pillar.stem.element].hanja,
        meta: ELEMENT_META[pillar.stem.element],
      },
      branch: {
        ...pillar.branch,
        elKo: ELEMENT_META[pillar.branch.element].ko,
        elHanja: ELEMENT_META[pillar.branch.element].hanja,
        meta: ELEMENT_META[pillar.branch.element],
      },
    };
  };

  const boardColumns = [
    buildCol('時', '시주', saju.pillars.hour, false),
    buildCol('日', '일주', saju.pillars.day, true),
    buildCol('月', '월주', saju.pillars.month, false),
    buildCol('年', '년주', saju.pillars.year, false),
  ];

  // Element distribution percentages & dominant/lacking analysis
  const rawEls = saju.elements;
  const totalElWeight = Object.values(rawEls).reduce((a, b) => a + b, 0) || 1;
  const elementBreakdown = ELEMENT_ORDER.map((key) => {
    const val = rawEls[key] || 0;
    const pct = Math.round((val / totalElWeight) * 100);
    return {
      key,
      ko: ELEMENT_META[key].ko,
      hanja: ELEMENT_META[key].hanja,
      color: ELEMENT_META[key].color,
      weight: val,
      pct,
      countApprox: Math.round(val),
    };
  });

  const sortedEls = [...elementBreakdown].sort((a, b) => b.weight - a.weight);
  const strongestEl = sortedEls[0];
  const weakestEl = sortedEls[sortedEls.length - 1];

  // Caution dip year (2026, 2027, or 2028) determined from user's Branch Clash Pair
  const cautionYear = clashPair.dipYear;
  const dates = scanAstronomicalDates(saju, gender, cautionYear);
  const { loveMonth, loveDay, wealthMonth, wealthDay, cautionMonth, cautionDay, careerMonth, spouseElement } = dates;
  const partnerInitialGlobal = PARTNER_INITIAL_GLOBAL[spouseElement] || 'J · K';

  // Partner gender portrait & appearance selection
  const targetPartnerMale = (gender === 'female' && !sameSex) || (gender === 'male' && sameSex);
  const partnerImage = targetPartnerMale ? '/assets/sera/spouse_male.jpg' : '/assets/sera/spouse_female.jpg';
  const partnerLook = targetPartnerMale ? spouseTrait.lookM : spouseTrait.lookF;

  // Dynamic Wealth Gauge (28% ~ 84%) & Estimate (15억 ~ 80억 / $1.2M ~ $6.0M)
  const wealthSwing = ((saju.pillars.day.gapjaIdx * 5 + saju.pillars.month.gapjaIdx * 3 + Math.round(tenGodInfo.groups.재성 * 4)) % 19) - 8;
  const wealthGaugePct = Math.max(28, Math.min(84, wealthArch.baseGauge + wealthSwing));
  const rawUk = Math.round((15 + ((wealthGaugePct - 28) / 56) * 65) / 5) * 5;
  const wealthEstimateUk = Math.max(15, Math.min(80, rawUk));
  const usdMillions = (1.2 + ((wealthEstimateUk - 15) / 65) * 4.8).toFixed(1);
  const wealthEstimateGlobal = `$${usdMillions}M`;

  // 2026~2029 Fortune Curve scores with dynamic dip at cautionYear (2026, 2027, or 2028)
  const seed = saju.pillars.day.gapjaIdx * 13 + saju.pillars.month.gapjaIdx * 7 + saju.pillars.year.gapjaIdx * 3 + (birthTimeKnown ? hour : 5);
  const curve2026 = cautionYear === 2026 ? 38 + (seed % 9) : 68 + (seed % 14);
  const curve2027 = cautionYear === 2027 ? 41 + (seed % 8) : 84 + (seed % 11);
  const curve2028 = cautionYear === 2028 ? 39 + (seed % 9) : 85 + ((seed >> 1) % 10);
  const curve2029 = 88 + (seed % 9);

  const dayPillarKo = `${saju.pillars.day.ko}일주`;
  const dayPillarHanja = saju.pillars.day.hanja;

  // Dynamic 3 Timeline Event Titles branched by Ten-God Group + Spouse Branch + Clash Pair
  const timelineKo = [
    {
      ym: `2027년 ${loveMonth}월`,
      blurYm: `2027년 ${loveMonth}월`,
      blurDay: `${loveDay}일`,
      dotColor: '#3b6fd4',
      title: `${spouseTrait.branchKo} 배우자궁 합 · ${tgGroupMeta.loveTimelineTitle}`,
    },
    {
      ym: `2027년 ${wealthMonth}월`,
      blurYm: `2027년 ${wealthMonth}월`,
      blurDay: `${wealthDay}일`,
      dotColor: '#ffc81e',
      title: `${wealthArch.nameKo.split(' ')[0]} 발동 · ${tgGroupMeta.careerTimelineTitle}`,
    },
    {
      ym: `${cautionYear}년 ${cautionMonth}월`,
      blurYm: `${cautionYear}년 ${cautionMonth}월`,
      blurDay: `${cautionDay}일`,
      dotColor: '#f0142e',
      title: `${clashPair.clashNameKo.split(' · ')[0]} 주의 · ${clashPair.seals[0]}`,
    },
  ];

  const timelineGlobal = [
    {
      ym: `2027.${String(loveMonth).padStart(2, '0')}`,
      blurYm: `2027.${String(loveMonth).padStart(2, '0')}`,
      blurDay: `Day ${loveDay}`,
      dotColor: '#3b6fd4',
      title:
        locale === 'ja'
          ? `配偶者宮(${dayBranch.hanja})の合が開き運命の縁が動く月`
          : locale === 'id'
            ? `Bulan pintu jodoh Istana Pasangan (${dayBranch.hanja}) terbuka kuat`
            : `Spouse Palace (${dayBranch.hanja}) Harmony · Destined Romance Window`,
    },
    {
      ym: `2027.${String(wealthMonth).padStart(2, '0')}`,
      blurYm: `2027.${String(wealthMonth).padStart(2, '0')}`,
      blurDay: `Day ${wealthDay}`,
      dotColor: '#ffc81e',
      title:
        locale === 'ja'
          ? `${wealthArch.nameJa}が点火し大きな財と契約が動く月`
          : locale === 'id'
            ? `${wealthArch.nameId} · Lonjakan Rezeki & Kontrak Utama`
            : `${wealthArch.nameEn} · Peak Cashflow & Deal Surge`,
    },
    {
      ym: `${cautionYear}.${String(cautionMonth).padStart(2, '0')}`,
      blurYm: `${cautionYear}.${String(cautionMonth).padStart(2, '0')}`,
      blurDay: `Day ${cautionDay}`,
      dotColor: '#f0142e',
      title:
        locale === 'ja'
          ? `${clashPair.sealsJa[0]}・慎重に守りを固めるべき警戒月`
          : locale === 'id'
            ? `Peringatan Benturan · ${clashPair.sealsId[0]}`
            : `Astronomical Clash Alert · ${clashPair.sealsEn[0]}`,
    },
  ];

  // Deeply Branched Korean 10-Chapter Narrative (DayStem 10 x DayBranch 12 x Season 4 x TenGod 5 x Strongest/Weakest El)
  const chaptersKo = [
    {
      num: '01',
      seal: '壹',
      title: `${dayPillarKo} ${nameInfo.full}의 사주 원국 (${heroVerdictObj.ko})`,
      subtitle: `${seasonMeta.labelKo} 출생 · 타고난 오행 균형과 내면의 민낯`,
      subs: [
        `壹 · ${seasonMeta.labelKo} 월령과 핵심 용신(用神) '${weakestEl.ko}(${weakestEl.hanja})'`,
        `貳 · ${dmSecret.ko}의 겉인상 vs 일지 '${boardColumns[1].bottomTenGod}(${boardColumns[1].unseong})'의 본성`,
        `參 · '${dmSecret.weaknessKeyword}' 약점 제압과 평생 개운법`,
      ],
      body: [
        `${nameInfo.full}, 네 명식의 중심 기둥은 ${saju.pillars.day.ko}(${dayPillarHanja})일주, 그중에서도 '${heroVerdictObj.ko}'로 요약되는 명식이야. ${saju.pillars.year.ko}년 ${saju.pillars.month.ko}월(${seasonMeta.labelKo})에 태어나면서 사주 전체에서 '${strongestEl.ko}(${strongestEl.hanja})' 기운(${strongestEl.pct}%)과 '${tgGroupMeta.nameKo}' 세력이 가장 강하게 판을 주도하고 있어.`,
        `${seasonMeta.climateKo} ${dmSecret.metaphor} 특히 네 발밑 배우자궁에 앉은 '${boardColumns[1].bottomTenGod}'과 12운성 '${boardColumns[1].unseong}'의 결합 덕분에, 겉으론 유연해 보여도 내 기준선을 침범당하는 순간 단칼에 판을 정리하는 서늘한 결단력이 숨어 있지.`,
        `반면 원국에서 상대적으로 허기진 '${weakestEl.ko}(${weakestEl.hanja})' 기운(${weakestEl.pct}%)을 의식적으로 채워 넣는 것이 네 평생의 개운 열쇠야. ${seasonMeta.johooAdviceKo} ${dmSecret.deepWeakness} ${dmSecret.advice}`,
      ],
    },
    {
      num: '02',
      seal: '貳',
      title: `도화(${saju.dohwasal.score}점)의 자력과 인간관계 감별법`,
      subtitle: `${tgGroupMeta.nameKo} 기질이 끌어당기는 귀인(貴人)과 당장 손절할 악연`,
      subs: [
        `壹 · 도화살 ${saju.dohwasal.score}점과 '${dayBranch.ko}(${dayBranch.hanja})' 일지의 첫인상 아우라`,
        `貳 · 네 기운을 갉아먹는 '${weakestEl.ko}' 결핍·과잉 악연 감별법`,
        `參 · 판을 키워줄 천을귀인(${spouseTrait.surname}씨 · ${ELEMENT_META[spouseElement].ko} 기운)의 특징`,
      ],
      body: [
        `네 명식의 도화·매력 지수는 100점 만점에 ${saju.dohwasal.score}점이야. 억지로 텐션을 높이지 않아도 '${dmSecret.talent}'에서 뿜어져 나오는 아우라 때문에 사람들이 먼저 네 눈치를 보거나 호기심을 갖고 다가오는 구조지.`,
        `${tgGroupMeta.interpersonalKo} 특히 약속 시간과 숫자 개념이 흐릿하면서 감정 호소로 네 '${dmSecret.blindSpotTrigger.slice(0, 18)}...' 약점을 건드리는 유형과는 초장에 거리를 둬야 손재수와 구설을 동시에 막을 수 있어.`,
        `반대로 네 인생의 판을 키워줄 진짜 귀인은 '${ELEMENT_META[spouseElement].ko}(${ELEMENT_META[spouseElement].hanja})'과 '${weakestEl.ko}(${weakestEl.hanja})' 기운이 단단한 사람이야. 성씨로는 ${spouseTrait.surname}씨 계열(글로벌 이니셜 ${partnerInitialGlobal})이거나, '${saju.pillars.month.branch.ko}'·'${dayBranch.ko}'와 육합·삼합을 이루는 인물이 결정적인 문서와 기회를 들고 찾아올 거야.`,
      ],
    },
    {
      num: '03',
      seal: '參',
      title: `${spouseTrait.branchKo} 배우자궁과 반복되는 사랑의 패턴`,
      subtitle: `'${loveStatus}' 상태에서 반드시 짚고 넘어가야 할 애정운의 급소`,
      subs: [
        '壹 · 네가 유독 끌리는 위험한 인연 vs 평생 편한 인연',
        `貳 · 일지 '${dayBranch.ko}(${dayBranch.hanja}) · ${boardColumns[1].bottomTenGod}'이 연인 앞에서 보이는 속마음`,
        '參 · 자존심 기싸움으로 복을 차버리지 않는 관계의 기술',
      ],
      body: [
        `${LOVE_STATUS_MENT[loveStatus] || LOVE_STATUS_MENT['솔로예요']}`,
        `네 배우자궁인 일지 '${dayBranch.ko}(${dayBranch.hanja})' 자리에는 '${boardColumns[1].bottomTenGod}'(${boardColumns[1].unseong})이 자리 잡고 있어. ${tgGroupMeta.lovePatternKo} 무엇보다 '${spouseTrait.marriageDynamic}'의 기운을 타고났기 때문에 어설프게 매달리거나 배울 점 없는 상대에겐 금방 식어버리지.`,
        `연애가 깊어질 때 네 가장 큰 함정은 '${dmSecret.weaknessKeyword}'이 올라오면서 말하지 않아도 상대가 알아주길 바라는 무언의 테스트야. 서운한 감정을 72시간 이상 묵히지 않고 온도를 낮춰 직설로 건네기만 해도 네 사랑의 결말은 완전히 달라진다.`,
      ],
    },
    {
      num: '04',
      seal: '肆',
      title: `${nameInfo.full}의 운명의 상대와 결혼 골든타임`,
      subtitle: `2027년 ${loveMonth}월 ${loveDay}일 전후, 네 배우자궁 합(合)을 여는 사람`,
      subs: [
        `壹 · 외모(${partnerLook}) · 성씨(${spouseTrait.surname}) · MBTI(${spouseTrait.mbti}) 몽타주`,
        `貳 · 첫 접점이 열리는 구체적 시기(2027.${loveMonth}.${loveDay})와 장소`,
        '參 · 결혼과 문서 합으로 이어지는 최적의 혼기(婚期)',
      ],
      body: [
        `네 일지 '${dayBranch.ko}(${dayBranch.hanja})' 배우자궁과 세운·월운·일진의 합이 가장 강력하게 맞물리는 디데이는 2027년 ${loveMonth}월 ${loveDay}일 전후야. 억지로 조건만 따지는 자리보다 '${spouseTrait.place}'에서 자연스러운 대화로 엮일 확률이 가장 높다.`,
        `그 사람의 인상은 '${partnerLook}' 계열로, ${spouseTrait.vibe}을 지녔어. 성씨는 ${spouseTrait.surname}씨 계열(이니셜 ${partnerInitialGlobal})과 인연줄이 굵고, 성향은 ${spouseTrait.mbti} 결로 '${spouseTrait.feature}'라는 점이 가장 뚜렷한 표식이야.`,
        `"${spouseTrait.firstImpressionQuote}" 이 느낌이 드는 사람이 나타나면 망설이지 말고 반 박자 여백을 열어줘. 혼기는 2027년 하반기부터 2029년 상반기 사이에 주거·문서 이동운과 맞물려 자연스럽게 성사될 흐름이야.`,
      ],
    },
    {
      num: '05',
      seal: '伍',
      title: `${wealthArch.nameKo} · 평생 재물 그릇`,
      subtitle: `2027년 ${wealthMonth}월 ${wealthDay}일 재물 개방일과 약 ${wealthEstimateUk}억(${wealthEstimateGlobal}) 자산 로드맵`,
      subs: [
        `壹 · 네 타고난 재물 공식: '${wealthArch.nameKo}' 완전 해부`,
        `貳 · 목돈과 계약이 터지는 2027년 ${wealthMonth}월 ${wealthDay}일 전후 승부수`,
        '參 · 들어온 현금을 평생 자산으로 잠그는 금고 수성 전략',
      ],
      body: [
        `${wealthArch.headlineTop} ${wealthArch.headlineRed}. ${wealthArch.strategySummary} 원국의 십성 분포(재성 ${tenGodInfo.groups.재성} · 식상 ${tenGodInfo.groups.식상})와 대운의 스케일을 합산하면 중장기적으로 ${wealthEstimateUk}억 원대(${wealthEstimateGlobal}) 이상의 자산 그릇을 충분히 채울 잠재력이 찍혀 있어.`,
        `첫 번째 굵직한 재물 파도는 2027년 ${wealthMonth}월 ${wealthDay}일 전후에 일진과 월령의 재성 합이 열리며 들어온다. 막혀 있던 정산금, 연봉·단가 점프, 사업 매출, 혹은 알짜 문서 계약으로 통장 앞자리가 바뀌는 체감을 하게 될 거야.`,
        `단, 네 원국에서 부족한 '${weakestEl.ko}(${weakestEl.hanja})' 기운이 흔들릴 때 충동 지출이나 인간관계 비용으로 현금이 새기 쉬워. 큰돈이 들어오는 즉시 입출금 통장에서 분리해 쉽게 못 깨는 우량 문서·장기 자산 계좌로 잠가두는 것이 부자가 되는 결정적 한 수다.`,
      ],
    },
    {
      num: '06',
      seal: '陸',
      title: `천직(天職)과 커리어 몸값 2배 전략`,
      subtitle: `'${job}' 상황에서 월주 '${saju.pillars.month.ko}(${saju.pillars.month.hanja})' 무기를 극대화하는 법`,
      subs: [
        `壹 · ${dmSecret.ko} × ${tgGroupMeta.nameKo}이 가장 비싸게 팔리는 무대`,
        `貳 · 2027년 ${careerMonth}월 커리어 변곡점: 이직·독립·확장 타이밍`,
        '參 · 조직·거래처 내 아군 포섭과 적군 제어법',
      ],
      body: [
        `${JOB_STATUS_MENT[job] || JOB_STATUS_MENT['직장 다녀요']}`,
        `사회궁인 월주 '${saju.pillars.month.ko}(${saju.pillars.month.hanja})'에 자리한 '${boardColumns[2].topTenGod}·${boardColumns[2].bottomTenGod}'(${boardColumns[2].unseong}) 구조를 보면, 네가 가장 비싸게 팔리는 영역은 '${dmSecret.careerFit}' 분야야. ${tgGroupMeta.careerStrategyKo}`,
        `커리어의 판이 바뀌는 핵심 승부처는 2027년 ${careerMonth}월이야. 이때 스카우트 제안, 신규 파이프라인, 혹은 권한이 커지는 포지션 제안이 들어오면 겸손 떨지 말고 네 몸값과 조건을 당당히 높여 협상 테이블을 주도해라.`,
      ],
    },
    {
      num: '07',
      seal: '柒',
      title: `${clashPair.clashNameKo.split(' · ')[0]} 위기 방어와 액운 차단`,
      subtitle: `${cautionYear}년 ${cautionMonth}월 ${cautionDay}일 전후, 반드시 비켜가야 할 함정`,
      subs: [
        `壹 · ${cautionYear}년 하락 변곡점과 '${clashPair.clashNameKo}'의 실체`,
        `貳 · 핵심 경고 인장: ${clashPair.seals[0]} & ${clashPair.seals[1]}`,
        `參 · 기운이 흔들릴 때 즉시 흐름을 바꾸는 '${weakestEl.ko}(${weakestEl.hanja})' 비방`,
      ],
      body: [
        `달콤한 말만 늘어놓으면 신점보다 용한 정통사주가 아니지. 네 2026~2029 흐름에서 가장 날카롭게 경계해야 할 구간은 ${cautionYear}년 ${cautionMonth}월 ${cautionDay}일 전후야. 네 일지 '${dayBranch.ko}(${dayBranch.hanja})'을 정면으로 흔드는 '${clashPair.clashNameKo}' 기운이 작동하는 시기거든.`,
        `${clashPair.detailKo}`,
        `이 시기에는 '${clashPair.seals[0]}'과 '${clashPair.seals[1]}' 두 가지만 책상 앞에 붙여두듯 지켜내면 큰 손실 없이 오히려 액땜으로 끝난다. 멘탈이 과열될 땐 ${ELEMENT_META[weakestEl.key].luckyDirKo} 방향으로 바람을 쐬며 호흡을 가라앉혀.`,
      ],
    },
    {
      num: '08',
      seal: '捌',
      title: '2026~2029 4개년 세운 & 10년 대운 총정리',
      subtitle: `${cautionYear}년 주의 구간 돌파 후 2029년(${curve2029}점) 수확까지 실전 연표`,
      subs: [
        `壹 · 2026년(${curve2026}점) ~ 2027년(${curve2027}점) 판갈이와 기회의 점화`,
        `貳 · 2028년(${curve2028}점) ~ 2029년(${curve2029}점) 문서 정착과 자산 도약`,
        '參 · 향후 10년 대운이 네 인생을 데려갈 최종 좌표',
      ],
      body: [
        `[2026년 흐름 (${curve2026}점)] ${cautionYear === 2026 ? `${clashPair.clashNameKo.split(' · ')[0]} 파동을 먼저 겪으며 묵은 악연과 비효율을 털어내는 액땜·정비의 해야. 무리한 확장 대신 현금과 체력을 비축해.` : '불필요한 인간관계와 낡은 루틴을 정리하고 도약의 발판을 다지는 탄탄한 준비의 해야.'}`,
        `[2027년 흐름 (${curve2027}점)] ${cautionYear === 2027 ? `${loveMonth}월 인연운과 ${wealthMonth}월 재물운이 강하게 열리지만, ${cautionMonth}월 '${clashPair.seals[0]}' 관리로 수성까지 마쳐야 완성되는 내실의 해야.` : `${loveMonth}월 인연의 합과 ${wealthMonth}월 재물의 파도가 연달아 터지는 하이라이트의 해! 준비한 승부수를 과감히 던져라.`}`,
        `[2028년(${curve2028}점) → 2029년(${curve2029}점)] ${cautionYear === 2028 ? `2028년 ${cautionMonth}월 이동·문서 점검 구간만 영리하게 넘기면, ` : ''}2029년에는 사회적 타이틀과 '${wealthArch.nameKo.split(' ')[0]}' 자산 파이프라인, 그리고 내 편이 되어줄 사람까지 삼박자가 90점 가까운 본궤도에 안착한다.`,
      ],
    },
    {
      num: '09',
      seal: '玖',
      title: '너의 질문에 대한 MZ 법사의 직답',
      subtitle: concern ? `"${concern}"에 대한 맞춤 명리 처방` : `${nameInfo.full}의 현재 상황(${loveStatus} · ${job}) 핵심 돌파구`,
      subs: [
        `壹 · ${dayPillarKo} 원국과 세운으로 해부한 지금 고민의 진짜 원인`,
        '貳 · 당장 이번 주부터 실행해야 할 현실 행동 2가지',
        `參 · 2027년 ${loveMonth}월·${wealthMonth}월 이후 네가 마주할 결론`,
      ],
      body: [
        concern
          ? `네가 아까 솔직하게 적어준 고민 말이야 — "${concern}". 자평진전과 궁통보감의 시선으로 네 ${dayPillarKo}(${seasonMeta.labelKo}) 원국을 겹쳐 보니 왜 지금 이 문제로 가슴이 답답했는지 단번에 읽히더군.`
          : `네가 고민 칸에 말을 아꼈지만, '${loveStatus}'이면서 '${job}'인 지금 네 '${dmSecret.ko}' 명식을 보면 속으로 '내 진짜 포텐셜이 터질 판이 언제 열리는 걸까' 하는 갈증이 꽉 차 있어.`,
        `단도직입적으로 말할게. 지금 네가 겪는 답답함은 길이 막혀서가 아니라, '${heroVerdictObj.ko}'인 네 그릇에 비해 지금 머무는 틀이 좁아져서 생기는 탈피통이야. '${dmSecret.weaknessKeyword}' 때문에 혼자 모든 걸 해결하려 하지 말고 시스템과 귀인의 손을 빌려.`,
        `앞으로 90일 동안 에너지를 여러 갈래로 흩뿌리지 말고, '${wealthArch.nameKo}'과 직결되는 핵심 무기 딱 하나에만 화력을 모아둬. 2027년 ${loveMonth}월과 ${wealthMonth}월의 대운 바람이 불 때 지금 고민의 80%는 이미 네 발밑에 해결되어 있을 거다.`,
      ],
    },
    {
      num: '10',
      seal: '拾',
      title: '천강(天罡)의 마지막 비방과 부적 한마디',
      subtitle: '운명의 지도를 손에 쥔 자만이 판의 주인이 된다',
      subs: [
        `壹 · ${dayPillarKo} ${nameInfo.full}을 관통하는 평생의 화두`,
        `貳 · 부족한 '${weakestEl.ko}(${weakestEl.hanja})'을 채우는 방위·컬러·시간 개운법`,
        '參 · MZ 법사가 네 등 뒤에 찍어주는 인장',
      ],
      body: [
        `${nameInfo.full}, 사주는 정해진 감옥이 아니라 네가 어떤 배를 타고 어느 해류를 건너는지 알려주는 정밀 해도(海圖)야. ${cautionYear}년 ${cautionMonth}월의 암초 좌표를 미리 알았으니 비켜가면 그만이고, 2027년 ${loveMonth}월과 ${wealthMonth}월의 순풍을 알았으니 돛을 끝까지 올리면 된다.`,
        `평소 네게 부족한 '${weakestEl.ko}(${weakestEl.hanja})' 에너지를 보충해 줄 개운 포인트는 '${ELEMENT_META[weakestEl.key].luckyColorKo}'이며, 기운을 환기할 행운의 공간은 '${ELEMENT_META[weakestEl.key].luckyDirKo}'이야. 중요한 계약과 결단은 밤이 아니라 맑은 오전 시간대에 확정해.`,
        `기억해라. '${heroVerdictObj.ko}'로 태어난 넌 절대 남의 들러리로 시들 팔자가 아니야. 어깨 펴고 당당하게 네 이름 석 자의 판을 깔아라. 운명은 결국 각오하고 움직이는 놈의 편을 들어주니까.`,
      ],
    },
  ];

  const globalChapterCtx = {
    nameInfo,
    saju,
    dayPillarHanja,
    dmSecret,
    strongestEl,
    weakestEl,
    spouseTrait,
    partnerLook,
    partnerInitialGlobal,
    dates,
    wealthArch,
    wealthEstimateGlobal,
    clashPair,
    cautionYear,
    curve2026,
    curve2027,
    curve2028,
    curve2029,
    concern,
    seasonKey,
    tenGodInfo,
  };

  const chapters =
    locale === 'id'
      ? buildLocalizedChaptersId(globalChapterCtx)
      : isGlobalLocale
        ? buildLocalizedChaptersEn(globalChapterCtx)
        : chaptersKo;

  const wealthHeadlineTop =
    locale === 'ja'
      ? wealthArch.headlineTopJa
      : locale === 'id'
        ? wealthArch.headlineTopId
        : locale === 'en'
          ? wealthArch.headlineTopEn
          : wealthArch.headlineTop;

  const wealthHeadlineRed =
    locale === 'ja'
      ? wealthArch.headlineRedJa
      : locale === 'id'
        ? wealthArch.headlineRedId
        : locale === 'en'
          ? wealthArch.headlineRedEn
          : wealthArch.headlineRed;

  const crisisHeadlineTop =
    locale === 'ja'
      ? clashPair.headlineTopJa
      : locale === 'id'
        ? clashPair.headlineTopId
        : locale === 'en'
          ? clashPair.headlineTopEn
          : clashPair.headlineTop;

  const crisisHeadlineRed =
    locale === 'ja'
      ? clashPair.headlineRedJa
      : locale === 'id'
        ? clashPair.headlineRedId
        : locale === 'en'
          ? clashPair.headlineRedEn
          : clashPair.headlineRed;

  const crisisSeals =
    locale === 'ja'
      ? clashPair.sealsJa
      : locale === 'id'
        ? clashPair.sealsId
        : locale === 'en'
          ? clashPair.sealsEn
          : clashPair.seals;

  return {
    locale,
    heroVerdict,
    heroVerdictsAll: heroVerdictObj,
    profile: {
      name: nameInfo.full,
      givenName: nameInfo.given,
      spacedName: nameInfo.spaced,
      year: rawYear,
      month: rawMonth,
      day: rawDay,
      solarYear,
      solarMonth,
      solarDay,
      resolvedSolarDate,
      hour: birthTimeKnown ? hour : null,
      minute: birthTimeKnown ? minute : null,
      birthTimeKnown,
      calendarType: isLunarInput ? 'lunar' : 'solar',
      isLeapMonth,
      gender,
      sameSex,
      loveStatus,
      job,
      concern,
      phone,
      locale,
    },
    saju,
    seasonKey,
    tenGodStructure: {
      dominantGroup: tenGodInfo.dominantGroup,
      secondaryGroup: tenGodInfo.secondaryGroup,
      groups: tenGodInfo.groups,
      specific: tenGodInfo.specific,
    },
    pillarsSummary: {
      yearKo: saju.pillars.year.ko,
      monthKo: saju.pillars.month.ko,
      dayKo: saju.pillars.day.ko,
      hourKo: saju.pillars.hour ? saju.pillars.hour.ko : '시간미상',
      monkGreeting: `허어, ${saju.pillars.year.ko}년 ${saju.pillars.month.ko}월 ${saju.pillars.day.ko}일이라...`,
      dayPillarLabel: dayPillarKo,
      dayMasterLabel: `${dayStem.hanja}${ELEMENT_META[dayStem.element].hanja} · ${dmSecret.ko} 일간`,
    },
    boardColumns,
    elementBreakdown,
    strongestEl,
    weakestEl,
    dmSecret,
    timeline: isGlobalLocale ? timelineGlobal : timelineKo,
    partner: {
      image: partnerImage,
      spouseBranchKo: spouseTrait.branchKo,
      spouseElement,
      loveMonth,
      loveDay,
      placePrefix: spouseTrait.placePrefix,
      placeSecret: spouseTrait.place,
      look: partnerLook,
      surnameSecret: isGlobalLocale ? partnerInitialGlobal : spouseTrait.surname,
      surnameKo: spouseTrait.surname,
      partnerInitialGlobal,
      mbtiSecret: spouseTrait.mbti,
      vibe: spouseTrait.vibe,
      feature: spouseTrait.feature,
      firstImpressionQuote: spouseTrait.firstImpressionQuote,
      marriageDynamic: spouseTrait.marriageDynamic,
    },
    wealth: {
      archetypeKey: wealthArch.key,
      archetypeName: isGlobalLocale ? wealthArch.nameEn : wealthArch.nameKo,
      headlineTop: wealthHeadlineTop,
      headlineRed: wealthHeadlineRed,
      strategySummary: isGlobalLocale ? wealthArch.strategySummaryEn : wealthArch.strategySummary,
      gaugePct: wealthGaugePct,
      estimateUk: wealthEstimateUk,
      estimateGlobal: wealthEstimateGlobal,
      peakMonth: wealthMonth,
      peakDay: wealthDay,
    },
    crisis: {
      clashKey: clashPair.key,
      clashName: clashPair.clashNameKo,
      headlineTop: crisisHeadlineTop,
      headlineRed: crisisHeadlineRed,
      cautionYear,
      cautionMonth,
      cautionDay,
      points: [
        { year: 2026, score: curve2026, isDip: cautionYear === 2026 },
        { year: 2027, score: curve2027, isDip: cautionYear === 2027 },
        { year: 2028, score: curve2028, isDip: cautionYear === 2028 },
        { year: 2029, score: curve2029, isDip: false },
      ],
      seals: crisisSeals,
    },
    concernPreview: {
      quoted: concern || `(고민 미입력) ${loveStatus} · ${job} 흐름에서 가장 먼저 풀어야 할 숙제`,
      lead: concern
        ? `"${nameInfo.full}, 네가 적어준 이 고민은 결국 네 ${dayPillarKo}의 '${boardColumns[1].bottomTenGod}' 기운과 ${seasonMeta.labelKo} 세운이 맞물리며 생기는 신호야. 결론부터 말하면..."`
        : `"${nameInfo.full}, 말을 아꼈어도 네 ${dayPillarKo}(${heroVerdictObj.ko}) 명식을 보면 지금 어디서 갈증을 느끼는지 다 보여. 특히 다가오는 분기점에..."`,
      blurred: `지금 성급하게 판을 엎기보다 2027년 ${careerMonth}월 문서운과 ${wealthMonth}월 ${wealthDay}일 재물운이 맞물릴 때 '${wealthArch.nameKo}' 방식으로 움직여야 손해 없이 두 배의 실속을 챙길 수 있어. 절대 놓치면 안 되는 핵심 타이밍은 바로...`,
    },
    chapters,
  };
}
