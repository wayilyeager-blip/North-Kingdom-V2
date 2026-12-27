(function(){
  if (window.__COMMON__) return;
  window.__COMMON__ = 1;

  window.__esc = function(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  };
  window.__avatarUrl = function(p){
    if(!p) return '';
    if(/^(https?:|data:|\/|\.\.\/)/i.test(p)) return p;
    return '../' + p;
  };


  window.__countUp = function(el, target, suffixHtml, dur){
    if (!el) return;
    dur = dur || 1300;
    target = Number(target) || 0;
    var start = performance.now();
    function tick(now){
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.innerHTML = val.toLocaleString("en-US") + (suffixHtml || "");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  window.__attachTilt = function(el){
    if (!el || el.__tilt) return;
    el.__tilt = 1;
    var raf;
    function move(e){
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){
        el.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 6) + "deg)";
      });
    }
    function leave(){
      el.style.transform = "";
      el.classList.remove("tilting");
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", function(){ el.classList.add("tilting"); });
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
  };

  window.__rankBadge = function(role){
    if (!role) return "";
    var r = String(role).trim();
    var L = {
      "\u0627\u0644\u0644\u0648\u0631\u062f": ["\ud83d\udc51", "rank-lord"],
      "\u0648\u0632\u064a\u0631": ["\ud83c\udfdb\ufe0f", "rank-minister"],
      "\u0645\u0634\u0631\u0641": ["\ud83d\udee1\ufe0f", "rank-moderator"],
      "\u0639\u0636\u0648": ["\ud83c\udf96\ufe0f", "rank-member"]
    };
    var m = L[r] || ["\u2022", "rank-member"];
    return '<span class="rank-badge ' + m[1] + '">' + m[0] + ' ' + r + '</span>';
  };

  function _hash(s){
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
    return h.toString(36).toUpperCase();
  }

  window.__receiptId = function(){
    var y = new Date().getFullYear();
    var seed = Date.now() + "-" + Math.random() + "-" + (navigator.userAgent || "");
    return "NRTH-" + y + "-" + _hash(seed).slice(0, 6);
  };

  window.__memberId = function(n){
    var h = 0;
    for (var i = 0; i < n.length; i++){ h = (h * 31 + n.charCodeAt(i)) >>> 0; }
    return "NRTH-VIP-" + String(100000 + (h % 900000));
  };

  window.__startRoyalParticles = function(){
    if (document.getElementById("royalParticles")) return;
    var c = document.createElement("div");
    c.id = "royalParticles";
    document.body.appendChild(c);
    for (var i = 0; i < 12; i++){
      var p = document.createElement("div");
      p.className = "royal-particle";
      p.style.left = (Math.random() * 100) + "%";
      p.style.animationDuration = (9 + Math.random() * 9) + "s";
      p.style.animationDelay = (Math.random() * 9) + "s";
      c.appendChild(p);
    }
  };

  window.__toast = function(msg){
    var t = document.getElementById("toast");
    if (!t){ t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function(){ t.classList.remove("show"); }, 2200);
  };

  /* NORTH_SMOOTH_NAV_V1: تنقل ناعم وسلس بين أزرار الموقع والخيارات الداخلية */
  window.__smoothNav = function(){
    if (window.__smoothNavInit) return;
    window.__smoothNavInit = 1;
    var style = document.createElement("style");
    style.id = "northSmoothNavStyle";
    style.textContent = [
      "html{scroll-behavior:smooth;}",
      ".nav-item,.bottom-nav a,.bottom-nav button,nav a,nav button,.tab,.tabs a,.tabs button,.chip,.pill,.menu-item,.option-item,.guild-tab,.council-tab,.union-tab,.sub-tab,.btn{transition:transform .22s cubic-bezier(.22,.61,.36,1),background-color .22s ease,color .22s ease,box-shadow .22s ease,opacity .22s ease;will-change:transform;}",
      ".nav-item:active,.bottom-nav a:active,.bottom-nav button:active,nav a:active,nav button:active,.tab:active,.tabs a:active,.tabs button:active,.chip:active,.pill:active,.menu-item:active,.option-item:active,.guild-tab:active,.council-tab:active,.union-tab:active,.sub-tab:active,.btn:active{transform:scale(.96);}",
      ".north-nav-pressed{transform:scale(.95)!important;opacity:.85!important;}",
      ".north-page-enter{animation:northPageEnter .38s cubic-bezier(.22,.61,.36,1) both;}",
      "@keyframes northPageEnter{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}",
      ".north-page-leave{animation:northPageLeave .22s ease both;}",
      "@keyframes northPageLeave{from{opacity:1;transform:translateY(0);}to{opacity:0;transform:translateY(-8px);}}",
      ".north-tab-fade{animation:northTabFade .3s cubic-bezier(.22,.61,.36,1) both;}",
      "@keyframes northTabFade{from{opacity:0;transform:translateY(8px) scale(.99);}to{opacity:1;transform:translateY(0) scale(1);}}",
      "@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto;}.north-page-enter,.north-page-leave,.north-tab-fade{animation:none!important;}}"
    ].join("");
    document.head.appendChild(style);

    var NAV_SEL = ".nav-item,.bottom-nav a,.bottom-nav button,nav a,nav button,.tab,.tabs a,.tabs button,.chip,.pill,.menu-item,.option-item,.guild-tab,.council-tab,.union-tab,.sub-tab,.btn";

    function isInternalLink(a){
      if (!a || !a.getAttribute) return false;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || /^(javascript:|mailto:|tel:)/i.test(href)) return false;
      if (a.target && a.target !== "_self") return false;
      if (a.hasAttribute("download")) return false;
      try {
        var u = new URL(href, location.href);
        if (u.origin !== location.origin) return false;
        if (u.pathname === location.pathname && u.search === location.search && u.hash) return false;
        return true;
      } catch(e){ return false; }
    }

    function pressFeedback(el){
      if (!el || !el.classList) return;
      el.classList.add("north-nav-pressed");
      setTimeout(function(){ el.classList.remove("north-nav-pressed"); }, 160);
    }

    function animatePageOut(cb){
      var main = document.querySelector("main, .page, .content, #app, body > .container") || document.body;
      if (!main || !main.classList) { cb(); return; }
      main.classList.remove("north-page-enter");
      main.classList.add("north-page-leave");
      var done = false;
      function finish(){ if (done) return; done = true; cb(); }
      main.addEventListener("animationend", finish, { once: true });
      setTimeout(finish, 260);
    }

    document.addEventListener("click", function(e){
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest(NAV_SEL);
      if (!el) return;
      pressFeedback(el);
      var a = el.closest("a");
      if (a && isInternalLink(a) && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
        e.preventDefault();
        var href = a.getAttribute("href");
        animatePageOut(function(){ location.href = href; });
      }
    }, true);

    // تنعيم تبديل التبويبات/الخيارات الداخلية (الفيالق، المجالس، النقابات، داخل نقابة...)
    document.addEventListener("click", function(e){
      var t = e.target;
      if (!t || !t.closest) return;
      var tab = t.closest(".tab,.tabs a,.tabs button,.chip,.pill,.menu-item,.option-item,.guild-tab,.council-tab,.union-tab,.sub-tab,[role='tab']");
      if (!tab) return;
      var panel = document.querySelector(".tab-panel.active,.tab-content.active,.panel.active,.pane.active,.section.active,.content-panel.active,[role='tabpanel'].active");
      if (!panel || !panel.classList) return;
      panel.classList.remove("north-tab-fade");
      void panel.offsetWidth;
      panel.classList.add("north-tab-fade");
    }, false);

    // إضافة تأثير دخول ناعم عند تحميل الصفحة
    function enterPage(){
      var main = document.querySelector("main, .page, .content, #app, body > .container") || document.body;
      if (main && main.classList) main.classList.add("north-page-enter");
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enterPage);
    else enterPage();
  };

  window.__smoothNav();
})();


/* NORTH_SITE_LOCKDOWN_V1 */
(function(){
  try {
    var BAD_EXACT = ['تحويل','تحويلات','سحب','إيداع','ايداع','كشف حساب','التحويلات','إدارة صور الأعضاء','ادارة صور الاعضاء','صور الأعضاء'];
    function cleanTxt(s){ return String(s||'').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/\s+/g,' ').trim(); }
    function isBad(txt){
      var t = cleanTxt(txt);
      if (!t) return false;
      if (BAD_EXACT.indexOf(t) !== -1) return true;
      if (t.length <= 28 && /^(?:[^\u0600-\u06FF]*)(?:تحويل|تحويلات|التحويلات|سحب|إيداع|ايداع|كشف حساب)(?:[^\u0600-\u06FF]*)$/.test(t)) return true;
      if (t.length <= 32 && (t.indexOf('صور الأعضاء') !== -1 || t.indexOf('إدارة الصور') !== -1)) return true;
      return false;
    }
    function hideNodes(){
      // 1) الشريط السفلي: إخفاء زر التحويلات
      var navs = document.querySelectorAll('nav, .bottom-nav, #bottomNav, .nav-item, a');
      navs.forEach(function(el){
        var t = cleanTxt(el.textContent);
        var href = el.getAttribute ? (el.getAttribute('href')||'') : '';
        if (t === 'التحويلات' || (href && /transfer/i.test(href) && t.length <= 15)) {
          var item = el.closest('.nav-item, nav, .bottom-nav, a, button') || el;
          if (item && item.style) item.style.display = 'none';
        }
      });
      // 2) بطاقات/أزرار العمليات البنكية وإدارة الصور
      var els = document.querySelectorAll('button, a, .card, .action-card, .tile, [role="button"], div');
      els.forEach(function(el){
        if (!el || !el.style) return;
        if (el.children && el.children.length > 4) return;
        var t = cleanTxt(el.textContent);
        if (!t || t.length > 40) return;
        if (isBad(t)) {
          var card = el.closest('.card, .action-card, .tile, button, a, [role="button"], .grid > *') || el;
          if (card && card.style) card.style.display = 'none';
        }
      });
    }
    var timer = null;
    function schedule(){
      if (timer) return;
      timer = setTimeout(function(){ timer = null; try { hideNodes(); } catch(e){} }, 80);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
    else schedule();
    setTimeout(hideNodes, 300);
    setTimeout(hideNodes, 800);
    setTimeout(hideNodes, 1500);
    try {
      var mo = new MutationObserver(schedule);
      mo.observe(document.documentElement || document.body, { childList: true, subtree: true });
    } catch(e) {}
  } catch(e) {}
})();


/* NORTH_SITE_LOCKDOWN_V2 */
(function(){
  try {
    var BAD_EXACT = [
      'تحويل','تحويلات','سحب','إيداع','ايداع','كشف حساب','التحويلات',
      'إدارة صور الأعضاء','ادارة صور الاعضاء','صور الأعضاء',
      'الاستثمارات','الاستمارات','إضافة استمارة','اضافة استمارة','استمارة','استمارات'
    ];
    function cleanTxt(s){ return String(s||'').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/\s+/g,' ').trim(); }
    function isBad(txt){
      var t = cleanTxt(txt);
      if (!t) return false;
      if (BAD_EXACT.indexOf(t) !== -1) return true;
      if (t.length <= 32 && /^(?:[^\u0600-\u06FF]*)(?:تحويل|تحويلات|التحويلات|سحب|إيداع|ايداع|كشف حساب|استمارة|استمارات|الاستمارات|الاستثمارات|إضافة استمارة)(?:[^\u0600-\u06FF]*)$/.test(t)) return true;
      if (t.length <= 34 && (t.indexOf('صور الأعضاء') !== -1 || t.indexOf('إدارة الصور') !== -1 || t.indexOf('تنزيل الاستمارات') !== -1 || t.indexOf('حذف المحلي') !== -1)) return true;
      return false;
    }
    function hideNodes(){
      var els = document.querySelectorAll('a, button, .nav-item, .card, .action-card, .tile, [role="button"], div');
      els.forEach(function(el){
        if (!el || !el.style) return;
        if (el.children && el.children.length > 5) return;
        var txt = cleanTxt(el.textContent);
        var href = el.getAttribute ? (el.getAttribute('href')||'') : '';
        if ((href && /forms\.html|avatars\.html/i.test(href)) || isBad(txt)) {
          var target = el.closest('.nav-item, nav, .bottom-nav, a, button, .card, .action-card, .tile, [role="button"]') || el;
          if (target && target.style) target.style.display = 'none';
        }
      });
      // إخفاء عناوين/أزرار صفحة الاستثمارات لو فُتحت قديماً من الكاش
      if (location.pathname.indexOf('forms.html') !== -1) {
        location.replace('guilds.html');
      }
    }
    var timer = null;
    function schedule(){
      if (timer) return;
      timer = setTimeout(function(){ timer = null; try { hideNodes(); } catch(e){} }, 60);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
    else schedule();
    setTimeout(hideNodes, 250);
    setTimeout(hideNodes, 700);
    setTimeout(hideNodes, 1400);
    try {
      var mo = new MutationObserver(schedule);
      mo.observe(document.documentElement || document.body, { childList: true, subtree: true });
    } catch(e) {}
  } catch(e) {}
})();


