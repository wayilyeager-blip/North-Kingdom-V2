(function(){
  try{ if(window.top!==window.self){ window.top.location=window.self.location; } }catch(e){}
  var D=window.NORTH_DATA||{}, gs=D.guilds||{}, gone=[];
  for(var k in gs){
    if(gs[k] && (gs[k].hidden || gs[k].locked)){
      var ms=gs[k].members||[];
      for(var i=0;i<ms.length;i++) gone.push(ms[i].name);
      delete gs[k];
    }
  }
  if(D.operations && gone.length){
    for(var j=0;j<gone.length;j++){ try{ delete D.operations[gone[j]]; }catch(e){} }
  }
})();
