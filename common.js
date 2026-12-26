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


/* PENDING_DISTRIBUTE_BUTTON_V1 */
(function(){
  function norm(s){ return String(s||'').trim().toLowerCase(); }
  function getEntity(){
    try {
      var qs = new URLSearchParams(location.search);
      return qs.get('g') || qs.get('name') || qs.get('guild') || '';
    } catch(e){ return ''; }
  }
  function getPendingFor(entity){
    var D = window.NORTH_DATA || {};
    var list = D.pending_prizes || [];
    var e = norm(entity);
    if (!e) return [];
    return list.filter(function(p){ return norm(p.member_guild) === e || norm(p.source_guild) === e; });
  }
  function copyText(txt){
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt); return true; } } catch(e){}
    try { var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); return true; } catch(e){}
    return false;
  }
  function showModal(cmd, url){
    var old=document.getElementById('pd-modal'); if(old) old.remove();
    var div=document.createElement('div'); div.id='pd-modal';
    div.style.cssText='position:fixed;inset:0;background:rgba(5,8,17,.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;direction:rtl;font-family:IBM Plex Sans Arabic,sans-serif';
    div.innerHTML='<div style="background:#0B1424;border:1px solid rgba(0,212,255,.35);border-radius:18px;padding:20px;max-width:360px;width:100%;text-align:center;color:#EDEDED;box-shadow:0 10px 40px rgba(0,0,0,.6)">'
      +'<div style="font-size:1.1rem;font-weight:800;color:#7BE0FF;margin-bottom:8px">توزيع الجوائز</div>'
      +'<div style="font-size:.88rem;color:#8A9BB0;line-height:1.6;margin-bottom:12px">تم نسخ الأمر التالي. افتح قروب البوت والصقه لإتمام التوزيع:</div>'
      +'<div style="background:#142238;border:1px solid rgba(0,212,255,.25);border-radius:10px;padding:10px;font-family:monospace;direction:ltr;color:#D6F7FF;font-size:.95rem;margin-bottom:14px">'+cmd+'</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">'
      +'<button id="pd-copy" style="flex:1;min-width:120px;padding:10px 14px;border-radius:999px;border:none;background:#142238;color:#D6F7FF;font-weight:700;cursor:pointer">نسخ الأمر</button>'
      +(url?'<a id="pd-open" href="'+url+'" target="_blank" rel="noopener" style="flex:1;min-width:120px;padding:10px 14px;border-radius:999px;background:linear-gradient(90deg,#00D4FF,#0077aa);color:#050811;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;justify-content:center">فتح قروب البوت ↗</a>':'')
      +'</div><button id="pd-close" style="margin-top:12px;background:none;border:none;color:#8A9BB0;font-size:.82rem;cursor:pointer">إغلاق</button></div>';
    document.body.appendChild(div);
    var c=div.querySelector('#pd-close'); if(c) c.onclick=function(){div.remove();};
    var cp=div.querySelector('#pd-copy'); if(cp) cp.onclick=function(){copyText(cmd); cp.textContent='تم النسخ ✅';};
    div.addEventListener('click',function(e){ if(e.target===div) div.remove(); });
  }
  function handleClick(cmd, url){ copyText(cmd); if(url){ try{window.open(url,'_blank');}catch(e){} showModal(cmd,url); } else showModal(cmd,''); }
  function addFloating(){
    if(document.getElementById('pd-float')) return;
    var entity=getEntity(); var pending=getPendingFor(entity); if(!pending.length) return;
    var total=0; pending.forEach(function(p){total+=Number(p.amount||0);});
    var cmd='!توزيع '+entity; var url=(window.NORTH_DATA&&window.NORTH_DATA.botGroupLink)||'';
    var btn=document.createElement('button'); btn.id='pd-float';
    btn.style.cssText='position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:9998;padding:12px 22px;border-radius:999px;border:1px solid rgba(0,212,255,.45);background:linear-gradient(90deg,#00D4FF,#0077aa);color:#050811;font-weight:800;font-family:IBM Plex Sans Arabic,sans-serif;font-size:.95rem;box-shadow:0 8px 24px rgba(0,212,255,.35);cursor:pointer;display:flex;align-items:center;gap:8px;direction:rtl';
    btn.innerHTML='💰 توزيع ('+pending.length+') <span style="font-size:.78rem;font-weight:700;opacity:.85">'+total.toLocaleString()+' ¥</span>';
    btn.addEventListener('click',function(){ handleClick(cmd,url); });
    document.body.appendChild(btn);
  }
  function addCards(){
    var D=window.NORTH_DATA||{}; var list=D.pending_prizes||[]; if(!list.length) return;
    var by={}; list.forEach(function(p){ [p.member_guild,p.source_guild].forEach(function(g){ if(!g)return; var k=norm(g); if(!by[k]) by[k]={name:g,count:0,total:0}; by[k].count++; by[k].total+=Number(p.amount||0); }); });
    var cards=document.querySelectorAll('.card,.guild-card,.council-card,.legion-v2-card,.legion-card');
    cards.forEach(function(card){ if(card.dataset&&card.dataset.pdBound) return; var txt=norm(card.textContent||''); var found=null; for(var k in by){ if(txt.indexOf(k)!==-1){found=by[k];break;} } if(!found)return; card.dataset.pdBound='1'; var b=document.createElement('button'); b.style.cssText='margin-top:8px;padding:8px 14px;border-radius:999px;border:1px solid rgba(0,212,255,.45);background:linear-gradient(90deg,#00D4FF,#0077aa);color:#050811;font-weight:800;font-size:.82rem;cursor:pointer;width:100%'; b.textContent='💰 توزيع ('+found.count+')'; b.addEventListener('click',function(e){ e.stopPropagation(); e.preventDefault(); var url=(window.NORTH_DATA&&window.NORTH_DATA.botGroupLink)||''; handleClick('!توزيع '+found.name,url); }); card.appendChild(b); });
  }
  function run(){ try{ addFloating(); addCards(); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  setTimeout(run,400); setTimeout(run,1000); setTimeout(run,2000);
  try{ new MutationObserver(run).observe(document.documentElement||document.body,{childList:true,subtree:true}); }catch(e){}
})();
