(function(){
  if(window.__AVATARS_STORE__) return;
  window.__AVATARS_STORE__ = 1;
  var KEY='north_avatars_v1';
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } }
  function write(map){ try{ localStorage.setItem(KEY, JSON.stringify(map)); }catch(e){} }
  function apply(){
    var D=window.NORTH_DATA||{}, map=read(), gs=D.guilds||{};
    for(var k in gs){
      var ms=gs[k].members||[];
      for(var i=0;i<ms.length;i++){
        var m=ms[i];
        if(map[m.name]) m.avatar=map[m.name];
      }
    }
  }
  apply();
  window.__avatars = {
    get: function(name){ return read()[name]||''; },
    all: function(){ return read(); },
    set: function(name, dataUrl){
      var map=read();
      if(!dataUrl) delete map[name]; else map[name]=dataUrl;
      write(map); apply();
      try{ document.dispatchEvent(new CustomEvent('north:avatar-updated',{detail:{name:name}})); }catch(e){}
    },
    clearLocal: function(){ try{ localStorage.removeItem(KEY); }catch(e){} location.reload(); },
    resizeFile: function(file, max, quality){
      max=max||256; quality=quality||0.78;
      return new Promise(function(resolve,reject){
        if(!file) return reject(new Error('no file'));
        if(!/^image\//.test(file.type||'')) return reject(new Error('not image'));
        var url=URL.createObjectURL(file), img=new Image();
        img.onload=function(){
          try{
            var w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
            var side=Math.min(w,h), sx=(w-side)/2, sy=(h-side)/2, out=Math.min(max,side);
            var cv=document.createElement('canvas'); cv.width=out; cv.height=out;
            var c=cv.getContext('2d');
            c.drawImage(img,sx,sy,side,side,0,0,out,out);
            var data=cv.toDataURL('image/jpeg', quality);
            URL.revokeObjectURL(url); resolve(data);
          }catch(e){ URL.revokeObjectURL(url); reject(e); }
        };
        img.onerror=function(){ URL.revokeObjectURL(url); reject(new Error('load failed')); };
        img.src=url;
      });
    },
    downloadJson: function(){
      var map=read(), blob=new Blob([JSON.stringify(map,null,2)],{type:'application/json'});
      var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='avatars.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(a.href); },1000);
    }
  };
})();
