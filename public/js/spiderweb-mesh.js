// GLOBAL K-SAJU SPIDERWEB MESH ENGINE V1 (public/js/spiderweb-mesh.js)
// 1. Unified Birth Profile Persistence & Cross-Funnel Auto-Hydration (luna_birth_profile_v1)
// 2. 1-Tap Instant Reading Bar on Intro/Form Stages (zero re-typing across Sera, MZB, Reunion, Marriage)
// 3. 3-Card "Connected Destiny Threads" Cross-Funnel Rail on Result Stages (KO / EN / ID / JA localized)
// 4. Multi-Touch Attribution Engine (luna_spider_attr_v1) attached automatically to /api/events & /api/checkout
// Strict compliance with GEMINI.md Sec 5: zero emojis, zero em-dashes, zero text arrows, zero angle quotes, explicit px CSS.

(function () {
  'use strict';

  var PROFILE_KEY = 'luna_birth_profile_v1';
  var LEGACY_POLAR_KEY = 'polar_saju_profile';
  var ATTR_KEY = 'luna_spider_attr_v1';
  var rawSetItem = Storage.prototype.setItem;
  var internalWriteLock = false;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function detectFunnelId() {
    var p = (window.location.pathname || '/').toLowerCase();
    if (p.indexOf('/marriage') === 0 || p.indexOf('/bot/880039') === 0 || p.indexOf('/bot/880005') === 0 || p.indexOf('/bot/880053') === 0) {
      return 'marriage';
    }
    if (p.indexOf('/reunion') === 0 || p.indexOf('/bot/880063') === 0) {
      return 'reunion';
    }
    if (p.indexOf('/mzb') === 0 || p.indexOf('/bot/880066') === 0 || p.indexOf('/bot/880010') === 0 || p.indexOf('/bot/880033') === 0 || p.indexOf('/bot/880008') === 0) {
      return 'mzb';
    }
    if (p.indexOf('/sera') === 0 || p.indexOf('/bot/880058') === 0 || p.indexOf('/bot/880060') === 0 || p.indexOf('/bot/880064') === 0) {
      return 'sera';
    }
    return 'home';
  }

  function detectLocale() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get('lang') || params.get('locale') || params.get('market') || '').toLowerCase();
    if (q.indexOf('en') === 0) return 'en';
    if (q === 'id' || q.indexOf('id-') === 0 || q === 'in' || q.indexOf('ms') === 0 || q.indexOf('my') === 0) return 'id';
    if (q.indexOf('ja') === 0 || q.indexOf('jp') === 0) return 'ja';
    if (q.indexOf('ko') === 0 || q.indexOf('kr') === 0) return 'ko';

    try {
      var gpLoc = window.GlobalPlatform && typeof window.GlobalPlatform.getLocale === 'function'
        ? window.GlobalPlatform.getLocale()
        : '';
      if (gpLoc === 'ms') gpLoc = 'id';
      if (gpLoc && ['ko', 'en', 'id', 'ja'].indexOf(gpLoc) >= 0) return gpLoc;

      var bodyLoc = (document.body && document.body.dataset && document.body.dataset.locale) || '';
      if (bodyLoc === 'ms') bodyLoc = 'id';
      if (bodyLoc && ['ko', 'en', 'id', 'ja'].indexOf(bodyLoc) >= 0) return bodyLoc;

      var stored = (
        localStorage.getItem('gp_locale') ||
        localStorage.getItem('marriage_locale') ||
        localStorage.getItem('reunion_locale') ||
        localStorage.getItem('yy_locale') ||
        ''
      ).toLowerCase();
      if (stored.indexOf('en') === 0) return 'en';
      if (stored === 'id' || stored.indexOf('id-') === 0 || stored.indexOf('ms') === 0) return 'id';
      if (stored.indexOf('ja') === 0) return 'ja';
      if (stored.indexOf('ko') === 0) return 'ko';
    } catch (e) {}

    return 'ko';
  }

  /* ==========================================================================
     1. MULTI-TOUCH ATTRIBUTION ENGINE (luna_spider_attr_v1)
     ========================================================================== */
  function randomVisitorId() {
    var rand = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    return 'lsp_' + rand;
  }

  function loadAttribution() {
    try {
      var raw = localStorage.getItem(ATTR_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return null;
  }

  function captureAttributionOnLoad() {
    var funnel = detectFunnelId();
    var params = new URLSearchParams(window.location.search);
    var nowIso = new Date().toISOString();

    var hasIncomingSignal =
      params.has('utm_source') ||
      params.has('utm_medium') ||
      params.has('utm_campaign') ||
      params.has('utm_content') ||
      params.has('ref_node');

    var touch = {
      ts: nowIso,
      funnel: funnel,
      path: window.location.pathname,
      utm_source: (params.get('utm_source') || '').slice(0, 48) || 'direct',
      utm_medium: (params.get('utm_medium') || '').slice(0, 48) || 'organic',
      utm_campaign: (params.get('utm_campaign') || '').slice(0, 72) || 'spiderweb_organic',
      utm_content: (params.get('utm_content') || '').slice(0, 72) || funnel,
      ref_node: (params.get('ref_node') || '').slice(0, 64) || null,
      referrer: (document.referrer || '').slice(0, 140) || null
    };

    var attr = loadAttribution();
    if (!attr || !attr.visitorId) {
      attr = {
        visitorId: randomVisitorId(),
        firstTouch: touch,
        lastTouch: touch,
        funnelHopTrail: []
      };
    } else if (hasIncomingSignal) {
      attr.lastTouch = touch;
    }

    if (!Array.isArray(attr.funnelHopTrail)) attr.funnelHopTrail = [];
    var prevHop = attr.funnelHopTrail[attr.funnelHopTrail.length - 1];
    var curStage = params.get('step') || 'landing';
    if (!prevHop || prevHop.funnel !== funnel || prevHop.stage !== curStage || (touch.ref_node && prevHop.ref_node !== touch.ref_node)) {
      attr.funnelHopTrail.push({
        ts: nowIso,
        funnel: funnel,
        stage: curStage,
        ref_node: touch.ref_node || attr.lastTouch.ref_node || null,
        utm_source: attr.lastTouch.utm_source || 'direct',
        utm_campaign: attr.lastTouch.utm_campaign || 'spiderweb_organic'
      });
      if (attr.funnelHopTrail.length > 20) {
        attr.funnelHopTrail = attr.funnelHopTrail.slice(attr.funnelHopTrail.length - 20);
      }
    }

    try {
      internalWriteLock = true;
      rawSetItem.call(localStorage, ATTR_KEY, JSON.stringify(attr));
    } catch (e) {
    } finally {
      internalWriteLock = false;
    }

    return attr;
  }

  function sendSpiderEvent(eventName, extra) {
    var attr = loadAttribution() || captureAttributionOnLoad();
    var payload = {
      event: eventName,
      ts: new Date().toISOString(),
      funnel: detectFunnelId(),
      locale: detectLocale(),
      path: window.location.pathname + window.location.search,
      extra: extra || {},
      attribution: attr
    };
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon('/api/events', blob);
        return;
      }
    } catch (e) {}
    try {
      window.fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  // Intercept fetch calls to /api/checkout, /api/platform/checkout, /api/checkout-intent, /api/events
  function installFetchAttributionHook() {
    if (!window.fetch || window.__lunaSpiderFetchHooked) return;
    window.__lunaSpiderFetchHooked = true;
    var origFetch = window.fetch.bind(window);

    window.fetch = function (input, init) {
      try {
        var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        var isTarget =
          urlStr.indexOf('/api/checkout') >= 0 ||
          urlStr.indexOf('/api/platform/checkout') >= 0 ||
          urlStr.indexOf('/api/events') >= 0 ||
          urlStr.indexOf('/api/preview-lead') >= 0;

        if (isTarget && init && String(init.method || 'GET').toUpperCase() === 'POST' && typeof init.body === 'string') {
          var parsed = JSON.parse(init.body);
          if (parsed && typeof parsed === 'object') {
            var attr = loadAttribution() || captureAttributionOnLoad();
            if (!parsed.spiderAttribution) {
              parsed.spiderAttribution = attr;
            }
            if (!parsed.utm && attr && attr.lastTouch) {
              parsed.utm = {
                utm_source: attr.lastTouch.utm_source,
                utm_medium: attr.lastTouch.utm_medium,
                utm_campaign: attr.lastTouch.utm_campaign,
                utm_content: attr.lastTouch.utm_content,
                ref_node: attr.lastTouch.ref_node
              };
            }
            init = Object.assign({}, init, { body: JSON.stringify(parsed) });
          }
        }
      } catch (e) {}
      return origFetch(input, init);
    };
  }

  /* ==========================================================================
     2. UNIFIED BIRTH PROFILE SYNC & AUTO-HYDRATION (luna_birth_profile_v1)
     ========================================================================== */
  function normalizeProfileObject(src, sourceFunnel) {
    if (!src || typeof src !== 'object') return null;

    var base = src.self && typeof src.self === 'object' ? src.self : (src.input && typeof src.input === 'object' ? src.input : src);
    var y = Number(base.year);
    var m = Number(base.month);
    var d = Number(base.day);

    if ((!y || !m || !d) && (base.birthDate || base.birthRaw)) {
      var rawDate = String(base.birthDate || base.birthRaw);
      var dm = rawDate.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
      if (dm) {
        y = Number(dm[1]);
        m = Number(dm[2]);
        d = Number(dm[3]);
      }
    }

    if (!y || y < 1920 || y > 2026 || !m || m < 1 || m > 12 || !d || d < 1 || d > 31) {
      return null;
    }

    var known = base.birthTimeKnown !== undefined
      ? Boolean(base.birthTimeKnown) && base.hour !== 'unknown'
      : (base.hour !== 'unknown' && base.hour !== null && base.hour !== undefined && base.hour !== '');

    var hh = 14;
    var mm = 0;
    if (known) {
      if (typeof base.birthHour === 'string' && /^\d{1,2}:\d{2}$/.test(base.birthHour)) {
        var hp = base.birthHour.split(':');
        hh = Number(hp[0]) || 14;
        mm = Number(hp[1]) || 0;
      } else if (Number.isFinite(Number(base.hour))) {
        hh = Math.max(0, Math.min(23, Number(base.hour)));
        mm = Number.isFinite(Number(base.minute)) ? Math.max(0, Math.min(59, Number(base.minute))) : 0;
      }
    }

    var cal = (base.calendar || base.calendarType) === 'lunar' ? 'lunar' : 'solar';
    var gen = base.gender === 'male' ? 'male' : 'female';
    var nm = String(base.name || '').trim() || 'Guest';

    return {
      name: nm.slice(0, 40),
      gender: gen,
      calendar: cal,
      calendarType: cal,
      year: y,
      month: m,
      day: d,
      birthTimeKnown: known,
      hour: known ? hh : 'unknown',
      numericHour: hh,
      minute: known ? mm : 0,
      birthDateIso: y + '-' + pad2(m) + '-' + pad2(d),
      birthDateDot: y + '.' + pad2(m) + '.' + pad2(d),
      contact: String(base.contact || src.contact || base.email || '').trim().slice(0, 80),
      sourceFunnel: sourceFunnel || detectFunnelId(),
      updatedAt: Number(src.updatedAt || base.updatedAt) || Date.now()
    };
  }

  function readSavedProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY) || localStorage.getItem(LEGACY_POLAR_KEY);
      if (raw) {
        var norm = normalizeProfileObject(JSON.parse(raw), 'luna');
        if (norm) return norm;
      }
    } catch (e) {}

    // Scan existing funnel storage keys if luna_birth_profile_v1 hasn't been written yet
    var candidateKeys = [
      ['yy_user_profile', 'yy'],
      ['marriage_session_880039', 'marriage'],
      ['sera_noir_profile_v2', 'sera'],
      ['sera_form_draft_v2', 'sera'],
      ['mzb_last_session', 'mzb'],
      ['reunion_last_session_880063', 'reunion']
    ];
    for (var i = 0; i < candidateKeys.length; i++) {
      try {
        var k = candidateKeys[i][0];
        var val = localStorage.getItem(k);
        if (val) {
          var parsed = normalizeProfileObject(JSON.parse(val), candidateKeys[i][1]);
          if (parsed) return parsed;
        }
      } catch (e) {}
    }
    return null;
  }

  function propagateProfileToAllFunnels(prof) {
    if (!prof) return;
    try {
      internalWriteLock = true;
      var serializedMain = JSON.stringify(prof);
      rawSetItem.call(localStorage, PROFILE_KEY, serializedMain);
      rawSetItem.call(localStorage, LEGACY_POLAR_KEY, serializedMain);

      // 1. Sync yy_user_profile (read by all 4 funnels!)
      var prevYy = {};
      try { prevYy = JSON.parse(localStorage.getItem('yy_user_profile') || '{}') || {}; } catch (e) {}
      var yyNext = Object.assign({}, prevYy, {
        name: prof.name,
        gender: prof.gender,
        calendarType: prof.calendar,
        year: prof.year,
        month: prof.month,
        day: prof.day,
        birthDate: prof.birthDateIso,
        birthDateDot: prof.birthDateDot,
        birthTimeKnown: prof.birthTimeKnown,
        hour: prof.birthTimeKnown ? prof.numericHour : 'unknown',
        minute: prof.birthTimeKnown ? prof.minute : 0,
        birthHour: prof.birthTimeKnown ? (pad2(prof.numericHour) + ':' + pad2(prof.minute)) : 'unknown',
        email: prof.contact && prof.contact.indexOf('@') > 0 ? prof.contact : (prevYy.email || ''),
        updatedAt: prof.updatedAt
      });
      rawSetItem.call(localStorage, 'yy_user_profile', JSON.stringify(yyNext));

      // 2. Sync marriage_session_880039
      var prevMg = {};
      try { prevMg = JSON.parse(localStorage.getItem('marriage_session_880039') || '{}') || {}; } catch (e) {}
      var mgNext = Object.assign({}, prevMg, {
        name: prof.name,
        gender: prof.gender,
        calendarType: prof.calendar,
        year: prof.year,
        month: prof.month,
        day: prof.day,
        birthTimeKnown: prof.birthTimeKnown,
        hour: prof.numericHour,
        minute: prof.minute,
        contact: prof.contact || prevMg.contact || ''
      });
      rawSetItem.call(localStorage, 'marriage_session_880039', JSON.stringify(mgNext));

      // 3. Sync sera_form_draft_v2
      var prevSr = {};
      try { prevSr = JSON.parse(localStorage.getItem('sera_form_draft_v2') || '{}') || {}; } catch (e) {}
      var srNext = Object.assign({}, prevSr, {
        name: prof.name,
        gender: prof.gender,
        calendarType: prof.calendar,
        year: prof.year,
        month: prof.month,
        day: prof.day,
        birthRaw: prof.birthDateDot,
        birthTimeKnown: prof.birthTimeKnown,
        hour: prof.numericHour,
        minute: prof.minute,
        timeRaw: prof.birthTimeKnown ? (pad2(prof.numericHour) + ' : ' + pad2(prof.minute)) : '',
        contact: (prof.contact && prof.contact.indexOf('@') > 0) ? prof.contact : (prevSr.contact || 'guest@soulbyseoul.com'),
        updatedAt: prof.updatedAt
      });
      var srJson = JSON.stringify(srNext);
      rawSetItem.call(localStorage, 'sera_form_draft_v2', srJson);
      try { rawSetItem.call(sessionStorage, 'sera_form_draft_v2', srJson); } catch (e) {}

      // 4. Sync reunion_last_session_880063.self (preserve existing partner if present)
      var prevRu = null;
      try { prevRu = JSON.parse(localStorage.getItem('reunion_last_session_880063') || 'null'); } catch (e) {}
      if (prevRu && typeof prevRu === 'object') {
        prevRu.self = Object.assign({}, prevRu.self || {}, {
          name: prof.name,
          gender: prof.gender,
          calendarType: prof.calendar,
          year: prof.year,
          month: prof.month,
          day: prof.day,
          birthTimeKnown: prof.birthTimeKnown,
          hour: prof.numericHour,
          minute: prof.minute
        });
        if (prof.contact && !prevRu.contact) prevRu.contact = prof.contact;
        rawSetItem.call(localStorage, 'reunion_last_session_880063', JSON.stringify(prevRu));
      }
    } catch (e) {
    } finally {
      internalWriteLock = false;
    }
  }

  // Intercept localStorage writes from any of the 4 funnels so luna_birth_profile_v1 stays live-synced
  function installStorageSyncHook() {
    if (window.__lunaStorageHooked) return;
    window.__lunaStorageHooked = true;
    var watchedKeys = {
      yy_user_profile: 'yy',
      marriage_session_880039: 'marriage',
      sera_form_draft_v2: 'sera',
      sera_noir_profile_v2: 'sera',
      mzb_last_session: 'mzb',
      reunion_last_session_880063: 'reunion'
    };

    Storage.prototype.setItem = function (key, value) {
      rawSetItem.call(this, key, value);
      if (internalWriteLock || this !== localStorage) return;
      if (watchedKeys[key]) {
        try {
          var parsed = JSON.parse(value);
          var norm = normalizeProfileObject(parsed, watchedKeys[key]);
          if (norm) {
            norm.updatedAt = Date.now();
            propagateProfileToAllFunnels(norm);
          }
        } catch (e) {}
      }
    };
  }

  // Also parse incoming URL birth query params into luna_birth_profile_v1 immediately on arrival
  function hydrateFromUrlOrExistingStorage() {
    var params = new URLSearchParams(window.location.search);
    var qBirth = params.get('birth') || params.get('birthDate') || params.get('sBirth');
    if (qBirth) {
      var m = String(qBirth).match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/);
      if (m) {
        var existing = readSavedProfile() || {};
        var qTime = params.get('time');
        var qHour = params.get('hour');
        var known = true;
        var hh = existing.numericHour || 14;
        var mm = existing.minute || 0;

        if (qTime === 'unknown' || qHour === 'unknown') {
          known = false;
        } else if (qTime && /^\d{1,2}:\d{2}$/.test(qTime)) {
          var tp = qTime.split(':');
          hh = Number(tp[0]);
          mm = Number(tp[1]);
        } else if (qHour !== null && qHour !== '' && Number.isFinite(Number(qHour))) {
          hh = Number(qHour);
          mm = Number(params.get('minute') || 0);
        } else if (existing.birthTimeKnown === false) {
          known = false;
        }

        var fromUrl = normalizeProfileObject({
          name: params.get('name') || params.get('sName') || existing.name || 'Guest',
          gender: params.get('gender') || existing.gender || 'female',
          calendarType: params.get('cal') || params.get('calendar') || params.get('sCal') || existing.calendar || 'solar',
          year: Number(m[1]),
          month: Number(m[2]),
          day: Number(m[3]),
          birthTimeKnown: known,
          hour: hh,
          minute: mm,
          contact: existing.contact || ''
        }, detectFunnelId());

        if (fromUrl) {
          propagateProfileToAllFunnels(fromUrl);
          return fromUrl;
        }
      }
    }

    var saved = readSavedProfile();
    if (saved) {
      propagateProfileToAllFunnels(saved);
    }
    return saved;
  }

  /* ==========================================================================
     3. CONNECTED DESTINY THREADS COPY & CROSS-TRAP MESH (KO / EN / ID / JA)
     ========================================================================== */
  var COPY = {
    ko: {
      quickBarLabel: '저장된 내 사주 명식 연동됨',
      quickBarCta: '생년월일 재입력 없이 1초 즉시 판독',
      quickBarReunionCta: '내 명식 자동 채우고 상대만 입력하기',
      meshKicker: 'CONNECTED DESTINY THREADS',
      meshTitle: '방금 푼 내 명식으로 이어지는 3가지 운명 거미줄',
      meshSub: '입력하신 생년월일시가 자동 연동되어 다시 타이핑할 필요 없이 1초 만에 다음 결과가 열립니다.',
      ctaOpen: '연동된 명식으로 바로 열기',
      cards: {
        marriage: {
          tag: '배우자궁 초상화 · 결혼 적기',
          title: '운명의 결혼사주 : 내 배우자 얼굴과 스펙',
          hookFromSera: '설레는 첫 만남 그다음, 실제로 내가 결혼할 배우자의 얼굴 인상·직업·연소득과 혼인 적기 연월을 확인하세요.',
          hookFromReunion: '그 사람이 내 사주 배우자궁의 진짜 결혼 상대일까요, 아니면 2027년 새로운 정식 배우자가 들어올까요?',
          hookFromMzb: '총운에서 확인한 내 일주 배우자궁에 새겨진 미래 배우자 초상화와 5축 경제력 레이더를 바로 해독합니다.'
        },
        sera: {
          tag: '10컷 만남 예언 · 정확한 날짜',
          title: '세라의 직설 연애사주 : 처음 만나는 날짜와 장소',
          hookFromMarriage: '점지된 그 배우자와 몇 월 며칠 밤, 어느 동네에서 어떤 첫마디로 마주치게 되는지 10장면 스토리로 확인하세요.',
          hookFromReunion: '만약 새로운 사랑이 먼저 열린다면 언제일까요? 다음 인연이 시작되는 정확한 날짜와 성씨 초성을 짚어드립니다.',
          hookFromMzb: '올해와 내년 중 내 도화살과 배우자궁 합이 가장 강하게 터지는 정확한 연애 시작 디데이를 못 박아 드립니다.'
        },
        reunion: {
          tag: '속마음 온도계 · 골든타임 5일',
          title: '나를 지키는 재회사주 : 그 사람의 숨은 미련',
          hookFromSera: '아직 마음 한편에 걸리는 전 연인이 있나요? 상대 일간에 남은 5단계 미련 온도와 연락이 열리는 5일을 진단합니다.',
          hookFromMarriage: '과거에 스쳐간 그 사람과 인연의 끈이 완전히 끊어진 건지, 두 사람 8글자 합·충 매트릭스로 명확히 매듭짓습니다.',
          hookFromMzb: '잠 못 들게 하는 그 사람이 지금 내 생각을 하고 있을지, 향후 90일 재회 골든타임 처방전으로 확인하세요.'
        },
        mzb: {
          tag: '10챕터 고서 원전 · 10년 대운',
          title: 'MZ 법사 정통사주 : 재물 급등월과 인생 대운',
          hookFromSera: '연애운 너머 내 평생 재물 그릇, 2027년 돈이 모이는 달, 반드시 피해야 할 인간관계 함정까지 10장으로 해부합니다.',
          hookFromMarriage: '결혼 전후 내 커리어와 자산이 언제 폭발하는지, 자평진전·궁통보감 기반 10년 대운 곡선으로 확인하세요.',
          hookFromReunion: '왜 지난 시기에 유독 마음이 지쳤는지, 내 타고난 오행 과다·결핍과 향후 4년 위기 회피 달력을 점검하세요.'
        }
      }
    },
    en: {
      quickBarLabel: 'Saved Four-Pillars Profile Linked',
      quickBarCta: '1-Tap Instant Reading (No Re-typing)',
      quickBarReunionCta: 'Auto-Fill My Chart & Check Ex Only',
      meshKicker: 'CONNECTED DESTINY THREADS',
      meshTitle: '3 Connected Destiny Threads From Your Exact Birth Chart',
      meshSub: 'Your birth date and time carry over automatically so you can open any sibling reading in one tap without re-typing.',
      ctaOpen: 'Open With Saved Birth Chart',
      cards: {
        marriage: {
          tag: 'SPOUSE PALACE PORTRAIT & TIMING',
          title: 'Fated Marriage Saju : Future Spouse Face & Career',
          hookFromSera: 'You saw the meet-cute. Now unblur when you actually marry: Day-Branch facial aura, career, income band, and peak wedding month.',
          hookFromReunion: 'Is your ex your actual Spouse Palace marriage match, or does your true lifelong partner enter in 2027?',
          hookFromMzb: 'Zoom directly into your Day-Branch Spouse Palace to reveal your future spouse portrait, 5-axis wealth radar, and marriage year.'
        },
        sera: {
          tag: '10-SCENE MEET-CUTE & EXACT DATE',
          title: 'Sera Midnight Love Saju : Exact Date & First Initial',
          hookFromMarriage: 'See the exact 10-scene story, calendar night, neighborhood, and first dialogue of the day you two first meet.',
          hookFromReunion: 'If a brand-new chapter opens next, pinpoint the exact month, day, district, and first initial of your next real love.',
          hookFromMzb: 'Pinpoint the exact calendar date, night window, and partner initial when your Peach-Blossom luck peaks next.'
        },
        reunion: {
          tag: '5-STAGE EX THERMOMETER & 5-DAY WINDOW',
          title: 'Guardian Reunion Saju : Ex Hidden Mind & Contact Rx',
          hookFromSera: 'Still thinking about an ex before moving forward? Measure their hidden 5-stage emotional warmth and 5-day Golden Window.',
          hookFromMarriage: 'Unfinished history with someone from your past? Cross-check all 8 pillars for lingering attraction vs clean closure.',
          hookFromMzb: 'Decode whether someone from your past still carries hidden longing and which 5 days drop their emotional guard.'
        },
        mzb: {
          tag: '10-CHAPTER LIFE & WEALTH BLUEPRINT',
          title: 'MZ Monk Master Saju : 10-Year Wealth & Career Curve',
          hookFromSera: 'Beyond romance: audit your Five-Element balance, 2027 wealth surge month, career peak, and relationship traps to avoid.',
          hookFromMarriage: '10-Year Wealth & Career Peak Curve: see how your personal asset luck scales alongside your marriage timeline.',
          hookFromReunion: 'Understand why the last year felt heavy by auditing your full KASI 10-chapter life blueprint and 4-year risk radar.'
        }
      }
    },
    id: {
      quickBarLabel: 'Profil Tanggal Lahir Tersimpan',
      quickBarCta: 'Baca Instan 1-Klik (Tanpa Ketik Ulang)',
      quickBarReunionCta: 'Isi Otomatis Sajuku & Cek Mantan Saja',
      meshKicker: 'CONNECTED DESTINY THREADS',
      meshTitle: '3 Jaring Takdir Terhubung dari Tanggal Lahir Kamu',
      meshSub: 'Tanggal dan jam lahirmu otomatis terbawa sehingga bacaan berikutnya langsung terbuka dalam 1 klik tanpa ketik ulang.',
      ctaOpen: 'Buka Langsung dengan Profil Sajuku',
      cards: {
        marriage: {
          tag: 'POTRET ISTANA PASANGAN & KAPAN NIKAH',
          title: 'Saju Pernikahan & Jodoh : Wajah & Karier Calon Pasangan',
          hookFromSera: 'Setelah pertemuan pertama, kapan kamu benar-benar menikah? Cek aura wajah, karier, penghasilan Rupiah, dan bulan puncak pernikahanmu.',
          hookFromReunion: 'Apakah mantanmu itu jodoh Istana Pasangan sejati, atau justru pasangan hidup barumu yang sesungguhnya hadir di 2027?',
          hookFromMzb: 'Buka langsung Istana Pasangan di Pilar Harimu: aura wajah jodoh, selisih usia, radar finansial 5 sumbu, dan tahun pernikahan.'
        },
        sera: {
          tag: 'CERITA 10 ADEGAN & TANGGAL PASTI',
          title: 'Takdir Cinta Sera : Tanggal Ketemu & Inisial Nama',
          hookFromMarriage: 'Lihat 10 adegan pertemuan pertama, tanggal malam spesifik, area nongkrong Jakarta/Bandung, dan kalimat sapaan pertamanya.',
          hookFromReunion: 'Kalau kisah cinta baru justru terbuka lebih dulu, cek tanggal pasti, lokasi ketemu, dan inisial nama jodoh barumu.',
          hookFromMzb: 'Cek tanggal kalender spesifik, jam malam terbaik, dan inisial nama seseorang yang bakal bikin hatimu berdebar lagi.'
        },
        reunion: {
          tag: 'TERMOMETER RINDU & 5 HARI GOLDEN WINDOW',
          title: 'Saju Balikan Mantan : Isi Hati Tersembunyi & Resep Chat',
          hookFromSera: 'Masih kepikiran seseorang dari masa lalu? Ukur 5 tahap suhu rindu mantan dan 5 hari Golden Window untuk mulai chat lagi.',
          hookFromMarriage: 'Masih ada cerita yang mengganjal dengan mantan? Bandingkan 8 karakter Saju kalian berdua untuk kepastian penuh.',
          hookFromMzb: 'Cek apakah dia diam-diam masih kangen kamu malam ini serta 5 hari terbaik dalam 90 hari ke depan saat pertahanannya luluh.'
        },
        mzb: {
          tag: '10 BAB TAKDIR HIDUP & PUNCAK FINANSIAL',
          title: 'Master Saju MZ : Kurva Rezeki & Karier 10 Tahun',
          hookFromSera: 'Lebih dari sekadar asmara: cek keseimbangan 5 elemen, bulan lonjakan rezeki 2027, puncak karier, dan jebakan relasi.',
          hookFromMarriage: 'Kurva Puncak Finansial & Karier 10 Tahun: lihat bagaimana hoki aset pribadimu melesat seiring garis waktu pernikahanmu.',
          hookFromReunion: 'Pahami kenapa setahun terakhir terasa menguras emosi lewat audit lengkap 10 bab Empat Pilar Saju dan radar risiko 2026-2029.'
        }
      }
    },
    ja: {
      quickBarLabel: '保存済みの四柱命式データ連携中',
      quickBarCta: '生年月日の再入力なしで1秒即時鑑定',
      quickBarReunionCta: '自分の命式を自動入力して相手だけ診断',
      meshKicker: 'CONNECTED DESTINY THREADS',
      meshTitle: 'あなたの命式から繋がる3つの運命スパイダーウェブ',
      meshSub: '入力済みの生年月日時がそのまま引き継がれるため、再入力なしで次の精密鑑定をワンタップで開けます。',
      ctaOpen: '保存済み命式で今すぐ開く',
      cards: {
        marriage: {
          tag: '配偶者宮肖像画・婚期ピーク',
          title: '運命の結婚四柱推命 : 結婚相手の顔立ちと年収',
          hookFromSera: '出会いのその先、実際に結婚する相手の顔立ち印象・職業・年収レンジ・入籍ピーク年月を日支配偶者宮から解読します。',
          hookFromReunion: 'あの人があなたの配偶者宮に刻まれた本当の結婚相手なのか、それとも2027年に新しい運命の伴侶が現れるのかを判定します。',
          hookFromMzb: '総合鑑定で出た日支配偶者宮をさらに深掘りし、未来の結婚相手の肖像・年齢差・5軸資産レーダーを精密解読します。'
        },
        sera: {
          tag: '10場面の出会い予言・正確な日付',
          title: 'セラの直球恋愛四柱 : 出会う日付とイニシャル',
          hookFromMarriage: '運命の結婚相手と何月何日の夜、どの街でどんな第一声から恋が始まるのか、全10シーンの物語で特定します。',
          hookFromReunion: 'もし新しい恋が先に動くならいつか？次の恋が始まる正確な日付・街の方角・相手のイニシャルまで断言します。',
          hookFromMzb: '今後12ヶ月の中で桃花殺と配偶者宮の合が最も強く重なる、次の恋愛開始Xデーをピンポイントで特定します。'
        },
        reunion: {
          tag: '未練温度計・5日間のゴールデンタイム',
          title: '私を守る復縁四柱 : あの人の隠された本音',
          hookFromSera: 'まだ心のどこかに引っかかる元恋人がいますか？相手の日干に残る5段階の未練温度と連絡が開く5日間を処方します。',
          hookFromMarriage: '過去のあの人との赤い糸は本当に切れたのか、二人の八字の合・衝マトリックスで悔いのない結論を出します。',
          hookFromMzb: '夜ふと思い出すあの人が今あなたをどう想っているか、今後90日の復縁ゴールデンタイム処方箋で確認できます。'
        },
        mzb: {
          tag: '古典原典10章・10年大運曲線',
          title: 'MZ法師 正統四柱 : 金運急上昇月と人生大運',
          hookFromSera: '恋愛運だけでなく、生まれ持った財運の器・2027年の金運急上昇月・避けるべき人間関係まで全10章で直球鑑定。',
          hookFromMarriage: '10年資産＆キャリア大運曲線：結婚前後であなたの仕事運と金運がいつ跳ねるのかを古典四柱推命で解読します。',
          hookFromReunion: 'なぜ直近の時期に心が消耗しやすかったのか、五行の偏りと今後4年間の危機回避カレンダーを精密点検します。'
        }
      }
    }
  };

  var SIBLING_ORDER = {
    sera: [
      { target: 'marriage', hookKey: 'hookFromSera' },
      { target: 'reunion', hookKey: 'hookFromSera' },
      { target: 'mzb', hookKey: 'hookFromSera' }
    ],
    reunion: [
      { target: 'marriage', hookKey: 'hookFromReunion' },
      { target: 'sera', hookKey: 'hookFromReunion' },
      { target: 'mzb', hookKey: 'hookFromReunion' }
    ],
    marriage: [
      { target: 'sera', hookKey: 'hookFromMarriage' },
      { target: 'mzb', hookKey: 'hookFromMarriage' },
      { target: 'reunion', hookKey: 'hookFromMarriage' }
    ],
    mzb: [
      { target: 'marriage', hookKey: 'hookFromMzb' },
      { target: 'sera', hookKey: 'hookFromMzb' },
      { target: 'reunion', hookKey: 'hookFromMzb' }
    ]
  };

  function buildCrossFunnelUrl(targetFunnel, fromFunnel, prof, locale, instantStep) {
    var baseMap = {
      marriage: '/marriage',
      sera: '/sera',
      reunion: '/reunion',
      mzb: '/mzb'
    };
    var base = baseMap[targetFunnel] || '/';
    var q = new URLSearchParams();
    if (locale && locale !== 'ko') {
      q.set('lang', locale);
    }

    var attr = loadAttribution();
    var src = (attr && attr.lastTouch && attr.lastTouch.utm_source && attr.lastTouch.utm_source !== 'direct')
      ? attr.lastTouch.utm_source
      : 'spiderweb_internal';
    q.set('utm_source', src);
    q.set('utm_medium', 'spiderweb_mesh');
    q.set('utm_campaign', 'cross_trap_100m');
    q.set('utm_content', fromFunnel + '_to_' + targetFunnel);
    q.set('ref_node', 'mesh_' + fromFunnel + '_to_' + targetFunnel);

    if (prof && prof.year) {
      if (targetFunnel === 'reunion') {
        q.set('sName', prof.name);
        q.set('sBirth', prof.birthDateDot);
        q.set('sCal', prof.calendar);
        // Check if partner already exists in reunion storage; if so jump straight to result, else jump to form
        var hasPartner = false;
        try {
          var ruSaved = JSON.parse(localStorage.getItem('reunion_last_session_880063') || 'null');
          hasPartner = Boolean(ruSaved && ruSaved.partner && ruSaved.partner.name && ruSaved.partner.year);
        } catch (e) {}
        q.set('step', instantStep ? (hasPartner ? 'result' : 'form') : 'form');
      } else {
        q.set('name', prof.name);
        q.set('birth', prof.birthDateDot);
        q.set('gender', prof.gender);
        q.set('cal', prof.calendar);
        q.set('calendar', prof.calendar);
        if (prof.birthTimeKnown) {
          q.set('time', pad2(prof.numericHour) + ':' + pad2(prof.minute));
          q.set('hour', String(prof.numericHour));
          q.set('minute', String(prof.minute));
        } else {
          q.set('time', 'unknown');
          q.set('hour', 'unknown');
        }
        if (instantStep) {
          q.set('step', 'result');
        }
      }
    }

    return base + '?' + q.toString();
  }

  /* ==========================================================================
     4. EXPLICIT PX STYLES & UI RENDERING (ZERO EMOJIS / ARROWS / EM-DASHES)
     ========================================================================== */
  function injectStyles() {
    if (document.getElementById('lunaSpiderwebStyles')) return;
    var style = document.createElement('style');
    style.id = 'lunaSpiderwebStyles';
    style.textContent = [
      '.lsw-quick-bar {',
      '  max-width: 480px;',
      '  margin: 12px auto 14px auto;',
      '  padding: 12px 15px;',
      '  background: rgba(18, 16, 24, 0.92);',
      '  border: 1px solid rgba(212, 175, 106, 0.42);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  flex-wrap: wrap;',
      '  font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, sans-serif;',
      '}',
      '.lsw-quick-info {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 2px;',
      '}',
      '.lsw-quick-kicker {',
      '  font-size: 11px;',
      '  line-height: 15px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.4px;',
      '  color: #E5C158;',
      '}',
      '.lsw-quick-meta {',
      '  font-size: 13px;',
      '  line-height: 19px;',
      '  font-weight: 600;',
      '  color: #F4F5F8;',
      '}',
      '.lsw-quick-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  height: 34px;',
      '  padding: 0 13px;',
      '  background: #E5C158;',
      '  color: #111218;',
      '  border: 1px solid #E5C158;',
      '  font-size: 12.5px;',
      '  line-height: 18px;',
      '  font-weight: 800;',
      '  text-decoration: none;',
      '  cursor: pointer;',
      '  white-space: nowrap;',
      '}',
      '.lsw-rail-wrap {',
      '  max-width: 520px;',
      '  margin: 28px auto 132px auto;',
      '  padding: 22px 18px 24px 18px;',
      '  background: #0D0F17;',
      '  border-top: 1px solid rgba(212, 175, 106, 0.34);',
      '  border-bottom: 1px solid rgba(212, 175, 106, 0.34);',
      '  font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, sans-serif;',
      '  color: #F4F5F8;',
      '  text-align: left;',
      '}',
      '.lsw-rail-head {',
      '  margin-bottom: 16px;',
      '}',
      '.lsw-rail-kicker {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-size: 11px;',
      '  line-height: 16px;',
      '  font-weight: 800;',
      '  letter-spacing: 0.9px;',
      '  color: #E5C158;',
      '  margin-bottom: 6px;',
      '}',
      '.lsw-rail-title {',
      '  font-size: 17px;',
      '  line-height: 24px;',
      '  font-weight: 800;',
      '  color: #FFFFFF;',
      '  margin: 0 0 6px 0;',
      '  letter-spacing: -0.3px;',
      '}',
      '.lsw-rail-sub {',
      '  font-size: 12.5px;',
      '  line-height: 19px;',
      '  color: rgba(244, 245, 248, 0.72);',
      '  margin: 0;',
      '}',
      '.lsw-card-list {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 12px;',
      '}',
      '.lsw-thread-card {',
      '  display: block;',
      '  padding: 16px;',
      '  background: #141722;',
      '  border: 1px solid rgba(255, 255, 255, 0.14);',
      '  text-decoration: none;',
      '  color: #F4F5F8;',
      '  transition: border-color 0.16s ease, background 0.16s ease;',
      '}',
      '.lsw-thread-card:hover {',
      '  border-color: #E5C158;',
      '  background: #191D2B;',
      '}',
      '.lsw-card-top {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  margin-bottom: 7px;',
      '}',
      '.lsw-card-tag {',
      '  font-size: 11px;',
      '  line-height: 16px;',
      '  font-weight: 800;',
      '  color: #E5C158;',
      '  letter-spacing: 0.3px;',
      '}',
      '.lsw-card-profile-chip {',
      '  font-size: 11px;',
      '  line-height: 16px;',
      '  font-weight: 600;',
      '  color: rgba(244, 245, 248, 0.65);',
      '}',
      '.lsw-card-title {',
      '  font-size: 15px;',
      '  line-height: 22px;',
      '  font-weight: 800;',
      '  color: #FFFFFF;',
      '  margin: 0 0 6px 0;',
      '}',
      '.lsw-card-hook {',
      '  font-size: 13px;',
      '  line-height: 20px;',
      '  color: rgba(244, 245, 248, 0.78);',
      '  margin: 0 0 12px 0;',
      '}',
      '.lsw-card-cta {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-size: 12.5px;',
      '  line-height: 18px;',
      '  font-weight: 800;',
      '  color: #E5C158;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  var SVG_WEB_NODE = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="2.2" fill="#E5C158"/><circle cx="8" cy="8" r="6.5" stroke="#E5C158" stroke-width="1.2" stroke-dasharray="2 2"/><line x1="8" y1="1" x2="8" y2="15" stroke="#E5C158" stroke-width="0.9" opacity="0.6"/><line x1="1" y1="8" x2="15" y2="8" stroke="#E5C158" stroke-width="0.9" opacity="0.6"/></svg>';
  var SVG_CHEVRON = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderQuickHydrationBar() {
    var funnel = detectFunnelId();
    if (!['sera', 'mzb', 'reunion', 'marriage'].includes(funnel)) return;

    // Only show 1-tap instant reading bar if user actually has an explicit stored profile
    var hasExplicit = Boolean(
      localStorage.getItem(PROFILE_KEY) ||
      localStorage.getItem('yy_user_profile') ||
      localStorage.getItem('marriage_session_880039') ||
      localStorage.getItem('sera_noir_profile_v2') ||
      localStorage.getItem('mzb_last_session')
    );
    if (!hasExplicit) return;

    var prof = readSavedProfile();
    if (!prof) return;

    var loc = detectLocale();
    var t = COPY[loc] || COPY.ko;
    var introHost =
      (funnel === 'marriage' && document.querySelector('#stageIntro .mg-pad-section')) ||
      (funnel === 'reunion' && document.querySelector('#stageIntro .ru-section-pad')) ||
      (funnel === 'mzb' && document.querySelector('#stageIntro .it-reviews')) ||
      (funnel === 'sera' && document.querySelector('#screenIntro .sr-intro-body'));

    if (!introHost) return;

    var existingBar = document.getElementById('lunaQuickHydrateBar');
    if (existingBar) existingBar.remove();

    var instantHref = buildCrossFunnelUrl(funnel, funnel, prof, loc, true);
    var ctaText = funnel === 'reunion' ? t.quickBarReunionCta : t.quickBarCta;
    var timeLabel = prof.birthTimeKnown ? (' · ' + pad2(prof.numericHour) + ':' + pad2(prof.minute)) : '';

    var bar = document.createElement('div');
    bar.id = 'lunaQuickHydrateBar';
    bar.className = 'lsw-quick-bar';
    bar.innerHTML =
      '<div class="lsw-quick-info">' +
        '<span class="lsw-quick-kicker">' + esc(t.quickBarLabel) + '</span>' +
        '<span class="lsw-quick-meta">' + esc(prof.name) + ' · ' + esc(prof.birthDateDot) + esc(timeLabel) + '</span>' +
      '</div>' +
      '<a class="lsw-quick-btn" href="' + esc(instantHref) + '" data-spider-quick="1">' +
        '<span>' + esc(ctaText) + '</span>' + SVG_CHEVRON +
      '</a>';

    introHost.insertBefore(bar, introHost.firstChild);
    var btn = bar.querySelector('[data-spider-quick]');
    if (btn) {
      btn.addEventListener('click', function () {
        propagateProfileToAllFunnels(prof);
        sendSpiderEvent('profile_auto_hydrated', { targetFunnel: funnel });
      });
    }
  }

  function renderConnectedDestinyRails() {
    var funnel = detectFunnelId();
    var siblings = SIBLING_ORDER[funnel];
    if (!siblings) return;

    var loc = detectLocale();
    var t = COPY[loc] || COPY.ko;
    var prof = readSavedProfile();
    var profChip = prof ? (prof.name + ' · ' + prof.birthDateDot) : '';

    var cardsHtml = siblings.map(function (item) {
      var c = t.cards[item.target];
      var href = buildCrossFunnelUrl(item.target, funnel, prof, loc, true);
      return (
        '<a class="lsw-thread-card" href="' + esc(href) + '" data-spider-hop="' + esc(item.target) + '">' +
          '<div class="lsw-card-top">' +
            '<span class="lsw-card-tag">' + esc(c.tag) + '</span>' +
            (profChip ? '<span class="lsw-card-profile-chip">' + esc(profChip) + '</span>' : '') +
          '</div>' +
          '<h4 class="lsw-card-title">' + esc(c.title) + '</h4>' +
          '<p class="lsw-card-hook">' + esc(c[item.hookKey]) + '</p>' +
          '<span class="lsw-card-cta"><span>' + esc(t.ctaOpen) + '</span>' + SVG_CHEVRON + '</span>' +
        '</a>'
      );
    }).join('');

    var innerHtml =
      '<div class="lsw-rail-head">' +
        '<div class="lsw-rail-kicker">' + SVG_WEB_NODE + '<span>' + esc(t.meshKicker) + '</span></div>' +
        '<h3 class="lsw-rail-title">' + esc(t.meshTitle) + '</h3>' +
        '<p class="lsw-rail-sub">' + esc(t.meshSub) + '</p>' +
      '</div>' +
      '<div class="lsw-card-list">' + cardsHtml + '</div>';

    var mountTargets = [];
    if (funnel === 'marriage') {
      var mgStage = document.getElementById('stageResult');
      var mgDock = document.getElementById('resultStickyDock');
      if (mgStage) mountTargets.push({ parent: mgStage, before: mgDock, id: 'lswRailMarriage' });
    } else if (funnel === 'reunion') {
      var ruStage = document.getElementById('stageResult');
      var ruDock = document.getElementById('reunionStickyBar');
      if (ruStage) mountTargets.push({ parent: ruStage, before: ruDock, id: 'lswRailReunion' });
    } else if (funnel === 'mzb') {
      var mzbStage = document.getElementById('stageResult');
      var mzbPaybar = document.getElementById('resultPaybar');
      if (mzbStage) mountTargets.push({ parent: mzbStage, before: mzbPaybar, id: 'lswRailMzb' });
    } else if (funnel === 'sera') {
      var srTeaser = document.getElementById('screenTeaser');
      var srTeaserSticky = document.getElementById('teaserStickyBar');
      if (srTeaser) mountTargets.push({ parent: srTeaser, before: srTeaserSticky, id: 'lswRailSeraTeaser' });

      var srChapter = document.getElementById('screenChapter');
      var srNav = document.getElementById('chapterNavBar');
      if (srChapter) mountTargets.push({ parent: srChapter, before: srNav, id: 'lswRailSeraChapter' });
    }

    mountTargets.forEach(function (mt) {
      var el = document.getElementById(mt.id);
      if (!el) {
        el = document.createElement('section');
        el.id = mt.id;
        el.className = 'lsw-rail-wrap';
        el.setAttribute('aria-label', t.meshKicker);
        if (mt.before && mt.before.parentNode === mt.parent) {
          mt.parent.insertBefore(el, mt.before);
        } else {
          mt.parent.appendChild(el);
        }
      }
      el.innerHTML = innerHtml;
      el.querySelectorAll('[data-spider-hop]').forEach(function (link) {
        link.addEventListener('click', function () {
          var latestProf = readSavedProfile();
          if (latestProf) propagateProfileToAllFunnels(latestProf);
          sendSpiderEvent('spiderweb_hop_click', {
            fromFunnel: funnel,
            toFunnel: link.getAttribute('data-spider-hop')
          });
        });
      });
    });
  }

  function refreshAllSpiderwebUi() {
    injectStyles();
    renderQuickHydrationBar();
    renderConnectedDestinyRails();
  }

  // Boot immediately on script execution (even before DOMContentLoaded for storage & fetch hooks!)
  installStorageSyncHook();
  installFetchAttributionHook();
  captureAttributionOnLoad();
  hydrateFromUrlOrExistingStorage();

  function onDomReady() {
    refreshAllSpiderwebUi();
    sendSpiderEvent('funnel_view', { funnel: detectFunnelId() });

    window.addEventListener('gp:localechange', function () {
      setTimeout(refreshAllSpiderwebUi, 30);
    });
    window.addEventListener('popstate', function () {
      setTimeout(refreshAllSpiderwebUi, 50);
    });
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-loc], [data-gp-locale], #btnFormNext, #btnWizardNext, #btnProceedResult')) {
        setTimeout(refreshAllSpiderwebUi, 180);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady);
  } else {
    onDomReady();
  }

  window.LunaSpiderweb = {
    getProfile: readSavedProfile,
    saveProfile: function (raw) {
      var norm = normalizeProfileObject(raw, detectFunnelId());
      if (norm) propagateProfileToAllFunnels(norm);
      refreshAllSpiderwebUi();
      return norm;
    },
    getAttribution: loadAttribution,
    track: sendSpiderEvent,
    refresh: refreshAllSpiderwebUi
  };
})();
