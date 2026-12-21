(function(){
  try{
    var D=window.NORTH_DATA||{}, gs=D.guilds||{};
    var p=new URLSearchParams(location.search);
    var name=p.get('name')||'وائل';
    var found=null;
    for(var k in gs){ var ms=gs[k].members||[]; for(var i=0;i<ms.length;i++){ if(ms[i].name===name){ found=ms[i]; break; } } if(found) break; }
    if(!found){
      var c=document.querySelector('main.container')||document.querySelector('.container');
      if(c) c.innerHTML='<div style="text-align:center;padding:60px 16px;color:#8A9BB0;font-family:inherit"><div style="font-size:44px;margin-bottom:12px">❄\uFE0F</div><h2 style="color:#D6F7FF;font-size:18px;margin-bottom:8px">عضو غير مسجل</h2><p style="font-size:12px">لا يوجد عضو بهذا الاسم في البنك الملكي</p></div>';
      var vb=document.getElementById('vipBtn'); if(vb) vb.remove();
      var md=document.getElementById('vipModal'); if(md) md.remove();
    }
  }catch(e){}
})();
