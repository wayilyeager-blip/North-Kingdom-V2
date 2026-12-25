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




/* SAFE_LEGIONS_INTERNAL_CLICK_V2 */
(function(){
  function bind(){
    var cards = document.querySelectorAll('.legion-v2-card, .legion-card, .card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.dataset && card.dataset.legionBoundV2) continue;
      var nameEl = card.querySelector('.legion-v2-name, .card-title, h3, h2, .name');
      var name = nameEl ? nameEl.textContent.trim() : '';
      if (!name) continue;
      if (card.dataset) card.dataset.legionBoundV2 = '1';
      card.style.cursor = 'pointer';
      card.addEventListener('click', function(e){
        if (e.target && e.target.closest && e.target.closest('a[href^="http"]')) return;
        window.location.href = 'division.html?type=legion&name=' + encodeURIComponent(name);
      });
    }
  }
  setTimeout(bind, 120);
  setTimeout(bind, 500);
})();
