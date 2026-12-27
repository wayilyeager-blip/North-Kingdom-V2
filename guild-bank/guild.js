// auto-extracted page script from guild-bank/guild.html

/* ===== inline script #1 ===== */
(function(){
  if (window.__ENHANCE_V2__) return;
  window.__ENHANCE_V2__ = 1;
  window.__countUp = function(el, target, suffixHtml, dur){
    if (!el) return;
    dur = dur || 1300;
    target = Number(target) || 0;
    var start = performance.now();
    function tick(now){
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.innerHTML = val.toLocaleString('en-US') + (suffixHtml || '');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  window.__attachTilt = function(el){
    if (!el || el.__tilt) return;
    el.__tilt = 1;
    var raf;
    function move(e){
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){
        el.style.transform = 'perspective(900px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 6) + 'deg)';
      });
    }
    function leave(){
      el.style.transform = '';
      el.classList.remove('tilting');
    }
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerenter', function(){ el.classList.add('tilting'); });
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
  };
  window.__rankBadge = function(role){
    if (!role) return '';
    var r = String(role).trim();
    var L = {
      'اللورد': ['👑', 'rank-lord'],
      'وزير': ['🏛\ufe0f', 'rank-minister'],
      'مشرف': ['🛡\ufe0f', 'rank-moderator'],
      'عضو': ['🎖\ufe0f', 'rank-member']
    };
    var m = L[r] || ['•', 'rank-member'];
    return '<span class="rank-badge ' + m[1] + '">' + m[0] + ' ' + __esc(r) + '</span>';
  };
  window.__startRoyalParticles = function(){
    if (document.getElementById('royalParticles')) return;
    var c = document.createElement('div');
    c.id = 'royalParticles';
    document.body.appendChild(c);
    for (var i = 0; i < 12; i++){
      var p = document.createElement('div');
      p.className = 'royal-particle';
      p.style.left = (Math.random() * 100) + '%';
      p.style.animationDuration = (9 + Math.random() * 9) + 's';
      p.style.animationDelay = (Math.random() * 9) + 's';
      c.appendChild(p);
    }
  };
})();

/* ===== inline script #2 ===== */
(function(){
  var D = window.NORTH_DATA || {};
  var currency = D.currency || 'بيلي ¥';
  var params = new URLSearchParams(location.search);
  var guildName = params.get('g') || 'Valyria';
  var guildData = (D.guilds && D.guilds[guildName]) || null;
  if (!guildData && D.guilds) {
    var _q = String(guildName).toLowerCase();
    for (var _k in D.guilds) {
      var _g = D.guilds[_k] || {};
      if (String(_k).toLowerCase() === _q || String(_g.slug || '').toLowerCase() === _q) { guildName = _k; guildData = _g; break; }
    }
  }
  if (!guildData && D.guilds) {
    var _q = String(guildName).toLowerCase();
    for (var _k in D.guilds) {
      var _g = D.guilds[_k] || {};
      if (String(_k).toLowerCase() === _q || String(_g.slug || '').toLowerCase() === _q) { guildName = _k; guildData = _g; break; }
    }
  }

  var nameEl = document.getElementById('guild-name-display');
  var iconEl = document.getElementById('header-icon');
  var treasuryEl = document.getElementById('guild-treasury');
  var membersContainer = document.getElementById('members-container');
  var countEl = document.getElementById('members-count');

  if (!guildData) {
    if (nameEl) nameEl.textContent = 'غير محدد';
    if (treasuryEl) treasuryEl.innerHTML = '0 <span>' + __esc(currency) + '</span>';
    if (membersContainer) membersContainer.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted)">لا يوجد أعضاء مسجلون حالياً</p>';
    window.__startRoyalParticles();
    return;
  }

  if (iconEl) iconEl.textContent = guildData.icon || '❄️';
  if (nameEl) nameEl.textContent = 'نقابة ' + guildName;
  var _ci=document.getElementById('card-guild-icon'); if(_ci) _ci.textContent = guildData.icon || '❄️';
  var _cn=document.getElementById('card-guild-name'); if(_cn) _cn.textContent = guildName;
  var _cl=document.getElementById('card-guild-lord'); if(_cl){
    var _lord='—';
    (guildData.members||[]).forEach(function(m){ if((m.role||'').indexOf('اللورد')!==-1) _lord=m.name; });
    _cl.textContent=_lord;
  }


  if (treasuryEl) {
    var t = Number(guildData.treasury || 0);
    window.__countUp(treasuryEl, t, ' <span>' + __esc(currency) + '</span>');
  }

  var members = guildData.members || [];
  if (countEl) countEl.textContent = members.length + ' عضو';

  if (membersContainer) {
    membersContainer.innerHTML = '';
    if (!members.length) {
      membersContainer.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted)">لا يوجد أعضاء مسجلون حالياً</p>';
    } else {
      members.forEach(function(m){
        var a = document.createElement('a');
        a.href = 'profile.html?name=' + encodeURIComponent(m.name) + '&g=' + encodeURIComponent(guildName);
        a.className = 'member-card';
        var avatarHTML = m.avatar
          ? '<img src="' + __esc(window.__avatarUrl(m.avatar)) + '" alt="' + __esc(m.name) + '">'
          : __esc(m.name ? m.name.charAt(0) : '?');
        var roleHTML = window.__rankBadge
          ? window.__rankBadge(m.role)
          : '<span class="member-role">' + __esc(m.role || '') + '</span>';
        var bal = Number(m.balance || 0).toLocaleString('en-US') + ' ' + currency;
        a.innerHTML =
          '<div class="member-avatar">' + avatarHTML + '</div>' +
          '<div class="member-name">' + __esc(m.name) + '</div>' +
          '<div class="member-role-wrap">' + roleHTML + '</div>' +
          '<div class="member-balance">' + __esc(bal) + '</div>';
        membersContainer.appendChild(a);
        window.__attachTilt(a);
      });
    }
  }

  var bankCard = document.getElementById('bank-card');
  if (bankCard) {
    var seal = document.createElement('div');
    seal.className = 'guild-seal';
    seal.textContent = '❄️';
    bankCard.appendChild(seal);
    window.__attachTilt(bankCard);
  }
  window.__startRoyalParticles();
})();

/* ===== inline script #3 ===== */
(function(){
  if (window.__ROYAL_SEAL_SNOW__) {
    var p = document.getElementById('royalParticles');
    if (p) p.remove();
  }
})();


/* LORD_FALLBACK_V2 */
(function(){
  function fixLord(){
    var s = String(location.search||'');
    var m = s.match(/[?&]g=([^&]+)/);
    var gk = m ? decodeURIComponent(m[1]) : '';
    if (!gk) return;
    var D = window.NORTH_DATA || {};
    var G = (D.guilds || {})[gk] || null;
    if (!G) {
      for (var k in (D.guilds||{})) {
        if (String(k).toLowerCase() === gk.toLowerCase()) { G = D.guilds[k]; break; }
      }
    }
    if (!G) return;
    var lordName = G.lord || G.leader || G.owner || '';
    if (!lordName && Array.isArray(G.members)) {
      var lm = G.members.find(function(x){ return x && /^(لورد|lord|قائد)$/i.test(String(x.role||'').trim()); });
      if (lm) lordName = lm.name;
    }
    if (!lordName) return;
    var els = document.querySelectorAll('.lord-name, [data-lord], #guildLord, .guild-lord-value');
    Array.prototype.forEach.call(els, function(el){
      var tx = (el.textContent||'').trim();
      if (!tx || tx === '—' || tx === '-' || tx === 'اللورد') {
        el.textContent = lordName;
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(fixLord, 150); setTimeout(fixLord, 600); });
  else { setTimeout(fixLord, 150); setTimeout(fixLord, 600); }
})();

/* LORD_RENDER_PATCH */
(function(){
  function norm(s){ return String(s==null?'':s).trim().toLowerCase(); }
  function pickLord(){
    try {
      var qs = new URLSearchParams(location.search);
      var gk = qs.get('g') || qs.get('guild') || qs.get('name') || '';
      var D = window.NORTH_DATA || {};
      var G = (D.guilds||{})[gk] || null;
      if (!G && gk) {
        for (var k in (D.guilds||{})) {
          if (norm(k) === norm(gk) || norm((D.guilds[k]||{}).slug) === norm(gk) || norm((D.guilds[k]||{}).guild) === norm(gk) || norm((D.guilds[k]||{}).name) === norm(gk)) { G = D.guilds[k]; break; }
        }
      }
      if (!G) return '';
      var ln = G.lord || G.leader || G.owner || '';
      if (!ln && Array.isArray(G.members)) {
        var lm = G.members.find(function(m){ return m && /(^|\s)(لورد|lord)(\s|$)/i.test(String(m.role||'').trim()); });
        if (lm) ln = lm.name || '';
      }
      return ln || '';
    } catch(e) { return ''; }
  }
  function applyLord(){
    var ln = pickLord();
    if (!ln) return;
    // أي عنصر يقع تحت/بجانب كلمة "اللورد"
    var all = document.querySelectorAll('body *');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var own = Array.from(el.childNodes).filter(function(n){ return n.nodeType === 3; }).map(function(n){ return n.textContent; }).join(' ').trim();
      if (own === 'اللورد' || own === 'اللورد:') {
        var next = el.nextElementSibling;
        if (next && (!next.textContent || next.textContent.trim() === '—' || next.textContent.trim() === '-' || next.textContent.trim() === 'اللورد')) {
          next.textContent = ln;
        }
        // أو العنصر الأب يحتوي الاثنين
        var parent = el.parentElement;
        if (parent) {
          var kids = parent.children;
          for (var j = 0; j < kids.length; j++) {
            var tx = (kids[j].textContent || '').trim();
            if (tx === '—' || tx === '-' || tx === '') kids[j].textContent = ln;
          }
        }
      }
    }
    var sels = ['.lord-name','[data-lord]','#guildLord','.guild-lord-value','.lord-value'];
    sels.forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(el){
        var tx = (el.textContent||'').trim();
        if (!tx || tx === '—' || tx === '-' || tx === 'اللورد') el.textContent = ln;
      });
    });
  }
  function run(){ setTimeout(applyLord, 100); setTimeout(applyLord, 400); setTimeout(applyLord, 900); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();


/* SAFE_HIDE_AVATAR_V3 */
(function(){
  function hide(){
    var els = document.querySelectorAll('a, button, .btn, .action-card, .card');
    for (var i=0; i<els.length; i++) {
      var el = els[i];
      var href = el.getAttribute ? (el.getAttribute('href')||'') : '';
      var clean = String(el.textContent||'').replace(/[^\u0600-\u06FF\s]/g,'').replace(/\s+/g,' ').trim();
      if ((href && href.indexOf('avatars.html') !== -1) || clean === 'صور الأعضاء' || clean === 'إدارة صور الأعضاء' || clean === 'ادارة صور الاعضاء') {
        var target = el.closest('a, button, .btn, .action-card, .card') || el;
        if (target && target.style) target.style.display = 'none';
      }
    }
  }
  setTimeout(hide, 40);
  setTimeout(hide, 250);
})();


/* AR_SORT_DOM_V1 */
(function(){
  if (location.pathname.indexOf('guild.html') === -1) return;
  function key(s){
    return String(s||'')
      .replace(/[\u064B-\u065F\u0670]/g,'')
      .replace(/[أإآ]/g,'ا')
      .replace(/ى/g,'ي')
      .replace(/ة/g,'ه')
      .trim().toLowerCase();
  }
  function sortGrid(){
    var grids = document.querySelectorAll('.members-grid, .members-list, #membersGrid, #membersList, .grid');
    grids.forEach(function(grid){
      if (!grid.children || grid.children.length < 2) return;
      var arr = Array.prototype.slice.call(grid.children);
      if (!arr.every(function(c){ return c.textContent && c.textContent.length > 5; })) return;
      arr.sort(function(a,b){
        var ta = (a.querySelector('.member-name, .name, h3, .card-title') || a).textContent || '';
        var tb = (b.querySelector('.member-name, .name, h3, .card-title') || b).textContent || '';
        var ka = key(ta), kb = key(tb);
        return ka < kb ? -1 : ka > kb ? 1 : 0;
      });
      arr.forEach(function(el){ grid.appendChild(el); });
    });
  }
  setTimeout(sortGrid, 150);
  setTimeout(sortGrid, 600);
  setTimeout(sortGrid, 1500);
})();
