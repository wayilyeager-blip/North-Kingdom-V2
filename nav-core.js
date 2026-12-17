(function(){
  var D=window.NORTH_DATA||{};
  var bot=D.botNumber||'';
  var params=new URLSearchParams(location.search);
  var currentName=params.get('name')||'\u0646\u0648\u0631\u062b';
  function receipt(){var y=new Date().getFullYear();var r=Math.random().toString(36).slice(2,7).toUpperCase();return 'NRTH-'+y+'-'+r;}
  function openBot(action){
    if(!bot){ if(window.__toast) window.__toast("رقم البوت غير متاح حالياً"); else alert("رقم البوت غير متاح حالياً"); return; }
    var msg=action+': '+currentName+' \u2014 '+receipt();
    window.open('https://wa.me/'+bot+'?text='+encodeURIComponent(msg),'_blank');
  }
  function run(){
    var nav=document.querySelector('.bottom-nav');
    if(nav){
      var path=location.pathname.split('/').pop()||'index.html';
      var map={'index.html':'home','guilds.html':'guilds','guild.html':'guilds','forms.html':'forms','profile.html':'profile','legions.html':'guilds','councils.html':'guilds','division.html':'guilds','avatars.html':'profile'};
      var active=map[path]||'home';
      nav.querySelectorAll('a.nav-item').forEach(function(a){a.classList.remove('active');if(a.getAttribute('data-nav')===active)a.classList.add('active');});
      var tr=nav.querySelector('[data-nav="transfer"]');
      if(tr){tr.setAttribute('href','#');tr.onclick=function(e){e.preventDefault();openBot('\u062a\u062d\u0648\u064a\u0644');};}
      var pf=nav.querySelector('[data-nav="profile"]');
      if(pf){var nm=params.get('name');pf.setAttribute('href', nm?('profile.html?name='+encodeURIComponent(nm)):'profile.html');}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
