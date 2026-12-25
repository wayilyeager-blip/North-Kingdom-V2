// auto-extracted page script from guild-bank/avatars.html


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
  var D=window.NORTH_DATA||{}, gs=D.guilds||{};
  var picker=document.getElementById('picker'), current=null;
  function toast(msg){ var t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t.__tm); t.__tm=setTimeout(function(){ t.classList.remove('show'); },2200); }
  function avatarHTML(m){ return m.avatar ? '<img src="'+__esc(window.__avatarUrl(m.avatar))+'" alt="">' : __esc((m.name||'?').charAt(0)); }
  function render(){
    var gf=document.getElementById('gFilter').value, wrap=document.getElementById('guilds'); wrap.innerHTML='';
    Object.keys(gs).forEach(function(k){
      var g=gs[k]||{}, slug=String(g.slug||k.toLowerCase());
      if(gf && slug!==gf) return;
      var sec=document.createElement('section'); sec.className='guild-sec';
      var h=document.createElement('h3'); h.className='guild-title'; h.textContent=(g.icon||'❄️')+' '+k; sec.appendChild(h);
      var grid=document.createElement('div'); grid.className='members-grid';
      var ms=g.members||[];
      if(!ms.length){ var e=document.createElement('div'); e.className='empty'; e.textContent='لا يوجد أعضاء'; grid.appendChild(e); }
      ms.forEach(function(m){
        var card=document.createElement('div'); card.className='member-card';
        card.innerHTML='<div class="avatar-wrap"><div class="avatar-box">'+avatarHTML(m)+'</div><span class="cam">📷</span></div><div class="member-name">'+__esc(m.name)+'</div><div class="member-role">'+__esc(m.role||'')+'</div>';
        card.onclick=function(){ current={ name:m.name, el:card.querySelector('.avatar-box') }; picker.click(); };
        grid.appendChild(card);
      });
      sec.appendChild(grid); wrap.appendChild(sec);
    });
  }
  var f=document.getElementById('gFilter');
  var o0=document.createElement('option'); o0.value=''; o0.textContent='كل النقابات'; f.appendChild(o0);
  Object.keys(gs).forEach(function(k){ var g=gs[k]||{}; var o=document.createElement('option'); o.value=String(g.slug||k.toLowerCase()); o.textContent=(g.icon||'')+' '+k; f.appendChild(o); });
  var qp=new URLSearchParams(location.search).get('g'); if(qp) f.value=qp;
  f.onchange=render;
  picker.onchange=function(){
    var file=picker.files&&picker.files[0]; if(!file||!current) return;
    window.__avatars.resizeFile(file,256,0.78).then(function(dataUrl){
      window.__avatars.set(current.name,dataUrl);
      var D2=window.NORTH_DATA||{},gs2=D2.guilds||{};
      for(var k in gs2){ (gs2[k].members||[]).forEach(function(m){ if(m.name===current.name) m.avatar=dataUrl; }); }
      if(current.el) current.el.innerHTML='<img src="'+dataUrl+'" alt="">';
      toast('تم حفظ صورة '+current.name+' على جهازك');
    }).catch(function(){ toast('تعذر قراءة الصورة'); });
    picker.value='';
  };
  document.getElementById('btnDownload').onclick=function(){
    if(!Object.keys(window.__avatars.all()).length){ toast('ما فيه صور محفوظة محلياً'); return; }
    window.__avatars.downloadJson(); toast('تم تنزيل avatars.json إلى التنزيلات');
  };
  document.getElementById('btnClear').onclick=function(){ if(confirm('مسح الصور المحفوظة على هذا الجهاز؟')) window.__avatars.clearLocal(); };
  document.getElementById('btnCopyCmd').onclick=function(){ var t=document.getElementById('cmdText').textContent; if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){ toast('تم نسخ الأمر'); }); };
  render();
})();

/* copy-json button */
(function(){
  var tb = document.querySelector('.toolbar');
  if (!tb) return;
  if (document.getElementById('btnCopyJson')) return;
  var copyBtn = document.createElement('button');
  copyBtn.id = 'btnCopyJson';
  copyBtn.type = 'button';
  copyBtn.textContent = '\ud83d\udccb \u0646\u0633\u062e JSON';
  tb.appendChild(copyBtn);
  var box = document.createElement('textarea');
  box.id = 'jsonBox';
  box.readOnly = true;
  box.style.cssText = 'width:100%;min-height:80px;display:none;background:#0B1424;border:1px solid rgba(123,224,255,.25);border-radius:12px;color:#EDEDED;font-family:monospace;font-size:10px;padding:10px;direction:ltr;margin-top:8px';
  tb.parentNode.insertBefore(box, tb.nextSibling);
  copyBtn.onclick = function(){
    var txt = JSON.stringify(window.__avatars.all(), null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function(){
        if(window.__toast) window.__toast('\u062a\u0645 \u0646\u0633\u062e JSON');
        else alert('\u062a\u0645 \u0646\u0633\u062e JSON');
      }).catch(function(){
        box.value = txt; box.style.display='block'; box.select();
        alert('\u0627\u0646\u0633\u062e \u0645\u0646 \u0627\u0644\u062d\u0642\u0644');
      });
    } else {
      box.value = txt; box.style.display='block'; box.select();
      alert('\u0627\u0646\u0633\u062e \u0645\u0646 \u0627\u0644\u062d\u0642\u0644');
    }
  };
})();


/* NORTH_AVATARS_READONLY */
(function(){
  function lock(){
    try {
      document.querySelectorAll('input[type="file"]').forEach(function(el){ el.remove(); });
      var ban = ['رفع صورة','حفظ الصورة','إضافة صورة','اضافة صورة','تعديل الصورة','تغيير الصورة','حذف الصورة','تحديث الصورة'];
      document.querySelectorAll('button, a, [role="button"], .btn').forEach(function(el){
        var t = String(el.textContent || '').trim();
        if (ban.some(function(x){ return t.indexOf(x) !== -1; })) el.remove();
      });
      // أي عناصر drag/drop upload
      document.querySelectorAll('.dropzone, .upload-box, [data-upload]').forEach(function(el){ el.remove(); });
    } catch(e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(lock, 30); setTimeout(lock, 300); });
  else { setTimeout(lock, 30); setTimeout(lock, 300); }
})();
