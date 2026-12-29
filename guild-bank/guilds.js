// auto-extracted page script from guild-bank/guilds.html


/* ===== auto-converted onerror handlers ===== */
(function(){
  function handle(el){
    var mode = el.getAttribute('data-onerror');
    function fire(){
      if (mode === 'hide-fallback') {
        el.style.display = 'none';
        if (el.nextElementSibling) el.nextElementSibling.style.display = 'flex';
      } else if (mode === 'hide') {
        el.style.display = 'none';
      }
    }
    el.addEventListener('error', fire);
    if (el.complete && el.naturalWidth === 0) fire(); // already failed
  }
  function scan(){
    document.querySelectorAll('[data-onerror]').forEach(handle);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
})();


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
  var centralEl = document.getElementById('central-treasury');
  var totalEl = document.getElementById('guilds-total');
  var grid = document.getElementById('guilds-grid');
  var guilds = D.guilds || {};
  if (!guilds['نقابة سول']) {
    guilds['نقابة سول'] = { icon: '🌙', treasury: 0, members: [] };
  }
  var keys = Object.keys(guilds);
  var totalGuilds = 0;
  keys.forEach(function(k){ totalGuilds += Number((guilds[k] && guilds[k].treasury) || 0); });

  if (centralEl) window.__countUp(centralEl, Number(D.treasury || 0), ' <span>' + __esc(currency) + '</span>');
  if (totalEl) window.__countUp(totalEl, totalGuilds, ' <span>' + __esc(currency) + '</span>');

  if (grid) {
    grid.innerHTML = '';
    if (!keys.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted)">لا توجد نقابات مسجلة</p>';
    } else {
      keys.forEach(function(k){
        var g = guilds[k] || {};
        var membersCount = (g.members || []).length;
        var card = document.createElement('a');
        card.href = 'guild.html?g=' + encodeURIComponent(k);
        card.className = 'guild-card';
        card.innerHTML =
          '<span class="guild-icon">' + __esc(g.icon || '❄️') + '</span>' +
          '<span class="guild-name">' + __esc(k) + '</span>' +
          '<span class="guild-treasury">' + Number(g.treasury || 0).toLocaleString('en-US') + ' ' + __esc(currency) + '</span>' +
          '<span class="guild-desc">' + membersCount + ' عضو • بوابة الخزينة</span>';
        var seal = document.createElement('div');
        seal.className = 'guild-seal';
        seal.textContent = '❄️';
        card.appendChild(seal);
        grid.appendChild(card);
        window.__attachTilt(card);
      });
    }
  }
  window.__attachTilt(document.getElementById('hero-card'));
  window.__startRoyalParticles();
})();

/* ===== inline script #3 ===== */
(function(){
  try{
    var D=window.NORTH_DATA||{},gs=D.guilds||{};
    document.querySelectorAll('#guilds-grid a.guild-card').forEach(function(a){
      var href=a.getAttribute('href')||'';
      var m=href.match(/g=([^&]+)/); if(!m) return;
      var key=decodeURIComponent(m[1]); var g=gs[key]; if(!g) return;
      if(g.femaleOnly){
        a.style.borderColor='rgba(255,130,200,.4)';
        var b=document.createElement('span');
        b.textContent='🔒 خاصة';
        b.style.cssText='position:absolute;top:10px;right:10px;font-size:9px;font-weight:700;color:#FFD6E8;background:rgba(255,130,200,.15);border:1px solid rgba(255,130,200,.4);padding:2px 8px;border-radius:8px;letter-spacing:.5px';
        a.appendChild(b);
      }
    });
  }catch(e){}
})();

/* ===== inline script #4 ===== */
(function(){
  if (window.__ROYAL_SEAL_SNOW__) {
    var p = document.getElementById('royalParticles');
    if (p) p.remove();
  }
})();
