/* PT/EN: mostra [data-pt] ou [data-en]; guarda a escolha em localStorage («adlang») */
(function(){
  var html=document.documentElement,saved=null;
  try{saved=localStorage.getItem('adlang')}catch(e){}
  var nav=(navigator.language||'pt').toLowerCase();
  var lang=saved||(nav.indexOf('pt')===0?'pt':'en');
  function set(l){
    lang=l;html.lang=l;
    var t=document.querySelector('title');if(t&&t.dataset[l])t.textContent=t.dataset[l];
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
    document.querySelectorAll('[data-ph-'+l+']').forEach(function(el){el.placeholder=el.getAttribute('data-ph-'+l)});
    try{localStorage.setItem('adlang',l)}catch(e){}
    if(window.onLang)window.onLang(l);
  }
  window.getLang=function(){return lang};
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){set(b.dataset.l)}});
    set(lang);
  });
  html.lang=lang;
})();
