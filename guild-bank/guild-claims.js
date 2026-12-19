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
        m.innerHTML='<div style="background:#07111C;border:1px solid rgba(0,212,255,.4);border-radius:18px;padding:16px;max-width:420px;width:100%"><h3 style="color:#D6F7FF;font-size:14px;margin-bottom:8px">\u0631\u0645\u0632 \u0627\u0644\u062a\u062d\u0635\u064a\u0644</h3><p style="color:#8A9BB0;font-size:11px;margin-bottom:10px">\u0623\u062f\u062e\u0644\u0647 \u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629 \u0648\u064a\u0646\u062d\u0641\u0638 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643.</p><input id="tokenInput" type="password" style="width:100%;background:#0B1424;border:1px solid rgba(123,224,255,.25);border-radius:10px;color:#EDEDED;padding:10px;font-family:inherit;margin-bottom:10px"><div style="display:flex;gap:8px;justify-content:flex-end"><button id="tokenCancel" style="background:#0E2238;color:#7BE0FF;border:1px solid rgba(123,224,255,.35);border-radius:10px;padding:8px 14px;font-family:inherit;font-weight:600;font-size:12px;cursor:pointer">\u0625\u0644\u063a\u0627\u0621</button><button id="tokenSave" style="background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811;border:0;border-radius:10px;padding:8px 14px;font-family:inherit;font-weight:700;font-size:12px;cursor:pointer">\u062d\u0641\u0638</button></div></div>';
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
    var h=document.createElement('h3'); h.textContent='\u0627\u0644\u0645\u0637\u0627\u0644\u0628\u0627\u062a \u0627\u0644\u0645\u0639\u0644\u0642\u0629';
    h.style.cssText='font-size:15px;font-weight:700;color:#fff;margin-bottom:10px'; sec.appendChild(h);
    if(!pending.length){
      var e=document.createElement('div'); e.textContent='\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0637\u0627\u0644\u0628\u0627\u062a \u0645\u0639\u0644\u0642\u0629';
      e.style.cssText='color:#8A9BB0;font-size:12px;text-align:center;padding:10px'; sec.appendChild(e);
    } else {
      var total=0;
      pending.forEach(function(c){
        total+=Number(c.amount||0);
        var row=document.createElement('div'); row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.05)';
        var info=document.createElement('div');
        var nm=document.createElement('div'); nm.textContent=c.member; nm.style.cssText='font-size:13px;font-weight:600;color:#fff';
        var sub=document.createElement('div'); sub.textContent=(c.reason||'')+' \u2022 '+Number(c.amount||0).toLocaleString('en-US')+' '+(DD.currency||'\u0631\u064a\u0627\u0644'); sub.style.cssText='font-size:11px;color:#8A9BB0';
        info.appendChild(nm); info.appendChild(sub); row.appendChild(info); sec.appendChild(row);
      });
      var tr=document.createElement('div'); tr.style.cssText='font-size:13px;font-weight:700;color:#7BE0FF;text-align:center;padding:10px 0 4px';
      tr.textContent='\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a: ' + total.toLocaleString('en-US') + ' ' + (DD.currency||'\u0631\u064a\u0627\u0644');
      sec.appendChild(tr);
      var btn=document.createElement('button'); btn.id='collectAllBtn'; btn.textContent='\u{1F4B0} \u062a\u062d\u0635\u064a\u0644 \u0627\u0644\u062c\u0645\u064a\u0639';
      btn.style.cssText='display:block;width:100%;margin-top:10px;background:linear-gradient(135deg,#00D4FF,#7BE0FF);color:#050811;border:0;border-radius:12px;padding:12px;font-family:inherit;font-weight:700;font-size:13px;cursor:pointer';
      btn.onclick=function(){ doCollect(slug, btn); };
      sec.appendChild(btn);
    }
    var lock=(DD.collectLocks||{})[slug];
    if(lock){
      var next=new Date(lock).getTime() + (Number(DD.weeklyCooldownDays||7)*24*3600*1000);
      var daysLeft=Math.ceil((next-Date.now())/(24*3600*1000));
      var lockEl=document.createElement('div'); lockEl.style.cssText='font-size:11px;color:#FFB86B;text-align:center;margin-top:10px';
      if(daysLeft>0) lockEl.textContent='\u23f3 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u0645\u062a\u0627\u062d \u0628\u0639\u062f ' + daysLeft + ' \u064a\u0648\u0645 (\u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629 \u0641\u064a \u0627\u0644\u0623\u0633\u0628\u0648\u0639)';
      else lockEl.textContent='\u2705 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u0645\u062a\u0627\u062d';
      sec.appendChild(lockEl);
    }
    if(paid.length){
      var ph=document.createElement('div'); ph.textContent='\u0622\u062e\u0631 \u0627\u0644\u0645\u062d\u0635\u0644\u0629'; ph.style.cssText='font-size:12px;color:#7BE0FF;margin-top:12px;font-weight:600'; sec.appendChild(ph);
      paid.forEach(function(c){
        var row=document.createElement('div'); row.style.cssText='font-size:11px;color:#8A9BB0;padding:4px 0;display:flex;justify-content:space-between';
        var a=document.createElement('span'); a.textContent=c.member+' \u2022 '+(c.reason||'');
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
    if(!apiUrl){ alert('\u0644\u0645 \u064a\u062a\u0645 \u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u0627\u0644\u062a\u0644\u0642\u0627\u0626\u064a \u0628\u0639\u062f (collectApiUrl \u0641\u0627\u0636\u064a)'); return; }
    var token=getToken();
    if(!token){ token=await askToken(); if(!token) return; }
    if(btn){ btn.disabled=true; btn.textContent='\u23f3 \u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0635\u064a\u0644...'; }
    try{
      var r=await fetch(apiUrl + '/api/collect', {method:'POST', headers:{'Content-Type':'text/plain;charset=UTF-8', 'X-Pinggy-No-Screen':'true'}, body: JSON.stringify({token:token, guild:guildSlug})});
      var j=await r.json();
      if(j.ok){
        var msg='\u2705 \u062a\u0645 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u0628\u0646\u062c\u0627\u062d:\n' + (j.paid||[]).map(function(p){ return '\u2022 '+p.member+' \u2014 '+Number(p.amount||0).toLocaleString('en-US'); }).join('\n') + '\n\n\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a: ' + Number(j.total||0).toLocaleString('en-US');
        alert(msg);
        await refreshData();
        renderAll();
      } else {
        var m='\u274c \u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0635\u064a\u0644: '+j.reason;
        if(j.reason==='weekly_locked') m='\u23f3 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629 \u0641\u064a \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u2014 \u0645\u062a\u0627\u062d \u0628\u0639\u062f '+(j.daysLeft||0)+' \u064a\u0648\u0645';
        if(j.reason==='bad_token'){ setToken(''); m='\u0627\u0644\u0631\u0645\u0632 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d \u2014 \u0623\u0639\u062f \u0625\u062f\u062e\u0627\u0644\u0647'; }
        if(j.reason==='insufficient_treasury') m='\u0627\u0644\u062e\u0632\u064a\u0646\u0629 \u063a\u064a\u0631 \u0643\u0627\u0641\u064a\u0629 ('+Number(j.have||0).toLocaleString('en-US')+' < '+Number(j.need||0).toLocaleString('en-US')+')';
        if(j.reason==='no_pending') m='\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0637\u0627\u0644\u0628\u0627\u062a \u0645\u0639\u0644\u0642\u0629';
        alert(m);
        if(btn){ btn.disabled=false; btn.textContent='\u{1F4B0} \u062a\u062d\u0635\u064a\u0644 \u0627\u0644\u062c\u0645\u064a\u0639'; }
      }
    }catch(e){
      alert('\u062a\u0639\u0630\u0631 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u0627\u0644\u0628\u0648\u062a: ' + e.message);
      if(btn){ btn.disabled=false; btn.textContent='\u{1F4B0} \u062a\u062d\u0635\u064a\u0644 \u0627\u0644\u062c\u0645\u064a\u0639'; }
    }
  }
  /* Deferred: claims/collect UI disabled until feature is activated */
  /* renderAll(); */
})();
