(function(){
  var D=window.NORTH_DATA||{}, gs=D.guilds||{};
  var params=new URLSearchParams(location.search), key=params.get('g')||'';
  var g=gs[key]; if(!g){ for(var k in gs){ if(String(gs[k].slug||'').toLowerCase()===String(key).toLowerCase()){ g=gs[k]; key=k; break; } } }
  if(!g) return;
  var slug=String(g.slug||key.toLowerCase());
  var apiUrl=(D.collectApiUrl||'').replace(/\/$/,'');
  var tokenKey='north_api_token';
  function getToken(){ try{ return localStorage.getItem(tokenKey)||''; }catch(e){ return ''; } }
  function setToken(t){ try{ localStorage.setItem(tokenKey, t||''); }catch(e){} }
  function askToken(){
    return new Promise(function(res){
      var m=document.getElementById('tokenModal');
      if(!m){
        m=document.createElement('div'); m.id='tokenModal';
        m.style.cssText='position:fixed;inset:0;z-index:3000;background:rgba(2,5,10,.9);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px';
        m.innerHTML='<div style="background:#07111C;border:1px solid rgba(0,212,255,.4);border-radius:18px;padding:16px;max-width:420px;width:100%"><h3 style="color:#D6F7FF;font-size:14px;margin-bottom:8px">رمز التحصيل</h3><p style="color:#8A9BB0;font-size:11px;margin-bottom:10px">أدخله مرة واحدة وينحفظ على جهازك.</p><input id="tokenInput" type="password" style="width:100%;background:#0B1424;border:1px solid rgba(123,224,255,.25);border-radius:10px;color:#EDEDED;padding:10px;font-family:inherit;margin-bottom:10px"><div style="display:flex;gap:8px;justify-content:flex-end"><button id="tokenCancel" style="background:#0E2238;color:#7BE0FF;border:1px solid rgba(123,224,255,.35);border-radius:10px;padding:8px 14px;font-family:inherit;font-weight:600;font-size:12px;cursor:pointer">إلغاء</button><button id="tokenSave" style="background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811;border:0;border-radius:10px;padding:8px 14px;font-family:inherit;font-weight:700;font-size:12px;cursor:pointer">حفظ</button></div></div>';
        document.body.appendChild(m);
        document.getElementById('tokenSave').onclick=function(){ var v=document.getElementById('tokenInput').value.trim(); setToken(v); m.remove(); res(v); };
        document.getElementById('tokenCancel').onclick=function(){ m.remove(); res(''); };
      } else { res(getToken()); }
    });
  }
  async function refreshData(){
    try{
      var res=await fetch('data.js?t='+Date.now(), {cache:'no-store'});
      var text=await res.text();
      var fn=new Function(text+'\nreturn window.NORTH_DATA;');
      var fresh=fn();
      if(fresh) window.NORTH_DATA=fresh;
      return true;
    }catch(e){ return false; }
  }
  function buildSection(){
    var DD=window.NORTH_DATA||{};
    var claims=(DD.claims||[]).filter(function(c){ return String(c.guild||'').toLowerCase()===slug; });
    var pending=claims.filter(function(c){ return c.status==='pending'; });
    var paid=claims.filter(function(c){ return c.status==='paid'; }).slice(0,5);
    var sec=document.createElement('section'); sec.id='claimsSection';
    sec.style.cssText='background:rgba(11,20,36,.65);border:1px solid rgba(123,224,255,.12);border-radius:18px;padding:16px;margin:0 0 18px';
    var h=document.createElement('h3'); h.textContent='المطالبات المعلقة';
    h.style.cssText='font-size:15px;font-weight:700;color:#fff;margin-bottom:10px'; sec.appendChild(h);
    if(!pending.length){
      var e=document.createElement('div'); e.textContent='لا توجد مطالبات معلقة';
      e.style.cssText='color:#8A9BB0;font-size:12px;text-align:center;padding:10px'; sec.appendChild(e);
    } else {
      var total=0;
      pending.forEach(function(c){
        total+=Number(c.amount||0);
        var row=document.createElement('div'); row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.05)';
        var info=document.createElement('div');
        var nm=document.createElement('div'); nm.textContent=c.member; nm.style.cssText='font-size:13px;font-weight:600;color:#fff';
        var sub=document.createElement('div'); sub.textContent=(c.reason||'')+' • '+Number(c.amount||0).toLocaleString('en-US')+' '+(DD.currency||'ريال'); sub.style.cssText='font-size:11px;color:#8A9BB0';
        info.appendChild(nm); info.appendChild(sub); row.appendChild(info); sec.appendChild(row);
      });
      var tr=document.createElement('div'); tr.style.cssText='font-size:13px;font-weight:700;color:#7BE0FF;text-align:center;padding:10px 0 4px';
      tr.textContent='الإجمالي: ' + total.toLocaleString('en-US') + ' ' + (DD.currency||'ريال');
      sec.appendChild(tr);
      var btn=document.createElement('button'); btn.id='collectAllBtn'; btn.textContent='\u{1F4B0} تحصيل الجميع';
      btn.style.cssText='display:block;width:100%;margin-top:10px;background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811;border:0;border-radius:12px;padding:12px;font-family:inherit;font-weight:700;font-size:13px;cursor:pointer';
      btn.onclick=function(){ doCollect(slug, btn); };
      sec.appendChild(btn);
    }
    var lock=(DD.collectLocks||{})[slug];
    if(lock){
      var next=new Date(lock).getTime() + (Number(DD.weeklyCooldownDays||7)*24*3600*1000);
      var daysLeft=Math.ceil((next-Date.now())/(24*3600*1000));
      var lockEl=document.createElement('div'); lockEl.style.cssText='font-size:11px;color:#FFB86B;text-align:center;margin-top:10px';
      if(daysLeft>0) lockEl.textContent='⏳ التحصيل متاح بعد ' + daysLeft + ' يوم (مرة واحدة في الأسبوع)';
      else lockEl.textContent='✅ التحصيل متاح';
      sec.appendChild(lockEl);
    }
    if(paid.length){
      var ph=document.createElement('div'); ph.textContent='آخر المحصلة'; ph.style.cssText='font-size:12px;color:#7BE0FF;margin-top:12px;font-weight:600'; sec.appendChild(ph);
      paid.forEach(function(c){
        var row=document.createElement('div'); row.style.cssText='font-size:11px;color:#8A9BB0;padding:4px 0;display:flex;justify-content:space-between';
        var a=document.createElement('span'); a.textContent=c.member+' • '+(c.reason||'');
        var b=document.createElement('span'); b.textContent=Number(c.amount||0).toLocaleString('en-US');
        row.appendChild(a); row.appendChild(b); sec.appendChild(row);
      });
    }
    return sec;
  }
  function renderAll(){
    var old=document.getElementById('claimsSection'); if(old) old.remove();
    var cont=document.querySelector('.container'); if(!cont) return;
    var sec=buildSection();
    cont.insertBefore(sec, cont.firstChild.nextSibling);
  }
  async function doCollect(guildSlug, btn){
    if(!apiUrl){ alert('لم يتم تفعيل التحصيل التلقائي بعد (collectApiUrl فاضي)'); return; }
    var token=getToken();
    if(!token){ token=await askToken(); if(!token) return; }
    if(btn){ btn.disabled=true; btn.textContent='⏳ جاري التحصيل...'; }
    try{
      var r=await fetch(apiUrl + '/api/collect', {method:'POST', headers:{'Content-Type':'text/plain;charset=UTF-8', 'X-Pinggy-No-Screen':'true'}, body: JSON.stringify({token:token, guild:guildSlug})});
      var j=await r.json();
      if(j.ok){
        var msg='✅ تم التحصيل بنجاح:\n' + (j.paid||[]).map(function(p){ return '• '+p.member+' — '+Number(p.amount||0).toLocaleString('en-US'); }).join('\n') + '\n\nالإجمالي: ' + Number(j.total||0).toLocaleString('en-US');
        alert(msg);
        await refreshData();
        renderAll();
      } else {
        var m='❌ فشل التحصيل: '+j.reason;
        if(j.reason==='weekly_locked') m='⏳ التحصيل مرة واحدة في الأسبوع — متاح بعد '+(j.daysLeft||0)+' يوم';
        if(j.reason==='bad_token'){ setToken(''); m='الرمز غير صحيح — أعد إدخاله'; }
        if(j.reason==='insufficient_treasury') m='الخزينة غير كافية ('+Number(j.have||0).toLocaleString('en-US')+' < '+Number(j.need||0).toLocaleString('en-US')+')';
        if(j.reason==='no_pending') m='لا توجد مطالبات معلقة';
        alert(m);
        if(btn){ btn.disabled=false; btn.textContent='\u{1F4B0} تحصيل الجميع'; }
      }
    }catch(e){
      alert('تعذر الاتصال بالبوت: ' + e.message);
      if(btn){ btn.disabled=false; btn.textContent='\u{1F4B0} تحصيل الجميع'; }
    }
  }
  /* Deferred: claims/collect UI disabled until feature is activated */
  /* renderAll(); */
})();
