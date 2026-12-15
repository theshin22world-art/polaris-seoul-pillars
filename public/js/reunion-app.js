// 나를 지키는 재회사주 (Guardian Reunion Saju · Bot 880063 & /reunion)
// Interactive 4-Stage Clinic Funnel Controller (intro, 8-step form, handwriting clipboard loading, result + 6-chapter prescription)

import { buildReunionReport } from '/src/reunion-engine.mjs';

/* ============================================================================
   1. MULTI-LOCALE UI DICTIONARY (KO · EN · MS · JA)
   ============================================================================ */
const UI_I18N = {
  ko: {
    brandTitle: '나를 지키는 재회사주',
    reenterBtn: '생년월일 다시 입력',
    badgeCategory: '재회사주',
    introTitle: '나를 지키는 재회사주',
    introSubtitle: '끊긴 줄 알았던 인연의 끈',
    introWhisper: '“잠 못 자고 휴대폰만 뒤적이느라 많이 지쳤지?<br/>그 사람 사주 속 남은 미련부터 연락이 열리는 날까지,<br/>네가 더 상처받지 않도록 내가 정확히 짚어 줄게.”',
    introClinicCaption: '심야 명리 클리닉 · 2인 실제 만세력 정밀 대조',
    feat1Title: '그 사람 일간·배우자궁 속마음 온도계',
    feat1Desc: '겉으로 차가운 척해도 명식의 일간과 일지는 거짓말을 못 해. 정리·무심·미련·그리움·재회 희망 5단계로 지금 남은 온도를 정확히 측정해.',
    feat2Title: '향후 90일 천문 궤도로 찾는 재회 골든타임 5일',
    feat2Desc: '막연한 기다림 대신, 일진과 월운이 상대의 배우자궁과 합(合)을 이루며 방어벽이 가장 약해지는 결정적 닷새와 첫 연락 한 줄을 처방해.',
    feat3Title: '다시 만나도 같은 상처를 반복하지 않는 충·합 해독',
    feat3Desc: '두 사람의 8글자가 어디서 끌리고(合) 어디서 부딪히는지(沖) 선으로 연결해 보여주고, 재회 vs 새 인연 중 나를 지키는 최선의 선택까지 안내해.',
    reviewsTitle: '먼저 처방전을 받은 분들의 기록',
    reviewsBadge: '실제 2인 명식 분석',
    reviews: [
      { name: '정*아 님', ilju: '임술일주', date: '2026.12.14', text: '차단당한 상태라 반포기였는데 처방전에 나온 골든타임 셋째 날 밤에 진짜로 차단이 풀리고 먼저 안부 카톡이 왔어요. 소름 돋았습니다.' },
      { name: '김*연 님', ilju: '정묘일주', date: '2026.12.14', text: '그 사람 일간이 경금이라 자존심 때문에 명분이 필요하다는 문장이 너무 정확했어요. 알려준 첫 연락 한 줄 그대로 보냈더니 10분 만에 답장 왔어요.' },
      { name: '박*현 님', ilju: '갑자일주', date: '2026.12.13', text: '무조건 잡으라는 뻔한 말이 아니라 둘의 사주에서 어디가 충(沖)인지, 새 인연은 언제 오는지까지 짚어줘서 제 마음을 지킬 수 있었습니다.' },
    ],
    introCta: '재회 가능성 진단 시작하기',
    prevBtn: '이전',
    nextBtn: '다음',
    submitFormBtn: '재회 가능성 진단 받기',
    female: '여자',
    male: '남자',
    solar: '양력',
    lunar: '음력',
    timeUnknown: '태어난 시간 모름',
    unknownTile: '모름',
    step1Q: '먼저, 네 이름을 알려줘',
    step1Sub: '처방전에 적힐 이름과 성별을 선택해 줘.',
    step1Ph: '서연',
    step2Q: (s) => `${s}, 네 생년월일은 언제야?`,
    step2Sub: '숫자 8자리를 입력하면 자동으로 점이 찍혀.',
    step3Q: '네가 태어난 시간도 알고 있어?',
    step3Sub: '모르면 아래 [태어난 시간 모름]을 눌러도 괜찮아.',
    step4Q: '마음에 남은 그 사람 이름은 뭐야?',
    step4Sub: '가명이나 애칭으로 적어도 사주 분석엔 문제없어.',
    step4Ph: '준호',
    step5Q: (p) => `${p}의 생년월일을 알려줘`,
    step5Sub: '양력·음력까지 맞춰 주면 배우자궁 정확도가 올라가.',
    step6Q: (p) => `${p}의 태어난 시간도 알아?`,
    step6Sub: '모르면 [태어난 시간 모름]을 선택해 줘. 삼주만으로도 정밀 대조가 가능해.',
    step7Q: (pWa) => `넌 ${pWa}\n현재 어떤 상태야?`,
    step7Sub: '지금 상황에 맞춰 행동 수칙과 첫 연락 처방이 달라져.',
    statusChoices: [
      { key: 'recent', label: '헤어진 지 얼마 안 됐어' },
      { key: 'still_talking', label: '헤어진 뒤에도 연락해' },
      { key: 'long_no_contact', label: '연락이 끊긴 지 오래됐어' },
      { key: 'blocked', label: '차단당했어' },
    ],
    step8Q: '처방전을 보관할 연락처를 남겨줘',
    step8Sub: '휴대폰 번호 또는 이메일을 입력하면 내 보관함과 연동돼.',
    step8Ph: '010-0000-0000 또는 이메일',
    errName: '이름을 한 글자 이상 입력해 줘.',
    errDate: '올바른 생년월일(예: 1998.05.15)을 입력해 줘.',
    errContact: '휴대폰 번호 또는 이메일을 입력해 줘.',
    loadTitle: '재회 처방전',
    loadLabels: ['이름', '상대', '인연의 끈', '골든타임', '재회 확률'],
    loadMsgs: [
      '두 사람의 사주 명식을 펼치고 있어요...',
      '배우자궁에 남은 미련의 온도를 재고 있어요...',
      '향후 90일 재회 골든타임 닷새를 찾고 있어요...',
      '나를 지키는 재회 처방전을 완성하고 있어요...',
    ],
    heroCouple: (sWa, p) => `${sWa} ${p}의`,
    heroProbLabel: '재회 확률',
    empathyLead: (sCall) => `${sCall}, 그동안 혼자 밤마다 속앓이 많이 했지.<br/>겉으로 보이는 차가움 뒤에 아직 끊어지지 않은 두 사람의 인연선이 분명하게 잡히고 있어.`,
    ch1Title: '두 사람의 만세력',
    ch1Sub: '너네 사주에 아직 남아 있는 인연의 흔적',
    manseKicker: '사주로 보는 두 사람',
    manseHeading: '두 사람의 명식',
    myChartLabel: '01 · 나의 명식',
    partnerChartLabel: '02 · 상대의 명식',
    rowLabelHeader: '구분',
    rowStem: '천간',
    rowBranch: '지지',
    calTitle: '재회 골든타임',
    calFootTitle: '이때를 놓치면 절대 안 돼',
    calFootBody: (p, trigHtml, nextHtml) =>
      `이 닷새 동안 ${p} 마음에 ${trigHtml} 기운이 들어오면서, 과거 인연을 그리워하게 돼. 이 시기를 그냥 흘려보내면 다음 기회는 ${nextHtml}개월 뒤에야 와.`,
    rulesLeadQuote: '보고 싶은 마음이 앞설수록, 한 번만 숨을 골라.<br/>지금은 마음을 쏟기보다<br/>네 페이스를 되찾을 때야.',
    ruleBadge: '재회 행동 수칙',
    ch5Eyebrow: 'CHAPTER 05',
    ch5Title: '재회 개운법',
    ch5Sub: '정체된 이별 기운을 걷어내고 흐름을 바꾸는 처방',
    rxYongsin: '나의 수호 용신',
    rxTime: '연락 최적 시간대',
    rxColor: '개운 컬러 · 무드',
    rxDir: '기운이 트이는 방향',
    rxClear: '가장 먼저 비워야 할 이별 탁기',
    rxScriptLbl: '상대 일간 맞춤 첫 연락 1줄 처방',
    copyBtn: '첫 연락 문장 복사하기',
    copiedBtn: '복사 완료 ♥',
    threadBubble: (p) => `${p} 마음만큼,<br/>네 마음도 소중하니까`,
    collisionLead: '같은 상처를 반복하지 않으려면',
    matrixTitle: '둘의 사주에서 부딪히는 자리',
    hapCount: (n) => `끌림(合) ${n}곳`,
    chungCount: (m) => `부딪힘(沖) ${m}곳`,
    newLoveBubble1: '다시 만나는 게<br/>정말 최선일까?',
    newLoveBubble2: '너와 잘 맞는 새 인연도<br/>이미 보여.',
    timerLabel: '할인 종료까지',
    ctaUnlock: '재회 처방전 받기',
    ctaJumpUnlocked: '전체 6챕터 처방전 읽기',
    vaultBanner: '✓ 모든 블러 해제 완료 · 내 보관함에 영구 저장됨',
    pwBadge: '심야 명리 클리닉 정밀 처방전',
    pwTitle: '나를 지키는 재회사주 전체 처방전 열기',
    pwDesc: '블러 처리된 골든타임 정확한 날짜·첫 연락 한 줄·행동 수칙과 6개 챕터 정밀 처방전이 즉시 공개됩니다.',
    pwSingleName: '나를 지키는 재회사주 단품',
    pwSingleSub: '2인 교차 명식 + 골든타임 달력 + 6챕터 처방전',
    pwSingleOrig: '58,000원',
    pwSingleNow: '33,900원',
    pwBundleName: '재회사주 + 새 인연 정밀 궁합 패키지',
    pwBundleSub: '재회 처방전 + 다가올 새 인연 시기 풀 리포트 포함',
    pwBundleOrig: '96,000원',
    pwBundleNow: '52,900원',
    pwBtnSingle: '33,900원 결제하고 처방전 즉시 열람하기',
    pwBtnBundle: '52,900원 패키지 결제하고 즉시 열람하기',
    pwNote: '결제 즉시 모든 블러가 해제되며 내 보관함에 영구 저장됩니다.',
  },

  en: {
    brandTitle: 'Guardian Reunion Saju',
    reenterBtn: 'Edit Birthdates',
    badgeCategory: 'Reunion Saju',
    introTitle: 'Guardian Reunion Saju',
    introSubtitle: 'The Red Thread You Thought Was Broken',
    introWhisper: '“Exhausted from sleepless nights checking your phone?<br/>From the exact warmth left in their Spouse Palace to your 5-day Golden Window,<br/>I will read both charts honestly so your heart stays protected.”',
    introClinicCaption: 'Midnight Myeongri Clinic · Astronomical 2-Chart Cross-Analysis',
    feat1Title: '5-Stage Ex Heart Thermometer',
    feat1Desc: 'Even behind a cold exterior, their Day Master and Spouse Palace reveal whether they sit in Moving On, Guarded, Lingering, Deep Longing, or Hoping to Reunite.',
    feat2Title: '90-Day Transit Scan: Your 5-Day Golden Window',
    feat2Desc: 'Pinpoints the exact 5 consecutive days when solar-lunar transits unlock their Day Pillar, plus the exact one-line message to send.',
    feat3Title: 'Cross-Pillar Attraction (合) & Clash (沖) Detox',
    feat3Desc: 'Maps every harmonic lock and friction clash across all 8 characters so you never repeat the same wound, or know when new love is better.',
    reviewsTitle: 'Verified Reader Notes',
    reviewsBadge: '2-Person Astronomical Chart',
    reviews: [
      { name: 'E*ma', ilju: 'Ren-Xu Day Pillar', date: '2026.12.14', text: 'I was blocked and ready to give up, yet right inside the 5-day Golden Window my ex unblocked and replied to the low-pressure opener.' },
      { name: 'C*aire', ilju: 'Ding-Mao Day Pillar', date: '2026.12.14', text: 'Reading that a Gyeong-Metal Day Master needs a practical pretext instead of an emotional paragraph explained every single silence.' },
      { name: 'M*ya', ilju: 'Jia-Zi Day Pillar', date: '2026.12.13', text: 'Seeing the exact branch clashes between our Month and Day pillars gave me peace and concrete rules for not losing myself again.' },
    ],
    introCta: 'Start Reunion Diagnosis',
    prevBtn: 'Back',
    nextBtn: 'Next',
    submitFormBtn: 'Reveal Reunion Diagnosis',
    female: 'Female',
    male: 'Male',
    solar: 'Solar',
    lunar: 'Lunar',
    timeUnknown: 'Birth time unknown',
    unknownTile: 'Unknown',
    step1Q: 'First, tell me your name',
    step1Sub: 'Select your name and gender for the prescription chart.',
    step1Ph: 'Minji',
    step2Q: (s) => `${s}, what is your date of birth?`,
    step2Sub: 'Type 8 digits (YYYY.MM.DD) and choose Solar or Lunar.',
    step3Q: 'Do you know your time of birth?',
    step3Sub: '24-hour format (e.g. 14 : 30), or tap Birth time unknown.',
    step4Q: 'What is the name of the person on your mind?',
    step4Sub: 'A first name or nickname works perfectly.',
    step4Ph: 'Junho',
    step5Q: (p) => `What is ${p}'s date of birth?`,
    step5Sub: 'Used to calculate their exact Day Master & Spouse Palace.',
    step6Q: (p) => `Do you know ${p}'s birth time?`,
    step6Sub: 'Tap Birth time unknown if unsure. 3-pillar cross-matching remains accurate.',
    step7Q: (_pWa, p) => `Where do things stand\nwith ${p} right now?`,
    step7Sub: 'Your action rules and first-text script adapt to this status.',
    statusChoices: [
      { key: 'recent', label: 'We broke up recently' },
      { key: 'still_talking', label: 'Broken up, but still in touch' },
      { key: 'long_no_contact', label: 'No contact for a long time' },
      { key: 'blocked', label: 'Currently blocked' },
    ],
    step8Q: 'Where should we save your prescription?',
    step8Sub: 'Enter your email or WhatsApp to link your permanent reading vault.',
    step8Ph: 'you@example.com',
    errName: 'Please enter a name.',
    errDate: 'Please enter a valid date (YYYY.MM.DD).',
    errContact: 'Please enter your email or contact handle.',
    loadTitle: 'Reunion Prescription',
    loadLabels: ['Your Name', 'Partner', 'Red Thread', 'Golden Window', 'Reunion Odds'],
    loadMsgs: [
      'Unfolding both Four-Pillar natal charts...',
      'Measuring emotional warmth inside their Spouse Palace...',
      'Scanning 90 days of transits for your 5-day Golden Window...',
      'Writing your personalized Reunion Prescription...',
    ],
    heroCouple: (_sWa, p, s) => `${s} & ${p}'s`,
    heroProbLabel: 'Reunion Probability',
    empathyLead: (sCall) => `${sCall}, you have carried so many quiet, sleepless nights alone.<br/>Beneath the distance on the surface, an unbroken thread between your two charts is still pulsing clearly.`,
    ch1Title: 'Two Natal Charts (Manse-ryeok)',
    ch1Sub: 'The karmic imprint still linking your Four Pillars',
    manseKicker: 'Two Souls in Four Pillars',
    manseHeading: 'Dual Natal Blueprint',
    myChartLabel: '01 · My Four Pillars',
    partnerChartLabel: '02 · Partner’s Four Pillars',
    rowLabelHeader: 'Layer',
    rowStem: 'Stem',
    rowBranch: 'Branch',
    calTitle: 'Reunion Golden Window',
    calFootTitle: 'Do Not Miss This 5-Day Opening',
    calFootBody: (p, trigHtml, nextHtml) =>
      `Across these five days, ${trigHtml} enters ${p}'s Spouse Palace and stirs deep nostalgia for past love. If this window passes untouched, the next comparable transit arrives in ${nextHtml} months.`,
    rulesLeadQuote: 'The stronger the urge to text, take one slow breath.<br/>Right now is not for pouring everything out.<br/>It is for reclaiming your calm gravity.',
    ruleBadge: 'Action Rule',
    ch5Eyebrow: 'CHAPTER 05',
    ch5Title: 'Five-Element Luck Rx',
    ch5Sub: 'Clearing stagnant breakup energy & timing your opener',
    rxYongsin: 'Guardian Element (Yongsin)',
    rxTime: 'Optimal Texting Window',
    rxColor: 'Lucky Color & Aura',
    rxDir: 'Favorable Direction',
    rxClear: 'Stagnant Item to Clear First',
    rxScriptLbl: '1-Line Opener Tailored to Their Day Master',
    copyBtn: 'Copy 1-Line Opener',
    copiedBtn: 'Copied ♥',
    threadBubble: (p) => `Just as much as ${p}'s heart,<br/>your own heart matters too.`,
    collisionLead: 'To Never Repeat the Same Wound',
    matrixTitle: 'Where Your Two Charts Lock & Clash',
    hapCount: (n) => `Attractions (合) ${n}`,
    chungCount: (m) => `Frictions (沖) ${m}`,
    newLoveBubble1: 'Is getting back together<br/>truly your best path?',
    newLoveBubble2: 'A restorative new bond<br/>is also visible in your chart.',
    timerLabel: 'Instant Access',
    globalPriceLbl: 'Full 6-Chapter Rx',
    globalPriceVal: '$17.90',
    ctaUnlock: 'Unlock Full Prescription · $17.90',
    ctaJumpUnlocked: 'Read Full 6-Chapter Prescription',
    vaultBanner: '✓ Full Prescription Unlocked · Saved to Your Reading Vault',
    pwBadge: 'Midnight Myeongri Clinic · Instant Access',
    pwTitle: 'Unlock Your Complete Reunion Prescription',
    pwDesc: 'Instantly unblur your exact 5-day Golden Window dates, Day-Master opener script, action rules, and all 6 in-depth chapters.',
    pwSingleName: 'Guardian Reunion Saju (Complete 6-Chapter Rx)',
    pwSingleSub: 'Dual Chart Matrix + Golden Calendar + 1-Line Opener + 6 Chapters',
    pwSingleOrig: '$29.00',
    pwSingleNow: '$17.90',
    pwBundleName: 'Reunion Saju + Upcoming New Love Bundle',
    pwBundleSub: 'Includes Full Reunion Rx + 2027 Romantic Destiny Forecast',
    pwBundleOrig: '$48.00',
    pwBundleNow: '$26.90',
    pwBtnSingle: 'Unlock Complete Prescription · $17.90',
    pwBtnBundle: 'Unlock Complete Bundle · $26.90',
    pwNote: 'Instant on-screen access immediately after checkout. No hidden subscription.',
  },

  id: {
    brandTitle: 'Saju Balikan & Isi Hati Mantan',
    reenterBtn: 'Ubah Tanggal Lahir',
    badgeCategory: 'Saju Balikan',
    introTitle: 'Saju Balikan & Isi Hati Mantan',
    introSubtitle: 'Benang Merah yang Dikira Sudah Putus',
    introWhisper: '“Capek begadang tiap malam cuma buat lihat layar HP sendirian?<br/>Dari suhu rindu yang masih tersisa di Saju dia sampai 5 hari Golden Window,<br/>aku bakal baca jujur kedua tanggal lahir kalian supaya hatimu nggak makin terluka.”',
    introClinicCaption: 'Klinik Saju Tengah Malam · Analisis Silang 2 Tanggal Lahir',
    feat1Title: 'Termometer Rindu 5 Tahap di Hati Mantan',
    feat1Desc: 'Walau sikapnya kelihatan dingin di luar, Pilar Hari dan Istana Pasangannya mengungkap apakah hatinya sedang Mulai Move On, Dingin di Permukaan, Masih Gagal Move On, Kangen Berat, atau Diam-diam Pengen Balikan.',
    feat2Title: 'Scan Transit 90 Hari: 5 Hari Golden Window',
    feat2Desc: 'Menemukan 5 hari berturut-turut saat transit harian membuka pertahanan Istana Pasangan si dia, lengkap dengan contoh chat pembuka 1 kalimat.',
    feat3Title: 'Penawar Tarikan (合) & Benturan (沖) 8 Pilar',
    feat3Desc: 'Memetakan titik kecocokan dan gesekan dari 8 karakter Saju kalian berdua supaya luka lama tidak terulang lagi.',
    reviewsTitle: 'Cerita Pembaca yang Sudah Membuka Resep',
    reviewsBadge: 'Analisis Silang 2 Saju',
    reviews: [
      { name: 'N*dia', ilju: 'Pilar Hari Ren-Xu', date: '2026.12.14', text: 'WA aku sempat diblokir dan hampir nyerah, tapi tepat malam ke-3 Golden Window di hasil Saju ini, blokirannya dibuka dan dia chat duluan nanya kabar.' },
      { name: 'R*nia', ilju: 'Pilar Hari Ding-Mao', date: '2026.12.14', text: 'Penjelasan kalau mantan berelemen Logam butuh alasan praktis dan bukan chat curhat panjang beneran kena banget sama sifat aslinya.' },
      { name: 'T*sya', ilju: 'Pilar Hari Jia-Zi', date: '2026.12.13', text: 'Melihat titik benturan di antara dua Saju kami bikin hati jauh lebih tenang dan tahu batasan jelas buat jaga harga diri sendiri.' },
    ],
    introCta: 'Mulai Cek Peluang Balikan Sekarang',
    prevBtn: 'Kembali',
    nextBtn: 'Lanjut',
    submitFormBtn: 'Lihat Hasil & Resep Balikan',
    female: 'Perempuan',
    male: 'Laki-laki',
    solar: 'Masehi',
    lunar: 'Imlek',
    timeUnknown: 'Tidak tahu jam lahir',
    unknownTile: 'Tidak Tahu',
    step1Q: 'Pertama, siapa nama panggilanmu?',
    step1Sub: 'Pilih nama dan jenis kelaminmu untuk lembar analisis Saju.',
    step1Ph: 'Nadia',
    step2Q: (s) => `${s}, berapa tanggal lahirmu?`,
    step2Sub: 'Ketik 8 angka (YYYY.MM.DD) dan pilih kalender Masehi atau Imlek.',
    step3Q: 'Apakah kamu tahu jam lahirmu?',
    step3Sub: 'Format 24 jam (mis. 14 : 30), atau pilih Tidak tahu jam lahir.',
    step4Q: 'Siapa nama mantan atau dia yang masih di hatimu?',
    step4Sub: 'Nama panggilan atau inisial singkat juga bisa.',
    step4Ph: 'Dimas',
    step5Q: (p) => `Berapa tanggal lahir ${p}?`,
    step5Sub: 'Untuk menghitung Pilar Hari dan Istana Pasangan dia secara akurat.',
    step6Q: (p) => `Apakah kamu tahu jam lahir ${p}?`,
    step6Sub: 'Pilih Tidak tahu jam lahir jika ragu, analisis 3 pilar tetap akurat.',
    step7Q: (_pWa, p) => `Bagaimana kondisi hubunganmu\ndengan ${p} saat ini?`,
    step7Sub: 'Aturan sikap dan kalimat chat pertama disesuaikan dengan kondisi ini.',
    statusChoices: [
      { key: 'recent', label: 'Baru saja putus' },
      { key: 'still_talking', label: 'Sudah putus, tapi masih kadang chat' },
      { key: 'long_no_contact', label: 'Sudah lama lost contact' },
      { key: 'blocked', label: 'Sedang diblokir (Blocked)' },
    ],
    step8Q: 'Ke mana hasil lengkapmu harus disimpan?',
    step8Sub: 'Masukkan email atau nomor WhatsApp agar laporan tersimpan permanen di Brankas.',
    step8Ph: 'email@kamu.com / WhatsApp',
    errName: 'Mohon isi nama panggilan terlebih dahulu.',
    errDate: 'Mohon isi tanggal lahir yang valid (YYYY.MM.DD).',
    errContact: 'Mohon isi email atau nomor WhatsApp kamu.',
    loadTitle: 'Resep Saju Balikan',
    loadLabels: ['Nama Kamu', 'Si Dia', 'Benang Merah', 'Waktu Emas', 'Peluang'],
    loadMsgs: [
      'Membuka kedua bagan Empat Pilar Saju...',
      'Mengukur suhu rindu di Istana Pasangan dia...',
      'Memindai transit 90 hari untuk 5 hari Golden Window...',
      'Menyusun resep Saju Balikan khusus untukmu...',
    ],
    heroCouple: (_sWa, p, s) => `${s} & ${p}`,
    heroProbLabel: 'Persentase Peluang Balikan',
    empathyLead: (sCall) => `${sCall}, pasti berat menahan kangen sendirian setiap malam.<br/>Di balik sikap dinginnya di permukaan, benang merah di antara dua Saju kalian sebenarnya masih terhubung jelas.`,
    ch1Title: 'Bagan Empat Pilar Dua Hati',
    ch1Sub: 'Jejak jodoh yang masih aktif di antara tanggal lahir kalian',
    manseKicker: 'Dua Tanggal Lahir dalam Empat Pilar',
    manseHeading: 'Perbandingan Saju Berpasangan',
    myChartLabel: '01 · Saju Saya',
    partnerChartLabel: '02 · Saju Si Dia',
    rowLabelHeader: 'Bagian',
    rowStem: 'Langit',
    rowBranch: 'Bumi',
    calTitle: 'Golden Window Balikan',
    calFootTitle: 'Jangan Lewatkan 5 Hari Emas Ini',
    calFootBody: (p, trigHtml, nextHtml) =>
      `Selama 5 hari ini, energi ${trigHtml} menyentuh Istana Pasangan ${p} dan membangkitkan rasa kangen kuat pada kenangan bersama. Jika terlewat, jendela berikutnya baru terbuka ${nextHtml} bulan lagi.`,
    rulesLeadQuote: 'Semakin gatal ingin chat duluan, tarik napas pelan-pelan.<br/>Sekarang bukan waktunya menumpahkan semua emosi,<br/>melainkan waktunya mengembalikan daya tarik dan ketenanganmu.',
    ruleBadge: 'Aturan Sikap Wajib',
    ch5Eyebrow: 'CHAPTER 05',
    ch5Title: 'Resep Hoki Lima Elemen',
    ch5Sub: 'Membersihkan energi macet & memilih jam terbaik kirim chat pertama',
    rxYongsin: 'Elemen Pelindung (Yongsin)',
    rxTime: 'Jam Terbaik Kirim Chat',
    rxColor: 'Warna & Vibe Pembawa Hoki',
    rxDir: 'Arah Pembuka Energi',
    rxClear: 'Barang Lama yang Perlu Dibereskan',
    rxScriptLbl: 'Kalimat Chat Pembuka 1 Baris Sesuai Pilar Hari Dia',
    copyBtn: 'Salin Kalimat Chat',
    copiedBtn: 'Tersalin ♥',
    threadBubble: (p) => `Sepenting apa pun perasaan ${p},<br/>hatimu sendiri tetap jauh lebih berharga.`,
    collisionLead: 'Supaya Luka yang Sama Tidak Terulang',
    matrixTitle: 'Titik Tarikan & Benturan Dua Saju',
    hapCount: (n) => `Tarikan (合) ${n}`,
    chungCount: (m) => `Benturan (沖) ${m}`,
    newLoveBubble1: 'Apakah balikan sama mantan<br/>benar-benar jalan terbaik?',
    newLoveBubble2: 'Jodoh baru yang jauh lebih cocok<br/>juga sudah terlihat di Sajumu.',
    timerLabel: 'Akses Instan',
    globalPriceLbl: 'Resep Lengkap 6 Bab',
    globalPriceVal: 'Rp 149.000',
    ctaUnlock: 'Buka Resep Lengkap · Rp 149.000',
    ctaJumpUnlocked: 'Baca Resep Lengkap 6 Bab',
    vaultBanner: '✓ Semua Blur Terbuka · Tersimpan Permanen di Brankas Bacaan',
    pwBadge: 'Klinik Saju Tengah Malam · Buka Instan 0,5 Detik',
    pwTitle: 'Buka Resep Lengkap Saju Balikan 6 Bab',
    pwDesc: 'Lihat tanggal pasti 5 hari Golden Window, kalimat chat pembuka, aturan sikap, dan seluruh 6 bab analisis mendalam sekarang juga.',
    pwSingleName: 'Saju Balikan & Isi Hati Mantan (Lengkap 6 Bab)',
    pwSingleSub: 'Matriks 2 Saju + Kalender Golden Window + Contoh Chat + 6 Bab',
    pwSingleOrig: 'Rp 249.000',
    pwSingleNow: 'Rp 149.000',
    pwBundleName: 'Paket Lengkap Balikan + Takdir Cinta & Jodoh 2027',
    pwBundleSub: 'Termasuk Resep Balikan Lengkap + Semua Bacaan Utama Platform',
    pwBundleOrig: 'Rp 449.000',
    pwBundleNow: 'Rp 219.000',
    pwBtnSingle: 'Buka Resep Lengkap · Rp 149.000',
    pwBtnBundle: 'Buka Paket Lengkap · Rp 219.000',
    pwNote: 'Langsung terbuka penuh di layar setelah pembayaran QRIS / E-Wallet / PayPal. Sekali bayar tanpa langganan.',
  },

  ja: {
    brandTitle: '私を守る復縁四柱推命',
    reenterBtn: '生年月日を再入力',
    badgeCategory: '復縁四柱推命',
    introTitle: '私を守る復縁四柱推命',
    introSubtitle: '切れたと思っていた紅縁の糸',
    introWhisper: '「眠れずにスマホばかり見つめて、たくさん疲れたよね。<br/>あの人の命式に残る未練の温度から、連絡の扉が開く5日間まで、<br/>あなたがこれ以上傷つかないよう正確に処方するね。」',
    introClinicCaption: '深夜命理クリニック · 二人の萬歳暦・精密交差鑑定',
    feat1Title: 'あの人の日干・配偶者宮「本音の温度計」',
    feat1Desc: '表向きは冷たく見えても日干と日支は嘘をつけません。整理・無心・未練・恋しさ・復縁希望の5段階で心に残る温度を測定します。',
    feat2Title: '今後90日の天文軌道から導く「復縁ゴールデンタイム5日間」',
    feat2Desc: '日辰と月運があの人の配偶者宮と「合」を結び、警戒心が最もほどける決定的な5日間と最初の一行メッセージを処方します。',
    feat3Title: 'やり直しても同じ傷を繰り返さない「冲・合」解毒処方',
    feat3Desc: '二人の八字がどこで惹かれ合い（合）、どこでぶつかるのか（沖）を線で可視化し、復縁か新しい恋かあなたを守る最終選択まで導きます。',
    reviewsTitle: '先に処方箋を受け取った方の記録',
    reviewsBadge: '2人命式・精密照合',
    reviews: [
      { name: '佐*美咲', ilju: '壬戌日柱', date: '2026.12.14', text: 'ブロックされて諦めかけていましたが、処方箋に出たゴールデンタイム3日目の夜に本当に解除されて相手から連絡が来ました。鳥肌が立ちました。' },
      { name: '高*結衣', ilju: '丁卯日柱', date: '2026.12.14', text: '相手が庚金の日干だから感情論ではなく自然な口実が必要という言葉が図星でした。処方された一行を送ったら10分で返信が来ました。' },
      { name: '田*葵', ilju: '甲子日柱', date: '2026.12.13', text: 'ただ復縁を煽るのではなく、二人の命式のどこが衝突しやすいか、新しいご縁がいつ来るかまで教えてくれて心が救われました。' },
    ],
    introCta: '復縁の可能性を診断する',
    prevBtn: '戻る',
    nextBtn: '次へ',
    submitFormBtn: '復縁処方箋を受け取る',
    female: '女性',
    male: '男性',
    solar: '陽暦',
    lunar: '旧暦',
    timeUnknown: '出生時間がわからない',
    unknownTile: '不明',
    step1Q: 'まずは、あなたの名前を教えて',
    step1Sub: '処方箋に記すお名前と性別を選んでね。',
    step1Ph: '美咲',
    step2Q: (s) => `${s}、あなたの生年月日は？`,
    step2Sub: '数字8桁を入力すると自動でドットが入ります。',
    step3Q: 'あなたの生まれた時間もわかる？',
    step3Sub: '不明な場合は［出生時間がわからない］を選んで大丈夫。',
    step4Q: '心に残っているあの人の名前は？',
    step4Sub: '下の名前やニックネームでも鑑定できます。',
    step4Ph: '蓮',
    step5Q: (p) => `${p}の生年月日を教えて`,
    step5Sub: '陽暦・旧暦を合わせると配偶者宮の精度が高まります。',
    step6Q: (p) => `${p}の生まれた時間もわかる？`,
    step6Sub: 'わからなければ［出生時間がわからない］を選んでね。三柱でも精密照合が可能です。',
    step7Q: (_pWa, p) => `今、${p}とは\nどんな状態？`,
    step7Sub: '現在の状況に合わせて行動ルールと最初の一行が変わります。',
    statusChoices: [
      { key: 'recent', label: '別れてからまだ日が浅い' },
      { key: 'still_talking', label: '別れた後も連絡は続いている' },
      { key: 'long_no_contact', label: '連絡が途絶えてから長い' },
      { key: 'blocked', label: 'ブロックされている' },
    ],
    step8Q: '処方箋を保管する連絡先を入力してね',
    step8Sub: 'メールアドレスを入力するとマイ保管庫に永久保存されます。',
    step8Ph: 'you@example.com',
    errName: 'お名前を入力してください。',
    errDate: '正しい生年月日（例: 1998.05.15）を入力してください。',
    errContact: 'メールアドレスまたは連絡先を入力してください。',
    loadTitle: '復縁処方箋',
    loadLabels: ['お名前', 'お相手', 'ご縁の糸', '好機', '復縁確率'],
    loadMsgs: [
      '二人の四柱推命の命式を広げています...',
      '配偶者宮に残る未練の温度を測っています...',
      '今後90日間から復縁ゴールデンタイムを探しています...',
      'あなたを守る復縁処方箋を書き上げています...',
    ],
    heroCouple: (_sWa, p, s) => `${s}と${p}の`,
    heroProbLabel: '復縁確率',
    empathyLead: (sCall) => `${sCall}、これまで夜ごとに一人でたくさん胸を痛めてきたね。<br/>冷たく見える態度の裏で、まだ切れていない二人の紅縁がはっきりと浮かび上がっているよ。`,
    ch1Title: '二人の萬歳暦（命式）',
    ch1Sub: '二人の四柱にまだ残っているご縁の痕跡',
    manseKicker: '四柱で見る二人',
    manseHeading: '二人の命式',
    myChartLabel: '01 · 私の命式',
    partnerChartLabel: '02 · お相手の命式',
    rowLabelHeader: '区分',
    rowStem: '天干',
    rowBranch: '地支',
    calTitle: '復縁ゴールデンタイム',
    calFootTitle: 'この5日間を絶対に逃さないで',
    calFootBody: (p, trigHtml, nextHtml) =>
      `この5日間、${p}の心に${trigHtml}の気が巡り、過去の縁を強く恋しがるようになります。この時期を逃すと次の好機は${nextHtml}ヶ月後になります。`,
    rulesLeadQuote: '会いたい気持ちが先走るほど、一度だけ深呼吸して。<br/>今は想いをぶつけるより、<br/>あなたのペースを取り戻すときだから。',
    ruleBadge: '復縁行動ルール',
    ch5Eyebrow: 'CHAPTER 05',
    ch5Title: '復縁開運法',
    ch5Sub: '停滞した別れの気を払い、流れを変える処方',
    rxYongsin: 'あなたの守護用神',
    rxTime: '連絡の最適時間帯',
    rxColor: '開運カラー・雰囲気',
    rxDir: '運気が開ける方角',
    rxClear: '最初に手放すべき停滞アイテム',
    rxScriptLbl: '相手の日干に合わせた初連絡1行処方',
    copyBtn: '最初の一行をコピーする',
    copiedBtn: 'コピー完了 ♥',
    threadBubble: (p) => `${p}の気持ちと同じくらい、<br/>あなたの心も大切だから`,
    collisionLead: '同じ傷を繰り返さないために',
    matrixTitle: '二人の命式で惹かれ・ぶつかる場所',
    hapCount: (n) => `引力(合) ${n}箇所`,
    chungCount: (m) => `衝突(沖) ${m}箇所`,
    newLoveBubble1: 'もう一度会うことが<br/>本当に最善かな？',
    newLoveBubble2: 'あなたに合う新しいご縁も<br/>すでに見えているよ。',
    timerLabel: '今すぐ閲覧可能',
    globalPriceLbl: '全6章・完全処方箋',
    globalPriceVal: '¥2,680',
    ctaUnlock: '復縁処方箋を受け取る · ¥2,680',
    ctaJumpUnlocked: '全6章の処方箋本文を読む ↓',
    vaultBanner: '✓ すべてのモザイク解除済 · マイ保管庫に永久保存されました',
    pwBadge: '深夜命理クリニック · 完全処方箋',
    pwTitle: '私を守る復縁四柱推命・全6章を開く',
    pwDesc: 'モザイクのかかったゴールデンタイムの正確な日付・最初の一行メッセージ・行動ルールと全6章の精密処方箋が即座に公開されます。',
    pwSingleName: '私を守る復縁四柱推命（単体・全6章）',
    pwSingleSub: '2人交差命式＋ゴールデンタイム暦＋初連絡1行＋全6章',
    pwSingleOrig: '¥4,400',
    pwSingleNow: '¥2,680',
    pwBundleName: '復縁四柱推命＋新しい良縁フルパッケージ',
    pwBundleSub: '復縁処方箋＋今後訪れる新しい恋の時期レポート込み',
    pwBundleOrig: '¥6,900',
    pwBundleNow: '¥3,980',
    pwBtnSingle: '¥2,680で処方箋を今すぐ開く',
    pwBtnBundle: '¥3,980でフルパッケージを今すぐ開く',
    pwNote: '決済完了後、画面上のすべてのモザイクが即座に解除され永久保存されます。',
  },
};

/* ============================================================================
   2. APPLICATION STATE, PERSISTENCE & URL ROUTING
   ============================================================================ */
const state = {
  locale: 'ko',
  stage: 'intro',
  formStep: 1,
  unlocked: false,
  selectedPkg: 'single',
  countdownSec: 14 * 60 + 52,
  countdownTimer: null,
  loadingToken: 0,
  input: {
    self: {
      name: '김민지',
      gender: 'female',
      year: 1998,
      month: 5,
      day: 15,
      hour: 14,
      minute: 30,
      birthTimeKnown: false,
      calendarType: 'solar',
    },
    partner: {
      name: '박준호',
      gender: 'male',
      year: 1996,
      month: 11,
      day: 22,
      hour: 19,
      minute: 0,
      birthTimeKnown: false,
      calendarType: 'solar',
    },
    breakupStatus: 'recent',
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
  const fromQuery = normalizeLocale(params.get('lang') || params.get('locale') || params.get('market'));
  if (fromQuery) return fromQuery;

  const fromGp = normalizeLocale(window.GlobalPlatform?.getLocale?.() || window.GlobalPlatform?.locale);
  if (fromGp) return fromGp;

  const fromStorage = normalizeLocale(
    localStorage.getItem('gp_locale') ||
    localStorage.getItem('yy_locale') ||
    localStorage.getItem('reunion_locale')
  );
  if (fromStorage) return fromStorage;

  return 'ko';
}

function loadSavedState() {
  try {
    const savedRaw = localStorage.getItem('reunion_last_session_880063');
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (parsed && parsed.self && parsed.partner) {
        state.input = {
          ...state.input,
          ...parsed,
          self: { ...state.input.self, ...parsed.self },
          partner: { ...state.input.partner, ...parsed.partner },
        };
      }
    } else {
      // Pre-fill self from yy_user_profile if available
      const yyRaw = localStorage.getItem('yy_user_profile');
      if (yyRaw) {
        const yy = JSON.parse(yyRaw);
        if (yy && yy.name) {
          state.input.self = {
            ...state.input.self,
            name: yy.name || state.input.self.name,
            gender: yy.gender === 'male' ? 'male' : 'female',
            year: Number(yy.year) || state.input.self.year,
            month: Number(yy.month) || state.input.self.month,
            day: Number(yy.day) || state.input.self.day,
            calendarType: yy.calendarType === 'lunar' ? 'lunar' : 'solar',
            birthTimeKnown: Boolean(yy.birthTimeKnown),
            hour: Number(yy.hour) || 12,
            minute: Number(yy.minute) || 0,
          };
        }
      }
    }

    // Optional URL query overrides for rapid testing (?sName=...&sBirth=1995.03.21&pName=...&pBirth=1993.08.14&status=blocked)
    const params = new URLSearchParams(window.location.search);
    if (params.get('sName')) state.input.self.name = params.get('sName');
    if (params.get('pName')) state.input.partner.name = params.get('pName');
    if (params.get('status')) state.input.breakupStatus = params.get('status');
    const parseDotDate = (raw, target) => {
      const m = String(raw || '').match(/^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})$/);
      if (m) {
        target.year = Number(m[1]);
        target.month = Number(m[2]);
        target.day = Number(m[3]);
      }
    };
    if (params.get('sBirth')) parseDotDate(params.get('sBirth'), state.input.self);
    if (params.get('pBirth')) parseDotDate(params.get('pBirth'), state.input.partner);
    if (params.get('sCal')) state.input.self.calendarType = params.get('sCal') === 'lunar' ? 'lunar' : 'solar';
    if (params.get('pCal')) state.input.partner.calendarType = params.get('pCal') === 'lunar' ? 'lunar' : 'solar';

    if (
      localStorage.getItem('reunion_unlocked_880063') === '1' ||
      window.GlobalPlatform?.isUnlocked?.('880063')
    ) {
      state.unlocked = true;
    }
  } catch {}
}

function saveSessionState() {
  try {
    localStorage.setItem('reunion_last_session_880063', JSON.stringify(state.input));
  } catch {}
}

function detectStageFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const stepParam = (params.get('step') || '').toLowerCase();
  if (stepParam === 'full') {
    state.unlocked = true;
    return 'result';
  }
  if (['intro', 'form', 'loading', 'result'].includes(stepParam)) {
    return stepParam;
  }
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('/form')) return 'form';
  if (path.endsWith('/loading')) return 'loading';
  if (path.endsWith('/result')) return 'result';
  return 'intro';
}

function buildUrlForStage(stage, isFull = false) {
  const path = window.location.pathname;
  const langSuffix = state.locale !== 'ko' ? `lang=${state.locale}` : '';
  if (path.startsWith('/bot/880063')) {
    const base = `/bot/880063/${stage}`;
    const q = [isFull ? 'step=full' : '', langSuffix].filter(Boolean).join('&');
    return q ? `${base}?${q}` : base;
  }
  const base = path.endsWith('.html') ? '/reunion.html' : '/reunion';
  const stepVal = isFull ? 'full' : stage;
  const q = [`step=${stepVal}`, langSuffix].filter(Boolean).join('&');
  return `${base}?${q}`;
}

function setLocale(nextLoc, { notifyPlatform = true } = {}) {
  const norm = normalizeLocale(nextLoc) || 'ko';
  const changed = state.locale !== norm;
  state.locale = norm;
  document.documentElement.lang = norm;
  document.body.dataset.locale = norm;

  try {
    localStorage.setItem('reunion_locale', norm);
    localStorage.setItem('gp_locale', norm);
  } catch {}

  document.querySelectorAll('#ruLocaleBar .ru-loc-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.loc === norm);
  });

  // Swap default Korean sample names smoothly when testing non-KO locales if still untouched defaults
  if (norm !== 'ko' && state.input.self.name === '김민지' && state.input.partner.name === '박준호') {
    if (norm === 'en') { state.input.self.name = 'Minji'; state.input.partner.name = 'Junho'; }
    if (norm === 'id') { state.input.self.name = 'Nadia'; state.input.partner.name = 'Dimas'; }
    if (norm === 'ja') { state.input.self.name = '美咲'; state.input.partner.name = '蓮'; }
  } else if (norm === 'ko' && ['Minji', 'Nadia', 'Aisyah', '美咲'].includes(state.input.self.name)) {
    state.input.self.name = '김민지';
    state.input.partner.name = '박준호';
  }

  renderStaticChrome();
  if (state.stage === 'intro') renderIntroStage();
  if (state.stage === 'form') renderFormStep();
  if (state.stage === 'result') renderResultStage();

  if (changed && notifyPlatform && window.GlobalPlatform?.setLocale) {
    try {
      window.GlobalPlatform.setLocale(norm);
    } catch {}
  }
}

function renderStaticChrome() {
  const t = UI_I18N[state.locale];
  const brandEl = document.getElementById('ruBrandTitle');
  if (brandEl) brandEl.textContent = t.brandTitle;

  const reenterBtn = document.getElementById('btnReenterCouple');
  if (reenterBtn) {
    reenterBtn.textContent = t.reenterBtn;
    reenterBtn.hidden = state.stage !== 'result';
  }

  // Update Paywall Sheet labels
  document.getElementById('pwSheetBadge').textContent = t.pwBadge;
  document.getElementById('pwSheetTitle').textContent = t.pwTitle;
  document.getElementById('pwSheetDesc').textContent = t.pwDesc;
  document.getElementById('pwSingleName').textContent = t.pwSingleName;
  document.getElementById('pwSingleSub').textContent = t.pwSingleSub;
  document.getElementById('pwSingleOrig').textContent = t.pwSingleOrig;
  document.getElementById('pwSingleNow').textContent = t.pwSingleNow;
  document.getElementById('pwBundleName').textContent = t.pwBundleName;
  document.getElementById('pwBundleSub').textContent = t.pwBundleSub;
  document.getElementById('pwBundleOrig').textContent = t.pwBundleOrig;
  document.getElementById('pwBundleNow').textContent = t.pwBundleNow;
  document.getElementById('pwConfirmBtnText').textContent =
    state.selectedPkg === 'bundle' ? t.pwBtnBundle : t.pwBtnSingle;
  document.getElementById('pwSheetNote').textContent = t.pwNote;
}

function navigateToStage(stage, { push = true, unlock = false } = {}) {
  if (unlock) state.unlocked = true;
  state.loadingToken += 1; // cancel any running loading loop
  state.stage = stage;

  document.querySelectorAll('.ru-stage').forEach((sec) => {
    sec.classList.toggle('is-active', sec.dataset.stage === stage);
  });

  renderStaticChrome();
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (push) {
    try {
      const nextUrl = buildUrlForStage(stage, state.unlocked && stage === 'result');
      window.history.pushState({ stage, unlocked: state.unlocked }, '', nextUrl);
    } catch {}
  }

  if (stage === 'intro') renderIntroStage();
  else if (stage === 'form') renderFormStep();
  else if (stage === 'loading') runLoadingClipboardSequence();
  else if (stage === 'result') renderResultStage();
}

/* ============================================================================
   3. STAGE 1: INTRO RENDERER
   ============================================================================ */
function renderIntroStage() {
  const t = UI_I18N[state.locale];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (t[k]) el.textContent = t[k];
  });
  const whisper = document.getElementById('introWhisperQuote');
  if (whisper) whisper.innerHTML = t.introWhisper;

  document.getElementById('introReviewsTitle').textContent = t.reviewsTitle;
  document.getElementById('introReviewsBadge').textContent = t.reviewsBadge;

  const listEl = document.getElementById('introReviewsList');
  if (listEl) {
    const avatars = [
      `<svg width="24" height="24" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="20" r="10" fill="#a8e6b8"/><circle cx="15" cy="18" r="1.5" fill="#18181b"/><circle cx="21" cy="18" r="1.5" fill="#18181b"/><path d="M15 23 Q18 25 21 23" stroke="#18181b" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,
      `<svg width="24" height="24" viewBox="0 0 36 36" aria-hidden="true"><circle cx="10" cy="15" r="3.8" fill="#c5946e"/><circle cx="26" cy="15" r="3.8" fill="#c5946e"/><circle cx="18" cy="19" r="10" fill="#d9ab84"/><ellipse cx="18" cy="21" rx="6.5" ry="5" fill="#f4dec9"/><circle cx="15" cy="18" r="1.5" fill="#18181b"/><circle cx="21" cy="18" r="1.5" fill="#18181b"/></svg>`,
      `<svg width="24" height="24" viewBox="0 0 36 36" aria-hidden="true"><circle cx="11" cy="12" r="3.6" fill="#f7c8c2"/><circle cx="25" cy="12" r="3.6" fill="#f7c8c2"/><circle cx="18" cy="20" r="10.2" fill="#ffd9d4"/><ellipse cx="18" cy="22.2" rx="4.4" ry="3" fill="#f4a9a0"/><circle cx="14.5" cy="18.2" r="1.5" fill="#18181b"/><circle cx="21.5" cy="18.2" r="1.5" fill="#18181b"/></svg>`,
    ];
    const starSvg = `<svg width="15" height="15" viewBox="0 0 20 20" fill="#FACC15" aria-hidden="true"><path d="M10 1.6L12.45 6.85L18.2 7.55L13.95 11.5L15.08 17.2L10 14.38L4.92 17.2L6.05 11.5L1.8 7.55L7.55 6.85L10 1.6Z"/></svg>`;
    listEl.innerHTML = t.reviews
      .map(
        (rv, idx) => `
        <article class="ru-review-item">
          <div class="ru-review-top">
            <div class="ru-review-user">
              <span class="ru-review-avatar">${avatars[idx % avatars.length]}</span>
              <div>
                <div class="ru-review-author">${escapeHtml(rv.name)}</div>
                <div class="ru-review-ilju">${escapeHtml(rv.ilju)}</div>
              </div>
            </div>
            <div class="ru-review-right">
              <div class="ru-review-score">${starSvg}<span>5.0</span></div>
              <div class="ru-review-date">${escapeHtml(rv.date)}</div>
            </div>
          </div>
          <p class="ru-review-text">${escapeHtml(rv.text)}</p>
        </article>`
      )
      .join('');
  }
}

/* ============================================================================
   4. STAGE 2: 8-STEP NURSE CONSULTATION WIZARD
   ============================================================================ */
function formatAutoDotDate(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}.${digits.slice(4)}`;
  return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
}

function shortCallName(rawName) {
  const s = String(rawName || '').trim();
  if (/^[가-힣]{3}$/.test(s)) return s.slice(1);
  return s || '너';
}

function koreanWithWa(name) {
  const s = shortCallName(name);
  const code = s.charCodeAt(s.length - 1);
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0 ? `${s}과` : `${s}와`;
  }
  return s;
}

function renderFormStep() {
  const t = UI_I18N[state.locale];
  const step = state.formStep;
  document.getElementById('formStepBadge').textContent = `${step} / 8`;
  const errEl = document.getElementById('formErrorMsg');
  errEl.hidden = true;
  errEl.textContent = '';

  const prevBtn = document.getElementById('btnFormPrev');
  const nextBtn = document.getElementById('btnFormNext');
  prevBtn.textContent = t.prevBtn;
  prevBtn.style.display = step === 1 ? 'none' : 'inline-block';
  nextBtn.textContent = step === 8 ? t.submitFormBtn : t.nextBtn;

  const qEl = document.getElementById('formQuestionTitle');
  const subEl = document.getElementById('formQuestionSub');
  const bodyEl = document.getElementById('formStepBody');

  const sShort = shortCallName(state.input.self.name);
  const pShort = shortCallName(state.input.partner.name);
  const pWa = koreanWithWa(state.input.partner.name);

  if (step === 1) {
    qEl.textContent = t.step1Q;
    subEl.textContent = t.step1Sub;
    bodyEl.innerHTML = `
      <input type="text" class="ru-line-input" id="inpSelfName" maxlength="24"
        value="${escapeHtml(state.input.self.name)}" placeholder="${escapeHtml(t.step1Ph)}" />
      <div class="ru-two-grid">
        <button type="button" class="ru-choice-box ${state.input.self.gender === 'female' ? 'is-selected' : ''}" data-gender="female">${escapeHtml(t.female)}</button>
        <button type="button" class="ru-choice-box ${state.input.self.gender === 'male' ? 'is-selected' : ''}" data-gender="male">${escapeHtml(t.male)}</button>
      </div>
    `;
    bodyEl.querySelectorAll('[data-gender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.input.self.gender = btn.dataset.gender;
        state.input.partner.gender = btn.dataset.gender === 'female' ? 'male' : 'female';
        renderFormStep();
      });
    });
  } else if (step === 2) {
    qEl.textContent = t.step2Q(sShort);
    subEl.textContent = t.step2Sub;
    const val = `${state.input.self.year}.${pad2(state.input.self.month)}.${pad2(state.input.self.day)}`;
    bodyEl.innerHTML = `
      <input type="tel" inputmode="numeric" class="ru-line-input" id="inpSelfBirth" maxlength="10"
        value="${escapeHtml(val)}" placeholder="1998.05.15" />
      <div class="ru-two-grid">
        <button type="button" class="ru-choice-box ${state.input.self.calendarType === 'solar' ? 'is-selected' : ''}" data-cal="solar">${escapeHtml(t.solar)}</button>
        <button type="button" class="ru-choice-box ${state.input.self.calendarType === 'lunar' ? 'is-selected' : ''}" data-cal="lunar">${escapeHtml(t.lunar)}</button>
      </div>
    `;
    const inp = document.getElementById('inpSelfBirth');
    inp.addEventListener('input', () => { inp.value = formatAutoDotDate(inp.value); });
    bodyEl.querySelectorAll('[data-cal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const curVal = document.getElementById('inpSelfBirth').value;
        tryStoreDateString(curVal, state.input.self);
        state.input.self.calendarType = btn.dataset.cal;
        renderFormStep();
      });
    });
  } else if (step === 3) {
    qEl.textContent = t.step3Q;
    subEl.textContent = t.step3Sub;
    const known = state.input.self.birthTimeKnown;
    bodyEl.innerHTML = `
      <div class="ru-time-row" style="opacity:${known ? '1' : '0.38'}">
        <input type="tel" inputmode="numeric" class="ru-line-input ru-time-input" id="inpSelfHour" maxlength="2"
          value="${known ? pad2(state.input.self.hour ?? 14) : ''}" placeholder="HH" ${known ? '' : 'disabled'} />
        <span class="ru-time-colon">:</span>
        <input type="tel" inputmode="numeric" class="ru-line-input ru-time-input" id="inpSelfMin" maxlength="2"
          value="${known ? pad2(state.input.self.minute ?? 0) : ''}" placeholder="MM" ${known ? '' : 'disabled'} />
      </div>
      <button type="button" class="ru-unknown-toggle ${!known ? 'is-selected' : ''}" id="btnSelfTimeUnknown">
        ${escapeHtml(t.timeUnknown)}
      </button>
    `;
    document.getElementById('btnSelfTimeUnknown').addEventListener('click', () => {
      state.input.self.birthTimeKnown = !state.input.self.birthTimeKnown;
      renderFormStep();
    });
  } else if (step === 4) {
    qEl.textContent = t.step4Q;
    subEl.textContent = t.step4Sub;
    bodyEl.innerHTML = `
      <input type="text" class="ru-line-input" id="inpPartnerName" maxlength="24"
        value="${escapeHtml(state.input.partner.name)}" placeholder="${escapeHtml(t.step4Ph)}" />
      <div class="ru-two-grid">
        <button type="button" class="ru-choice-box ${state.input.partner.gender === 'female' ? 'is-selected' : ''}" data-pgender="female">${escapeHtml(t.female)}</button>
        <button type="button" class="ru-choice-box ${state.input.partner.gender === 'male' ? 'is-selected' : ''}" data-pgender="male">${escapeHtml(t.male)}</button>
      </div>
    `;
    bodyEl.querySelectorAll('[data-pgender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.input.partner.name = document.getElementById('inpPartnerName').value.trim() || state.input.partner.name;
        state.input.partner.gender = btn.dataset.pgender;
        renderFormStep();
      });
    });
  } else if (step === 5) {
    qEl.textContent = t.step5Q(pShort);
    subEl.textContent = t.step5Sub;
    const val = `${state.input.partner.year}.${pad2(state.input.partner.month)}.${pad2(state.input.partner.day)}`;
    bodyEl.innerHTML = `
      <input type="tel" inputmode="numeric" class="ru-line-input" id="inpPartnerBirth" maxlength="10"
        value="${escapeHtml(val)}" placeholder="1996.11.22" />
      <div class="ru-two-grid">
        <button type="button" class="ru-choice-box ${state.input.partner.calendarType === 'solar' ? 'is-selected' : ''}" data-pcal="solar">${escapeHtml(t.solar)}</button>
        <button type="button" class="ru-choice-box ${state.input.partner.calendarType === 'lunar' ? 'is-selected' : ''}" data-pcal="lunar">${escapeHtml(t.lunar)}</button>
      </div>
    `;
    const inp = document.getElementById('inpPartnerBirth');
    inp.addEventListener('input', () => { inp.value = formatAutoDotDate(inp.value); });
    bodyEl.querySelectorAll('[data-pcal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const curVal = document.getElementById('inpPartnerBirth').value;
        tryStoreDateString(curVal, state.input.partner);
        state.input.partner.calendarType = btn.dataset.pcal;
        renderFormStep();
      });
    });
  } else if (step === 6) {
    qEl.textContent = t.step6Q(pShort);
    subEl.textContent = t.step6Sub;
    const known = state.input.partner.birthTimeKnown;
    bodyEl.innerHTML = `
      <div class="ru-time-row" style="opacity:${known ? '1' : '0.38'}">
        <input type="tel" inputmode="numeric" class="ru-line-input ru-time-input" id="inpPartnerHour" maxlength="2"
          value="${known ? pad2(state.input.partner.hour ?? 19) : ''}" placeholder="HH" ${known ? '' : 'disabled'} />
        <span class="ru-time-colon">:</span>
        <input type="tel" inputmode="numeric" class="ru-line-input ru-time-input" id="inpPartnerMin" maxlength="2"
          value="${known ? pad2(state.input.partner.minute ?? 0) : ''}" placeholder="MM" ${known ? '' : 'disabled'} />
      </div>
      <button type="button" class="ru-unknown-toggle ${!known ? 'is-selected' : ''}" id="btnPartnerTimeUnknown">
        ${escapeHtml(t.timeUnknown)}
      </button>
    `;
    document.getElementById('btnPartnerTimeUnknown').addEventListener('click', () => {
      state.input.partner.birthTimeKnown = !state.input.partner.birthTimeKnown;
      renderFormStep();
    });
  } else if (step === 7) {
    qEl.textContent = t.step7Q(pWa, pShort);
    subEl.textContent = t.step7Sub;
    bodyEl.innerHTML = `
      <div class="ru-radio-list">
        ${t.statusChoices
          .map(
            (ch) => `
          <button type="button" class="ru-radio-row ${state.input.breakupStatus === ch.key ? 'is-selected' : ''}" data-bstatus="${ch.key}">
            <span class="ru-radio-circle"></span>
            <span>${escapeHtml(ch.label)}</span>
          </button>`
          )
          .join('')}
      </div>
    `;
    bodyEl.querySelectorAll('[data-bstatus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.input.breakupStatus = btn.dataset.bstatus;
        renderFormStep();
      });
    });
  } else if (step === 8) {
    qEl.textContent = t.step8Q;
    subEl.textContent = t.step8Sub;
    const defaultContact = state.input.contact || (state.locale === 'ko' ? '010-0000-0000' : '');
    bodyEl.innerHTML = `
      <input type="text" class="ru-line-input" id="inpContact" maxlength="64"
        value="${escapeHtml(defaultContact)}" placeholder="${escapeHtml(t.step8Ph)}" />
    `;
  }
}

function tryStoreDateString(str, targetObj) {
  const m = String(str || '').trim().match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})$/);
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1920 || y > 2025 || mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  targetObj.year = y;
  targetObj.month = mo;
  targetObj.day = d;
  return true;
}

function commitCurrentFormStep() {
  const t = UI_I18N[state.locale];
  const errEl = document.getElementById('formErrorMsg');
  const showErr = (msg) => {
    errEl.textContent = msg;
    errEl.hidden = false;
    return false;
  };

  const step = state.formStep;
  if (step === 1) {
    const v = document.getElementById('inpSelfName')?.value.trim();
    if (!v) return showErr(t.errName);
    state.input.self.name = v;
  } else if (step === 2) {
    const v = document.getElementById('inpSelfBirth')?.value.trim();
    if (!tryStoreDateString(v, state.input.self)) return showErr(t.errDate);
  } else if (step === 3) {
    if (state.input.self.birthTimeKnown) {
      const h = Number(document.getElementById('inpSelfHour')?.value);
      const m = Number(document.getElementById('inpSelfMin')?.value || 0);
      state.input.self.hour = Number.isFinite(h) ? Math.max(0, Math.min(23, h)) : 12;
      state.input.self.minute = Number.isFinite(m) ? Math.max(0, Math.min(59, m)) : 0;
    }
  } else if (step === 4) {
    const v = document.getElementById('inpPartnerName')?.value.trim();
    if (!v) return showErr(t.errName);
    state.input.partner.name = v;
  } else if (step === 5) {
    const v = document.getElementById('inpPartnerBirth')?.value.trim();
    if (!tryStoreDateString(v, state.input.partner)) return showErr(t.errDate);
  } else if (step === 6) {
    if (state.input.partner.birthTimeKnown) {
      const h = Number(document.getElementById('inpPartnerHour')?.value);
      const m = Number(document.getElementById('inpPartnerMin')?.value || 0);
      state.input.partner.hour = Number.isFinite(h) ? Math.max(0, Math.min(23, h)) : 12;
      state.input.partner.minute = Number.isFinite(m) ? Math.max(0, Math.min(59, m)) : 0;
    }
  } else if (step === 8) {
    const v = document.getElementById('inpContact')?.value.trim();
    if (!v || v.length < 3) return showErr(t.errContact);
    state.input.contact = v;
  }

  saveSessionState();
  return true;
}

/* ============================================================================
   5. STAGE 3: RED LEATHER 재회 처방전 HANDWRITING CLIPBOARD SEQUENCE
   ============================================================================ */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runLoadingClipboardSequence() {
  const myToken = ++state.loadingToken;
  const t = UI_I18N[state.locale];

  // Calculate real report now so handwriting lines reflect true couple dynamics
  state.report = buildReunionReport({
    ...state.input,
    locale: state.locale,
  });

  document.getElementById('loadingRxTitle').textContent = t.loadTitle;
  for (let i = 0; i < 5; i++) {
    document.getElementById(`loadLbl${i}`).textContent = t.loadLabels[i];
    document.getElementById(`loadVal${i}`).textContent = '';
  }

  const r = state.report;
  const goldenHint = state.locale === 'ko'
    ? `${r.goldenTime.monthLabel} (결정적 닷새)`
    : state.locale === 'ja'
      ? `${r.goldenTime.monthLabel}（5日間）`
      : `${r.goldenTime.monthLabel} (5 Days)`;

  const rowValues = [
    r.self.name,
    r.partner.name,
    r.redThreadLabel,
    goldenHint,
    `${r.reunionProbability}%`,
  ];

  const penEl = document.getElementById('loadingPenActor');
  const msgEl = document.getElementById('loadingStatusMsg');
  const pctEl = document.getElementById('loadingPct');
  const barEl = document.getElementById('loadingBarFill');
  const heartsEls = document.querySelectorAll('#loadingHearts span');

  if (penEl) penEl.style.opacity = '1';

  const setProgress = (pct) => {
    pctEl.textContent = `${pct}%`;
    barEl.style.width = `${pct}%`;
    const filledCount = Math.min(4, Math.max(1, Math.ceil((pct / 100) * 4)));
    heartsEls.forEach((h, idx) => {
      const on = idx < filledCount;
      h.classList.toggle('is-on', on);
      h.textContent = on ? '♥' : '♡';
    });
  };

  setProgress(6);

  for (let row = 0; row < 5; row++) {
    if (myToken !== state.loadingToken) return;
    msgEl.textContent = t.loadMsgs[Math.min(row, t.loadMsgs.length - 1)];
    if (penEl) {
      penEl.style.transform = `translate(0px, ${row * 47}px)`;
    }
    const targetSpan = document.getElementById(`loadVal${row}`);
    const str = rowValues[row];
    for (let c = 1; c <= str.length; c++) {
      if (myToken !== state.loadingToken) return;
      targetSpan.textContent = str.slice(0, c);
      if (penEl) {
        const xShift = Math.min(46, c * 4.2);
        penEl.style.transform = `translate(${xShift}px, ${row * 47}px)`;
      }
      const pct = Math.min(98, Math.round(((row + c / str.length) / 5) * 96) + 4);
      setProgress(pct);
      await sleep(55);
    }
    await sleep(170);
  }

  if (myToken !== state.loadingToken) return;
  setProgress(100);
  if (penEl) penEl.style.opacity = '0';
  await sleep(320);
  if (myToken !== state.loadingToken) return;
  navigateToStage('result');
}

/* ============================================================================
   6. STAGE 4: RESULT + VISUALIZATIONS + UNLOCKED 6-CHAPTER READER
   ============================================================================ */
function renderMansePersonTableHtml(cols, labelTop, birthDisplay, personName, t) {
  return `
    <div class="ru-person-chart-block">
      <div class="ru-person-meta-row">
        <span>${escapeHtml(labelTop)}</span>
        <span>${escapeHtml(birthDisplay)}</span>
      </div>
      <h4 class="ru-person-name-serif">${escapeHtml(personName)}</h4>

      <div class="ru-manse-table">
        <div class="ru-manse-row-lbl">${escapeHtml(t.rowLabelHeader)}</div>
        ${cols
          .map(
            (c, idx) =>
              `<div class="ru-manse-col-hdr ${idx === 1 ? 'is-day' : ''}">${escapeHtml(c.colLabel)}</div>`
          )
          .join('')}

        <div class="ru-manse-row-lbl">${escapeHtml(t.rowStem)}</div>
        ${cols
          .map((c) =>
            c.known
              ? `<div class="ru-tile el-${c.stem.css}">
                   <span class="ru-tile-hanja">${escapeHtml(c.stem.hanja)}</span>
                   <span class="ru-tile-sub">${escapeHtml(c.stem.sub)}</span>
                 </div>`
              : `<div class="ru-tile el-unknown"><span class="ru-tile-hanja">-</span></div>`
          )
          .join('')}

        <div class="ru-manse-row-lbl">${escapeHtml(t.rowBranch)}</div>
        ${cols
          .map((c) =>
            c.known
              ? `<div class="ru-tile el-${c.branch.css}">
                   <span class="ru-tile-hanja">${escapeHtml(c.branch.hanja)}</span>
                   <span class="ru-tile-sub">${escapeHtml(c.branch.sub)}</span>
                 </div>`
              : `<div class="ru-tile el-unknown"><span class="ru-tile-hanja">-</span></div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderThermometerHtml(thermo) {
  // SVG height 230: tube from y=14 to y=194 (height 180), bulb at cy=202
  const tubeTop = 14;
  const tubeBottom = 192;
  const maxBarH = tubeBottom - tubeTop - 8;
  const fillH = Math.round((thermo.fillPercent / 100) * maxBarH);
  const fillY = tubeBottom - fillH;

  // Callout vertical offset aligned with stageIdx (4=top .. 0=bottom)
  const stageOffsets = [68, 34, 0, -36, -72];
  const calloutOffsetY = stageOffsets[thermo.stageIdx] ?? 0;

  // Stages displayed top (idx 4) down to bottom (idx 0)
  const topDownStages = [...thermo.stages].map((lbl, idx) => ({ lbl, idx })).reverse();

  return `
    <div class="ru-thermo-stage">
      <div class="ru-thermo-callout-col" style="transform:translateY(${calloutOffsetY}px)">
        <span class="ru-thermo-callout">${escapeHtml(thermo.callout)}</span>
      </div>

      <svg width="56" height="232" viewBox="0 0 56 232" aria-label="${escapeHtml(thermo.stageLabel)}">
        <!-- Outer Glass Capsule -->
        <rect x="13" y="8" width="30" height="190" rx="15" fill="rgba(255,255,255,0.03)" stroke="rgba(226,112,134,0.34)" stroke-width="1.3" />
        <!-- Inner Glowing Mercury Fill -->
        <rect x="18" y="${fillY}" width="20" height="${fillH + 10}" rx="10" fill="url(#ruThermoFill)" />
        <!-- Bottom Crimson Heart Bulb -->
        <circle cx="28" cy="204" r="16" fill="#c92536" stroke="#ff7c8a" stroke-width="1.4" />
        <path d="M28,211 C28,211 20.5,205.8 20.5,201 C20.5,198.4 22.6,196.8 24.8,196.8 C26.3,196.8 27.4,197.8 28,198.9 C28.6,197.8 29.7,196.8 31.2,196.8 C33.4,196.8 35.5,198.4 35.5,201 C35.5,205.8 28,211 28,211 Z" fill="#fff0f2" />
      </svg>

      <div class="ru-thermo-labels-col">
        ${topDownStages
          .map(
            (st) =>
              `<div class="ru-thermo-tick ${st.idx === thermo.stageIdx ? 'is-current' : ''}">${escapeHtml(st.lbl)}</div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderMatrixBridgeSvg(matrix) {
  const colCenters = [45, 135, 225, 315];
  const links = matrix.visualLinks;
  if (!links.length) {
    return `<svg class="ru-matrix-svg-bridge" viewBox="0 0 360 56"></svg>`;
  }

  // Spread badge t positions slightly so multiple lines never collide visually
  const linesSvg = links
    .map((lnk, idx) => {
      const x1 = colCenters[lnk.selfColIdx];
      const x2 = colCenters[lnk.partnerColIdx];
      const isChung = lnk.type === '沖';
      const stroke = isChung ? '#ff4a5e' : '#f0c46e';
      const tPos = links.length === 1 ? 0.5 : 0.34 + ((idx * 0.19) % 0.36);
      const bx = Math.round(x1 + (x2 - x1) * tPos);
      const by = Math.round(4 + 68 * tPos);
      return `
        <line x1="${x1}" y1="3" x2="${x2}" y2="73" stroke="${stroke}" stroke-width="1.75" opacity="0.88" />
        <g transform="translate(${bx}, ${by})">
          <circle cx="0" cy="0" r="11.5" fill="#10142d" stroke="${stroke}" stroke-width="1.6" />
          <text x="0" y="3.8" text-anchor="middle" fill="${stroke}" font-size="10.5" font-weight="800" font-family="Noto Serif KR, serif">${lnk.type}</text>
        </g>
      `;
    })
    .join('');

  return `<svg class="ru-matrix-svg-bridge" viewBox="0 0 360 76" aria-hidden="true">${linesSvg}</svg>`;
}

function renderMatrixRowsHtml(cols, highlightCols, unknownText) {
  const chungSet = new Set(highlightCols.chung);
  const hapSet = new Set(highlightCols.hap);
  const tileCls = (col, css) => {
    const flags = [
      `el-${css}`,
      chungSet.has(col.colIdx) ? 'has-chung' : '',
      hapSet.has(col.colIdx) ? 'has-hap' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `ru-mtile ${flags}`;
  };

  return `
    <div class="ru-matrix-4grid">
      ${cols
        .map((c) =>
          c.known
            ? `<div class="${tileCls(c, c.stem.css)}">
                 <span class="ru-tile-hanja">${escapeHtml(c.stem.hanja)}</span>
                 <span class="ru-tile-sub">${escapeHtml(c.stem.sub)}</span>
               </div>`
            : `<div class="ru-mtile el-unknown"><span class="ru-tile-hanja">-</span><span class="ru-tile-sub">${escapeHtml(unknownText)}</span></div>`
        )
        .join('')}
    </div>
    <div class="ru-matrix-4grid">
      ${cols
        .map((c) =>
          c.known
            ? `<div class="${tileCls(c, c.branch.css)}">
                 <span class="ru-tile-hanja">${escapeHtml(c.branch.hanja)}</span>
                 <span class="ru-tile-sub">${escapeHtml(c.branch.sub)}</span>
               </div>`
            : `<div class="ru-mtile el-unknown"><span class="ru-tile-hanja">-</span><span class="ru-tile-sub">${escapeHtml(unknownText)}</span></div>`
        )
        .join('')}
    </div>
  `;
}

function laceCrownHtml() {
  return `
    <div class="ru-lace-crown-row" aria-hidden="true">
      <svg viewBox="0 0 80 56"><use href="#ruLaceFan"></use></svg>
      <svg viewBox="0 0 80 56"><use href="#ruLaceFan"></use></svg>
      <svg viewBox="0 0 80 56"><use href="#ruLaceFan"></use></svg>
      <svg viewBox="0 0 80 56"><use href="#ruLaceFan"></use></svg>
    </div>
  `;
}

function renderResultStage() {
  const t = UI_I18N[state.locale];
  state.report = buildReunionReport({
    ...state.input,
    locale: state.locale,
  });
  const r = state.report;

  const shell = document.getElementById('ruAppShell');
  shell.classList.toggle('is-unlocked', state.unlocked);

  const coupleHeader = t.heroCouple(r.self.vocative.withWa, r.partner.shortName, r.self.shortName);
  const monthNumBlur = state.locale === 'ko'
    ? `<span class="ru-blur-token" data-unlock-trigger="1">${r.goldenTime.month}</span>월`
    : `<span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.goldenTime.monthLabel)}</span>`;

  const calFootHtml = t.calFootBody(
    escapeHtml(r.partner.shortName),
    `<span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.goldenTime.triggerLabel)}</span>`,
    `<span class="ru-blur-token" data-unlock-trigger="1">${r.goldenTime.nextChanceMonths}</span>`
  );

  const r1 = r.actionRules[0];
  const r2 = r.actionRules[1];
  const r3 = r.actionRules[2];

  const root = document.getElementById('resultDynamicRoot');
  root.innerHTML = `
    <!-- 1. HERO PROBABILITY -->
    <div class="ru-res-hero">
      <div class="ru-res-hero-art-wrap">
        <img src="/assets/yongyong/reunion_hero.png" alt="" class="ru-res-hero-art" />
        <div class="ru-res-hero-fade"></div>
        <svg class="ru-hero-threads-svg" viewBox="0 0 400 440" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="54" x2="400" y2="112" stroke="#e62b4a" stroke-width="1.8" opacity="0.72" />
          <line x1="0" y1="210" x2="400" y2="165" stroke="#ff4d6a" stroke-width="1.6" opacity="0.65" />
          <line x1="0" y1="276" x2="400" y2="324" stroke="#e62b4a" stroke-width="2" opacity="0.78" />
          <circle cx="268" cy="296" r="5" fill="#fff0d6" opacity="0.9" />
          <circle cx="268" cy="296" r="12" fill="rgba(255,140,120,0.35)" />
        </svg>
      </div>

      <div class="ru-res-hero-copy">
        <div class="ru-res-couple-line">${escapeHtml(coupleHeader)}</div>
        <div class="ru-res-prob-label">${escapeHtml(t.heroProbLabel)}</div>
        <div class="ru-res-prob-num">${r.reunionProbability}<span class="pct-unit">%</span></div>
      </div>
    </div>

    <div class="ru-nurse-empathy-lead">
      ${t.empathyLead(escapeHtml(r.self.vocative.casualCall))}
    </div>

    <!-- 2. CH 01: TWO PERSONS' MANSE-RYEOK (LACED CREAM PARCHMENT) -->
    <div class="ru-ch-divider"><span class="ru-ch-diamond">◆</span></div>
    <div class="ru-ch-head">
      <div class="ru-ch-eyebrow">CHAPTER 01</div>
      <h2 class="ru-ch-title">${escapeHtml(t.ch1Title)}</h2>
      <p class="ru-ch-sub">${escapeHtml(t.ch1Sub)}</p>
    </div>

    <div class="ru-laced-wrap">
      ${laceCrownHtml()}
      <div class="ru-laced-parchment">
        <div class="ru-ribbon-bar" aria-hidden="true">
          <span class="ru-grommet"></span>
          <span class="ru-satin-strip"></span>
          <span class="ru-grommet"></span>
        </div>
        <div class="ru-parchment-kicker">${escapeHtml(t.manseKicker)}</div>
        <h3 class="ru-parchment-heading">${escapeHtml(t.manseHeading)}</h3>
        <div class="ru-parchment-heart-div">♥</div>

        ${renderMansePersonTableHtml(r.matrix.selfCols, t.myChartLabel, r.self.birthDisplay, r.self.shortName, t)}
        ${renderMansePersonTableHtml(r.matrix.partnerCols, t.partnerChartLabel, r.partner.birthDisplay, r.partner.shortName, t)}
      </div>
    </div>

    <!-- 3. CH 02: PARTNER INNER MIND & 5-STAGE HEART THERMOMETER -->
    <div class="ru-navy-card">
      <h3 class="ru-mind-title">${escapeHtml(r.partnerMind.heading)}</h3>
      <p class="ru-mind-prose">
        ${escapeHtml(r.partnerMind.leadVisible)}<span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.partnerMind.hesitationBlur)}</span>${escapeHtml(r.partnerMind.tailVisible)}
      </p>

      <div class="ru-navy-rule"></div>

      <h3 class="ru-thermo-heading">${escapeHtml(r.partnerMind.tempHeading)}</h3>
      ${renderThermometerHtml(r.thermometer)}
    </div>

    <!-- 4. CH 03: REUNION CALENDAR · GOLDEN TIME (RED LEATHER CLIPBOARD) -->
    <div class="ru-cal-wrap">
      <div class="ru-clipboard-card">
        <svg class="ru-clipboard-crown-svg" viewBox="0 0 220 96" aria-hidden="true">
          <use href="#ruClipboardCrown"></use>
        </svg>
        <span class="ru-brass-corner tl" aria-hidden="true">♥</span>
        <span class="ru-brass-corner tr" aria-hidden="true">♥</span>
        <span class="ru-brass-corner bl" aria-hidden="true">♥</span>
        <span class="ru-brass-corner br" aria-hidden="true">♥</span>

        <div class="ru-clipboard-paper">
          <svg class="ru-flourish tl" viewBox="0 0 42 42"><use href="#ruCornerFlourish"></use></svg>
          <svg class="ru-flourish tr" viewBox="0 0 42 42"><use href="#ruCornerFlourish"></use></svg>
          <svg class="ru-flourish bl" viewBox="0 0 42 42"><use href="#ruCornerFlourish"></use></svg>
          <svg class="ru-flourish br" viewBox="0 0 42 42"><use href="#ruCornerFlourish"></use></svg>

          <div class="ru-cal-eyebrow">REUNION CALENDAR</div>
          <h3 class="ru-cal-title">${escapeHtml(t.calTitle)}</h3>
          <div class="ru-cal-month">${monthNumBlur}</div>

          <div class="ru-cal-grid">
            ${r.goldenTime.calendarGrid
              .map((cell) => {
                const cls = [
                  'ru-cal-cell',
                  cell.isGolden ? 'is-golden' : '',
                  cell.isStripStart ? 'is-strip-start' : '',
                  cell.isStripEnd ? 'is-strip-end' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                const dayHtml = cell.isGolden
                  ? `<span class="ru-blur-token" data-unlock-trigger="1">${cell.day}</span>`
                  : `<span>${cell.day}</span>`;
                return `
                  <div class="${cls}">
                    ${dayHtml}
                    ${cell.isPeak ? '<span class="ru-cal-peak-heart">♥</span>' : ''}
                  </div>`;
              })
              .join('')}
          </div>

          <div class="ru-cal-foot">
            <h4 class="ru-cal-foot-title">${escapeHtml(t.calFootTitle)}</h4>
            <p class="ru-cal-foot-desc">${calFootHtml}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. CH 04: REUNION ACTION RULES (LACED CREAM PARCHMENT) -->
    <div class="ru-nurse-empathy-lead">${t.rulesLeadQuote}</div>

    <div class="ru-laced-wrap">
      ${laceCrownHtml()}
      <div class="ru-laced-parchment">
        <div class="ru-ribbon-bar" aria-hidden="true">
          <span class="ru-grommet"></span>
          <span class="ru-satin-strip"></span>
          <span class="ru-grommet"></span>
        </div>

        <div class="ru-rule-item">
          <div class="ru-rule-top">
            <div><span class="ru-rule-num">01</span><span class="ru-rule-tag">${escapeHtml(t.ruleBadge)}</span></div>
            <span class="ru-rule-heart">♥</span>
          </div>
          <h4 class="ru-rule-title">${escapeHtml(r1.title)}</h4>
          <p class="ru-rule-body">
            ${escapeHtml(r1.visible)}
            <span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r1.blur1)}</span>.
            ${escapeHtml(r1.mid)}<span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r1.blur2)}</span>.
          </p>
        </div>

        <div class="ru-rule-item">
          <div class="ru-rule-top">
            <div><span class="ru-rule-num">02</span><span class="ru-rule-tag">${escapeHtml(t.ruleBadge)}</span></div>
            <span class="ru-rule-heart">♥</span>
          </div>
          <div class="ru-blur-block" data-unlock-trigger="1">
            <h4 class="ru-rule-title">${escapeHtml(r2.title)}</h4>
            <p class="ru-rule-body">${escapeHtml(r2.body)}</p>
          </div>
        </div>

        <div class="ru-rule-item">
          <div class="ru-rule-top">
            <div><span class="ru-rule-num">03</span><span class="ru-rule-tag">${escapeHtml(t.ruleBadge)}</span></div>
            <span class="ru-rule-heart">♥</span>
          </div>
          <div class="ru-blur-block" data-unlock-trigger="1">
            <h4 class="ru-rule-title">${escapeHtml(r3.title)}</h4>
            <p class="ru-rule-body">${escapeHtml(r3.body)}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. CH 05: OPENING LUCK PRESCRIPTION (재회 개운법) -->
    <div class="ru-ch-divider"><span class="ru-ch-diamond">◆</span></div>
    <div class="ru-ch-head">
      <div class="ru-ch-eyebrow">${escapeHtml(t.ch5Eyebrow)}</div>
      <h2 class="ru-ch-title">${escapeHtml(t.ch5Title)}</h2>
      <p class="ru-ch-sub">${escapeHtml(t.ch5Sub)}</p>
    </div>

    <div class="ru-navy-card">
      <div class="ru-rx-grid">
        <div class="ru-rx-mini">
          <div class="ru-rx-mini-lbl">${escapeHtml(t.rxYongsin)}</div>
          <div class="ru-rx-mini-val">${escapeHtml(r.openingLuckRx.yongsinLabel)}</div>
        </div>
        <div class="ru-rx-mini">
          <div class="ru-rx-mini-lbl">${escapeHtml(t.rxTime)}</div>
          <div class="ru-rx-mini-val"><span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.openingLuckRx.optimalTimeSlot)}</span></div>
        </div>
        <div class="ru-rx-mini">
          <div class="ru-rx-mini-lbl">${escapeHtml(t.rxColor)}</div>
          <div class="ru-rx-mini-val">${escapeHtml(r.openingLuckRx.color)}</div>
        </div>
        <div class="ru-rx-mini">
          <div class="ru-rx-mini-lbl">${escapeHtml(t.rxDir)}</div>
          <div class="ru-rx-mini-val"><span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.openingLuckRx.direction)}</span></div>
        </div>
      </div>

      <div class="ru-rx-mini">
        <div class="ru-rx-mini-lbl">${escapeHtml(t.rxClear)}</div>
        <div class="ru-rx-mini-val">${escapeHtml(r.openingLuckRx.itemToClear)}</div>
      </div>

      <div class="ru-script-box">
        <div class="ru-script-lbl">♥ ${escapeHtml(t.rxScriptLbl)}</div>
        <p class="ru-script-quote">
          “${escapeHtml(r.openingLuckRx.scriptPreviewVisible)}<span class="ru-blur-token" data-unlock-trigger="1">${escapeHtml(r.openingLuckRx.scriptPreviewBlur)}</span>”
        </p>
        ${
          state.unlocked
            ? `<button type="button" class="ru-copy-btn" id="btnCopyFirstScript">${escapeHtml(t.copyBtn)}</button>`
            : ''
        }
      </div>
    </div>

    <!-- 7. CH 06: COLLISION & ATTRACTION 4-PILLAR MATRIX -->
    <div class="ru-thread-scene">
      <img src="/assets/yongyong/reunion_thread.png" alt="" class="ru-thread-img" />
      <div class="ru-thread-fade"></div>
    </div>
    <div class="ru-speech-bubble ru-thread-bubble-pos">
      ${t.threadBubble(escapeHtml(r.partner.shortName))}
    </div>

    <div class="ru-ch-head" style="text-align:left;padding-top:8px">
      <h2 class="ru-mind-title" style="margin-bottom:0">${escapeHtml(t.collisionLead)}</h2>
    </div>

    <div class="ru-matrix-card">
      <h3 class="ru-matrix-title">${escapeHtml(t.matrixTitle)}</h3>
      <div class="ru-matrix-col-hdrs">
        ${r.matrix.colLabels.map((lbl) => `<span>${escapeHtml(lbl)}</span>`).join('')}
      </div>

      <div class="ru-matrix-owner">${escapeHtml(r.self.shortName)}</div>
      ${renderMatrixRowsHtml(r.matrix.selfCols, r.matrix.selfHighlightCols, t.unknownTile)}

      ${renderMatrixBridgeSvg(r.matrix)}

      ${renderMatrixRowsHtml(r.matrix.partnerCols, r.matrix.partnerHighlightCols, t.unknownTile)}
      <div class="ru-matrix-owner" style="margin-top:8px;text-align:right">${escapeHtml(r.partner.shortName)}</div>

      <div class="ru-matrix-summary-pills">
        <span class="ru-mpill-hap">${escapeHtml(t.hapCount(r.matrix.attractions.length))}</span>
        <span class="ru-mpill-chung">${escapeHtml(t.chungCount(r.matrix.collisions.length))}</span>
      </div>

      <div class="ru-matrix-detail-list">
        ${[...r.matrix.collisions.slice(0, 3), ...r.matrix.attractions.slice(0, 3)]
          .map(
            (item) => `
          <div class="ru-matrix-detail-row">
            <span class="ru-badge-mini ${item.type === '沖' ? 'chung' : 'hap'}">${item.type}</span>
            <span>${escapeHtml(item.label)}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <!-- 8. 6-CHAPTER PRESCRIPTION TOC PREVIEW -->
    <div class="ru-toc-section" id="reunionTocPreview">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:22px">
        <div class="ru-speech-bubble">${t.newLoveBubble1}</div>
        <div class="ru-speech-bubble">${t.newLoveBubble2}</div>
      </div>

      ${r.chapters
        .map(
          (ch) => `
        <div class="ru-toc-ch-card">
          <div class="ru-toc-eyebrow">${escapeHtml(ch.code)}</div>
          <h3 class="ru-toc-ch-title">${escapeHtml(ch.title)}</h3>
          <ul class="ru-toc-ul">
            ${ch.tocItems
              .map(
                (item, idx) => `
              <li class="ru-toc-li">
                <span class="ru-toc-num">0${idx + 1}</span>
                <span>${escapeHtml(item)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>`
        )
        .join('')}
    </div>
  `;

  // Bind click on blurred tokens to open paywall if locked
  root.querySelectorAll('[data-unlock-trigger]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!state.unlocked) triggerPaywallCheckout();
    });
  });

  // Bind copy script button if unlocked
  const copyBtn = document.getElementById('btnCopyFirstScript');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(r.openingLuckRx.firstMessageScript);
      } catch {}
      copyBtn.textContent = t.copiedBtn;
      setTimeout(() => { copyBtn.textContent = t.copyBtn; }, 2200);
    });
  }

  renderStickyCtaAndUnlockedReader();
}

function renderStickyCtaAndUnlockedReader() {
  const t = UI_I18N[state.locale];
  const r = state.report;
  const readerEl = document.getElementById('unlockedReunionReader');
  const timerBox = document.getElementById('reunionTimerBox');
  const globalBox = document.getElementById('reunionGlobalPriceBox');
  const ctaText = document.getElementById('reunionCtaText');

  if (state.unlocked && r) {
    readerEl.hidden = false;
    readerEl.innerHTML = `
      <div class="ru-vault-saved-banner">
        <span>${escapeHtml(t.vaultBanner)}</span>
        <span>${escapeHtml(r.self.shortName)} ♥ ${escapeHtml(r.partner.shortName)}</span>
      </div>

      <div class="ru-jump-pills">
        ${r.chapters
          .map(
            (ch) =>
              `<button type="button" class="ru-jump-pill" data-jump="ruFullCh${ch.num}">Ch ${ch.num} · ${escapeHtml(ch.accentTitle)}</button>`
          )
          .join('')}
      </div>

      ${r.chapters
        .map(
          (ch) => `
        <article class="ru-full-chapter" id="ruFullCh${ch.num}">
          <div class="ru-full-ch-code">${escapeHtml(ch.code)}</div>
          <h3 class="ru-full-ch-title">${escapeHtml(ch.title)}</h3>
          ${ch.paragraphs.map((p) => `<p class="ru-full-ch-p">${escapeHtml(p)}</p>`).join('')}
        </article>`
        )
        .join('')}
    `;

    readerEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    timerBox.hidden = true;
    globalBox.hidden = true;
    ctaText.textContent = t.ctaJumpUnlocked;
  } else {
    readerEl.hidden = true;
    // 5-Point Surgery: KO shows countdown timer; Global EN/MS/JA NEVER shows fake countdown timer!
    if (state.locale === 'ko') {
      timerBox.hidden = false;
      globalBox.hidden = true;
      document.getElementById('reunionTimerLabel').textContent = t.timerLabel;
      ctaText.textContent = t.ctaUnlock;
      ensureCountdownRunning();
    } else {
      timerBox.hidden = true;
      globalBox.hidden = false;
      document.getElementById('reunionGlobalPriceLbl').textContent = t.globalPriceLbl;
      document.getElementById('reunionGlobalPriceVal').textContent = t.globalPriceVal;
      ctaText.textContent = t.ctaUnlock;
    }
  }
}

function ensureCountdownRunning() {
  if (state.countdownTimer) return;
  const update = () => {
    const el = document.getElementById('reunionTimerVal');
    if (!el) return;
    if (state.countdownSec > 0) state.countdownSec -= 1;
    const m = Math.floor(state.countdownSec / 60);
    const s = state.countdownSec % 60;
    el.textContent = `00:${pad2(m)}:${pad2(s)}`;
  };
  update();
  state.countdownTimer = window.setInterval(update, 1000);
}

/* ============================================================================
   7. GLOBAL PLATFORM CHECKOUT & FULL PRESCRIPTION UNLOCK
   ============================================================================ */
function triggerPaywallCheckout() {
  if (state.unlocked) {
    const readerEl = document.getElementById('unlockedReunionReader');
    if (readerEl) readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (window.GlobalPlatform && typeof window.GlobalPlatform.openCheckout === 'function') {
    window.GlobalPlatform.openCheckout({
      botId: '880063',
      productCode: 'reunion-880063',
      krwSingle: 33900,
      krwOrig: 58000,
      krwBundle: 52900,
      usdSingle: 17.9,
      idrSingle: 149000,
      jpySingle: 2680,
      title: UI_I18N[state.locale]?.brandTitle || 'Guardian Reunion Saju Reading',
      titleKo: '나를 지키는 재회사주',
      titleEn: 'Guardian Reunion Saju Reading',
      titleId: 'Saju Balikan & Isi Hati Mantan (6 Bab)',
      titleJa: '私を守る復縁四柱推命',
      onUnlocked: (receipt) => unlockFullPrescription(receipt),
      onSuccess: (receipt) => unlockFullPrescription(receipt),
    });
    return;
  }

  // Fallback built-in localized paywall sheet
  renderStaticChrome();
  document.getElementById('reunionPaywallBackdrop').hidden = false;
}

export function unlockFullPrescription(receipt = null) {
  state.unlocked = true;
  document.getElementById('reunionPaywallBackdrop').hidden = true;

  try {
    localStorage.setItem('reunion_unlocked_880063', '1');
    const r = state.report || buildReunionReport({ ...state.input, locale: state.locale });
    const vaultRaw = localStorage.getItem('yy_vault_readings');
    const vault = vaultRaw ? JSON.parse(vaultRaw) : [];
    const entry = {
      id: `reunion-880063-${Date.now()}`,
      botId: '880063',
      title: UI_I18N[state.locale].brandTitle,
      couple: `${r.self.name} ♥ ${r.partner.name}`,
      reunionProbability: r.reunionProbability,
      goldenTime: r.goldenTime.rangeLabel,
      locale: state.locale,
      receipt: receipt || { ts: new Date().toISOString() },
      url: buildUrlForStage('result', true),
      savedAt: new Date().toISOString(),
    };
    const filtered = Array.isArray(vault) ? vault.filter((x) => x.botId !== '880063') : [];
    filtered.unshift(entry);
    localStorage.setItem('yy_vault_readings', JSON.stringify(filtered.slice(0, 25)));
  } catch {}

  renderResultStage();
  setTimeout(() => {
    const readerEl = document.getElementById('unlockedReunionReader');
    if (readerEl) readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 140);
}

/* ============================================================================
   8. BOOTSTRAP & EVENT WIRING
   ============================================================================ */
function initEvents() {
  // Locale Switcher Pills
  document.querySelectorAll('#ruLocaleBar .ru-loc-pill').forEach((btn) => {
    btn.addEventListener('click', () => setLocale(btn.dataset.loc));
  });

  // Listen to GlobalPlatform locale / unlock broadcasts
  const onGpLoc = (e) => {
    const loc = e.detail?.locale || e.detail?.lang || e.detail;
    if (loc) setLocale(loc, { notifyPlatform: false });
  };
  window.addEventListener('gp:locale-changed', onGpLoc);
  window.addEventListener('gp:locale-change', onGpLoc);
  window.addEventListener('gp-locale-change', onGpLoc);
  window.addEventListener('gp:market-changed', (e) => {
    const loc = e.detail?.locale || e.detail?.lang;
    if (loc) setLocale(loc, { notifyPlatform: false });
  });
  window.addEventListener('gp:unlocked', (e) => {
    if (!e.detail?.botId || String(e.detail.botId) === '880063') {
      unlockFullPrescription(e.detail);
    }
  });

  // Header Back Button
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
      window.location.href = '/';
    }
  });

  // 1-Click Re-enter Birthdate Button in Result Header
  document.getElementById('btnReenterCouple').addEventListener('click', () => {
    state.formStep = 1;
    navigateToStage('form');
  });

  // Intro Start CTA
  document.getElementById('btnStartDiagnosis').addEventListener('click', () => {
    state.formStep = 1;
    navigateToStage('form');
  });

  // Form Prev / Next
  document.getElementById('btnFormPrev').addEventListener('click', () => {
    if (state.formStep > 1) {
      state.formStep -= 1;
      renderFormStep();
    } else {
      navigateToStage('intro');
    }
  });

  document.getElementById('btnFormNext').addEventListener('click', () => {
    if (!commitCurrentFormStep()) return;
    if (state.formStep < 8) {
      state.formStep += 1;
      renderFormStep();
    } else {
      navigateToStage('loading');
    }
  });

  // Result Sticky CTA
  document.getElementById('btnOpenReunionPaywall').addEventListener('click', () => {
    triggerPaywallCheckout();
  });

  // Fallback Paywall Sheet Events
  document.getElementById('btnClosePaywallSheet').addEventListener('click', () => {
    document.getElementById('reunionPaywallBackdrop').hidden = true;
  });
  document.getElementById('reunionPaywallBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'reunionPaywallBackdrop') {
      document.getElementById('reunionPaywallBackdrop').hidden = true;
    }
  });
  document.querySelectorAll('#pwPkgOptions .ru-pkg-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.selectedPkg = card.dataset.pkg;
      document.querySelectorAll('#pwPkgOptions .ru-pkg-card').forEach((c) => {
        c.classList.toggle('is-selected', c.dataset.pkg === state.selectedPkg);
      });
      const t = UI_I18N[state.locale];
      document.getElementById('pwConfirmBtnText').textContent =
        state.selectedPkg === 'bundle' ? t.pwBtnBundle : t.pwBtnSingle;
    });
  });
  document.getElementById('btnConfirmFallbackUnlock').addEventListener('click', () => {
    unlockFullPrescription({ source: 'fallback-sheet', pkg: state.selectedPkg });
  });

  // Browser History Back/Forward
  window.addEventListener('popstate', () => {
    const nextStage = detectStageFromLocation();
    navigateToStage(nextStage, { push: false });
  });
}

function bootstrap() {
  loadSavedState();
  const initLoc = detectInitialLocale();
  state.locale = initLoc;
  document.documentElement.lang = initLoc;
  document.body.dataset.locale = initLoc;

  document.querySelectorAll('#ruLocaleBar .ru-loc-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.loc === initLoc);
  });

  initEvents();
  const initialStage = detectStageFromLocation();
  navigateToStage(initialStage, { push: false });
}

window.ReunionApp = {
  unlockFullPrescription,
  setLocale,
  navigateToStage,
  getState: () => state,
};

bootstrap();
