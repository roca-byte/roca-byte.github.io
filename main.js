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

// Origen del contacto: ?origen=linkedin agrega "vengo de LinkedIn" al mensaje de WhatsApp
(function () {
  var nombres = { linkedin: 'LinkedIn', whatsapp: 'tu estado de WhatsApp', estado: 'tu estado de WhatsApp', fiverr: 'Fiverr', github: 'GitHub', qr: 'el código QR', mail: 'tu correo' };
  var o = '';
  try {
    o = (new URLSearchParams(location.search).get('origen') || '').toLowerCase();
    if (o) sessionStorage.setItem('origen', o); else o = sessionStorage.getItem('origen') || '';
  } catch (e) {}
  var donde = nombres[o];
  var base = 'Hola Maximiliano, vi la página de Roca-Byte';
  window.rbSaludo = donde ? 'Hola Maximiliano, vengo de ' + donde + ' y vi la página de Roca-Byte' : base;
  if (!donde) return;
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
    a.href = 'https://wa.me/5491132161815?text=' + encodeURIComponent(window.rbSaludo + '. Quería consultarte por ');
  });
})();

// Diagnóstico gratis: arma el mensaje y abre WhatsApp
(function () {
  var f = document.getElementById('form-diag');
  if (!f) return;
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var ok = true;
    ['nombre', 'empresa', 'necesidad'].forEach(function (n) {
      var c = f.elements[n];
      var vacio = !c.value.trim();
      c.classList.toggle('invalido', vacio);
      if (vacio && ok) { c.focus(); ok = false; }
    });
    if (!ok) return;
    var saludo = window.rbSaludo || 'Hola Maximiliano, vi la página de Roca-Byte';
    var txt = saludo + '. Quiero el diagnóstico gratis.\n\nNombre: ' + f.elements.nombre.value.trim() +
      '\nEmpresa o rubro: ' + f.elements.empresa.value.trim() +
      '\nQué necesito ordenar: ' + f.elements.necesidad.value.trim();
    window.open('https://wa.me/5491132161815?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });
})();
