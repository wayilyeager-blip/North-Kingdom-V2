(function(){
  var D=window.NORTH_DATA||{};
  function run(){
    // 1) استبدال إحصائيات النقابات بإحصائيات نورث
    var row=document.querySelector('.stats-row');
    if(row){
      var legions=Object.keys(D.legions||{}).length;
      var councils=Object.keys(D.councils||{}).length;
      var shop=Array.isArray(D.shop)?D.shop.length:0;
      row.innerHTML=''+
        '<div class="stat"><b>'+legions+'</b><small>\u0627\u0644\u0641\u064a\u0627\u0644\u0642</small></div>'+
        '<div class="stat"><b>'+councils+'</b><small>\u0627\u0644\u0645\u062c\u0627\u0644\u0633</small></div>'+
        '<div class="stat"><b>'+shop+'</b><small>\u0627\u0644\u0645\u062a\u062c\u0631</small></div>';
    }

    // 2) تعديل دائرة الرقم 9 فوق يسار
    document.querySelectorAll('.top-bar *').forEach(function(el){
      if(el.children.length===0 && el.textContent.trim()==='9'){
        el.textContent='\u2744\ufe0f';
      }
    });

    // 3) إضافة أزرار الفيالق والمجالس في الرئيسية إذا مو موجودة
    if(!document.getElementById('northDeptButtons')){
      var box=document.createElement('div');
      box.id='northDeptButtons';
      box.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px';
      box.innerHTML=''+
        '<a href="legions.html" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:16px;background:#0B1424;border:1px solid rgba(123,224,255,.25);color:#D6F7FF;text-decoration:none;font-weight:700;font-size:13px">\u{1F396}\uFE0F \u0627\u0644\u0641\u064a\u0627\u0644\u0642</a>'+
        '<a href="councils.html" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:16px;background:#0B1424;border:1px solid rgba(123,224,255,.25);color:#D6F7FF;text-decoration:none;font-weight:700;font-size:13px">\u{1F3DB}\uFE0F \u0627\u0644\u0645\u062c\u0627\u0644\u0633</a>';
      var portal=document.querySelector('a[href*="guild-bank/guilds.html"]');
      if(portal && portal.parentNode){
        portal.parentNode.insertBefore(box, portal.nextSibling);
      } else {
        var c=document.querySelector('.container');
        if(c) c.insertBefore(box, c.children[1]||null);
      }
    }

    // 4) إخفاء قسم آخر الحركات إذا فاضي أو خاص بالنقابات
    var ops=document.getElementById('kingdom-ops');
    if(ops && !ops.children.length){
      var panel=ops.closest('.panel');
      if(panel) panel.style.display='none';
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run);
  else run();
})();
