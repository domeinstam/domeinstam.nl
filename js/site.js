(function () {
  document.documentElement.classList.add('js');

  // Statusregels van de merkkaarten even hoog, zodat de links eronder op één lijn staan.
  function equalizeStatus() {
    var items = document.querySelectorAll('.brands .v-status');
    items.forEach(function (el) { el.style.minHeight = ''; });
    if (!matchMedia('(min-width:60rem)').matches) return;
    var max = 0;
    items.forEach(function (el) { max = Math.max(max, el.offsetHeight); });
    items.forEach(function (el) { el.style.minHeight = max + 'px'; });
  }
  window.addEventListener('load', equalizeStatus);
  window.addEventListener('resize', equalizeStatus);
  if (document.fonts) document.fonts.ready.then(equalizeStatus);

  document.querySelectorAll('.more-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      var open = button.closest('.foldable').classList.toggle('open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.textContent = open ? 'Minder tonen' : 'Lees verder';
    });
  });

  var reveals = document.querySelectorAll('.reveal');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach(function (el) { observer.observe(el); });
})();
