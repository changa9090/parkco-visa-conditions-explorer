/* Park & Co Universal Diagnostic Handoff & Prefilled Jotform SDK v1.1.0
 * Connects changa9090.github.io (20+ navigators & portals), faq.immispecialist.com,
 * Case Review: Sponsorship (parkco-sponsorship-compass), active Jotform intake forms,
 * and 217/faq-auto-responder -> 218 PNC / 217 CounselDesk (:8813).
 */
(function () {
  'use strict';
  if (window.ParkCoHandoff) return;

  var STORAGE_KEY = 'parkco_shared_profile_v1';
  var HANDOFF_API_URL = (location.hostname === 'faq.immispecialist.com' || location.hostname === 'faq.parklawyers.com.au' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')
    ? '/api/v1/handoff'
    : 'https://faq.immispecialist.com/api/v1/handoff';

  // Verified Active Jotform Registry (Air2 ego-lite audit 2026-11-15)
  // Note: 220391121528851 (DISABLED) is replaced by 262833157380863 (ENABLED)
  var JOTFORM_REGISTRY = {
    immi_ko: {
      id: '220391469091053',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'ko',
      briefField: 'input14',
      fieldMap: { name: 'input4', phone: 'input5', email: 'emailAddress', referral: 'input6', visa: 'input10', state: 'input9', topic: 'input15' }
    },
    immi_en: {
      id: '262833157380863',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'en',
      briefField: 'pleaseDescribe',
      fieldMap: { name: 'fullName', phone: 'phoneNumber', email: 'emailAddress', referral: 'howDid', visa: 'ifYou', state: 'whereAre', topic: 'assistanceType' }
    },
    visa_emergency_ko: {
      id: '220397353646865',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'ko',
      briefField: 'input14',
      fieldMap: { name: 'yourName', phone: 'yourPhone', email: 'emailAddress', visa: 'input19' }
    },
    visa_emergency_en: {
      id: '221317800584856',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'en',
      briefField: 'whatIs',
      fieldMap: { name: 'yourName', phone: 'yourPhone', email: 'emailAddress', visa: 'ifYou' }
    },
    art_ko: {
      id: '240147644629864',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'ko',
      briefField: 'input14',
      fieldMap: { name: 'input4', phone: 'input5', email: 'input7' }
    },
    art_en: {
      id: '233167697064869',
      host: 'https://form.jotform.com/',
      practice: 'immigration',
      lang: 'en',
      briefField: 'whatIs',
      fieldMap: { name: 'yourName', phone: 'yourPhone', email: 'emailAddress' }
    },
    sponsorship_pci: {
      id: '263178486400056',
      host: 'https://pci.jotform.com/form/',
      practice: 'immigration',
      lang: 'ko',
      bilingual: true,
      briefField: 'adverseAndPriorHistory',
      fieldMap: {
        roleCapacity: 'roleCapacity',
        employerDocsReady: 'employerDocsReady',
        preferredLang: 'preferredLang',
        businessLegalName: 'businessLegalName',
        abnAcn: 'abnAcn',
        entityStructure: 'entityStructure',
        postcode: 'address[postal]',
        sbsStatus: 'sbsStatus',
        turnover: 'turnoverAndProfit',
        anzsco: 'nominatedOccupation',
        salary: 'proposedSalary',
        nomineeProfile: 'nomineeProfile'
      }
    },
    gsm_189: {
      id: '212646907913865',
      host: 'https://pci.jotform.com/form/',
      practice: 'immigration',
      lang: 'ko',
      bilingual: true,
      briefField: 'input45',
      fieldMap: { email: 'email', phone: 'telephoneNumber', anzsco: 'Nominated62', state: 'address[state]', postcode: 'address[postal]' }
    },
    gsm_190: {
      id: '212646580965869',
      host: 'https://pci.jotform.com/form/',
      practice: 'immigration',
      lang: 'ko',
      bilingual: true,
      briefField: 'input45',
      fieldMap: { email: 'email', phone: 'telephoneNumber', anzsco: 'Nominated62', state: 'address[state]', postcode: 'address[postal]' }
    },
    gsm_491: {
      id: '212498518526868',
      host: 'https://pci.jotform.com/form/',
      practice: 'immigration',
      lang: 'ko',
      bilingual: true,
      briefField: 'input45',
      fieldMap: { email: 'email', phone: 'telephoneNumber', anzsco: 'Nominated62', state: 'address[state]', postcode: 'address[postal]' }
    },
    emp_ko: {
      id: '221801513691854',
      host: 'https://form.jotform.com/',
      practice: 'employment',
      lang: 'ko',
      briefField: 'detailedDescription14',
      fieldMap: { name: 'name4', phone: 'mobileNumber5', email: 'emailAddress7', state: 'input22', role: 'input23', visa: 'input24', employer: 'input16', jobTitle: 'jobTitle17' }
    },
    emp_en: {
      id: '221642058161853',
      host: 'https://form.jotform.com/',
      practice: 'employment',
      lang: 'en',
      briefField: 'detailedDescription14',
      fieldMap: { name: 'name4', phone: 'mobileNumber5', email: 'emailAddress7', state: 'location', role: 'areYou', visa: 'visaStatus', employer: 'whatIs', jobTitle: 'jobTitle17' }
    },
    emp_employee_ko: {
      id: '220670041641848',
      host: 'https://form.jotform.com/',
      practice: 'employment',
      lang: 'ko',
      briefField: 'input14',
      fieldMap: { name: 'name', phone: 'input5', email: 'input7', visa: 'input10', employer: 'input16', jobTitle: 'job17', hourlyRate: 'input21', state: 'input9' }
    },
    emp_employer_ko: {
      id: '262987760205061',
      host: 'https://form.jotform.com/',
      practice: 'organisations',
      lang: 'ko',
      briefField: 'input12',
      fieldMap: { email: 'email', phone: 'input16[full]', employer: 'business', state: 'input10', industry: 'industry' }
    },
    family: {
      id: '262472844554060',
      host: 'https://form.jotform.com/',
      practice: 'family',
      lang: 'ko',
      bilingual: true,
      briefField: 'q33_textarea31',
      maxBriefChars: 495,
      fieldMap: { email: 'q13_email11', phone: 'q14_phone12', sepDate: 'q25_datetime23' }
    },
    pi_ko: {
      id: '230431736921856',
      host: 'https://form.jotform.com/',
      practice: 'personal_injury',
      lang: 'ko',
      briefField: 'detailedDescription14',
      fieldMap: { phone: 'phoneNumber[full]', email: 'email', state: 'location', referral: 'referral6' }
    },
    pi_en: {
      id: '230431523475854',
      host: 'https://form.jotform.com/',
      practice: 'personal_injury',
      lang: 'en',
      briefField: 'detailedDescription14',
      fieldMap: { phone: 'phoneNumber[full]', email: 'email', state: 'location', referral: 'referral6' }
    },
    general_ko: {
      id: '262877742993881',
      host: 'https://form.jotform.com/',
      practice: 'general_other',
      lang: 'ko',
      briefField: 'detailedDescription14',
      fieldMap: { phone: 'phoneNumber[full]', email: 'email', state: 'location', referral: 'referral6' }
    },
    general_en: {
      id: '230431458088861',
      host: 'https://form.jotform.com/',
      practice: 'general_other',
      lang: 'en',
      briefField: 'detailedDescription14',
      fieldMap: { phone: 'phoneNumber[full]', email: 'email', state: 'location', referral: 'referral6' }
    }
  };

  var sessionToken = '';
  function getOrCreateToken() {
    if (sessionToken) return sessionToken;
    try {
      var existing = sessionStorage.getItem('parkco_handoff_token_v1');
      if (existing && /^PK-[A-Z0-9]{6,16}$/.test(existing)) {
        sessionToken = existing;
        return sessionToken;
      }
    } catch (_) {}
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = 'PK-';
    for (var i = 0; i < 8; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    sessionToken = out;
    try { sessionStorage.setItem('parkco_handoff_token_v1', sessionToken); } catch (_) {}
    return sessionToken;
  }

  function detectLang() {
    try {
      var toggleEn = document.querySelector(
        '#lang-en.active, #btn-lang-en.active, #lang-btn-en.active, #crs-lang-en.active, #sc-lang-en.active, #lang-toggle-en.active, ' +
        '.lang-btn[data-lang="en"].active, [data-set-lang="en"].active, [data-lang-current="en"]'
      );
      if (toggleEn) return 'en';
      var toggleKo = document.querySelector(
        '#lang-ko.active, #btn-lang-ko.active, #lang-btn-ko.active, #crs-lang-ko.active, #sc-lang-ko.active, #lang-toggle-ko.active, ' +
        '.lang-btn[data-lang="ko"].active, [data-set-lang="ko"].active, [data-lang-current="ko"]'
      );
      if (toggleKo) return 'ko';
      var uiLang = ((document.body && document.body.getAttribute('data-ui-lang')) || '').toLowerCase();
      if (uiLang.indexOf('en') === 0) return 'en';
      if (uiLang.indexOf('ko') === 0) return 'ko';
      var docLang = (document.documentElement.lang || '').toLowerCase();
      if (docLang.indexOf('en') === 0) return 'en';
      if (docLang.indexOf('ko') === 0) return 'ko';
      var qLang = new URLSearchParams(location.search).get('lang');
      if (qLang && qLang.toLowerCase().indexOf('en') === 0) return 'en';
      if (qLang && qLang.toLowerCase().indexOf('ko') === 0) return 'ko';
    } catch (_) {}
    return 'ko';
  }

  function detectToolId() {
    var p = location.pathname || '/';
    if (location.hostname === 'changa9090.github.io') {
      var seg = p.split('/').filter(Boolean)[0];
      return seg || 'parkco-legal-hub';
    }
    if (p.indexOf('/organisations') === 0) return 'faq-organisations';
    if (p.indexOf('/employment') === 0) return 'faq-employment';
    if (p.indexOf('/family') === 0) return 'faq-family';
    if (p.indexOf('/disciplinary') === 0) return 'faq-disciplinary';
    return 'faq-immigration';
  }

  function loadSharedProfile() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return {};
  }

  function saveSharedProfile(updates) {
    try {
      var cur = loadSharedProfile();
      var merged = Object.assign({}, cur, updates || {}, { updatedAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    } catch (_) {
      return updates || {};
    }
  }

  function encodeCtxParam(profile) {
    try {
      var compact = {};
      ['anzsco', 'age', 'english', 'salary', 'visa', 'state', 'stream', 'turnover', 'postcode', 'abn', 'token'].forEach(function (k) {
        if (profile[k] !== undefined && profile[k] !== null && String(profile[k]).trim() !== '') {
          compact[k] = String(profile[k]).trim().slice(0, 80);
        }
      });
      var jsonStr = JSON.stringify(compact);
      return btoa(unescape(encodeURIComponent(jsonStr))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (_) {
      return '';
    }
  }

  function decodeCtxParam(raw) {
    if (!raw) return null;
    try {
      var b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      var jsonStr = decodeURIComponent(escape(atob(b64)));
      var obj = JSON.parse(jsonStr);
      return (obj && typeof obj === 'object') ? obj : null;
    } catch (_) {
      return null;
    }
  }

  function ingestUrlProfile() {
    try {
      var sp = new URLSearchParams(location.search);
      var incoming = {};
      var ctxObj = decodeCtxParam(sp.get('pk_ctx'));
      if (ctxObj) Object.assign(incoming, ctxObj);
      ['anzsco', 'age', 'english', 'salary', 'visa', 'state', 'stream', 'turnover', 'postcode', 'abn'].forEach(function (k) {
        var v = sp.get(k);
        if (v && v.trim()) incoming[k] = v.trim();
      });
      if (Object.keys(incoming).length > 0) {
        saveSharedProfile(incoming);
      }
    } catch (_) {}
  }

  function scrapePageInputs() {
    var data = {};
    var sharedUpdates = {};
    var els = document.querySelectorAll('input, select, textarea');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el || el.type === 'password' || el.type === 'hidden' || el.type === 'file') continue;
      var key = (el.id || el.name || '').trim();
      if (!key || key === 'sow-preview-text' || key.indexOf('parkco-') === 0) continue;
      var val = '';
      if (el.type === 'checkbox' || el.type === 'radio') {
        if (!el.checked) continue;
        val = el.value || 'checked';
      } else if (el.tagName === 'SELECT') {
        var opt = el.options && el.options[el.selectedIndex];
        val = (opt && opt.text) ? (el.value + ' (' + opt.text.trim() + ')') : (el.value || '');
      } else {
        val = (el.value || '').trim();
      }
      if (!val) continue;
      data[key] = val.slice(0, 600);
      var kLow = key.toLowerCase();
      var rawVal = (el.value || '').trim();
      if (el.type !== 'date' && el.type !== 'checkbox' && el.type !== 'radio' && rawVal) {
        if (kLow.indexOf('anzsco') >= 0 || kLow.indexOf('occupation') >= 0 || kLow.indexOf('occ-search') >= 0) sharedUpdates.anzsco = rawVal;
        else if (kLow.indexOf('salary') >= 0 || kLow.indexOf('earnings') >= 0 || kLow.indexOf('csit-base') >= 0 || kLow.indexOf('income') >= 0) sharedUpdates.salary = rawVal;
        else if (kLow.indexOf('postcode') >= 0) sharedUpdates.postcode = rawVal;
        else if (kLow.indexOf('abn') >= 0) sharedUpdates.abn = rawVal;
        else if ((kLow.indexOf('state') >= 0 || kLow.indexOf('region') >= 0) && /^(NSW|VIC|QLD|WA|SA|TAS|ACT|NT)$/i.test(rawVal)) sharedUpdates.state = rawVal.toUpperCase();
        else if (
          kLow.indexOf('visa') >= 0 &&
          kLow.indexOf('date') < 0 &&
          kLow.indexOf('expiry') < 0 &&
          kLow.indexOf('history') < 0 &&
          !/^\d{4}-\d{2}-\d{2}$/.test(rawVal) &&
          !/^(clean|yes|no|none|all|true|false|onshore|offshore)$/i.test(rawVal)
        ) sharedUpdates.visa = rawVal;
        else if (kLow.indexOf('age') >= 0) sharedUpdates.age = rawVal;
        else if (kLow.indexOf('english') >= 0 || kLow.indexOf('ielts') >= 0) sharedUpdates.english = rawVal;
      }
    }
    if (Object.keys(sharedUpdates).length > 0) {
      saveSharedProfile(sharedUpdates);
    }
    return data;
  }

  function hydratePageInputsFromProfile() {
    var prof = loadSharedProfile();
    if (!prof || Object.keys(prof).length === 0) return;
    var sp = new URLSearchParams(location.search);
    var hasExplicitParams = sp.has('pk_ctx') || sp.has('anzsco') || sp.has('salary') || sp.has('state') || sp.has('visa') || sp.has('postcode') || sp.has('abn');
    if (!hasExplicitParams) return;

    var candidates = [
      { key: 'anzsco', selectors: ['#anzsco-search', '#sid-anzsco', '#gsm-anzsco', '#ss-occ-search', '#dama-search', '#search-input', '#pf-anzsco', 'input[id*="anzsco"]', 'input[name*="anzsco"]'] },
      { key: 'salary', selectors: ['#sid-salary', '#csit-base', '#calc-salary', '#pf-salary', 'input[id*="salary"]'] },
      { key: 'postcode', selectors: ['#pf-postcode', '#postcode-input', 'input[id*="postcode"]'] },
      { key: 'abn', selectors: ['#pf-abn', '#abn-quick-input', 'input[id*="abn"]'] },
      { key: 'state', selectors: ['#state-selector', '#gsm-state', '#sc-current-loc', '#sid-state', '#emp-state', 'select[id*="state"]'] }
    ];
    candidates.forEach(function (item) {
      var val = prof[item.key];
      if (!val) return;
      for (var i = 0; i < item.selectors.length; i++) {
        var el = document.querySelector(item.selectors[i]);
        if (el && !el.value) {
          el.value = val;
          try { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } catch (_) {}
          break;
        }
      }
    });
  }

  function cleanNodeText(el) {
    if (!el) return '';
    var txt = (el.value !== undefined ? el.value : (el.innerText || el.textContent || '')).trim();
    return txt.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function isVisibleElement(el) {
    if (!el) return false;
    if (el.hidden) return false;
    var style = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (style && (style.display === 'none' || style.visibility === 'hidden')) return false;
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }

  function synthesizeToolSpecificBrief(toolId) {
    var lang = detectLang();
    var isEn = lang === 'en';
    var t = (toolId || detectToolId()).toLowerCase();

    if (t.indexOf('whm') >= 0) {
      var whmCalc = cleanNodeText(document.getElementById('calc-summary-panel'));
      var whm8547 = cleanNodeText(document.getElementById('c8547-result-panel'));
      var parts = [];
      if (whmCalc && whmCalc.length > 20) parts.push(whmCalc);
      if (whm8547 && whm8547.length > 20) parts.push(whm8547);
      if (parts.length) {
        return (isEn ? '[Park & Co WHM 417/462 · 88-Day & Condition 8547 Summary]\n' : '[박앤코 워킹홀리데이 417/462 · 88일 및 8547 진단 요약]\n') + parts.join('\n\n').slice(0, 2400);
      }
    }

    if (t.indexOf('dama') >= 0) {
      var damaLines = [];
      var q = (document.getElementById('search-input') || {}).value || '';
      var loc = (document.getElementById('filter-location') || {}).value || '';
      var regionEl = document.getElementById('filter-region');
      var ageEl = document.getElementById('filter-age');
      var engEl = document.getElementById('filter-english');
      var salEl = document.getElementById('filter-salary');
      var skillEl = document.getElementById('filter-skill');
      var pathEl = document.getElementById('filter-pathway');
      var cntEl = document.getElementById('results-count-value');
      var cmpEl = document.getElementById('dama-compare-drawer');
      if (q.trim()) damaLines.push((isEn ? 'Occupation Query: ' : '직종 검색어: ') + q.trim());
      if (loc.trim()) damaLines.push((isEn ? 'Work Location / Postcode: ' : '근무지 / 우편번호: ') + loc.trim());
      [
        [regionEl, isEn ? 'Region' : '지역'],
        [ageEl, isEn ? 'Age Concession' : '연령 감면'],
        [engEl, isEn ? 'English Concession' : '영어 감면'],
        [salEl, isEn ? 'Salary Concession' : '급여 감면'],
        [skillEl, isEn ? 'Skill Assessment' : '기술심사'],
        [pathEl, isEn ? 'PR Pathway' : '영주권 경로']
      ].forEach(function (pair) {
        var sel = pair[0];
        if (!sel || !sel.value || sel.value === 'all' || sel.value === 'ALL') return;
        var opt = sel.options && sel.options[sel.selectedIndex];
        damaLines.push(pair[1] + ': ' + (opt && opt.text ? opt.text.trim() : sel.value));
      });
      if (cntEl && cntEl.textContent) {
        damaLines.push((isEn ? 'Matched DAMA Rows: ' : '조건 일치 DAMA 직종 수: ') + cntEl.textContent.trim());
      }
      var cmpTxt = cleanNodeText(cmpEl);
      if (cmpEl && !cmpEl.hidden && cmpTxt && cmpTxt.length > 25) {
        damaLines.push((isEn ? 'Comparison Drawer:\n' : '비교함 선택 내역:\n') + cmpTxt.slice(0, 1000));
      }
      if (damaLines.length > 1 || q.trim() || loc.trim()) {
        return (isEn ? '[Park & Co Australia DAMA Navigator Summary]\n' : '[박앤코 호주 DAMA 협약·직종 탐색 요약]\n') + damaLines.join('\n');
      }
    }

    if (t.indexOf('conditions') >= 0) {
      var vceLines = [];
      var ctaEl = document.getElementById('cta-handoff-consult');
      var ctxNote = '';
      if (ctaEl && ctaEl.getAttribute('href')) {
        try {
          ctxNote = new URL(ctaEl.href, location.href).searchParams.get('context') || '';
        } catch (_) {}
      }
      var prof = loadSharedProfile();
      if (ctxNote) vceLines.push((isEn ? 'Selected Condition / Visa: ' : '조회 중인 비자·컨디션: ') + ctxNote);
      else if (prof.topic || prof.visa) vceLines.push((isEn ? 'Selected Condition / Visa: ' : '조회 중인 비자·컨디션: ') + (prof.topic || prof.visa));
      var activeHeading = document.querySelector('#code-detail-title, #detail-condition-title, .vce-detail-card h3, .vce-combo-summary');
      if (activeHeading && isVisibleElement(activeHeading)) {
        var hTxt = cleanNodeText(activeHeading);
        if (hTxt && vceLines.join('\n').indexOf(hTxt) < 0) vceLines.push(hTxt.slice(0, 600));
      }
      if (vceLines.length) {
        return (isEn ? '[Park & Co Visa Conditions Explorer Summary]\n' : '[박앤코 호주 비자 컨디션 해독기 조회 요약]\n') + vceLines.join('\n');
      }
    }

    if (t.indexOf('settlement') >= 0) {
      var scBanner = cleanNodeText(document.getElementById('personal-summary-banner'));
      if (scBanner && scBanner.length > 20) {
        return (isEn ? '[Park & Co Settlement Cost Navigator Summary]\n' : '[박앤코 호주 정착·학비·메디케어·취득세 요약]\n') + scBanner.slice(0, 2200);
      }
    }

    return '';
  }

  function extractLiveBriefText(targetFormKey) {
    var briefSelectors = [
      '#brief-body-textarea',
      '#handoff-brief',
      '#consult-brief-box',
      '#sid-brief-box',
      '#sid-diagnostic-preview',
      '#gsm-brief-preview',
      '#gsm-diagnostic-preview',
      '#pv-brief-preview',
      '#pv-diagnostic-brief-text',
      '#brief-preview',
      '#diagnostic-summary-preview',
      '#emp-brief-preview',
      '#emp-diagnostic-brief-text',
      '#fam-brief-preview',
      '#fam-diagnostic-brief-text',
      '#sow-preview-text',
      '#crisis-brief-preview',
      '#crisis-diagnostic-preview',
      '#whm-brief-preview',
      '#dama-brief-preview',
      '#psDemandPreview',
      '[data-handoff-brief]'
    ];
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < briefSelectors.length; i++) {
        var sel = briefSelectors[i];
        var el = document.querySelector(sel);
        if (!el) continue;
        if (sel === '#psDemandPreview') {
          if (!isVisibleElement(el)) continue;
          if (targetFormKey && targetFormKey !== 'family') continue;
        }
        var vis = isVisibleElement(el);
        if (pass === 0 && !vis) continue;
        var txt = cleanNodeText(el);
        if (txt && txt.length > 15) return txt;
      }
    }

    var synth = synthesizeToolSpecificBrief(detectToolId());
    if (synth) return synth;

    var checkedRows = document.querySelectorAll('.check-row input[type="checkbox"]:checked');
    if (checkedRows && checkedRows.length > 0) {
      var chkLines = [];
      for (var c = 0; c < checkedRows.length; c++) {
        var rowLbl = checkedRows[c].closest('.check-row');
        if (!rowLbl || !isVisibleElement(rowLbl)) continue;
        var spanTxt = (rowLbl.textContent || '').trim();
        if (spanTxt) chkLines.push('  [✓] ' + spanTxt);
      }
      if (chkLines.length > 0) {
        var isEnChk = detectLang() === 'en';
        return (isEnChk ? '[Pre-Consultation Checklist & Self-Help Summary]\n' : '[상담 전 자가점검 체크리스트 요약]\n') + chkLines.join('\n');
      }
    }
    // Check if FAQ detail page has checklist items
    var faqCard = document.querySelector('article.faq-detail-article');
    if (faqCard) {
      var lang = detectLang();
      var h1 = faqCard.querySelector('h1.faq-title');
      var title = h1 ? h1.textContent.trim() : document.title;
      var checked = [];
      var unchecked = [];
      faqCard.querySelectorAll('.checklist-ul li').forEach(function (li) {
        var itemTxt = (li.textContent || '').replace(/^[\u2713\u2611\u2610\s]+/, '').trim();
        if (!itemTxt) return;
        if (li.getAttribute('data-checked') === '1') checked.push('  [✓] ' + itemTxt);
        else unchecked.push('  [ ] ' + itemTxt);
      });
      var lines = [
        lang === 'en' ? '[Park & Co Official FAQ Consultation Request]' : '[법무법인 박앤코 대표 FAQ 기반 상담 요청]',
        (lang === 'en' ? 'Reference Topic: ' : '참고 FAQ 문항: ') + title,
        'URL: ' + location.href
      ];
      if (checked.length) {
        lines.push(lang === 'en' ? 'Verified / Prepared Checklist Items:' : '확인·준비 완료된 체크리스트 항목:');
        lines.push(checked.join('\n'));
      }
      if (unchecked.length) {
        lines.push(lang === 'en' ? 'Items Needing Legal Review / Unchecked:' : '추가 검토가 필요한 체크리스트 항목:');
        lines.push(unchecked.join('\n'));
      }
      return lines.join('\n');
    }
    return '';
  }

  function resolveFormKeyForTool(toolId, lang, explicitHint) {
    var isEn = (lang || detectLang()) === 'en';
    var hint = (explicitHint || '').toLowerCase().trim();
    var t = (toolId || detectToolId()).toLowerCase();

    if (hint) {
      if (/\b(sponsorship_pci|sponsorship-compass|case-review-sponsorship)\b/.test(hint)) return 'sponsorship_pci';
      if (/\bgsm[_-]?189\b/.test(hint)) return 'gsm_189';
      if (/\bgsm[_-]?190\b/.test(hint)) return 'gsm_190';
      if (/\bgsm[_-]?491\b/.test(hint)) return 'gsm_491';
      if (/\bfamily\b/.test(hint)) return 'family';
      if (/\b(organisations|emp_employer|employer[_-]?law)\b/.test(hint)) return isEn ? 'emp_en' : 'emp_employer_ko';
      if (/\bemployment\b/.test(hint)) return isEn ? 'emp_en' : 'emp_ko';
      if (/\b(crisis|noicc|visa_emergency|cancellation)\b/.test(hint)) return isEn ? 'visa_emergency_en' : 'visa_emergency_ko';
      if (/\b(art|art_ko|art_en|merits[_-]?review)\b/.test(hint)) return isEn ? 'art_en' : 'art_ko';
      if (/\b(personal[_-]?injury|pi_ko|pi_en)\b/.test(hint)) return isEn ? 'pi_en' : 'pi_ko';
      if (/\b(general|general_other)\b/.test(hint)) return isEn ? 'general_en' : 'general_ko';
    }

    if (t.indexOf('sponsorship-compass') >= 0 || t.indexOf('case-review-sponsorship') >= 0) {
      return 'sponsorship_pci';
    }
    if (t.indexOf('family') >= 0) return 'family';
    if (t.indexOf('organisations') >= 0) {
      return isEn ? 'emp_en' : 'emp_employer_ko';
    }
    if (t.indexOf('employment') >= 0) {
      if (!isEn && document.querySelector('#mode-btn-employer.pk-btn-cta, #mode-btn-employer.active, #mode-btn-employer[aria-pressed="true"], #mode-btn-employer.is-active')) {
        return 'emp_employer_ko';
      }
      return isEn ? 'emp_en' : 'emp_ko';
    }
    if (t.indexOf('crisis') >= 0) {
      return isEn ? 'visa_emergency_en' : 'visa_emergency_ko';
    }
    return isEn ? 'immi_en' : 'immi_ko';
  }

  function findRegistryEntry(formKeyOrId) {
    var entry = JOTFORM_REGISTRY[formKeyOrId];
    if (!entry) {
      for (var k in JOTFORM_REGISTRY) {
        if (JOTFORM_REGISTRY[k].id === String(formKeyOrId)) {
          entry = JOTFORM_REGISTRY[k];
          break;
        }
      }
    }
    if (!entry) entry = JOTFORM_REGISTRY[detectLang() === 'en' ? 'immi_en' : 'immi_ko'];
    return entry;
  }

  function buildJotformUrl(formKeyOrId, structuredFields, briefText, token) {
    var entry = findRegistryEntry(formKeyOrId);

    var tok = token || getOrCreateToken();
    var activeLang = detectLang();
    var useEnHeader = entry.bilingual ? (activeLang === 'en') : (entry.lang === 'en');
    var finalBrief = (briefText || '').trim();
    if (finalBrief && finalBrief.indexOf(tok) < 0) {
      var headerLine = useEnHeader
        ? '[Park & Co Diagnostic Ref: #' + tok + ']'
        : '[박앤코 자가진단 연동코드: #' + tok + ']';
      finalBrief = headerLine + '\n' + finalBrief;
    } else if (!finalBrief) {
      finalBrief = (useEnHeader
        ? '[Park & Co Diagnostic Ref: #' + tok + ']\nSource: ' + location.href
        : '[박앤코 자가진단 연동코드: #' + tok + ']\n유입 페이지: ' + location.href);
    }

    var params = new URLSearchParams();
    if (entry.briefField && finalBrief) {
      var maxLen = entry.maxBriefChars || 2800;
      var urlBrief = finalBrief;
      if (urlBrief.length > maxLen) {
        urlBrief = urlBrief
          .split('\n')
          .filter(function (ln) {
            return !/^[•\-]\s*(수신|공식 문의|비고|To|Official Contact|Requesting formal)\s*:?/i.test(ln.trim());
          })
          .join('\n')
          .trim();
      }
      if (urlBrief.length > maxLen) {
        urlBrief = urlBrief.slice(0, maxLen - 3).trim() + '...';
      }
      params.set(entry.briefField, urlBrief);
    }
    var fields = Object.assign({}, loadSharedProfile(), structuredFields || {});
    if (entry.fieldMap) {
      for (var logicalKey in entry.fieldMap) {
        var jfParam = entry.fieldMap[logicalKey];
        var val = fields[logicalKey];
        if (val !== undefined && val !== null && String(val).trim() !== '') {
          var strVal = String(val).trim();
          if (logicalKey === 'state' && !/^(NSW|VIC|QLD|WA|SA|TAS|ACT|NT)$/i.test(strVal)) continue;
          if (logicalKey === 'visa') {
            if (/^\d{4}-\d{2}-\d{2}$/.test(strVal) || /^(clean|yes|no|none|all|true|false)$/i.test(strVal)) continue;
            strVal = strVal.replace(/\|/g, ' · ');
          }
          params.set(jfParam, strVal.slice(0, 300));
        }
      }
    }
    return {
      url: entry.host + entry.id + '?' + params.toString().replace(/\+/g, '%20'),
      formId: entry.id,
      practiceArea: entry.practice,
      lang: entry.lang,
      token: tok,
      briefText: finalBrief
    };
  }

  function sendHandoffBeacon(info, rawInputs) {
    var payload = {
      token: info.token,
      tool_id: detectToolId(),
      practice_area: info.practiceArea || 'immigration',
      lang: info.lang || detectLang(),
      target_form_id: info.formId || '',
      page_url: location.href,
      brief_text: info.briefText || '',
      payload: {
        shared_profile: loadSharedProfile(),
        inputs: rawInputs || scrapePageInputs(),
        title: document.title || '',
        timestamp: new Date().toISOString()
      }
    };
    try {
      var bodyStr = JSON.stringify(payload);
      if (window.fetch) {
        fetch(HANDOFF_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: bodyStr,
          keepalive: true,
          mode: 'cors',
          credentials: 'omit'
        }).catch(function () {});
      } else if (navigator.sendBeacon) {
        navigator.sendBeacon(HANDOFF_API_URL, new Blob([bodyStr], { type: 'text/plain' }));
      }
    } catch (_) {}
  }

  function showHandoffToast(built) {
    try {
      var isEn = detectLang() === 'en';
      var existing = document.getElementById('parkco-handoff-toast');
      if (existing) existing.remove();
      var toast = document.createElement('div');
      toast.id = 'parkco-handoff-toast';
      toast.setAttribute('role', 'status');
      toast.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:2147483001;max-width:440px;background:#0E3A3E;color:#FFFFFF;padding:12px 16px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.22);font:600 13px/1.45 system-ui,sans-serif;cursor:pointer;border:1px solid #C5A059;';
      var famNote = built.formId === '262472844554060'
        ? (isEn ? ' (auto-filled in Step 3 "Brief help wanted")' : ' (3단계 "원하는 도움을 간단히" 란에 자동 입력됨)')
        : '';
      toast.textContent = isEn
        ? ('Diagnostic brief copied & official Jotform opened. Ref: #' + built.token + famNote)
        : ('진단 브리프가 클립보드에 복사되었고 공식 문의폼(Jotform)을 열었습니다. 연동코드: #' + built.token + famNote);
      toast.addEventListener('click', function () { toast.remove(); });
      document.body.appendChild(toast);
      setTimeout(function () { if (toast.parentNode) toast.remove(); }, 6500);
    } catch (_) {}
  }

  function formatFamSepDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function openPrefilledJotform(options) {
    var opts = options || {};
    var lang = opts.lang || detectLang();
    var toolId = opts.toolId || detectToolId();
    var rawInputs = opts.inputs || scrapePageInputs();
    var formKey = opts.formKey || opts.formId || resolveFormKeyForTool(toolId, lang, opts.hint || '');
    var entry = findRegistryEntry(formKey);
    var brief = opts.briefText || extractLiveBriefText(formKey);
    var fields = Object.assign({}, opts.fields || {});
    if (entry && entry.id === '262472844554060' && !fields.sepDate) {
      var sepEl = document.getElementById('fam-sep-date');
      if (sepEl && sepEl.value) {
        var fmtSep = formatFamSepDate(sepEl.value.trim());
        if (fmtSep) fields.sepDate = fmtSep;
      }
    }
    var built = buildJotformUrl(formKey, fields, brief, opts.token);

    if (navigator.clipboard && built.briefText) {
      navigator.clipboard.writeText(built.briefText).catch(function () {});
    }
    sendHandoffBeacon(built, rawInputs);
    showHandoffToast(built);
    window.open(built.url, '_blank', 'noopener');
    return built;
  }

  function rewriteDeadJotformLinks() {
    // 220391121528851 is DISABLED -> replace with active 262833157380863
    var links = document.querySelectorAll('a[href*="220391121528851"]');
    for (var i = 0; i < links.length; i++) {
      links[i].href = links[i].href.replace('220391121528851', '262833157380863');
    }
  }

  function ensureSecondaryHubButton(primaryEl) {
    if (!primaryEl || !primaryEl.parentElement) return;
    var parent = primaryEl.parentElement;
    if (parent.querySelector('[data-parkco-secondary-hub="1"]')) return;
    // Check if there is already a non-upgraded sibling link to parklawyers.com.au/links
    var existingLinks = parent.querySelectorAll('a[href*="parklawyers.com.au/links"]');
    for (var i = 0; i < existingLinks.length; i++) {
      if (existingLinks[i] !== primaryEl && !existingLinks[i].getAttribute('data-parkco-jf-primary')) {
        existingLinks[i].setAttribute('data-parkco-secondary-hub', '1');
        return;
      }
    }
    var isEn = detectLang() === 'en';
    var hubBtn = document.createElement('a');
    hubBtn.href = isEn ? 'https://parklawyers.com.au/links/' : 'https://parklawyers.com.au/links/?lang=ko';
    hubBtn.target = '_blank';
    hubBtn.rel = 'noopener';
    hubBtn.setAttribute('data-parkco-secondary-hub', '1');
    hubBtn.className = primaryEl.className
      ? primaryEl.className.replace(/\bbtn-burgundy\b|\bbtn-primary\b|\bcta-btn-primary\b|\bpk-btn-cta\b/g, '').trim() + ' btn-outline'
      : 'btn btn-outline';
    hubBtn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 14px;border:1px solid currentColor;border-radius:6px;text-decoration:none;font-weight:600;font-size:0.9rem;';
    hubBtn.textContent = isEn ? 'Official Inquiry Hub (All Links) ↗' : '공식 문의 허브 (전체 링크) ↗';
    primaryEl.insertAdjacentElement('afterend', hubBtn);
  }

  function syncUpgradedCtaLabels() {
    var isEn = detectLang() === 'en';
    var jfLabel = isEn
      ? '📝 Open Prefilled Official Enquiry Form (Jotform) ↗'
      : '📝 진단 결과 자동입력 · 공식 문의폼(Jotform) 바로 열기 ↗';
    var hubLabel = isEn ? 'Official Inquiry Hub (All Links) ↗' : '공식 문의 허브 (전체 링크) ↗';
    var hubHref = isEn ? 'https://parklawyers.com.au/links/' : 'https://parklawyers.com.au/links/?lang=ko';

    var jfBtns = document.querySelectorAll('[data-parkco-jf-primary="1"]');
    for (var i = 0; i < jfBtns.length; i++) {
      if (jfBtns[i].textContent !== jfLabel) {
        jfBtns[i].textContent = jfLabel;
      }
    }
    var hubBtns = document.querySelectorAll('[data-parkco-secondary-hub="1"]');
    for (var j = 0; j < hubBtns.length; j++) {
      if (!hubBtns[j].id) {
        if (hubBtns[j].textContent !== hubLabel) hubBtns[j].textContent = hubLabel;
        hubBtns[j].setAttribute('href', hubHref);
      }
    }
  }

  function upgradeNavigatorCtas() {
    rewriteDeadJotformLinks();

    // 1. Upgrade FAQ Detail Page interactive checklists & direct Jotform button
    var faqCard = document.querySelector('article.faq-detail-article');
    if (faqCard) {
      var lis = faqCard.querySelectorAll('.checklist-ul li');
      for (var i = 0; i < lis.length; i++) {
        (function (li) {
          if (li.getAttribute('data-parkco-chk-init')) return;
          li.setAttribute('data-parkco-chk-init', '1');
          li.setAttribute('data-checked', '0');
          li.style.cursor = 'pointer';
          var box = li.querySelector('.checklist-box');
          if (box) {
            box.textContent = '☐';
            box.style.fontWeight = '700';
          }
          li.addEventListener('click', function () {
            var checked = li.getAttribute('data-checked') === '1';
            li.setAttribute('data-checked', checked ? '0' : '1');
            if (box) box.textContent = checked ? '☐' : '☑';
            li.style.opacity = checked ? '1' : '0.88';
          });
        })(lis[i]);
      }
    }

    var faqJfBtns = document.querySelectorAll('[data-parkco-faq-jotform="1"]');
    for (var j = 0; j < faqJfBtns.length; j++) {
      (function (btn) {
        if (btn.getAttribute('data-parkco-bound')) return;
        btn.setAttribute('data-parkco-bound', '1');
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          var pa = btn.getAttribute('data-practice') || '';
          var lang = btn.getAttribute('data-lang') || detectLang();
          openPrefilledJotform({ lang: lang, hint: pa });
        });
      })(faqJfBtns[j]);
    }

    var toolId = detectToolId();

    // 2. Upgrade Navigator Primary Consultation CTA buttons & links (skip custom-handoff & header/footer links)
    var navCtaSelectors = [
      '#btn-inquiry-consult',
      '#btn-copy-and-book',
      '#cta-handoff-consult',
      'a.consult-cta-btn[href*="parklawyers.com.au/links"]',
      'a.btn-consult[href*="parklawyers.com.au/links"]',
      'a.cta-primary[href*="parklawyers.com.au/links"]',
      '.handoff-actions a[href*="parklawyers.com.au/links"]',
      '.consult-actions a[href*="parklawyers.com.au/links"]',
      '.brief-actions a[href*="parklawyers.com.au/links"]',
      'main a.btn-burgundy.cta-enquiry[href*="parklawyers.com.au/links"]',
      'section.band-sand a.btn-burgundy.cta-enquiry[href*="parklawyers.com.au/links"]',
      'section.band-cta a.btn-burgundy.cta-enquiry[href*="parklawyers.com.au/links"]'
    ];
    var navBtns = document.querySelectorAll(navCtaSelectors.join(','));
    for (var k = 0; k < navBtns.length; k++) {
      (function (btn) {
        if (btn.getAttribute('data-parkco-upgraded')) return;
        if (btn.getAttribute('data-parkco-custom-handoff') === '1') return;
        if (btn.closest('header, nav, .pk-unified-header, footer, .site-footer, .pk-compact-hero')) return;
        if (toolId === 'parkco-visa-solution-guide' && (btn.id === 'btn-copy-and-book' || btn.id === 'btn-inquiry-consult')) {
          return;
        }
        btn.setAttribute('data-parkco-upgraded', '1');
        btn.setAttribute('data-parkco-jf-primary', '1');
        ensureSecondaryHubButton(btn);
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openPrefilledJotform({});
        }, true);
      })(navBtns[k]);
    }

    // 3. Upgrade email-only / links-hub brief buttons directly in capture phase so only 1 primary Jotform CTA + 1 Hub link appear
    var emailBriefBtns = document.querySelectorAll('#btn-crisis-email, #btn-sid-email, #btn-gsm-email, #btn-pv-mailto, #btn-prefill-email, #btn-emp-mailto, #btn-fam-mailto');
    for (var m = 0; m < emailBriefBtns.length; m++) {
      (function (emailBtn) {
        if (!emailBtn || emailBtn.getAttribute('data-parkco-upgraded')) return;
        emailBtn.setAttribute('data-parkco-upgraded', '1');
        emailBtn.setAttribute('data-parkco-jf-primary', '1');
        ensureSecondaryHubButton(emailBtn);
        emailBtn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openPrefilledJotform({});
        }, true);
      })(emailBriefBtns[m]);
    }

    syncUpgradedCtaLabels();
  }

  // Intercept cross-navigator & Jotform link clicks so shared profile parameters and handoff tokens travel seamlessly
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('220391121528851') >= 0) {
      href = href.replace('220391121528851', '262833157380863');
      a.setAttribute('href', href);
    }
    var u;
    try { u = new URL(a.href, location.href); } catch (_) { return; }
    if (u.hostname.indexOf('jotform.com') >= 0) {
      var mForm = u.pathname.match(/\/(\d{12,20})\b/);
      if (mForm) {
        var baseHref = a.getAttribute('data-parkco-base-href');
        if (!u.searchParams.has('pk_enriched')) {
          baseHref = a.href;
          a.setAttribute('data-parkco-base-href', baseHref);
        } else if (!baseHref) {
          baseHref = a.href;
        }
        var baseUrl;
        try { baseUrl = new URL(baseHref, location.href); } catch (_) { baseUrl = u; }
        var entry = findRegistryEntry(mForm[1]);
        var targetFormKey = null;
        for (var rk in JOTFORM_REGISTRY) {
          if (JOTFORM_REGISTRY[rk].id === entry.id) { targetFormKey = rk; break; }
        }
        var rawInputs = scrapePageInputs();
        var existingBrief = (entry && entry.briefField ? baseUrl.searchParams.get(entry.briefField) : '') || '';
        var brief = existingBrief || extractLiveBriefText(targetFormKey);
        var built = buildJotformUrl(mForm[1], {}, brief);
        if (built && built.url) {
          var mergedUrl = new URL(built.url);
          baseUrl.searchParams.forEach(function (val, key) {
            if (!val || key === 'pk_enriched') return;
            if (entry && entry.briefField && key === entry.briefField) return;
            mergedUrl.searchParams.set(key, val);
          });
          mergedUrl.searchParams.set('pk_enriched', '1');
          sendHandoffBeacon(built, rawInputs);
          a.href = mergedUrl.origin + mergedUrl.pathname + '?' + mergedUrl.searchParams.toString().replace(/\+/g, '%20');
        }
      }
      return;
    }
    if (u.hostname === 'changa9090.github.io' || u.hostname === 'faq.immispecialist.com') {
      if (u.origin === location.origin && u.pathname === location.pathname) return;
      scrapePageInputs();
      var prof = loadSharedProfile();
      var ctxStr = encodeCtxParam(prof);
      if (ctxStr && !u.searchParams.has('pk_ctx')) {
        u.searchParams.set('pk_ctx', ctxStr);
        a.href = u.toString();
      }
    }
  }, true);

  function bindLangObservers() {
    try {
      if (window.MutationObserver) {
        var obs = new MutationObserver(function () {
          setTimeout(syncUpgradedCtaLabels, 0);
        });
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        if (document.body) {
          obs.observe(document.body, { attributes: true, attributeFilter: ['data-ui-lang'] });
        }
      }
      document.addEventListener('click', function (ev) {
        var t = ev.target && ev.target.closest ? ev.target.closest('.lang-btn, [data-lang], [data-set-lang], [id*="lang"]') : null;
        if (t) setTimeout(syncUpgradedCtaLabels, 0);
      });
    } catch (_) {}
  }

  function init() {
    ingestUrlProfile();
    hydratePageInputsFromProfile();
    upgradeNavigatorCtas();
    bindLangObservers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.ParkCoHandoff = {
    version: '1.1.0',
    JOTFORM_REGISTRY: JOTFORM_REGISTRY,
    getOrCreateToken: getOrCreateToken,
    loadSharedProfile: loadSharedProfile,
    saveSharedProfile: saveSharedProfile,
    scrapePageInputs: scrapePageInputs,
    extractLiveBriefText: extractLiveBriefText,
    resolveFormKeyForTool: resolveFormKeyForTool,
    buildJotformUrl: buildJotformUrl,
    openPrefilledJotform: openPrefilledJotform,
    upgradeNavigatorCtas: upgradeNavigatorCtas,
    syncUpgradedCtaLabels: syncUpgradedCtaLabels
  };
})();
