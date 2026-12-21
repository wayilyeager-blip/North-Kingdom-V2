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

  function run(){
    var nav=document.querySelector('.bottom-nav');
    if(!nav) return;
    var path=location.pathname.split('/').pop()||'index.html';
    var nm=params.get('name')||'';

    if(inBank) buildBankNav(nav,nm); else buildRootNav(nav);

    var mapRoot={'index.html':'home','legions.html':'legions','councils.html':'councils','division.html':'legions'};
    var mapBank={'guilds.html':'guilds','guild.html':'guilds','forms.html':'forms','profile.html':'profile','avatars.html':'profile'};
    var active=(inBank?mapBank[path]:mapRoot[path])||'home';

    nav.querySelectorAll('a.nav-item').forEach(function(a){
      a.classList.toggle('active',a.getAttribute('data-nav')===active);
    });

    var tr=nav.querySelector('[data-nav="transfer"]');
    if(tr){ tr.onclick=function(e){ e.preventDefault(); openBot('تحويل'); }; }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
