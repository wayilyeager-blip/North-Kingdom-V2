(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  document.getElementById('ttl').textContent='الفيالق';
  document.getElementById('sub').textContent='فيالق مملكة نورث';
  var grid=document.getElementById('grid'), L=D.legions||{};
  Object.keys(L).forEach(function(k){
    var g=L[k]||{}, a=document.createElement('a');
    a.href='division.html?type=legion&s='+encodeURIComponent(g.slug||k);
    a.className='card';
    a.innerHTML='<div class="ic">'+__esc(g.icon||'⚔️')+'</div><div class="nm">'+__esc(k)+'</div><div class="tr">'+Number(g.treasury||0).toLocaleString('en-US')+' '+cur+'</div><div class="sub">'+((g.members||[]).length)+' عضو • '+__esc(g.desc||'')+'</div>';
    grid.appendChild(a);
  });
})();
