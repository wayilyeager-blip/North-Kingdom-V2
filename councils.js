// auto-extracted page script from councils.html

/* ===== inline script #1 ===== */
(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  document.getElementById('ttl').textContent='المجالس';
  document.getElementById('sub').textContent='مجالس مملكة نورث — الإشراف والفعاليات والإعلام';
  var grid=document.getElementById('grid'), L=D.councils||{};
  Object.keys(L).forEach(function(k){
    var g=L[k]||{}, a=document.createElement('a');
    a.href='division.html?type=council&s='+encodeURIComponent(g.slug||k);
    a.className='card';
    a.innerHTML='<div class="ic">'+__esc(g.icon||'⚔\ufe0f')+'</div><div class="nm">'+__esc(k)+'</div><div class="tr">'+Number(g.treasury||0).toLocaleString('en-US')+' '+(cur||'')+'</div><div class="sub">'+((g.members||[]).length)+' عضو • '+__esc(g.desc||'')+'</div>';
    grid.appendChild(a);
  });
})();
