// FATED MARRIAGE SAJU FUNNEL CONTROLLER (운명의 결혼사주 : Bot 880039 & /marriage)
// Stages: intro (3D 6-card carousel + 12-zodiac paginated reviews) to 6-step wizard to 1.1s astronomical calc to visual-novel storyboard result + 6-chapter dossier.
// Strictly adheres to GEMINI.md Sec 5 symbol rules (zero emojis, zero em/en-dashes, zero text arrows, zero angle quotes).

import { buildMarriageReport } from '/src/marriage-engine.mjs';

/* ============================================================================
   1. 12-ZODIAC LUXURY GOLD VECTOR AVATARS & FALLBACK PORTRAIT DATA URI
   ============================================================================ */
const ZODIAC_HANJA = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

function renderZodiacSvg(branchIdx = 0, size = 24) {
  const idx = ((Number(branchIdx) % 12) + 12) % 12;
  const hanja = ZODIAC_HANJA[idx];
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
    <circle cx="18" cy="18" r="16" fill="none" stroke="#C9A961" stroke-width="1" stroke-dasharray="2 2" opacity="0.72" />
    <polygon points="18,3 20,7 18,11 16,7" fill="#C9A961" opacity="0.45" />
    <text x="18" y="23" text-anchor="middle" fill="#F5DCA8" font-family="Noto Serif KR, Georgia, serif" font-size="14.5" font-weight="800">${hanja}</text>
  </svg>`;
}

const FALLBACK_PORTRAIT_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">' +
      '<defs><radialGradient id="g" cx="50%" cy="32%" r="65%">' +
      '<stop offset="0%" stop-color="#3a2d16"/><stop offset="60%" stop-color="#120e08"/><stop offset="100%" stop-color="#050403"/>' +
      '</radialGradient></defs>' +
      '<rect width="400" height="480" fill="url(#g)"/>' +
      '<circle cx="200" cy="158" r="56" fill="none" stroke="#C9A961" stroke-width="1.5" opacity="0.55"/>' +
      '<circle cx="200" cy="158" r="42" fill="#1e170c" stroke="#E5C158" stroke-width="1" opacity="0.7"/>' +
      '<path d="M108 380 C114 282 152 242 200 242 C248 242 286 282 292 380" fill="#17120a" stroke="#C9A961" stroke-width="1.4" opacity="0.65"/>' +
    '</svg>'
  );

function bindGracefulImages(root = document) {
  root.querySelectorAll('img').forEach((img) => {
    if (img.dataset.mgFallbackBound) return;
    img.dataset.mgFallbackBound = '1';
    img.addEventListener('error', () => {
      if (img.src !== FALLBACK_PORTRAIT_SVG) {
        img.src = FALLBACK_PORTRAIT_SVG;
      }
    });
  });
}

/* ============================================================================
   2. FULL 4-LOCALE UI DICTIONARY (KO · EN · MS · JA)
   ============================================================================ */
const I18N = {
  ko: {
    brandTitle: '운명의 결혼사주',
    editBtn: '다시 입력',
    introBadge: '정통 명리 배우자궁 정밀 해독',
    introTitle: '운명의 결혼사주',
    introWhisper: '"어떤 사람이랑 결혼할지 궁금해?"',
    introCarouselKicker: '6 CHAPTER PREVIEW',
    introCarouselTitle: '사주에 기록된 내 결혼의 모든 것',
    introCarouselSub: '카드를 터치하거나 좌우로 넘겨 6가지 핵심 풀이를 확인해 보세요',
    features: [
      { title: '내 결혼운', sub: '사주 명식 속 결혼 흐름' },
      { title: '점지된 배우자', sub: '얼굴 · 외모 · 성향' },
      { title: '결혼 시기', sub: '혼인 적기와 타이밍' },
      { title: '직업 · 경제력', sub: '연소득 · 재산 · 책임감' },
      { title: '스쳐가는 인연', sub: '결혼 전 지나칠 사람들' },
      { title: '마지막 당부', sub: '주의 시기와 환경' },
    ],
    reviewsTitle: '리뷰',
    reviewsVerified: '실제 사주 명식 열람 후기',
    reviews: [
      { name: '김*윤 님', ilju: '계사일주', zodiac: 5, date: '2026.12.14', text: '배우자궁이 정관이라 예의 바르고 법조·재무 쪽 사람 만난다고 나왔는데 지금 결혼 전제로 만나는 분이 딱 회계사예요. 눈매 묘사까지 똑같아서 놀랐습니다.' },
      { name: '박*현 님', ilju: '갑자일주', zodiac: 0, date: '2026.12.14', text: '막연히 서른 넘어서 불안했는데 제 일주와 세운이 육합으로 묶이는 연도와 달을 콕 집어줘서 조급함이 싹 사라졌어요.' },
      { name: '이*서 님', ilju: '정묘일주', zodiac: 3, date: '2026.12.14', text: '5장 스쳐가는 인연 첫 번째 카드에 제가 작년에 호되게 데였던 전남친 특징이 그대로 적혀 있어서 소름 돋았습니다.' },
      { name: '최*아 님', ilju: '신유일주', zodiac: 9, date: '2026.12.13', text: '상대방 연소득 구간이랑 부동산·예적금 자산 성향까지 내 용신이랑 연결해 풀어주니 훨씬 현실적이고 신뢰가 갔어요.' },
      { name: '정*원 님', ilju: '무진일주', zodiac: 4, date: '2026.12.13', text: '남자 사주로 봤는데 배우자 외모 분위기랑 2살 연하 나이대, 처음 만나는 장소 힌트까지 구체적이라 만족스럽습니다.' },
      { name: '한*지 님', ilju: '을해일주', zodiac: 11, date: '2026.12.13', text: '태어난 시간을 몰라서 모름으로 넣었는데 억지 시주를 끼워 넣지 않고 삼주와 월령 기준으로 정직하게 분석해줘서 좋았어요.' },
      { name: '윤*희 님', ilju: '병오일주', zodiac: 6, date: '2026.12.12', text: '5단계에 지금 만나는 사람과 결혼해도 될지 적었더니 제 일지 충 시기와 대화 복구 기준을 딱 짚어줘서 큰 도움이 됐어요.' },
      { name: '강*석 님', ilju: '경신일주', zodiac: 8, date: '2026.12.12', text: '결혼은 조건보다 책임감이라는 말에 공감합니다. 5가지 책임감 게이지랑 주의해야 할 달 처방이 아주 실용적이에요.' },
      { name: '서*연 님', ilju: '기미일주', zodiac: 7, date: '2026.12.11', text: '용신 오행음으로 짚어준 성씨 초성이랑 직무 세미나 만남 신호가 너무 선명해서 다가올 가을이 기다려집니다.' },
      { name: '조*민 님', ilju: '임인일주', zodiac: 2, date: '2026.12.11', text: '음력 생일이라 다른 곳에선 일주가 틀리게 나올 때가 있었는데 여긴 만세력 앱이랑 여덟 글자가 100% 일치하네요.' },
      { name: '송*주 님', ilju: '신축일주', zodiac: 1, date: '2026.12.10', text: '혼자 참다가 한 번에 문 닫는 제 연애 패턴을 정통으로 맞혔어요. 나를 살리는 배우자 오행 결을 꼭 기억하려구요.' },
      { name: '오*람 님', ilju: '갑술일주', zodiac: 10, date: '2026.12.09', text: '분량도 알차고 겁주는 말 대신 언제 조심하고 어떤 사람을 골라야 하는지 명확하게 정리된 결혼 지침서 같아요.' },
    ],
    introCta: '내 결혼사주 확인하기',
    formBubble: '차근차근 알려줘. 네 배우자궁을 정확히 읽어줄게.',
    prevBtn: '이전',
    nextBtn: '다음',
    startAnalysisBtn: '분석 시작하기',
    step1Title: '성별을 선택해주세요',
    step1Hint: '성별에 따라 사주 속 배우자성(관성·재성) 해독 기준이 달라집니다.',
    female: '여자',
    male: '남자',
    step2Title: '이름을 알려주세요',
    step2Hint: '리포트와 대화창에 표시될 본인 이름을 입력해 주세요.',
    step2Ph: '본인 이름 (예: 김서윤)',
    step3Title: '생년월일을 알려주세요',
    step3Hint: '숫자 8자리를 입력하면 자동으로 점이 찍히며 양력·음력을 선택할 수 있어요.',
    step3Ph: '1996.05.15',
    solar: '양력',
    lunar: '음력',
    step4Title: '태어난 시간을 알려주세요',
    step4Hint: '24시간 형식(예: 14:30)으로 입력하거나, 모르면 [모름]을 선택해 주세요.',
    step4Ph: '14:30',
    timeUnknownBtn: '모름 (시간 미상으로 3주 정밀 분석)',
    step5Title: '궁금한 점이 있으신가요?',
    step5Hint: '선택 사항입니다. 직접 적거나 아래 고민 칩을 누르면 제6장에서 맞춤 처방해 드려요.',
    step5Ph: '결혼과 관련해 가장 궁금한 고민을 자유롭게 적어주세요 (선택)',
    chips: [
      '결혼이 언제쯤 가능할지 궁금해요',
      '어떤 배우자를 만나게 될지 궁금해요',
      '지금 만나는 사람과 결혼해도 될까요',
      '재회 · 반전 인연이 들어올까요',
      '결혼 후 가정운이 궁금해요',
    ],
    step6Title: '리포트 보관 연락처 / 이메일',
    step6Hint: '휴대폰 번호 또는 이메일을 남기면 내 보관함에 리포트가 영구 연동됩니다.',
    step6Ph: '010-0000-0000 또는 이메일',
    errName: '이름을 한 글자 이상 입력해 주세요.',
    errDate: '올바른 생년월일(예: 1996.05.15)을 입력해 주세요.',
    errTime: '올바른 출생 시간(00:00 ~ 23:59)을 입력하거나 [모름]을 선택해 주세요.',
    errContact: '리포트를 보관할 연락처 또는 이메일을 입력해 주세요.',
    loadingTitle: '배우자궁과 혼인 대운을 대조하고 있어요...',
    loadingSub: '일간 · 일지 십성 · 용신 · 2026-2030 세운 합충 정밀 계산 중',
    lockPortraitBtn: '얼굴 및 인상 확인하기',
    lockedBadge: '잠금',
    ch1Code: '제 1 장',
    ch1Title: (p) => `사주가 점지한 ${p} 배우자`,
    attrAge: '점지된 나이대',
    attrFace: '외모 · 인상',
    attrPersonality: '타고난 성향',
    attrJob: '배우자 직업군',
    attrIncome: '경제력 · 연소득 구간',
    attrSignal: '성씨 초성 · 만남 장소 신호',
    ch2Code: '제 2 장',
    ch2Title: (p) => `사주로 보는 ${p} 결혼운`,
    iljuBannerKicker: '나의 중심 일주와 배우자궁 십성',
    natalCardTitle: '내 사주 풀이',
    natalGrainLbl: '타고난 결혼 결',
    natalTrapLbl: '반복되는 연애 함정',
    natalYongLbl: '나를 살리는 배우자 오행 결',
    ch3Code: '제 3 장',
    ch3Title: '결혼 상대의 직업 · 경제력 · 책임감',
    incomeCounterLbl: '예상 연소득 기준선',
    radarTitle: '배우자 5축 자산 포트폴리오',
    radarUnlockBtn: '자산 포트폴리오 수치 열기',
    respTitle: '결혼 후 5대 가정 책임감 지수',
    ch4Code: '제 4 장',
    ch4Title: (p) => `${p} 결혼 시기`,
    peakKicker: '네 결혼 적기는...',
    peakSubUnlocked: (meet, trig) => `진지한 만남 유입: ${meet} 전후 · 핵심 작용: ${trig}`,
    peakSubLocked: '세운·월운의 육합과 천간합이 맞물리는 정확한 연·월이 공개됩니다',
    curveTitle: '향후 5년 결혼운 흐름 곡선 (2026~2030)',
    ch5Code: '제 5 장',
    ch5Title: '결혼 전 스쳐가는 인연들',
    ch5Sub: '카드를 회전시켜 내 배우자궁을 흔들고 지나갈 6가지 인연 유형을 미리 걸러내세요',
    passAgeLbl: '나이 차이',
    passJobLbl: '직업 · 경제 패턴 · 손절 신호',
    ch6Code: '제 6 장',
    ch6Title: '마지막 당부 · 주의 시기와 맞춤 처방',
    cautionPeakKicker: '가장 조심해야 할 갈등·변동 주의 시기',
    cautionWaveTitle: '향후 3년 관계 주의 파동 (2026~2028)',
    customRxTitle: '고민 맞춤 명리 처방',
    uspKicker: 'AUTHENTIC GUARANTEE',
    uspTitle: '운명의 결혼사주 3가지 원칙',
    usps: [
      { title: '100% 실제 천문 만세력 연산', desc: '동일한 템플릿 복붙이 아닌 태양 황경 24절기, 음력 윤달, 배우자궁 십성과 지장간 뿌리까지 실시간 계산합니다.' },
      { title: '모르는 출생시간 정직한 3주 해독', desc: '태어난 시간을 모를 때 임의로 자시(00시)를 꾸며내지 않고 정밀 삼주(년·월·일) 기준으로 왜곡 없이 풀이합니다.' },
      { title: '결제 즉시 0.5초 화면 해금 & 영구 보관', desc: '복잡한 코드 복사나 대기 시간 없이 결제 즉시 모든 블러와 전 6장 24개 본문이 화면에서 바로 열립니다.' },
    ],
    tocKicker: 'FULL REPORT CURRICULUM',
    tocTitle: '전 6장 · 24개 상세 목차 안내',
    tocChapters: [
      { head: '01장 · 사주가 점지한 운명의 배우자', items: ['점지된 나이대와 첫인상', '단둘이 있을 때의 성향', '성씨 초성과 만남 장소', '3번째 만남의 확신 신호'] },
      { head: '02장 · 사주 명식 속 나의 결혼운', items: ['일간·배우자궁 결혼 그릇', '오행 분포와 원국 균형', '반복되는 연애 함정 교정', '수호 용신·희신 배우자 결'] },
      { head: '03장 · 배우자 직업 · 경제력 · 책임감', items: ['궁합 최적화 전문 직업군', '연소득 구간과 재물 복리', '5축 자산 포트폴리오', '5대 가정 책임감 정밀 점수'] },
      { head: '04장 · 혼인 적기와 5년 결혼운 곡선', items: ['2026-2030 연도별 혼인운', '진지한 첫 만남 유입 시기', '프러포즈·혼담 최적 연월', '적기 3개월 전 실전 개운법'] },
      { head: '05장 · 결혼 전 스쳐가는 6인의 인연', items: ['배우자궁 정면충·원진 유형', '기신 과부하·도화 과열 유형', '집안 환경충·시기 어긋남', '배우자궁 비워두기 손절법'] },
      { head: '06장 · 마지막 당부와 고민 맞춤 처방', items: ['향후 3년 주의 파동 분석', '피해야 할 갈등·대화 금기', '삼가야 할 성급한 선택', '1:1 고민 맞춤 명리 해답'] },
    ],
    faqTitle: '자주 묻는 질문',
    faqs: [
      { q: '태어난 시간을 몰라도 결혼사주가 정확한가요?', a: '네. 결혼운과 배우자 인연의 핵심 자리인 일간(나)과 일지(배우자궁), 그리고 계절 사령탑인 월령은 생년월일만으로도 100% 정확히 산출됩니다.' },
      { q: '현재 만나는 사람이 있는데 봐도 도움이 될까요?', a: '물론입니다. 지금 만나는 상대가 내 배우자궁 용신 결과 일치하는지, 아니면 스쳐가는 인연 패턴에 해당하는지 명확히 대조해 볼 수 있습니다.' },
      { q: '결제 후 리포트는 어디서 다시 볼 수 있나요?', a: '결제 완료와 동시에 현재 화면의 모든 잠금이 즉시 해제되며, 상단 내 보관함(Vault)에 자동 저장되어 언제든 다시 열람하실 수 있습니다.' },
      { q: '환불 규정은 어떻게 되나요?', a: '디지털 리포트 특성상 본문 미열람 상태에서는 결제 후 7일 이내 100% 환불이 보장되며, 일체의 자동 정기결제가 발생하지 않습니다.' },
    ],
    dockKicker: '전 6장 · 24개 정밀 풀이 완본',
    dockPrice: '33,900원',
    ctaUnlock: '점지된 배우자 · 결혼 적기 전체 열기',
    ctaReadDossier: '해금된 전 6장 완본 바로 읽기',
    unlockedBanner: '모든 잠금이 해제되었습니다 · 전 6장 완본이 내 보관함에 저장되었습니다',
    pwBadge: '즉시 블러 해제 · 보관함 영구 저장',
    pwTitle: '운명의 결혼사주 전 6장 완본 열기',
    pwDesc: '점지된 배우자의 외모·직업·연소득·성씨 초성부터 정확한 결혼 적기 연월과 6장 전체 정밀 본문이 0.5초 만에 열립니다.',
    pwSingleName: '운명의 결혼사주 단품 (전 6장)',
    pwSingleSub: '배우자 상세 + 결혼 적기 + 자산 레이더 + 스쳐가는 인연 6인',
    pwSingleOrig: '58,000원',
    pwSingleNow: '33,900원',
    pwBundleName: '결혼사주 + 평생 총운 · 애정운 올인원 패키지',
    pwBundleSub: '결혼사주 완본 + 연애·총운 프리미엄 리포트 통합 해금',
    pwBundleOrig: '96,000원',
    pwBundleNow: '52,900원',
    pwConfirm: '결제하고 0.5초 만에 전체 리포트 열기',
    pwFootnote: '미열람 시 7일 이내 환불 보장 · 추가 정기결제 없음',
  },

  en: {
    brandTitle: 'Fated Marriage Saju',
    editBtn: 'Edit Info',
    introBadge: 'Authentic Four-Pillars Spouse Palace Reading',
    introTitle: 'Fated Marriage Saju',
    introWhisper: '"Curious who you are truly meant to marry?"',
    introCarouselKicker: '6 CHAPTER PREVIEW',
    introCarouselTitle: 'Everything Written in Your Marriage Chart',
    introCarouselSub: 'Touch or swipe the 3D ring to preview all 6 core chapters',
    features: [
      { title: 'Marriage Luck', sub: 'Natal Spouse Palace flow' },
      { title: 'Fated Spouse', sub: 'Face · Aura · Temperament' },
      { title: 'Marriage Timing', sub: 'Optimal year & month peak' },
      { title: 'Career & Wealth', sub: 'Income · Assets · Duty' },
      { title: 'Passing Lovers', sub: '6 pre-marriage mismatches' },
      { title: 'Final Counsel', sub: 'Caution windows & Rx' },
    ],
    reviewsTitle: 'Reader Reviews',
    reviewsVerified: 'Verified Natal Chart Readings',
    reviews: [
      { name: 'E*ma', ilju: 'Gui-Si Day Pillar', zodiac: 5, date: '2026.12.14', text: 'My chart showed a Jeonggwan Spouse Palace pointing to law or CPA finance with calm eyes. My current fiance is literally a CPA matching every detail.' },
      { name: 'C*aire', ilju: 'Jia-Zi Day Pillar', zodiac: 0, date: '2026.12.14', text: 'Seeing the exact year and month when annual transits lock in Six-Harmony with my Day Branch completely erased my timeline anxiety.' },
      { name: 'M*ya', ilju: 'Ding-Mao Day Pillar', zodiac: 3, date: '2026.12.14', text: 'Card 01 in the Passing Lovers carousel described my last draining ex down to his stonewalling habit after arguments. Unreal accuracy.' },
      { name: 'R*chel', ilju: 'Xin-You Day Pillar', zodiac: 9, date: '2026.12.13', text: 'Connecting my Yongsin guardian element to my future partner’s USD income band and 5-axis asset style felt super grounded and practical.' },
      { name: 'D*niel', ilju: 'Wu-Chen Day Pillar', zodiac: 4, date: '2026.12.13', text: 'Ran my chart as a male reader. The 2-years-younger age band, facial aura, and first-initial meeting clue were remarkably specific.' },
      { name: 'S*phia', ilju: 'Yi-Hai Day Pillar', zodiac: 11, date: '2026.12.13', text: 'I did not know my birth hour and loved that the engine calculated pure 3-pillar astronomy instead of inventing a fake midnight pillar.' },
      { name: 'E*ena', ilju: 'Bing-Wu Day Pillar', zodiac: 6, date: '2026.12.12', text: 'Typed a question about my current boyfriend in Step 5 and Chapter 6 answered with exact conflict-recovery benchmarks tailored to my Day Branch.' },
      { name: 'M*rcus', ilju: 'Geng-Shen Day Pillar', zodiac: 8, date: '2026.12.12', text: 'Marriage comes down to follow-through, not just spark. The 5 responsibility gauges and caution month prescription are pure gold.' },
      { name: 'O*ivia', ilju: 'Ji-Wei Day Pillar', zodiac: 7, date: '2026.12.11', text: 'The five-element initial hint and sunlit workshop meeting signal gave me concrete places to actually show up this fall.' },
      { name: 'L*cas', ilju: 'Ren-Yin Day Pillar', zodiac: 2, date: '2026.12.11', text: 'Tested my Korean lunar birthday and every single Hanja character matched professional astronomical Manse-ryeok calendars 100%.' },
      { name: 'C*loe', ilju: 'Xin-Chou Day Pillar', zodiac: 1, date: '2026.12.10', text: 'Called out my exact habit of staying silent until I abruptly shut the door. Keeping the guardian element advice close.' },
      { name: 'G*ace', ilju: 'Jia-Xu Day Pillar', zodiac: 10, date: '2026.12.09', text: 'Zero fear-mongering, zero fluff. Reads like an executive blueprint for choosing the right life partner.' },
    ],
    introCta: 'Check My Marriage Saju',
    formBubble: 'Share your birth details step by step. I will decode your Spouse Palace.',
    prevBtn: 'Back',
    nextBtn: 'Next',
    startAnalysisBtn: 'Start Marriage Analysis',
    step1Title: 'Select Your Gender',
    step1Hint: 'Spouse Star polarity (Officer vs Wealth Star) calibrates differently by gender.',
    female: 'Female',
    male: 'Male',
    step2Title: 'What Is Your Name?',
    step2Hint: 'Enter your first name or nickname for your personalized reading.',
    step2Ph: 'Your Name (e.g. Emma)',
    step3Title: 'Enter Your Date of Birth',
    step3Hint: 'Type 8 digits (YYYY.MM.DD) and choose Solar or Lunar calendar.',
    step3Ph: '1996.05.15',
    solar: 'Solar',
    lunar: 'Lunar',
    step4Title: 'Do You Know Your Birth Time?',
    step4Hint: '24-hour format (e.g. 14:30), or select Unknown for honest 3-pillar calibration.',
    step4Ph: '14:30',
    timeUnknownBtn: 'Unknown (Precision 3-Pillar Mode)',
    step5Title: 'Any Personal Question on Your Mind?',
    step5Hint: 'Optional. Type freely or tap a quick chip for a bespoke Chapter 6 answer.',
    step5Ph: 'Ask anything about your marriage timing or current partner (optional)',
    chips: [
      'When is my optimal marriage window?',
      'What kind of spouse am I meant to marry?',
      'Should I marry the person I am dating now?',
      'Could a past or unexpected bond return?',
      'How does my post-marriage family luck look?',
    ],
    step6Title: 'Email Address (Vault & Receipt)',
    step6Hint: 'Enter your email address to link your permanent reading Vault and receipt.',
    step6Ph: 'you@example.com',
    errName: 'Please enter your name.',
    errDate: 'Please enter a valid birth date (YYYY.MM.DD).',
    errTime: 'Enter a valid 24h time (00:00 to 23:59) or tap Unknown.',
    errContact: 'Please enter a valid email address for your Vault.',
    loadingTitle: 'Cross-matching your Spouse Palace & Marriage Luck...',
    loadingSub: 'Calculating Day Master · Ten-Gods · Yongsin · 2026-2030 Transits',
    lockPortraitBtn: 'Reveal Spouse Face & Aura',
    lockedBadge: 'Locked',
    ch1Code: 'CHAPTER 01',
    ch1Title: (p) => `The Spouse Destined in ${p} Chart`,
    attrAge: 'Age Difference',
    attrFace: 'Facial Vibe & Aura',
    attrPersonality: 'Innate Temperament',
    attrJob: 'Career & Industry',
    attrIncome: 'Annual Income Band',
    attrSignal: 'First Initial & Meeting Spot',
    ch2Code: 'CHAPTER 02',
    ch2Title: (p) => `${p} Four-Pillar Marriage Blueprint`,
    iljuBannerKicker: 'Day Pillar & Spouse Palace Ten-God',
    natalCardTitle: 'Natal Marriage Reading',
    natalGrainLbl: 'Innate Marriage Grain',
    natalTrapLbl: 'Recurring Dating Trap',
    natalYongLbl: 'Guardian Spouse Element (Yongsin)',
    ch3Code: 'CHAPTER 03',
    ch3Title: 'Spouse Career, Wealth & Responsibility',
    incomeCounterLbl: 'Projected Annual Earning Baseline',
    radarTitle: '5-Axis Spouse Wealth Portfolio',
    radarUnlockBtn: 'Unlock Wealth Radar Scores',
    respTitle: '5-Pillar Household Responsibility Index',
    ch4Code: 'CHAPTER 04',
    ch4Title: (p) => `${p} Optimal Marriage Timing`,
    peakKicker: 'Your Peak Marriage Window Is...',
    peakSubUnlocked: (meet, trig) => `Serious Encounter Window: ${meet} · Transit Lock: ${trig}`,
    peakSubLocked: 'Unlocks the exact year & month when Six-Harmony locks your Spouse Palace',
    curveTitle: '5-Year Marriage Flow Curve (2026-2030)',
    ch5Code: 'CHAPTER 05',
    ch5Title: 'Six Passing Lovers Before Marriage',
    ch5Sub: 'Rotate the 3D carousel to inspect the 6 clash/drain archetypes to filter out early',
    passAgeLbl: 'Age Gap',
    passJobLbl: 'Career · Money Habit · Red Flag',
    ch6Code: 'CHAPTER 06',
    ch6Title: 'Final Counsel & Caution Matrix',
    cautionPeakKicker: 'Peak Relationship Friction Month to Watch',
    cautionWaveTitle: '3-Year Caution Wave (2026-2028)',
    customRxTitle: 'Personalized Answer to Your Question',
    uspKicker: 'AUTHENTIC GUARANTEE',
    uspTitle: 'Three Pillars of Precision',
    usps: [
      { title: '100% Astronomical Four-Pillars Engine', desc: 'Computes apparent solar longitude, Korean lunar leap months, hidden stems, and Spouse Palace Ten-Gods dynamically.' },
      { title: 'Honest 3-Pillar Unknown-Hour Handling', desc: 'Never fabricates a fake midnight Hour Pillar when birth time is unknown; calibrates cleanly on Year, Month, and Day.' },
      { title: '0.5s Instant On-Screen Unlock & Vault', desc: 'Zero copy-paste unlock codes. Every blurred insight and all 6 long-form chapters open immediately on screen.' },
    ],
    tocKicker: 'FULL REPORT CURRICULUM',
    tocTitle: 'Complete 6-Chapter · 24-Section Dossier',
    tocChapters: [
      { head: 'Ch 01 · Your Destined Spouse Profile', items: ['Age Gap & First Aura', 'Private Temperament', 'First Initial & Spot', '3rd-Date Certainty Sign'] },
      { head: 'Ch 02 · Natal Marriage Blueprint', items: ['Day Master & Palace', '5-Element Distribution', 'Breaking Dating Traps', 'Guardian Yongsin Match'] },
      { head: 'Ch 03 · Career, Income & Responsibility', items: ['High-Fit Industries', 'USD Annual Income Band', '5-Axis Wealth Radar', '5 Responsibility Scores'] },
      { head: 'Ch 04 · Marriage Peak & 5-Year Curve', items: ['2026-2030 Yearly Scores', 'First Encounter Window', 'Proposal Peak Month', 'Pre-Window Action Plan'] },
      { head: 'Ch 05 · Six Passing Lovers to Filter', items: ['Direct Clash & Wonjin', 'Element Drain & Flash', 'Family & Timing Mismatch', 'Clean Boundary Rules'] },
      { head: 'Ch 06 · Caution Matrix & Custom Rx', items: ['3-Year Caution Wave', 'Conflict Habits to Avoid', 'Rushed Choices to Skip', '1-on-1 Question Answer'] },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Is the reading still accurate if I do not know my birth time?', a: 'Yes. Your Day Master (self), Day Branch (Spouse Palace), and seasonal Month Branch are 100% determined by your birth date alone.' },
      { q: 'I am currently dating someone. Will this help me decide?', a: 'Absolutely. You can directly compare your current partner against both your Yongsin spouse profile and the 6 passing-lover red flags.' },
      { q: 'How fast do I receive the full report after checkout?', a: 'Immediately within 0.5 seconds right on this screen, and it stays permanently saved in your top-bar Member Vault.' },
      { q: 'Is this a one-time payment with refund protection?', a: 'Yes. One-time checkout only with zero recurring charges, backed by our 7-day unread refund policy.' },
    ],
    dockKicker: 'Complete 6-Chapter · 24-Section Dossier',
    dockPrice: '$17.90',
    ctaUnlock: 'Unlock Full Marriage Dossier · $17.90',
    ctaReadDossier: 'Read Unlocked 6-Chapter Dossier',
    unlockedBanner: 'All Sections Unlocked · Permanently Saved to Your Reading Vault',
    pwBadge: '0.5s Instant Screen Unlock · Permanent Vault',
    pwTitle: 'Unlock Your Complete Marriage Saju Dossier',
    pwDesc: 'Instantly unblur your spouse’s appearance, career, USD income band, first initial, exact marriage month, and all 6 chapters.',
    pwSingleName: 'Fated Marriage Saju (Complete 6 Chapters)',
    pwSingleSub: 'Spouse Profile + Exact Peak Month + Wealth Radar + 6 Passing Lovers',
    pwSingleOrig: '$29.00',
    pwSingleNow: '$17.90',
    pwBundleName: 'Marriage Saju + Complete Life & Love Bundle',
    pwBundleSub: 'Unlocks Marriage Dossier + All Flagship Love & Master Readings',
    pwBundleOrig: '$48.00',
    pwBundleNow: '$26.90',
    pwConfirm: 'Complete Instant Unlock · $17.90',
    pwFootnote: '7-day unread refund policy · One-time payment, no subscription',
  },

  id: {
    brandTitle: 'Saju Pernikahan & Jodoh Sejati',
    editBtn: 'Ubah Data',
    introBadge: 'Analisis Istana Pasangan Empat Pilar Saju Korea',
    introTitle: 'Saju Pernikahan & Jodoh Sejati',
    introWhisper: '"Penasaran dengan siapa dan kapan kamu bakal menikah?"',
    introCarouselKicker: 'PRATINJAU 6 BAB',
    introCarouselTitle: 'Semua Rahasia Jodoh & Pernikahan di Saju Kamu',
    introCarouselSub: 'Sentuh atau geser cincin 3D untuk melihat 6 analisis utama',
    features: [
      { title: 'Takdir Nikah', sub: 'Alur jodoh di Saju kamu' },
      { title: 'Calon Pasangan', sub: 'Wajah · Aura · Karakter' },
      { title: 'Kapan Nikah', sub: 'Tahun & bulan puncak' },
      { title: 'Karier & Finansial', sub: 'Penghasilan · Aset · Komitmen' },
      { title: 'Cinta Singgah', sub: '6 tipe sebelum jodoh sejati' },
      { title: 'Pesan Penting', sub: 'Bulan rawan & saran khusus' },
    ],
    reviewsTitle: 'Ulasan Pembaca Indonesia',
    reviewsVerified: 'Analisis Saju Terverifikasi',
    reviews: [
      { name: 'N*dia', ilju: 'Pilar Hari Gui-Si', zodiac: 5, date: '2026.12.14', text: 'Saju aku nunjukin Istana Pasangan Jeonggwan di bidang finansial/audit dengan tatapan tenang. Tunanganku sekarang beneran auditor di SCBD!' },
      { name: 'R*nia', ilju: 'Pilar Hari Jia-Zi', zodiac: 0, date: '2026.12.14', text: 'Tadinya sempat cemas soal umur, tapi begitu tahu tahun dan bulan spesifik saat Harmoni Enam menyentuh Istana Pasanganku, hati langsung lega banget.' },
      { name: 'T*sya', ilju: 'Pilar Hari Ding-Mao', zodiac: 3, date: '2026.12.14', text: 'Kartu pertama di bagian Cinta Singgah mendeskripsikan sifat mantan toxic aku tahun lalu sampai kebiasaan ngilangnya persis banget, merinding!' },
      { name: 'D*nda', ilju: 'Pilar Hari Xin-You', zodiac: 9, date: '2026.12.13', text: 'Estimasi penghasilan tahunan dalam Rupiah dan radar 5 aset yang dikaitkan dengan elemen pelindung Yongsin realistis dan detail banget.' },
      { name: 'R*za', ilju: 'Pilar Hari Wu-Chen', zodiac: 4, date: '2026.12.13', text: 'Nyobain buat Saju cowok, selisih usia 2 tahun lebih muda plus petunjuk inisial nama dan ketemu di kafe daerah Senopati beneran spesifik.' },
      { name: 'A*ya', ilju: 'Pilar Hari Yi-Hai', zodiac: 11, date: '2026.12.13', text: 'Aku nggak tahu jam lahir dan suka banget sistem ini ngitung jujur 3 pilar tanpa ngarang jam tengah malam palsu.' },
      { name: 'C*tra', ilju: 'Pilar Hari Bing-Wu', zodiac: 6, date: '2026.12.12', text: 'Nulis pertanyaan soal pacar sekarang di Langkah 5, dan Bab 6 ngasih tolok ukur super jelas buat ngecek kesiapan nikahnya.' },
      { name: 'D*mas', ilju: 'Pilar Hari Geng-Shen', zodiac: 8, date: '2026.12.12', text: 'Pernikahan bukan cuma soal baper tapi komitmen. Skor 5 pilar tanggung jawab keluarga dan bulan rawan konflik ngebantu banget.' },
      { name: 'V*na', ilju: 'Pilar Hari Ji-Wei', zodiac: 7, date: '2026.12.11', text: 'Petunjuk inisial nama dan suasana pertemuan lewat proyek kerja kreatif bikin aku semangat buka hati tahun ini.' },
      { name: 'K*vin', ilju: 'Pilar Hari Ren-Yin', zodiac: 2, date: '2026.12.11', text: 'Tanggal lahir kalender Imlek aku dikonversi akurat dan ke-8 karakter Hanjanya cocok 100% sama kalender BaZi profesional.' },
      { name: 'S*lsa', ilju: 'Pilar Hari Xin-Chou', zodiac: 1, date: '2026.12.10', text: 'Tepat banget negur kebiasaanku yang suka mendam perasaan sendiri lalu tiba-tiba menjauh kalau capek.' },
      { name: 'M*chelle', ilju: 'Pilar Hari Jia-Xu', zodiac: 10, date: '2026.12.09', text: 'Nggak ada kalimat nakut-nakutin, semuanya panduan praktis dan dewasa buat milih pasangan seumur hidup.' },
    ],
    introCta: 'Cek Saju Pernikahan & Jodohku',
    formBubble: 'Ceritakan data lahirmu satu per satu supaya kubacakan Istana Pasanganmu.',
    prevBtn: 'Kembali',
    nextBtn: 'Lanjut',
    startAnalysisBtn: 'Mulai Analisis Jodoh',
    step1Title: 'Pilih Jenis Kelamin Kamu',
    step1Hint: 'Bintang jodoh di dalam Saju dihitung berbeda untuk perempuan dan laki-laki.',
    female: 'Perempuan',
    male: 'Laki-laki',
    step2Title: 'Siapa Nama Panggilanmu?',
    step2Hint: 'Masukkan nama panggilan yang ingin ditampilkan di laporan pribadimu.',
    step2Ph: 'Nama Kamu (mis. Nadia)',
    step3Title: 'Masukkan Tanggal Lahir Kamu',
    step3Hint: 'Ketik 8 angka (YYYY.MM.DD) dan pilih kalender Masehi atau Imlek.',
    step3Ph: '1996.05.15',
    solar: 'Masehi',
    lunar: 'Imlek',
    step4Title: 'Apakah Kamu Tahu Jam Lahir?',
    step4Hint: 'Format 24 jam (mis. 14:30), atau pilih Tidak Tahu untuk mode presisi 3 pilar.',
    step4Ph: '14:30',
    timeUnknownBtn: 'Tidak Tahu (Analisis Presisi 3 Pilar)',
    step5Title: 'Ada Pertanyaan Khusus Soal Jodoh?',
    step5Hint: 'Opsional. Tulis pertanyaan atau pilih topik di bawah untuk dijawab di Bab 6.',
    step5Ph: 'Tulis pertanyaan tentang kapan nikah atau pasangan saat ini (opsional)',
    chips: [
      'Kapan tahun & bulan terbaik aku menikah?',
      'Seperti apa wajah, sifat & karier jodohku?',
      'Apakah pacarku sekarang jodoh pernikahan yang tepat?',
      'Apakah jodohku orang baru atau seseorang dari masa lalu?',
      'Bagaimana kondisi finansial & rumah tanggaku setelah menikah?',
    ],
    step6Title: 'Alamat Email (Brankas & Bukti Bayar)',
    step6Hint: 'Masukkan email aktif untuk menyimpan laporan lengkapmu secara permanen di Brankas.',
    step6Ph: 'email@kamu.com',
    errName: 'Mohon masukkan nama panggilanmu.',
    errDate: 'Mohon masukkan tanggal lahir yang valid (YYYY.MM.DD).',
    errTime: 'Masukkan jam yang valid (00:00 sampai 23:59) atau pilih Tidak Tahu.',
    errContact: 'Mohon masukkan alamat email yang valid.',
    loadingTitle: 'Membaca Istana Pasangan & Siklus Pernikahanmu...',
    loadingSub: 'Menghitung Pilar Hari · Sepuluh Bintang · Yongsin · Transit 2026-2030',
    lockPortraitBtn: 'Buka Wajah & Aura Jodoh',
    lockedBadge: 'Terkunci',
    ch1Code: 'BAB 01',
    ch1Title: (p) => `Sosok Jodoh Sejati dalam Saju ${p}`,
    attrAge: 'Selisih Usia',
    attrFace: 'Wajah & Aura',
    attrPersonality: 'Karakter Asli',
    attrJob: 'Bidang Karier',
    attrIncome: 'Level Finansial & Penghasilan',
    attrSignal: 'Inisial Nama & Lokasi Ketemu',
    ch2Code: 'BAB 02',
    ch2Title: (p) => `Takdir Pernikahan Saju ${p}`,
    iljuBannerKicker: 'Pilar Hari & Bintang Istana Pasangan',
    natalCardTitle: 'Analisis Bagan Saju Asli Saya',
    natalGrainLbl: 'Fondasi Takdir Pernikahan',
    natalTrapLbl: 'Pola Cinta yang Perlu Dihindari',
    natalYongLbl: 'Elemen Pasangan Pelindung (Yongsin)',
    ch3Code: 'BAB 03',
    ch3Title: 'Karier, Finansial & Komitmen Pasangan',
    incomeCounterLbl: 'Estimasi Penghasilan Tahunan',
    radarTitle: 'Portofolio Aset 5 Sumbu Pasangan',
    radarUnlockBtn: 'Buka Skor Radar Finansial',
    respTitle: 'Indeks 5 Komitmen Rumah Tangga',
    ch4Code: 'BAB 04',
    ch4Title: (p) => `Waktu Terbaik Pernikahan ${p}`,
    peakKicker: 'Puncak Waktu Pernikahan Terbaikmu...',
    peakSubUnlocked: (meet, trig) => `Awal Pertemuan Serius: ${meet} · Kunci Transit: ${trig}`,
    peakSubLocked: 'Membuka tahun & bulan spesifik saat Harmoni Enam mengunci Istana Pasanganmu',
    curveTitle: 'Kurva Alur Pernikahan 5 Tahun (2026-2030)',
    ch5Code: 'BAB 05',
    ch5Title: 'Enam Cinta Singgah Sebelum Menikah',
    ch5Sub: 'Putar karusel 3D untuk mengenali 6 tipe hubungan sementara yang wajib difilter sejak awal',
    passAgeLbl: 'Selisih Usia',
    passJobLbl: 'Karier · Pola Uang · Red Flag',
    ch6Code: 'BAB 06',
    ch6Title: 'Pesan Terakhir & Kalender Rawan Konflik',
    cautionPeakKicker: 'Bulan Gesekan Hubungan yang Paling Perlu Diwaspadai',
    cautionWaveTitle: 'Gelombang Waspada 3 Tahun (2026-2028)',
    customRxTitle: 'Jawaban Khusus untuk Pertanyaanmu',
    uspKicker: 'JAMINAN KEAKURATAN',
    uspTitle: 'Tiga Prinsip Keaslian Saju Korea',
    usps: [
      { title: '100% Mesin Astronomi Empat Pilar', desc: 'Menghitung bujur matahari sejati, konversi Imlek, batang tersembunyi, dan Istana Pasangan secara presisi.' },
      { title: 'Perhitungan Jujur 3 Pilar Tanpa Jam Palsu', desc: 'Tidak pernah mengarang Pilar Jam palsu apabila jam lahir tidak diketahui.' },
      { title: 'Terbuka Instan 0,5 Detik & Tersimpan Permanen', desc: 'Seluruh bagian blur dan 6 bab lengkap langsung terbuka di layar begitu pembayaran terkonfirmasi.' },
    ],
    tocKicker: 'ISI LAPORAN LENGKAP',
    tocTitle: 'Daftar Lengkap 6 Bab · 24 Topik',
    tocChapters: [
      { head: 'Bab 01 · Profil Jodoh Sejati Kamu', items: ['Selisih Usia & Aura Wajah', 'Sifat Saat Berdua', 'Inisial Nama & Lokasi', 'Tanda Pasti di Pertemuan Ke-3'] },
      { head: 'Bab 02 · Struktur Saju Pernikahan', items: ['Pilar Hari & Istana Jodoh', 'Keseimbangan Lima Elemen', 'Memutus Pola Hubungan Lama', 'Kecocokan Elemen Yongsin'] },
      { head: 'Bab 03 · Karier, Penghasilan & Komitmen', items: ['Bidang Karier Pasangan', 'Estimasi Penghasilan Rupiah', 'Radar Finansial 5 Sumbu', '5 Skor Tanggung Jawab'] },
      { head: 'Bab 04 · Kapan Nikah & Kurva 5 Tahun', items: ['Skor Tahunan 2026-2030', 'Waktu Pertemuan Serius', 'Bulan Puncak Lamaran & Nikah', 'Persiapan 3 Bulan Sebelum'] },
      { head: 'Bab 05 · Enam Cinta Singgah Wajib Filter', items: ['Benturan & Wonjin', 'Penguras Energi & Dohwa', 'Hambatan Jarak & Waktu', 'Cara Menjaga Batasan Diri'] },
      { head: 'Bab 06 · Kalender Waspada & Resep Khusus', items: ['Gelombang Waspada 3 Tahun', 'Kebiasaan Konflik Dihindari', 'Keputusan Terburu Dijauhi', 'Jawaban Khusus Pertanyaanmu'] },
    ],
    faqTitle: 'Pertanyaan Umum (FAQ)',
    faqs: [
      { q: 'Apakah hasil tetap akurat kalau aku tidak tahu jam lahir?', a: 'Ya, sangat akurat. Pilar Hari (inti dirimu), Istana Pasangan, dan Pilar Bulan ditentukan 100% akurat hanya dari tanggal lahir.' },
      { q: 'Aku sedang punya pacar sekarang. Apakah cocok baca ini?', a: 'Cocok banget untuk mengecek apakah pasanganmu sekarang selaras dengan profil Yongsin Istana Pasanganmu atau justru termasuk tipe cinta singgah.' },
      { q: 'Seberapa cepat laporan lengkap terbuka setelah bayar?', a: 'Langsung terbuka otomatis dalam 0,5 detik di layar ini dan tersimpan permanen di Brankas Akun kamu.' },
      { q: 'Apakah ini sekali bayar tanpa langganan?', a: 'Benar, 100% sekali bayar via QRIS, GoPay, OVO, DANA, ShopeePay, Kartu, atau PayPal tanpa tagihan bulanan, plus jaminan refund 7 hari.' },
    ],
    dockKicker: 'Laporan Lengkap 6 Bab · 24 Topik',
    dockPrice: 'Rp 149.000',
    ctaUnlock: 'Buka Laporan Lengkap Jodoh · Rp 149.000',
    ctaReadDossier: 'Baca Laporan Lengkap 6 Bab',
    unlockedBanner: 'Semua Kunci Terbuka · Tersimpan Permanen di Brankas Bacaanmu',
    pwBadge: 'Buka Instan 0,5 Detik · Arsip Permanen',
    pwTitle: 'Buka Laporan Lengkap Saju Pernikahan & Jodoh',
    pwDesc: 'Lihat aura wajah jodoh, karier, kisaran penghasilan Rupiah, inisial nama, bulan pernikahan terbaik, dan seluruh 6 bab sekarang juga.',
    pwSingleName: 'Saju Pernikahan & Jodoh Sejati (Lengkap 6 Bab)',
    pwSingleSub: 'Profil Jodoh + Bulan Puncak Nikah + Radar Finansial + 6 Cinta Singgah',
    pwSingleOrig: 'Rp 249.000',
    pwSingleNow: 'Rp 149.000',
    pwBundleName: 'Paket Lengkap Pernikahan + Takdir Cinta & Saju 10 Bab',
    pwBundleSub: 'Membuka Laporan Pernikahan + Seluruh Laporan Utama Platform',
    pwBundleOrig: 'Rp 449.000',
    pwBundleNow: 'Rp 219.000',
    pwConfirm: 'Konfirmasi & Buka Laporan Sekarang · Rp 149.000',
    pwFootnote: 'Jaminan pengembalian dana 7 hari · Sekali bayar tanpa biaya langganan',
  },

  ja: {
    brandTitle: '運命の結婚四柱推命',
    editBtn: '再入力',
    introBadge: '正統命理・配偶者宮精密鑑定',
    introTitle: '運命の結婚四柱推命',
    introWhisper: '「どんな人と結婚するか気になる？」',
    introCarouselKicker: '6 CHAPTER PREVIEW',
    introCarouselTitle: '命式に刻まれたあなたの結婚のすべて',
    introCarouselSub: 'カードをタッチまたは左右に回して6つの核心鑑定をチェック',
    features: [
      { title: '私の結婚運', sub: '命式の中の婚姻の流れ' },
      { title: '運命の配偶者', sub: '顔立ち・雰囲気・性格' },
      { title: '結婚の時期', sub: '最適婚期とタイミング' },
      { title: '職業・経済力', sub: '年収・資産・責任感' },
      { title: '通り過ぎる縁', sub: '結婚前に出会う6タイプ' },
      { title: '最後の助言', sub: '注意時期と開運環境' },
    ],
    reviewsTitle: 'レビュー',
    reviewsVerified: '実際の四柱命式・鑑定レビュー',
    reviews: [
      { name: '佐*美咲', ilju: '癸巳日柱', zodiac: 5, date: '2026.12.14', text: '配偶者宮が正官で法曹や会計系、穏やかな目元の人と出ましたが、今結婚前提でお付き合いしている彼がまさに税理士で驚きました。' },
      { name: '高*結衣', ilju: '甲子日柱', zodiac: 0, date: '2026.12.14', text: '漠然と焦りがありましたが、私の日支と歳運が支合で結ばれる年と月をピンポイントで示してくれて心がすっと軽くなりました。' },
      { name: '田*葵', ilju: '丁卯日柱', zodiac: 3, date: '2026.12.14', text: '第5章の通り過ぎるご縁1枚目に、去年散々振り回された元彼の特徴と音信不通の癖がそのまま書かれていて鳥肌が立ちました。' },
      { name: '鈴*陽菜', ilju: '辛酉日柱', zodiac: 9, date: '2026.12.13', text: 'お相手の年収レンジや不動産・預貯金の資産バランスまで私の守護用神と結びつけて解説してくれるのでとても現実的です。' },
      { name: '中*蓮', ilju: '戊辰日柱', zodiac: 4, date: '2026.12.13', text: '男性として鑑定しましたが、2歳年下の年齢層や顔立ちの雰囲気、イニシャルと出会いの場所まで具体的で納得感がありました。' },
      { name: '伊*凛', ilju: '乙亥日柱', zodiac: 11, date: '2026.12.13', text: '出生時間がわからず不明を選びましたが、適当な時柱を作らず三柱と月令で誠実に計算してくれる点が信頼できます。' },
      { name: '渡*さくら', ilju: '丙午日柱', zodiac: 6, date: '2026.12.12', text: 'ステップ5で今の彼と結婚していいか入力したら、第6章で具体的な見極め基準と注意月を教えてくれて本当に助かりました。' },
      { name: '山*翔', ilju: '庚申日柱', zodiac: 8, date: '2026.12.12', text: '結婚はときめき以上に責任感という言葉に共感。5項目の責任感スコアと衝突を避ける処方がとても実用的です。' },
      { name: '小*莉子', ilju: '己未日柱', zodiac: 7, date: '2026.12.11', text: '用神の五行から導かれたイニシャルと学びの場での出会いシグナルがはっきり分かったので、この秋行動してみます。' },
      { name: '加*大輝', ilju: '壬寅日柱', zodiac: 2, date: '2026.12.11', text: '旧暦生まれですが、プロの萬歳暦カレンダーと八字が完全に一致していて計算精度の高さに驚きました。' },
      { name: '吉*真央', ilju: '辛丑日柱', zodiac: 1, date: '2026.12.10', text: '一人で我慢して急に心を閉ざす私のパターンを図星で指摘されました。守護用神のアドバイスを大切にします。' },
      { name: '松*彩花', ilju: '甲戌日柱', zodiac: 10, date: '2026.12.09', text: '不安を煽るのではなく、いつ注意してどんな人を選ぶべきかが明確に整理された一生モノの結婚指南書です。' },
    ],
    introCta: '私の結婚四柱推命を確認する',
    formBubble: '順番に教えてね。あなたの配偶者宮を正確に読み解くわ。',
    prevBtn: '戻る',
    nextBtn: '次へ',
    startAnalysisBtn: '鑑定を開始する',
    step1Title: '性別を選択してください',
    step1Hint: '性別によって命式内の配偶者星（官星・財星）の解読基準が変わります。',
    female: '女性',
    male: '男性',
    step2Title: 'お名前を教えてください',
    step2Hint: '鑑定書と対話画面に表示するお名前（ニックネーム可）を入力してください。',
    step2Ph: 'お名前（例：美咲）',
    step3Title: '生年月日を教えてください',
    step3Hint: '数字8桁を入力すると自動でドットが入り、陽暦・旧暦を選択できます。',
    step3Ph: '1996.05.15',
    solar: '陽暦',
    lunar: '旧暦',
    step4Title: '生まれた時間を教えてください',
    step4Hint: '24時間形式（例 14:30）で入力するか、不明な場合は［不明］を選んでください。',
    step4Ph: '14:30',
    timeUnknownBtn: '不明（三柱で歪みなく精密鑑定）',
    step5Title: '気になっている悩みはありますか？',
    step5Hint: '任意です。自由に入力するか下のチップを選ぶと第6章で個別回答いたします。',
    step5Ph: '結婚に関して一番知りたいことを自由に書いてください（任意）',
    chips: [
      'いつ頃結婚できるか知りたいです',
      'どんな結婚相手と出会うか気になります',
      '今付き合っている人と結婚しても大丈夫？',
      '復縁や思わぬ逆転のご縁はありますか？',
      '結婚後の家庭運や財運が知りたいです',
    ],
    step6Title: '鑑定書保管用メールアドレス',
    step6Hint: 'メールアドレスを入力するとマイ保管庫（Vault）に永久保存されます。',
    step6Ph: 'you@example.com',
    errName: 'お名前を1文字以上入力してください。',
    errDate: '正しい生年月日（例 1996.05.15）を入力してください。',
    errTime: '正しい時刻（00:00〜23:59）を入力するか［不明］を選択してください。',
    errContact: '保管用のメールアドレスを入力してください。',
    loadingTitle: '配偶者宮と婚姻大運を照合しています...',
    loadingSub: '日干 · 日支十星 · 用神 · 2026-2030歳運の合冲を精密算出中',
    lockPortraitBtn: '顔立ち・雰囲気を確認する',
    lockedBadge: 'ロック中',
    ch1Code: '第 1 章',
    ch1Title: (p) => `四柱が定める${p}結婚相手`,
    attrAge: '年齢層・年の差',
    attrFace: '外見・第一印象',
    attrPersonality: '生まれ持った性格',
    attrJob: '職業・専門分野',
    attrIncome: '経済力・年収レンジ',
    attrSignal: 'イニシャル・出会いの場所',
    ch2Code: '第 2 章',
    ch2Title: (p) => `四柱推命で見る${p}結婚運`,
    iljuBannerKicker: 'あなたの日柱と配偶者宮の十星',
    natalCardTitle: '私の命式解説',
    natalGrainLbl: '生まれ持った結婚の器',
    natalTrapLbl: '繰り返しやすい恋愛の罠',
    natalYongLbl: 'あなたを生かす配偶者の五行',
    ch3Code: '第 3 章',
    ch3Title: '結婚相手の職業・経済力・責任感',
    incomeCounterLbl: '想定年収ベースライン',
    radarTitle: '配偶者の5軸資産ポートフォリオ',
    radarUnlockBtn: '資産ポートフォリオ数値を開く',
    respTitle: '結婚後の5大家庭責任感ゲージ',
    ch4Code: '第 4 章',
    ch4Title: (p) => `${p}結婚の時期`,
    peakKicker: 'あなたの最適婚期は...',
    peakSubUnlocked: (meet, trig) => `真剣な出会いの始動：${meet}前後 · 核心作用：${trig}`,
    peakSubLocked: '歳運と月運の合が配偶者宮と重なる正確な年月が公開されます',
    curveTitle: '今後5年間の結婚運推移グラフ（2026〜2030）',
    ch5Code: '第 5 章',
    ch5Title: '結婚前に通り過ぎるご縁たち',
    ch5Sub: '3Dカードを回して、結婚前に見極めて卒業すべき6タイプを確認しましょう',
    passAgeLbl: '年齢差',
    passJobLbl: '職業・金銭感覚・見極めサイン',
    ch6Code: '第 6 章',
    ch6Title: '最後の助言・注意時期と個別処方',
    cautionPeakKicker: '最も気をつけるべき摩擦・変動の注意月',
    cautionWaveTitle: '今後3年間の関係注意ウェーブ（2026〜2028）',
    customRxTitle: 'お悩みへの個別命理処方',
    uspKicker: 'AUTHENTIC GUARANTEE',
    uspTitle: '運命の結婚四柱推命・3つの約束',
    usps: [
      { title: '100%天文萬歳暦リアルタイム算出', desc: '固定テンプレではなく太陽黄経二十四節気・旧暦閏月・蔵干・配偶者宮十星を精密に計算します。' },
      { title: '出生時間不明は誠実な三柱鑑定', desc: '時間が不明な場合に架空の子時（0時）を捏造せず、年・月・日の三柱で歪みなく読み解きます。' },
      { title: '決済後0.5秒で画面解放＆永久保管', desc: 'コード入力不要。決済と同時にすべてのモザイクと全6章・24項目の本文が即座に開きます。' },
    ],
    tocKicker: 'FULL REPORT CURRICULUM',
    tocTitle: '全6章・24項目の詳細目次',
    tocChapters: [
      { head: '第01章 · 運命の結婚相手プロフィール', items: ['年齢差と第一印象オーラ', '二人きりのときの本質', 'イニシャルと出会いの場', '3回目の食事での確信サイン'] },
      { head: '第02章 · 命式に刻まれた結婚運', items: ['日干と配偶者宮の器', '五行バランスと原局構造', '繰り返す恋愛の罠を断つ', '守護用神・喜神の伴侶'] },
      { head: '第03章 · 職業・経済力・家庭への責任感', items: ['相性最良の専門職種', '年収レンジと結婚後の財運', '5軸資産ポートフォリオ', '5大責任感精密スコア'] },
      { head: '第04章 · 最適婚期と5年間の結婚運曲線', items: ['2026-2030年別の婚姻運', '真剣交際の出会い始動期', 'プロポーズ最適年月', '婚期3ヶ月前の開運準備'] },
      { head: '第05章 · 結婚前に通り過ぎる6人の縁', items: ['配偶者宮の冲・怨嗔型', '忌神過多・桃花短期型', '環境不一致・時期違い', '良縁を迎える境界線ルール'] },
      { head: '第06章 · 最後の助言とお悩み個別処方', items: ['今後3年間の注意波長', '避けるべき衝突習慣', '控えるべき焦りの選択', 'あなたへの1対1個別回答'] },
    ],
    faqTitle: 'よくあるご質問',
    faqs: [
      { q: '生まれた時間がわからなくても正確に占えますか？', a: 'はい。結婚運の核となる日干（本人）と日支（配偶者宮）、季節を司る月支は生年月日だけで100%正確に算出されます。' },
      { q: '今付き合っている相手がいる場合も参考になりますか？', a: 'もちろんです。今のお相手が守護用神の伴侶像に当てはまるか、通り過ぎる6タイプに該当するかを明確に照合できます。' },
      { q: '決済後、鑑定書はどこで読み返せますか？', a: '決済完了と同時にこの画面上で即座に全文が解放され、上部のマイ保管庫（Vault）にも自動保存されます。' },
      { q: '返金保証や定期課金の有無について教えてください', a: '買い切り決済のみで自動継続課金は一切ありません。未閲覧の場合は7日以内の返金保証が適用されます。' },
    ],
    dockKicker: '全6章・24項目 完全鑑定書',
    dockPrice: '¥2,680',
    ctaUnlock: '運命の伴侶・婚期をすべて開く · ¥2,680',
    ctaReadDossier: '解放済みの全6章本文を読む',
    unlockedBanner: 'すべてのロックが解除されました · マイ保管庫に永久保存済',
    pwBadge: '0.5秒即時アンロック · 保管庫永久保存',
    pwTitle: '運命の結婚四柱推命・全6章完全版を開く',
    pwDesc: '結婚相手の顔立ち・職業・年収・イニシャルから正確な婚期年月、全6章の精密本文まで0.5秒で即座に公開されます。',
    pwSingleName: '運命の結婚四柱推命 単体（全6章）',
    pwSingleSub: '配偶者詳細＋最適婚期＋資産レーダー＋通り過ぎる縁6人',
    pwSingleOrig: '¥4,400',
    pwSingleNow: '¥2,680',
    pwBundleName: '結婚四柱推命＋総合運・恋愛運オールインワン',
    pwBundleSub: '結婚鑑定完全版＋人気プレミアム鑑定まとめ解放',
    pwBundleOrig: '¥6,900',
    pwBundleNow: '¥3,980',
    pwConfirm: '決済して0.5秒で全文を今すぐ開く · ¥2,680',
    pwFootnote: '未閲覧7日間返金保証 · 追加の定期課金なし',
  },
};

/* ============================================================================
   3. STATE, STORAGE, URL PRESERVATION & 3D CAROUSEL ENGINE
   ============================================================================ */
const STORAGE_SESSION = 'marriage_session_880039';
const STORAGE_UNLOCK = 'marriage_unlocked_880039';

const state = {
  locale: 'ko',
  stage: 'intro',
  formStep: 1,
  unlocked: false,
  selectedTier: 'single',
  introRevPage: 1,
  resultRevPage: 1,
  introCarouselIdx: 0,
  introCarouselTimer: null,
  passingCarouselIdx: 0,
  loadingToken: 0,
  input: {
    gender: 'female',
    name: '김서윤',
    year: 1996,
    month: 5,
    day: 15,
    calendarType: 'solar',
    birthTimeKnown: true,
    hour: 14,
    minute: 30,
    question: '',
    contact: '',
  },
  report: null,
};

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function normalizeLocale(raw) {
  const s = String(raw || '').toLowerCase().trim();
  if (s.startsWith('en')) return 'en';
  if (s === 'id' || s.startsWith('id-') || s === 'in' || s.startsWith('ms') || s.startsWith('my')) return 'id';
  if (s.startsWith('ja') || s.startsWith('jp')) return 'ja';
  if (s.startsWith('ko') || s.startsWith('kr')) return 'ko';
  return '';
}

function detectInitialLocale() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = normalizeLocale(params.get('lang') || params.get('locale'));
  if (fromQuery) return fromQuery;

  const fromGp = normalizeLocale(window.GlobalPlatform?.getLocale?.());
  if (fromGp) return fromGp;

  const fromStorage = normalizeLocale(
    localStorage.getItem('gp_locale') ||
    localStorage.getItem('marriage_locale') ||
    localStorage.getItem('yy_locale')
  );
  return fromStorage || 'ko';
}

function loadInitialProfile() {
  try {
    const savedRaw = localStorage.getItem(STORAGE_SESSION);
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (parsed && typeof parsed === 'object') {
        state.input = { ...state.input, ...parsed };
      }
    } else {
      // Pre-fill from GlobalPlatform member or yy_user_profile if available
      const gpMember = window.GlobalPlatform?.getState?.()?.member;
      const yyRaw = localStorage.getItem('yy_user_profile');
      const yy = yyRaw ? JSON.parse(yyRaw) : null;
      const src = gpMember || yy;
      if (src) {
        if (src.name) state.input.name = src.name;
        if (src.gender) state.input.gender = src.gender === 'male' ? 'male' : 'female';
        if (src.email && !state.input.contact) state.input.contact = src.email;
        if (src.birthDate && /^\d{4}-\d{2}-\d{2}$/.test(src.birthDate)) {
          const [y, m, d] = src.birthDate.split('-').map(Number);
          state.input.year = y;
          state.input.month = m;
          state.input.day = d;
        } else if (src.year) {
          state.input.year = Number(src.year) || state.input.year;
          state.input.month = Number(src.month) || state.input.month;
          state.input.day = Number(src.day) || state.input.day;
        }
        if (src.birthHour && /^\d{1,2}:\d{2}$/.test(src.birthHour)) {
          const [hh, mm] = src.birthHour.split(':').map(Number);
          state.input.hour = hh;
          state.input.minute = mm;
          state.input.birthTimeKnown = true;
        } else if (src.birthTimeKnown !== undefined) {
          state.input.birthTimeKnown = Boolean(src.birthTimeKnown);
          state.input.hour = Number(src.hour) || 14;
          state.input.minute = Number(src.minute) || 0;
        }
      }
    }

    // Query overrides for direct QA testing (?name=...&birth=1994.08.22&gender=male&cal=lunar&time=unknown)
    const params = new URLSearchParams(window.location.search);
    if (params.get('name')) state.input.name = params.get('name');
    if (params.get('gender')) state.input.gender = params.get('gender') === 'male' ? 'male' : 'female';
    if (params.get('cal')) state.input.calendarType = params.get('cal') === 'lunar' ? 'lunar' : 'solar';
    if (params.get('birth')) {
      const m = params.get('birth').match(/^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})$/);
      if (m) {
        state.input.year = Number(m[1]);
        state.input.month = Number(m[2]);
        state.input.day = Number(m[3]);
      }
    }
    if (params.get('time')) {
      if (params.get('time') === 'unknown') {
        state.input.birthTimeKnown = false;
      } else {
        const tm = params.get('time').match(/^(\d{1,2}):(\d{2})$/);
        if (tm) {
          state.input.birthTimeKnown = true;
          state.input.hour = Number(tm[1]);
          state.input.minute = Number(tm[2]);
        }
      }
    }

    if (
      params.get('unlocked') === '1' ||
      params.get('step') === 'full' ||
      localStorage.getItem(STORAGE_UNLOCK) === '1' ||
      localStorage.getItem('gp_unlocked_marriage-destiny') === '1' ||
      localStorage.getItem('gp_unlocked_880039') === '1' ||
      window.GlobalPlatform?.isBotUnlocked?.('marriage-destiny') ||
      window.GlobalPlatform?.isBotUnlocked?.('880039')
    ) {
      state.unlocked = true;
    }
  } catch {}
}

function persistSession() {
  try {
    localStorage.setItem(STORAGE_SESSION, JSON.stringify(state.input));
    localStorage.setItem(
      'yy_user_profile',
      JSON.stringify({
        name: state.input.name,
        gender: state.input.gender,
        year: state.input.year,
        month: state.input.month,
        day: state.input.day,
        calendarType: state.input.calendarType,
        birthTimeKnown: state.input.birthTimeKnown,
        hour: state.input.hour,
        minute: state.input.minute,
      })
    );
  } catch {}
}

function detectStageFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const stepQ = (params.get('step') || '').toLowerCase();
  if (stepQ === 'full') {
    state.unlocked = true;
    return 'result';
  }
  if (['intro', 'form', 'result'].includes(stepQ)) return stepQ;

  const p = window.location.pathname.toLowerCase();
  if (p.endsWith('/form')) return 'form';
  if (p.endsWith('/result')) return 'result';
  return 'intro';
}

function buildPreservedStageUrl(targetStage, isUnlocked = false) {
  const curParams = new URLSearchParams(window.location.search);
  const nextParams = new URLSearchParams();

  // Preserve lang and all UTM / tracking parameters
  if (state.locale && state.locale !== 'ko') {
    nextParams.set('lang', state.locale);
  } else if (curParams.has('lang')) {
    nextParams.set('lang', state.locale);
  }
  for (const [k, v] of curParams.entries()) {
    if (k.toLowerCase().startsWith('utm_') || k === 'qa_admin') {
      nextParams.set(k, v);
    }
  }

  const path = window.location.pathname;
  if (path.startsWith('/bot/880039')) {
    const base = `/bot/880039/${targetStage === 'loading' ? 'form' : targetStage}`;
    if (isUnlocked && targetStage === 'result') nextParams.set('unlocked', '1');
    const qs = nextParams.toString();
    return qs ? `${base}?${qs}` : base;
  }

  const base = path.endsWith('.html') ? '/marriage.html' : '/marriage';
  if (targetStage !== 'intro') {
    nextParams.set('step', isUnlocked && targetStage === 'result' ? 'full' : targetStage);
  }
  const qs = nextParams.toString();
  return qs ? `${base}?${qs}` : base;
}

/**
 * Wires interactive 3D 6-card rotating ring (perspective 1200px, rotateY(i*60deg) translateZ(185px))
 * with touch/pointer drag, hover/touch pause, card tap, and dot controls.
 */
function setup3DCarousel({ sceneEl, ringEl, dotsEl, count = 6, initialIdx = 0, autoRotateMs = 0, onIndexChange }) {
  if (!sceneEl || !ringEl) return null;
  let angleIdx = initialIdx;
  let paused = false;
  let startX = null;

  const applyRotation = (idx) => {
    angleIdx = idx;
    const deg = -angleIdx * 60;
    ringEl.style.transform = `rotateY(${deg}deg)`;
    const normIdx = ((angleIdx % count) + count) % count;
    if (dotsEl) {
      dotsEl.querySelectorAll('.mg-cdot').forEach((d, i) => {
        d.classList.toggle('is-active', i === normIdx);
      });
    }
    if (typeof onIndexChange === 'function') onIndexChange(normIdx);
  };

  if (dotsEl) {
    dotsEl.innerHTML = Array.from({ length: count })
      .map((_, i) => `<button type="button" class="mg-cdot ${i === ((initialIdx % count) + count) % count ? 'is-active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`)
      .join('');
    dotsEl.querySelectorAll('[data-dot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.dot);
        const curNorm = ((angleIdx % count) + count) % count;
        let diff = target - curNorm;
        if (diff > 3) diff -= 6;
        if (diff < -3) diff += 6;
        applyRotation(angleIdx + diff);
      });
    });
  }

  ringEl.querySelectorAll('.mg-c3d-card').forEach((card, idx) => {
    card.style.transform = `rotateY(${idx * 60}deg) translateZ(185px)`;
    card.addEventListener('click', () => {
      const curNorm = ((angleIdx % count) + count) % count;
      let diff = idx - curNorm;
      if (diff > 3) diff -= 6;
      if (diff < -3) diff += 6;
      if (diff !== 0) applyRotation(angleIdx + diff);
    });
  });

  sceneEl.addEventListener('mouseenter', () => { paused = true; });
  sceneEl.addEventListener('mouseleave', () => { paused = false; });
  sceneEl.addEventListener('touchstart', (e) => {
    paused = true;
    startX = e.touches[0]?.clientX ?? null;
  }, { passive: true });
  sceneEl.addEventListener('touchend', (e) => {
    if (startX !== null) {
      const endX = e.changedTouches[0]?.clientX ?? startX;
      const dx = endX - startX;
      if (Math.abs(dx) > 28) {
        applyRotation(angleIdx + (dx < 0 ? 1 : -1));
      }
    }
    startX = null;
    setTimeout(() => { paused = false; }, 1400);
  }, { passive: true });

  sceneEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    startX = e.clientX;
  });
  sceneEl.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch' || startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 30) {
      applyRotation(angleIdx + (dx < 0 ? 1 : -1));
    }
    startX = null;
  });

  applyRotation(initialIdx);

  let timer = null;
  if (autoRotateMs > 0) {
    timer = window.setInterval(() => {
      if (!paused && document.visibilityState !== 'hidden') {
        applyRotation(angleIdx + 1);
      }
    }, autoRotateMs);
  }

  return {
    stop: () => { if (timer) clearInterval(timer); },
  };
}

/* ============================================================================
   4. LOCALE SWITCHING & CHROME RENDERING
   ============================================================================ */
function setLocale(nextLoc, { notifyPlatform = true } = {}) {
  const norm = normalizeLocale(nextLoc) || 'ko';
  const changed = state.locale !== norm;
  state.locale = norm;
  document.documentElement.lang = norm;
  document.body.dataset.locale = norm;

  try {
    localStorage.setItem('marriage_locale', norm);
    localStorage.setItem('gp_locale', norm);
  } catch {}

  // Swap untouched default sample name smoothly across locales
  const sampleNames = ['김서윤', 'Emma', 'Nadia', 'Aisyah', '美咲'];
  if (sampleNames.includes(state.input.name)) {
    state.input.name = norm === 'en' ? 'Emma' : norm === 'id' ? 'Nadia' : norm === 'ja' ? '美咲' : '김서윤';
  }

  renderChrome();
  if (state.stage === 'intro') renderIntroStage();
  else if (state.stage === 'form') renderFormStep();
  else if (state.stage === 'result') renderResultStage();

  if (changed && notifyPlatform && window.GlobalPlatform?.setLocale) {
    try {
      if (window.GlobalPlatform.getLocale?.() !== norm) {
        window.GlobalPlatform.setLocale(norm);
      }
    } catch {}
  }
}

function renderChrome() {
  const t = I18N[state.locale];
  document.getElementById('mgBrandTitle').textContent = t.brandTitle;

  const stepPill = document.getElementById('mgFormStepPill');
  const progressTrack = document.getElementById('mgProgressTrack');
  const editBtn = document.getElementById('btnEditProfile');

  stepPill.hidden = state.stage !== 'form';
  progressTrack.hidden = state.stage !== 'form';
  editBtn.hidden = state.stage !== 'result';
  editBtn.textContent = t.editBtn;

  if (state.stage === 'form') {
    stepPill.textContent = `${state.formStep} / 6`;
    document.getElementById('mgProgressFill').style.width = `${(state.formStep / 6) * 100}%`;
  }

  // Fallback Paywall Sheet Copy
  const pwBadgeEl = document.getElementById('mgPwBadge');
  if (pwBadgeEl) pwBadgeEl.textContent = t.pwBadge;
  document.getElementById('mgPwTitle').textContent = t.pwTitle;
  document.getElementById('mgPwDesc').textContent = t.pwDesc;
  document.getElementById('mgPwSingleName').textContent = t.pwSingleName;
  document.getElementById('mgPwSingleSub').textContent = t.pwSingleSub;
  document.getElementById('mgPwSingleOrig').textContent = t.pwSingleOrig;
  document.getElementById('mgPwSingleNow').textContent = t.pwSingleNow;
  document.getElementById('mgPwBundleName').textContent = t.pwBundleName;
  document.getElementById('mgPwBundleSub').textContent = t.pwBundleSub;
  document.getElementById('mgPwBundleOrig').textContent = t.pwBundleOrig;
  document.getElementById('mgPwBundleNow').textContent = t.pwBundleNow;
  document.getElementById('mgPwConfirmLabel').textContent = t.pwConfirm;
  document.getElementById('mgPwFootnote').textContent = t.pwFootnote;
}

function navigateToStage(nextStage, { push = true } = {}) {
  state.loadingToken += 1;
  if (state.introCarouselTimer) {
    state.introCarouselTimer.stop();
    state.introCarouselTimer = null;
  }

  state.stage = nextStage;
  document.querySelectorAll('.mg-stage').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.stage === nextStage);
  });

  renderChrome();
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (push && nextStage !== 'loading') {
    try {
      const url = buildPreservedStageUrl(nextStage, state.unlocked);
      window.history.pushState({ stage: nextStage }, '', url);
    } catch {}
  }

  if (nextStage === 'intro') renderIntroStage();
  else if (nextStage === 'form') renderFormStep();
  else if (nextStage === 'loading') runAstronomicalLoading();
  else if (nextStage === 'result') renderResultStage();
}

/* ============================================================================
   5. STAGE 1: INTRO RENDERER
   ============================================================================ */
function renderPaginatedReviews(listEl, indicatorEl, pageNum) {
  const t = I18N[state.locale];
  const perPage = 4;
  const totalPages = Math.ceil(t.reviews.length / perPage);
  const p = Math.max(1, Math.min(totalPages, pageNum));
  const slice = t.reviews.slice((p - 1) * perPage, p * perPage);
  const starSvg = `<svg width="15" height="15" viewBox="0 0 20 20" fill="#FACC15" aria-hidden="true"><path d="M10 1.6L12.45 6.85L18.2 7.55L13.95 11.5L15.08 17.2L10 14.38L4.92 17.2L6.05 11.5L1.8 7.55L7.55 6.85L10 1.6Z"/></svg>`;

  indicatorEl.textContent = `${p} / ${totalPages}`;
  listEl.innerHTML = slice
    .map(
      (rv) => `
      <article class="mg-review-card">
        <div class="mg-review-top">
          <div class="mg-review-user">
            <span class="mg-zodiac-avatar">${renderZodiacSvg(rv.zodiac, 24)}</span>
            <div>
              <div class="mg-review-name">${escapeHtml(rv.name)}</div>
              <div class="mg-review-ilju">${escapeHtml(rv.ilju)}</div>
            </div>
          </div>
          <div class="mg-review-right">
            <div class="mg-review-score">${starSvg}<span>5.0</span></div>
            <div class="mg-review-date">${escapeHtml(rv.date || '2026.12.14')}</div>
          </div>
        </div>
        <p class="mg-review-body">${escapeHtml(rv.text)}</p>
      </article>`
    )
    .join('');
}

function renderIntroStage() {
  const t = I18N[state.locale];
  const badgeEl = document.getElementById('introBadgeText');
  if (badgeEl) badgeEl.textContent = t.introBadge;
  document.getElementById('introMainTitle').textContent = t.introTitle;
  document.getElementById('introWhisperBubble').textContent = t.introWhisper;
  const kickerEl = document.getElementById('introCarouselKicker');
  if (kickerEl) kickerEl.textContent = t.introCarouselKicker;
  document.getElementById('introCarouselTitle').textContent = t.introCarouselTitle;
  document.getElementById('introCarouselSub').textContent = t.introCarouselSub;
  document.getElementById('introReviewsTitle').textContent = t.reviewsTitle;
  const verEl = document.getElementById('introReviewsVerified');
  if (verEl) verEl.textContent = t.reviewsVerified;
  document.getElementById('introCtaLabel').textContent = t.introCta;

  const ringEl = document.getElementById('introCarouselRing');
  ringEl.innerHTML = t.features
    .map(
      (f, idx) => `
      <article class="mg-c3d-card">
        <span class="mg-c3d-num">0${idx + 1} · CHAPTER</span>
        <div class="mg-c3d-icon-ring">
          <svg width="20" height="20" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        </div>
        <div>
          <h3 class="mg-c3d-title">${escapeHtml(f.title)}</h3>
          <p class="mg-c3d-sub">${escapeHtml(f.sub)}</p>
        </div>
      </article>`
    )
    .join('');

  if (state.introCarouselTimer) state.introCarouselTimer.stop();
  state.introCarouselTimer = setup3DCarousel({
    sceneEl: document.getElementById('introCarouselScene'),
    ringEl,
    dotsEl: document.getElementById('introCarouselDots'),
    count: 6,
    initialIdx: state.introCarouselIdx,
    autoRotateMs: 2800,
    onIndexChange: (idx) => { state.introCarouselIdx = idx; },
  });

  renderPaginatedReviews(
    document.getElementById('introReviewList'),
    document.getElementById('introRevPageIndicator'),
    state.introRevPage
  );
  bindGracefulImages(document.getElementById('stageIntro'));
}

/* ============================================================================
   6. STAGE 2: 6-STEP INPUT WIZARD
   ============================================================================ */
function formatAutoDotDate(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}.${digits.slice(4)}`;
  return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
}

function formatAutoColonTime(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
}

function renderFormStep() {
  renderChrome();
  const t = I18N[state.locale];
  const step = state.formStep;
  const mount = document.getElementById('formStepMount');
  const errBox = document.getElementById('formErrorBox');
  errBox.hidden = true;

  document.getElementById('formCounselorBubble').textContent = t.formBubble;
  document.getElementById('btnFormPrev').textContent = t.prevBtn;
  document.getElementById('btnFormNext').textContent = step === 6 ? t.startAnalysisBtn : t.nextBtn;

  const qEl = document.getElementById('formQuestionHeading');
  const hEl = document.getElementById('formQuestionHint');

  if (step === 1) {
    qEl.textContent = t.step1Title;
    hEl.textContent = t.step1Hint;
    mount.innerHTML = `
      <div class="mg-toggle-pair">
        <button type="button" class="mg-gold-toggle ${state.input.gender === 'female' ? 'is-selected' : ''}" data-gender="female">${escapeHtml(t.female)}</button>
        <button type="button" class="mg-gold-toggle ${state.input.gender === 'male' ? 'is-selected' : ''}" data-gender="male">${escapeHtml(t.male)}</button>
      </div>
    `;
    mount.querySelectorAll('[data-gender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.input.gender = btn.dataset.gender;
        renderFormStep();
      });
    });
  } else if (step === 2) {
    qEl.textContent = t.step2Title;
    hEl.textContent = t.step2Hint;
    mount.innerHTML = `
      <input type="text" class="mg-text-input" id="mgInputName" value="${escapeHtml(state.input.name)}" placeholder="${escapeHtml(t.step2Ph)}" maxlength="32" autocomplete="name" />
    `;
    const inp = document.getElementById('mgInputName');
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('btnFormNext').click(); });
  } else if (step === 3) {
    qEl.textContent = t.step3Title;
    hEl.textContent = t.step3Hint;
    const dateVal = `${state.input.year}.${pad2(state.input.month)}.${pad2(state.input.day)}`;
    mount.innerHTML = `
      <input type="text" inputmode="numeric" class="mg-text-input" id="mgInputBirth" value="${escapeHtml(dateVal)}" placeholder="${escapeHtml(t.step3Ph)}" maxlength="10" />
      <div class="mg-toggle-pair" style="margin-top:12px;">
        <button type="button" class="mg-gold-toggle ${state.input.calendarType === 'solar' ? 'is-selected' : ''}" data-cal="solar">${escapeHtml(t.solar)}</button>
        <button type="button" class="mg-gold-toggle ${state.input.calendarType === 'lunar' ? 'is-selected' : ''}" data-cal="lunar">${escapeHtml(t.lunar)}</button>
      </div>
    `;
    const bInp = document.getElementById('mgInputBirth');
    bInp.addEventListener('input', () => {
      bInp.value = formatAutoDotDate(bInp.value);
    });
    mount.querySelectorAll('[data-cal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = bInp.value.match(/^(\d{4})\.(\d{2})\.(\d{2})$/);
        if (m) {
          state.input.year = Number(m[1]);
          state.input.month = Number(m[2]);
          state.input.day = Number(m[3]);
        }
        state.input.calendarType = btn.dataset.cal;
        renderFormStep();
      });
    });
  } else if (step === 4) {
    qEl.textContent = t.step4Title;
    hEl.textContent = t.step4Hint;
    const timeVal = state.input.birthTimeKnown ? `${pad2(state.input.hour)}:${pad2(state.input.minute)}` : '';
    mount.innerHTML = `
      <input type="text" inputmode="numeric" class="mg-text-input" id="mgInputTime" value="${escapeHtml(timeVal)}" placeholder="${escapeHtml(t.step4Ph)}" maxlength="5" ${state.input.birthTimeKnown ? '' : 'disabled'} />
      <button type="button" class="mg-gold-toggle ${!state.input.birthTimeKnown ? 'is-selected' : ''}" id="btnToggleUnknownTime" style="width:100%;margin-top:12px;">
        ${escapeHtml(t.timeUnknownBtn)}
      </button>
    `;
    const tInp = document.getElementById('mgInputTime');
    tInp.addEventListener('input', () => {
      tInp.value = formatAutoColonTime(tInp.value);
    });
    document.getElementById('btnToggleUnknownTime').addEventListener('click', () => {
      state.input.birthTimeKnown = !state.input.birthTimeKnown;
      renderFormStep();
    });
  } else if (step === 5) {
    qEl.textContent = t.step5Title;
    hEl.textContent = t.step5Hint;
    mount.innerHTML = `
      <textarea class="mg-textarea" id="mgInputQuestion" placeholder="${escapeHtml(t.step5Ph)}" maxlength="220">${escapeHtml(state.input.question)}</textarea>
      <div class="mg-chip-list">
        ${t.chips
          .map(
            (chip) => `
          <button type="button" class="mg-quick-chip ${state.input.question === chip ? 'is-selected' : ''}" data-chip="${escapeHtml(chip)}">
            ${escapeHtml(chip)}
          </button>`
          )
          .join('')}
      </div>
    `;
    const ta = document.getElementById('mgInputQuestion');
    ta.addEventListener('input', () => {
      state.input.question = ta.value;
    });
    mount.querySelectorAll('[data-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.input.question = btn.dataset.chip;
        renderFormStep();
      });
    });
  } else if (step === 6) {
    qEl.textContent = t.step6Title;
    hEl.textContent = t.step6Hint;
    const inputType = state.locale === 'ko' ? 'text' : 'email';
    mount.innerHTML = `
      <input type="${inputType}" class="mg-text-input" id="mgInputContact" value="${escapeHtml(state.input.contact)}" placeholder="${escapeHtml(t.step6Ph)}" maxlength="80" autocomplete="email" />
    `;
    const cInp = document.getElementById('mgInputContact');
    cInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('btnFormNext').click(); });
  }

  bindGracefulImages(document.getElementById('stageForm'));
}

function showFormError(msg) {
  const errBox = document.getElementById('formErrorBox');
  errBox.textContent = msg;
  errBox.hidden = false;
}

function validateAndCommitStep() {
  const t = I18N[state.locale];
  const step = state.formStep;

  if (step === 2) {
    const val = (document.getElementById('mgInputName')?.value || '').trim();
    if (!val) {
      showFormError(t.errName);
      return false;
    }
    state.input.name = val;
  } else if (step === 3) {
    const raw = (document.getElementById('mgInputBirth')?.value || '').trim();
    const m = raw.match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})$/);
    if (!m) {
      showFormError(t.errDate);
      return false;
    }
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    if (y < 1940 || y > 2012 || mo < 1 || mo > 12 || d < 1 || d > 31) {
      showFormError(t.errDate);
      return false;
    }
    state.input.year = y;
    state.input.month = mo;
    state.input.day = d;
  } else if (step === 4) {
    if (state.input.birthTimeKnown) {
      const raw = (document.getElementById('mgInputTime')?.value || '').trim();
      const m = raw.match(/^(\d{1,2}):(\d{2})$/);
      if (!m) {
        showFormError(t.errTime);
        return false;
      }
      const hh = Number(m[1]);
      const mm = Number(m[2]);
      if (hh < 0 || hh > 23 || mm < 0 || mm > 59) {
        showFormError(t.errTime);
        return false;
      }
      state.input.hour = hh;
      state.input.minute = mm;
    }
  } else if (step === 5) {
    state.input.question = (document.getElementById('mgInputQuestion')?.value || '').trim();
  } else if (step === 6) {
    const cVal = (document.getElementById('mgInputContact')?.value || '').trim();
    if (cVal.length < 3) {
      showFormError(t.errContact);
      return false;
    }
    if (state.locale !== 'ko' && !cVal.includes('@')) {
      showFormError(t.errContact);
      return false;
    }
    state.input.contact = cVal;
  }

  persistSession();
  return true;
}

function runAstronomicalLoading() {
  const t = I18N[state.locale];
  const token = state.loadingToken;
  document.getElementById('loadingHeadline').textContent = t.loadingTitle;
  document.getElementById('loadingSubtext').textContent = t.loadingSub;

  const fill = document.getElementById('loadingBarFill');
  fill.style.width = '14%';

  setTimeout(() => {
    if (state.loadingToken !== token) return;
    fill.style.width = '58%';
  }, 360);

  setTimeout(() => {
    if (state.loadingToken !== token) return;
    fill.style.width = '96%';
  }, 780);

  setTimeout(() => {
    if (state.loadingToken !== token) return;
    navigateToStage('result');
  }, 1100);
}

/* ============================================================================
   7. SVG CHART GENERATORS (5-Axis Wealth Radar, 5-Yr Curve, 3-Yr Caution Wave)
   ============================================================================ */
function renderWealthRadarSvg(axes, unlocked) {
  const cx = 145;
  const cy = 134;
  const maxR = 82;
  const levels = [0.33, 0.66, 1.0];

  const pt = (idx, ratio) => {
    const rad = ((-90 + idx * 72) * Math.PI) / 180;
    return [Number((cx + Math.cos(rad) * maxR * ratio).toFixed(1)), Number((cy + Math.sin(rad) * maxR * ratio).toFixed(1))];
  };

  const webs = levels
    .map((lv) => {
      const poly = axes.map((_, i) => pt(i, lv).join(',')).join(' ');
      return `<polygon points="${poly}" fill="none" stroke="rgba(201,169,97,0.22)" stroke-width="1" />`;
    })
    .join('');

  const spokes = axes
    .map((_, i) => {
      const [x, y] = pt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(201,169,97,0.22)" stroke-width="1" />`;
    })
    .join('');

  const dataPts = axes.map((a, i) => pt(i, Math.max(0.25, Math.min(1, a.score / 100))));
  const dataPoly = dataPts.map((p) => p.join(',')).join(' ');

  const dots = dataPts
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#F5DCA8" stroke="#8A6D2E" stroke-width="1.2" />`)
    .join('');

  const labels = axes
    .map((a, i) => {
      const [lx, ly] = pt(i, 1.26);
      const scoreTxt = unlocked ? ` ${a.score}` : '';
      return `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="#EAD8B1" font-size="10.5" font-weight="700">${escapeHtml(a.label)}${scoreTxt}</text>`;
    })
    .join('');

  return `<svg viewBox="0 0 290 264" width="100%" height="244" role="img" aria-label="5-Axis Wealth Portfolio Radar">
    ${webs}
    ${spokes}
    <polygon points="${dataPoly}" fill="rgba(229,193,88,0.24)" stroke="#E5C158" stroke-width="2" />
    ${dots}
    ${labels}
  </svg>`;
}

function renderMarriageCurveSvg(curve5Yr, peakYear, unlocked) {
  const w = 320;
  const h = 162;
  const padX = 34;
  const topY = 26;
  const botY = 122;
  const stepX = (w - padX * 2) / (curve5Yr.length - 1);

  const coords = curve5Yr.map((item, i) => {
    const x = Number((padX + i * stepX).toFixed(1));
    const norm = (item.marriageScore - 40) / 60;
    const y = Number((botY - Math.max(0.06, Math.min(0.96, norm)) * (botY - topY)).toFixed(1));
    return { ...item, x, y };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x},${c.y}`).join(' ');
  const areaPath = `${linePath} L${coords[coords.length - 1].x},${botY} L${coords[0].x},${botY} Z`;

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="162" role="img" aria-label="5-Year Marriage Luck Curve">
    <defs>
      <linearGradient id="mgCurveArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E5C158" stop-opacity="0.34" />
        <stop offset="100%" stop-color="#C9A961" stop-opacity="0.0" />
      </linearGradient>
    </defs>
    <line x1="${padX}" y1="${botY}" x2="${w - padX}" y2="${botY}" stroke="rgba(201,169,97,0.24)" stroke-width="1" />
    <path d="${areaPath}" fill="url(#mgCurveArea)" />
    <path d="${linePath}" fill="none" stroke="#E5C158" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    ${coords
      .map((c) => {
        const isPeak = c.year === peakYear;
        return `
        <circle cx="${c.x}" cy="${c.y}" r="${isPeak ? 5.5 : 3.6}" fill="${isPeak ? '#FBEBC0' : '#C9A961'}" stroke="#1A1208" stroke-width="1.3" />
        <text x="${c.x}" y="${c.y - 10}" text-anchor="middle" fill="${isPeak ? '#F5DCA8' : 'rgba(244,239,230,0.68)'}" font-size="${isPeak ? '11' : '9.8'}" font-weight="800">${unlocked ? c.marriageScore : isPeak ? 'PEAK' : '·'}</text>
        <text x="${c.x}" y="${botY + 17}" text-anchor="middle" fill="#EAD8B1" font-size="10.5" font-weight="700">${c.year}</text>
        <text x="${c.x}" y="${botY + 30}" text-anchor="middle" fill="rgba(244,239,230,0.45)" font-size="9.5">${escapeHtml(c.pillarHanja)}</text>`;
      })
      .join('')}
  </svg>`;
}

function renderCautionWaveSvg(wave3Yr) {
  const w = 300;
  const h = 132;
  const xs = [48, 150, 252];
  const topY = 24;
  const botY = 94;

  const pts = wave3Yr.map((item, i) => {
    const norm = (item.cautionScore - 20) / 80;
    const y = Number((botY - Math.max(0.1, Math.min(0.95, norm)) * (botY - topY)).toFixed(1));
    return { ...item, x: xs[i], y };
  });

  const d = `M${pts[0].x},${pts[0].y} Q${(pts[0].x + pts[1].x) / 2},${pts[1].y} ${pts[1].x},${pts[1].y} T${pts[2].x},${pts[2].y}`;

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="132" role="img" aria-label="3-Year Caution Wave">
    <line x1="32" y1="${botY}" x2="268" y2="${botY}" stroke="rgba(201,169,97,0.2)" stroke-width="1" />
    <path d="${d}" fill="none" stroke="#E07A5F" stroke-width="2.4" stroke-linecap="round" />
    ${pts
      .map(
        (p) => `
      <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#F5DCA8" stroke="#E07A5F" stroke-width="1.8" />
      <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" fill="#F5DCA8" font-size="10" font-weight="800">${p.cautionScore}</text>
      <text x="${p.x}" y="${botY + 18}" text-anchor="middle" fill="#EAD8B1" font-size="10.5" font-weight="700">${p.year} (${escapeHtml(p.pillarHanja)})</text>`
      )
      .join('')}
  </svg>`;
}

/* ============================================================================
   8. STAGE 3: VISUAL-NOVEL STORYBOARD RESULT & UNLOCKED 6-CHAPTER DOSSIER
   ============================================================================ */
function renderBlurOrClean(text, unlocked, t) {
  if (unlocked) {
    return `<span>${escapeHtml(text)}</span>`;
  }
  return `
    <div class="mg-blur-mask" data-unlock-trigger="1">
      <div class="mg-blur-inner">${escapeHtml(text)}</div>
    </div>
  `;
}

function renderLockTag(unlocked, t) {
  if (unlocked) return '';
  return `<span class="mg-blur-tag" data-unlock-trigger="1">
    <svg width="11" height="11" viewBox="0 0 24 24"><use href="#mgIconLock"></use></svg>
    <span>${escapeHtml(t.lockedBadge)}</span>
  </span>`;
}

function renderResultStage() {
  renderChrome();
  const t = I18N[state.locale];
  const report = buildMarriageReport({
    ...state.input,
    locale: state.locale,
  });
  state.report = report;

  const u = state.unlocked;
  const poss = report.profile.vocative.possessive;
  const root = document.getElementById('resultStoryboardRoot');

  root.innerHTML = `
    <div class="mg-scene0-hero">
      <div class="mg-scene0-art">
        <img src="/assets/yongyong/marriage_vid_03_walk.jpg" alt="${escapeHtml(t.brandTitle)}" />
        <div class="mg-scene0-fade"></div>
        <div class="mg-scene0-bubbles">
          <div class="mg-vn-bubble">${escapeHtml(report.scene0.bubble1)}</div>
          <div class="mg-vn-bubble">${escapeHtml(report.scene0.bubble2)}</div>
        </div>
      </div>
      <div class="mg-scene0-foot">
        <h2 class="mg-gold-title mg-scene0-h2">${escapeHtml(report.scene0.headline)}</h2>
        <p class="mg-scene0-whisper">${escapeHtml(report.scene0.subWhisper)}</p>
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch1Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch1Title(poss))}</h3>

      <div class="mg-shimmer-card">
        <div class="mg-spouse-portrait-wrap ${u ? '' : 'is-locked'}">
          <img src="${escapeHtml(report.spouseProfile.portrait)}" alt="Spouse Portrait" class="mg-spouse-img" />
          ${
            u
              ? ''
              : `<div class="mg-portrait-lock-overlay">
                  <button type="button" class="mg-lock-pill-btn" data-unlock-trigger="1">
                    <svg width="15" height="15" viewBox="0 0 24 24"><use href="#mgIconLock"></use></svg>
                    <span>${escapeHtml(t.lockPortraitBtn)}</span>
                  </button>
                </div>`
          }
        </div>

        <div class="mg-attr-table">
          <div class="mg-attr-row">
            <div class="mg-attr-k"><span>01 · ${escapeHtml(t.attrAge)}</span></div>
            <div class="mg-attr-v">${escapeHtml(report.spouseProfile.ageGap)}</div>
          </div>

          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>02 · ${escapeHtml(t.attrFace)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">${renderBlurOrClean(report.spouseProfile.appearance, u, t)}</div>
          </div>

          <div class="mg-attr-row">
            <div class="mg-attr-k"><span>03 · ${escapeHtml(t.attrPersonality)}</span></div>
            <div class="mg-attr-v">
              ${escapeHtml(report.spouseProfile.personalityTeaser)}
              ${u ? ` ${escapeHtml(report.spouseProfile.personalityFull)}` : ''}
            </div>
          </div>

          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>04 · ${escapeHtml(t.attrJob)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">${renderBlurOrClean(report.spouseProfile.occupation, u, t)}</div>
          </div>

          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>05 · ${escapeHtml(t.attrIncome)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">${renderBlurOrClean(report.spouseProfile.incomeBand, u, t)}</div>
          </div>

          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>06 · ${escapeHtml(t.attrSignal)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">
              ${renderBlurOrClean(`${report.spouseProfile.partnerSignal.initials} · ${report.spouseProfile.partnerSignal.spot}`, u, t)}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch2Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch2Title(poss))}</h3>

      <div class="mg-shimmer-card">
        <div class="mg-ilju-banner">
          <div class="mg-ilju-emblem">${renderZodiacSvg(report.zodiacIdx, 34)}</div>
          <div>
            <div class="mg-ilju-meta-k">${escapeHtml(t.iljuBannerKicker)} · ${escapeHtml(report.spousePalaceTenGod)}</div>
            <div class="mg-ilju-meta-v">${escapeHtml(report.iljuTitle)}</div>
          </div>
        </div>

        <div class="mg-pillars-grid">
          ${report.pillarGrid
            .map((col) => {
              if (!col.known) {
                return `
                <div class="mg-pillar-col">
                  <div class="mg-pcol-head">${escapeHtml(col.colLabel)}</div>
                  <div class="mg-orb-tile">
                    <div class="mg-orb-medallion unknown">?</div>
                    <div class="mg-orb-sub">${escapeHtml(col.unknownLabel)}</div>
                  </div>
                  <div class="mg-orb-tile">
                    <div class="mg-orb-medallion unknown">?</div>
                    <div class="mg-orb-sub">${escapeHtml(col.unknownLabel)}</div>
                  </div>
                </div>`;
              }
              return `
              <div class="mg-pillar-col ${col.key === 'day' ? 'is-day' : ''}">
                <div class="mg-pcol-head">${escapeHtml(col.colLabel)}</div>
                <div class="mg-orb-tile">
                  <div class="mg-orb-medallion ${col.stem.css}">${escapeHtml(col.stem.hanja)}</div>
                  <div class="mg-orb-sub">${escapeHtml(col.stem.elementLabel)}</div>
                  <div class="mg-orb-tengod">${escapeHtml(col.stem.tenGod)}</div>
                </div>
                <div class="mg-orb-tile">
                  <div class="mg-orb-medallion ${col.branch.css}">${escapeHtml(col.branch.hanja)}</div>
                  <div class="mg-orb-sub">${escapeHtml(col.branch.animalLabel)}</div>
                  <div class="mg-orb-tengod">${escapeHtml(col.branch.tenGod)}</div>
                </div>
              </div>`;
            })
            .join('')}
        </div>

        <div class="mg-el-bar-strip">
          <span class="mg-el-seg wood" style="width:${report.elementPcts.Wood}%"></span>
          <span class="mg-el-seg fire" style="width:${report.elementPcts.Fire}%"></span>
          <span class="mg-el-seg earth" style="width:${report.elementPcts.Earth}%"></span>
          <span class="mg-el-seg metal" style="width:${report.elementPcts.Metal}%"></span>
          <span class="mg-el-seg water" style="width:${report.elementPcts.Water}%"></span>
        </div>
        <div class="mg-el-legend">
          <span>木 ${report.elementPcts.Wood}%</span>
          <span>火 ${report.elementPcts.Fire}%</span>
          <span>土 ${report.elementPcts.Earth}%</span>
          <span>金 ${report.elementPcts.Metal}%</span>
          <span>水 ${report.elementPcts.Water}%</span>
        </div>

        <div class="mg-attr-table" style="margin-top:16px;">
          <div class="mg-attr-row">
            <div class="mg-attr-k"><span>${escapeHtml(t.natalGrainLbl)}</span></div>
            <div class="mg-attr-v">${escapeHtml(report.natalAnalysis.innateMarriageGrain)}</div>
          </div>
          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>${escapeHtml(t.natalTrapLbl)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">${renderBlurOrClean(report.natalAnalysis.recurringTrap, u, t)}</div>
          </div>
          <div class="mg-attr-row">
            <div class="mg-attr-k">
              <span>${escapeHtml(t.natalYongLbl)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-attr-v">${renderBlurOrClean(report.natalAnalysis.guardianElementMatch, u, t)}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch3Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch3Title)}</h3>

      <div class="mg-shimmer-card">
        <div class="mg-income-counter-box">
          <div>
            <div style="font-size:11.5px;color:var(--mg-gold);font-weight:700;">${escapeHtml(t.incomeCounterLbl)}</div>
            <div style="font-size:12px;color:var(--mg-text-muted);margin-top:2px;">Yongsin · ${escapeHtml(report.yongsinLabel)}</div>
          </div>
          <div class="mg-counter-val ${u ? '' : 'mg-peak-ym is-blurred'}" style="font-size:20px;" data-unlock-trigger="1">
            ${escapeHtml(report.spouseProfile.incomeCounter)}
          </div>
        </div>

        <div style="font-size:13px;font-weight:800;color:#F5DCA8;margin-bottom:6px;">${escapeHtml(t.radarTitle)}</div>
        <div class="mg-svg-chart-wrap ${u ? '' : 'is-locked'}">
          ${renderWealthRadarSvg(report.wealthRadar, u)}
          ${
            u
              ? ''
              : `<div class="mg-chart-lock-center">
                  <button type="button" class="mg-lock-pill-btn" data-unlock-trigger="1">
                    <svg width="14" height="14" viewBox="0 0 24 24"><use href="#mgIconLock"></use></svg>
                    <span>${escapeHtml(t.radarUnlockBtn)}</span>
                  </button>
                </div>`
          }
        </div>

        <div style="font-size:13px;font-weight:800;color:#F5DCA8;margin-top:12px;">${escapeHtml(t.respTitle)}</div>
        <div class="mg-resp-list ${u ? '' : 'is-locked'}" data-unlock-trigger="1">
          ${report.responsibilityScores
            .map(
              (r) => `
            <div>
              <div class="mg-resp-head">
                <span>${escapeHtml(r.label)}</span>
                <span class="mg-resp-score">${r.score} / 100</span>
              </div>
              <div class="mg-resp-track">
                <div class="mg-resp-fill" style="width:${r.score}%"></div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch4Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch4Title(poss))}</h3>

      <div class="mg-shimmer-card">
        <div class="mg-peak-date-box" data-unlock-trigger="1">
          <div class="mg-peak-kicker">${escapeHtml(t.peakKicker)}</div>
          <div class="mg-peak-ym ${u ? '' : 'is-blurred'}">${escapeHtml(report.optimalMarriageYearMonth)}</div>
          <div style="font-size:12px;color:var(--mg-text-muted);margin-top:8px;">
            ${escapeHtml(u ? t.peakSubUnlocked(report.meetingWindowLabel, report.optimalTrigger) : t.peakSubLocked)}
          </div>
        </div>

        <div style="font-size:13px;font-weight:800;color:#F5DCA8;margin-bottom:6px;">${escapeHtml(t.curveTitle)}</div>
        ${renderMarriageCurveSvg(report.marriageCurve5Yr, report.optimalYear, u)}
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch5Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch5Title)}</h3>
      <p class="mg-sec-sub" style="margin:-8px 0 14px;">${escapeHtml(t.ch5Sub)}</p>

      <div class="mg-carousel3d-scene is-tall" id="passingCarouselScene">
        <div class="mg-carousel3d-ring" id="passingCarouselRing">
          ${report.passingLovers
            .map(
              (pl) => `
            <article class="mg-c3d-card mg-passing-card">
              <div class="mg-passing-thumb">
                <img src="${escapeHtml(pl.portrait)}" alt="${escapeHtml(pl.badge)}" loading="lazy" />
              </div>
              <div class="mg-passing-badge">${escapeHtml(pl.orderLabel)} · ${escapeHtml(pl.badge)}</div>
              <div class="mg-passing-age">${escapeHtml(t.passAgeLbl)} : ${escapeHtml(pl.ageDiff)}</div>
              <p class="mg-passing-why">${escapeHtml(pl.whyItFails)}</p>
              <div class="mg-passing-secret ${u ? '' : 'is-blurred'}" data-unlock-trigger="1">
                <strong>${escapeHtml(t.passJobLbl)}:</strong> ${escapeHtml(pl.jobVibe)} · ${escapeHtml(pl.redFlagSignal)}
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
      <div class="mg-carousel-dots" id="passingCarouselDots"></div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-ch-badge">
        <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
        <span>${escapeHtml(t.ch6Code)}</span>
      </div>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.ch6Title)}</h3>

      <div class="mg-shimmer-card">
        <div class="mg-peak-date-box" style="margin-bottom:12px;" data-unlock-trigger="1">
          <div class="mg-peak-kicker">${escapeHtml(t.cautionPeakKicker)}</div>
          <div class="mg-peak-ym ${u ? '' : 'is-blurred'}" style="font-size:23px;color:#F8B4A0;">${escapeHtml(report.cautionYearMonth)}</div>
        </div>

        <div style="font-size:12.5px;font-weight:800;color:#F5DCA8;margin-bottom:4px;">${escapeHtml(t.cautionWaveTitle)}</div>
        ${renderCautionWaveSvg(report.cautionWave3Yr)}

        <div class="mg-rx-grid">
          ${report.cautionBoxes
            .map(
              (bx, idx) => `
            <div class="mg-rx-box">
              <div class="mg-rx-box-title">
                <svg width="12" height="12" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
                <span>0${idx + 1} · ${escapeHtml(bx.title)}</span>
                ${idx >= 1 ? renderLockTag(u, t) : ''}
              </div>
              <div class="mg-rx-box-body">
                ${idx === 0 || u ? escapeHtml(bx.body) : renderBlurOrClean(bx.body, u, t)}
              </div>
            </div>`
            )
            .join('')}

          <div class="mg-rx-box">
            <div class="mg-rx-box-title">
              <svg width="12" height="12" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
              <span>${escapeHtml(t.customRxTitle)}</span>
              ${renderLockTag(u, t)}
            </div>
            <div class="mg-rx-box-body">
              ${renderBlurOrClean(report.customQuestionRx, u, t)}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mg-ch-section">
      <span class="mg-sec-kicker">${escapeHtml(t.uspKicker)}</span>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.uspTitle)}</h3>
      <div class="mg-usp-grid">
        ${t.usps
          .map(
            (item) => `
          <div class="mg-usp-item">
            <svg width="20" height="20" viewBox="0 0 20 20" style="flex-shrink:0;margin-top:2px;"><use href="#mgIconCheck"></use></svg>
            <div>
              <div style="font-size:14px;font-weight:800;color:#F5DCA8;margin-bottom:4px;">${escapeHtml(item.title)}</div>
              <div style="font-size:12.5px;line-height:1.58;color:var(--mg-text-muted);">${escapeHtml(item.desc)}</div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="mg-ch-section">
      <span class="mg-sec-kicker">${escapeHtml(t.tocKicker)}</span>
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.tocTitle)}</h3>
      <div class="mg-toc-list">
        ${t.tocChapters
          .map(
            (ch) => `
          <div class="mg-toc-card">
            <div class="mg-toc-head">${escapeHtml(ch.head)}</div>
            <ul class="mg-toc-sublist">
              ${ch.items.map((sub, sIdx) => `<li>0${sIdx + 1} · ${escapeHtml(sub)}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="mg-ch-section">
      <h3 class="mg-gold-title mg-ch-title">${escapeHtml(t.faqTitle)}</h3>
      <div class="mg-faq-list" id="resultFaqList">
        ${t.faqs
          .map(
            (f, fIdx) => `
          <div class="mg-faq-item" data-faq="${fIdx}">
            <button type="button" class="mg-faq-q">
              <span>Q. ${escapeHtml(f.q)}</span>
              <span class="mg-faq-toggle-sign">${fIdx === 0 ? '-' : '+'}</span>
            </button>
            <div class="mg-faq-a" ${fIdx === 0 ? '' : 'hidden'}>${escapeHtml(f.a)}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="mg-ch-section">
      <div class="mg-reviews-header">
        <div class="mg-reviews-title-row">
          <h3 class="mg-gold-title mg-sec-h2">${escapeHtml(t.reviewsTitle)}</h3>
          <div class="mg-stars-inline">
            <svg width="13" height="13" viewBox="0 0 20 20"><use href="#mgIconStar"></use></svg>
            <svg width="13" height="13" viewBox="0 0 20 20"><use href="#mgIconStar"></use></svg>
            <svg width="13" height="13" viewBox="0 0 20 20"><use href="#mgIconStar"></use></svg>
            <svg width="13" height="13" viewBox="0 0 20 20"><use href="#mgIconStar"></use></svg>
            <svg width="13" height="13" viewBox="0 0 20 20"><use href="#mgIconStar"></use></svg>
          </div>
        </div>
        <span class="mg-verified-pill">${escapeHtml(t.reviewsVerified)}</span>
      </div>
      <div class="mg-review-list" id="resultReviewList"></div>
      <div class="mg-pagination-row">
        <button type="button" class="mg-page-btn" id="btnResRevPrev" aria-label="Previous">
          <svg width="15" height="15" viewBox="0 0 24 24"><use href="#mgIconBack"></use></svg>
        </button>
        <span class="mg-page-indicator" id="resRevPageIndicator">1 / 3</span>
        <button type="button" class="mg-page-btn is-next" id="btnResRevNext" aria-label="Next">
          <svg width="15" height="15" viewBox="0 0 24 24"><use href="#mgIconBack"></use></svg>
        </button>
      </div>
    </div>
  `;

  // Wire Chapter 5 Passing Lovers 3D Carousel
  setup3DCarousel({
    sceneEl: document.getElementById('passingCarouselScene'),
    ringEl: document.getElementById('passingCarouselRing'),
    dotsEl: document.getElementById('passingCarouselDots'),
    count: 6,
    initialIdx: state.passingCarouselIdx,
    autoRotateMs: 0,
    onIndexChange: (idx) => { state.passingCarouselIdx = idx; },
  });

  // Wire FAQ Accordion
  root.querySelectorAll('#resultFaqList .mg-faq-item').forEach((item) => {
    item.querySelector('.mg-faq-q').addEventListener('click', () => {
      const ans = item.querySelector('.mg-faq-a');
      const sign = item.querySelector('.mg-faq-toggle-sign');
      const willOpen = ans.hidden;
      ans.hidden = !willOpen;
      sign.textContent = willOpen ? '-' : '+';
    });
  });

  // Wire Result Reviews Pagination
  const resList = document.getElementById('resultReviewList');
  const resInd = document.getElementById('resRevPageIndicator');
  renderPaginatedReviews(resList, resInd, state.resultRevPage);
  document.getElementById('btnResRevPrev').addEventListener('click', () => {
    state.resultRevPage = state.resultRevPage <= 1 ? 3 : state.resultRevPage - 1;
    renderPaginatedReviews(resList, resInd, state.resultRevPage);
  });
  document.getElementById('btnResRevNext').addEventListener('click', () => {
    state.resultRevPage = state.resultRevPage >= 3 ? 1 : state.resultRevPage + 1;
    renderPaginatedReviews(resList, resInd, state.resultRevPage);
  });

  // Wire locked elements click to trigger checkout
  if (!u) {
    root.querySelectorAll('[data-unlock-trigger="1"]').forEach((node) => {
      node.addEventListener('click', () => openMarriageCheckout());
    });
  }

  // Render Unlocked 6-Chapter Long-Form Dossier Reader when unlocked
  const dossierEl = document.getElementById('unlockedDossierRoot');
  const dockMeta = document.getElementById('resultDockMeta');
  const ctaLabel = document.getElementById('resultCtaLabel');

  if (u) {
    dossierEl.hidden = false;
    dossierEl.innerHTML = `
      <div class="mg-unlocked-banner">
        <svg width="18" height="18" viewBox="0 0 20 20"><use href="#mgIconCheck"></use></svg>
        <span>${escapeHtml(t.unlockedBanner)}</span>
      </div>
      ${report.fullChapters
        .map(
          (ch) => `
        <article class="mg-shimmer-card mg-dossier-chapter">
          <div class="mg-ch-badge">
            <svg width="11" height="11" viewBox="0 0 16 16"><use href="#mgIconDiamond"></use></svg>
            <span>${escapeHtml(ch.code)}</span>
          </div>
          <h3 class="mg-gold-title mg-ch-title" style="margin-bottom:6px;">${escapeHtml(ch.title)}</h3>
          ${ch.sections
            .map(
              (sec) => `
            <div class="mg-dossier-sub">
              <h4>${escapeHtml(sec.subtitle)}</h4>
              <p>${escapeHtml(sec.body)}</p>
            </div>`
            )
            .join('')}
        </article>`
        )
        .join('')}
    `;
    dockMeta.hidden = true;
    ctaLabel.textContent = t.ctaReadDossier;
  } else {
    dossierEl.hidden = true;
    dockMeta.hidden = false;
    document.getElementById('resultDockKicker').textContent = t.dockKicker;
    document.getElementById('resultDockPrice').textContent = t.dockPrice;
    ctaLabel.textContent = t.ctaUnlock;
  }

  bindGracefulImages(root);
}

/* ============================================================================
   9. GLOBAL PLATFORM CHECKOUT & 0.5S INSTANT AUTO-UNLOCK
   ============================================================================ */
function openMarriageCheckout() {
  if (state.unlocked) {
    const dossierEl = document.getElementById('unlockedDossierRoot');
    if (dossierEl) dossierEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const t = I18N[state.locale];
  const r = state.report || buildMarriageReport({ ...state.input, locale: state.locale });

  if (window.GlobalPlatform && typeof window.GlobalPlatform.openCheckout === 'function') {
    window.GlobalPlatform.openCheckout({
      botId: 'marriage-destiny',
      productCode: 'marriage-880039',
      customSubtotal: 33900,
      buyerName: r.profile.name,
      buyerEmail: r.profile.contact.includes('@') ? r.profile.contact : '',
      birthSummary: `${r.profile.solarDate.year}.${pad2(r.profile.solarDate.month)}.${pad2(r.profile.solarDate.day)} · ${r.iljuHanja}`,
      reportUrl: buildPreservedStageUrl('result', true),
      title: t.brandTitle,
      onUnlocked: (order) => unlockFullReport(order),
      onSuccess: (order) => unlockFullReport(order),
    });
    return;
  }

  renderChrome();
  document.getElementById('marriagePaywallBackdrop').hidden = false;
}

export function unlockFullReport(receipt = null) {
  state.unlocked = true;
  document.getElementById('marriagePaywallBackdrop').hidden = true;

  try {
    localStorage.setItem(STORAGE_UNLOCK, '1');
    localStorage.setItem('gp_unlocked_marriage-destiny', '1');
    const r = state.report || buildMarriageReport({ ...state.input, locale: state.locale });
    const vaultRaw = localStorage.getItem('yy_vault_readings');
    const vault = vaultRaw ? JSON.parse(vaultRaw) : [];
    const entry = {
      id: `marriage-880039-${Date.now()}`,
      botId: 'marriage-destiny',
      title: I18N[state.locale].brandTitle,
      name: r.profile.name,
      ilju: r.iljuTitle,
      optimalMarriageYearMonth: r.optimalMarriageYearMonth,
      locale: state.locale,
      receipt: receipt || { ts: new Date().toISOString() },
      url: buildPreservedStageUrl('result', true),
      thumb: '/assets/yongyong/marriage_couple_title.jpg',
      savedAt: new Date().toISOString(),
    };
    const filtered = Array.isArray(vault) ? vault.filter((x) => x.botId !== 'marriage-destiny') : [];
    filtered.unshift(entry);
    localStorage.setItem('yy_vault_readings', JSON.stringify(filtered.slice(0, 25)));
  } catch {}

  renderResultStage();
  try {
    window.history.replaceState({ stage: 'result', unlocked: true }, '', buildPreservedStageUrl('result', true));
  } catch {}

  setTimeout(() => {
    const dossierEl = document.getElementById('unlockedDossierRoot');
    if (dossierEl) dossierEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 120);
}

/* ============================================================================
   10. EVENT WIRING & INITIALIZATION
   ============================================================================ */
function bindEvents() {
  // GlobalPlatform Locale & Unlock Events
  const handleGpLocale = (e) => {
    const loc = e.detail?.locale || e.detail?.lang || e.detail;
    if (loc) setLocale(loc, { notifyPlatform: false });
  };
  window.addEventListener('gp:locale-changed', handleGpLocale);
  window.addEventListener('gp:locale-change', handleGpLocale);
  window.addEventListener('gp-locale-change', handleGpLocale);

  if (window.GlobalPlatform?.onLocaleChange) {
    window.GlobalPlatform.onLocaleChange((loc) => setLocale(loc, { notifyPlatform: false }));
  } else {
    window.addEventListener('DOMContentLoaded', () => {
      window.GlobalPlatform?.onLocaleChange?.((loc) => setLocale(loc, { notifyPlatform: false }));
    });
  }

  window.addEventListener('gp:unlocked', (e) => {
    const bId = String(e.detail?.botId || '');
    if (!bId || bId === 'marriage-destiny' || bId === '880039') {
      unlockFullReport(e.detail);
    }
  });

  // Top Back Button
  document.getElementById('btnTopBack').addEventListener('click', () => {
    if (state.stage === 'form') {
      if (state.formStep > 1) {
        state.formStep -= 1;
        renderFormStep();
      } else {
        navigateToStage('intro');
      }
    } else if (state.stage === 'result') {
      navigateToStage('intro');
    } else {
      window.location.href = state.locale && state.locale !== 'ko' ? `/?lang=${encodeURIComponent(state.locale)}` : '/';
    }
  });

  // Top Edit Profile Pill on Result
  document.getElementById('btnEditProfile').addEventListener('click', () => {
    state.formStep = 1;
    navigateToStage('form');
  });

  // Intro Reviews Pagination
  document.getElementById('btnIntroRevPrev').addEventListener('click', () => {
    state.introRevPage = state.introRevPage <= 1 ? 3 : state.introRevPage - 1;
    renderPaginatedReviews(
      document.getElementById('introReviewList'),
      document.getElementById('introRevPageIndicator'),
      state.introRevPage
    );
  });
  document.getElementById('btnIntroRevNext').addEventListener('click', () => {
    state.introRevPage = state.introRevPage >= 3 ? 1 : state.introRevPage + 1;
    renderPaginatedReviews(
      document.getElementById('introReviewList'),
      document.getElementById('introRevPageIndicator'),
      state.introRevPage
    );
  });

  // Intro Primary CTA
  document.getElementById('btnStartForm').addEventListener('click', () => {
    state.formStep = 1;
    navigateToStage('form');
  });

  // Wizard Prev / Next
  document.getElementById('btnFormPrev').addEventListener('click', () => {
    if (state.formStep > 1) {
      state.formStep -= 1;
      renderFormStep();
    } else {
      navigateToStage('intro');
    }
  });

  document.getElementById('btnFormNext').addEventListener('click', () => {
    if (!validateAndCommitStep()) return;
    if (state.formStep < 6) {
      state.formStep += 1;
      renderFormStep();
    } else {
      navigateToStage('loading', { push: false });
    }
  });

  // Result Bottom Sticky Unlock CTA
  document.getElementById('btnOpenMarriageCheckout').addEventListener('click', () => {
    openMarriageCheckout();
  });

  // Fallback Paywall Sheet Controls
  document.getElementById('btnCloseMarriageSheet').addEventListener('click', () => {
    document.getElementById('marriagePaywallBackdrop').hidden = true;
  });
  document.getElementById('marriagePaywallBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'marriagePaywallBackdrop') {
      document.getElementById('marriagePaywallBackdrop').hidden = true;
    }
  });
  document.querySelectorAll('#mgPwTierStack .mg-tier-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      state.selectedTier = opt.dataset.pkg;
      document.querySelectorAll('#mgPwTierStack .mg-tier-option').forEach((c) => {
        c.classList.toggle('is-selected', c.dataset.pkg === state.selectedTier);
      });
    });
  });
  document.getElementById('btnFallbackInstantUnlock').addEventListener('click', () => {
    unlockFullReport({ source: 'fallback-sheet', tier: state.selectedTier });
  });

  // Browser Back / Forward Popstate
  window.addEventListener('popstate', () => {
    navigateToStage(detectStageFromUrl(), { push: false });
  });
}

function init() {
  loadInitialProfile();
  const initLoc = detectInitialLocale();
  state.locale = initLoc;
  document.documentElement.lang = initLoc;
  document.body.dataset.locale = initLoc;

  const sampleNames = ['김서윤', 'Emma', 'Nadia', 'Aisyah', '美咲'];
  if (sampleNames.includes(state.input.name)) {
    state.input.name = initLoc === 'en' ? 'Emma' : initLoc === 'id' ? 'Nadia' : initLoc === 'ja' ? '美咲' : '김서윤';
  }

  bindEvents();
  const startStage = detectStageFromUrl();
  navigateToStage(startStage, { push: false });
}

window.MarriageApp = {
  setLocale,
  navigateToStage,
  unlockFullReport,
  getState: () => state,
};

init();
