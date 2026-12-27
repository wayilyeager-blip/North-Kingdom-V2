(function(){
  var D=window.NORTH_DATA||{};
  var bot=D.botNumber||'';
  var inBank=location.pathname.indexOf('/guild-bank/')!==-1;
  var params=new URLSearchParams(location.search);
  var currentName=params.get('name')||'نورث';

  function receipt(){
    var y=new Date().getFullYear();
    var r=Math.random().toString(36).slice(2,7).toUpperCase();
    return 'NRTH-'+y+'-'+r;
  }
  function openBot(action){
    if(!bot){
      if(window.__toast) window.__toast('رقم البوت غير متاح حالياً');
      else alert('رقم البوت غير متاح حالياً');
      return;
    }
    var msg=action+': '+currentName+' — '+receipt();
    window.open('https://wa.me/'+bot+'?text='+encodeURIComponent(msg),'_blank');
  }

  function item(href,key,icon,label){
    return '<a href="'+href+'" class="nav-item" data-nav="'+key+'"><span>'+icon+'</span>'+label+'</a>';
  }
  function buildRootNav(nav){
    nav.innerHTML=
      item('index.html','home','🏠','الرئيسية')+
      item('legions.html','legions','🎖️','الفيالق')+
      item('councils.html','councils','🏛️','المجالس')+
      item('guild-bank/guilds.html','guilds','🏦','النقابات')+
      item('#','transfer','💸','التحويلات');
  }
  function buildBankNav(nav,name){
    nav.innerHTML=
      item('../index.html','home','❄️','نورث')+
      item('guilds.html','guilds','🏦','الخزائن')+
      item('forms.html','forms','📜','الاستمارات')+
      item('#','transfer','💸','التحويلات')+
      item('profile.html'+(name?('?name='+encodeURIComponent(name)):''),'profile','👤','حسابي');
  }

  function smoothNav(){
    if(document.getElementById('north-smooth-nav-style')) return;
    var st=document.createElement('style');
    st.id='north-smooth-nav-style';
    st.textContent='.bottom-nav a.nav-item{transition:transform .22s cubic-bezier(.22,.61,.36,1),background-color .22s ease,color .22s ease,opacity .22s ease;will-change:transform}.bottom-nav a.nav-item:active{transform:scale(.94)}.bottom-nav a.nav-item.active{transform:translateY(-2px)}html.north-nav-leaving body{opacity:0;transform:translateY(6px);transition:opacity .18s ease,transform .18s ease}body{transition:opacity .22s ease,transform .22s ease}@media (prefers-reduced-motion:reduce){.bottom-nav a.nav-item,body{transition:none!important}}';
    document.head.appendChild(st);
  }
  function bindSmoothLinks(nav){
    nav.querySelectorAll('a.nav-item').forEach(function(a){
      if(a.getAttribute('data-nav')==='transfer') return;
      if(a.__northSmooth) return;
      a.__northSmooth=true;
      a.addEventListener('click',function(e){
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
        var href=a.getAttribute('href');
        if(!href||href.charAt(0)==='#'||a.target==='_blank') return;
        e.preventDefault();
        document.documentElement.classList.add('north-nav-leaving');
        setTimeout(function(){ location.href=href; },180);
      });
    });
  }

  function run(){
    var nav=document.querySelector('.bottom-nav');
    if(!nav) return;
    smoothNav();
    var path=location.pathname.split('/').pop()||'index.html';
    var nm=params.get('name')||'';

    if(inBank) buildBankNav(nav,nm); else buildRootNav(nav);

    var mapRoot={'index.html':'home','legions.html':'legions','councils.html':'councils','division.html':'legions'};
    var mapBank={'guilds.html':'guilds','guild.html':'guilds','forms.html':'forms','profile.html':'profile','guilds.html':'profile'};
    var active=(inBank?mapBank[path]:mapRoot[path])||'home';

    nav.querySelectorAll('a.nav-item').forEach(function(a){
      a.classList.toggle('active',a.getAttribute('data-nav')===active);
    });

    bindSmoothLinks(nav);

    var tr=nav.querySelector('[data-nav="transfer"]');
    if(tr){ tr.onclick=function(e){ e.preventDefault(); openBot('تحويل'); }; }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
