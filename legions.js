// auto-extracted page script from legions.html

/* ===== inline script #1 ===== */
(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  document.getElementById('ttl').textContent='الفيالق';
  document.getElementById('sub').textContent='فيالق مملكة نورث — مواقع تجمع الأعضاء حسب الاهتمام';
  var grid=document.getElementById('grid'), L=D.legions||{};
  Object.keys(L).forEach(function(k){
    var g=L[k]||{}, a=document.createElement('a');
    a.href='division.html?type=legion&s='+encodeURIComponent(g.slug||k);
    a.className='card';
    a.innerHTML='<div class="ic">'+__esc(g.icon||'❄\ufe0f')+'</div><div class="nm">'+__esc(k)+'</div><div class="tr">'+Number(g.treasury||0).toLocaleString('en-US')+' '+(cur||'')+'</div><div class="sub">'+((g.members||[]).length)+' عضو • '+__esc(g.desc||'')+'</div>';
    grid.appendChild(a);
  });
})();
