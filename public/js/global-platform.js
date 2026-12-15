/* ============================================================================
   GLOBAL PLATFORM SDK & 5-POINT GLOBAL SURGERY ENFORCER (global-platform.js)
   Exposes window.GlobalPlatform immediately (compatible with <script defer>
   and ES module import). Provides Market Switcher, Localized Auth, Member
   Account & Coupon Wallet Drawer, 2-Tier PayPal Express 0.5s Auto-Unlock
   Checkout, and 5-Point Global Surgery across Home, Sera, MZ Monk & Reunion.
   ============================================================================ */

(function () {
  if (window.GlobalPlatform && window.GlobalPlatform.__initialized) {
    return;
  }

  const STORAGE = {
    LOCALE: 'gp_locale',
    SESSION_PREFIX: 'gp_session_',
    LOGGED_OUT: 'gp_logged_out',
    UNLOCK_PREFIX: 'gp_unlocked_',
    UNLOCK_ORDER_PREFIX: 'gp_order_',
    UNLOCK_TOKEN: 'gp_unlock_token',
    UNLOCK_TOKEN_PREFIX: 'gp_unlock_token_',
  };

  const SUPPORTED = ['ko', 'en', 'id', 'ja'];

  const CITY_OPTIONS = [
    { key: 'NEW_YORK', label: 'New York, USA (America/New_York)' },
    { key: 'LOS_ANGELES', label: 'Los Angeles, USA (America/Los_Angeles)' },
    { key: 'CHICAGO', label: 'Chicago, USA (America/Chicago)' },
    { key: 'LONDON', label: 'London, UK (Europe/London)' },
    { key: 'TORONTO', label: 'Toronto, Canada (America/Toronto)' },
    { key: 'SYDNEY', label: 'Sydney, Australia (Australia/Sydney)' },
    { key: 'JAKARTA', label: 'Jakarta, Indonesia · WIB (Asia/Jakarta)' },
    { key: 'BANDUNG', label: 'Bandung, Indonesia · WIB (Asia/Jakarta)' },
    { key: 'SURABAYA', label: 'Surabaya, Indonesia · WIB (Asia/Jakarta)' },
    { key: 'BALI', label: 'Bali, Indonesia · WITA (Asia/Makassar)' },
    { key: 'SINGAPORE', label: 'Singapore (Asia/Singapore)' },
    { key: 'TOKYO', label: 'Tokyo, Japan / 東京 (Asia/Tokyo)' },
    { key: 'SEOUL', label: 'Seoul, Korea / 서울 (Asia/Seoul)' },
  ];

  // Point ②: Exact Localized Partner Initial & Meeting Signal Matrix
  const PARTNER_CLUES = {
    Wood: {
      en: 'First Initial J · K · L (Creative studio / café lounge)',
      id: 'Inisial Nama A · K · R (Kafe Senopati / Kemang / studio kreatif)',
      ja: 'イニシャル K · M (カフェ・クリエイティブ職場)',
      ko: '성씨 초성 ㄱ · ㅋ 계열 (감각적인 카페 · 크리에이티브 모임)',
    },
    Fire: {
      en: 'First Initial D · N · R (Social gathering / fitness & outdoor)',
      id: 'Inisial Nama D · N · Z (Hangout teman PIK / acara komunitas Bandung)',
      ja: 'イニシャル R · T (友人の紹介・イベント会場)',
      ko: '성씨 초성 ㄴ · ㄷ · ㄹ 계열 (활기찬 모임 · 지인 합석 자리)',
    },
    Earth: {
      en: 'First Initial A · E · H (Trusted friend intro / neighborhood spot)',
      id: 'Inisial Nama F · H · S (Kenalan sahabat dekat / kafe Menteng & Surabaya)',
      ja: 'イニシャル A · Y (知人の紹介・落ち着いた食事会)',
      ko: '성씨 초성 ㅇ · ㅎ 계열 (신뢰하는 지인 소개 · 단골 생활권)',
    },
    Metal: {
      en: 'First Initial C · S · V (Professional project / evening bar)',
      id: 'Inisial Nama B · C · V (Proyek kantor SCBD / evening lounge Jakarta)',
      ja: 'イニシャル S · N (仕事関係・セミナー・都心ラウンジ)',
      ko: '성씨 초성 ㅅ · ㅈ · ㅊ 계열 (직무 협업 · 도심 이브닝 라운지)',
    },
    Water: {
      en: 'First Initial B · M · W (Late-night dining / travel & waterfront)',
      id: 'Inisial Nama M · P · W (Liburan Bali / dinner malam tepi pantai)',
      ja: 'イニシャル M · H (旅行先・夜のダイニング)',
      ko: '성씨 초성 ㅁ · ㅂ · ㅍ 계열 (여행지 · 물가 근처 심야 다이닝)',
    },
  };

  // UI Copy Dictionary for Modals, Drawers, Checkout & Global Surgery
  const UI_I18N = {
    en: {
      loginBtn: 'Sign In',
      couponPillPrefix: 'OFF',
      authTitle: 'Sign In & Sync Your Birth Chart',
      orCustom: 'OR SIGN IN / CREATE PROFILE',
      nameLabel: 'Full Name / Nickname',
      emailLabel: 'Email (Receipt & Vault Sync)',
      phoneLabel: 'Mobile / SMS (Optional)',
      birthDateLabel: 'Birth Date (Solar)',
      birthTimeLabel: 'Birth Time',
      genderLabel: 'Gender',
      female: 'Female',
      male: 'Male',
      cityLabel: 'Birth / Local Timezone City',
      saveLoginBtn: 'Sign In & Claim $3.00 Welcome Coupon',
      acctTitle: 'My Account, Coupons & Vault',
      tabProfile: 'Profile',
      tabCoupons: 'Coupons',
      tabOrders: 'Receipts',
      tabVault: 'Vault',
      saveProfileBtn: 'Save Personal & Birth Data',
      signOutBtn: 'Sign Out',
      switchDemoBtn: 'Restore Pre-Seeded Demo Member',
      promoPlaceholder: 'Enter promo code (WELCOME3 / BUNDLE5)',
      claimBtn: 'Claim',
      savedPayTitle: 'Saved Payment Methods',
      noOrders: 'No captured payments yet. Unlock any reading to view official receipts.',
      openReadingBtn: 'Open Unlocked Reading',
      chkTitle: 'Select Your Reading Package',
      couponAppliedMsg: 'Coupon Auto-Applied',
      gatewayLabel: 'Payment Method (0.5s Instant Screen Unlock)',
      payWithPayPal: 'Pay with PayPal Express',
      payNow: 'Complete Instant Unlock',
      ppTitle: 'Pay with PayPal',
      ppBuyerLabel: 'PayPal Account',
      ppMerchantLabel: 'Merchant',
      ppProtection: 'Eligible for PayPal Buyer Protection · Instant Digital Delivery',
      ppCompleteBtn: 'Complete Purchase',
      ppCancelBtn: 'Back to Payment Options',
      unlockedSuccessTitle: 'Payment Captured! Unlocking Now...',
      partnerInitialLabel: 'Partner Initial & Signal',
      complianceFooter:
        'Soul by Seoul (soulbyseoul.com) · For entertainment and self-reflection purposes only · 7-day unread refund policy · ViBiVi Science Lab',
    },
    id: {
      loginBtn: 'Masuk',
      couponPillPrefix: 'Diskon',
      authTitle: 'Masuk & Simpan Profil Tanggal Lahir',
      orCustom: 'ATAU MASUK / DAFTAR BARU',
      nameLabel: 'Nama Lengkap / Panggilan',
      emailLabel: 'Email (Tanda Terima & Brankas Bacaan)',
      phoneLabel: 'No. WhatsApp / HP',
      birthDateLabel: 'Tanggal Lahir (Masehi)',
      birthTimeLabel: 'Jam Lahir',
      genderLabel: 'Jenis Kelamin',
      female: 'Perempuan',
      male: 'Laki-laki',
      cityLabel: 'Kota & Zona Waktu (WIB / WITA)',
      saveLoginBtn: 'Masuk & Klaim Kupon Rp 20.000',
      acctTitle: 'Akun Saya, Kupon & Brankas',
      tabProfile: 'Profil',
      tabCoupons: 'Kupon',
      tabOrders: 'Bukti Bayar',
      tabVault: 'Brankas',
      saveProfileBtn: 'Simpan Profil & Tanggal Lahir',
      signOutBtn: 'Keluar',
      switchDemoBtn: 'Gunakan Akun Demo Nadia (ID)',
      promoPlaceholder: 'Masukkan kode kupon (WELCOME20K / BUNDLE35K)',
      claimBtn: 'Klaim',
      savedPayTitle: 'Metode Pembayaran Tersimpan',
      noOrders: 'Belum ada riwayat pembayaran. Buka bacaan untuk melihat bukti resmi.',
      openReadingBtn: 'Buka Laporan Lengkap Sekarang',
      chkTitle: 'Pilih Paket Takdir Cinta & Saju Korea',
      couponAppliedMsg: 'Kupon Diskon Otomatis Aktif',
      gatewayLabel: 'Metode Pembayaran (QRIS · GoPay · OVO · DANA · ShopeePay · Kartu · PayPal)',
      payWithPayPal: 'Bayar dengan PayPal',
      payNow: 'Bayar & Buka Bacaan Sekarang',
      ppTitle: 'Pay with PayPal · Indonesia',
      ppBuyerLabel: 'Akun Pembeli',
      ppMerchantLabel: 'Merchant Resmi',
      ppProtection: 'Dilindungi PayPal Buyer Protection · Pengiriman Digital Instan',
      ppCompleteBtn: 'Konfirmasi Pembayaran (Complete Purchase)',
      ppCancelBtn: 'Kembali ke Pilihan Pembayaran',
      unlockedSuccessTitle: 'Pembayaran Berhasil! Membuka Laporan...',
      partnerInitialLabel: 'Inisial Nama & Sinyal Pertemuan',
      complianceFooter:
        'Soul by Seoul (soulbyseoul.com) · Khusus untuk hiburan dan refleksi diri · Jaminan pengembalian dana 7 hari (belum dibaca) · ViBiVi Science Lab',
    },
    ja: {
      loginBtn: 'ログイン',
      couponPillPrefix: '割引',
      authTitle: 'ログインして初回限定クーポンを受け取る',
      orCustom: 'または新規登録・SNSログイン',
      nameLabel: 'お名前・ニックネーム',
      emailLabel: 'メールアドレス（鑑定書・領収書送付）',
      phoneLabel: '電話番号（任意）',
      birthDateLabel: '生年月日（西暦）',
      birthTimeLabel: '出生時刻',
      genderLabel: '性別',
      female: '女性',
      male: '男性',
      cityLabel: '出生地・タイムゾーン',
      saveLoginBtn: 'ログインして ¥400 OFF クーポン取得',
      acctTitle: '会員情報・クーポン・購入履歴',
      tabProfile: '会員情報',
      tabCoupons: 'クーポン',
      tabOrders: '決済履歴',
      tabVault: '保管庫',
      saveProfileBtn: 'プロフィールと命式を保存',
      signOutBtn: 'ログアウト',
      switchDemoBtn: 'デモ会員（佐藤美咲）に戻す',
      promoPlaceholder: 'クーポンコード入力 (WELCOME400 / BUNDLE600)',
      claimBtn: '登録',
      savedPayTitle: '登録済みのお支払い方法',
      noOrders: 'まだ決済履歴がありません。',
      openReadingBtn: '解放済み鑑定書を開く',
      chkTitle: '鑑定プランの選択',
      couponAppliedMsg: '割引クーポン自動適用中',
      gatewayLabel: 'お支払い方法（PayPal・PayPay・カード）',
      payWithPayPal: 'PayPalで今すぐ決済',
      payNow: '決済して今すぐ全文を読む',
      ppTitle: 'PayPal クイック決済承認',
      ppBuyerLabel: 'PayPalアカウント',
      ppMerchantLabel: '加盟店',
      ppProtection: 'PayPal買い手保護制度対象 · 決済完了と同時に自動アンロック',
      ppCompleteBtn: '購入を完了する (Complete Purchase)',
      ppCancelBtn: 'お支払い方法の選択に戻る',
      unlockedSuccessTitle: '決済完了！鑑定書を解放しています...',
      partnerInitialLabel: '運命の相手のイニシャル・出会い',
      complianceFooter:
        'Soul by Seoul (soulbyseoul.com) · エンターテインメントおよび自己省察を目的としています · 未閲覧7日間返金保証 · ViBiVi Science Lab',
    },
    ko: {
      loginBtn: '로그인',
      couponPillPrefix: '쿠폰',
      authTitle: '3초 로그인하고 사주 명식·쿠폰 연동하기',
      orCustom: '또는 간편 로그인 / 직접 입력',
      nameLabel: '이름 / 닉네임',
      emailLabel: '이메일 (영수증 및 보관함 연동)',
      phoneLabel: '휴대폰 번호',
      birthDateLabel: '양력 생년월일',
      birthTimeLabel: '태어난 시간',
      genderLabel: '성별',
      female: '여성',
      male: '남성',
      cityLabel: '출생 도시 · 표준시',
      saveLoginBtn: '로그인 및 2,000원 즉시 할인쿠폰 받기',
      acctTitle: '내 정보 & 보관함',
      tabProfile: '내 정보',
      tabCoupons: '쿠폰함',
      tabOrders: '결제내역',
      tabVault: '보관함',
      saveProfileBtn: '회원정보 및 사주 원국 저장',
      signOutBtn: '로그아웃',
      switchDemoBtn: '기본 데모 회원(전서연) 복원',
      promoPlaceholder: '쿠폰 코드 입력 (YONG2000 / VIP5000)',
      claimBtn: '등록',
      savedPayTitle: '등록된 간편결제 수단',
      noOrders: '아직 결제 내역이 없습니다.',
      openReadingBtn: '해금된 리포트 바로 열기',
      chkTitle: '사주 리포트 열람 패키지 선택',
      couponAppliedMsg: '보유 할인쿠폰 자동 적용됨',
      gatewayLabel: '결제 수단 선택 (복붙 없이 0.5초 즉시 열람)',
      payWithPayPal: 'PayPal로 결제하기',
      payNow: '결제하고 0.5초 만에 전권 열람하기',
      ppTitle: 'PayPal 간편결제 승인',
      ppBuyerLabel: '결제 계정',
      ppMerchantLabel: '가맹점',
      ppProtection: 'PayPal 구매자 보호 적용 · 결제 즉시 리포트 잠금 자동 해제',
      ppCompleteBtn: '결제 승인 완료 (Complete Purchase)',
      ppCancelBtn: '결제수단 다시 선택',
      unlockedSuccessTitle: '결제 승인 완료! 전체 본문을 여는 중...',
      partnerInitialLabel: '성씨 초성 힌트',
      complianceFooter:
        'Soul by Seoul (soulbyseoul.com) · 본 운세·명리 리포트는 자기 성찰 및 엔터테인먼트 참고용이며, 미열람 시 7일 이내 환불이 보장됩니다 · ViBiVi Science Lab',
    },
  };

  // Point ①: Visual-Novel & Platform Selector Translations for EN · ID · JA
  const DOM_TRANSLATIONS = [
    // Home Shell (yongyong-home.html)
    {
      sel: '#yyLogoHomeBtn',
      en: 'Soul by Seoul',
      id: 'Soul by Seoul',
      ja: 'Soul by Seoul',
    },
    {
      sel: '#yyFooterToggleBtn span',
      en: 'Soul by Seoul · soulbyseoul.com',
      id: 'Soul by Seoul · soulbyseoul.com',
      ja: 'Soul by Seoul · soulbyseoul.com',
    },
    {
      sel: '.yy-copyright',
      en: '2026 Soul by Seoul (soulbyseoul.com) · ViBiVi Science Lab. All rights reserved.',
      id: '2026 Soul by Seoul (soulbyseoul.com) · ViBiVi Science Lab. Hak cipta dilindungi.',
      ja: '2026 Soul by Seoul (soulbyseoul.com) · ViBiVi Science Lab. All rights reserved.',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="전체"]',
      en: 'Featured',
      id: 'Populer',
      ja: 'すべて',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="무료"]',
      en: 'Free Quiz',
      id: 'Kuis Gratis',
      ja: '無料診断',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="연애"]',
      en: 'Love VN',
      id: 'Cinta VN',
      ja: '恋愛ノベル',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="재회"]',
      en: 'Reunion',
      id: 'Mantan',
      ja: '復縁・本音',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="결혼"]',
      en: 'Soulmate',
      id: 'Jodoh & Nikah',
      ja: '結婚・運命',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="총운"]',
      en: 'Life Destiny',
      id: 'Takdir Hidup',
      ja: '総合運命',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="가정"]',
      en: 'Family',
      id: 'Keluarga',
      ja: '家庭',
    },
    {
      sel: '#yyCategoryNav .yy-cat-tab[data-cat="기타"]',
      en: 'Astrology',
      id: 'Astrologi',
      ja: '占星術',
    },
    // Home Hero Cards: Promote Visual Novel Love & Destiny in Global Markets
    {
      sel: 'a[data-product-link="sera-love"] .yy-hero-pill',
      en: 'VISUAL NOVEL #1',
      id: 'NOVEL VISUAL #1',
      ja: '恋愛ノベル人気No.1',
    },
    {
      sel: 'a[data-product-link="sera-love"] .yy-hero-eyebrow',
      en: 'Midnight Love Oracle · Sera',
      id: 'Takdir Cinta Tengah Malam · Sera',
      ja: 'ミッドナイト直球恋愛鑑定 · セラ',
    },
    {
      sel: 'a[data-product-link="sera-love"] .yy-hero-title',
      en: "Sera's Love & Timing VN",
      id: 'Takdir Cinta & Tanggal Jadian Sera',
      ja: 'セラの直球恋愛四柱ノベル',
    },
    {
      sel: 'a[data-product-link="sera-love"] .yy-hero-subtitle',
      en: 'Skip empty comfort: discover the exact date & initial of your next romance ($17.90)',
      id: 'Tanpa basa-basi: cek tanggal pasti, lokasi ketemu & inisial jodoh barumu (Rp 149.000)',
      ja: '慰めは不要。次の恋が始まる正確な日付とイニシャルを断言します (¥2,680)',
    },
    {
      sel: 'a[data-product-link="mzb-main"] .yy-hero-pill',
      en: 'MASTER SAJU VN',
      id: 'SAJU UTAMA KOREA',
      ja: '正統四柱ノベル',
    },
    {
      sel: 'a[data-product-link="mzb-main"] .yy-hero-eyebrow',
      en: 'MZ Monk · 10-Chapter Masterpiece',
      id: 'Master Saju MZ · Analisis Lengkap 10 Bab',
      ja: 'MZ法師 · 全10章精密鑑定',
    },
    {
      sel: 'a[data-product-link="mzb-main"] .yy-hero-title',
      en: 'Four Pillars Master Reading',
      id: 'Analisis Karakter & Takdir Saju Korea',
      ja: 'MZ法師の正統四柱推命',
    },
    {
      sel: 'a[data-product-link="mzb-main"] .yy-hero-subtitle',
      en: 'Unfiltered 10-chapter life, wealth, soulmate initial & 2027 turning points',
      id: '10 bab jujur tanpa filter: cinta, karier, puncak finansial, inisial jodoh & hoki 2027',
      ja: '恋愛・財運・運命の相手のイニシャルまで暴く全10章の完全鑑定',
    },
    {
      sel: 'a[data-product-link="reunion-main"] .yy-hero-pill',
      en: 'REUNION SAJU · NEW',
      id: 'BALIKAN MANTAN · BARU',
      ja: '復縁四柱推命 · NEW',
    },
    {
      sel: 'a[data-product-link="reunion-main"] .yy-hero-eyebrow',
      en: '2-Person Red-Thread Clinic',
      id: 'Klinik Benang Merah 2 Tanggal Lahir',
      ja: '二人の赤い糸・復縁処方クリニック',
    },
    {
      sel: 'a[data-product-link="reunion-main"] .yy-hero-title',
      en: 'Guardian Reunion Saju',
      id: 'Saju Balikan & Isi Hati Mantan',
      ja: '私を守る復縁四柱推命',
    },
    {
      sel: 'a[data-product-link="reunion-main"] .yy-hero-subtitle',
      en: 'Their hidden heart temperature, reunion %, and your exact 5-day Golden Window',
      id: 'Suhu rindu tersembunyi mantan, persentase balikan & 5 hari Golden Window chat duluan',
      ja: 'あの人の本音温度・復縁確率・連絡すべきゴールデンタイム5日間を精密診断',
    },
    {
      sel: '#yyFloatingCouponText',
      en: 'Claim $3.00 Welcome Discount (WELCOME3)',
      id: 'Klaim Diskon Member Baru Rp 20.000 (WELCOME20K)',
      ja: '初回登録 ¥400 OFF クーポンを受け取る (WELCOME400)',
    },
    {
      sel: 'a[data-product-link="marriage-destiny"] .yy-hero-pill',
      en: 'SPOUSE PALACE · 6-CH VN',
      id: 'ISTANA JODOH · 6 BAB VN',
      ja: '配偶者宮 · 全6章ノベル',
    },
    {
      sel: 'a[data-product-link="marriage-destiny"] .yy-hero-title',
      en: 'Fated Marriage & Spouse Saju',
      id: 'Saju Pernikahan & Jodoh Sejati',
      ja: '運命の結婚・配偶者鑑定',
    },
    {
      sel: 'a[data-product-link="marriage-destiny"] .yy-hero-subtitle',
      en: 'Your future spouse portrait vibe, career, wealth radar, and exact marriage year & month',
      id: 'Aura wajah calon pasangan, karier, radar finansial & tahun bulan kapan nikah paling tepat',
      ja: '運命の結婚相手の顔立ち印象・職業・年収ポートフォリオ・婚期ピーク年月を6章で精密解読',
    },
    {
      sel: 'a.yy-rail-card[data-product-link="marriage-destiny"] .yy-mini-pill',
      en: 'CORE 4 · SPOUSE',
      id: 'INTI 4 · JODOH',
      ja: '人気4 · 結婚相手',
    },
    {
      sel: 'a.yy-rail-card[data-product-link="marriage-destiny"] .yy-rail-title',
      en: 'Fated Marriage Saju',
      id: 'Saju Kapan Nikah & Jodoh',
      ja: '運命の結婚四柱推命',
    },
    {
      sel: 'a.yy-rail-card[data-product-link="marriage-destiny"] .yy-rail-sub',
      en: 'Spouse face vibe · job · marriage date',
      id: 'Aura wajah · karier · kapan nikah',
      ja: '配偶者の顔立ち・職業・婚期',
    },
    {
      sel: 'a.yy-editorial-card[data-product-link="marriage-destiny"] .yy-editorial-eyebrow',
      en: 'Engraved in Your Day-Branch Spouse Palace',
      id: 'Tertulis di Istana Pasangan Empat Pilar Saju Kamu',
      ja: '日支・配偶者宮に刻まれた伴侶の姿',
    },
    {
      sel: 'a.yy-editorial-card[data-product-link="marriage-destiny"] .yy-editorial-title',
      en: 'Fated Marriage & Spouse Saju',
      id: 'Saju Pernikahan & Takdir Jodoh',
      ja: '運命の結婚・配偶者四柱推命',
    },
    {
      sel: 'a.yy-editorial-card[data-product-link="marriage-destiny"] .yy-editorial-desc',
      en: 'Who you will marry and when: 6-chapter breakdown of spouse aura, career, wealth radar & passing lovers',
      id: 'Siapa jodohmu & kapan nikah: kupas tuntas 6 bab aura pasangan, karier, radar finansial & cinta singgah',
      ja: '誰といつ結婚するのか：配偶者の印象・職業・資産レーダー・すれ違う縁まで全6章で徹底解剖',
    },
    {
      sel: 'a[data-product-link="yeonhwa-couple"] .yy-hero-title',
      en: 'Red-Thread Chemistry Lab',
      id: 'Lab Kecocokan Pasangan Saju',
      ja: '紅縁カップル相性・本音鑑定',
    },
    {
      sel: '#yySectionFree .yy-free-box-title',
      en: '1-Minute Free Personality & Signal Check',
      id: 'Cek Sinyal Cinta & Karakter Gratis (1 Menit)',
      ja: 'まずは無料で1分恋愛シグナル診断',
    },
    {
      sel: '[data-open-quiz="gwansang"] .yy-free-link-title',
      en: 'Free Facial Aura & Fortune Check',
      id: 'Tes Aura Wajah & Keberuntungan Gratis',
      ja: '無料観相・生まれ持った福運テスト',
    },
    {
      sel: '[data-open-quiz="gwansang"] .yy-free-link-desc',
      en: 'Discover what fortune and magnetic charm your features carry in 60 seconds.',
      id: 'Lihat keberuntungan alami dan daya tarik yang tertulis di fitur wajahmu.',
      ja: '目元や輪郭の印象から、初年・中年・晩年の福運スコアをチェック。',
    },
    {
      sel: '[data-open-quiz="signal"] .yy-free-link-title',
      en: 'Free Relationship Signal Sensitivity Test',
      id: 'Tes Kepekaan Sinyal Hubungan Gratis',
      ja: '無料・恋愛シグナル感度チェック',
    },
    {
      sel: '[data-open-quiz="signal"] .yy-free-link-desc',
      en: 'Check how sharply you read texting tempo and mixed romantic signals.',
      id: 'Ukur seberapa peka kamu membaca ritme chat dan sinyal emosi pasangan.',
      ja: '連絡のテンポや感情のサインに対するあなたの感度を1分で診断。',
    },
    {
      sel: '#yySectionResume .yy-eyebrow',
      en: 'CONTINUE READING',
      id: 'LANJUTKAN BACAAN',
      ja: '鑑定の続きを見る',
    },
    // Home Bottom 5-Tab Nav
    {
      sel: '#yyBottomNav button[data-bottom-tab="home"] span',
      en: 'Home',
      id: 'Beranda',
      ja: 'ホーム',
    },
    {
      sel: '#yyBottomNav button[data-bottom-tab="fortune"] span',
      en: 'Daily',
      id: 'Harian',
      ja: '今日の運勢',
    },
    {
      sel: '#yyBottomNav button[data-bottom-tab="chat"] span',
      en: 'Visual VN',
      id: 'Novel VN',
      ja: '対話鑑定',
    },
    {
      sel: '#yyBottomNav button[data-bottom-tab="vault"] span',
      en: 'Vault',
      id: 'Brankas',
      ja: '保管庫',
    },
    {
      sel: '#yyBottomNav button[data-bottom-tab="my"] span',
      en: 'Account',
      id: 'Akun',
      ja: 'マイページ',
    },
    // Sera Visual Novel (sera.html)
    {
      sel: '.sr-intro-eyebrow',
      en: 'Exact Month, Day, Meeting Spot & First Initial',
      id: 'Bulan, Tanggal Pasti, Lokasi Ketemu & Inisial Nama Jodohmu',
      ja: '何月何日・どこで出会うか・イニシャルまで断言する',
    },
    {
      sel: '.sr-calli-main',
      en: "Sera's",
      id: 'Takdir Cinta',
      ja: 'セラの',
    },
    {
      sel: '.sr-calli-sub',
      en: 'Midnight Love Saju',
      id: 'Sera Midnight',
      ja: '直球恋愛四柱',
    },
    {
      sel: '.sr-manifesto',
      en: 'Get comfort somewhere else.\nI only tell you the exact date\nyour next love begins.',
      id: 'Cari basa-basi manis di tempat lain.\nAku hanya kasih tahu tanggal pasti\nkapan kisah cintamu dimulai.',
      ja: '慰めなら他で受けて。\n私はあなたの恋が始まる\n正確な日付だけを教えるわ。',
    },
    {
      sel: '#btnStartWizard',
      en: 'Reveal When My Next Romance Starts',
      id: 'Cek Tanggal Pasti Cintaku Dimulai',
      ja: 'いつ恋が始まるか今すぐ鑑定する',
    },
    {
      sel: '.sr-review-title',
      en: 'Readers Who Unlocked Their Exact Date',
      id: 'Cerita Pembaca yang Sudah Membuka Tanggal Jodohnya',
      ja: '一足先に運命の日付を受け取った読者の声',
    },
    {
      sel: '#btnOpenCheckout',
      en: 'Unlock Full 13-Chapter Reading ($17.90)',
      id: 'Buka Lengkap 13 Bab Sekarang (Rp 149.000)',
      ja: '全13章フル鑑定書を今すぐ解放 (¥2,680)',
    },
    // MZ Monk Visual Novel (mzb.html)
    {
      sel: '.it-sub-calli',
      en: 'MZ MONK ORACLE',
      id: 'MASTER SAJU MZ',
      ja: 'MZ法師・宿命鑑定',
    },
    {
      sel: '.it-main-calli',
      en: 'Master Saju',
      id: 'Empat Pilar',
      ja: '正統四柱推命',
    },
    {
      sel: '#btnStartForm .peony-label',
      en: 'Enter Interactive Visual-Novel Reading',
      id: 'Mulai Analisis Saju Interaktif Sekarang',
      ja: 'MZ法師の対話ノベル鑑定を始める',
    },
    {
      sel: '#btnOpenPaywallLabel',
      en: 'Unlock Full 10-Chapter Dossier ($17.90)',
      id: 'Buka Laporan Lengkap 10 Bab (Rp 149.000)',
      ja: '全10章の完全鑑定書をアンロック (¥2,680)',
    },
  ];

  // Internal Live State
  const state = {
    locale: 'ko',
    sessionId: '',
    marketConfig: null,
    member: null,
    coupons: [],
    orders: [],
    vault: { unlockedBots: [], items: [] },
    activeAccountTab: 'profile',
    checkoutOpts: null,
    selectedTier: 'single',
    selectedGateway: 'paypal',
    selectedCouponCode: '',
    paypalStep: false,
    paypalConfig: {
      liveEnabled: false,
      clientId: null,
      mode: 'live',
      merchantEmail: 'theshin22world@gmail.com',
    },
  };

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch {}
  }

  function safeRemoveStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {}
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeGpLocale(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (!s) return '';
    if (s === 'ms' || s.startsWith('ms-') || s === 'my') return 'id';
    if (s === 'id' || s.startsWith('id-') || s === 'in') return 'id';
    if (s.startsWith('en')) return 'en';
    if (s.startsWith('ja') || s.startsWith('jp')) return 'ja';
    if (s.startsWith('ko') || s.startsWith('kr')) return 'ko';
    return SUPPORTED.includes(s) ? s : '';
  }

  function detectInitialLocale() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const qLang = normalizeGpLocale(params.get('lang') || params.get('locale') || '');
      if (qLang && SUPPORTED.includes(qLang)) {
        safeSetStorage(STORAGE.LOCALE, qLang);
        return qLang;
      }
    } catch {}
    const saved = normalizeGpLocale(safeGetStorage(STORAGE.LOCALE) || '');
    if (saved && SUPPORTED.includes(saved)) {
      safeSetStorage(STORAGE.LOCALE, saved);
      return saved;
    }
    return 'ko';
  }

  function ensureStylesheetLoaded() {
    if (document.querySelector('link[href*="global-platform.css"]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/global-platform.css';
    document.head.appendChild(link);
  }

  function detectActiveBotId() {
    const p = window.location.pathname || '';
    const q = window.location.search || '';
    if (p.includes('reunion') || q.includes('topic=reunion') || document.getElementById('reunionShell')) {
      return 'reunion-main';
    }
    if (
      p.includes('marriage') ||
      p.includes('/bot/880039') ||
      p.includes('/bot/880005') ||
      p.includes('/bot/880053') ||
      q.includes('topic=marriage') ||
      document.getElementById('marriageShell')
    ) {
      return 'marriage-destiny';
    }
    if (p.includes('/bot/880066') || p.includes('mzb') || document.getElementById('mzbShell')) {
      return 'mzb-main';
    }
    if (p.includes('sera') || document.getElementById('srShell') || document.querySelector('.sr-app')) {
      return 'sera-love';
    }
    if (p.includes('edition-b')) return 'edition-b';
    return 'sera-love';
  }

  function formatMoney(amount, currency, locale) {
    const n = Number(amount) || 0;
    if (currency === 'KRW') return `${Math.round(n).toLocaleString('ko-KR')}원`;
    if (currency === 'JPY') return `¥${Math.round(n).toLocaleString('ja-JP')}`;
    if (currency === 'IDR') {
      const dotted = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return `Rp ${dotted}`;
    }
    return `$${n.toFixed(2)}`;
  }

  function showToast(msg) {
    let el = document.getElementById('gpGlobalToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gpGlobalToast';
      el.className = 'gp-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  // ==========================================================================
  // Point ② Partner Initial & Meeting Signal Localization
  // ==========================================================================
  function inferElementFromText(raw) {
    const s = String(raw || '').trim();
    const low = s.toLowerCase();
    if (low.includes('wood') || s.includes('목') || s.includes('木')) return 'Wood';
    if (low.includes('fire') || s.includes('화') || s.includes('火')) return 'Fire';
    if (low.includes('earth') || s.includes('토') || s.includes('土')) return 'Earth';
    if (low.includes('metal') || s.includes('금') || s.includes('金')) return 'Metal';
    if (low.includes('water') || s.includes('수') || s.includes('水')) return 'Water';

    // Map Korean surname clues / Hangul initial groups to 5 Elements
    if (/[ㄱㅋ김강권고구곽]/.test(s)) return 'Wood';
    if (/[ㄴㄷㄹㅌ류나도임노문]/.test(s)) return 'Fire';
    if (/[ㅇㅎ이윤유안오한황홍엄]/.test(s)) return 'Earth';
    if (/[ㅅㅈㅊ서신송정조장최전차주]/.test(s)) return 'Metal';
    if (/[ㅁㅂㅍ박배변표민]/.test(s)) return 'Water';

    // Fallback to logged-in member's Day Element if available
    const memberEl = state.member?.chart?.dayElement;
    if (memberEl && PARTNER_CLUES[memberEl]) return memberEl;
    return 'Wood';
  }

  function getLocalizedPartnerClue(elementKey, locale = state.locale) {
    const loc = SUPPORTED.includes(locale) ? locale : 'en';
    const normEl = PARTNER_CLUES[elementKey] ? elementKey : inferElementFromText(elementKey);
    return PARTNER_CLUES[normEl][loc] || PARTNER_CLUES[normEl].en;
  }

  function getLocalizedPartnerClueDetail(elementKey, locale = state.locale) {
    const loc = SUPPORTED.includes(locale) ? locale : 'en';
    const normEl = PARTNER_CLUES[elementKey] ? elementKey : inferElementFromText(elementKey);
    const full = getLocalizedPartnerClue(normEl, loc);
    const parenIdx = full.indexOf('(');
    return {
      elementKey: normEl,
      locale: loc,
      text: full,
      label: (UI_I18N[loc] || UI_I18N.en).partnerInitialLabel,
      initials: parenIdx > 0 ? full.slice(0, parenIdx).trim() : full,
      signal: parenIdx > 0 ? full.slice(parenIdx + 1).replace(/\)$/, '').trim() : '',
    };
  }

  function localizeVisiblePartnerClueCells(locale) {
    const t = UI_I18N[locale] || UI_I18N.en;

    // 1. MZ Monk .partner-spec-row
    document.querySelectorAll('.partner-spec-row').forEach((row) => {
      const kEl = row.querySelector('.partner-spec-k');
      const vEl = row.querySelector('.partner-spec-v');
      if (!kEl || !vEl) return;

      if (row.dataset.gpOrigKoK === undefined) {
        row.dataset.gpOrigKoK = kEl.textContent;
        row.dataset.gpOrigKoVHtml = vEl.innerHTML;
        row.dataset.gpOrigKoVText = vEl.textContent;
      }

      const origK = row.dataset.gpOrigKoK || '';
      if (origK.includes('성씨')) {
        if (locale === 'ko') {
          kEl.textContent = row.dataset.gpOrigKoK;
          vEl.innerHTML = row.dataset.gpOrigKoVHtml;
        } else {
          const elKey = inferElementFromText(row.dataset.gpOrigKoVText);
          const detail = getLocalizedPartnerClueDetail(elKey, locale);
          kEl.textContent = t.partnerInitialLabel;
          vEl.innerHTML = `<span class="blur-tok" data-lock-trigger="1">${escapeHtml(detail.initials)}</span> · ${escapeHtml(detail.signal)}`;
        }
      }
    });

    // 2. Sera .sr-borderless-clue
    document.querySelectorAll('.sr-borderless-clue').forEach((cell) => {
      const kEl = cell.querySelector('.sr-clue-label');
      const vEl = cell.querySelector('.sr-clue-val');
      if (!kEl || !vEl) return;

      if (cell.dataset.gpOrigKoK === undefined) {
        cell.dataset.gpOrigKoK = kEl.textContent;
        cell.dataset.gpOrigKoVHtml = vEl.innerHTML;
        cell.dataset.gpOrigKoVText = vEl.textContent;
      }

      const origK = cell.dataset.gpOrigKoK || '';
      if (origK.includes('성씨') || origK.includes('초성')) {
        if (locale === 'ko') {
          kEl.textContent = cell.dataset.gpOrigKoK;
          vEl.innerHTML = cell.dataset.gpOrigKoVHtml;
        } else {
          const elKey = inferElementFromText(cell.dataset.gpOrigKoVText);
          kEl.textContent = t.partnerInitialLabel;
          vEl.textContent = getLocalizedPartnerClue(elKey, locale);
        }
      }
    });

    // 3. Generic [data-partner-element] slots (for Reunion or custom funnels)
    document.querySelectorAll('[data-partner-element]').forEach((node) => {
      const elKey = node.dataset.partnerElement || 'Wood';
      node.textContent = getLocalizedPartnerClue(elKey, locale);
    });
  }

  // ==========================================================================
  // Backend API Client
  // ==========================================================================
  async function apiFetch(endpoint, method = 'GET', bodyObj = null) {
    const opts = {
      method,
      headers: { Accept: 'application/json' },
    };
    if (bodyObj) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(bodyObj);
    }
    const resp = await fetch(endpoint, opts);
    const data = await resp.json();
    if (!resp.ok || data.ok === false) {
      throw new Error(data.error || `HTTP ${resp.status}`);
    }
    return data;
  }

  function applyBootstrapPayload(data) {
    if (!data) return;
    if (data.locale) state.locale = data.locale;
    if (data.sessionId) {
      state.sessionId = data.sessionId;
      if (data.sessionId === 'logged_out') {
        safeSetStorage(STORAGE.LOGGED_OUT, '1');
      } else {
        safeRemoveStorage(STORAGE.LOGGED_OUT);
        safeSetStorage(STORAGE.SESSION_PREFIX + state.locale, data.sessionId);
      }
    }
    if (data.marketConfig) state.marketConfig = data.marketConfig;
    state.paypalConfig = data.paypal || state.paypalConfig || { liveEnabled: false };
    state.member = data.member || null;
    state.coupons = Array.isArray(data.coupons) ? data.coupons : [];
    state.orders = Array.isArray(data.orders) ? data.orders : [];
    state.vault = data.vault || { unlockedBots: [], items: [] };

    // Sync unlocked bots from server vault into localStorage ONLY for live checkout orders (or keep existing client unlock flags)
    syncHomeShellWithPlatform();
    renderControlBar();
  }

  async function bootstrapLocale(locale) {
    const isLoggedOut = safeGetStorage(STORAGE.LOGGED_OUT) === '1';
    const savedSess = isLoggedOut ? 'logged_out' : safeGetStorage(STORAGE.SESSION_PREFIX + locale) || '';
    try {
      const data = await apiFetch(
        `/api/platform/bootstrap?locale=${encodeURIComponent(locale)}&sessionId=${encodeURIComponent(savedSess)}`
      );
      applyBootstrapPayload(data);
    } catch {
      // Offline / static fallback if API not yet mounted
      renderControlBar();
    }
  }

  // ==========================================================================
  // Top Market & Member Control Bar
  // ==========================================================================
  function mountControlBar() {
    if (document.getElementById('gpControlBar')) return document.getElementById('gpControlBar');

    const bar = document.createElement('div');
    bar.id = 'gpControlBar';
    bar.className = 'gp-control-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Global Market & Account Control');

    const yySticky = document.querySelector('#yyAppFrame .yy-sticky-top');
    const yyFrame = document.getElementById('yyAppFrame');
    const mzbShell = document.getElementById('mzbShell');
    const srShell = document.getElementById('srShell') || document.querySelector('.sr-app');
    const reunionShell = document.getElementById('reunionShell') || document.getElementById('ruAppShell');
    const ruDupBar = document.getElementById('ruLocaleBar');
    if (ruDupBar) ruDupBar.style.display = 'none';

    if (yySticky) {
      yySticky.insertBefore(bar, yySticky.firstChild);
    } else if (yyFrame) {
      yyFrame.insertBefore(bar, yyFrame.firstChild);
    } else if (mzbShell) {
      mzbShell.insertBefore(bar, mzbShell.firstChild);
    } else if (srShell) {
      srShell.insertBefore(bar, srShell.firstChild);
    } else if (reunionShell) {
      reunionShell.insertBefore(bar, reunionShell.firstChild);
    } else {
      bar.classList.add('is-wide-dock');
      document.body.appendChild(bar);
    }

    return bar;
  }

  function getActiveCouponBadgeText() {
    const active = (state.coupons || []).find((c) => c.status === 'ACTIVE' || c.status === 'AVAILABLE_ON_SIGNUP');
    if (active && active.displayDiscount) return active.displayDiscount;
    if (state.locale === 'en') return '-$3.00';
    if (state.locale === 'id') return '-Rp 20rb';
    if (state.locale === 'ja') return '-¥400';
    return '-2,000원';
  }

  function renderControlBar() {
    const bar = mountControlBar();
    const t = UI_I18N[state.locale] || UI_I18N.ko;
    const memberLabel = state.member
      ? state.member.name.split(' ')[0]
      : t.loginBtn;
    const couponText = getActiveCouponBadgeText();

    bar.innerHTML = `
      <div class="gp-lang-group" role="tablist" aria-label="Language & Market">
        ${SUPPORTED.map(
          (code) => `
          <button type="button" class="gp-lang-btn ${state.locale === code ? 'is-active' : ''}" data-gp-set-lang="${code}">
            ${code.toUpperCase()}
          </button>`
        ).join('')}
      </div>
      <div class="gp-right-pills">
        <button type="button" class="gp-pill-btn is-coupon" id="gpBtnOpenCoupons" title="Coupon Wallet">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
          <span class="gp-pill-text">${escapeHtml(couponText)}</span>
        </button>
        <button type="button" class="gp-pill-btn" id="gpBtnMemberAction" title="Member Account">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
          <span class="gp-pill-text">${escapeHtml(memberLabel)}</span>
        </button>
      </div>
    `;

    bar.querySelectorAll('[data-gp-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLocale(btn.dataset.gpSetLang);
      });
    });

    const cpnBtn = bar.querySelector('#gpBtnOpenCoupons');
    if (cpnBtn) {
      cpnBtn.addEventListener('click', () => openCouponWallet());
    }

    const memBtn = bar.querySelector('#gpBtnMemberAction');
    if (memBtn) {
      memBtn.addEventListener('click', () => {
        if (state.member) {
          openAccountDrawer('profile');
        } else {
          openAuthModal();
        }
      });
    }
  }

  // ==========================================================================
  // Sync with Home (yongyong-home.html) #yyViewMy & #yyViewVault & Header Pill
  // ==========================================================================
  function syncHomeShellWithPlatform() {
    const isHome = Boolean(document.getElementById('yyAppFrame'));
    if (!isHome) return;

    const m = state.member;
    const loc = state.locale;

    if (!m && loc !== 'ko') {
      const dmPillText = document.getElementById('yyDayMasterText');
      if (dmPillText && /[가-힣]/.test(dmPillText.textContent || '')) {
        const hanjaMatch = (dmPillText.textContent || '').match(/[甲乙丙丁戊己庚辛壬癸][木火土金水]?/);
        const h = hanjaMatch ? hanjaMatch[0] : '丁火';
        dmPillText.textContent =
          loc === 'ja' ? `${h} マイ命式設定` : loc === 'id' ? `${h} Profil Saju Saya` : `${h} My Birth Chart`;
      }
    }

    if (m) {
      // Update header Day-Master pill & user name spans
      const dmPillText = document.getElementById('yyDayMasterText');
      if (dmPillText && m.chart) {
        dmPillText.textContent =
          loc === 'ko'
            ? `${m.chart.stemHanja} ${m.name}님 · ${m.chart.dayMasterLabel}`
            : `${m.name.split(' ')[0]} · ${m.chart.dayMasterLabel}`;
      }

      document.querySelectorAll('.js-user-name').forEach((el) => {
        el.textContent = m.name;
      });

      const resumeHeading = document.getElementById('yyResumeHeading');
      if (resumeHeading) {
        resumeHeading.textContent =
          loc === 'ko'
            ? `${m.name}님 리포트가 준비됐어요`
            : loc === 'ja'
            ? `${m.name}様の精密命式レポート`
            : loc === 'id'
            ? `Laporan Saju ${m.name.split(' ')[0]} Siap Dibaca`
            : `${m.name.split(' ')[0]}'s Four Pillars Dossier Ready`;
      }

      const resumeMeta = document.getElementById('yyResumeBirthMeta');
      if (resumeMeta && m.chart) {
        resumeMeta.textContent = `${m.birthDate} ${m.birthHour} · ${m.chart.dayMasterLabel}`;
      }

      // Sync 4 Pillars on Home & My Tab
      const p = m.chart?.pillars || {};
      const mapIds = [
        ['yyPillarHour', p.hour],
        ['yyPillarDay', p.day],
        ['yyPillarMonth', p.month],
        ['yyPillarYear', p.year],
        ['yyMyHourPillar', p.hour],
        ['yyMyDayPillar', p.day],
        ['yyMyMonthPillar', p.month],
        ['yyMyYearPillar', p.year],
      ];
      for (const [id, val] of mapIds) {
        const node = document.getElementById(id);
        if (node && val) node.textContent = val;
      }

      const myNameLine = document.getElementById('yyMyNameLine');
      if (myNameLine) {
        const gLabel =
          loc === 'ko'
            ? m.gender === 'male' ? '남성' : '여성'
            : m.gender === 'male' ? 'Male' : 'Female';
        myNameLine.textContent = `${m.name} (${gLabel}) · ${m.providerBadge || ''}`;
      }

      const myBirthLine = document.getElementById('yyMyBirthLine');
      if (myBirthLine) {
        myBirthLine.textContent = `${m.birthDate} · ${m.birthHour} · ${m.cityLabel || m.timezone}`;
      }

      const myBadge = document.getElementById('yyMyIlganBadge');
      if (myBadge && m.chart) {
        myBadge.textContent = m.chart.dayMasterLabel;
      }

      const myOheng = document.getElementById('yyMyOhengLine');
      if (myOheng && m.chart) {
        myOheng.textContent = loc === 'ko' ? m.chart.ohengTextKo : m.chart.ohengTextGlobal;
      }
    }

    // Country-Native Promo & Birth-Chart Vault Sync Replacement (eliminates Korean-only Kakao / 2,000 KRW in EN · MS · JA)
    const saveSec = document.getElementById('yyKakaoSaveSection');
    if (saveSec) {
      const titleEl = saveSec.querySelector('.yy-kakao-save-title');
      const descEl = saveSec.querySelector('.yy-kakao-save-desc');
      const thumbLabelEl = saveSec.querySelector('.yy-kakao-thumb-label');
      const chipEl = document.getElementById('yyKakaoBirthChip');
      const saveBtn = document.getElementById('yyKakaoSaveBtn');
      const saveBtnLbl = document.getElementById('yyKakaoSaveBtnLabel');
      const saveSvg = saveBtn?.querySelector('svg');
      const skipBtn = document.getElementById('yyKakaoSkipBtn');
      const uName = m?.name || (loc === 'ko' ? '서연' : loc === 'ja' ? '美咲' : loc === 'id' ? 'Nadia' : 'Emma');
      const bDate = (m?.birthDate || '1997-05-15').replace(/-/g, '.');

      if (loc === 'ko') {
        if (titleEl) titleEl.innerHTML = `<span class="js-user-name">${escapeHtml(uName)}</span>님, 보던 사주 저장해 둘까요?`;
        if (descEl) descEl.innerHTML = `카카오로 저장해 두면 <strong>다음엔 생일 다시 안 적어도 돼요.</strong> 다른 폰에서도 그대로 볼 수 있고요.`;
        if (thumbLabelEl) thumbLabelEl.textContent = '생일 입력 완료';
        if (chipEl) chipEl.textContent = `생년월일 ${bDate}`;
        if (saveBtn) {
          saveBtn.style.background = '#FEE500';
          saveBtn.style.color = '#191919';
        }
        if (saveSvg) saveSvg.style.display = '';
        if (saveBtnLbl) saveBtnLbl.textContent = '카카오로 3초 만에 저장';
        if (skipBtn) skipBtn.textContent = '다음에 할게요';
      } else {
        const copyMap = {
          en: {
            t: `${escapeHtml(uName)}, sync your Four-Pillars chart to your Vault?`,
            d: `Sync with Google or Email in 3 seconds so <strong>you never re-enter your birth date</strong> and unlock across any device.`,
            tl: 'Birth Chart Ready',
            ch: `Solar Birth · ${bDate}`,
            btn: 'Sync Chart & Claim $3.00 Welcome Off',
            sk: 'Maybe later',
          },
          id: {
            t: `${escapeHtml(uName)}, simpan profil Empat Pilar Saju ke Brankas kamu?`,
            d: `Sinkronkan via Google atau Email dalam 3 detik supaya <strong>kamu tidak perlu ketik ulang tanggal lahir</strong> di HP atau perangkat lain.`,
            tl: 'Profil Saju Siap',
            ch: `Tanggal Lahir · ${bDate}`,
            btn: 'Simpan Profil & Klaim Diskon Rp 20.000',
            sk: 'Nanti saja',
          },
          ja: {
            t: `${escapeHtml(uName)}さん、鑑定中の四柱命式を保管庫に保存しますか？`,
            d: `Googleまたはメールで3秒連携すると、<strong>次回から生年月日の再入力が不要</strong>になり別端末でも閲覧できます。`,
            tl: '生年月日入力済',
            ch: `生年月日 ${bDate}`,
            btn: '3秒で命式保存 · 初回 ¥400 OFF 受取',
            sk: 'あとで登録する',
          },
        };
        const c = copyMap[loc] || copyMap.en;
        if (titleEl) titleEl.innerHTML = c.t;
        if (descEl) descEl.innerHTML = c.d;
        if (thumbLabelEl) thumbLabelEl.textContent = c.tl;
        if (chipEl) chipEl.textContent = c.ch;
        if (saveBtn) {
          saveBtn.style.background = 'linear-gradient(180deg, #F5DCA8 0%, #C9A961 100%)';
          saveBtn.style.color = '#1A1208';
        }
        if (saveSvg) saveSvg.style.display = 'none';
        if (saveBtnLbl) saveBtnLbl.textContent = c.btn;
        if (skipBtn) skipBtn.textContent = c.sk;
      }
    }

    // Localize First-Visit Coupon Bottom Sheet (#yyCouponModal) so zero Korean/Kakao shows in EN · MS · JA
    const cModal = document.getElementById('yyCouponModal');
    if (cModal) {
      const mTitle = document.getElementById('yyCouponModalTitle');
      const mKicker = cModal.querySelector('.yy-coupon-kicker');
      const mAmt = cModal.querySelector('.yy-coupon-amount');
      const mSub = cModal.querySelector('.yy-coupon-sub');
      const mNote = cModal.querySelector('.yy-coupon-limit-note');
      const mBtn = document.getElementById('yyClaimCouponBtn');
      const mBtnTxt = document.getElementById('yyClaimCouponBtnText');
      const mBtnSvg = mBtn?.querySelector('svg');
      const mForfeit = document.getElementById('yyForfeitCouponBtn');

      if (loc === 'ko') {
        if (mTitle) mTitle.textContent = '지금 닫으면 2,000원이 사라져요';
        if (mKicker) mKicker.textContent = '첫 가입 할인 쿠폰';
        if (mAmt) mAmt.textContent = '2,000원';
        if (mSub) mSub.textContent = '카카오로 가입하고 받기';
        if (mNote) mNote.textContent = '선착순 첫 가입 한정 · 재발급 없음';
        if (mBtn) {
          mBtn.style.background = '#FEE500';
          mBtn.style.color = '#191919';
        }
        if (mBtnSvg) mBtnSvg.style.display = '';
        if (mBtnTxt) mBtnTxt.textContent = '카카오로 2천원 받기';
        if (mForfeit) mForfeit.textContent = '쿠폰 포기하고 그냥 볼래요';
      } else {
        const modalCopy = {
          en: {
            h: 'Wait: your $3.00 welcome voucher is still unclaimed',
            k: 'FIRST-VISIT WELCOME VOUCHER',
            a: '$3.00 OFF',
            s: 'Auto-applied via Email / Google Vault (Code: WELCOME3)',
            n: 'Valid on any Single or Complete Bundle reading',
            b: 'Claim $3.00 Welcome Off Now',
            f: 'Continue without discount',
          },
          id: {
            h: 'Tunggu sebentar: voucher sambutan Rp 20.000 kamu belum diklaim',
            k: 'VOUCHER MEMBER BARU',
            a: 'DISKON Rp 20.000',
            s: 'Otomatis aktif via Google / Email (Kode: WELCOME20K)',
            n: 'Berlaku untuk Bacaan Lengkap Tunggal maupun Paket Takdir Lengkap',
            b: 'Klaim Diskon Rp 20.000 Sekarang',
            f: 'Lanjut tanpa diskon',
          },
          ja: {
            h: '今閉じると初回 ¥400 OFF クーポンが未適用のままになります',
            k: '初回限定ウェルカムクーポン',
            a: '¥400 OFF',
            s: 'Google・メール連携ですぐ自動適用 (コード: WELCOME400)',
            n: '全鑑定レポート・コンプリートパック対象',
            b: '今すぐ ¥400 OFF クーポンを受け取る',
            f: 'クーポンを使わずに見る',
          },
        };
        const mc = modalCopy[loc] || modalCopy.en;
        if (mTitle) mTitle.textContent = mc.h;
        if (mKicker) mKicker.textContent = mc.k;
        if (mAmt) mAmt.textContent = mc.a;
        if (mSub) mSub.textContent = mc.s;
        if (mNote) mNote.textContent = mc.n;
        if (mBtn) {
          mBtn.style.background = 'linear-gradient(180deg, #F5DCA8 0%, #C9A961 100%)';
          mBtn.style.color = '#1A1208';
        }
        if (mBtnSvg) mBtnSvg.style.display = 'none';
        if (mBtnTxt) mBtnTxt.textContent = mc.b;
        if (mForfeit) mForfeit.textContent = mc.f;
      }
    }

    // Sync Coupon Box & Floating Coupon Bar on Home
    const activeCoupons = (state.coupons || []).filter((c) => c.status === 'ACTIVE');
    const primaryCoupon = activeCoupons[0] || state.marketConfig?.couponsCatalog?.[0];

    const cpnCount = document.getElementById('yyMyCouponCount');
    if (cpnCount) {
      cpnCount.textContent =
        loc === 'ko' ? `${activeCoupons.length}장` : `${activeCoupons.length} Active`;
    }

    const floatingBar = document.getElementById('yyFloatingCouponBar');
    const floatingText = document.getElementById('yyFloatingCouponText');
    if (floatingBar) {
      const kakaoBubble = floatingBar.querySelector('svg');
      if (loc === 'ko') {
        floatingBar.style.background = '';
        floatingBar.style.color = '';
        if (kakaoBubble) kakaoBubble.style.display = '';
      } else {
        floatingBar.style.background = 'linear-gradient(90deg, #F5DCA8 0%, #C9A961 100%)';
        floatingBar.style.color = '#1A1208';
        if (kakaoBubble) kakaoBubble.style.display = 'none';
      }
    }
    if (floatingText && primaryCoupon) {
      floatingText.textContent =
        loc === 'ko'
          ? `${primaryCoupon.title} (${primaryCoupon.code})`
          : `${primaryCoupon.title} · Code: ${primaryCoupon.code}`;
    }

    // Full Dictionary Localization for Home Rails, Headings, Pills & Editorial Cards (with lossless KO restore)
    const ilganEye = document.getElementById('yyIlganRailEyebrow');
    const ilganHead = document.getElementById('yyIlganRailHeading');
    if (ilganEye && ilganHead) {
      const dm = m?.chart?.dayMasterLabel || (loc === 'ko' ? '丁火 · 정화' : 'Day Master');
      const uName = m?.name || (loc === 'ko' ? '서연' : loc === 'ja' ? '美咲' : loc === 'id' ? 'Nadia' : 'Emma');
      if (loc === 'ko') {
        ilganEye.textContent = `丁火 · ${uName}님과 같은 일간`;
        ilganHead.textContent = `丁火 · 정화 일간들이 꼭 보던 사주`;
      } else if (loc === 'ja') {
        ilganEye.textContent = `${dm} · ${uName}さんと同じ日干タイプ`;
        ilganHead.textContent = `同じ日干の読者が最も読んでいる鑑定`;
      } else if (loc === 'id') {
        ilganEye.textContent = `${dm} · Pembaca dengan Elemen Hari Lahir Sama seperti ${uName}`;
        ilganHead.textContent = `Bacaan Saju Paling Banyak Dibuka untuk Elemen Kamu`;
      } else {
        ilganEye.textContent = `${dm} · Readers Sharing ${uName}'s Day Master`;
        ilganHead.textContent = `Most Unlocked Readings For Your Day Pillar`;
      }
    }

    const HOME_PHRASE_MAP = {
      '가장 먼저 만나보는 핵심 사주 3종': { en: '4 CORE FLAGSHIP VISUAL-NOVEL READINGS', id: '4 BACAAN UTAMA SAJU KOREA POPULER', ja: 'まず体験すべき代表4大プレミアム鑑定' },
      '핵심 사주 3종 우선 오픈 · 순차 확장 라인업': { en: 'ALL FLAGSHIP & UPCOMING READINGS', id: 'KOLEKSI LENGKAP BACAAN SAJU KOREA', ja: '全ラインナップ・順次公開シリーズ' },
      '2030 실시간 인기': { en: 'TRENDING RIGHT NOW', id: 'TRENDING DI INDONESIA', ja: 'リアルタイム人気ランキング' },
      '지금 가장 많이 열람 중인 연애·재회 사주': { en: 'Most Unlocked Love, Reunion & Marriage Readings', id: 'Bacaan Cinta, Balikan Mantan & Jodoh Paling Populer', ja: '今もっとも読まれている恋愛・復縁・結婚鑑定' },
      '실제 이용 후기': { en: 'VERIFIED READER REVIEWS', id: 'ULASAN ASLI PEMBACA', ja: '実際の鑑定レビュー' },
      '먼저 본 사람들의 이야기': { en: 'What Readers Discovered In Their Chart', id: 'Cerita Mereka yang Sudah Membuka Saju', ja: '一足先に命式を解読した読者の声' },
      '내 연애는 언제 시작될까?': { en: 'When Does My Next Real Romance Begin?', id: 'Kapan Kisah Cinta Baruku Dimulai?', ja: '私の次の恋はいつ始まる？' },
      '그 사람과 나, 얼마나 잘 맞을까?': { en: 'Marriage Timing & Deep Spouse Chemistry', id: 'Kapan Nikah & Kecocokan Jodoh Sejati', ja: '結婚の時期と運命の相手との相性' },
      '끝난 인연에도 다음이 있을까?': { en: 'Is That Broken Red Thread Truly Over?', id: 'Masih Adakah Peluang Balikan Sama Mantan?', ja: '途切れたご縁に、もう一度続きはある？' },
      '돈도 일도, 내 길을 찾고 싶을 때': { en: 'Wealth Ceiling, Career Pivot & Life Direction', id: 'Puncak Finansial, Karier & Arah Hidup 2027', ja: '金運・転職・人生の転機を知りたいとき' },
      'MZ 법사 정통사주': { en: 'MZ Monk Master Four-Pillars', id: 'Analisis Saju Korea Master MZ', ja: 'MZ法師 正統四柱推命' },
      '홍련의 연애사주': { en: "Sera's Midnight Love Saju", id: 'Takdir Cinta Sera Midnight', ja: 'セラの直球恋愛四柱推命' },
      '나를 지키는 재회사주': { en: 'Guardian Reunion Saju', id: 'Saju Balikan & Isi Hati Mantan', ja: '私を守る復縁四柱推命' },
      '운명의 결혼사주': { en: 'Fated Marriage & Spouse Saju', id: 'Saju Pernikahan & Jodoh Sejati', ja: '運命の結婚四柱推命' },
      '자미두수 10년 대운': { en: '10-Year Major Luck Cycle', id: 'Siklus Hoki Besar 10 Tahun', ja: '紫微斗数 10年大運' },
      '연화의 궁합연구소': { en: 'Red-Thread Couple Lab', id: 'Lab Kecocokan Pasangan Saju', ja: '紅縁カップル相性研究所' },
      '황금열쇠 재물운': { en: 'Golden Key Wealth Vault', id: 'Kunci Emas Rezeki & Finansial', ja: '黄金の鍵・財運鑑定' },
      '삼신할매 임신사주': { en: 'Fertility & Family Blessing', id: 'Saju Keturunan & Keluarga', ja: '子宝・家族運四柱' },
      '솔로탈출 연애 사주': { en: 'Solo Escape Romance Timing', id: 'Saju Lepas Lajang & Cinta Baru', ja: '恋人ができる時期鑑定' },
      '유혹사주': { en: 'Fatal Attraction Aura', id: 'Saju Daya Tarik & Pesona', ja: '魅惑・モテ期四柱' },
      '자미두수 궁합': { en: 'Deep Astral Compatibility', id: 'Kecocokan Bintang Timur', ja: '紫微斗数 カップル相性' },
      '도깨비 재회사주': { en: 'Midnight Ex-Mind Decoder', id: 'Isi Hati Terdalam Mantan', ja: '真夜中の復縁本音鑑定' },
      '베딕 점성술 재회운': { en: 'Astral Return Window', id: 'Waktu Balikan Astrologi', ja: '占星術・復縁タイミング' },
      '천궁 점성술': { en: 'Celestial Career Map', id: 'Peta Karier Astronomi', ja: '天宮キャリア占星術' },
      '위로 대신 연애 시작 날짜': { en: 'Exact month, day & partner initial', id: 'Tanggal pasti & inisial nama jodoh', ja: '慰め抜きの恋愛開始日・イニシャル' },
      '그 사람의 후회 지수와 재회 타이밍': { en: 'Ex regret % & 5-day Golden Window', id: 'Suhu rindu mantan & 5 hari waktu emas', ja: 'あの人の未練温度と復縁ゴールデンタイム' },
      '배우자의 외모·직업·혼인 적기': { en: 'Spouse aura · career · marriage date', id: 'Aura wajah · karier · kapan nikah', ja: '結婚相手の顔立ち・職業・婚期' },
      '미래 배우자의 외모·직업·성격': { en: 'Future spouse face · job · character', id: 'Wajah · karier · karakter calon jodoh', ja: '未来の伴侶の印象・職業・性格' },
      '혼인 적기와 배우자 복 정밀 분석': { en: 'Peak marriage year/month & wealth radar', id: 'Tahun nikah terbaik & radar finansial pasangan', ja: '婚期ピーク年月と配偶者資産レーダー' },
      '오픈 예정': { en: 'COMING SOON', id: 'SEGERA HADIR', ja: '公開予定' },
      'TOP 1 · 평생총운': { en: 'CORE 1 · LIFE & WEALTH', id: 'INTI 1 · TAKDIR & KARIER', ja: '人気1 · 総合・財運' },
      'TOP 2 · 연애·인연': { en: 'CORE 2 · LOVE DATE', id: 'INTI 2 · TANGGAL CINTA', ja: '人気2 · 恋愛・出会い' },
      'TOP 3 · 재회·속마음': { en: 'CORE 3 · REUNION RX', id: 'INTI 3 · BALIKAN MANTAN', ja: '人気3 · 復縁・本音' },
      'TOP 4 · 결혼·배우자': { en: 'CORE 4 · SPOUSE', id: 'INTI 4 · JODOH SEJATI', ja: '人気4 · 結婚・伴侶' },
      'TOP 4 · 혼인 적기': { en: 'CORE 4 · MARRIAGE DATE', id: 'INTI 4 · KAPAN NIKAH', ja: '人気4 · 婚期ピーク' },
      'NEW · 배우자 인상': { en: 'NEW · SPOUSE PORTRAIT', id: 'BARU · WAJAH JODOH', ja: 'NEW · 配偶者の顔立ち' },
    };

    document
      .querySelectorAll(
        '#yyViewHome .yy-eyebrow, #yyViewHome .yy-h2, #yyViewHome .yy-rail-title, #yyViewHome .yy-rail-sub, #yyViewHome .yy-mini-pill, #yyViewHome .yy-soon-ribbon, #yyViewHome .yy-tag-soon'
      )
      .forEach((el) => {
        if (el.id === 'yyIlganRailEyebrow' || el.id === 'yyIlganRailHeading') return;
        if (el.querySelector('.js-user-name')) return;
        if (!el.dataset.koOrig) {
          el.dataset.koOrig = (el.textContent || '').trim();
        }
        const orig = el.dataset.koOrig;
        if (loc === 'ko') {
          el.textContent = orig;
        } else if (HOME_PHRASE_MAP[orig] && HOME_PHRASE_MAP[orig][loc]) {
          el.textContent = HOME_PHRASE_MAP[orig][loc];
        }
      });

    const myCouponBox = document.getElementById('yyMyCouponBox');
    if (myCouponBox && primaryCoupon) {
      myCouponBox.innerHTML = `
        <div>
          <div style="font-size:11.5px;color:#f2cc7a;font-weight:800;">${escapeHtml(primaryCoupon.code)}</div>
          <div style="font-size:18px;font-weight:900;color:#ffffff;margin:2px 0;">${escapeHtml(primaryCoupon.title)}</div>
          <div style="font-size:12px;color:#9a9a9a;">${escapeHtml(primaryCoupon.description || '')}</div>
        </div>
        <button type="button" class="gp-promo-apply-btn" id="gpHomeOpenWalletBtn">
          ${loc === 'ko' ? '쿠폰함 열기' : loc === 'ja' ? '一覧を見る' : loc === 'id' ? 'Buka Dompet Kupon' : 'Open Wallet'}
        </button>
      `;
      myCouponBox.querySelector('#gpHomeOpenWalletBtn')?.addEventListener('click', () => openCouponWallet());
    }

    // Inject Live Saved Payment Methods + Order Receipt Ledger into #yyViewMy
    const myView = document.getElementById('yyViewMy');
    if (myView) {
      let extra = document.getElementById('gpHomeMyExtraLedger');
      if (!extra) {
        extra = document.createElement('div');
        extra.id = 'gpHomeMyExtraLedger';
        myView.appendChild(extra);
      }
      const t = UI_I18N[loc] || UI_I18N.en;
      const methods = m?.savedPaymentMethods || [];
      extra.innerHTML = `
        <div class="yy-panel-card" style="margin-top:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <strong style="font-size:15px;font-weight:800;">${escapeHtml(t.savedPayTitle)}</strong>
            <button type="button" class="yy-filter-reset" id="gpHomeManageAcctBtn" style="padding:4px 10px;font-size:11.5px;">
              ${loc === 'ko' ? '통합 계정·영수증 관리' : 'Manage Account'}
            </button>
          </div>
          ${
            methods.length
              ? methods
                  .map(
                    (pm) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,0.04);margin-bottom:6px;font-size:12.5px;">
                  <div>
                    <strong style="color:#fff;">${escapeHtml(pm.label)}</strong>
                    <div style="font-size:11px;color:#9a9a9a;">${escapeHtml(pm.detail || '')}</div>
                  </div>
                  ${pm.isDefault ? '<span class="gp-badge is-green">PRIMARY</span>' : ''}
                </div>`
                  )
                  .join('')
              : `<div style="font-size:12.5px;color:#9a9a9a;">PayPal Express · Local PG Ready</div>`
          }
        </div>
        <div class="yy-panel-card" style="margin-top:12px;">
          <strong style="display:block;font-size:15px;font-weight:800;margin-bottom:10px;">
            ${loc === 'ko' ? '결제 및 영수증 내역 (PayPal / PG)' : loc === 'ja' ? '決済・領収書履歴' : loc === 'id' ? 'Riwayat Pembayaran & Bukti Resmi' : 'Payment & Receipt History'}
          </strong>
          ${
            state.orders.length
              ? state.orders
                  .map(
                    (ord) => `
                <div style="padding:13px 14px;border-radius:14px;background:rgba(255,255,255,0.045);margin-bottom:8px;">
                  <div style="display:flex;justify-content:space-between;gap:8px;">
                    <strong style="font-size:13px;color:#fff;">${escapeHtml(ord.title)}</strong>
                    <strong style="font-size:13px;color:#f2cc7a;white-space:nowrap;">${escapeHtml(
                      ord.displayFinalAmount || formatMoney(ord.finalAmount, ord.currency, loc)
                    )}</strong>
                  </div>
                  <div style="font-size:11px;color:#9a9a9a;margin-top:4px;line-height:1.45;">
                    Order: <code>${escapeHtml(ord.orderId)}</code> · Capture: <code>${escapeHtml(ord.paypalCaptureId)}</code><br/>
                    ${escapeHtml(ord.paymentMethod)} · <span style="color:#4ade80;font-weight:700;">${escapeHtml(ord.status)}</span>
                  </div>
                  <a href="${escapeHtml(ord.reportUrl || '/sera.html?unlocked=1')}" class="gp-link-btn">${escapeHtml(t.openReadingBtn)}</a>
                </div>`
                  )
                  .join('')
              : `<div style="font-size:12.5px;color:#9a9a9a;">${escapeHtml(t.noOrders)}</div>`
          }
        </div>
      `;
      extra.querySelector('#gpHomeManageAcctBtn')?.addEventListener('click', () => openAccountDrawer('profile'));
    }

    // Sync Vault Tab (#yyVaultList) with server-side unlocked readings
    const vaultWrap = document.getElementById('yyVaultList');
    if (vaultWrap && state.vault?.items?.length) {
      const t = UI_I18N[loc] || UI_I18N.en;
      vaultWrap.innerHTML = state.vault.items
        .map(
          (item) => `
          <a href="${escapeHtml(item.url || '/sera.html?unlocked=1')}" class="yy-counselor-card">
            <div class="yy-counselor-thumb">
              <img src="${escapeHtml(item.thumb || '/assets/sera/hero_match.jpg')}" alt="${escapeHtml(item.title)}" />
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                <strong style="font-size:14.5px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.title)}</strong>
                <span class="yy-resume-badge">${escapeHtml(item.status || 'UNLOCKED')}</span>
              </div>
              <div style="font-size:11.5px;color:#9a9a9a;">
                ${escapeHtml(m?.name || '')} · ${escapeHtml(item.orderId || '')}
              </div>
              <div style="font-size:12px;color:#ff8566;font-weight:700;margin-top:6px;">${escapeHtml(t.openReadingBtn)}</div>
            </div>
          </a>`
        )
        .join('');
    }
  }

  // ==========================================================================
  // Modal Container Factory
  // ==========================================================================
  function getOrCreateBackdrop(id) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'gp-backdrop';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.addEventListener('click', (e) => {
        if (e.target === el) el.classList.remove('is-open');
      });
      document.body.appendChild(el);
    }
    return el;
  }

  function closeBackdrop(id) {
    document.getElementById(id)?.classList.remove('is-open');
  }

  // ==========================================================================
  // 1. Localized Login / Sign-Up Modal (openAuthModal)
  // ==========================================================================
  function openAuthModal(opts = {}) {
    const loc = state.locale;
    const t = UI_I18N[loc] || UI_I18N.en;
    const mkt = state.marketConfig || {};
    const preset = mkt.presetPreview;
    const bd = getOrCreateBackdrop('gpAuthBackdrop');

    const defaultCity = mkt.defaultCityKey || (loc === 'en' ? 'NEW_YORK' : loc === 'id' ? 'JAKARTA' : loc === 'ja' ? 'TOKYO' : 'SEOUL');
    const socials = mkt.socialProviders || [
      { id: 'google', label: 'Continue with Google' },
      { id: 'apple', label: 'Continue with Apple' },
    ];

    const CLOSE_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>`;

    bd.innerHTML = `
      <div class="gp-sheet">
        <div class="gp-sheet-head">
          <div class="gp-sheet-title-wrap">
            <h3 class="gp-sheet-title">${escapeHtml(t.authTitle)}</h3>
          </div>
          <button type="button" class="gp-close-btn" data-gp-close="gpAuthBackdrop" aria-label="Close">${CLOSE_SVG}</button>
        </div>
        <div class="gp-sheet-body">
          <button type="button" class="gp-demo-preset-btn" id="gpBtnPresetLogin">
            <div>
              <div class="gp-demo-main">${escapeHtml(mkt.demoButtonLabel || '1-Click Demo Member')}</div>
              ${
                preset
                  ? `<div class="gp-demo-sub">${escapeHtml(preset.name)} · ${escapeHtml(preset.email)} · ${escapeHtml(preset.defaultPaymentMethod)}</div>`
                  : ''
              }
            </div>
            <span style="font-size:13px;font-weight:800;color:#f2cc7a;">OK</span>
          </button>

          <div class="gp-social-stack">
            ${socials
              .map((sp) => {
                const cls = sp.id.includes('kakao')
                  ? 'is-kakao'
                  : sp.id.includes('line')
                  ? 'is-line'
                  : sp.id.includes('whatsapp')
                  ? 'is-whatsapp'
                  : sp.id.includes('google')
                  ? 'is-google'
                  : sp.id.includes('apple')
                  ? 'is-apple'
                  : 'is-email';
                return `<button type="button" class="gp-social-btn ${cls}" data-gp-social="${escapeHtml(sp.id)}">
                  <span>${escapeHtml(sp.label)}</span>
                </button>`;
              })
              .join('')}
          </div>

          <div class="gp-divider">${escapeHtml(t.orCustom)}</div>

          <form id="gpAuthForm" class="gp-form-grid">
            <div class="gp-form-row2">
              <div class="gp-field">
                <label>${escapeHtml(t.nameLabel)}</label>
                <input type="text" class="gp-input" id="gpAuthName" placeholder="${escapeHtml(preset?.name || 'Emma Collins')}" required />
              </div>
              <div class="gp-field">
                <label>${escapeHtml(t.genderLabel)}</label>
                <select class="gp-select" id="gpAuthGender">
                  <option value="female">${escapeHtml(t.female)}</option>
                  <option value="male">${escapeHtml(t.male)}</option>
                </select>
              </div>
            </div>

            <div class="gp-field">
              <label>${escapeHtml(t.emailLabel)}</label>
              <input type="email" class="gp-input" id="gpAuthEmail" placeholder="${escapeHtml(preset?.email || 'you@example.com')}" required />
            </div>

            <div class="gp-field">
              <label>${escapeHtml(t.phoneLabel)}</label>
              <input type="tel" class="gp-input" id="gpAuthPhone" placeholder="${loc === 'id' ? '+62 812-8492-3310' : loc === 'ja' ? '090-1234-5678' : loc === 'ko' ? '010-1234-5678' : '+1 (212) 555-0194'}" />
            </div>

            <div class="gp-form-row2">
              <div class="gp-field">
                <label>${escapeHtml(t.birthDateLabel)}</label>
                <input type="date" class="gp-input" id="gpAuthBirthDate" value="1998-06-15" required />
              </div>
              <div class="gp-field">
                <label>${escapeHtml(t.birthTimeLabel)}</label>
                <input type="time" class="gp-input" id="gpAuthBirthHour" value="19:30" />
              </div>
            </div>

            <div class="gp-field">
              <label>${escapeHtml(t.cityLabel)}</label>
              <select class="gp-select" id="gpAuthCity">
                ${CITY_OPTIONS.map(
                  (c) => `<option value="${c.key}" ${c.key === defaultCity ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
                ).join('')}
              </select>
            </div>

            <button type="submit" class="gp-primary-btn">${escapeHtml(t.saveLoginBtn)}</button>
          </form>
        </div>
      </div>
    `;

    bd.querySelector('[data-gp-close]')?.addEventListener('click', () => closeBackdrop('gpAuthBackdrop'));

    const finishAuth = (data) => {
      applyBootstrapPayload(data);
      applyGlobalSurgery(state.locale);
      closeBackdrop('gpAuthBackdrop');
      showToast(
        state.locale === 'ko'
          ? `${data.member?.name || ''}님 로그인 및 할인쿠폰 연동 완료!`
          : `Signed in as ${data.member?.name || 'Member'} · Welcome coupon active!`
      );
      if (typeof opts.onSuccess === 'function') opts.onSuccess(data.member);
    };

    bd.querySelector('#gpBtnPresetLogin')?.addEventListener('click', async () => {
      try {
        const data = await apiFetch('/api/platform/login', 'POST', {
          locale: loc,
          usePreset: true,
        });
        finishAuth(data);
      } catch (err) {
        showToast(err.message);
      }
    });

    bd.querySelectorAll('[data-gp-social]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const provider = btn.dataset.gpSocial;
        if (provider === 'email') {
          bd.querySelector('#gpAuthName')?.focus();
          return;
        }
        try {
          const nameVal = bd.querySelector('#gpAuthName')?.value?.trim() || '';
          const emailVal = bd.querySelector('#gpAuthEmail')?.value?.trim() || '';
          const phoneVal = bd.querySelector('#gpAuthPhone')?.value?.trim() || '';
          const birthDate = bd.querySelector('#gpAuthBirthDate')?.value || '1998-06-15';
          const birthHour = bd.querySelector('#gpAuthBirthHour')?.value || '19:30';
          const gender = bd.querySelector('#gpAuthGender')?.value || 'female';
          const cityKey = bd.querySelector('#gpAuthCity')?.value || defaultCity;

          const data = await apiFetch('/api/platform/login', 'POST', {
            locale: loc,
            provider,
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            birthDate,
            birthHour,
            gender,
            cityKey,
          });
          finishAuth(data);
        } catch (err) {
          showToast(err.message);
        }
      });
    });

    bd.querySelector('#gpAuthForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const data = await apiFetch('/api/platform/login', 'POST', {
          locale: loc,
          provider: 'email',
          name: bd.querySelector('#gpAuthName')?.value?.trim(),
          email: bd.querySelector('#gpAuthEmail')?.value?.trim(),
          phone: bd.querySelector('#gpAuthPhone')?.value?.trim(),
          birthDate: bd.querySelector('#gpAuthBirthDate')?.value,
          birthHour: bd.querySelector('#gpAuthBirthHour')?.value || 'unknown',
          gender: bd.querySelector('#gpAuthGender')?.value,
          cityKey: bd.querySelector('#gpAuthCity')?.value,
        });
        finishAuth(data);
      } catch (err) {
        showToast(err.message);
      }
    });

    bd.classList.add('is-open');
  }

  // ==========================================================================
  // 2. Member Account, Personal Data, Coupon Wallet & Order History Drawer
  // ==========================================================================
  function openAccountDrawer(initialTab = 'profile') {
    state.activeAccountTab = initialTab;
    renderAccountDrawer();
    getOrCreateBackdrop('gpAccountBackdrop').classList.add('is-open');
  }

  function openCouponWallet() {
    openAccountDrawer('coupons');
  }

  function renderAccountDrawer() {
    const bd = getOrCreateBackdrop('gpAccountBackdrop');
    const loc = state.locale;
    const t = UI_I18N[loc] || UI_I18N.en;
    const m = state.member;
    const tab = state.activeAccountTab || 'profile';

    let tabBodyHtml = '';

    if (tab === 'profile') {
      if (!m) {
        tabBodyHtml = `
          <div class="gp-card" style="text-align:center;padding:22px 14px;">
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--gp-muted);">
              ${loc === 'ko' ? '로그인하시면 맞춤 사주 명식과 할인쿠폰, 영수증 보관함이 동기화됩니다.' : 'Sign in to access your localized birth chart, coupons, and payment receipts.'}
            </p>
            <button type="button" class="gp-primary-btn" id="gpAcctGoLoginBtn">${escapeHtml(t.loginBtn)}</button>
          </div>
        `;
      } else {
        const p = m.chart?.pillars || {};
        const methods = m.savedPaymentMethods || [];
        tabBodyHtml = `
          <div class="gp-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <div style="font-size:16px;font-weight:900;color:#fff;">${escapeHtml(m.name)}</div>
                <div style="font-size:12px;color:var(--gp-muted);margin-top:2px;">${escapeHtml(m.email)} · ${escapeHtml(m.phone || '')}</div>
              </div>
              <span class="gp-badge">${escapeHtml(m.chart?.dayMasterLabel || '')}</span>
            </div>

            <div class="gp-pillars-grid">
              <div class="gp-pillar-cell"><div class="gp-pillar-lbl">${loc === 'ko' ? '시주' : 'HOUR'}</div><div class="gp-pillar-val">${escapeHtml(p.hour || '-')}</div></div>
              <div class="gp-pillar-cell"><div class="gp-pillar-lbl">${loc === 'ko' ? '일주' : 'DAY'}</div><div class="gp-pillar-val" style="color:var(--gp-gold);">${escapeHtml(p.day || '-')}</div></div>
              <div class="gp-pillar-cell"><div class="gp-pillar-lbl">${loc === 'ko' ? '월주' : 'MONTH'}</div><div class="gp-pillar-val">${escapeHtml(p.month || '-')}</div></div>
              <div class="gp-pillar-cell"><div class="gp-pillar-lbl">${loc === 'ko' ? '년주' : 'YEAR'}</div><div class="gp-pillar-val">${escapeHtml(p.year || '-')}</div></div>
            </div>
            <div style="font-size:11.5px;color:var(--gp-muted);margin-top:8px;text-align:center;">
              ${escapeHtml(loc === 'ko' ? m.chart?.ohengTextKo : m.chart?.ohengTextGlobal)}
            </div>
          </div>

          <div class="gp-card">
            <div style="font-size:13px;font-weight:800;color:#ffffff;margin-bottom:10px;">${escapeHtml(t.savedPayTitle)}</div>
            ${methods
              .map(
                (pm) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:11px;background:rgba(0,0,0,0.22);margin-bottom:6px;font-size:12.5px;">
                  <div>
                    <strong style="color:#fff;">${escapeHtml(pm.label)}</strong>
                    <div style="font-size:11px;color:var(--gp-muted);margin-top:2px;">${escapeHtml(pm.detail || '')}</div>
                  </div>
                  ${pm.isDefault ? '<span class="gp-badge is-green">PRIMARY</span>' : ''}
                </div>`
              )
              .join('')}
          </div>

          <form id="gpProfileEditForm" class="gp-card gp-form-grid">
            <div class="gp-form-row2">
              <div class="gp-field">
                <label>${escapeHtml(t.nameLabel)}</label>
                <input type="text" class="gp-input" id="gpProfName" value="${escapeHtml(m.name)}" required />
              </div>
              <div class="gp-field">
                <label>${escapeHtml(t.genderLabel)}</label>
                <select class="gp-select" id="gpProfGender">
                  <option value="female" ${m.gender !== 'male' ? 'selected' : ''}>${escapeHtml(t.female)}</option>
                  <option value="male" ${m.gender === 'male' ? 'selected' : ''}>${escapeHtml(t.male)}</option>
                </select>
              </div>
            </div>

            <div class="gp-form-row2">
              <div class="gp-field">
                <label>${escapeHtml(t.emailLabel)}</label>
                <input type="email" class="gp-input" id="gpProfEmail" value="${escapeHtml(m.email)}" required />
              </div>
              <div class="gp-field">
                <label>${escapeHtml(t.phoneLabel)}</label>
                <input type="tel" class="gp-input" id="gpProfPhone" value="${escapeHtml(m.phone || '')}" />
              </div>
            </div>

            <div class="gp-form-row2">
              <div class="gp-field">
                <label>${escapeHtml(t.birthDateLabel)}</label>
                <input type="date" class="gp-input" id="gpProfBirthDate" value="${escapeHtml(m.birthDate)}" required />
              </div>
              <div class="gp-field">
                <label>${escapeHtml(t.birthTimeLabel)}</label>
                <input type="time" class="gp-input" id="gpProfBirthHour" value="${escapeHtml(m.birthHour !== 'unknown' ? m.birthHour : '14:00')}" />
              </div>
            </div>

            <div class="gp-field">
              <label>${escapeHtml(t.cityLabel)}</label>
              <select class="gp-select" id="gpProfCity">
                ${CITY_OPTIONS.map(
                  (c) => `<option value="${c.key}" ${c.key === m.cityKey ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
                ).join('')}
              </select>
            </div>

            <button type="submit" class="gp-primary-btn">${escapeHtml(t.saveProfileBtn)}</button>
          </form>

          <div style="display:flex;gap:8px;justify-content:space-between;margin-top:4px;">
            <button type="button" class="gp-promo-apply-btn" id="gpBtnSwitchAccount" style="flex:1;">
              ${loc === 'ko' ? '다른 계정 로그인' : 'Switch Account'}
            </button>
            <button type="button" class="gp-promo-apply-btn" id="gpBtnLogout" style="color:#8e8e95;background:rgba(255,255,255,0.05);">
              ${escapeHtml(t.signOutBtn)}
            </button>
          </div>
        `;
      }
    } else if (tab === 'coupons') {
      tabBodyHtml = `
        <form id="gpClaimCouponForm" class="gp-promo-bar">
          <input type="text" class="gp-input" id="gpPromoCodeInput" placeholder="${escapeHtml(t.promoPlaceholder)}" style="text-transform:uppercase;" />
          <button type="submit" class="gp-promo-apply-btn">${escapeHtml(t.claimBtn)}</button>
        </form>
        ${(state.coupons || [])
          .map(
            (c) => `
          <div class="gp-coupon-row" style="${c.status === 'USED' ? 'opacity:0.52;' : ''}">
            <div>
              <div style="font-size:11px;font-weight:900;color:var(--gp-gold);letter-spacing:0.06em;">${escapeHtml(c.code)}</div>
              <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px;">${escapeHtml(c.title)}</div>
              <div style="font-size:11.5px;color:var(--gp-muted);margin-top:2px;">${escapeHtml(c.description || '')}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              <span class="gp-badge ${c.status === 'ACTIVE' ? 'is-green' : ''}">${escapeHtml(c.status)}</span>
              ${
                c.status !== 'USED'
                  ? `<div style="margin-top:6px;">
                      <button type="button" class="gp-link-btn" data-gp-use-coupon="${escapeHtml(c.code)}" style="margin-top:0;padding:4px 9px;font-size:11px;">
                        ${loc === 'ko' ? '결제에 사용' : 'Apply'}
                      </button>
                    </div>`
                  : ''
              }
            </div>
          </div>`
          )
          .join('')}
      `;
    } else if (tab === 'orders') {
      tabBodyHtml = state.orders.length
        ? state.orders
            .map(
              (ord) => `
            <div class="gp-order-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                <strong style="font-size:14px;color:#fff;line-height:1.35;">${escapeHtml(ord.title)}</strong>
                <strong style="font-size:15px;color:var(--gp-gold);white-space:nowrap;">${escapeHtml(
                  ord.displayFinalAmount || formatMoney(ord.finalAmount, ord.currency, loc)
                )}</strong>
              </div>
              <div class="gp-order-meta">
                <div>Order ID: <strong>${escapeHtml(ord.orderId)}</strong></div>
                <div>Capture ID: <strong>${escapeHtml(ord.paypalCaptureId)}</strong></div>
                <div>Gateway: ${escapeHtml(ord.paymentMethod)} · <span style="color:#4ade80;font-weight:800;">${escapeHtml(ord.status)}</span></div>
                <div>Date: ${escapeHtml((ord.createdAt || '').slice(0, 19).replace('T', ' '))} UTC</div>
              </div>
              <a href="${escapeHtml(ord.reportUrl || '/sera.html?unlocked=1')}" class="gp-link-btn">${escapeHtml(t.openReadingBtn)}</a>
            </div>`
            )
            .join('')
        : `<div class="gp-card" style="text-align:center;color:var(--gp-muted);font-size:13px;">${escapeHtml(t.noOrders)}</div>`;
    } else if (tab === 'vault') {
      const items = state.vault?.items || [];
      tabBodyHtml = items.length
        ? items
            .map(
              (it) => `
            <div class="gp-order-card" style="display:flex;align-items:center;gap:12px;">
              <img src="${escapeHtml(it.thumb || '/assets/sera/hero_match.jpg')}" alt="" style="width:54px;height:54px;border-radius:11px;object-fit:cover;flex-shrink:0;" />
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <strong style="font-size:13.5px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(it.title)}</strong>
                  <span class="gp-badge is-green">${escapeHtml(it.status || 'UNLOCKED')}</span>
                </div>
                <div style="font-size:11px;color:var(--gp-muted);margin-top:3px;">${escapeHtml(it.orderId || '')}</div>
                <a href="${escapeHtml(it.url || '/sera.html?unlocked=1')}" class="gp-link-btn">${escapeHtml(t.openReadingBtn)}</a>
              </div>
            </div>`
            )
            .join('')
        : `<div class="gp-card" style="text-align:center;color:var(--gp-muted);font-size:13px;">${escapeHtml(t.noOrders)}</div>`;
    }

    const CLOSE_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>`;

    bd.innerHTML = `
      <div class="gp-sheet">
        <div class="gp-sheet-head">
          <div class="gp-sheet-title-wrap">
            <h3 class="gp-sheet-title">${escapeHtml(t.acctTitle)}</h3>
          </div>
          <button type="button" class="gp-close-btn" data-gp-close="gpAccountBackdrop" aria-label="Close">${CLOSE_SVG}</button>
        </div>

        <div class="gp-tabs" role="tablist">
          <button type="button" class="gp-tab-btn ${tab === 'profile' ? 'is-active' : ''}" data-gp-acct-tab="profile">${escapeHtml(t.tabProfile)}</button>
          <button type="button" class="gp-tab-btn ${tab === 'coupons' ? 'is-active' : ''}" data-gp-acct-tab="coupons">${escapeHtml(t.tabCoupons)} (${(state.coupons || []).filter((c) => c.status !== 'USED').length})</button>
          <button type="button" class="gp-tab-btn ${tab === 'orders' ? 'is-active' : ''}" data-gp-acct-tab="orders">${escapeHtml(t.tabOrders)} (${state.orders.length})</button>
          <button type="button" class="gp-tab-btn ${tab === 'vault' ? 'is-active' : ''}" data-gp-acct-tab="vault">${escapeHtml(t.tabVault)}</button>
        </div>

        <div class="gp-sheet-body">
          ${tabBodyHtml}
        </div>
      </div>
    `;

    bd.querySelector('[data-gp-close]')?.addEventListener('click', () => closeBackdrop('gpAccountBackdrop'));

    bd.querySelectorAll('[data-gp-acct-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeAccountTab = btn.dataset.gpAcctTab;
        renderAccountDrawer();
      });
    });

    bd.querySelector('#gpAcctGoLoginBtn')?.addEventListener('click', () => {
      closeBackdrop('gpAccountBackdrop');
      openAuthModal();
    });

    bd.querySelector('#gpBtnSwitchAccount')?.addEventListener('click', () => {
      closeBackdrop('gpAccountBackdrop');
      openAuthModal();
    });

    bd.querySelector('#gpBtnLogout')?.addEventListener('click', async () => {
      try {
        const data = await apiFetch('/api/platform/logout', 'POST', {
          sessionId: state.sessionId,
          locale: loc,
        });
        applyBootstrapPayload(data);
        renderAccountDrawer();
        showToast(loc === 'ko' ? '로그아웃 되었습니다.' : 'Signed out cleanly.');
      } catch (err) {
        showToast(err.message);
      }
    });

    bd.querySelector('#gpProfileEditForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const data = await apiFetch('/api/platform/profile', 'POST', {
          sessionId: state.sessionId,
          locale: loc,
          name: bd.querySelector('#gpProfName')?.value?.trim(),
          gender: bd.querySelector('#gpProfGender')?.value,
          email: bd.querySelector('#gpProfEmail')?.value?.trim(),
          phone: bd.querySelector('#gpProfPhone')?.value?.trim(),
          birthDate: bd.querySelector('#gpProfBirthDate')?.value,
          birthHour: bd.querySelector('#gpProfBirthHour')?.value || '14:00',
          cityKey: bd.querySelector('#gpProfCity')?.value,
        });
        applyBootstrapPayload(data);
        renderAccountDrawer();
        showToast(loc === 'ko' ? '회원 프로필 및 사주 원국이 업데이트되었습니다.' : 'Profile & Four Pillars updated!');
      } catch (err) {
        showToast(err.message);
      }
    });

    bd.querySelector('#gpClaimCouponForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const code = bd.querySelector('#gpPromoCodeInput')?.value?.trim();
      if (!code) return;
      try {
        const data = await apiFetch('/api/platform/coupons/claim', 'POST', {
          sessionId: state.sessionId,
          locale: loc,
          code,
        });
        state.coupons = data.coupons || state.coupons;
        syncHomeShellWithPlatform();
        renderControlBar();
        renderAccountDrawer();
        showToast(
          data.alreadyClaimed
            ? loc === 'ko' ? '이미 보유 중인 쿠폰입니다.' : 'Coupon is already active in your wallet!'
            : `${data.coupon?.title || code} ✓`
        );
      } catch (err) {
        showToast(err.message);
      }
    });

    bd.querySelectorAll('[data-gp-use-coupon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCouponCode = btn.dataset.gpUseCoupon;
        closeBackdrop('gpAccountBackdrop');
        openCheckout({ botId: detectActiveBotId() });
      });
    });
  }

  // ==========================================================================
  // 3. 2-Tier High-Margin Global Checkout & PayPal Express 0.5s Auto-Unlock
  // ==========================================================================
  let loadedPayPalSdkKey = '';
  let activePayPalSdkPromise = null;

  function computePayPalSettlementClient(finalAmount, marketCurrency) {
    const cur = String(marketCurrency || 'USD').trim().toUpperCase();
    const rawNum = Math.max(0, Number(finalAmount) || 0);
    if (cur === 'JPY') {
      const jpyInt = Math.max(100, Math.round(rawNum));
      return { currency: 'JPY', valueStr: String(jpyInt), numeric: jpyInt, converted: false };
    }
    if (cur === 'IDR') {
      const usd = Math.max(1.0, Number((rawNum / 15800).toFixed(2)));
      return { currency: 'USD', valueStr: usd.toFixed(2), numeric: usd, converted: true, fxRate: 15800 };
    }
    if (cur === 'KRW') {
      const usd = Math.max(1.0, Number((rawNum / 1380).toFixed(2)));
      return { currency: 'USD', valueStr: usd.toFixed(2), numeric: usd, converted: true, fxRate: 1380 };
    }
    const usdVal = Number(rawNum.toFixed(2));
    return { currency: 'USD', valueStr: rawNum.toFixed(2), numeric: usdVal, converted: false };
  }

  function loadPayPalJsSdk(clientId, sdkCurrency) {
    const cleanClientId = String(clientId || '').trim();
    const cleanCur = sdkCurrency === 'JPY' ? 'JPY' : 'USD';
    const nextKey = `${cleanClientId}:${cleanCur}`;

    if (window.paypal && typeof window.paypal.Buttons === 'function' && loadedPayPalSdkKey === nextKey) {
      return Promise.resolve(window.paypal);
    }
    if (activePayPalSdkPromise && loadedPayPalSdkKey === nextKey) {
      return activePayPalSdkPromise;
    }

    document.querySelectorAll('script[data-gp-paypal-sdk]').forEach((oldScript) => {
      if (oldScript.parentNode) oldScript.parentNode.removeChild(oldScript);
    });
    try {
      delete window.paypal;
    } catch {
      window.paypal = undefined;
    }

    loadedPayPalSdkKey = nextKey;
    activePayPalSdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src =
        `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(cleanClientId)}` +
        `&currency=${encodeURIComponent(cleanCur)}&intent=capture&commit=true`;
      script.async = true;
      script.setAttribute('data-gp-paypal-sdk', nextKey);
      script.onload = () => {
        if (window.paypal && typeof window.paypal.Buttons === 'function') {
          resolve(window.paypal);
        } else {
          activePayPalSdkPromise = null;
          reject(new Error('PayPal JS SDK loaded without Buttons module.'));
        }
      };
      script.onerror = () => {
        activePayPalSdkPromise = null;
        loadedPayPalSdkKey = '';
        reject(new Error('Unable to load PayPal JS SDK. Check network or client-id configuration.'));
      };
      document.head.appendChild(script);
    });

    return activePayPalSdkPromise;
  }

  function pickBestCouponForTier(tier) {
    const mkt = state.marketConfig;
    if (!mkt) return null;
    const candidates = (state.coupons || []).filter(
      (c) =>
        (c.status === 'ACTIVE' || c.status === 'AVAILABLE_ON_SIGNUP') &&
        c.currency === mkt.currency &&
        (c.minTier === 'any' || c.minTier === tier)
    );
    if (!candidates.length) return null;
    candidates.sort((a, b) => (Number(b.discountAmount) || 0) - (Number(a.discountAmount) || 0));
    return candidates[0];
  }

  function openCheckout(opts = {}) {
    const loc = state.locale;
    const mkt = state.marketConfig;
    const botId = opts.botId || detectActiveBotId();
    state.checkoutOpts = { ...opts, botId };
    state.selectedTier = opts.tier === 'bundle' ? 'bundle' : 'single';
    state.selectedGateway = mkt?.gateways?.[0]?.id || (loc === 'ko' ? 'kakaopay' : 'paypal');
    const autoCoupon = pickBestCouponForTier(state.selectedTier);
    state.selectedCouponCode = opts.couponCode || autoCoupon?.code || '';
    state.paypalStep = false;

    renderCheckoutModal();
    getOrCreateBackdrop('gpCheckoutBackdrop').classList.add('is-open');
  }

  function renderCheckoutModal(capturedOrder = null) {
    const bd = getOrCreateBackdrop('gpCheckoutBackdrop');
    const loc = state.locale;
    const t = UI_I18N[loc] || UI_I18N.en;
    const mkt = state.marketConfig || {
      currency: loc === 'ko' ? 'KRW' : loc === 'ja' ? 'JPY' : loc === 'id' ? 'IDR' : 'USD',
      merchantName: 'ViBiVi Science Lab · PayPal Business',
      pricing: {
        single: { tier: 'single', name: 'Single Full Reading', subtitle: 'Complete Personalized Dossier', price: 17.90, origPrice: 29.00 },
        bundle: { tier: 'bundle', name: 'Complete Destiny Bundle', subtitle: 'All Readings Unlocked', badge: 'MOST POPULAR · BEST VALUE', price: 26.90, origPrice: 54.00 },
      },
      gateways: [{ id: 'paypal', name: 'PayPal Express', subtitle: 'ViBiVi Science Lab', isPayPal: true }],
    };

    const CLOSE_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>`;

    // 0.5-Second Green Capture Checkmark Screen
    if (capturedOrder) {
      bd.innerHTML = `
        <div class="gp-sheet">
          <div class="gp-sheet-body">
            <div class="gp-capture-success">
              <div class="gp-check-circle">✓</div>
              <h3 style="margin:6px 0 8px;font-size:19px;font-weight:900;color:#fff;">${escapeHtml(t.unlockedSuccessTitle)}</h3>
              <p style="margin:0;font-size:12.5px;color:var(--gp-muted);line-height:1.55;">
                Order ID: <strong style="color:#fff;">${escapeHtml(capturedOrder.orderId)}</strong><br/>
                Capture ID: <strong style="color:#f2cc7a;">${escapeHtml(capturedOrder.paypalCaptureId)}</strong><br/>
                Paid: <strong>${escapeHtml(capturedOrder.displayFinalAmount)}</strong> (${escapeHtml(capturedOrder.paymentMethod)})
              </p>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const singleBase =
      loc === 'ko' && Number(state.checkoutOpts?.customSubtotal) >= 9900
        ? Number(state.checkoutOpts.customSubtotal)
        : Number(mkt.pricing.single.price);
    const bundleBase =
      loc === 'ko' && Number(state.checkoutOpts?.customBundleSubtotal) >= 19900
        ? Number(state.checkoutOpts.customBundleSubtotal)
        : Number(mkt.pricing.bundle.price);

    const activeCoupon =
      (state.coupons || []).find(
        (c) =>
          c.code === state.selectedCouponCode &&
          c.status !== 'USED' &&
          c.currency === mkt.currency &&
          (c.minTier === 'any' || c.minTier === state.selectedTier)
      ) || pickBestCouponForTier(state.selectedTier);

    const discountFor = (tierKey, baseAmt) => {
      const c =
        activeCoupon && (activeCoupon.minTier === 'any' || activeCoupon.minTier === tierKey)
          ? activeCoupon
          : pickBestCouponForTier(tierKey);
      return c ? Math.min(baseAmt, Number(c.discountAmount) || 0) : 0;
    };

    const singleFinal = Math.max(0, singleBase - discountFor('single', singleBase));
    const bundleFinal = Math.max(0, bundleBase - discountFor('bundle', bundleBase));

    const chosenSubtotal = state.selectedTier === 'bundle' ? bundleBase : singleBase;
    const chosenDiscount = activeCoupon ? Math.min(chosenSubtotal, Number(activeCoupon.discountAmount) || 0) : 0;
    const chosenFinal = Math.max(0, chosenSubtotal - chosenDiscount);
    const chosenFinalDisplay = formatMoney(chosenFinal, mkt.currency, loc);

    const selectedGwObj =
      (mkt.gateways || []).find((g) => g.id === state.selectedGateway) || mkt.gateways[0];

    // Step B: Dual-Mode PayPal Checkout Sheet (Live Official PayPal JS SDK Smart Buttons OR Instant Preview Fallback)
    if (state.paypalStep) {
      const buyerEmail = state.checkoutOpts?.buyerEmail || state.member?.email || 'emma.collins@gmail.com';
      const itemTitle =
        state.checkoutOpts?.title ||
        (state.selectedTier === 'bundle' ? mkt.pricing.bundle.name : mkt.pricing.single.name);
      const isLivePayPal = Boolean(state.paypalConfig?.liveEnabled && state.paypalConfig?.clientId);
      const sdkCurrency = mkt.currency === 'JPY' ? 'JPY' : 'USD';
      const settlementPreview = computePayPalSettlementClient(chosenFinal, mkt.currency);
      const fxSettlementLine =
        mkt.currency === 'IDR'
          ? loc === 'id'
            ? `${chosenFinalDisplay} (Diselesaikan via PayPal Global dalam USD: $${settlementPreview.valueStr} USD)`
            : `${chosenFinalDisplay} (Charged via PayPal Global in USD: $${settlementPreview.valueStr} USD)`
          : mkt.currency === 'KRW'
          ? loc === 'ko'
            ? `${chosenFinalDisplay} (PayPal 글로벌 USD 정산: $${settlementPreview.valueStr} USD)`
            : `${chosenFinalDisplay} (Charged via PayPal Global in USD: $${settlementPreview.valueStr} USD)`
          : '';

      if (isLivePayPal) {
        const loadingMsg =
          loc === 'ko'
            ? 'PayPal 보안 결제 모듈 불러오는 중...'
            : loc === 'id'
            ? 'Memuat tombol resmi PayPal & Kartu...'
            : loc === 'ja'
            ? 'PayPal公式決済ボタンを読み込み中...'
            : 'Loading official PayPal & Card checkout...';

        bd.innerHTML = `
          <div class="gp-sheet">
            <div class="gp-sheet-head">
              <div class="gp-sheet-title-wrap">
                <h3 class="gp-sheet-title">${escapeHtml(t.ppTitle)}</h3>
              </div>
              <button type="button" class="gp-close-btn" id="gpPpBackTopBtn" aria-label="Close">${CLOSE_SVG}</button>
            </div>
            <div class="gp-sheet-body">
              <div class="gp-pp-sheet">
                <div class="gp-pp-header">
                  <div class="gp-pp-logo">Pay<span>Pal</span></div>
                  <div class="gp-pp-merchant">ViBiVi Science Lab</div>
                </div>

                <div class="gp-pp-row">
                  <span>${escapeHtml(t.ppMerchantLabel)}</span>
                  <strong>ViBiVi Science Lab · PayPal Business</strong>
                </div>
                <div class="gp-pp-row">
                  <span>Item</span>
                  <strong style="text-align:right;max-width:210px;">${escapeHtml(itemTitle)}</strong>
                </div>
                ${
                  chosenDiscount > 0
                    ? `<div class="gp-pp-row" style="color:#15803d;">
                        <span>Coupon (${escapeHtml(activeCoupon.code)})</span>
                        <strong>-${escapeHtml(formatMoney(chosenDiscount, mkt.currency, loc))}</strong>
                      </div>`
                    : ''
                }
                <div class="gp-pp-row" style="border-bottom:none;padding-top:12px;font-size:16px;">
                  <strong>Total (${escapeHtml(mkt.currency)})</strong>
                  <strong style="color:#003087;font-size:20px;">${escapeHtml(chosenFinalDisplay)}</strong>
                </div>
                ${
                  fxSettlementLine
                    ? `<div style="margin-top:4px;padding:8px 10px;border-radius:9px;background:#eff6ff;border:1px solid #bfdbfe;font-size:11.5px;color:#1e3a8a;font-weight:700;line-height:1.45;">
                        ${escapeHtml(fxSettlementLine)}
                      </div>`
                    : ''
                }

                <div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:#f3f4f6;font-size:11.5px;color:#374151;">
                  ${escapeHtml(t.ppProtection)}
                </div>

                <div id="gpPayPalSdkError" style="display:none;margin-top:10px;padding:9px 11px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:12px;font-weight:700;"></div>

                <div id="gpPayPalSmartButtons" style="margin-top:14px;min-height:48px;">
                  <div id="gpPayPalSdkLoading" style="text-align:center;padding:14px 8px;font-size:12.5px;color:#4b5563;font-weight:700;">
                    ${escapeHtml(loadingMsg)}
                  </div>
                </div>

                <button type="button" id="gpBtnCancelPayPal" style="width:100%;margin-top:8px;background:none;border:none;color:#6b7280;font-size:12.5px;font-weight:700;cursor:pointer;padding:6px;">
                  ${escapeHtml(t.ppCancelBtn)}
                </button>
              </div>
            </div>
          </div>
        `;

        const goBackLive = () => {
          state.paypalStep = false;
          renderCheckoutModal();
        };
        bd.querySelector('#gpPpBackTopBtn')?.addEventListener('click', goBackLive);
        bd.querySelector('#gpBtnCancelPayPal')?.addEventListener('click', goBackLive);

        const showPpError = (msg) => {
          const errEl = bd.querySelector('#gpPayPalSdkError');
          if (errEl) {
            errEl.textContent = msg;
            errEl.style.display = 'block';
          }
          showToast(msg);
        };

        loadPayPalJsSdk(state.paypalConfig.clientId, sdkCurrency)
          .then((paypalNs) => {
            const mountEl = bd.querySelector('#gpPayPalSmartButtons');
            if (!mountEl || !state.paypalStep) return;
            mountEl.innerHTML = '';

            paypalNs
              .Buttons({
                style: {
                  layout: 'vertical',
                  color: 'gold',
                  shape: 'rect',
                  label: 'pay',
                },
                createOrder: async () => {
                  const errEl = bd.querySelector('#gpPayPalSdkError');
                  if (errEl) errEl.style.display = 'none';
                  const opts = state.checkoutOpts || {};
                  const botId = opts.botId || detectActiveBotId();
                  const tierCfg = mkt?.pricing?.[state.selectedTier];
                  const created = await apiFetch('/api/platform/paypal/create-order', 'POST', {
                    sessionId: state.sessionId,
                    locale: state.locale,
                    botId,
                    sku: opts.sku || tierCfg?.sku,
                    tier: state.selectedTier,
                    couponCode: activeCoupon?.code || '',
                    customSubtotal: singleBase,
                    title: itemTitle,
                  });
                  if (!created || !created.paypalOrderId) {
                    throw new Error('Failed to initialize PayPal order ID.');
                  }
                  return created.paypalOrderId;
                },
                onApprove: async (ppData) => {
                  const opts = state.checkoutOpts || {};
                  const botId = opts.botId || detectActiveBotId();
                  const tierCfg = mkt?.pricing?.[state.selectedTier];
                  const captured = await apiFetch('/api/platform/paypal/capture-order', 'POST', {
                    paypalOrderId: ppData.orderID,
                    sessionId: state.sessionId,
                    locale: state.locale,
                    botId,
                    sku: opts.sku || tierCfg?.sku,
                    tier: state.selectedTier,
                    couponCode: activeCoupon?.code || '',
                    customSubtotal: singleBase,
                    title: itemTitle,
                    reportUrl: opts.reportUrl || window.location.pathname + '?unlocked=1',
                    buyerEmail: opts.buyerEmail || state.member?.email || '',
                    buyerName: opts.buyerName || state.member?.name || '',
                    birthSummary: opts.birthSummary || '',
                    spiderAttribution: opts.spiderAttribution || null,
                    utm: opts.utm || null,
                  });
                  finalizeCapturedOrderUnlock(botId, captured, opts.onUnlocked);
                },
                onCancel: () => {
                  showToast(
                    loc === 'ko'
                      ? 'PayPal 결제가 취소되었습니다.'
                      : loc === 'id'
                      ? 'Pembayaran PayPal dibatalkan.'
                      : loc === 'ja'
                      ? 'PayPal決済がキャンセルされました。'
                      : 'PayPal payment cancelled.'
                  );
                },
                onError: (err) => {
                  showPpError(err?.message || 'PayPal checkout error. Please try again.');
                },
              })
              .render('#gpPayPalSmartButtons')
              .catch((renderErr) => {
                showPpError(renderErr?.message || 'Could not render PayPal Smart Buttons.');
              });
          })
          .catch((sdkErr) => {
            const loadingNode = bd.querySelector('#gpPayPalSdkLoading');
            if (loadingNode) loadingNode.style.display = 'none';
            showPpError(sdkErr?.message || 'PayPal SDK failed to initialize.');
          });

        return;
      }

      bd.innerHTML = `
        <div class="gp-sheet">
          <div class="gp-sheet-head">
            <div class="gp-sheet-title-wrap">
              <h3 class="gp-sheet-title">${escapeHtml(t.ppTitle)}</h3>
            </div>
            <button type="button" class="gp-close-btn" id="gpPpBackTopBtn" aria-label="Close">${CLOSE_SVG}</button>
          </div>
          <div class="gp-sheet-body">
            <div class="gp-pp-sheet">
              <div class="gp-pp-header">
                <div class="gp-pp-logo">Pay<span>Pal</span></div>
                <div class="gp-pp-merchant">ViBiVi Science Lab</div>
              </div>

              <div class="gp-pp-row">
                <span>${escapeHtml(t.ppMerchantLabel)}</span>
                <strong>ViBiVi Science Lab · PayPal Business</strong>
              </div>
              <div class="gp-pp-row">
                <span>${escapeHtml(t.ppBuyerLabel)}</span>
                <strong>${escapeHtml(buyerEmail)}</strong>
              </div>
              <div class="gp-pp-row">
                <span>Item</span>
                <strong style="text-align:right;max-width:210px;">${escapeHtml(itemTitle)}</strong>
              </div>
              ${
                chosenDiscount > 0
                  ? `<div class="gp-pp-row" style="color:#15803d;">
                      <span>Coupon (${escapeHtml(activeCoupon.code)})</span>
                      <strong>-${escapeHtml(formatMoney(chosenDiscount, mkt.currency, loc))}</strong>
                    </div>`
                  : ''
              }
              <div class="gp-pp-row" style="border-bottom:none;padding-top:12px;font-size:16px;">
                <strong>Total (${escapeHtml(mkt.currency)})</strong>
                <strong style="color:#003087;font-size:20px;">${escapeHtml(chosenFinalDisplay)}</strong>
              </div>
              ${
                fxSettlementLine
                  ? `<div style="margin-top:4px;padding:8px 10px;border-radius:9px;background:#eff6ff;border:1px solid #bfdbfe;font-size:11.5px;color:#1e3a8a;font-weight:700;line-height:1.45;">
                      ${escapeHtml(fxSettlementLine)}
                    </div>`
                  : ''
              }

              <div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:#f3f4f6;font-size:11.5px;color:#374151;">
                ${escapeHtml(t.ppProtection)}
              </div>

              <button type="button" class="gp-pp-approve-btn" id="gpBtnApprovePayPal">
                ${escapeHtml(t.ppCompleteBtn)} · ${escapeHtml(chosenFinalDisplay)}
              </button>
              <button type="button" id="gpBtnCancelPayPal" style="width:100%;margin-top:8px;background:none;border:none;color:#6b7280;font-size:12.5px;font-weight:700;cursor:pointer;padding:6px;">
                ${escapeHtml(t.ppCancelBtn)}
              </button>
            </div>
          </div>
        </div>
      `;

      const goBack = () => {
        state.paypalStep = false;
        renderCheckoutModal();
      };
      bd.querySelector('#gpPpBackTopBtn')?.addEventListener('click', goBack);
      bd.querySelector('#gpBtnCancelPayPal')?.addEventListener('click', goBack);
      bd.querySelector('#gpBtnApprovePayPal')?.addEventListener('click', () =>
        executeInstantCapture(selectedGwObj.name, activeCoupon?.code || '', singleBase)
      );
      return;
    }

    // Step A: 2-Tier High-Margin Package & Gateway Sheet
    bd.innerHTML = `
      <div class="gp-sheet">
        <div class="gp-sheet-head">
          <div class="gp-sheet-title-wrap">
            <h3 class="gp-sheet-title">${escapeHtml(state.checkoutOpts?.title || t.chkTitle)}</h3>
          </div>
          <button type="button" class="gp-close-btn" data-gp-close="gpCheckoutBackdrop" aria-label="Close">${CLOSE_SVG}</button>
        </div>

        <div class="gp-sheet-body">
          <div class="gp-tier-list" role="radiogroup">
            <div class="gp-tier-card ${state.selectedTier === 'single' ? 'is-selected' : ''}" data-gp-tier="single">
              <div>
                <div class="gp-tier-name">${escapeHtml(mkt.pricing.single.name)}</div>
                <div class="gp-tier-sub">${escapeHtml(mkt.pricing.single.subtitle)}</div>
              </div>
              <div class="gp-tier-price-col">
                <div class="gp-price-strike">${escapeHtml(formatMoney(singleBase !== mkt.pricing.single.price ? singleBase * 1.5 : mkt.pricing.single.origPrice, mkt.currency, loc))}</div>
                ${
                  singleFinal < singleBase
                    ? `<div class="gp-price-strike" style="color:#f87171;">${escapeHtml(formatMoney(singleBase, mkt.currency, loc))}</div>`
                    : ''
                }
                <div class="gp-price-final">${escapeHtml(formatMoney(singleFinal, mkt.currency, loc))}</div>
              </div>
            </div>

            <div class="gp-tier-card ${state.selectedTier === 'bundle' ? 'is-selected' : ''}" data-gp-tier="bundle">
              ${mkt.pricing.bundle.badge ? `<span class="gp-tier-float-badge">${escapeHtml(mkt.pricing.bundle.badge)}</span>` : ''}
              <div>
                <div class="gp-tier-name">${escapeHtml(mkt.pricing.bundle.name)}</div>
                <div class="gp-tier-sub">${escapeHtml(mkt.pricing.bundle.subtitle)}</div>
              </div>
              <div class="gp-tier-price-col">
                <div class="gp-price-strike">${escapeHtml(formatMoney(mkt.pricing.bundle.origPrice, mkt.currency, loc))}</div>
                ${
                  bundleFinal < bundleBase
                    ? `<div class="gp-price-strike" style="color:#f87171;">${escapeHtml(formatMoney(bundleBase, mkt.currency, loc))}</div>`
                    : ''
                }
                <div class="gp-price-final">${escapeHtml(formatMoney(bundleFinal, mkt.currency, loc))}</div>
              </div>
            </div>
          </div>

          ${
            activeCoupon && chosenDiscount > 0
              ? `<div class="gp-coupon-applied-bar">
                  <span>${escapeHtml(t.couponAppliedMsg)}: <strong>${escapeHtml(activeCoupon.code)}</strong></span>
                  <strong>-${escapeHtml(formatMoney(chosenDiscount, mkt.currency, loc))}</strong>
                </div>`
              : ''
          }

          <div style="font-size:11.5px;font-weight:800;color:var(--gp-muted);margin-bottom:7px;">
            ${escapeHtml(t.gatewayLabel)}
          </div>
          <div class="gp-gw-list">
            ${(mkt.gateways || [])
              .map(
                (gw) => `
              <div class="gp-gw-item ${gw.id === selectedGwObj.id ? 'is-selected' : ''}" data-gp-gw="${escapeHtml(gw.id)}">
                <div>
                  <div style="font-size:13.5px;font-weight:800;color:#fff;">${escapeHtml(gw.name)}</div>
                  <div style="font-size:11px;color:var(--gp-muted);">${escapeHtml(gw.subtitle || '')}</div>
                </div>
                ${gw.badge ? `<span class="gp-badge">${escapeHtml(gw.badge)}</span>` : ''}
              </div>`
              )
              .join('')}
          </div>

          ${
            selectedGwObj.isPayPal
              ? `<button type="button" class="gp-paypal-cta" id="gpBtnProceedPay">
                  <span style="font-style:italic;">PayPal</span>
                  <span>· ${escapeHtml(chosenFinalDisplay)}</span>
                </button>`
              : `<button type="button" class="gp-localpg-cta" id="gpBtnProceedPay">
                  <span>${escapeHtml(selectedGwObj.name)} · ${escapeHtml(chosenFinalDisplay)}</span>
                </button>`
          }

          <div style="margin-top:11px;text-align:center;font-size:11px;color:var(--gp-muted);line-height:1.45;">
            ${escapeHtml(t.complianceFooter)}
          </div>
        </div>
      </div>
    `;

    bd.querySelector('[data-gp-close]')?.addEventListener('click', () => closeBackdrop('gpCheckoutBackdrop'));

    bd.querySelectorAll('[data-gp-tier]').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedTier = card.dataset.gpTier;
        const best = pickBestCouponForTier(state.selectedTier);
        if (best) state.selectedCouponCode = best.code;
        renderCheckoutModal();
      });
    });

    bd.querySelectorAll('[data-gp-gw]').forEach((row) => {
      row.addEventListener('click', () => {
        state.selectedGateway = row.dataset.gpGw;
        renderCheckoutModal();
      });
    });

    bd.querySelector('#gpBtnProceedPay')?.addEventListener('click', () => {
      if (selectedGwObj.isPayPal) {
        state.paypalStep = true;
        renderCheckoutModal();
      } else {
        executeInstantCapture(selectedGwObj.name, activeCoupon?.code || '', singleBase);
      }
    });
  }

  function finalizeCapturedOrderUnlock(botId, data, onUnlockedCb) {
    if (data.vault) state.vault = data.vault;
    if (data.coupons) state.coupons = data.coupons;
    if (data.order) {
      state.orders = [data.order, ...state.orders.filter((o) => o.orderId !== data.order.orderId)];
    }

    const tokenToPersist = data.unlockToken || data.order?.unlockToken || data.order?.orderId || '';
    if (tokenToPersist) {
      safeSetStorage(STORAGE.UNLOCK_TOKEN, tokenToPersist);
    }

    const botsUnlocked =
      state.selectedTier === 'bundle'
        ? [botId, 'sera-love', 'mzb-main', 'reunion-main', 'marriage-destiny']
        : [botId];
    for (const b of botsUnlocked) {
      safeSetStorage(STORAGE.UNLOCK_PREFIX + b, '1');
      if (tokenToPersist) {
        safeSetStorage(STORAGE.UNLOCK_TOKEN_PREFIX + b, tokenToPersist);
      }
      if (data.order) {
        safeSetStorage(STORAGE.UNLOCK_ORDER_PREFIX + b, JSON.stringify(data.order));
      }
    }

    syncHomeShellWithPlatform();
    renderControlBar();
    renderCheckoutModal(data.order);

    // 0.5-second green capture checkmark followed by immediate unlock of active Saju reading
    setTimeout(() => {
      closeBackdrop('gpCheckoutBackdrop');
      applyUnlockToCurrentPage(botId, data.order, onUnlockedCb);
    }, 520);
  }

  async function executeInstantCapture(paymentMethodName, couponCode, customSubtotal) {
    const opts = state.checkoutOpts || {};
    const botId = opts.botId || detectActiveBotId();
    const mkt = state.marketConfig;
    const tierCfg = mkt?.pricing?.[state.selectedTier];

    try {
      const data = await apiFetch('/api/platform/checkout', 'POST', {
        sessionId: state.sessionId,
        locale: state.locale,
        botId,
        sku: opts.sku || tierCfg?.sku,
        tier: state.selectedTier,
        paymentMethod: paymentMethodName,
        couponCode,
        customSubtotal,
        buyerEmail: opts.buyerEmail || state.member?.email || '',
        buyerName: opts.buyerName || state.member?.name || '',
        birthSummary: opts.birthSummary || '',
        reportUrl: opts.reportUrl || window.location.pathname + '?unlocked=1',
        title: opts.title || tierCfg?.name || document.title,
      });

      finalizeCapturedOrderUnlock(botId, data, opts.onUnlocked);
    } catch (err) {
      showToast(err.message || 'Payment capture error');
    }
  }

  const localeListeners = new Set();

  function applyUnlockToCurrentPage(botId, order, customCallback) {
    const activeBot = botId || detectActiveBotId();
    const token = order?.unlockToken || safeGetStorage(STORAGE.UNLOCK_TOKEN) || order?.orderId || '';
    if (token) {
      safeSetStorage(STORAGE.UNLOCK_TOKEN, token);
      safeSetStorage(STORAGE.UNLOCK_TOKEN_PREFIX + activeBot, token);
    }
    safeSetStorage(STORAGE.UNLOCK_PREFIX + activeBot, '1');

    if (typeof customCallback === 'function') {
      try {
        customCallback(order);
      } catch {}
    }
    if (typeof state.checkoutOpts?.onSuccess === 'function' && state.checkoutOpts.onSuccess !== customCallback) {
      try {
        state.checkoutOpts.onSuccess(order);
      } catch {}
    }

    // 1. MZ Monk (mzb.html): close native paywall & invoke #btnConfirmSimUnlock
    const mzbSimUnlockBtn = document.getElementById('btnConfirmSimUnlock');
    const mzbShell = document.getElementById('mzbShell');
    if (mzbSimUnlockBtn && mzbShell && !mzbShell.classList.contains('is-unlocked')) {
      document.getElementById('paywallBackdrop')?.classList.remove('is-open');
      mzbSimUnlockBtn.click();
    }

    // 2. Sera (sera.html): close native modalCheckout & invoke #btnPayInstant internal unlock handler
    const seraInstantBtn = document.getElementById('btnPayInstant');
    if (seraInstantBtn && document.getElementById('srShell')) {
      const chkModal = document.getElementById('modalCheckout');
      if (chkModal) chkModal.hidden = true;
      const screenTeaser = document.getElementById('screenTeaser');
      if (screenTeaser && screenTeaser.classList.contains('is-active')) {
        seraInstantBtn._gpInternalUnlock = true;
        seraInstantBtn.click();
        seraInstantBtn._gpInternalUnlock = false;
      }
    }

    // 3. Broadcast global custom event for Reunion / Marriage / Edition-B / any listener
    window.dispatchEvent(
      new CustomEvent('gp:unlocked', {
        detail: { botId: activeBot, order, unlockToken: token || order?.unlockToken },
      })
    );
  }

  function triggerFunnelAutoUnlock(botId, order, customCallback) {
    applyUnlockToCurrentPage(botId, order, customCallback);
  }

  function isBotUnlocked(botId) {
    const id = botId || detectActiveBotId();
    return safeGetStorage(STORAGE.UNLOCK_PREFIX + id) === '1';
  }

  // ==========================================================================
  // 4. 5-Point Global Surgery Enforcer (applyGlobalSurgery)
  // ==========================================================================
  function applyDomTranslations(locale) {
    for (const item of DOM_TRANSLATIONS) {
      document.querySelectorAll(item.sel).forEach((el) => {
        if (el.dataset.gpOrigKo === undefined) {
          el.dataset.gpOrigKo = el.innerHTML;
        }
        if (locale === 'ko') {
          el.innerHTML = el.dataset.gpOrigKo;
        } else if (item[locale]) {
          el.innerHTML = escapeHtml(item[locale]).replace(/\n/g, '<br>');
        }
      });
    }
  }

  function updateGlobalPaywallLabels(locale) {
    const mkt = state.marketConfig;
    const singleDisp =
      locale === 'en' ? '$17.90' : locale === 'id' ? 'Rp 149.000' : locale === 'ja' ? '¥2,680' : null;
    const bundleDisp =
      locale === 'en' ? '$26.90' : locale === 'id' ? 'Rp 219.000' : locale === 'ja' ? '¥3,980' : null;

    const globalCardBtn = document.getElementById('btnPayGlobalCard');
    if (globalCardBtn) {
      if (globalCardBtn.dataset.gpOrigKo === undefined) {
        globalCardBtn.dataset.gpOrigKo = globalCardBtn.textContent;
      }
      if (locale === 'ko') {
        globalCardBtn.textContent = globalCardBtn.dataset.gpOrigKo;
      } else {
        globalCardBtn.textContent = `PayPal / Card Instant Unlock (${singleDisp || mkt?.pricing?.single?.display || '$17.90'})`;
      }
    }

    // Update declarative price slots if any
    document.querySelectorAll('[data-gp-price-tier="single"]').forEach((el) => {
      if (singleDisp) el.textContent = singleDisp;
    });
    document.querySelectorAll('[data-gp-price-tier="bundle"]').forEach((el) => {
      if (bundleDisp) el.textContent = bundleDisp;
    });
  }

  function ensureComplianceFooter(locale) {
    const t = UI_I18N[locale] || UI_I18N.en;
    let footer = document.getElementById('gpComplianceFooter');
    if (!footer) {
      footer = document.createElement('footer');
      footer.id = 'gpComplianceFooter';
      footer.className = 'gp-compliance-footer';
      const host =
        document.getElementById('yyAppFrame') ||
        document.getElementById('mzbShell') ||
        document.getElementById('srShell') ||
        document.querySelector('.sr-app') ||
        document.getElementById('reunionShell') ||
        document.getElementById('ruAppShell') ||
        document.body;
      host.appendChild(footer);
    }
    const labels =
      locale === 'ko'
        ? { terms: '이용약관', refund: '환불정책', privacy: '개인정보처리방침', biz: '사업자정보' }
        : locale === 'ja'
        ? { terms: '利用規約', refund: '返金ポリシー', privacy: 'プライバシー', biz: '特定商取引法表記' }
        : locale === 'id'
        ? { terms: 'Ketentuan Layanan', refund: 'Kebijakan Refund 7 Hari', privacy: 'Privasi', biz: 'Informasi Resmi' }
        : { terms: 'Terms of Service', refund: '7-Day Refund Policy', privacy: 'Privacy Policy', biz: 'Merchant Disclosure' };
    footer.innerHTML = `
      <div>${escapeHtml(t.complianceFooter)}</div>
      <div style="margin-top:6px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;font-size:11.5px;">
        <a href="/terms?lang=${encodeURIComponent(locale)}" style="color:inherit;text-decoration:underline;opacity:0.86;">${labels.terms}</a>
        <a href="/refund?lang=${encodeURIComponent(locale)}" style="color:inherit;text-decoration:underline;opacity:0.86;">${labels.refund}</a>
        <a href="/privacy?lang=${encodeURIComponent(locale)}" style="color:inherit;text-decoration:underline;opacity:0.86;">${labels.privacy}</a>
        <a href="/legal?lang=${encodeURIComponent(locale)}" style="color:inherit;text-decoration:underline;opacity:0.86;">${labels.biz}</a>
      </div>
    `;
  }

  function applyGlobalSurgery(locale = state.locale) {
    const loc = SUPPORTED.includes(locale) ? locale : 'ko';
    document.documentElement.dataset.gpLocale = loc;
    document.documentElement.lang = loc;
    if (document.body && document.body.dataset) {
      document.body.dataset.locale = loc;
    }

    if ((window.location.search || '').includes('qa_admin=1')) {
      document.documentElement.dataset.gpQaAdmin = '1';
    } else {
      delete document.documentElement.dataset.gpQaAdmin;
    }

    // ① Visual-Novel & Platform UI Translation (restores KO cleanly when loc === 'ko')
    applyDomTranslations(loc);

    // ② Partner Initial & Meeting Signal Localization
    localizeVisiblePartnerClueCells(loc);

    // ③ USD 17.90 / 26.90 (Rp 149.000 / 219.000, ¥2,680 / ¥3,980) High-Margin 2-Tier Pricing
    updateGlobalPaywallLabels(loc);

    // ⑤ PG & Ad-Account Compliance Footer + Official Soul by Seoul Document Title Sync
    ensureComplianceFooter(loc);
    syncBrandDocumentTitle(loc);
  }

  function syncBrandDocumentTitle(locale) {
    const p = (window.location.pathname || '/').toLowerCase();
    const titles = {
      home: {
        en: 'Soul by Seoul · Authentic Korean Saju, Love, Reunion & Fated Marriage (soulbyseoul.com)',
        id: 'Soul by Seoul · Ramalan Saju Korea Asli, Jodoh, Balikan & Takdir Cinta (soulbyseoul.com)',
        ja: 'Soul by Seoul · 韓国正統四柱推命・恋愛・復縁・運命の結婚相手 (soulbyseoul.com)',
        ko: 'Soul by Seoul · 정통 K-사주·연애·재회·운명의 결혼 (soulbyseoul.com)',
      },
      sera: {
        en: "Sera's Midnight Love Saju | Soul by Seoul",
        id: 'Takdir Cinta Tengah Malam Sera | Soul by Seoul',
        ja: 'セラの直球恋愛四柱推命 | Soul by Seoul',
        ko: '세라의 직설 연애사주 | Soul by Seoul',
      },
      reunion: {
        en: 'Late-Night Reunion & Hidden Heart Saju | Soul by Seoul',
        id: 'Saju Balikan & Isi Hati Tersembunyi | Soul by Seoul',
        ja: '私を守る復縁四柱推命・あの人の本音 | Soul by Seoul',
        ko: '나를 지키는 재회사주 | Soul by Seoul',
      },
      marriage: {
        en: 'Fated Marriage & Future Spouse Saju | Soul by Seoul',
        id: 'Saju Pernikahan & Jodoh Sejati | Soul by Seoul',
        ja: '運命の結婚四柱推命・未来の伴侶 | Soul by Seoul',
        ko: '운명의 결혼사주 | Soul by Seoul',
      },
      mzb: {
        en: 'Four Pillars Master Destiny Reading | Soul by Seoul',
        id: 'Analisis Karakter & Takdir Saju Korea | Soul by Seoul',
        ja: 'MZ法師 正統四柱推命 全10章 | Soul by Seoul',
        ko: 'MZ 법사 정통사주 | Soul by Seoul',
      },
    };
    let key = null;
    if (p === '/' || p.includes('yongyong') || p === '/index.html') key = 'home';
    else if (p.includes('sera') || p.includes('880058') || p.includes('880060') || p.includes('880064')) key = 'sera';
    else if (p.includes('reunion') || p.includes('880063')) key = 'reunion';
    else if (p.includes('marriage') || p.includes('880039') || p.includes('880005') || p.includes('880053')) key = 'marriage';
    else if (p.includes('mzb') || p.includes('880066') || p.includes('880010')) key = 'mzb';

    if (key && titles[key] && titles[key][locale]) {
      document.title = titles[key][locale];
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', titles[key][locale]);
      let ogSite = document.querySelector('meta[property="og:site_name"]');
      if (!ogSite && document.head) {
        ogSite = document.createElement('meta');
        ogSite.setAttribute('property', 'og:site_name');
        document.head.appendChild(ogSite);
      }
      if (ogSite) ogSite.setAttribute('content', 'Soul by Seoul');
    }
  }

  async function setLocale(nextLocale) {
    const norm = normalizeGpLocale(nextLocale);
    const loc = norm && SUPPORTED.includes(norm) ? norm : 'ko';
    state.locale = loc;
    safeSetStorage(STORAGE.LOCALE, loc);
    applyGlobalSurgery(loc);
    await bootstrapLocale(loc);
    applyGlobalSurgery(loc);

    const detailPayload = { locale: loc, state: getState() };
    window.dispatchEvent(new CustomEvent('gp:locale-change', { detail: detailPayload }));
    window.dispatchEvent(new CustomEvent('gp-locale-change', { detail: detailPayload }));
    localeListeners.forEach((fn) => {
      try {
        fn(loc, detailPayload.state);
      } catch {}
    });
  }

  // ==========================================================================
  // ④ Automatic Interception of Legacy Gumroad & Funnel Paywall Triggers
  // ==========================================================================
  function installCheckoutInterceptors() {
    // Override legacy Gumroad drawer with zero-copy-paste PayPal/PG checkout
    const wrapLegacyCheckout = () => {
      if (window.openSeoulPillarsCheckout && !window.openSeoulPillarsCheckout.__gpWrapped) {
        const wrapped = function (legacyOpts = {}) {
          openCheckout({
            botId: detectActiveBotId(),
            title: legacyOpts.dossierTitle || document.title,
            onUnlocked: (order) => {
              if (typeof legacyOpts.onUnlocked === 'function') {
                legacyOpts.onUnlocked(order?.unlockToken || order?.orderId);
              }
            },
          });
        };
        wrapped.__gpWrapped = true;
        window.openSeoulPillarsCheckout = wrapped;
      }
    };
    wrapLegacyCheckout();
    setTimeout(wrapLegacyCheckout, 400);

    // Capture-phase click delegation for Global Mode paywalls & declarative triggers
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;

        // Declarative [data-gp-checkout] button anywhere in app
        const declBtn = target.closest('[data-gp-checkout]');
        if (declBtn) {
          e.preventDefault();
          e.stopPropagation();
          openCheckout({
            botId: declBtn.dataset.gpBot || detectActiveBotId(),
            tier: declBtn.dataset.gpTier || 'single',
            title: declBtn.dataset.gpTitle || document.title,
          });
          return;
        }

        // Home floating coupon bar / claim coupon button / Kakao save button: route to GlobalPlatform Auth / Wallet in Global Locales
        const homeSaveTrigger = target.closest('#yyKakaoSaveBtn');
        if (homeSaveTrigger && state.locale !== 'ko') {
          e.preventDefault();
          e.stopPropagation();
          openAuthModal();
          return;
        }

        const homeCouponTrigger = target.closest('#yyFloatingCouponBar, #yyClaimCouponBtn');
        if (homeCouponTrigger && state.locale !== 'ko') {
          e.preventDefault();
          e.stopPropagation();
          document.getElementById('yyCouponModal')?.classList.remove('is-open');
          openCouponWallet();
          return;
        }

        // Propagate active ?lang=en|id|ja when clicking internal funnel links (/bot/*, /sera*, /reunion*, /marriage*, /mzb*)
        const funnelAnchor = target.closest('a[href]');
        if (funnelAnchor && state.locale !== 'ko' && !e.metaKey && !e.ctrlKey) {
          const rawHref = funnelAnchor.getAttribute('href') || '';
          if (/^\/(bot\/|sera|reunion|marriage|mzb)/.test(rawHref) && !rawHref.includes('lang=')) {
            const sep = rawHref.includes('?') ? '&' : '?';
            funnelAnchor.setAttribute('href', `${rawHref}${sep}lang=${encodeURIComponent(state.locale)}`);
          }
        }

        // Sera Global Card button (#btnPayGlobalCard) in any locale: zero Gumroad!
        const seraGlobalBtn = target.closest('#btnPayGlobalCard');
        if (seraGlobalBtn) {
          e.preventDefault();
          e.stopPropagation();
          const chkModal = document.getElementById('modalCheckout');
          if (chkModal) chkModal.hidden = true;
          openCheckout({
            botId: 'sera-love',
            title:
              state.locale === 'ko'
                ? '세라의 직설 연애사주 13장 완본'
                : state.locale === 'ja'
                ? 'セラの直球恋愛四柱推命（全13章）'
                : state.locale === 'id'
                ? 'Takdir Cinta & Benang Merah Sera (13 Bab Lengkap)'
                : "Sera's Midnight Love & Red-Thread Dossier (13 Chapters)",
          });
          return;
        }

        // In Global Mode (EN · ID · JA), intercept Korean KRW paywall openers directly into 2-Tier Global Checkout
        if (state.locale !== 'ko') {
          const mzbTrigger = target.closest('#btnOpenPaywall, [data-pay-method], #mzbShell [data-lock-trigger="1"]');
          if (mzbTrigger) {
            const shell = document.getElementById('mzbShell');
            if (shell && shell.classList.contains('is-unlocked')) return;
            e.preventDefault();
            e.stopPropagation();
            openCheckout({
              botId: 'mzb-main',
              title:
                state.locale === 'ja'
                  ? 'MZ法師 正統四柱推命 全10章完全版'
                  : state.locale === 'id'
                  ? 'Analisis Karakter & Takdir Saju Korea Master MZ (10 Bab Lengkap)'
                  : 'MZ Monk Four Pillars Master Dossier (10 Chapters)',
            });
            return;
          }

          const seraCheckoutTrigger = target.closest('#btnOpenCheckout');
          if (seraCheckoutTrigger) {
            e.preventDefault();
            e.stopPropagation();
            openCheckout({
              botId: 'sera-love',
              title:
                state.locale === 'ja'
                  ? 'セラの直球恋愛四柱推命（全13章）'
                  : state.locale === 'id'
                  ? 'Takdir Cinta & Benang Merah Sera (13 Bab Lengkap)'
                  : "Sera's Midnight Love & Red-Thread Dossier (13 Chapters)",
            });
            return;
          }
        } else {
          // In KO mode, intercept MZ Monk payment buttons ([data-pay-method]) to capture real order receipt + 0.5s unlock!
          const koPayMethodBtn = target.closest('#paywallSheet [data-pay-method]');
          if (koPayMethodBtn) {
            e.preventDefault();
            e.stopPropagation();
            const selCard = document.querySelector('#pwPkgList .pw-pkg.is-selected');
            const customPrice = Number(selCard?.dataset?.price) || 38900;
            const isBundle = selCard && selCard.dataset.pkg !== 'mz_basic';
            document.getElementById('paywallBackdrop')?.classList.remove('is-open');
            openCheckout({
              botId: 'mzb-main',
              tier: isBundle ? 'bundle' : 'single',
              customSubtotal: customPrice,
              title: 'MZ 법사 정통사주 전권 (10챕터 완본)',
            });
          }
        }
      },
      true
    );

    // Escape key closes any open GlobalPlatform modal
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['gpAuthBackdrop', 'gpAccountBackdrop', 'gpCheckoutBackdrop'].forEach(closeBackdrop);
      }
    });
  }

  function restorePermanentUnlocksOnLoad() {
    const botId = detectActiveBotId();
    if (!isBotUnlocked(botId)) return;

    // If MZ Monk result stage is active and unlocked in localStorage, auto-unlock
    const mzbShell = document.getElementById('mzbShell');
    const mzbSimBtn = document.getElementById('btnConfirmSimUnlock');
    if (mzbShell && mzbSimBtn && !mzbShell.classList.contains('is-unlocked')) {
      const resStage = document.getElementById('stageResult');
      if (resStage && resStage.classList.contains('is-active')) {
        mzbSimBtn.click();
      }
    }
  }

  function installDomObserver() {
    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        localizeVisiblePartnerClueCells(state.locale);
        restorePermanentUnlocksOnLoad();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function getState() {
    return {
      locale: state.locale,
      sessionId: state.sessionId,
      paypalConfig: state.paypalConfig,
      marketConfig: state.marketConfig,
      member: state.member,
      coupons: state.coupons,
      orders: state.orders,
      vault: state.vault,
    };
  }

  async function init() {
    ensureStylesheetLoaded();
    state.locale = detectInitialLocale();
    mountControlBar();
    renderControlBar();
    applyGlobalSurgery(state.locale);
    installCheckoutInterceptors();
    installDomObserver();
    await bootstrapLocale(state.locale);
    applyGlobalSurgery(state.locale);
    restorePermanentUnlocksOnLoad();
  }

  const onLocaleChange = (cb) => {
    if (typeof cb === 'function') localeListeners.add(cb);
    return () => localeListeners.delete(cb);
  };

  const GlobalPlatform = {
    __initialized: true,
    init,
    getLocale: () => state.locale,
    setLocale,
    onLocaleChange,
    subscribe: onLocaleChange,
    getState,
    isBotUnlocked,
    openAuthModal,
    openAccountDrawer,
    openCouponWallet,
    openCheckout,
    applyUnlockToCurrentPage,
    applyGlobalSurgery,
    getLocalizedPartnerClue,
    getLocalizedPartnerClueDetail,
  };

  window.GlobalPlatform = GlobalPlatform;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      init();
    });
  } else {
    init();
  }
})();
