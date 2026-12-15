(function(){
  var D=window.NORTH_DATA||{},gs=D.guilds||{};
  var p=new URLSearchParams(location.search),g=p.get('g');
  if(!g||gs[g])return;
  for(var k in gs){
    var s=(gs[k]&&gs[k].slug)||'';
    if(s&&s.toLowerCase()===String(g).toLowerCase()){
      p.set('g',k);
      try{history.replaceState(null,'',location.pathname+'?'+p.toString()+location.hash);}catch(e){}
      break;
    }
  }
})();
