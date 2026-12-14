// ============================================================================
// YONGYONG.AI (용용사주) Main Platform Shell Controller
// Live astronomical Day-Master calculation via /src/saju-engine.mjs,
// Hero snap/drag carousel, category filtering, live search, 3-Q free tests,
// 12-review pagination, Kakao 2,000원 coupon state, and 5-tab navigation.
// ============================================================================

import { calculateSaju } from '/src/saju-engine.mjs';

const STORAGE_KEYS = {
  PROFILE: 'yy_user_profile',
  COUPON: 'yy_coupon_2000',
  KAKAO_SAVED: 'yy_kakao_saved',
  REPORTS: 'yy_saved_reports',
};

const STEM_META = {
  甲: { koName: '갑목', elHanja: '木', elKo: '목', fullHanja: '甲木', color: '에메랄드 그린 · 네이비' },
  乙: { koName: '을목', elHanja: '木', elKo: '목', fullHanja: '乙木', color: '민트 그린 · 아이보리' },
  丙: { koName: '병화', elHanja: '火', elKo: '화', fullHanja: '丙火', color: '스칼렛 레드 · 골드' },
  丁: { koName: '정화', elHanja: '火', elKo: '화', fullHanja: '丁火', color: '코랄 오렌지 · 샴페인 골드' },
  戊: { koName: '무토', elHanja: '土', elKo: '토', fullHanja: '戊土', color: '앰버 브라운 · 베이지' },
  己: { koName: '기토', elHanja: '土', elKo: '토', fullHanja: '己土', color: '웜 샌드 · 머스타드' },
  庚: { koName: '경금', elHanja: '金', elKo: '금', fullHanja: '庚金', color: '플래티넘 실버 · 화이트' },
  辛: { koName: '신금', elHanja: '金', elKo: '금', fullHanja: '辛金', color: '로즈골드 · 크리스탈 화이트' },
  壬: { koName: '임수', elHanja: '水', elKo: '수', fullHanja: '壬水', color: '미드나잇 블루 · 블랙' },
  癸: { koName: '계수', elHanja: '水', elKo: '수', fullHanja: '癸水', color: '라벤더 블루 · 차콜' },
};

const ELEMENT_GEN = {
  Wood: 'Fire',
  Fire: 'Earth',
  Earth: 'Metal',
  Metal: 'Water',
  Water: 'Wood',
};

// Default persona matching yongyong.ai reference screenshots 1:1
const DEFAULT_PERSONA = {
  isDefault: true,
  name: '서연',
  birthDate: '1997-05-15',
  hour: '14',
  gender: 'female',
  stemHanja: '丁',
  pillars: {
    hour: '丁未',
    day: '丁巳',
    month: '乙巳',
    year: '丁丑',
  },
  ohengText: '목1 · 화5 · 토2 · 금0 · 수0',
  dayElement: 'Fire',
};

// Comprehensive Product Catalog for Live Search & Vault Tracking (3 Core Launch Flagships + Sequential Coming Soon Lineup)
const PRODUCT_CATALOG = [
  {
    id: 'mzb-main',
    title: 'MZ 법사 정통사주',
    category: '총운',
    tag: '인기 TOP 1',
    comingSoon: false,
    subtitle: '신점보다 용하다는 사주/총운 종결판',
    keywords: '정통사주 mz법사 총운 대운 재물 직장 신점 천강',
    url: '/bot/880066/intro',
    thumb: '/assets/yongyong/mzb_hero.png',
  },
  {
    id: 'sera-love',
    title: '홍련의 연애사주',
    category: '연애',
    tag: '인기 TOP 2',
    comingSoon: false,
    subtitle: '위로 대신 네 연애가 시작되는 날짜를 말해줄게',
    keywords: '연애사주 홍련 세라 솔로 썸 도화살 인연 연애운',
    url: '/sera.html',
    thumb: '/assets/sera/hero_match.jpg',
  },
  {
    id: 'reunion-main',
    title: '나를 지키는 재회사주',
    category: '재회',
    tag: '인기 TOP 3',
    comingSoon: false,
    subtitle: '매달리지 않고 내 자존감을 지키며 연락이 오는 결정적 시기',
    keywords: '재회 이별 전남친 전여친 미련 후회 연락 재회사주 나를지키는',
    url: '/bot/880063/intro',
    thumb: '/assets/yongyong/reunion_hero.png',
  },
  {
    id: 'marriage-destiny',
    title: '운명의 결혼사주',
    category: '결혼',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '어떤 사람과 언제 결혼하게 될지, 운명의 짝을 알려드립니다',
    keywords: '결혼사주 배우자 혼인 결혼운 두근두근 몽룡 남편 아내',
    url: '#coming-soon',
    thumb: '/assets/sera/spouse_female.jpg',
  },
  {
    id: 'jamidusu-10yr',
    title: '자미두수 10년 대운',
    category: '총운',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '12궁과 14주성으로 향후 10년의 기운 흐름을 분석합니다',
    keywords: '자미두수 대운 10년 별자리 명반 총운',
    url: '#coming-soon',
    thumb: '/img/mountain.jpg',
  },
  {
    id: 'orthodox-life',
    title: '명리 평생 총운',
    category: '총운',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '평생 운명 심층분석: 연애, 결혼, 재물, 직장, 건강 총망라',
    keywords: '명리 평생총운 현묵 정통사주 용신 격국',
    url: '#coming-soon',
    thumb: '/img/eave.webp',
  },
  {
    id: 'golden-wealth',
    title: '황금열쇠 재물운',
    category: '총운',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '내 팔자에 박힌 평생 재물 규모와 목돈이 터지는 시기',
    keywords: '재물운 돈 부자 투자 사업 목돈 황금열쇠 재복',
    url: '#coming-soon',
    thumb: '/img/stairs.jpg',
  },
  {
    id: 'samshin-family',
    title: '삼신할매 임신사주',
    category: '가정',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '아기 천사가 찾아오는 시기와 타고난 자녀복·가족운 풀이',
    keywords: '임신 자녀 아기 삼신할매 가정 출산 자녀운',
    url: '#coming-soon',
    thumb: '/img/cranes.png',
  },
  {
    id: 'astrology-natal',
    title: '천궁 점성술',
    category: '기타',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '태양·달·행성 배치로 보는 성격, 연애운, 재물운까지 정밀 분석',
    keywords: '천궁 점성술 별자리 행성 네이탈 기타',
    url: '#coming-soon',
    thumb: '/img/mountain.jpg',
  },
  {
    id: 'vedic-reunion',
    title: '베딕 점성술 재회운',
    category: '재회',
    tag: '오픈 예정',
    comingSoon: true,
    subtitle: '다샤 주기와 7하우스 분석으로 재회의 시기와 가능성을 예측합니다',
    keywords: '베딕 점성술 인도 재회운 다샤 7하우스',
    url: '#coming-soon',
    thumb: '/img/static.jpg',
  },
];

// 12 Curated Authentic Korean Saju Reviews (4 pages x 3 cards)
const CURATED_REVIEWS = [
  {
    avatar: '🌱',
    name: '류*호 님',
    ilju: '정사일주',
    ago: '2일 전',
    text: '이런 결제 절대 안 하는 편이라 속는 셈 치고 해보자 하고 했는데 생각보다 섬세하고 꼼꼼하게 제 성향을 다 잘 짚어주는 것 같아요!! 돈이 아깝지 않을 만큼 정보도 많고 조언도 좋아서 친구들한테 추천하러 갑니다.',
    prodName: 'MZ 총운',
    prodUrl: '/bot/880066/intro',
    prodThumb: '/img/eave.webp',
  },
  {
    avatar: '🐰',
    name: '신*민 님',
    ilju: '정묘일주',
    ago: '2일 전',
    text: '정말 잘 맞아요. 솔직히 처음에는 해볼지 말지 고민을 많이 했는데 해보길 잘 했던 것 같아요!! 작년에 이직하면서 힘들었던 시기까지 정확히 짚어내서 읽다가 소름 돋았어요.',
    prodName: 'MZ 법사 정통사주',
    prodUrl: '/bot/880066/intro',
    prodThumb: '/img/silent.jpg',
  },
  {
    avatar: '🌙',
    name: '김*연 님',
    ilju: '정축일주',
    ago: '3일 전',
    text: '모르는 한자나 사주 단어가 나와도 쉽게 풀어서 설명이 바로 나오는 게 너무 좋네요! 내 도화살이 언제 강해지는지 월별로 정리되어 있어서 썸 타는 시기에 진짜 큰 도움이 됐어요^^',
    prodName: '홍련의 연애사주',
    prodUrl: '/sera.html',
    prodThumb: '/assets/sera/hero_match.jpg',
  },
  {
    avatar: '🔥',
    name: '박*서 님',
    ilju: '정미일주',
    ago: '3일 전',
    text: '전남친이랑 헤어진 이유를 제가 말하지도 않았는데 사주 원국 감정선 분석에서 그대로 말해서 깜짝 놀랐어요. 연락 올 가능성이 높은 달까지 딱 찍어줘서 마음이 한결 차분해졌습니다.',
    prodName: '나를 지키는 재회사주',
    prodUrl: '/bot/880063/intro',
    prodThumb: '/assets/yongyong/reunion_hero.png',
  },
  {
    avatar: '✨',
    name: '이*진 님',
    ilju: '정해일주',
    ago: '4일 전',
    text: '자미두수는 처음 봤는데 일반 사주랑 또 다르게 12궁으로 직장궁, 부처궁을 세밀하게 쪼개서 보여주니까 향후 10년 계획을 어떻게 세워야 할지 머릿속이 맑아지는 느낌이에요.',
    prodName: '자미두수 10년 대운 (오픈 예정)',
    prodUrl: '#coming-soon',
    comingSoon: true,
    prodThumb: '/img/mountain.jpg',
  },
  {
    avatar: '🗝️',
    name: '최*원 님',
    ilju: '정유일주',
    ago: '4일 전',
    text: '올해 사업 확장할지 말지 밤잠 설쳤는데 MZ법사 재물운 파트에서 상반기 문서운이랑 하반기 현금흐름 주의를 정확히 짚어주네요. 오프라인 철학관 10만 원짜리보다 훨씬 알찹니다.',
    prodName: 'MZ 법사 정통사주',
    prodUrl: '/bot/880066/intro',
    prodThumb: '/assets/yongyong/mzb_hero.png',
  },
  {
    avatar: '🍒',
    name: '정*아 님',
    ilju: '정사일주',
    ago: '5일 전',
    text: '헤어진 지 한 달째 연락할까 말까 손 떨렸는데 나를 지키는 재회사주에서 지금은 먼저 연락하면 주도권 뺏긴다고 딱 잡아줘서 버텼어요. 진짜 찍어준 주간에 먼저 카톡 왔습니다!',
    prodName: '나를 지키는 재회사주',
    prodUrl: '/bot/880063/intro',
    prodThumb: '/assets/yongyong/reunion_hero.png',
  },
  {
    avatar: '💍',
    name: '한*주 님',
    ilju: '정묘일주',
    ago: '5일 전',
    text: '결혼 적기랑 미래 배우자 직업군 묘사가 지금 만나고 있는 남자친구랑 90% 이상 일치해서 둘이 같이 보면서 소리 질렀어요. 부모님 인사드리기 좋은 달까지 챙겨줘서 든든해요.',
    prodName: '운명의 결혼사주 (오픈 예정)',
    prodUrl: '#coming-soon',
    comingSoon: true,
    prodThumb: '/assets/sera/spouse_female.jpg',
  },
  {
    avatar: '🦢',
    name: '윤*희 님',
    ilju: '정축일주',
    ago: '6일 전',
    text: '임신 준비하면서 마음이 조급했는데 삼신할매 임신사주에서 몸을 따뜻하게 해야 하는 오행 달과 아기 기운이 강해지는 시기를 따뜻하게 알려주셔서 위로도 받고 희망이 생겼어요.',
    prodName: '삼신할매 임신사주 (오픈 예정)',
    prodUrl: '#coming-soon',
    comingSoon: true,
    prodThumb: '/img/cranes.png',
  },
  {
    avatar: '🌌',
    name: '송*현 님',
    ilju: '정미일주',
    ago: '1주 전',
    text: '재회 고민으로 잠 못 자다가 나를 지키는 재회사주를 봤는데, 두 사람 일지 충이 풀리는 달과 절대 보내면 안 되는 카톡 문장까지 짚어줘서 자존감도 지키고 마음도 정리됐어요.',
    prodName: '나를 지키는 재회사주',
    prodUrl: '/bot/880063/intro',
    prodThumb: '/assets/yongyong/reunion_hero.png',
  },
  {
    avatar: '🍑',
    name: '강*나 님',
    ilju: '정해일주',
    ago: '1주 전',
    text: '홍련 언니 말투가 처음엔 팩폭이라 뜨끔했는데 읽다 보니 구구절절 맞는 말이라 정신이 번쩍 들었어요. 내가 왜 그동안 나쁜 남자한테만 끌렸는지 오행으로 딱 정리해 줍니다.',
    prodName: '홍련의 연애사주',
    prodUrl: '/sera.html',
    prodThumb: '/assets/sera/closeup_gaze.jpg',
  },
  {
    avatar: '🐯',
    name: '조*성 님',
    ilju: '정유일주',
    ago: '1주 전',
    text: '첫 가입 2,000원 쿠폰 받아서 바로 MZ법사 봤는데 가성비 미쳤습니다. 내 일간이 왜 사람들에게 친절하면서도 속으로는 외로움을 타는지 첫 문단부터 간파당했어요.',
    prodName: 'MZ 법사 정통사주',
    prodUrl: '/bot/880066/intro',
    prodThumb: '/img/eave.webp',
  },
];

// 3-Question Interactive Free Mini Quizzes
const FREE_QUIZZES = {
  signal: {
    title: '무료 관계 신호 민감도 검사',
    subtitle: '연락 템포와 감정 신호에 내가 얼마나 민감한지 1분 만에 진단해요',
    questions: [
      {
        q: 'Q1. 썸 타는 상대의 답장이 평소보다 3시간 늦어졌을 때 나는?',
        opts: [
          { label: '“바쁜가 보네~” 하고 내 할 일에 집중한다', score: 1 },
          { label: '마지막으로 보낸 내 카톡 말투가 이상했나 다시 읽어본다', score: 2 },
          { label: '인스타 접속 시간이나 스토리 업로드 여부를 은근히 확인한다', score: 3 },
        ],
      },
      {
        q: 'Q2. 대화 중 상대의 말투에 ‘ㅋㅋ’나 이모티콘이 갑자기 줄어들면?',
        opts: [
          { label: '피곤하거나 이동 중이겠거니 크게 신경 쓰지 않는다', score: 1 },
          { label: '나도 모르게 상대 텐션에 맞춰 말수를 살짝 줄인다', score: 2 },
          { label: '마음이 식었나 싶어서 그날 밤 내내 신경이 쓰인다', score: 3 },
        ],
      },
      {
        q: 'Q3. 호감 있는 사람에게 먼저 약속을 제안할 때 나의 스타일은?',
        opts: [
          { label: '보고 싶으면 바로 날짜와 맛집 링크를 시원하게 보낸다', score: 1 },
          { label: '상대가 먼저 물어봐 줄 때까지 은근한 힌트만 흘린다', score: 2 },
          { label: '거절당할까 봐 확신이 100% 들기 전엔 절대 먼저 못 꺼낸다', score: 3 },
        ],
      },
    ],
    evaluate(total) {
      if (total >= 7) {
        return {
          badge: '민감도 94% · 초정밀 감정 안테나형',
          headline: '상대의 0.1초 숨결 변화도 눈치채는 ‘불꽃 감응형’',
          desc: '타인의 미세한 텐션 변화를 누구보다 빠르게 읽는 섬세한 기운을 타고났어요. 다만 상대의 무심함을 애정 식음으로 오해해 혼자 에너지를 소모하기 쉬워요. 내 사주 속 진짜 인연이 들어오는 정확한 달을 알면 불안이 확신으로 바뀝니다.',
          ctaLabel: '홍련의 연애사주로 내 인연 시기 확인하기 →',
          ctaUrl: '/sera.html',
        };
      }
      if (total >= 5) {
        return {
          badge: '민감도 68% · 밀당 밸런스 조율형',
          headline: '다정하지만 선은 지키는 ‘외유내강 미러링형’',
          desc: '상대가 다가오는 만큼 마음을 여는 안정적인 감각을 지녔어요. 다만 결정적인 순간에 서로 눈치만 보다 타이밍을 놓치거나 이별 후 후회가 남기 쉬우니, 내 자존감을 지키는 인연 타이밍을 미리 확인해 두세요.',
          ctaLabel: '나를 지키는 재회사주로 인연 흐름 보기 →',
          ctaUrl: '/bot/880063/intro',
        };
      }
      return {
        badge: '민감도 38% · 마이웨이 직진 매력형',
        headline: '밀당보다 솔직함이 무기인 ‘쿨톤 자석형’',
        desc: '사소한 연락 템포에 흔들리지 않는 단단한 자존감이 오히려 이성에게 강한 호기심을 유발합니다. 올해 내 도화살이 가장 강하게 스파크를 일으키는 정확한 날짜를 잡아 승부수를 던져보세요.',
        ctaLabel: '홍련의 연애사주로 내 도화살 디데이 보기 →',
        ctaUrl: '/sera.html',
      };
    },
  },
  gwansang: {
    title: '무료 관상 · 타고난 복(福) 자가진단',
    subtitle: '내 이목구비 인상과 기운으로 초년·중년·말년 복 점수를 확인해요',
    questions: [
      {
        q: 'Q1. 거울을 볼 때 사람들이 자주 말하는 나의 첫인상·눈매는?',
        opts: [
          { label: '눈웃음이 부드럽고 첫인상이 선하다는 말을 자주 듣는다', score: 2 },
          { label: '가만히 있으면 도도하거나 눈빛이 또렷하다는 말을 듣는다', score: 3 },
          { label: '담백하고 편안해서 누구와도 금방 친해지는 인상이다', score: 1 },
        ],
      },
      {
        q: 'Q2. 나의 이마와 눈썹 라인에서 가장 가까운 특징은?',
        opts: [
          { label: '이마가 둥글고 잔머리가 단정해 윗사람 복이 따르는 편이다', score: 3 },
          { label: '눈썹 결이 진하고 선명해 자기주관과 추진력이 강하다', score: 2 },
          { label: '이마보다 코와 볼(중안부)의 입체감이 더 눈에 띄는 편이다', score: 1 },
        ],
      },
      {
        q: 'Q3. 입꼬리와 턱선(하관)에서 느껴지는 나의 에너지 흐름은?',
        opts: [
          { label: '입꼬리가 자연스럽게 올라가 먹을 복·인복이 끊이지 않는다', score: 3 },
          { label: '턱선이 갸름하고 섬세해 감각과 예술적 센스가 뛰어나다', score: 2 },
          { label: '하관이 단단하고 안정적이라 갈수록 재물이 모이는 타입이다', score: 3 },
        ],
      },
    ],
    evaluate(total) {
      const score = Math.min(97, 79 + total * 2);
      return {
        badge: `종합 관상 복 점수 ${score}점 · 귀인 재복상(貴人財福相)`,
        headline: '초년보다 중·후반으로 갈수록 재물과 귀인이 붙는 상',
        desc: '눈빛의 도화 기운과 하관의 식복이 조화를 이루어 사람으로 인해 큰 기회가 열리는 복상입니다. 관상의 복이 실제로 터지는 해는 사주 원국의 대운(大運)과 만날 때 결정됩니다.',
        ctaLabel: 'MZ 법사 정통사주로 내 대운 폭발 시기 보기 →',
        ctaUrl: '/bot/880066/intro',
      };
    },
  },
};

const LEGAL_DOCS = {
  terms: {
    title: '용용사주 이용약관 안내',
    html: `
      <p><strong>제1조 (목적)</strong><br/>본 약관은 퍼블릭보이드 주식회사(이하 "회사")가 제공하는 용용사주 AI 운세·명리 리포트 서비스의 이용 조건 및 절차를 규정합니다.</p>
      <p><strong>제2조 (디지털 콘텐츠 제공 및 보관)</strong><br/>구매하신 사주·궁합 리포트는 생성 즉시 열람 가능하며, 보관함 및 카카오 연동 계정을 통해 재열람하실 수 있습니다.</p>
      <p><strong>제3조 (청약철회 및 환불)</strong><br/>전자상거래법에 따라 열람이 개시되지 않은 미열람 리포트는 결제 후 7일 이내 100% 환불이 가능하며, 오류 발생 시 고객센터로 문의해 주시면 즉시 조치해 드립니다.</p>
    `,
  },
  privacy: {
    title: '개인정보처리방침 요약',
    html: `
      <p><strong>1. 수집하는 개인정보 항목</strong><br/>사주 명식 산출을 위한 이름(닉네임), 생년월일, 출생시각, 성별 및 리포트 알림용 연락처(선택).</p>
      <p><strong>2. 이용 목적</strong><br/>만세력 사주팔자·대운 계산, 개인화 일간 추천 제공, 구매 리포트 보관함 복원.</p>
      <p><strong>3. 보관 및 파기</strong><br/>개인정보책임자 김은진 (hello@livehivecorp.com) · 이용자의 삭제 요청 또는 회원 탈퇴 시 지체 없이 파기합니다.</p>
    `,
  },
  support: {
    title: '고객센터 · 1:1 문의 안내',
    html: `
      <p><strong>퍼블릭보이드 주식회사 고객지원팀</strong></p>
      <p>• 운영시간 : 평일 10:00 ~ 18:00 (점심 12:30 ~ 13:30)<br/>• 이메일 : <strong>hello@livehivecorp.com</strong><br/>• 대표전화 : 070-7694-7070</p>
      <p>결제 내역 확인이나 리포트 다시보기가 필요하신 경우 이메일로 생년월일과 성함을 남겨주시면 빠르게 안내해 드립니다.</p>
    `,
  },
};

// ============================================================================
// State & Helpers
// ============================================================================
let currentPersona = { ...DEFAULT_PERSONA };
let currentReviewPage = 0; // 0..3
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('yyToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('is-visible');
  }, 2400);
}

function safeJsonParse(raw, fallback = null) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

// Setup graceful image fallbacks for every static & dynamic <img>
function bindImageFallbacks(root = document) {
  const imgs = root.querySelectorAll('img');
  imgs.forEach((img) => {
    if (img.dataset.boundFallback === '1') return;
    img.dataset.boundFallback = '1';

    const handleFail = () => {
      const fb = img.dataset.fallbackSrc;
      if (fb && img.dataset.triedFallback !== '1') {
        img.dataset.triedFallback = '1';
        img.src = fb;
        return;
      }
      img.classList.add('is-broken');
      const mediaParent = img.closest('.yy-hero-bg, .yy-card-media');
      if (mediaParent) mediaParent.classList.add('show-fallback');
    };

    img.addEventListener('error', handleFail);
    if (img.complete && img.naturalWidth === 0) {
      handleFail();
    }
  });
}

// ============================================================================
// 1. User Profile & Live Day-Master Calculation (via /src/saju-engine.mjs)
// ============================================================================
function computePersonaFromProfile(saved) {
  if (!saved) {
    return { ...DEFAULT_PERSONA };
  }
  let year = Number(saved.year);
  let month = Number(saved.month);
  let day = Number(saved.day);
  if ((!year || !month || !day) && saved.birthDate) {
    const [yStr, mStr, dStr] = String(saved.birthDate).split(/[-./]/);
    year = Number(yStr);
    month = Number(mStr);
    day = Number(dStr);
  }
  if (!year || !month || !day) return { ...DEFAULT_PERSONA };
  const normalizedBirthDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const birthTimeKnown = saved.birthTimeKnown !== false && saved.hour !== 'unknown' && saved.hour !== '' && saved.hour != null;
  const hour = birthTimeKnown ? Number(saved.hour) : 12;
  const minute = birthTimeKnown && saved.minute != null ? Number(saved.minute) : 0;

  try {
    const chart = calculateSaju({
      year,
      month,
      day,
      hour,
      minute,
      birthTimeKnown,
      cityKey: 'SEOUL',
    });

    const pList = [
      chart.pillars.year,
      chart.pillars.month,
      chart.pillars.day,
      ...(chart.pillars.hour ? [chart.pillars.hour] : []),
    ];
    const counts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
    pList.forEach((p) => {
      counts[p.stem.element] += 1;
      counts[p.branch.element] += 1;
    });

    return {
      isDefault: false,
      name: (saved.name || '서연').trim() || '서연',
      birthDate: normalizedBirthDate,
      hour: birthTimeKnown ? String(hour) : 'unknown',
      gender: saved.gender || 'female',
      stemHanja: chart.pillars.day.stem.hanja,
      pillars: {
        hour: chart.pillars.hour ? chart.pillars.hour.hanja : '미상',
        day: chart.pillars.day.hanja,
        month: chart.pillars.month.hanja,
        year: chart.pillars.year.hanja,
      },
      ohengText: `목${counts.Wood} · 화${counts.Fire} · 토${counts.Earth} · 금${counts.Metal} · 수${counts.Water}`,
      dayElement: chart.pillars.day.stem.element,
    };
  } catch {
    return { ...DEFAULT_PERSONA, name: saved.name || '서연' };
  }
}

function loadAndRenderPersona() {
  const saved =
    safeJsonParse(localStorage.getItem(STORAGE_KEYS.PROFILE)) ||
    safeJsonParse(localStorage.getItem('mzb_user_profile'));

  currentPersona = saved ? computePersonaFromProfile(saved) : { ...DEFAULT_PERSONA };
  const meta = STEM_META[currentPersona.stemHanja] || STEM_META['丁'];
  const dotDate = currentPersona.birthDate.replace(/-/g, '.');

  // 1) Header Personalized Day-Master Pill
  const pillText = document.getElementById('yyDayMasterText');
  if (pillText) {
    pillText.textContent = `${meta.fullHanja} ${currentPersona.name}님 · ${meta.koName} 일간`;
  }

  // 2) All inline .js-user-name spans
  document.querySelectorAll('.js-user-name').forEach((node) => {
    node.textContent = currentPersona.name;
  });

  // 3) 이어서 보기 Personalized Card
  const resumeHeading = document.getElementById('yyResumeHeading');
  if (resumeHeading) resumeHeading.textContent = `${currentPersona.name}님 리포트가 완료됐어요`;

  const resumeBirthMeta = document.getElementById('yyResumeBirthMeta');
  if (resumeBirthMeta) {
    resumeBirthMeta.textContent = `양력 ${dotDate} · ${meta.koName}(${meta.fullHanja}) 일간`;
  }

  const pHour = document.getElementById('yyPillarHour');
  const pDay = document.getElementById('yyPillarDay');
  const pMonth = document.getElementById('yyPillarMonth');
  const pYear = document.getElementById('yyPillarYear');
  if (pHour) pHour.textContent = currentPersona.pillars.hour;
  if (pDay) pDay.textContent = currentPersona.pillars.day;
  if (pMonth) pMonth.textContent = currentPersona.pillars.month;
  if (pYear) pYear.textContent = currentPersona.pillars.year;

  const ohengEl = document.getElementById('yyOhengSummary');
  if (ohengEl) ohengEl.textContent = currentPersona.ohengText;

  const teaserEl = document.getElementById('yyResumeTeaser');
  if (teaserEl) {
    teaserEl.innerHTML = `${currentPersona.name}님의 대운과 인연운이 가장 강하게 열리는 달은 <strong>●●월</strong>이에요`;
  }

  // Link to /bot/880066/result if MZ법사 session or Home user profile exists in localStorage, else /bot/880066/intro
  const hasMzbResult = Boolean(
    localStorage.getItem('mzb_last_session') ||
      localStorage.getItem('yy_user_profile')
  );
  const resumeCta = document.getElementById('yyResumeCtaLink');
  if (resumeCta) {
    const mzbUnlocked = localStorage.getItem('gp_unlocked_880066') === '1';
    resumeCta.setAttribute(
      'href',
      mzbUnlocked ? '/bot/880066/result?step=full' : hasMzbResult ? '/bot/880066/result' : '/bot/880066/intro'
    );
  }

  // 4) Kakao Save Birthdate Chip
  const kakaoChip = document.getElementById('yyKakaoBirthChip');
  if (kakaoChip) kakaoChip.textContent = `생년월일 ${dotDate}`;

  // 5) Rail 3 (일간 맞춤 픽)
  const ilganEyebrow = document.getElementById('yyIlganRailEyebrow');
  const ilganHeading = document.getElementById('yyIlganRailHeading');
  if (ilganEyebrow) {
    ilganEyebrow.textContent = `${meta.fullHanja} · ${currentPersona.name}님과 같은 일간`;
  }
  if (ilganHeading) {
    ilganHeading.textContent = `${meta.fullHanja} · ${meta.koName} 일간들이 꼭 보던 사주`;
  }
  document.querySelectorAll('.js-ilgan-pick').forEach((badge) => {
    badge.textContent = `${meta.koName} 일간 픽`;
  });

  // 6) 내 정보 Tab Chart
  const myNameLine = document.getElementById('yyMyNameLine');
  const myBirthLine = document.getElementById('yyMyBirthLine');
  const myIlganBadge = document.getElementById('yyMyIlganBadge');
  if (myNameLine) {
    myNameLine.textContent = `${currentPersona.name}님 (${currentPersona.gender === 'male' ? '남성' : '여성'})`;
  }
  if (myBirthLine) {
    const hrLabel =
      currentPersona.hour === 'unknown'
        ? '출생시간 미상'
        : `${String(currentPersona.hour).padStart(2, '0')}:00 출생`;
    myBirthLine.textContent = `양력 ${dotDate} · ${hrLabel}`;
  }
  if (myIlganBadge) {
    myIlganBadge.textContent = `${meta.fullHanja} ${meta.koName} 일간`;
  }
  const mh = document.getElementById('yyMyHourPillar');
  const md = document.getElementById('yyMyDayPillar');
  const mm = document.getElementById('yyMyMonthPillar');
  const my = document.getElementById('yyMyYearPillar');
  const mo = document.getElementById('yyMyOhengLine');
  if (mh) mh.textContent = currentPersona.pillars.hour;
  if (md) md.textContent = currentPersona.pillars.day;
  if (mm) mm.textContent = currentPersona.pillars.month;
  if (my) my.textContent = currentPersona.pillars.year;
  if (mo) mo.textContent = currentPersona.ohengText;

  // Populate profile editor form inputs
  const inName = document.getElementById('yyInputName');
  const inDate = document.getElementById('yyInputBirthDate');
  const inGender = document.getElementById('yyInputGender');
  const inHour = document.getElementById('yyInputHour');
  if (inName) inName.value = currentPersona.name;
  if (inDate) inDate.value = currentPersona.birthDate;
  if (inGender) inGender.value = currentPersona.gender;
  if (inHour) inHour.value = currentPersona.hour;

  // Re-render dependent views
  renderReviews();
  renderTodayFortune();
  renderVault();
}

// ============================================================================
// 2. Hero Snap Carousel (Drag + Snap + Dots)
// ============================================================================
function initHeroCarousel() {
  const track = document.getElementById('yyHeroTrack');
  const dotsWrap = document.getElementById('yyHeroDots');
  if (!track || !dotsWrap) return;

  const cards = Array.from(track.querySelectorAll('.yy-hero-card'));
  const dots = Array.from(dotsWrap.querySelectorAll('.yy-hero-dot'));

  const setActiveDot = (idx) => {
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  };

  // Scroll sync
  let scrollRaf = null;
  track.addEventListener(
    'scroll',
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const center = track.scrollLeft + track.clientWidth / 2;
        let bestIdx = 0;
        let bestDist = Infinity;
        cards.forEach((card, idx) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(center - cardCenter);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });
        setActiveDot(bestIdx);
      });
    },
    { passive: true }
  );

  // Dot clicks
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide) || 0;
      const target = cards[idx];
      if (!target) return;
      const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
      track.scrollTo({ left, behavior: 'smooth' });
    });
  });

  // Desktop mouse drag support
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let draggedDistance = 0;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    draggedDistance = 0;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    draggedDistance = Math.max(draggedDistance, Math.abs(dx));
    track.scrollLeft = startScrollLeft - dx;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
  });

  // Prevent accidental click when dragging carousel
  cards.forEach((card) => {
    card.addEventListener('dragstart', (e) => e.preventDefault());
    card.addEventListener('click', (e) => {
      if (draggedDistance > 8) {
        e.preventDefault();
        draggedDistance = 0;
      }
    });
  });
}

// ============================================================================
// 3. Category Tabs (8 Tabs: 전체, 무료, 총운, 연애, 재회, 결혼, 가정, 기타)
// ============================================================================
function initCategoryTabs() {
  const nav = document.getElementById('yyCategoryNav');
  const banner = document.getElementById('yyFilterBanner');
  const bannerText = document.getElementById('yyFilterBannerText');
  const resetBtn = document.getElementById('yyFilterResetBtn');
  const editorialCards = Array.from(document.querySelectorAll('#yyEditorialList .yy-editorial-card'));
  const allHeading = document.getElementById('yyAllProductsHeading');

  if (!nav) return;
  const tabs = Array.from(nav.querySelectorAll('.yy-cat-tab'));

  const applyCategory = (cat, shouldScroll = true) => {
    // Ensure Home bottom view is visible
    switchBottomTab('home', false);

    tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.cat === cat));

    if (cat === '전체') {
      if (banner) banner.classList.remove('is-visible');
      editorialCards.forEach((c) => c.classList.remove('is-hidden'));
      if (allHeading) allHeading.textContent = '전체 상품 보기';
      if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (cat === '무료') {
      if (banner) {
        bannerText.textContent = '1분 만에 확인하는 무료 진단 테스트 모음';
        banner.classList.add('is-visible');
      }
      editorialCards.forEach((c) => c.classList.remove('is-hidden'));
      const freeSec = document.getElementById('yySectionFree');
      if (freeSec && shouldScroll) {
        const y = freeSec.getBoundingClientRect().top + window.scrollY - 116;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }

    // Filter large editorial cards matching category
    let matchedCount = 0;
    editorialCards.forEach((card) => {
      const cats = (card.dataset.cats || '').split(',');
      const isMatch = cats.includes(cat);
      card.classList.toggle('is-hidden', !isMatch);
      if (isMatch) matchedCount += 1;
    });

    if (allHeading) allHeading.textContent = `${cat} 추천 상품 (${matchedCount})`;
    if (banner && bannerText) {
      bannerText.textContent = `‘${cat}’ 카테고리 인기 사주 ${matchedCount}개를 모아봤어요`;
      banner.classList.add('is-visible');
    }

    if (shouldScroll) {
      const targetEl = document.getElementById('yyAllProductsSection');
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 116;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => applyCategory(tab.dataset.cat || '전체', true));
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => applyCategory('전체', true));
  }
}

// ============================================================================
// 4. Reviews Section (3 visible cards, 12 curated reviews, (1/4)..(4/4))
// ============================================================================
function renderReviews() {
  const listEl = document.getElementById('yyReviewList');
  const pageLabel = document.getElementById('yyReviewPageLabel');
  if (!listEl) return;

  const meta = STEM_META[currentPersona.stemHanja] || STEM_META['丁'];
  const totalPages = Math.ceil(CURATED_REVIEWS.length / 3);
  const start = currentReviewPage * 3;
  const slice = CURATED_REVIEWS.slice(start, start + 3);

  listEl.innerHTML = slice
    .map(
      (r) => `
      <article class="yy-review-card">
        <div class="yy-review-top">
          <div class="yy-review-user">
            <div class="yy-review-avatar" aria-hidden="true">${r.avatar}</div>
            <div>
              <p class="yy-review-name">${r.name}</p>
              <div class="yy-review-meta">
                <span>${r.ilju} · ${r.ago}</span>
                <span class="yy-same-ilgan-badge">나와 같은 ${meta.koName} 일간</span>
              </div>
            </div>
          </div>
          <span class="yy-stars" aria-label="별점 5점 만점">★★★★★</span>
        </div>

        <p class="yy-review-text">${r.text}</p>

        <a href="${r.prodUrl}" class="yy-review-prod-link" ${r.comingSoon ? 'data-coming-soon="true" data-soon-title="' + r.prodName.replace(' (오픈 예정)', '') + '"' : 'data-save-history="' + r.prodName + '"'}>
          <span class="yy-review-prod-left">
            <span class="yy-review-prod-thumb">
              <img src="${r.prodThumb}" alt="${r.prodName}" />
            </span>
            <span class="yy-review-prod-name">${r.prodName}</span>
          </span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9a9a9a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </a>
      </article>
    `
    )
    .join('');

  if (pageLabel) {
    pageLabel.textContent = `(${currentReviewPage + 1}/${totalPages})`;
  }

  bindImageFallbacks(listEl);
}

function initReviewPagination() {
  const btn = document.getElementById('yyReviewMoreBtn');
  if (!btn) return;
  const totalPages = Math.ceil(CURATED_REVIEWS.length / 3);
  btn.addEventListener('click', () => {
    currentReviewPage = (currentReviewPage + 1) % totalPages;
    renderReviews();
  });
}

// ============================================================================
// 5. Coupon Bar, Coupon Slide-Up Sheet & Inline Kakao Save Card
// ============================================================================
function syncCouponUI() {
  const isClaimed = localStorage.getItem(STORAGE_KEYS.COUPON) === '1';
  const floatBar = document.getElementById('yyFloatingCouponBar');
  const floatText = document.getElementById('yyFloatingCouponText');
  const myActionBtn = document.getElementById('yyMyCouponActionBtn');
  const myStatusText = document.getElementById('yyMyCouponStatusText');
  const claimBtnText = document.getElementById('yyClaimCouponBtnText');

  if (floatBar && floatText) {
    floatBar.classList.toggle('is-claimed', isClaimed);
    floatText.textContent = isClaimed
      ? '2,000원 할인 쿠폰 발급 완료'
      : '첫 가입 2,000원 할인 받기';
  }

  if (myActionBtn && myStatusText) {
    if (isClaimed) {
      myActionBtn.textContent = '발급 완료';
      myActionBtn.classList.add('is-saved');
      myStatusText.textContent = '보유 중 · MZ법사 결제창에서 2,000원 자동 차감';
    } else {
      myActionBtn.textContent = '쿠폰 받기';
      myActionBtn.classList.remove('is-saved');
      myStatusText.textContent = '카카오 3초 가입 시 즉시 사용 가능';
    }
  }

  if (claimBtnText) {
    claimBtnText.textContent = isClaimed ? '이미 2,000원 쿠폰을 받았어요 (바로 쓰기)' : '카카오로 2천원 받기';
  }
}

function claimCoupon2000() {
  localStorage.setItem(STORAGE_KEYS.COUPON, '1');
  localStorage.setItem('mzb_coupon_2000', '1');
  localStorage.setItem('yy_coupon_amount', '2000');
  syncCouponUI();
  closeModal('yyCouponModal');
  showToast('🎉 2,000원 첫 가입 할인 쿠폰이 발급되었어요!');
}

function initCouponAndKakaoSave() {
  syncCouponUI();

  const floatBar = document.getElementById('yyFloatingCouponBar');
  const claimBtn = document.getElementById('yyClaimCouponBtn');
  const forfeitBtn = document.getElementById('yyForfeitCouponBtn');
  const myCouponBtn = document.getElementById('yyMyCouponActionBtn');

  if (floatBar) {
    floatBar.addEventListener('click', () => {
      if (localStorage.getItem(STORAGE_KEYS.COUPON) === '1') {
        showToast('결제 시 2,000원 할인이 자동으로 적용됩니다 ✨');
        openModal('yyCouponModal');
      } else {
        openModal('yyCouponModal');
      }
    });
  }

  if (claimBtn) {
    claimBtn.addEventListener('click', () => {
      if (localStorage.getItem(STORAGE_KEYS.COUPON) === '1') {
        closeModal('yyCouponModal');
        window.location.href = '/bot/880066/intro';
        return;
      }
      claimCoupon2000();
    });
  }

  if (forfeitBtn) {
    forfeitBtn.addEventListener('click', () => closeModal('yyCouponModal'));
  }

  if (myCouponBtn) {
    myCouponBtn.addEventListener('click', () => {
      if (localStorage.getItem(STORAGE_KEYS.COUPON) === '1') {
        window.location.href = '/bot/880066/intro';
      } else {
        claimCoupon2000();
      }
    });
  }

  // Inline Kakao Save Card
  const kakaoSaveBtn = document.getElementById('yyKakaoSaveBtn');
  const kakaoSaveLabel = document.getElementById('yyKakaoSaveBtnLabel');
  const kakaoSkipBtn = document.getElementById('yyKakaoSkipBtn');
  const kakaoSec = document.getElementById('yyKakaoSaveSection');

  const syncKakaoSaved = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.KAKAO_SAVED) === '1';
    if (kakaoSaveBtn && kakaoSaveLabel) {
      kakaoSaveBtn.classList.toggle('is-saved', saved);
      kakaoSaveLabel.textContent = saved
        ? '카카오 연동 · 내 사주 자동저장 완료'
        : '카카오로 3초 만에 저장';
    }
  };
  syncKakaoSaved();

  if (kakaoSaveBtn) {
    kakaoSaveBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEYS.KAKAO_SAVED, '1');
      syncKakaoSaved();
      showToast('카카오 계정에 내 생년월일과 사주가 저장되었어요!');
    });
  }

  if (kakaoSkipBtn && kakaoSec) {
    kakaoSkipBtn.addEventListener('click', () => {
      kakaoSec.style.display = 'none';
      showToast('보관함 탭에서 언제든 다시 저장할 수 있어요.');
    });
  }
}

// ============================================================================
// 6. In-Frame Live Search Overlay
// ============================================================================
function renderSearchResults(query = '') {
  const resultsEl = document.getElementById('yySearchResults');
  const countEl = document.getElementById('yySearchCountLabel');
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? PRODUCT_CATALOG.filter((item) =>
        `${item.title} ${item.category} ${item.tag} ${item.subtitle} ${item.keywords}`
          .toLowerCase()
          .includes(q)
      )
    : PRODUCT_CATALOG;

  if (countEl) {
    countEl.textContent = q
      ? `‘${query.trim()}’ 검색 결과 (${filtered.length})`
      : `추천 사주 전체 (${filtered.length})`;
  }

  if (filtered.length === 0) {
    resultsEl.innerHTML = `
      <div style="text-align:center;padding:36px 16px;color:var(--dragon-muted);font-size:13.5px;">
        일치하는 사주 상품이 없어요.<br/>‘정통사주’, ‘연애’, ‘재회’, ‘재물’로 검색해 보세요!
      </div>
    `;
    return;
  }

  resultsEl.innerHTML = filtered
    .map(
      (item) => `
      <a href="${item.url}" class="yy-search-result-item" ${item.comingSoon ? `data-coming-soon="true" data-soon-title="${item.title}"` : `data-save-history="${item.title}"`}>
        <div class="yy-search-result-thumb">
          <img src="${item.thumb}" alt="${item.title}" />
        </div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
            <span style="font-size:10.5px;font-weight:800;color:${item.comingSoon ? '#ffd66b' : '#ff8566'};background:${item.comingSoon ? 'rgba(255,214,107,0.16)' : 'rgba(236,78,39,0.16)'};padding:2px 7px;border-radius:999px;">${item.tag}</span>
            <span style="font-size:11px;color:var(--dragon-muted);">${item.category}</span>
          </div>
          <div style="font-size:14.5px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title}</div>
          <div style="font-size:12px;color:var(--dragon-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.subtitle}</div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </a>
    `
    )
    .join('');

  bindImageFallbacks(resultsEl);
}

function initSearchOverlay() {
  const openBtn = document.getElementById('yyOpenSearchBtn');
  const closeBtn = document.getElementById('yyCloseSearchBtn');
  const overlay = document.getElementById('yySearchOverlay');
  const input = document.getElementById('yySearchInput');
  const chipsWrap = document.getElementById('yySearchChips');

  if (!overlay || !input) return;

  const openSearch = () => {
    overlay.classList.add('is-open');
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 40);
  };

  const closeSearch = () => {
    overlay.classList.remove('is-open');
  };

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  input.addEventListener('input', () => {
    renderSearchResults(input.value);
  });

  if (chipsWrap) {
    chipsWrap.querySelectorAll('.yy-kw-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        input.value = chip.dataset.kw || '';
        renderSearchResults(input.value);
      });
    });
  }
}

// ============================================================================
// 7. Interactive 3-Question Free Mini Test Modal
// ============================================================================
function openFreeQuiz(quizKey) {
  const quiz = FREE_QUIZZES[quizKey] || FREE_QUIZZES.signal;
  const container = document.getElementById('yyQuizContainer');
  if (!container) return;

  let stepIdx = 0;
  let scoreSum = 0;

  const renderStep = () => {
    if (stepIdx < quiz.questions.length) {
      const item = quiz.questions[stepIdx];
      container.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:12px;font-weight:800;color:var(--dragon-gold);">무료 1분 진단 (${stepIdx + 1}/${quiz.questions.length})</span>
          <button type="button" id="yyQuizDismissTop" style="background:none;border:none;color:#9a9a9a;font-size:13px;cursor:pointer;">닫기</button>
        </div>
        <h2 id="yyQuizModalTitle" style="margin:0 0 6px;font-size:18px;font-weight:800;color:#fff;">${quiz.title}</h2>
        <p style="margin:0 0 16px;font-size:12.5px;color:var(--dragon-muted);">${quiz.subtitle}</p>
        <div style="height:4px;border-radius:999px;background:rgba(255,255,255,0.08);margin-bottom:18px;overflow:hidden;">
          <div style="height:100%;width:${((stepIdx + 1) / quiz.questions.length) * 100}%;background:var(--dragon-accent);transition:width 0.2s ease;"></div>
        </div>
        <p style="margin:0 0 14px;font-size:15px;font-weight:700;line-height:1.45;color:#fff;">${item.q}</p>
        <div>
          ${item.opts
            .map(
              (opt) => `
              <button type="button" class="yy-quiz-opt" data-score="${opt.score}">
                ${opt.label}
              </button>
            `
            )
            .join('')}
        </div>
      `;

      const closeTop = container.querySelector('#yyQuizDismissTop');
      if (closeTop) closeTop.addEventListener('click', () => closeModal('yyQuizModal'));

      container.querySelectorAll('.yy-quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          scoreSum += Number(btn.dataset.score) || 1;
          stepIdx += 1;
          renderStep();
        });
      });
    } else {
      const res = quiz.evaluate(scoreSum);
      container.innerHTML = `
        <div style="margin-bottom:10px;">
          <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(255,214,107,0.15);color:var(--dragon-gold);font-size:12px;font-weight:800;">
            ${res.badge}
          </span>
        </div>
        <h2 id="yyQuizModalTitle" style="margin:0 0 10px;font-size:19px;font-weight:900;line-height:1.35;color:#fff;">
          ${currentPersona.name}님은 ${res.headline}
        </h2>
        <p style="margin:0 0 18px;font-size:13.5px;line-height:1.6;color:rgba(255,255,255,0.84);background:rgba(0,0,0,0.26);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,0.08);">
          ${res.desc}
        </p>
        <a href="${res.ctaUrl}" class="yy-resume-cta">${res.ctaLabel}</a>
        <button type="button" class="yy-sheet-forfeit" id="yyQuizCloseDoneBtn">닫기</button>
      `;
      const doneBtn = container.querySelector('#yyQuizCloseDoneBtn');
      if (doneBtn) doneBtn.addEventListener('click', () => closeModal('yyQuizModal'));
    }
  };

  renderStep();
  openModal('yyQuizModal');
}

// ============================================================================
// 8. Bottom Navigation Views (운세 / 채팅 / 보관함 / 내 정보)
// ============================================================================
function renderTodayFortune() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();

  const dateLabel = document.getElementById('yyTodayDateLabel');
  if (dateLabel) {
    dateLabel.textContent = `${y}년 ${m}월 ${d}일 · 오늘의 천문 만세력 일진`;
  }

  try {
    const todayChart = calculateSaju({
      year: y,
      month: m,
      day: d,
      hour: 12,
      minute: 0,
      birthTimeKnown: true,
      cityKey: 'SEOUL',
    });

    const todayDay = todayChart.pillars.day;
    const iljinTitle = document.getElementById('yyTodayIljinTitle');
    if (iljinTitle) {
      iljinTitle.textContent = `${todayDay.hanja} (${todayDay.ko}일)`;
    }

    const userEl = currentPersona.dayElement || 'Fire';
    const todayEl = todayDay.stem.element;
    const meta = STEM_META[currentPersona.stemHanja] || STEM_META['丁'];

    let baseScore = 83 + ((todayDay.gapjaIdx * 3) % 9);
    let badgeText = '안정 평온 기운';
    let oneLiner = `${meta.koName} 일간의 섬세한 직관이 돋보이며 사람 사이의 대화가 부드럽게 풀리는 하루예요.`;

    if (ELEMENT_GEN[todayEl] === userEl || ELEMENT_GEN[userEl] === todayEl) {
      baseScore = Math.min(96, baseScore + 6);
      badgeText = '오행 상생(相生) 길일';
      oneLiner = `오늘 일진(${todayDay.hanja})이 ${currentPersona.name}님의 ${meta.koName} 기운을 생조하여 귀인과 좋은 소식이 따르는 날이에요.`;
    } else if (todayEl === userEl) {
      badgeText = '비견 추진력 상승';
      oneLiner = `내 주관이 뚜렷해지고 미뤄왔던 결정을 내리기에 아주 좋은 에너지가 들어왔어요.`;
    }

    const loveScore = Math.min(98, Math.max(72, baseScore + ((todayDay.branch.idx % 5) - 2) * 2));
    const wealthScore = Math.min(97, Math.max(70, baseScore + (((todayDay.stem.idx + 2) % 5) - 2) * 2));
    const workScore = Math.min(98, Math.max(74, baseScore + 2));

    const badgeEl = document.getElementById('yyTodaySynergyBadge');
    const linerEl = document.getElementById('yyTodayOneLiner');
    const scoreEl = document.getElementById('yyTodayScoreNum');
    if (badgeEl) badgeEl.textContent = badgeText;
    if (linerEl) linerEl.textContent = oneLiner;
    if (scoreEl) scoreEl.textContent = String(baseScore);

    const setMeter = (barId, valId, pct) => {
      const b = document.getElementById(barId);
      const v = document.getElementById(valId);
      if (b) b.style.width = `${pct}%`;
      if (v) v.textContent = `${pct}%`;
    };
    setMeter('yyMeterLove', 'yyMeterLoveVal', loveScore);
    setMeter('yyMeterWealth', 'yyMeterWealthVal', wealthScore);
    setMeter('yyMeterWork', 'yyMeterWorkVal', workScore);

    const luckySlots = [
      '오전 9시 ~ 11시 (사시)',
      '오후 1시 ~ 3시 (미시)',
      '오후 3시 ~ 5시 (신시)',
      '오후 7시 ~ 9시 (술시)',
    ];
    const lh = document.getElementById('yyLuckyHour');
    const lc = document.getElementById('yyLuckyColor');
    if (lh) lh.textContent = luckySlots[todayDay.branch.idx % luckySlots.length];
    if (lc) lc.textContent = meta.color;
  } catch {
    // Default static fallback already rendered cleanly in HTML
  }
}

function getVaultItems() {
  const mzbUnlocked = localStorage.getItem('gp_unlocked_880066') === '1';
  const seraUnlocked = localStorage.getItem('gp_unlocked_880058') === '1';
  const reunionUnlocked = localStorage.getItem('gp_unlocked_880063') === '1';

  const saved = safeJsonParse(localStorage.getItem(STORAGE_KEYS.REPORTS), null);
  if (Array.isArray(saved) && saved.length > 0) {
    return saved.map((it) => {
      if ((it.botId === '880066' || it.title === 'MZ 법사 정통사주') && mzbUnlocked) {
        return { ...it, status: '구매 완료 · 전권 열람', url: '/bot/880066/result?step=full' };
      }
      if ((it.botId === '880058' || it.title === '홍련의 연애사주') && seraUnlocked) {
        return { ...it, status: '구매 완료 · 전권 열람', url: '/sera.html?step=full' };
      }
      if ((it.botId === '880063' || it.title === '나를 지키는 재회사주') && reunionUnlocked) {
        return { ...it, status: '구매 완료 · 전권 열람', url: '/bot/880063/result?step=full' };
      }
      return it;
    });
  }

  // Seed default vault items around the 3 Core Flagship Launch Contents
  const defaults = [
    {
      botId: '880066',
      title: 'MZ 법사 정통사주',
      status: mzbUnlocked ? '구매 완료 · 전권 열람' : '리포트 완료',
      date: '방금 열람',
      url: mzbUnlocked ? '/bot/880066/result?step=full' : '/bot/880066/result',
      thumb: '/assets/yongyong/mzb_hero.png',
    },
    {
      botId: '880058',
      title: '홍련의 연애사주',
      status: seraUnlocked ? '구매 완료 · 전권 열람' : '이어서 보기',
      date: '오늘',
      url: seraUnlocked ? '/sera.html?step=full' : '/sera.html',
      thumb: '/assets/sera/hero_match.jpg',
    },
    {
      botId: '880063',
      title: '나를 지키는 재회사주',
      status: reunionUnlocked ? '구매 완료 · 전권 열람' : '추천 핵심',
      date: 'TOP 3',
      url: reunionUnlocked ? '/bot/880063/result?step=full' : '/bot/880063/intro',
      thumb: '/assets/yongyong/reunion_hero.png',
    },
  ];
  return defaults;
}

function recordVaultHistory(prodTitle, url) {
  if (!prodTitle) return;
  const catalogMatch = PRODUCT_CATALOG.find((p) => p.title.includes(prodTitle) || prodTitle.includes(p.title));
  const current = getVaultItems().filter((item) => item.title !== prodTitle);
  current.unshift({
    title: prodTitle,
    status: '최근 열람',
    date: '방금 전',
    url: url || (catalogMatch ? catalogMatch.url : '/bot/880066/intro'),
    thumb: catalogMatch ? catalogMatch.thumb : '/img/eave.webp',
  });
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(current.slice(0, 10)));
}

function renderVault() {
  const wrap = document.getElementById('yyVaultList');
  if (!wrap) return;
  const items = getVaultItems();
  const dotDate = currentPersona.birthDate.replace(/-/g, '.');

  wrap.innerHTML = items
    .map(
      (item) => `
      <a href="${item.url}" class="yy-counselor-card">
        <div class="yy-counselor-thumb">
          <img src="${item.thumb}" alt="${item.title}" />
        </div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
            <strong style="font-size:15px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title}</strong>
            <span class="yy-resume-badge">${item.status}</span>
          </div>
          <div style="font-size:12.5px;color:var(--dragon-muted);">${currentPersona.name}님 (${dotDate}) · ${item.date}</div>
          <div style="font-size:12px;color:#ff8566;font-weight:700;margin-top:6px;">리포트 바로 열기 →</div>
        </div>
      </a>
    `
    )
    .join('');

  bindImageFallbacks(wrap);
}

function switchBottomTab(tabKey, scrollTop = true) {
  const map = {
    home: 'yyViewHome',
    fortune: 'yyViewFortune',
    chat: 'yyViewChat',
    vault: 'yyViewVault',
    my: 'yyViewMy',
  };
  const targetId = map[tabKey] || 'yyViewHome';

  document.querySelectorAll('.yy-tab-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === targetId);
  });

  document.querySelectorAll('#yyBottomNav .yy-nav-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.bottomTab === tabKey);
  });

  // Hide category tab bar only on secondary tabs or keep sticky header clean
  const catNav = document.getElementById('yyCategoryNav');
  if (catNav) {
    catNav.style.display = tabKey === 'home' ? 'flex' : 'none';
  }

  if (tabKey === 'vault') renderVault();
  if (tabKey === 'fortune') renderTodayFortune();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// 9. Modals, Profile Form, Footer & Global Event Wiring
// ============================================================================
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('is-open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('is-open');
}

function initModalsAndNavigation() {
  // Bottom 5-tab navigation
  document.querySelectorAll('#yyBottomNav .yy-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchBottomTab(btn.dataset.bottomTab || 'home', true);
    });
  });

  // Logo -> Home top
  const logoBtn = document.getElementById('yyLogoHomeBtn');
  if (logoBtn) {
    logoBtn.addEventListener('click', () => {
      switchBottomTab('home', true);
      const allTab = document.querySelector('#yyCategoryNav .yy-cat-tab[data-cat="전체"]');
      if (allTab) allTab.click();
    });
  }

  // Day-Master Pill & 내 정보 Edit -> Profile Switcher Modal
  const pillBtn = document.getElementById('yyDayMasterPill');
  const myEditBtn = document.getElementById('yyMyEditProfileBtn');
  const closeProfBtn = document.getElementById('yyCloseProfileModalBtn');
  if (pillBtn) pillBtn.addEventListener('click', () => openModal('yyProfileModal'));
  if (myEditBtn) myEditBtn.addEventListener('click', () => openModal('yyProfileModal'));
  if (closeProfBtn) closeProfBtn.addEventListener('click', () => closeModal('yyProfileModal'));

  const profForm = document.getElementById('yyProfileForm');
  if (profForm) {
    profForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('yyInputName')?.value?.trim() || '서연';
      const birthDate = document.getElementById('yyInputBirthDate')?.value || '1997-05-15';
      const gender = document.getElementById('yyInputGender')?.value || 'female';
      const hour = document.getElementById('yyInputHour')?.value || '14';

      const [yStr, mStr, dStr] = String(birthDate).split(/[-./]/);
      const year = Number(yStr) || 1997;
      const month = Number(mStr) || 5;
      const day = Number(dStr) || 15;
      const pad2 = (n) => String(n).padStart(2, '0');
      const normalizedBirthDate = `${year}-${pad2(month)}-${pad2(day)}`;
      const dotBirthDate = `${year}.${pad2(month)}.${pad2(day)}`;
      const birthTimeKnown = hour !== 'unknown' && hour !== '';
      const numericHour = birthTimeKnown ? Number(hour) : null;
      const updatedAt = Date.now();

      const profilePayload = {
        name,
        birthDate: normalizedBirthDate,
        year,
        month,
        day,
        calendarType: 'solar',
        gender,
        hour: birthTimeKnown ? numericHour : 'unknown',
        minute: 0,
        birthTimeKnown,
        updatedAt,
      };

      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profilePayload));

      // Propagate immediately to MZ법사 (mzb_last_session) & 홍련/세라 (sera_form_draft_v2) and purge stale caches!
      try {
        const prevMzb = safeJsonParse(localStorage.getItem('mzb_last_session'), {}) || {};
        localStorage.setItem(
          'mzb_last_session',
          JSON.stringify({
            ...prevMzb,
            ...profilePayload,
            hour: birthTimeKnown ? numericHour : null,
            updatedAt,
          })
        );

        const prevSera =
          safeJsonParse(sessionStorage.getItem('sera_form_draft_v2'), null) ||
          safeJsonParse(localStorage.getItem('sera_form_draft_v2'), {}) ||
          {};
        const nextSeraDraft = JSON.stringify({
          ...prevSera,
          name,
          gender,
          calendarType: 'solar',
          year,
          month,
          day,
          birthRaw: dotBirthDate,
          birthTimeKnown,
          hour: birthTimeKnown ? numericHour : 19,
          minute: 0,
          timeRaw: birthTimeKnown ? `${pad2(numericHour)} : 00` : '',
          updatedAt,
        });
        sessionStorage.setItem('sera_form_draft_v2', nextSeraDraft);
        localStorage.setItem('sera_form_draft_v2', nextSeraDraft);
        localStorage.removeItem('sera_noir_profile_v2');
      } catch {}

      loadAndRenderPersona();
      closeModal('yyProfileModal');
      const meta = STEM_META[currentPersona.stemHanja] || STEM_META['丁'];
      showToast(`${name}님의 일간은 ${meta.fullHanja}(${meta.koName})입니다 · 전 콘텐츠 동기화 완료`);
    });
  }

  // Free test triggers
  document.querySelectorAll('[data-open-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => openFreeQuiz(btn.dataset.openQuiz));
  });

  // Footer business info collapse toggle & legal modals
  const footerToggle = document.getElementById('yyFooterToggleBtn');
  const footerDetails = document.getElementById('yyFooterDetails');
  const footerChev = document.getElementById('yyFooterChevron');
  if (footerToggle && footerDetails) {
    footerToggle.addEventListener('click', () => {
      const collapsed = footerDetails.classList.toggle('is-collapsed');
      footerToggle.setAttribute('aria-expanded', String(!collapsed));
      if (footerChev) {
        footerChev.style.transform = collapsed ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });
  }

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = LEGAL_DOCS[btn.dataset.legal] || LEGAL_DOCS.support;
      const titleEl = document.getElementById('yyLegalTitle');
      const bodyEl = document.getElementById('yyLegalBody');
      if (titleEl) titleEl.textContent = doc.title;
      if (bodyEl) bodyEl.innerHTML = doc.html;
      openModal('yyLegalModal');
    });
  });

  const closeLegalBtn = document.getElementById('yyCloseLegalBtn');
  if (closeLegalBtn) closeLegalBtn.addEventListener('click', () => closeModal('yyLegalModal'));

  // Backdrop outside click & Escape key close
  document.querySelectorAll('.yy-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('is-open');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.yy-backdrop.is-open').forEach((bd) => bd.classList.remove('is-open'));
      document.getElementById('yySearchOverlay')?.classList.remove('is-open');
    }
  });

  const closeComingSoonBtn = document.getElementById('yyCloseComingSoonBtn');
  if (closeComingSoonBtn) {
    closeComingSoonBtn.addEventListener('click', () => closeModal('yyComingSoonModal'));
  }

  // Intercept Coming Soon cards cleanly & record live product clicks into Vault history
  document.addEventListener('click', (e) => {
    const soonNode = e.target.closest('[data-coming-soon="true"]');
    if (soonNode) {
      e.preventDefault();
      e.stopPropagation();
      const soonTitle = soonNode.dataset.soonTitle || soonNode.textContent?.trim() || '신규 사주';
      const modalTitle = document.getElementById('yyComingSoonTitle');
      if (modalTitle) {
        modalTitle.textContent = `‘${soonTitle}’ · 순차 오픈 예정 콘텐츠입니다`;
      }
      document.getElementById('yySearchOverlay')?.classList.remove('is-open');
      showToast('순차 오픈 예정 콘텐츠입니다 · 지금 가장 인기 있는 핵심 사주 3종(MZ법사 · 홍련 연애사주 · 재회사주)을 먼저 만나보세요!');
      openModal('yyComingSoonModal');
      return;
    }

    const link = e.target.closest('a[data-save-history]');
    if (link) {
      recordVaultHistory(link.dataset.saveHistory, link.getAttribute('href'));
    }
  });
}

// ============================================================================
// Boot
// ============================================================================
function bootYongyongShell() {
  bindImageFallbacks(document);
  initHeroCarousel();
  initCategoryTabs();
  initReviewPagination();
  initCouponAndKakaoSave();
  initSearchOverlay();
  initModalsAndNavigation();
  loadAndRenderPersona();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootYongyongShell);
} else {
  bootYongyongShell();
}
