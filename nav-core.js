(function(){
  var D=window.NORTH_DATA||{};
  var bot=D.botNumber||'966553125799';
  var inBank = location.pathname.indexOf('/guild-bank/') !== -1;
  var base = inBank ? '' : 'guild-bank/';
  var root = inBank ? '../' : '';
  var params=new URLSearchParams(location.search);
  var currentName=params.get('name')||'\u0646\u0648\u0631\u062b';

  function receipt(){var y=new Date().getFullYear();var r=Math.random().toString(36).slice(2,7).toUpperCase();return 'NRTH-'+y+'-'+r;}
  function openBot(action){
    var msg=action+': '+currentName+' \u2014 '+receipt();
    window.open('https://wa.me/'+bot+'?text='+encodeURIComponent(msg),'_blank');
  }

  function run(){
    var nav=document.querySelector('.bottom-nav');
    if(!nav) return;
    var path=location.pathname.split('/').pop()||'index.html';

    // إذا داخل guild-bank، نخلي الرئيسية ترجع لموقع نورث المركزي
    var map = inBank ? {
      'guilds.html':'guilds','guild.html':'guilds',
      'forms.html':'forms','profile.html':'profile','avatars.html':'profile'
    } : {
      'index.html':'home','legions.html':'home','councils.html':'home','division.html':'home',
      'guild-bank/guilds.html':'guilds'
    };

    var active = map[path] || 'home';

    nav.querySelectorAll('a.nav-item').forEach(function(a){
      a.classList.remove('active');
      var k = a.getAttribute('data-nav');
      if(k === active) a.classList.add('active');

      // تعديل الروابط حسب المكان
      if(inBank){
        if(k === 'home') a.setAttribute('href', root + 'index.html');
        else if(k === 'guilds') a.setAttribute('href', 'guilds.html');
        else if(k === 'forms') a.setAttribute('href', 'forms.html');
        else if(k === 'profile') a.setAttribute('href', 'profile.html');
      } else {
        if(k === 'home') a.setAttribute('href', root + 'index.html');
        else if(k === 'guilds') a.setAttribute('href', base + 'guilds.html');
        else if(k === 'forms') a.setAttribute('href', base + 'forms.html');
        else if(k === 'profile') a.setAttribute('href', base + 'profile.html');
      }
    });

    var tr=nav.querySelector('[data-nav="transfer"]');
    if(tr){tr.setAttribute('href','#');tr.onclick=function(e){e.preventDefault();openBot('\u062a\u062d\u0648\u064a\u0644');};}

    var pf=nav.querySelector('[data-nav="profile"]');
    if(pf && inBank){
      var nm=params.get('name');
      pf.setAttribute('href', nm ? ('profile.html?name='+encodeURIComponent(nm)) : 'profile.html');
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
  else run();
})();
