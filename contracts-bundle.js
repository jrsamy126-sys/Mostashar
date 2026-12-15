/* Contracts Bundle v1.0.2 - App Inventor WebViewer compatible */
(function () {
  'use strict';

  // حماية لو الكود اتجرب في بيئة Node (مش متصفح) زي أدوات الاختبار الأونلاين
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    console.log('[Contracts Bundle] Skipped: not a browser environment.');
    return;
  }

  if (window.__contractsBundleLoaded) { console.log('[Contracts Bundle] Already loaded'); return; }
  window.__contractsBundleLoaded = true;
  console.log('[Contracts Bundle] Loading v1.0.2 ...');

  // 1) CSS
  if (!document.getElementById('contractsBundleCSS')) {
    var css = `
      .oc-timer-bar{position:sticky;top:0;z-index:25;background:#2a1608;border:1px solid #ffb84d;color:#ffcf7a;text-align:center;font-weight:900;padding:10px 12px;border-radius:12px;margin:10px 0;font-size:14px;letter-spacing:.5px;box-shadow:0 4px 18px rgba(255,184,77,.25)}
      .timer-pulse input,.timer-pulse textarea,.timer-pulse select{animation:fieldPulse 1.25s ease-in-out infinite}
      .timer-pulse label{animation:labelPulse 1.25s ease-in-out infinite}
      @keyframes fieldPulse{0%,100%{border-color:rgba(212,175,106,.35);box-shadow:0 0 0 0 rgba(255,184,77,0)}50%{border-color:#ffb84d;box-shadow:0 0 12px rgba(255,184,77,.65)}}
      @keyframes labelPulse{0%,100%{color:#d4af6a}50%{color:#ffb84d}}
      .cr-code-box{background:#111;border:1px dashed #d4af6a;border-radius:14px;padding:12px;margin-top:10px;text-align:center}
      .cr-code-val{font-size:24px;font-weight:900;color:#d4af6a;letter-spacing:3px;margin:6px 0;font-family:'Cairo',sans-serif}
      .cr-note{font-size:12px;color:#ffb84d;font-weight:800;margin-top:6px}
      .cr-after{background:#123a1f;border:1px solid #4ade80;color:#a7f3c1;border-radius:14px;padding:12px;margin-top:12px;font-weight:900;text-align:center;font-size:14px;line-height:1.8}
      @media print{.oc-timer-bar{display:none !important}}
    `;
    var style = document.createElement('style');
    style.id = 'contractsBundleCSS';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // 2) استبدال HTML شاشة القفل
  var passScreen = document.getElementById('passScreen');
  if (passScreen && !document.getElementById('crPhone')) {
    passScreen.innerHTML = `
      <div style="font-size:70px;margin-bottom:10px">🔐</div>
      <h2 style="font-family:'Amiri';font-size:24px;color:#d4af6a">العقد ده <span style="color:#fff">مقفول</span></h2>
      <p style="font-size:14px;color:#aaa;margin-top:8px">أدخل كود التفعيل اللي ظهرلك وقت الطلب لفتح العقد، أو اطلب تفعيل جديد من المكتب</p>
      <div id="passCodeEntryBox" style="max-width:320px;margin:14px auto 0;">
        <input id="passInput" class="pass-input" inputmode="text" autocomplete="off" placeholder="CT-XXXXXX" style="font-size:18px;letter-spacing:2px;max-width:280px;margin:12px auto;text-transform:uppercase">
        <button class="btn btn-gold" onclick="verifyPassword()" style="max-width:240px;margin:6px auto 8px;display:block">فتح العقد 🔓</button>
        <div id="passError" class="pass-error"></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;max-width:360px;margin:16px auto;color:#666;font-size:12px;font-weight:900">
        <span style="flex:1;height:1px;background:rgba(255,255,255,.15)"></span>
        <span>أو اطلب تفعيل جديد</span>
        <span style="flex:1;height:1px;background:rgba(255,255,255,.15)"></span>
      </div>
      <div id="contractRequestBox" class="card" style="background:#111;border:1px solid rgba(212,175,106,.4);max-width:420px;margin:0 auto 10px;text-align:right;">
        <b style="color:#d4af6a;font-size:15px">📝 طلب تفعيل العقد</b>
        <div style="margin-top:8px;font-size:13px;color:#ccc">نوع العقد المختار: <b id="crTypeShow" style="color:#d4af6a">...</b></div>
        <label>رقم الموبايل / واتساب</label>
        <input id="crPhone" inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel">
        <label>سعر العقد</label>
        <div style="margin-top:6px;font-size:16px;font-weight:900;color:#d4af6a" id="crPriceShow">...</div>
        <label>كود التفعيل الخاص بك</label>
        <div class="cr-code-box">
          <div id="crCodeShow" class="cr-code-val">CT-XXXXXX</div>
          <button type="button" class="btn btn-dark" style="margin-top:6px;padding:10px" onclick="copyContractCode()">📋 نسخ الكود</button>
          <div class="cr-note">⚠️ احتفظ بالكود ده، هو اللي هيفتح العقد بعد موافقة المكتب</div>
        </div>
        <label>مستند الدفع (صورة التحويل)</label>
        <button type="button" id="crUploadBtn" class="btn btn-green" onclick="pickContractPaymentImage()">رفع صورة التحويل ✅</button>
        <input type="file" id="crFileInput" accept="image/*" style="display:none" onchange="handleContractFileInput(event)">
        <p id="crFileStatus" style="text-align:center;font-weight:bold;margin-top:8px;color:#aaa;font-size:12px;">لم يتم اختيار صورة بعد</p>
        <div id="crPreviewWrap" style="display:none;text-align:center;margin-top:10px;">
          <img id="crPreviewImg" style="max-width:100%;border-radius:10px;max-height:200px;">
        </div>
        <button type="button" id="crSubmitBtn" class="btn btn-gold" onclick="submitContractRequest()">إرسال الطلب 📩</button>
        <div id="crAfterSend" class="cr-after hidden">✅ تم إرسال الطلب<br>وفي انتظار مراجعة وتفعيل الخدمة من المكتب خلال 15 دقيقة</div>
      </div>
      <button class="btn btn-dark" onclick="cancelPass()" style="max-width:220px;margin:10px auto 0;display:block">← رجوع للعقود</button>
    `;
  }

  // 3) شرائط العداد
  if (!document.getElementById('ocTimerBar')) {
    var ocTitle = document.getElementById('ocFormTitle');
    if (ocTitle && ocTitle.parentNode) {
      var bar = document.createElement('div');
      bar.id = 'ocTimerBar';
      bar.className = 'oc-timer-bar hidden';
      ocTitle.parentNode.insertBefore(bar, ocTitle.nextSibling);
    }
  }
  if (!document.getElementById('ocTimerBarView')) {
    var toolbar = document.querySelector('#contractWrap .oc-view-toolbar');
    if (toolbar && toolbar.parentNode) {
      var bar2 = document.createElement('div');
      bar2.id = 'ocTimerBarView';
      bar2.className = 'oc-timer-bar hidden';
      bar2.style.position = 'static';
      bar2.style.margin = '10px';
      toolbar.parentNode.insertBefore(bar2, toolbar.nextSibling);
    }
  }

  // 4) الحالة
  window.contractPrices = window.contractPrices || {};
  window._pendingContractCode = "";
  window._crPaymentBase64 = "";
  window._activeContractRequest = null;
  window._contractDeadline = null;
  var contractTimerInterval = null;

  // حفظ الدوال القديمة
  var _oldVerifyPassword = window.verifyPassword;
  var _oldOpenContractForm = window.openContractForm;
  var _oldOcDoPreview = window.ocDoPreview;
  var _oldReceiveImageFromApp = window.receiveImageFromApp;
  var _oldUpdateContractsStatus = window.updateContractsStatus;
  var _oldBackToContracts = window.backToContracts;
  var _oldShowOnly = window.showOnly;

  // 5) الدوال الجديدة
  window.generateCTCode = function () {
    var s = '';
    while (s.length < 6) { s += Math.random().toString(36).slice(2); }
    return 'CT-' + s.slice(0, 6).toUpperCase();
  };

  window.getContractPrice = function (key) {
    var p = null;
    try {
      if (window.contractPrices && window.contractPrices[key] !== undefined && window.contractPrices[key] !== null && window.contractPrices[key] !== '') p = Number(window.contractPrices[key]);
      if ((p === null || isNaN(p)) && window.remoteTemplates && window.remoteTemplates[key] && window.remoteTemplates[key].price !== undefined) p = Number(window.remoteTemplates[key].price);
      if ((p === null || isNaN(p)) && window.appConfig && window.appConfig.contractPrices && window.appConfig.contractPrices[key] !== undefined) p = Number(window.appConfig.contractPrices[key]);
      if ((p === null || isNaN(p)) && typeof contractsSettings !== 'undefined' && contractsSettings && contractsSettings.prices && contractsSettings.prices[key] !== undefined) p = Number(contractsSettings.prices[key]);
    } catch (e) {}
    return (p !== null && !isNaN(p) && p > 0) ? p : 0;
  };

  window.refreshRequestPrice = function () {
    var el = document.getElementById('crPriceShow');
    if (!el) return;
    if (!currentContractType) { el.textContent = '—'; return; }
    var p = getContractPrice(currentContractType);
    el.textContent = p > 0 ? (p + ' جنيه') : 'يُحدد من المكتب';
  };

  window.prepareContractRequestUI = function (key) {
    currentContractType = key;
    window._crPaymentBase64 = '';
    window._pendingContractCode = generateCTCode();
    var after = document.getElementById('crAfterSend'); if (after) after.classList.add('hidden');
    var phoneEl = document.getElementById('crPhone'); if (phoneEl) { phoneEl.value = ''; phoneEl.disabled = false; }
    var st = document.getElementById('crFileStatus'); if (st) st.textContent = 'لم يتم اختيار صورة بعد';
    var pw = document.getElementById('crPreviewWrap'); if (pw) pw.style.display = 'none';
    var pi = document.getElementById('crPreviewImg'); if (pi) pi.src = '';
    var sb = document.getElementById('crSubmitBtn'); if (sb) { sb.disabled = false; sb.style.display = 'block'; }
    var ub = document.getElementById('crUploadBtn'); if (ub) ub.disabled = false;
    var codeEl = document.getElementById('crCodeShow'); if (codeEl) codeEl.textContent = window._pendingContractCode;
    var passIn = document.getElementById('passInput'); if (passIn) passIn.value = '';
    var err = document.getElementById('passError'); if (err) err.textContent = '';
    var typeEl = document.getElementById('crTypeShow');
    if (typeEl) {
      try {
        var f = getContractDef(key);
        typeEl.textContent = (f && f.def && (f.def.title || f.def.name)) || key;
      } catch (e) { typeEl.textContent = key; }
    }
    refreshRequestPrice();
  };

  window.copyContractCode = function () {
    var code = window._pendingContractCode || (document.getElementById('crCodeShow') || {}).textContent || '';
    if (!code) return;
    if (safeCopy(code)) alert('تم نسخ الكود: ' + code + '\nاحتفظ بالكود ده، هو اللي هيفتح العقد');
    else alert('كود التفعيل: ' + code);
  };

  // ✅ هنا التعديل المهم لـ App Inventor:
  // البلوكات القديمة بتفهم PICK_IMAGE: بس
  window.pickContractPaymentImage = function () {
    if (!window._pendingContractCode) { alert('انتظر توليد الكود ثم حاول مرة أخرى'); return; }
    var st = document.getElementById('crFileStatus');
    if (window.AppInventor && window.AppInventor.setWebViewString) {
      if (st) st.textContent = 'جاري فتح الكاميرا/الاستوديو...';
      window.AppInventor.setWebViewString('PICK_IMAGE:' + window._pendingContractCode);
    } else {
      var fi = document.getElementById('crFileInput');
      if (fi) { fi.value = ''; fi.click(); }
      else alert('خاصية رفع الصور تعمل فقط داخل التطبيق (App Inventor)');
    }
  };

  window.handleContractFileInput = function (ev) {
    try {
      var f = ev && ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () { window.receiveContractPaymentImage(window._pendingContractCode, reader.result); };
      reader.readAsDataURL(f);
    } catch (e) { alert('تعذر قراءة الصورة'); }
  };

  window.receiveContractPaymentImage = function (code, base64) {
    if (!base64) return;
    var src = String(base64);
    if (src.indexOf('data:') !== 0) src = 'data:image/jpeg;base64,' + src;
    window._crPaymentBase64 = src;
    var st = document.getElementById('crFileStatus'); if (st) st.textContent = 'تم اختيار الصورة بنجاح ✅ - اضغط إرسال الطلب';
    var w = document.getElementById('crPreviewWrap'), img = document.getElementById('crPreviewImg');
    if (w && img) { img.src = src; w.style.display = 'block'; }
  };

  window.submitContractRequest = function () {
    var phoneEl = document.getElementById('crPhone');
    var phone = phoneEl ? phoneEl.value.trim() : '';
    if (!phone) { alert('اكتب رقم الموبايل'); return; }
    if (!window._pendingContractCode) { window._pendingContractCode = generateCTCode(); var ce = document.getElementById('crCodeShow'); if (ce) ce.textContent = window._pendingContractCode; }
    if (!window._crPaymentBase64) { alert('ارفع صورة مستند الدفع الأول'); return; }
    if (!window.clientDB) { alert('لا يوجد اتصال بقاعدة البيانات'); return; }
    var code = window._pendingContractCode;
    var found = (typeof getContractDef === 'function') ? getContractDef(currentContractType) : null;
    var title = found && found.def ? (found.def.title || '') : '';
    var price = getContractPrice(currentContractType);
    var req = {
      code: code,
      contractType: currentContractType,
      contractTitle: title,
      phone: phone,
      price: price,
      paymentImg: window._crPaymentBase64,
      status: 'pending',
      createdAt: Date.now(),
      approvedAt: null,
      durationMinutes: null,
      expiresAt: null,
      adminNote: ''
    };
    var btn = document.getElementById('crSubmitBtn'); if (btn) btn.disabled = true;
    var st = document.getElementById('crFileStatus'); if (st) st.textContent = 'جاري إرسال الطلب...';
    window.clientDB.ref('contract_requests/' + code).set(req).then(function () {
      if (st) st.textContent = 'تم إرسال الطلب ✅';
      var after = document.getElementById('crAfterSend'); if (after) after.classList.remove('hidden');
      if (phoneEl) phoneEl.disabled = true;
      var ub = document.getElementById('crUploadBtn'); if (ub) ub.disabled = true;
      if (btn) btn.style.display = 'none';
      alert('تم إرسال الطلب ✅\nوفي انتظار مراجعة وتفعيل الخدمة من المكتب خلال 15 دقيقة\nاحتفظ بالكود: ' + code);
    }).catch(function (err) {
      console.error(err);
      if (btn) btn.disabled = false;
      if (st) st.textContent = 'حدث خطأ في الإرسال، تأكد من الإنترنت وحاول تاني';
      alert('حدث خطأ في إرسال الطلب، حاول مرة أخرى');
    });
  };

  window.stopContractTimer = function () {
    if (contractTimerInterval) { clearInterval(contractTimerInterval); contractTimerInterval = null; }
    window._contractDeadline = null;
    try {
      var fw = document.getElementById('ocFormWrap'); if (fw) fw.classList.remove('timer-pulse');
      var b1 = document.getElementById('ocTimerBar'); if (b1) { b1.classList.add('hidden'); b1.textContent = ''; }
      var b2 = document.getElementById('ocTimerBarView'); if (b2) { b2.classList.add('hidden'); b2.textContent = ''; }
    } catch (e) {}
  };

  window.fmtRemaining = function (ms) {
    if (ms < 0) ms = 0;
    var totalSec = Math.floor(ms / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  window.updateContractTimerUI = function () {
    var exp = window._contractDeadline;
    if (!exp) return;
    var remain = exp - Date.now();
    if (remain <= 0) {
      stopContractTimer();
      var fw = document.getElementById('ocFormWrap');
      var cw = document.getElementById('contractWrap');
      if ((fw && fw.classList.contains('show')) || (cw && cw.classList.contains('show'))) {
        alert('⏳ تم انتهاء صلاحية الكود');
        backToContracts();
      }
      return;
    }
    var txt = '⏳ الوقت المتبقي لصلاحية الكود: ' + fmtRemaining(remain);
    var b1 = document.getElementById('ocTimerBar'); if (b1) { b1.classList.remove('hidden'); b1.textContent = txt; }
    var b2 = document.getElementById('ocTimerBarView'); if (b2) { b2.classList.remove('hidden'); b2.textContent = txt; }
  };

  window.startContractTimer = function (req) {
    stopContractTimer();
    if (!req || !req.expiresAt) return;
    var exp = Number(req.expiresAt);
    if (!exp || exp <= Date.now()) return;
    window._contractDeadline = exp;
    var fw = document.getElementById('ocFormWrap'); if (fw) fw.classList.add('timer-pulse');
    var b1 = document.getElementById('ocTimerBar'); if (b1) b1.classList.remove('hidden');
    var b2 = document.getElementById('ocTimerBarView'); if (b2) b2.classList.remove('hidden');
    updateContractTimerUI();
    contractTimerInterval = setInterval(updateContractTimerUI, 1000);
  };

  // 6) استبدال الدوال القديمة
  window.selectContract = function (key) {
    if (!isOnline()) { alert('⚠️ تأكد من اتصال هاتفك بالإنترنت'); updateContractsStatus(); return; }
    var typeStatus = (contractsSettings && contractsSettings.type_status) || {};
    var isOpen = typeStatus[key] === 'open';
    if (!isOpen && window.remoteTemplates && window.remoteTemplates[key] && window.remoteTemplates[key].isOpen === true) isOpen = true;
    if (isOpen) { window._activeContractRequest = null; stopContractTimer(); openContractForm(key); return; }
    currentContractType = key;
    prepareContractRequestUI(key);
    document.getElementById('passScreen').classList.add('show');
    document.getElementById('contractsGridScreen').style.display = 'none';
    var offW = document.getElementById('offlineWarning'); if (offW) offW.classList.remove('show');
    window.scrollTo(0, 0);
  };

  window.cancelPass = function () {
    stopContractTimer();
    window._activeContractRequest = null;
    window._pendingContractCode = '';
    window._crPaymentBase64 = '';
    document.getElementById('passScreen').classList.remove('show');
    updateContractsStatus();
  };

  window.verifyPassword = function () {
    var inputEl = document.getElementById('passInput');
    var raw = inputEl ? inputEl.value.trim() : '';
    var input = raw.toUpperCase();
    var err = document.getElementById('passError');
    if (!input) { if (err) err.textContent = '⚠️ أدخل كود التفعيل'; return; }
    if (contractsSettings && contractsSettings.global_pass && (raw === String(contractsSettings.global_pass) || input === String(contractsSettings.global_pass).toUpperCase())) {
      if (err) err.textContent = '';
      window._activeContractRequest = null;
      document.getElementById('passScreen').classList.remove('show');
      openContractForm(currentContractType);
      return;
    }
    if (!window.clientDB) { if (err) err.textContent = '⚠️ لا يوجد اتصال بقاعدة البيانات'; return; }
    if (err) err.textContent = '⏳ جاري التحقق من الكود...';
    window.clientDB.ref('contract_requests/' + input).once('value', function (snap) {
      var r = snap.val();
      if (!r) { if (err) err.textContent = '❌ الكود غير صحيح'; return; }
      if (r.contractType !== currentContractType) { if (err) err.textContent = '❌ هذا الكود لا يصلح لهذا النوع من العقود'; return; }
      if (r.status === 'pending') { if (err) err.textContent = '⏳ الطلب قيد المراجعة من المكتب، برجاء الانتظار'; return; }
      if (r.status === 'rejected') { if (err) err.textContent = '❌ تم رفض الطلب - تواصل مع المكتب'; return; }
      if (r.status !== 'approved') { if (err) err.textContent = '❌ الكود غير مفعل'; return; }
      var exp = Number(r.expiresAt || 0);
      if (!exp && r.approvedAt && r.durationMinutes) exp = Number(r.approvedAt) + Number(r.durationMinutes) * 60000;
      if (!exp || exp <= Date.now()) { if (err) err.textContent = '⏳ تم انتهاء صلاحية الكود'; return; }
      r.expiresAt = exp;
      window._activeContractRequest = r;
      if (err) err.textContent = '';
      document.getElementById('passScreen').classList.remove('show');
      openContractForm(currentContractType);
    });
  };

  window.openContractForm = function (key) {
    if (typeof _oldOpenContractForm === 'function') _oldOpenContractForm(key);
    if (window._activeContractRequest && window._activeContractRequest.contractType === key && window._activeContractRequest.expiresAt) {
      startContractTimer(window._activeContractRequest);
    }
  };

  window.ocDoPreview = function () {
    if (window._contractDeadline && Date.now() >= window._contractDeadline) {
      stopContractTimer();
      alert('⏳ تم انتهاء صلاحية الكود');
      backToContracts();
      return;
    }
    if (window._activeContractRequest && window._activeContractRequest.expiresAt && Date.now() >= Number(window._activeContractRequest.expiresAt)) {
      stopContractTimer();
      alert('⏳ تم انتهاء صلاحية الكود');
      backToContracts();
      return;
    }
    if (typeof _oldOcDoPreview === 'function') _oldOcDoPreview();
  };

  window.receiveImageFromApp = function (code, base64) {
    if (code && String(code).toUpperCase().indexOf('CT-') === 0) {
      window.receiveContractPaymentImage(code, base64);
      return;
    }
    if (typeof _oldReceiveImageFromApp === 'function') _oldReceiveImageFromApp(code, base64);
  };

  window.updateContractsStatus = function () {
    try { stopContractTimer(); window._activeContractRequest = null; } catch (e) {}
    if (typeof _oldUpdateContractsStatus === 'function') _oldUpdateContractsStatus();
  };

  window.backToContracts = function () {
    stopContractTimer();
    window._activeContractRequest = null;
    if (typeof _oldBackToContracts === 'function') _oldBackToContracts();
  };

  window.showOnly = function (id) {
    if (id !== 'onlineContractsScreen') {
      try { stopContractTimer(); window._activeContractRequest = null; } catch (e) {}
    }
    if (typeof _oldShowOnly === 'function') _oldShowOnly(id);
  };

  // 7) مستمعي Firebase
  if (window.clientDB) {
    window.clientDB.ref('control/contract_prices').on('value', function (s) {
      window.contractPrices = s.val() || {};
      try { refreshRequestPrice(); } catch (e) {}
    });
  }

  console.log('[Contracts Bundle] ✅ Loaded successfully v1.0.2');
})();
