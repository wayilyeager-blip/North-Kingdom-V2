(function(){
  var D=window.NORTH_DATA||{};
  var bot=D.botNumber||'966553125799';
  var inBank = location.pathname.indexOf('/guild-bank/') !== -1;
  var params=new URLSearchParams(location.search);
  var currentName=params.get('name')||'\u0646\u0648\u0631\u062b';

  function receipt(){var y=new Date().getFullYear();var r=Math.random().toString(36).slice(2,7).toUpperCase();return 'NRTH-'+y+'-'+r;}
  function openBot(action){
    var msg=action+': '+currentName+' \u2014 '+receipt();
    window.open('https://wa.me/'+bot+'?text='+encodeURIComponent(msg),'_blank');
  }

  function buildRootNav(nav){
    nav.innerHTML = ''+
      '<a href="index.html" class="nav-item" data-nav="home"><span>\U0001F3E0</span>\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629</a>'+
      '<a href="legions.html" class="nav-item" data-nav="legions"><span>\U0001F396\uFE0F</span>\u0627\u0644\u0641\u064a\u0627\u0644\u0642</a>'+
      '<a href="councils.html" class="nav-item" data-nav="councils"><span>\U0001F3DB\uFE0F</span>\u0627\u0644\u0645\u062c\u0627\u0644\u0633</a>'+
      '<a href="#" class="nav-item" data-nav="transfer"><span>\U0001F4B8</span>\u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a</a>';
  }
  function buildBankNav(nav, name){
    nav.innerHTML = ''+
      '<a href="../index.html" class="nav-item" data-nav="home"><span>\u2744\uFE0F</span>\u0646\u0648\u0631\u062b</a>'+
      '<a href="guilds.html" class="nav-item" data-nav="guilds"><span>\U0001F3E6</span>\u0627\u0644\u062e\u0632\u0627\u0626\u0646</a>'+
      '<a href="forms.html" class="nav-item" data-nav="forms"><span>\U0001F4DC</span>\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a</a>'+
      '<a href="#" class="nav-item" data-nav="transfer"><span>\U0001F4B8</span>\u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a</a>'+
      '<a href="profile.html'+(name?('?name='+encodeURIComponent(name)):'')+'" class="nav-item" data-nav="profile"><span>\U0001F464</span>\u062d\u0633\u0627\u0628\u064a</a>';
  }

  function run(){
    var nav=document.querySelector('.bottom-nav');
    if(!nav) return;
    var path=location.pathname.split('/').pop()||'index.html';
    var nm=params.get('name')||'';

    if(inBank) buildBankNav(nav, nm);
    else buildRootNav(nav);

    var mapRoot={'index.html':'home','legions.html':'legions','councils.html':'councils','division.html':'legions'};
    var mapBank={'guilds.html':'guilds','guild.html':'guilds','forms.html':'forms','profile.html':'profile','avatars.html':'profile'};
    var active=(inBank?mapBank[path]:mapRoot[path])||'home';

    nav.querySelectorAll('a.nav-item').forEach(function(a){
      a.classList.remove('active');
      if(a.getAttribute('data-nav')===active) a.classList.add('active');
    });

    var tr=nav.querySelector('[data-nav="transfer"]');
    if(tr){tr.setAttribute('href','#');tr.onclick=function(e){e.preventDefault();openBot('\u062a\u062d\u0648\u064a\u0644');};}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();