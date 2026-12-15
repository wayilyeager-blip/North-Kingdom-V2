(function(){
  var path=location.pathname.split('/').pop()||'index.html';
  var nav=document.querySelector('.bottom-nav');if(!nav)return;
  var link=nav.querySelector('a[href="forms.html"]');
  if(!link){link=document.createElement('a');link.href='forms.html';link.className='nav-item';link.innerHTML='<span>\ud83d\udcdc</span>\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a';var links=nav.querySelectorAll('a');if(links.length>=3){nav.insertBefore(link,links[2]);}else{nav.appendChild(link);}}
  if(path.indexOf('forms')!==-1){nav.querySelectorAll('.nav-item').forEach(function(x){x.classList.remove('active');});link.classList.add('active');}
})();
