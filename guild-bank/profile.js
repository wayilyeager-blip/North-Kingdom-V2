// auto-extracted page script from guild-bank/profile.html


/* ===== auto-converted onerror handlers ===== */
(function(){
  function handle(el){
    var mode = el.getAttribute('data-onerror');
    function fire(){
      if (mode === 'hide-fallback') {
        el.style.display = 'none';
        if (el.nextElementSibling) el.nextElementSibling.style.display = 'flex';
      } else if (mode === 'hide') {
        el.style.display = 'none';
      }
    }
    el.addEventListener('error', fire);
    if (el.complete && el.naturalWidth === 0) fire(); // already failed
  }
  function scan(){
    document.querySelectorAll('[data-onerror]').forEach(handle);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
})();


/* ===== inline script #1 ===== */
(function(){
  if(window.__NU__)return; window.__NU__=1;
  window.__countUp=function(el,target,suf,dur){if(!el)return;dur=dur||1200;target=Number(target)||0;var s=performance.now();function tick(now){var p=Math.min(1,(now-s)/dur);var v=Math.round(target*(1-Math.pow(1-p,3)));el.innerHTML=v.toLocaleString("en-US")+(suf||"");if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);};
  window.__attachTilt=function(el){if(!el||el.__tilt)return;el.__tilt=1;var r;function mv(e){if(e.pointerType&&e.pointerType!=="mouse")return;var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;cancelAnimationFrame(r);r=requestAnimationFrame(function(){el.style.transform="perspective(900px) rotateX("+(-y*6)+"deg) rotateY("+(x*6)+"deg)";});}function lv(){el.style.transform="";el.classList.remove("tilting");}el.addEventListener("pointermove",mv);el.addEventListener("pointerenter",function(){el.classList.add("tilting");});el.addEventListener("pointerleave",lv);};
  window.__rankBadge=function(role){var r=String(role||"").trim();var L={"اللورد":["👑","rank-lord"],"وزير":["🏛\ufe0f","rank-minister"],"مشرف":["🛡\ufe0f","rank-moderator"],"عضو":["🎖\ufe0f","rank-member"]};var m=L[r]||["•","rank-member"];return '<span class="rank-badge '+m[1]+'">'+m[0]+' '+__esc(r)+'</span>';};
  window.__receiptId=function(){return "NRTH-"+new Date().getFullYear()+"-"+Math.random().toString(36).slice(2,7).toUpperCase();};
  window.__memberId=function(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;return "NRTH-VIP-"+String(100000+(h%900000));};
  window.__startRoyalParticles=function(){if(document.getElementById("royalParticles"))return;var c=document.createElement("div");c.id="royalParticles";document.body.appendChild(c);for(var i=0;i<12;i++){var p=document.createElement("div");p.className="royal-particle";p.style.left=(Math.random()*100)+"%";p.style.animationDuration=(9+Math.random()*9)+"s";p.style.animationDelay=(Math.random()*9)+"s";c.appendChild(p);}};
  window.__toast=function(m){var t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}t.textContent=m;t.classList.add("show");clearTimeout(t.__tm);t.__tm=setTimeout(function(){t.classList.remove("show");},2200);};
})();
(function(){
  var D=window.NORTH_DATA||{},cur=D.currency||"بيلي ¥",bot=D.botNumber||"";
  var name=new URLSearchParams(location.search).get("name")||"نورث";
  var member=null,gName="",gIcon="",gs=D.guilds||{};
  var q=String(new URLSearchParams(location.search).get("g")||"").toLowerCase();
function hit(k){
  return q&&(k.toLowerCase()===q||String(gs[k].slug||"").toLowerCase()===q)?1:0;
}
var keys=Object.keys(gs).sort(function(a,b){return hit(b)-hit(a);});
for(var n=0;n<keys.length;n++){
  var g=keys[n],ms=gs[g].members||[];
  for(var i=0;i<ms.length;i++){
    if(ms[i].name===name){member=ms[i];gName=g;gIcon=gs[g].icon||"";break;}
  }
  if(member)break;
}
  function fmt(n){return Number(n||0).toLocaleString("en-US");}
  var role=(member&&member.role)||"عضو",bal=Number((member&&member.balance)||0);
  document.getElementById("p-name").textContent=name;
  var rEl=document.getElementById("p-role");rEl.innerHTML=window.__rankBadge(role);if(role==="اللورد")rEl.classList.add("rank-lord");
  document.getElementById("p-guild").textContent=(gIcon?gIcon+" ":"")+(gName||"غير محدد");
  window.__countUp(document.getElementById("p-balance"),bal,' <span>'+__esc(cur)+'</span>');
  var av=document.getElementById("p-avatar");if(member&&member.avatar)av.innerHTML='<img src="'+__esc(window.__avatarUrl(member.avatar))+'">';else av.textContent=name.charAt(0);
  var mid=window.__memberId(name);document.getElementById("p-member-id").textContent=mid;
  document.getElementById("copyId").onclick=function(){function ok(){window.__toast("تم نسخ رقم العضوية");}if(navigator.clipboard){navigator.clipboard.writeText(mid).then(ok).catch(function(){window.__toast(mid);});}else window.__toast(mid);};
  function openBot(a){
    if(!bot){ if(window.__toast) window.__toast("رقم البوت غير متاح حالياً"); else alert("رقم البوت غير متاح حالياً"); return; }window.open("https://wa.me/"+bot+"?text="+encodeURIComponent(a+": "+name+" — "+window.__receiptId()),"_blank");}
  document.querySelectorAll("[data-action]").forEach(function(el){el.onclick=function(e){e.preventDefault();openBot(el.getAttribute("data-action")||"تحويل");};});
  var ops=(D.operations&&D.operations[name])||[],opEl=document.getElementById("ops-list");
  if(!ops.length)opEl.innerHTML='<div class="empty">لا توجد عمليات مسجلة لهذا العضو</div>';
  else ops.forEach(function(o){var pos=o.type==="in",d=document.createElement("div");d.className="transaction-item";d.innerHTML='<div class="trans-left"><div class="trans-icon">'+(pos?"🏦":"💸")+'</div><div class="trans-details"><h4>'+__esc(o.title)+'</h4><p>'+__esc(o.subtitle||"")+' • '+__esc(o.date||"")+'</p><small class="receipt">'+__esc(o.id||"")+' • '+__esc(o.status||"مكتملة")+'</small></div></div><div class="trans-amount '+(pos?"positive":"")+'">'+(pos?"+ ":"- ")+fmt(o.amount)+' '+__esc(cur)+'</div>';opEl.appendChild(d);});
  window.__attachTilt(document.getElementById("balance-card"));window.__startRoyalParticles();
})();

/* ===== inline script #2 ===== */
(function(){
  var D=window.NORTH_DATA||{},name=new URLSearchParams(location.search).get("name")||"نورث",prof={name:name,role:"عضو",balance:0,guild:"",icon:""},gs=D.guilds||{};
  for(var g in gs){var ms=gs[g].members||[];for(var i=0;i<ms.length;i++){if(ms[i].name===name){prof={name:ms[i].name,role:ms[i].role||"عضو",balance:ms[i].balance||0,guild:g,icon:gs[g].icon||""};break;}}}
  var btn=document.getElementById("vipBtn");if(!btn)return;
  var m=document.createElement("div");m.id="vipModal";m.innerHTML='<div class="vip-box"><canvas id="vipCanvas" width="1080" height="1350" style="display:none"></canvas><img id="vipPreview" alt="" style="display:block;max-width:100%;max-height:70vh;width:auto;height:auto;border-radius:14px;margin:0 auto 12px"><div class="vip-actions"><button class="vip-share">مشاركة</button><button class="vip-save">حفظ الصورة</button><button class="vip-close">إغلاق</button></div></div>';document.body.appendChild(m);
  var cv=document.getElementById("vipCanvas");
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function loadImg(s){return new Promise(function(r){var i=new Image();if(/^https?:\/\//i.test(s)){i.crossOrigin="anonymous";}i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=s;});}
  var logo=null;
  async function draw(){
    if(document.fonts&&document.fonts.ready){try{await document.fonts.ready;}catch(e){}}
    if(!logo)logo=await loadImg("logo.png");
    var c=cv.getContext("2d"),W=cv.width,H=cv.height,bg=c.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,"#0A1A2E");bg.addColorStop(.5,"#07111C");bg.addColorStop(1,"#050811");c.fillStyle=bg;c.fillRect(0,0,W,H);
    var rg=c.createRadialGradient(W/2,H*.2,20,W/2,H*.2,W*.8);rg.addColorStop(0,"rgba(0,212,255,.2)");rg.addColorStop(1,"rgba(0,212,255,0)");c.fillStyle=rg;c.fillRect(0,0,W,H);
    c.strokeStyle="#00D4FF";c.lineWidth=10;rr(c,28,28,W-56,H-56,48);c.stroke();c.strokeStyle="rgba(201,214,227,.3)";c.lineWidth=2;rr(c,52,52,W-104,H-104,34);c.stroke();
    c.textAlign="center";c.textBaseline="middle";var cx=W/2,cy=165,rad=64;
    if(logo){c.save();c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.clip();var s=Math.max(rad*2/logo.width,rad*2/logo.height);c.drawImage(logo,cx-logo.width*s/2,cy-logo.height*s/2,logo.width*s,logo.height*s);c.restore();}else{c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fillStyle="rgba(0,212,255,.12)";c.fill();c.fillStyle="#7BE0FF";c.font='700 62px "IBM Plex Sans Arabic",sans-serif';c.fillText("N",cx,cy+4);}
    c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.strokeStyle="#00D4FF";c.lineWidth=4;c.stroke();
    c.direction="rtl";c.fillStyle="#D6F7FF";c.font='700 54px "IBM Plex Sans Arabic",sans-serif';c.fillText("مملكة نورث",W/2,285);
    c.fillStyle="#8A9BB0";c.font='500 26px "IBM Plex Sans Arabic",sans-serif';c.fillText("البنك الملكي • NORTH KINGDOM",W/2,332);
    c.font='700 28px "IBM Plex Sans Arabic",sans-serif';var tw=c.measureText("بطاقة عضوية VIP").width+80;rr(c,W/2-tw/2,368,tw,56,28);c.fillStyle="rgba(0,212,255,.14)";c.fill();c.strokeStyle="rgba(123,224,255,.65)";c.stroke();c.fillStyle="#7BE0FF";c.fillText("بطاقة عضوية VIP",W/2,397);
    rr(c,W/2-70,480,140,140,30);c.fillStyle="#0E2238";c.fill();
var _avSrc=prof.avatar||"";if(!_avSrc){try{var _gsx=(window.NORTH_DATA&&window.NORTH_DATA.guilds)||{};for(var _gx in _gsx){var _mxs=_gsx[_gx].members||[];for(var _ix=0;_ix<_mxs.length;_ix++){if(_mxs[_ix].name===prof.name){_avSrc=_mxs[_ix].avatar||"";break;}}if(_avSrc)break;}}catch(e){}}
var _okAv=false;
if(_avSrc){try{var _aimg=await loadImg(window.__avatarUrl(_avSrc));if(_aimg){c.save();rr(c,W/2-70,480,140,140,30);c.clip();var _sc=Math.max(140/_aimg.width,140/_aimg.height);var _dw=_aimg.width*_sc,_dh=_aimg.height*_sc;c.drawImage(_aimg,W/2-_dw/2,550-_dh/2,_dw,_dh);c.restore();_okAv=true;}}catch(e){}}
if(!_okAv){c.fillStyle="#7BE0FF";c.font='700 62px "IBM Plex Sans Arabic",sans-serif';c.fillText((prof.name||"?").charAt(0),W/2,554);}
c.strokeStyle="#C9D6E3";c.lineWidth=3;rr(c,W/2-70,480,140,140,30);c.stroke();
    c.fillStyle="#EDEDED";c.font='700 68px "IBM Plex Sans Arabic",sans-serif';c.fillText(prof.name,W/2,695);
    var rw=c.measureText(prof.role).width+64;rr(c,W/2-rw/2,738,rw,52,26);c.fillStyle="rgba(0,212,255,.14)";c.fill();c.fillStyle="#7BE0FF";c.fillText(prof.role,W/2,765);
    c.fillStyle="#8A9BB0";c.font='500 28px "IBM Plex Sans Arabic",sans-serif';c.fillText("النقابة • "+(prof.icon||"")+" "+(prof.guild||"-"),W/2,842);
    c.font='500 24px "IBM Plex Sans Arabic",sans-serif';c.fillText("الرصيد",W/2,915);c.fillStyle="#7BE0FF";c.font='700 66px "IBM Plex Sans Arabic",sans-serif';c.fillText(Number(prof.balance||0).toLocaleString("en-US")+" "+(D.currency||"بيلي ¥"),W/2,985);
    c.strokeStyle="rgba(201,214,227,.22)";c.beginPath();c.moveTo(220,1048);c.lineTo(W-220,1048);c.stroke();
    c.fillStyle="#C9D6E3";c.font='500 25px "IBM Plex Sans Arabic",sans-serif';c.fillText("رقم العضوية: "+window.__memberId(prof.name),W/2,1105);c.fillText("تاريخ الإصدار: "+new Date().toLocaleDateString("en-GB"),W/2,1150);
    c.fillStyle="#7BE0FF";c.font='600 24px "IBM Plex Sans Arabic",sans-serif';c.fillText("عضوية معتمدة • للعرض فقط",W/2,1218);
    c.fillStyle="#C9D6E3";c.font='500 20px "IBM Plex Sans Arabic",sans-serif';c.fillText("صقيع الشمال، وهيبة وجلال",W/2,1256);
  }
  function dl(){cv.toBlob(function(b){var a=document.createElement("a"),u=URL.createObjectURL(b);a.href=u;a.download="North-VIP-"+prof.name+".png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);},"image/png");}
  btn.onclick=async function(){try{await draw();var _pv=document.getElementById("vipPreview");if(_pv){try{var _cv=document.getElementById("vipCanvas")||(typeof cv!=="undefined"?cv:null);if(_cv)_pv.src=_cv.toDataURL("image/png");}catch(_e){console.log("preview err:",_e);}}m.classList.add("open");}catch(e){window.__toast("تعذر إنشاء البطاقة");}};
  m.querySelector(".vip-save").onclick=dl;
  m.querySelector(".vip-close").onclick=function(){m.classList.remove("open");};
  m.onclick=function(e){if(e.target===m)m.classList.remove("open");};
  m.querySelector(".vip-share").onclick=async function(){cv.toBlob(async function(b){var f=new File([b],"North-VIP-"+prof.name+".png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"North Kingdom VIP"});return;}catch(e){}}dl();},"image/png");};
})();

/* ===== inline script #3 ===== */
(function(){try{var p=new URLSearchParams(location.search),g=p.get("g");if(!g)return;var a=document.querySelector(".back-btn");if(a)a.setAttribute("href","guild.html?g="+encodeURIComponent(g));}catch(e){}})();

/* ===== inline script #4 ===== */
(function(){
  if (window.__ROYAL_SEAL_SNOW__) {
    var p = document.getElementById('royalParticles');
    if (p) p.remove();
  }
})();

/* ===== inline script #5 ===== */
(function(){
  function init(){
    var box=document.getElementById('p-avatar'); if(!box) return;
    var name=new URLSearchParams(location.search).get('name')|| 'نورث';
    var file=document.getElementById('avatarFile');
    if(!file){ file=document.createElement('input'); file.type='file'; file.accept='image/*'; file.id='avatarFile'; file.style.display='none'; document.body.appendChild(file); }
    box.style.position='relative'; box.style.cursor='pointer';
    var badge=document.createElement('span'); badge.textContent='📷'; badge.className='avatar-edit-badge';
    badge.style.cssText='position:absolute;bottom:-6px;left:-6px;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid #C9D6E3;box-shadow:0 4px 10px rgba(0,0,0,.4)';
    if(!box.querySelector('.avatar-edit-badge')) box.appendChild(badge);
    box.onclick=function(e){ e.preventDefault(); file.click(); };
    file.onchange=function(){
      var f=file.files&&file.files[0]; if(!f) return;
      window.__avatars.resizeFile(f,256,0.78).then(function(dataUrl){
        window.__avatars.set(name,dataUrl);
        var D=window.NORTH_DATA||{},gs=D.guilds||{};
        for(var k in gs){ (gs[k].members||[]).forEach(function(m){ if(m.name===name) m.avatar=dataUrl; }); }
        box.innerHTML='<img src="'+dataUrl+'" alt="">'; box.appendChild(badge);
        if(window.__toast) window.__toast('تم حفظ الصورة على جهازك'); else alert('تم حفظ الصورة على جهازك');
      }).catch(function(){ alert('تعذر قراءة الصورة'); });
      file.value='';
    };
    var cp=document.getElementById('copyId');
    if(cp&&cp.parentNode&&!document.getElementById('goAvatars')){
      var a=document.createElement('a'); a.id='goAvatars'; a.href='guilds.html'; a.textContent='🖼️ إدارة صور الأعضاء';
      a.style.cssText='display:block;text-align:center;margin-top:8px;font-size:11px;color:#7BE0FF;text-decoration:none';
      cp.parentNode.insertBefore(a,cp.nextSibling);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();


/* NORTH_PROFILE_CLEANUP */
(function(){
  function norm(s){ return String(s == null ? '' : s).trim(); }
  var exactBan = [
    'إدارة صور الأعضاء', 'ادارة صور الاعضاء', 'صور الأعضاء',
    'كشف حساب', 'سحب', 'تحويل', 'إيداع', 'ايداع',
    'إدارة الصور', 'ادارة الصور'
  ];
  function isBanned(txt){
    var t = norm(txt);
    if (!t) return false;
    for (var i = 0; i < exactBan.length; i++) {
      if (t === exactBan[i]) return true;
    }
    // لو الزر/العنصر نصه يجمع أكثر من كلمة مثل "سحب" مع أيقونة
    if (t.length <= 30 && /(كشف حساب|إدارة صور الأعضاء|ادارة صور الاعضاء|^سحب$|^تحويل$|^إيداع$|^ايداع$)/.test(t)) return true;
    return false;
  }
  function clean(){
    try {
      // احذف روابط/أزرار/بطاقات تطابق النصوص الممنوعة
      var nodes = document.querySelectorAll('button, a, [role="button"], .btn, .card, .action-card, div, li');
      var toRemove = [];
      nodes.forEach(function(el){
        var t = norm(el.textContent);
        if (!t || t.length > 60) return;
        if (isBanned(t)) {
          // ارفع لأقرب حاوية قابلة للنقر/بطاقة صغيرة
          var target = el;
          var p = el.closest('button, a, [role="button"], .btn, .action-card, .card, .grid > *');
          if (p && norm(p.textContent).length <= 60) target = p;
          toRemove.push(target);
        }
      });
      toRemove.forEach(function(el){ try { el.remove(); } catch(e) {} });

      // احذف أي رابط يشير إلى guilds.html من صفحة العضو
      document.querySelectorAll('a[href*="guilds.html"], button[data-avatars]').forEach(function(el){
        // لكن لو الصفحة نفسها guilds.html لا تحذف الروابط المؤدية للبقاء؟ هنا نحن في profile
        if (location.pathname.indexOf('profile.html') !== -1) el.remove();
      });
    } catch(e) {}
  }
  function run(){ setTimeout(clean, 30); setTimeout(clean, 250); setTimeout(clean, 700); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();

/* VAGRANT_PROFILE_SEARCH */
(function(){try{var D=window.NORTH_DATA||{};if(!D.vagrants)return;var qs=new URLSearchParams(location.search);var nm=qs.get('name')||'';if(!nm)return;if(document.body.textContent.indexOf('عضو غير مسجل')!==-1){for(var gk in D.vagrants){var ms=(D.vagrants[gk]||{}).members||[];for(var i=0;i<ms.length;i++){if(ms[i]&&ms[i].name===nm){location.href=location.pathname+'?name='+encodeURIComponent(nm)+'&g='+encodeURIComponent(gk);return;}}}}}catch(e){}})();