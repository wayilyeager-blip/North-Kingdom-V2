// auto-extracted page script from division.html

/* ===== inline script #1 ===== */
(function(){
  var D=window.NORTH_DATA||{}, cur=D.currency||'';
  var p=new URLSearchParams(location.search), type=p.get('type')||'legion', slug=p.get('s')||'';
  var src = type==='council' ? (D.councils||{}) : (D.legions||{});
  var key=null,g=null;
  Object.keys(src).forEach(function(k){ var o=src[k]||{}; if(String(o.slug||'').toLowerCase()===String(slug).toLowerCase()){ key=k; g=o; } });
  var ttl=document.getElementById('ttl'), hero=document.getElementById('hero'), members=document.getElementById('members'), mt=document.getElementById('memTitle');
  if(!g){
    ttl.textContent='غير موجود';
    hero.innerHTML='<div style="text-align:center;color:#8A9BB0;padding:30px">القسم غير موجود</div>';
    mt.style.display='none';
    return;
  }
  ttl.textContent=key;
  hero.innerHTML='<div style="font-size:44px;text-align:center;margin-bottom:8px">'+__esc(g.icon||'❄\ufe0f')+'</div><div style="text-align:center;font-size:18px;font-weight:700;color:#fff;margin-bottom:6px">'+__esc(key)+'</div><div style="text-align:center;font-size:12px;color:#8A9BB0;line-height:1.8;margin-bottom:12px">'+__esc(g.desc||'')+'</div><div style="display:flex;justify-content:center;gap:14px;font-size:12px;color:#7BE0FF"><span>الخزينة: '+Number(g.treasury||0).toLocaleString('en-US')+' '+(cur||'')+'</span><span>الأعضاء: '+((g.members||[]).length)+'</span></div>';
  mt.textContent='الأعضاء';
  var ms=g.members||[];
  if(!ms.length){ members.innerHTML='<div style="text-align:center;color:#8A9BB0;padding:18px">لا يوجد أعضاء حاليا\u064b</div>'; return; }
  ms.forEach(function(m){
    var a=document.createElement('a'); a.className='member'; a.href='guild-bank/profile.html?name='+encodeURIComponent(m.name||'');
    a.innerHTML='<div style="display:flex;align-items:center;gap:10px"><div class="avatar">'+__esc((m.name||'?').charAt(0))+'</div><div><div style="font-size:13px;font-weight:600;color:#fff">'+__esc(m.name||'')+'</div><div style="font-size:10px;color:#8A9BB0">'+__esc(m.role||'عضو')+'</div></div></div><div style="font-size:12px;font-weight:700;color:#7BE0FF">'+Number(m.balance||0).toLocaleString('en-US')+' '+(cur||'')+'</div>';
    members.appendChild(a);
  });
})();
