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




/* SAFE_LEGION_CLICK_V3 */
(function(){
  function bind(){
    var cards = document.querySelectorAll('.legion-v2-card, .legion-card, .card');
    for (var i=0; i<cards.length; i++) {
      var c = cards[i];
      if (c.dataset && c.dataset.legClickV3) continue;
      var nmEl = c.querySelector('.legion-v2-name, .card-title, h3, h2, .name');
      var nm = nmEl ? nmEl.textContent.trim() : '';
      if (!nm) continue;
      c.dataset.legClickV3 = '1';
      c.style.cursor = 'pointer';
      c.addEventListener('click', function(){
        location.href = 'division.html?type=legion&name=' + encodeURIComponent(nm);
      });
    }
  }
  setTimeout(bind, 100);
  setTimeout(bind, 400);
})();
