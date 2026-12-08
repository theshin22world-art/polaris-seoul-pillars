// SEOUL PILLARS: Kai-Nomura Deformed In-Page Editorial Checkout Sheet (#192)
// Keeps the buyer inside the kai-nomura monochrome gallery aesthetic with embedded Gumroad ?overlay=true&wanted=true checkout,
// dynamic iframe height sync, express Apple Pay/card fallback, and instant 0.5s screen unlock.
// Strict compliance: zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

const COPY = {
  en: {
    eyebrow: 'PRIVATE DOSSIER ORDER SHEET',
    defaultTitle: 'Complete Korean Love & Timing Dossier',
    orderRef: 'ORDER REF',
    item1: 'All Locked Private Answers (0.5s Instant Screen Unblur)',
    item2: '2027 Month-by-Month Love Peak & Caution Calendar',
    item3: '50% Off Partner Red-Thread Compatibility Invite Link',
    item4: 'Permanent Browser Save & Cross-Device Receipt Restore',
    included: 'Included',
    totalLabel: 'ONE-TIME TOTAL',
    closeLabel: 'Back to Free Reading',
    stepTitle: 'Complete Checkout Without Leaving This Page',
    stepSub: 'Card, Apple Pay, Google Pay, and PayPal are processed securely via Gumroad right inside this frame.',
    loadingText: 'Opening secure payment sheet...',
    expressBtn: 'Prefer Apple Pay or Full-Screen? Open Express Tab',
    verifyTitle: 'Finished paying above? Enter Receipt Email or Sale ID to unblur immediately:',
    verifyPlaceholder: 'Receipt ID or checkout email (or click Verify after payment)',
    verifyBtn: 'Unblur My Full Reading Now',
    verifyHint: 'If you complete payment in the embedded frame, your dossier also unlocks automatically upon return.',
  },
  ko: {
    eyebrow: '프라이빗 해답 주문서',
    defaultTitle: '내 사주 전체 해답 & 2027 월별 인연 리포트',
    orderRef: '고유 주문번호',
    item1: '잠긴 비공개 핵심 해답 전체 (결제 즉시 0.5초 화면 블러 해제)',
    item2: '2027년 설날·밸런타인·하반기 월별 인연 골든타임 캘린더',
    item3: '상대방에게 보낼 수 있는 50% 반값 홍연 궁합 초대권',
    item4: '현재 브라우저 영구 열람 및 타 기기 영수증 ID 복구 지원',
    included: '무료 포함',
    totalLabel: '단건 결제 합계 (추가 구독 없음)',
    closeLabel: '무료 풀이로 돌아가기',
    stepTitle: '페이지 이동 없이 여기서 바로 결제를 완료하세요',
    stepSub: '해외·국내 카드 및 간편결제는 Gumroad 공식 보안 모듈을 통해 안전하게 처리됩니다.',
    loadingText: '보안 결제 양식을 불러오는 중입니다...',
    expressBtn: '결제창이 보이지 않거나 Apple Pay를 쓰시나요? 새 창 간편결제 열기',
    verifyTitle: '위 창에서 결제를 마치셨나요? 영수증 ID 입력 또는 완료 확인으로 즉시 잠금 해제:',
    verifyPlaceholder: 'Gumroad 영수증 ID 입력 (같은 브라우저 결제 시 주문번호 자동 인식)',
    verifyBtn: '지금 바로 전체 해답 블러 풀기',
    verifyHint: '결제 완료 후 열람 버튼을 누르시면 복잡한 라이선스 키 복붙 없이 이 화면에서 바로 전체 본문이 열립니다.',
  },
};

let modalRoot = null;
let activeCallback = null;
let currentOrderId = '';
let currentCheckoutUrl = '';

function injectStyles() {
  if (document.getElementById('sp-checkout-drawer-css')) return;
  const style = document.createElement('style');
  style.id = 'sp-checkout-drawer-css';
  style.textContent = `
    .sp-chk-backdrop{
      position:fixed;
      inset:0;
      z-index:9999;
      background:rgba(11,11,10,.76);
      backdrop-filter:blur(4px);
      display:none;
      align-items:center;
      justify-content:center;
      padding:16px;
      overflow-y:auto;
    }
    .sp-chk-backdrop.open{display:flex}
    .sp-chk-dialog{
      width:100%;
      max-width:980px;
      max-height:92vh;
      background:#ffffff;
      color:#0b0b0a;
      border:1px solid #0b0b0a;
      display:grid;
      grid-template-columns:minmax(0,1fr);
      overflow-y:auto;
      box-shadow:0 28px 80px rgba(0,0,0,.36);
      font-family:'Satoshi','Pretendard',-apple-system,BlinkMacSystemFont,sans-serif;
    }
    .sp-chk-spine{
      background:#0b0b0a;
      color:#ffffff;
      padding:clamp(24px,3.2vw,40px);
      display:flex;
      flex-direction:column;
      justify-content:space-between;
      gap:24px;
    }
    .sp-chk-eyebrow{
      display:flex;
      align-items:center;
      gap:10px;
      font-size:10.5px;
      letter-spacing:.2em;
      text-transform:uppercase;
      color:#9a9a97;
    }
    .sp-chk-seal{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      width:18px;
      height:18px;
      border:1px solid #b91c1c;
      color:#b91c1c;
      font-family:'Playfair Display','Noto Serif KR',Georgia,serif;
      font-size:10px;
      flex-shrink:0;
    }
    .sp-chk-title{
      font-family:'Playfair Display','Noto Serif KR',Georgia,serif;
      font-weight:400;
      font-size:clamp(22px,2.1vw,30px);
      line-height:1.25;
      margin-top:14px;
      word-break:keep-all;
    }
    .sp-chk-ref{
      margin-top:10px;
      font-size:11px;
      letter-spacing:.12em;
      color:#9a9a97;
      word-break:break-all;
    }
    .sp-chk-items{
      list-style:none;
      margin:18px 0 0;
      padding:0;
      border-top:1px dashed rgba(255,255,255,.2);
    }
    .sp-chk-items li{
      display:flex;
      justify-content:space-between;
      align-items:baseline;
      gap:12px;
      padding:12px 0;
      border-bottom:1px dashed rgba(255,255,255,.16);
      font-size:13px;
      line-height:1.5;
      color:#dfdfd9;
    }
    .sp-chk-items li span:last-child{
      font-size:11px;
      letter-spacing:.1em;
      text-transform:uppercase;
      color:#9a9a97;
      white-space:nowrap;
    }
    .sp-chk-total{
      padding-top:18px;
      border-top:1px solid rgba(255,255,255,.32);
      display:flex;
      justify-content:space-between;
      align-items:baseline;
      gap:12px;
    }
    .sp-chk-total-label{
      font-size:11px;
      letter-spacing:.16em;
      text-transform:uppercase;
      color:#a4a4a1;
    }
    .sp-chk-total-price{
      font-family:'Playfair Display','Noto Serif KR',Georgia,serif;
      font-size:34px;
      line-height:1;
      color:#ffffff;
    }
    .sp-chk-main{
      background:#ffffff;
      color:#0b0b0a;
      padding:clamp(22px,3vw,36px);
      display:flex;
      flex-direction:column;
      gap:16px;
      min-width:0;
    }
    .sp-chk-topbar{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      padding-bottom:14px;
      border-bottom:1px dashed rgba(11,11,10,.16);
    }
    .sp-chk-brand{
      font-family:'Playfair Display',Georgia,serif;
      font-style:italic;
      font-size:18px;
    }
    .sp-chk-close{
      appearance:none;
      background:transparent;
      border:1px dashed rgba(11,11,10,.25);
      color:#0b0b0a;
      height:34px;
      padding:0 12px;
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
      cursor:pointer;
      display:inline-flex;
      align-items:center;
      gap:6px;
    }
    .sp-chk-close:hover{border-color:#0b0b0a}
    .sp-chk-head h4{
      font-family:'Playfair Display','Noto Serif KR',Georgia,serif;
      font-weight:400;
      font-size:20px;
      line-height:1.35;
      word-break:keep-all;
    }
    .sp-chk-head p{
      margin-top:6px;
      font-size:13px;
      line-height:1.55;
      color:#6f6f6d;
    }
    .sp-chk-frame-wrap{
      position:relative;
      border:1px solid #0b0b0a;
      background:#fafaf9;
      min-height:380px;
      width:100%;
    }
    .sp-chk-loading{
      position:absolute;
      inset:0;
      display:flex;
      align-items:center;
      justify-content:center;
      font-family:'Playfair Display','Noto Serif KR',Georgia,serif;
      font-style:italic;
      font-size:15px;
      color:#6f6f6d;
      background:#fafaf9;
      padding:20px;
      text-align:center;
      pointer-events:none;
      transition:opacity .3s;
    }
    .sp-chk-loading.done{opacity:0}
    .sp-chk-iframe{
      display:block;
      width:100%;
      height:440px;
      border:0;
      background:#ffffff;
    }
    .sp-chk-express{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      width:100%;
      min-height:42px;
      padding:8px 14px;
      border:1px dashed rgba(11,11,10,.26);
      background:transparent;
      color:#0b0b0a;
      font-size:11.5px;
      letter-spacing:.1em;
      text-transform:uppercase;
      text-align:center;
      cursor:pointer;
      text-decoration:none;
    }
    .sp-chk-express:hover{border-color:#0b0b0a;background:#fafaf9}
    .sp-chk-verify{
      padding-top:14px;
      border-top:1px dashed rgba(11,11,10,.16);
      display:grid;
      gap:8px;
    }
    .sp-chk-verify label{
      font-size:12px;
      color:#6f6f6d;
      line-height:1.45;
    }
    .sp-chk-verify-row{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
    }
    .sp-chk-verify-row input{
      flex:1 1 170px;
      min-width:0;
      height:42px;
      border:0;
      border-bottom:1px solid #0b0b0a;
      background:transparent;
      color:#0b0b0a;
      font-size:13px;
      padding:0 4px;
      outline:none;
    }
    .sp-chk-verify-btn{
      appearance:none;
      height:42px;
      padding:0 18px;
      background:#0b0b0a;
      color:#ffffff;
      border:0;
      font-size:11px;
      font-weight:500;
      letter-spacing:.14em;
      text-transform:uppercase;
      cursor:pointer;
    }
    .sp-chk-hint{font-size:11.5px;color:#9a9a97;line-height:1.5}
    @media (min-width:860px){
      .sp-chk-dialog{grid-template-columns:5fr 6.5fr;max-height:90vh}
      .sp-chk-main{overflow-y:auto;max-height:90vh}
    }
    @media (max-width:640px){
      .sp-chk-backdrop{padding:0;align-items:flex-end}
      .sp-chk-dialog{max-height:95vh;border-left:0;border-right:0;border-bottom:0}
      .sp-chk-verify-btn{width:100%}
    }
  `;
  document.head.appendChild(style);
}

function buildOverlayUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    u.searchParams.set('wanted', 'true');
    u.searchParams.set('overlay', 'true');
    return u.toString();
  } catch {
    return rawUrl;
  }
}

function ensureModal() {
  if (modalRoot) return modalRoot;
  injectStyles();

  modalRoot = document.createElement('div');
  modalRoot.className = 'sp-chk-backdrop';
  modalRoot.id = 'spCheckoutModal';
  modalRoot.setAttribute('role', 'dialog');
  modalRoot.setAttribute('aria-modal', 'true');
  modalRoot.innerHTML = `
    <div class="sp-chk-dialog">
      <aside class="sp-chk-spine">
        <div>
          <div class="sp-chk-eyebrow">
            <span class="sp-chk-seal">印</span>
            <span id="spChkEyebrow"></span>
          </div>
          <h3 class="sp-chk-title" id="spChkTitle"></h3>
          <div class="sp-chk-ref" id="spChkRef"></div>
          <ul class="sp-chk-items">
            <li><span id="spChkItem1"></span><span id="spChkInc1"></span></li>
            <li><span id="spChkItem2"></span><span id="spChkInc2"></span></li>
            <li><span id="spChkItem3"></span><span id="spChkInc3"></span></li>
            <li><span id="spChkItem4"></span><span id="spChkInc4"></span></li>
          </ul>
        </div>
        <div class="sp-chk-total">
          <span class="sp-chk-total-label" id="spChkTotalLabel"></span>
          <span class="sp-chk-total-price" id="spChkPrice">$9.90</span>
        </div>
      </aside>
      <div class="sp-chk-main">
        <div class="sp-chk-topbar">
          <span class="sp-chk-brand">seoul pillars</span>
          <button type="button" class="sp-chk-close" id="spChkCloseBtn">
            <span id="spChkCloseText"></span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 2L10 10M10 2L2 10" stroke="currentColor" stroke-width="1.3"/></svg>
          </button>
        </div>
        <div class="sp-chk-head">
          <h4 id="spChkStepTitle"></h4>
          <p id="spChkStepSub"></p>
        </div>
        <div class="sp-chk-frame-wrap">
          <div class="sp-chk-loading" id="spChkLoading"></div>
          <iframe class="sp-chk-iframe" id="spChkIframe" title="Seoul Pillars Embedded Checkout" allow="payment *"></iframe>
        </div>
        <a class="sp-chk-express" id="spChkExpressLink" href="#" target="_blank" rel="noopener"></a>
        <div class="sp-chk-verify">
          <label for="spChkVerifyInput" id="spChkVerifyTitle"></label>
          <div class="sp-chk-verify-row">
            <input type="text" id="spChkVerifyInput">
            <button type="button" class="sp-chk-verify-btn" id="spChkVerifyBtn"></button>
          </div>
          <div class="sp-chk-hint" id="spChkHint"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modalRoot);

  const closeModal = () => {
    modalRoot.classList.remove('open');
    document.body.style.overflow = '';
    const frame = document.getElementById('spChkIframe');
    if (frame) frame.src = 'about:blank';
  };

  document.getElementById('spChkCloseBtn').addEventListener('click', closeModal);
  modalRoot.addEventListener('click', (e) => {
    if (e.target === modalRoot) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalRoot.classList.contains('open')) closeModal();
  });

  const frame = document.getElementById('spChkIframe');
  frame.addEventListener('load', () => {
    if (frame.src && frame.src !== 'about:blank') {
      document.getElementById('spChkLoading').classList.add('done');
    }
  });

  window.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'SEOUL_PILLARS_UNLOCKED') {
      const token = e.data.token || currentOrderId;
      closeModal();
      if (activeCallback && token) activeCallback(token);
      return;
    }
    if (typeof e.origin === 'string' && e.origin.includes('gumroad.com')) {
      if (e.data.type === 'loaded') {
        document.getElementById('spChkLoading').classList.add('done');
      } else if (e.data.type === 'height' && Number.isFinite(e.data.height)) {
        const clamped = Math.max(380, Math.min(720, Number(e.data.height)));
        frame.style.height = `${clamped}px`;
      }
    }
  });

  document.getElementById('spChkVerifyBtn').addEventListener('click', () => {
    const raw = document.getElementById('spChkVerifyInput').value.trim();
    if (!raw || raw.length < 8) {
      document.getElementById('spChkVerifyInput').focus();
      return;
    }
    closeModal();
    if (activeCallback) activeCallback(raw);
  });

  return modalRoot;
}

export function broadcastIframeUnlockIfEmbedded(verifiedToken) {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: 'SEOUL_PILLARS_UNLOCKED', token: verifiedToken || '' },
        window.location.origin
      );
    }
  } catch {}
}

export function openSeoulPillarsCheckout({
  lang = 'en',
  dossierTitle = '',
  priceDisplay = '$9.90',
  orderId = '',
  checkoutUrl = '',
  onUnlocked = null,
}) {
  const root = ensureModal();
  const c = COPY[lang === 'ko' ? 'ko' : 'en'];
  activeCallback = onUnlocked;
  currentOrderId = orderId || '';
  currentCheckoutUrl = checkoutUrl || '';

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  set('spChkEyebrow', c.eyebrow);
  set('spChkTitle', dossierTitle || c.defaultTitle);
  set('spChkRef', orderId ? `${c.orderRef}: ${orderId}` : '');
  set('spChkItem1', c.item1);
  set('spChkItem2', c.item2);
  set('spChkItem3', c.item3);
  set('spChkItem4', c.item4);
  set('spChkInc1', c.included);
  set('spChkInc2', c.included);
  set('spChkInc3', c.included);
  set('spChkInc4', c.included);
  set('spChkTotalLabel', c.totalLabel);
  set('spChkPrice', priceDisplay || '$9.90');
  set('spChkCloseText', c.closeLabel);
  set('spChkStepTitle', c.stepTitle);
  set('spChkStepSub', c.stepSub);
  set('spChkLoading', c.loadingText);
  set('spChkExpressLink', c.expressBtn);
  set('spChkVerifyTitle', c.verifyTitle);
  set('spChkVerifyBtn', c.verifyBtn);
  set('spChkHint', c.verifyHint);

  const verifyInp = document.getElementById('spChkVerifyInput');
  if (verifyInp) {
    verifyInp.value = '';
    verifyInp.placeholder = c.verifyPlaceholder;
  }

  const expressLink = document.getElementById('spChkExpressLink');
  if (expressLink) {
    expressLink.href = currentCheckoutUrl || 'https://shiniverse85.gumroad.com/l/gem-seoul-pillars?wanted=true';
  }

  const loadingEl = document.getElementById('spChkLoading');
  if (loadingEl) loadingEl.classList.remove('done');

  const frame = document.getElementById('spChkIframe');
  if (frame) {
    frame.src = buildOverlayUrl(currentCheckoutUrl || 'https://shiniverse85.gumroad.com/l/gem-seoul-pillars?wanted=true');
  }

  document.body.style.overflow = 'hidden';
  root.classList.add('open');
}
