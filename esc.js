/* مساعد مشترك: تعقيم أي نص يدخل في innerHTML */
(function(){
  var MAP={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'};
  window.__esc=function(v){
    return String(v==null?'':v).replace(/[&<>"'`]/g,function(c){return MAP[c];});
  };
})();
