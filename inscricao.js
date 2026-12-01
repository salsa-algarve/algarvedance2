/* Formulário de inscrição que abre o WhatsApp com a mensagem pronta (páginas das cidades) */
(function(){
  var f=document.getElementById('wa-form');if(!f)return;
  var cidade=f.dataset.cidade||'';
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var en=document.documentElement.lang==='en',v=function(n){return (f[n]&&f[n].value||'').trim()};
    var err=document.getElementById('wa-err');
    if(!v('nome')||!v('tel')){err.hidden=false;return}
    err.hidden=true;
    var sel=function(n){var s=f[n];return s&&s.value?s.options[s.selectedIndex].text:''};
    var L=[en?'Hi! I want to sign up for the dance classes in '+cidade+'.':'Olá! Quero inscrever-me nas aulas de dança em '+cidade+'.',''];
    L.push((en?'Name: ':'Nome: ')+v('nome'));L.push((en?'Phone: ':'Telefone: ')+v('tel'));
    if(sel('danca'))L.push((en?'Dance: ':'Dança: ')+sel('danca'));
    if(sel('dia'))L.push((en?'Day: ':'Dia: ')+sel('dia'));
    if(sel('nivel'))L.push((en?'Level: ':'Nível: ')+sel('nivel'));
    if(sel('int'))L.push((en?'Interested in: ':'Interesse: ')+sel('int'));
    if(v('msg'))L.push((en?'Message: ':'Mensagem: ')+v('msg'));
    if(window.fbq){try{fbq('track','Lead',{content_name:cidade.toLowerCase()+'-formulario',content_category:'formulario',content_type:f.danca&&f.danca.value||'indefinido',source_url:location.href})}catch(e){}}
    window.open('https://wa.me/351912544500?text='+encodeURIComponent(L.join('\n')),'_blank');
  });
  /* opções com data-en */
  var prev=window.onLang;window.onLang=function(l){if(prev)prev(l);
    f.querySelectorAll('option[data-en]').forEach(function(o){if(!o.dataset.pt)o.dataset.pt=o.textContent;o.textContent=l==='en'?o.dataset.en:o.dataset.pt})};
})();
