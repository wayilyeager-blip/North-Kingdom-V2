(function(){
  try{
    var D=window.NORTH_DATA||{}, gs=D.guilds||{};
    var p=new URLSearchParams(location.search);
    var name=p.get('name')||'\u0648\u0627\u0626\u0644';
    var found=null;
    for(var k in gs){ var ms=gs[k].members||[]; for(var i=0;i<ms.length;i++){ if(ms[i].name===name){ found=ms[i]; break; } } if(found) break; }
    if(!found){
      var c=document.querySelector('main.container')||document.querySelector('.container');
      if(c) c.innerHTML='<div style="text-align:center;padding:60px 16px;color:#8A9BB0;font-family:inherit"><div style="font-size:44px;margin-bottom:12px">\u2744\uFE0F</div><h2 style="color:#D6F7FF;font-size:18px;margin-bottom:8px">\u0639\u0636\u0648 \u063a\u064a\u0631 \u0645\u0633\u062c\u0644</h2><p style="font-size:12px">\u0644\u0627 \u064a\u0648\u062c\u062f \u0639\u0636\u0648 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645 \u0641\u064a \u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0644\u0643\u064a</p></div>';
      var vb=document.getElementById('vipBtn'); if(vb) vb.remove();
      var md=document.getElementById('vipModal'); if(md) md.remove();
    }
  }catch(e){}
})();
