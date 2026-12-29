(function(){
  var D=window.NORTH_DATA||{},cur=D.currency||'بيلي ¥';
  var params=new URLSearchParams(location.search),key=params.get('g')||'',gs=D.guilds||{},g=gs[key];
  if(!g){for(var kk in gs){var sl=(gs[kk].slug||'').toLowerCase();if(sl===String(key).toLowerCase()){g=gs[kk];key=kk;break;}}}
  if(!g&&String(key).toLowerCase()==='soul'){g={name:'نقابة سول',slug:'soul',members:[]};gs[key]=g;}
  if(!g)return;
  var slug=g.slug||String(key).toLowerCase(),bot=D.botNumber||'';
  var members=g.members||[],lord='-';
  members.forEach(function(m){if(/^(ال)?لورد$/.test(m.role||''))lord=m.name;});
  var st=document.createElement('style');
  st.textContent=".guild-tools{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:0 0 18px}.guild-tools button{background:#0B1424;border:1px solid rgba(123,224,255,.2);color:#D6F7FF;font-family:'IBM Plex Sans Arabic',sans-serif;font-size:11px;font-weight:600;padding:11px 6px;border-radius:14px;cursor:pointer}.guild-tools button:active{transform:scale(.96)}.guild-meta{font-size:11px;color:#7BE0FF;margin-top:8px}.g-copy-members{width:100%;margin:0 0 12px;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.35);color:#7BE0FF;border-radius:12px;padding:10px;font-family:inherit;font-weight:600;font-size:12px;cursor:pointer}#gModal{position:fixed;inset:0;z-index:3000;background:rgba(2,5,10,.86);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px}#gModal.open{display:flex}.g-box{background:#07111C;border:1px solid rgba(0,212,255,.4);border-radius:20px;padding:14px;max-width:94vw;max-height:94vh;overflow:auto;text-align:center}.g-box canvas{max-width:100%;max-height:70vh;width:auto;height:auto;border-radius:14px;margin:0 auto 12px}.g-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.g-btns button{border:0;border-radius:12px;padding:10px 16px;font-family:inherit;font-weight:700;font-size:13px;cursor:pointer}.g-share{background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811}.g-save{background:#0E2238;color:#7BE0FF;border:1px solid rgba(123,224,255,.35)!important}.g-close{background:transparent;color:#8A9BB0}";
  document.head.appendChild(st);
  function toast(msg){var t=document.getElementById('gToast');if(!t){t=document.createElement('div');t.id='gToast';t.style.cssText='position:fixed;bottom:96px;left:50%;transform:translateX(-50%);background:#0B1424;border:1px solid rgba(0,212,255,.35);color:#D6F7FF;padding:10px 16px;border-radius:12px;font-family:inherit;font-size:12px;z-index:4000;transition:.3s;opacity:0;pointer-events:none';document.body.appendChild(t);}t.textContent=msg;t.style.opacity='1';clearTimeout(t.__tm);t.__tm=setTimeout(function(){t.style.opacity='0';},2000);}
  function guildLink(){return location.origin+location.pathname+'?g='+encodeURIComponent(slug);}
  var bank=document.querySelector('.bank-card');
  if(bank){
    var meta=document.createElement('div');meta.className='guild-meta';
    meta.textContent='اللورد: '+lord+' • '+members.length+' عضو';
    bank.appendChild(meta);
    var tools=document.createElement('div');tools.className='guild-tools';
    tools.innerHTML='<button type="button" id="gCopyLink">نسخ رابط النقابة</button><button type="button" id="gCardBtn">بطاقة النقابة</button><button type="button" id="gJoinBtn">طلب انضمام</button>';
    bank.parentNode.insertBefore(tools,bank.nextSibling);
    if(tools&&!document.getElementById('gPhotosBtn')){
      var pb=document.createElement('button'); pb.type='button'; pb.id='gPhotosBtn'; pb.textContent='🖼️ صور الأعضاء';
      pb.onclick=function(){ location.href='guilds.html?g='+encodeURIComponent(slug); };
      tools.appendChild(pb);
    }
  }
  var header=document.querySelector('.section-header');
  if(header){
    var cnt=document.getElementById('members-count');
    if(!cnt){cnt=document.createElement('span');cnt.id='members-count';cnt.style.cssText='font-size:12px;color:#7BE0FF';header.appendChild(cnt);}
    cnt.textContent=members.length+' عضو';
  }
  var memContainer=document.getElementById('members-container');
  if(memContainer){
    var cm=document.createElement('button');cm.type='button';cm.className='g-copy-members';
    cm.textContent='نسخ قائمة الأعضاء';
    memContainer.parentNode.insertBefore(cm,memContainer);
    cm.onclick=function(){
      var txt=members.map(function(m){return '- '+m.name+' ('+(m.role||'عضو')+'): '+Number(m.balance||0).toLocaleString('en-US')+' '+cur;}).join('\n');
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('تم نسخ قائمة الأعضاء');}).catch(function(){toast(txt);});}else toast(txt);
    };
  }
  document.querySelectorAll('#members-container a').forEach(function(a){
    try{var u=new URL(a.href,location.href);if(u.pathname.indexOf('profile.html')!==-1&&!u.searchParams.get('g')){u.searchParams.set('g',slug);a.href='profile.html?'+u.searchParams.toString();}}catch(e){}
  });
  var cl=document.getElementById('gCopyLink');
  if(cl)cl.onclick=function(){var link=guildLink();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(function(){toast('تم نسخ رابط النقابة');}).catch(function(){toast(link);});}else toast(link);};
  var jb=document.getElementById('gJoinBtn');
  if(jb)jb.onclick=function(){if(!bot){if(window.__toast)window.__toast('رقم البوت غير متاح حالياً');else alert('رقم البوت غير متاح حالياً');return;}var rid='NRTH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();var msg='طلب انضمام لنقابة '+key+' — عضو جديد — '+rid;window.open('https://wa.me/'+bot+'?text='+encodeURIComponent(msg),'_blank');};
  var cardBtn=document.getElementById('gCardBtn');
  if(cardBtn){
    var modal=document.createElement('div');modal.id='gModal';
    modal.innerHTML='<div class="g-box"><canvas id="gCanvas" width="1080" height="1350" style="display:none"></canvas><img id="gPreview" alt="" style="display:block;max-width:100%;max-height:70vh;width:auto;height:auto;border-radius:14px;margin:0 auto 12px"><div class="g-btns"><button type="button" class="g-share">مشاركة</button><button type="button" class="g-save">حفظ الصورة</button><button type="button" class="g-close">إغلاق</button></div></div>';
    document.body.appendChild(modal);
    var cv=document.getElementById('gCanvas');
    function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
    function loadImg(s){return new Promise(function(res){var i=new Image();i.onload=function(){res(i);};i.onerror=function(){res(null);};i.src=s;});}
    var logo=null,busy=false;
    function gid(){var h=0;for(var i=0;i<slug.length;i++)h=(h*31+slug.charCodeAt(i))>>>0;return 'NRTH-GLD-'+String(100000+(h%900000));}
    async function draw(){
      if(busy)return;busy=true;
      try{
        if(document.fonts&&document.fonts.ready){try{await document.fonts.ready;}catch(e){}}
        if(!logo)logo=await loadImg('logo.png');
        var c=cv.getContext('2d'),W=cv.width,H=cv.height;
        var bg=c.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0A1A2E');bg.addColorStop(.5,'#07111C');bg.addColorStop(1,'#050811');c.fillStyle=bg;c.fillRect(0,0,W,H);
        var rg=c.createRadialGradient(W/2,H*.2,20,W/2,H*.2,W*.8);rg.addColorStop(0,'rgba(0,212,255,.2)');rg.addColorStop(1,'rgba(0,212,255,0)');c.fillStyle=rg;c.fillRect(0,0,W,H);
        c.strokeStyle='#00D4FF';c.lineWidth=10;rr(c,28,28,W-56,H-56,48);c.stroke();
        c.strokeStyle='rgba(201,214,227,.3)';c.lineWidth=2;rr(c,52,52,W-104,H-104,34);c.stroke();
        c.textAlign='center';c.textBaseline='middle';
        var cx=W/2,cy=170,rad=70;
        c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fillStyle='rgba(0,212,255,.12)';c.fill();c.strokeStyle='#00D4FF';c.lineWidth=4;c.stroke();
        c.fillStyle='#7BE0FF';c.font='700 60px "IBM Plex Sans Arabic",sans-serif';c.fillText(g.icon||'❄\ufe0f',cx,cy+4);
        c.direction='rtl';
        c.fillStyle='#D6F7FF';c.font='700 52px "IBM Plex Sans Arabic",sans-serif';c.fillText(key,W/2,300);
        c.fillStyle='#8A9BB0';c.font='500 26px "IBM Plex Sans Arabic",sans-serif';c.fillText('مملكة نورث • البنك الملكي',W/2,348);
        c.font='700 28px "IBM Plex Sans Arabic",sans-serif';
        var t='بوابة النقابة الرسمية';var tw=c.measureText(t).width+80;
        rr(c,W/2-tw/2,386,tw,56,28);c.fillStyle='rgba(0,212,255,.14)';c.fill();c.strokeStyle='rgba(123,224,255,.65)';c.lineWidth=2;c.stroke();
        c.fillStyle='#7BE0FF';c.fillText(t,W/2,415);
        c.fillStyle='#8A9BB0';c.font='500 26px "IBM Plex Sans Arabic",sans-serif';c.fillText('خزينة النقابة',W/2,500);
        c.fillStyle='#C9D6E3';c.font='500 22px "IBM Plex Sans Arabic",sans-serif';c.fillText('نقابة سول',W/2,455);
        c.fillStyle='#7BE0FF';c.font='700 64px "IBM Plex Sans Arabic",sans-serif';c.fillText(Number(g.treasury||0).toLocaleString('en-US')+' '+cur,W/2,570);
        c.strokeStyle='rgba(201,214,227,.22)';c.beginPath();c.moveTo(200,630);c.lineTo(W-200,630);c.stroke();
        c.fillStyle='#EDEDED';c.font='700 44px "IBM Plex Sans Arabic",sans-serif';c.fillText('اللورد: '+lord,W/2,700);
        c.fillStyle='#C9D6E3';c.font='500 28px "IBM Plex Sans Arabic",sans-serif';c.fillText(members.length+' عضو مسجل',W/2,755);
        c.fillStyle='#8A9BB0';c.font='500 26px "IBM Plex Sans Arabic",sans-serif';
        var list=members.slice(0,5);
        for(var i=0;i<list.length;i++){c.fillText(list[i].name+' • '+(list[i].role||'عضو'),W/2,830+i*48);}
        c.fillStyle='#8A9BB0';c.font='500 24px "IBM Plex Sans Arabic",sans-serif';
        c.fillText('رقم النقابة: '+gid(),W/2,1120);
        c.fillText('تاريخ الإصدار: '+new Date().toLocaleDateString('en-GB'),W/2,1165);
        c.fillStyle='#7BE0FF';c.font='600 24px "IBM Plex Sans Arabic",sans-serif';c.fillText('عضوية معتمدة • للعرض فقط',W/2,1230);
        c.fillStyle='#C9D6E3';c.font='500 20px "IBM Plex Sans Arabic",sans-serif';c.fillText('صقيع الشمال، وهيبة وجلال',W/2,1268);
      } finally { busy=false; }
    }
    function dl(){cv.toBlob(function(b){var a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download='North-Guild-'+slug+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);},'image/png');}
    cardBtn.onclick=async function(){try{await draw();var _pv=document.getElementById("gPreview");if(_pv){try{var _cv=document.getElementById("gCanvas")||(typeof cv!=="undefined"?cv:null);if(_cv)_pv.src=_cv.toDataURL("image/png");}catch(_e){console.log("preview err:",_e);}}modal.classList.add('open');}catch(e){toast('تعذر إنشاء البطاقة');}};
    modal.querySelector('.g-save').onclick=dl;
    modal.querySelector('.g-close').onclick=function(){modal.classList.remove('open');};
    modal.onclick=function(e){if(e.target===modal)modal.classList.remove('open');};
    modal.querySelector('.g-share').onclick=function(){cv.toBlob(async function(b){var f=new File([b],'North-Guild-'+slug+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'North Kingdom Guild',text:guildLink()});return;}catch(e){}}dl();},'image/png');};
  }
  if(window.__attachTilt&&bank)window.__attachTilt(bank);
  if(window.__startRoyalParticles)window.__startRoyalParticles();
})();
