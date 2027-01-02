(function () {
  var lleno = document.querySelector('.riel-lleno');
  var main = document.getElementById('contenido');
  if (!lleno || !main) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var pendiente = false;
  function avance() {
    pendiente = false;
    var caja = main.getBoundingClientRect();
    var alto = window.innerHeight;
    var p = (alto * 0.6 - caja.top) / caja.height;
    lleno.style.setProperty('--avance', Math.min(1, Math.max(0, p)).toFixed(3));
  }
  function pedir() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(avance);
  }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  avance();
})();



(function () {
  var locale = document.documentElement.lang;
  var messages = {
    'es-AR': {
      sources:{linkedin:'LinkedIn',whatsapp:'tu estado de WhatsApp',estado:'tu estado de WhatsApp',fiverr:'Fiverr',github:'GitHub',qr:'el código QR',mail:'tu correo'},
      base:'Hola Maximiliano, vi la página de Roca-Byte',
      from:function(s){return 'Hola Maximiliano, vengo de '+s+' y vi la página de Roca-Byte';},
      ask:'. Quería consultarte por ', topic:'adaptar una app',
      assessment:'. Quiero el diagnóstico gratis.\n\n', name:'Nombre: ', company:'Empresa o rubro: ', need:'Qué necesito crear o mejorar: '
    },
    en: {
      sources:{linkedin:'LinkedIn',whatsapp:'your WhatsApp status',estado:'your WhatsApp status',fiverr:'Fiverr',github:'GitHub',qr:'the QR code',mail:'your email'},
      base:'Hello Maximiliano, I saw the Roca-Byte website',
      from:function(s){return 'Hello Maximiliano, I came from '+s+' and saw the Roca-Byte website';},
      ask:'. I would like to ask about ', topic:'adapting an app',
      assessment:'. I would like the free assessment.\n\n', name:'Name: ', company:'Company or industry: ', need:'What I need to create or improve: '
    },
    'pt-BR': {
      sources:{linkedin:'LinkedIn',whatsapp:'seu status do WhatsApp',estado:'seu status do WhatsApp',fiverr:'Fiverr',github:'GitHub',qr:'o código QR',mail:'seu e-mail'},
      base:'Olá Maximiliano, vi o site da Roca-Byte',
      from:function(s){return 'Olá Maximiliano, cheguei por '+s+' e vi o site da Roca-Byte';},
      ask:'. Gostaria de consultar sobre ', topic:'adaptar um aplicativo',
      assessment:'. Gostaria do diagnóstico gratuito.\n\n', name:'Nome: ', company:'Empresa ou setor: ', need:'O que preciso criar ou melhorar: '
    }
  };
  var m=messages[locale]||messages['es-AR'];
  var origin='';
  try {origin=(new URLSearchParams(location.search).get('origen')||'').toLowerCase();}catch(e){}
  try {
    if(origin && Object.prototype.hasOwnProperty.call(m.sources, origin)) sessionStorage.setItem('origen',origin);
    else if(!origin) origin=sessionStorage.getItem('origen')||'';
  } catch(e){}
  var source=Object.prototype.hasOwnProperty.call(m.sources,origin)?m.sources[origin]:'';
  var greeting=source?m.from(source):m.base;
  window.rbSaludo=greeting;
  function whatsapp(text){return 'https://wa.me/5491132161815?text='+encodeURIComponent(text);}
  if(source) {
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){
      a.href=whatsapp(greeting+m.ask+(a.dataset.waTopic==='app'?m.topic:''));
    });
    document.querySelectorAll('a[data-lang-link]').forEach(function(a){
      try{var url=new URL(a.getAttribute('href'),location.href);url.searchParams.set('origen',origin);a.href=url.href;}catch(e){}
    });
  }
  var f=document.getElementById('form-diag');
  var error=document.getElementById('form-error');
  if(!f)return;
  var fields=['nombre','empresa','necesidad'];
  fields.forEach(function(n){
    f.elements[n].addEventListener('input',function(){
      var c=f.elements[n];
      if(c.value.trim()){c.classList.remove('invalido');c.removeAttribute('aria-invalid');}
      if(fields.every(function(field){return f.elements[field].value.trim();}) && error)error.hidden=true;
    });
  });
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var firstInvalid=null;
    fields.forEach(function(n){
      var c=f.elements[n],empty=!c.value.trim();
      c.classList.toggle('invalido',empty);
      if(empty){c.setAttribute('aria-invalid','true');if(!firstInvalid)firstInvalid=c;}
      else c.removeAttribute('aria-invalid');
    });
    if(error)error.hidden=!firstInvalid;
    if(firstInvalid){firstInvalid.focus();return;}
    var txt=greeting+m.assessment+m.name+f.elements.nombre.value.trim()+
      '\n'+m.company+f.elements.empresa.value.trim()+'\n'+m.need+f.elements.necesidad.value.trim();
    window.open(whatsapp(txt),'_blank','noopener');
  });
})();

