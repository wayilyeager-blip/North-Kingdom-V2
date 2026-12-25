/* LEGIONS_V2 */
(function(){
  function stripIcon(name, icon){
    var n = String(name || '').trim();
    var ic = String(icon || '').trim();
    if (ic && n.indexOf(ic) !== -1) {
      n = n.replace(ic, '').trim();
    }
    return n.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim() || n;
  }
  function esc(s){
    if (typeof window.__esc === 'function') return window.__esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function render(){
    var D = window.NORTH_DATA || {};
    var raw = D.legions || {};
    var list = [];
    if (Array.isArray(raw)) {
      list = raw.map(function(x, i){ return { key: x.slug || x.id || i, val: x }; });
    } else {
      list = Object.keys(raw).map(function(k){ return { key: k, val: raw[k] }; });
    }

    var container = document.getElementById('legionsGrid')
      || document.getElementById('legionsList')
      || document.querySelector('.legions-grid')
      || document.querySelector('.grid')
      || document.querySelector('main')
      || document.body;

    // If old container inside main, replace content safely by creating wrap
    var wrap = document.createElement('div');
    wrap.className = 'legions-v2-wrap';

    var brand = D.legions_brand || {};
    var headerText = '✠  ♠️ فيالق نورث ♠️  ✠';
    var footerText = brand.footer || '◜♠️Nᴏʀᴛʜ ⋄ Kʏᴏᴅᴀɪ 🎴⇃王国◞';

    var top = document.createElement('div');
    top.className = 'legions-v2-brand';
    top.textContent = headerText;

    var sub = document.createElement('div');
    sub.className = 'legions-v2-sub';
    sub.textContent = 'فيالق مملكة نورث — مواقع تجمع الأعضاء حسب الاهتمام';

    var grid = document.createElement('div');
    grid.className = 'legions-v2-grid';

    list.forEach(function(item){
      var v = item.val || {};
      var icon = v.icon || '🎴';
      var name = stripIcon(v.name || item.key, icon);
      var desc = String(v.desc || '');
      if (/^https?:\/\//i.test(desc)) desc = 'قروب واتساب رسمي — اضغط للانضمام';
      var url = v.link || v.url || '';
      if (!url && /^https?:\/\//i.test(String(v.desc || ''))) url = v.desc;

      var card = document.createElement('div');
      card.className = 'legion-v2-card';

      var icEl = document.createElement('div');
      icEl.className = 'legion-v2-icon';
      icEl.textContent = icon;

      var nmEl = document.createElement('div');
      nmEl.className = 'legion-v2-name';
      nmEl.textContent = name;

      var dsEl = document.createElement('div');
      dsEl.className = 'legion-v2-desc';
      dsEl.textContent = desc || 'قروب واتساب رسمي — اضغط للانضمام';

      card.appendChild(icEl);
      card.appendChild(nmEl);
      card.appendChild(dsEl);

      if (url) {
        var a = document.createElement('a');
        a.className = 'legion-v2-btn';
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'انضم للقروب ↗';
        card.appendChild(a);
      }

      grid.appendChild(card);
    });

    var foot = document.createElement('div');
    foot.className = 'legions-v2-footer';
    foot.textContent = footerText;

    wrap.appendChild(top);
    wrap.appendChild(sub);
    wrap.appendChild(grid);
    wrap.appendChild(foot);

    // Find main or insert into existing container cleanly
    var main = document.querySelector('main') || document.querySelector('.content') || container.parentElement || document.body;
    if (container && container !== document.body && container.id) {
      container.innerHTML = '';
      container.appendChild(wrap);
    } else {
      var old = document.querySelector('.legions-v2-wrap');
      if (old) old.remove();
      main.appendChild(wrap);
    }

    if (typeof window.__startRoyalParticles === 'function') {
      try { window.__startRoyalParticles(); } catch(e) {}
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
