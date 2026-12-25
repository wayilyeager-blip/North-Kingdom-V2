// auto-extracted page script from legions.html

/* ===== inline script #1 ===== */
(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  document.getElementById('ttl').textContent='الفيالق';
  document.getElementById('sub').textContent='مجالس مملكة نورث — الإشراف والفعاليات والإعلام';
  var grid=document.getElementById('grid'), L=D.legions||{};
  Object.keys(L).forEach(function(k){
    var g=L[k]||{}, a=document.createElement('a');
    a.href='division.html?type=council&s='+encodeURIComponent(g.slug||k);
    a.className='card';
    a.innerHTML='<div class="ic">'+__esc(g.icon||'⚔\ufe0f')+'</div><div class="nm">'+__esc(k)+'</div><div class="tr">'+Number(g.treasury||0).toLocaleString('en-US')+' '+(cur||'')+'</div><div class="sub">'+((g.members||[]).length)+' عضو • '+__esc(g.desc||'')+'</div>';
    grid.appendChild(a);
  });
})();


/* LEGION_LINK_BINDER */
(function(){
  function bind(){
    var D = window.NORTH_DATA || {};
    var raw = D.legions || {};
    var list = Array.isArray(raw) ? raw : Object.keys(raw).map(function(k){ return Object.assign({name:k}, raw[k]); });
    var links = {};
    list.forEach(function(v){
      var nm = v.name || '';
      var u = v.link || v.url || '';
      if (!u && /^https?:\/\//i.test(String(v.desc||''))) u = v.desc;
      if (nm && u) links[nm] = u;
    });
    var containers = document.querySelectorAll('main, #legions, #legionsGrid, .grid, .cards');
    var cards = document.querySelectorAll('.card, .guild-card, .council-card, .legion-card, [data-card]');
    if (!cards.length && containers.length) {
      var grid = containers[0].querySelector('div') || containers[0];
      cards = grid.children || [];
    }
    Array.prototype.forEach.call(cards, function(card){
      if (!card || card.dataset && card.dataset.legionBound) return;
      var txt = card.textContent || '';
      var found = '';
      for (var nm in links) { if (txt.indexOf(nm) !== -1) { found = links[nm]; break; } }
      if (found) {
        if (card.dataset) card.dataset.legionBound = '1';
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e){
          if (e.target && e.target.closest && e.target.closest('a')) return;
          window.open(found, '_blank', 'noopener');
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(bind, 100); setTimeout(bind, 500); });
  else { setTimeout(bind, 100); setTimeout(bind, 500); }
})();
