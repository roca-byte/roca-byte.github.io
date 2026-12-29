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
