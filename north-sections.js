(function(){
  var c=document.querySelector('.container'); if(!c) return;
  if(document.getElementById('northSections')) return;
  var box=document.createElement('section'); box.id='northSections';
  box.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 18px';
  var items=[
    ['legions.html','\u0627\u0644\u0641\u064a\u0627\u0644\u0642','\u{1F396}\uFE0F'],
    ['councils.html','\u0627\u0644\u0645\u062c\u0627\u0644\u0633','\u{1F3DB}\uFE0F']
  ];
  items.forEach(function(it){
    var a=document.createElement('a'); a.href=it[0];
    a.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:16px;background:#0B1424;border:1px solid rgba(123,224,255,.25);color:#D6F7FF;text-decoration:none;font-weight:700;font-family:inherit;font-size:13px';
    a.innerHTML='<span>'+it[2]+'</span><span>'+it[1]+'</span>';
    box.appendChild(a);
  });
  var hero=document.getElementById('hero-card');
  if(hero&&hero.parentNode) hero.parentNode.insertBefore(box, hero.nextSibling);
  else c.insertBefore(box, c.firstChild);
})();
