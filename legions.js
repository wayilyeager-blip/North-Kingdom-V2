// auto-extracted page script from legions.html

/* ===== inline script #1 ===== */
(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  document.getElementById('ttl').textContent='الفيالق';
  document.getElementById('sub').textContent='فيالق مملكة نورث — الإشراف والفعاليات والإعلام';
  var grid=document.getElementById('grid'), L=D.legions||{};
  Object.keys(L).forEach(function(k){
    var g=L[k]||{}, a=document.createElement('div');
    a
    a.className='card';
    a.innerHTML='<div class="ic">'+__esc(g.icon||'⚔\ufe0f')+'</div><div class="nm">'+__esc(k)+'</div><div class="tr">'+Number(g.treasury||0).toLocaleString('en-US')+' '+(cur||'')+'</div><div class="sub">'+((g.members||[]).length)+' عضو • '+__esc(g.desc||'')+'</div>';
    grid.appendChild(a);
  });
})();




/* LEGIONS_INTERNAL_CLICK */
(function(){
  function bindLegionCards(){
    var cards = document.querySelectorAll('.legion-v2-card, .legion-card, .card');
    if (!cards.length) return;
    cards.forEach(function(card){
      if (card.dataset && card.dataset.legionClickBound) return;
      var nameEl = card.querySelector('.legion-v2-name, .card-title, h3, h2, .name');
      var name = nameEl ? nameEl.textContent.trim() : '';
      if (!name) name = card.textContent.trim().split('\n')[0].trim();
      if (!name) return;
      if (card.dataset) card.dataset.legionClickBound = '1';
      card.style.cursor = 'pointer';
      card.addEventListener('click', function(e){
        if (e.target && e.target.closest && e.target.closest('a[href^="http"]')) return;
        var url = 'division.html?type=legion&name=' + encodeURIComponent(name);
        location.href = url;
      });
    });
  }
  function run(){ setTimeout(bindLegionCards, 120); setTimeout(bindLegionCards, 500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
