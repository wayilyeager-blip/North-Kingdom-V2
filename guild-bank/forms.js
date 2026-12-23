// auto-extracted page script from guild-bank/forms.html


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
  var T={title:'الاستمارات الملكية',lore:'أرشيف الاستمارات والمراسيم — مملكة نورث',all:'الكل',general:'عام',total:'إجمالي الاستمارات',pub:'منشورة',pend:'قيد الانتظار',fail:'فشل الرفع',none:'لا توجد استمارات مطابقة'};
  var TYPE={bank_table:'جدول البنك',warning_delete:'حذف إنذار',weekly_kings:'ملوك الأسبوع',daily_interaction:'التفاعل اليومي',first_message:'أول رسالة',quiz_announce:'إعلان مسابقة',quiz_end:'نهاية مسابقة',sudden_question:'سؤال مفاجئ',question_end:'نهاية سؤال',discussion_question:'سؤال نقاشي',discussion_end:'نهاية نقاش',event_announce:'إعلان فعالية',event_results:'نتائج فعالية',other:'أخرى'};
  var D=window.NORTH_DATA||{},gs=D.guilds||{};
  var baseForms=Array.isArray(D.forms)?D.forms:[];
  var localForms=[]; try{ localForms=JSON.parse(localStorage.getItem('north_forms_local_v1')||'[]')||[]; }catch(e){ localForms=[]; }
  var baseIds={}; baseForms.forEach(function(f){ if(f&&f.id) baseIds[f.id]=1; });
  var filteredLocal=localForms.filter(function(f){ return f&&f.id&&!baseIds[f.id]&&f.text; });
  if(filteredLocal.length!==localForms.length){ try{ localStorage.setItem('north_forms_local_v1',JSON.stringify(filteredLocal)); }catch(e){} }
  var forms=baseForms.concat(filteredLocal);
  window.__FORMS_LOCAL__=filteredLocal; window.__FT=T; window.__FType=TYPE;
  document.getElementById('hdr').textContent=T.title;
  document.getElementById('lore').textContent=T.lore;
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  function guildLabel(f){if(!f.guild||f.guild==='general')return T.general;var g=null;for(var k in gs){if(String(gs[k].slug||'').toLowerCase()===f.guild){g=gs[k];break;}}return (g?g.icon+' ':'')+(f.guildName||f.guild);}
  var total=forms.length,pub=0,pend=0;forms.forEach(function(f){if(f.status==='published')pub++;else if(f.status==='pending')pend++;});
  var fail=(D.formStats&&D.formStats.failed)||0;
  var st=document.getElementById('stats');
  function box(v,l){var b=el('div','stat');b.appendChild(el('b',null,String(v)));b.appendChild(el('small',null,l));return b;}
  st.appendChild(box(total,T.total));st.appendChild(box(pub,T.pub));st.appendChild(box(pend,T.pend));st.appendChild(box(fail,T.fail));
  var fg=document.getElementById('fGuild'),ft=document.getElementById('fType');
  fg.appendChild(el('option',null,T.all));fg.lastChild.value='';
  fg.appendChild(el('option',null,T.general));fg.lastChild.value='general';
  var seen={};forms.forEach(function(f){var k=f.guild||'general';if(seen[k]||k==='general')return;seen[k]=1;var o=el('option',null,guildLabel(f));o.value=k;fg.appendChild(o);});
  var params=new URLSearchParams(location.search),pg=params.get('g');if(pg){fg.value=pg;}
  ft.appendChild(el('option',null,T.all));ft.lastChild.value='';
  var seenT={};forms.forEach(function(f){if(seenT[f.type])return;seenT[f.type]=1;var o=el('option',null,TYPE[f.type]||f.type);o.value=f.type;ft.appendChild(o);});
  var list=document.getElementById('list');
  function render(){list.innerHTML='';var gv=fg.value,tv=ft.value;var arr=forms.filter(function(f){var gk=f.guild||'general';if(gv&&gk!==gv)return false;if(tv&&f.type!==tv)return false;return true;});if(!arr.length){list.appendChild(el('div','empty',T.none));return;}arr.forEach(function(f){var card=el('article','form-card');var head=el('div','form-head');head.appendChild(el('div','form-title',f.title||TYPE[f.type]||''));var badges=el('div','badges');badges.appendChild(el('span','badge',TYPE[f.type]||f.type||''));badges.appendChild(el('span','badge',guildLabel(f)));badges.appendChild(el('span','badge date',(f.date||'').slice(0,10)));head.appendChild(badges);card.appendChild(head);var pre=el('pre','form-text');pre.textContent=f.text||'';card.appendChild(pre);if(f.status&&f.status!=='published')card.appendChild(el('div','status',f.status==='pending'?T.pend:T.fail));list.appendChild(card);});}
  fg.onchange=render;ft.onchange=render;render();
  var c=document.createElement('div');c.id='royalParticles';document.body.appendChild(c);for(var i=0;i<12;i++){var p=document.createElement('div');p.className='royal-particle';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(9+Math.random()*9)+'s';p.style.animationDelay=(Math.random()*9)+'s';c.appendChild(p);}
})();

/* ===== inline script #2 ===== */
(function(){
  var D=window.NORTH_DATA||{}, gs=D.guilds||{};
  var T=window.__FT||{}, TYPE=window.__FType||{};
  var KEY='north_forms_local_v1';
  function readLocal(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]')||[]; }catch(e){ return []; } }
  function writeLocal(a){ try{ localStorage.setItem(KEY,JSON.stringify(a)); }catch(e){} }
  var modal=document.getElementById('composerModal'), txt=document.getElementById('cmpText'), selG=document.getElementById('cmpGuild'), selT=document.getElementById('cmpType'), titleIn=document.getElementById('cmpTitle');
  var o0=document.createElement('option'); o0.value=''; o0.textContent=(T.general||'عام'); selG.appendChild(o0);
  Object.keys(gs).forEach(function(k){ var g=gs[k]||{}; var o=document.createElement('option'); o.value=String(g.slug||k.toLowerCase()); o.textContent=(g.icon||'')+' '+k; selG.appendChild(o); });
  Object.keys(TYPE).forEach(function(k){ var o=document.createElement('option'); o.value=k; o.textContent=TYPE[k]; selT.appendChild(o); });
  function extractTitle(text){ var lines=String(text||'').split(/\r?\n/); for(var i=0;i<lines.length;i++){ var l=lines[i]; if(l.indexOf('❲')===-1||l.indexOf('❳')===-1) continue; if(l.indexOf('♠')!==-1||l.indexOf('ادارة')!==-1) continue; var x=l.replace(/\*/g,' ').replace(/`/g,' ').trim(); var a=x.indexOf('❲')+1,b=x.indexOf('❳'); if(b>a) return x.slice(a,b).trim(); } return ''; }
  var JP={'コウジ':'koji','アカミ':'akami','ヘルシング':'hellsing','ウラヌス':'uranus','ヴァレリア':'valyria','カヨ':'kayo','ツキヤミ':'tsukiyami','ブラックムーン':'blackmoon','デスノート':'deathnote'};
  function findGuildByText(text){ var tail=String(text||'').split(/\r?\n/).slice(-4).join('\n').toLowerCase(); for(var jp in JP){ if(tail.indexOf(jp.toLowerCase())!==-1) return JP[jp]; } for(var k in gs){ var g=gs[k]||{}, slug=String(g.slug||k.toLowerCase()); if(g.icon&&tail.indexOf(String(g.icon).toLowerCase())!==-1) return slug; if(tail.indexOf(k.toLowerCase())!==-1||tail.indexOf(slug)!==-1) return slug; } return ''; }
  txt.addEventListener('input',function(){ if(!titleIn.value.trim()){ var t=extractTitle(txt.value); if(t) titleIn.value=t; } var g=findGuildByText(txt.value); if(g) selG.value=g; });
  document.getElementById('btnNewForm').onclick=function(){ modal.classList.add('open'); txt.focus(); };
  document.getElementById('cmpClose').onclick=function(){ modal.classList.remove('open'); };
  modal.onclick=function(e){ if(e.target===modal) modal.classList.remove('open'); };
  document.getElementById('cmpSave').onclick=function(){
    var text=txt.value.trim(); if(!text){ document.getElementById('cmpMsg').textContent='الصق نص الاستمارة أولاً'; return; }
    var slug=selG.value, type=selT.value||'other', title=titleIn.value.trim()||extractTitle(text)||'استمارة';
    var gName=(T.general||'عام'), gIcon='❄️';
    if(slug){ for(var k in gs){ var g=gs[k]||{}; if(String(g.slug||k.toLowerCase())===slug){ gName=k; gIcon=g.icon||'❄️'; break; } } }
    var id='FRM-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
    var form={ id:id, type:type, title:title, guild:slug||'general', guildName:gName, guildIcon:gIcon, by:'manual', date:new Date().toISOString(), status:'published', text:text, chars:text.length };
    var arr=readLocal(); arr.unshift(form); writeLocal(arr); location.reload();
  };
  document.getElementById('btnExportForms').onclick=function(){ var arr=window.__FORMS_LOCAL__||readLocal(); if(!arr.length){ alert('لا توجد استمارات محلية جديدة'); return; } var blob=new Blob([JSON.stringify(arr,null,2)],{type:'application/json'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='forms.json'; document.body.appendChild(a); a.click(); a.remove(); };
  document.getElementById('btnClearLocal').onclick=function(){ if(confirm('حذف الاستمارات المحفوظة محلياً؟')){ localStorage.removeItem(KEY); location.reload(); } };
})();
