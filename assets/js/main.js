document.documentElement.classList.add('js');
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        var d = (i % 4) * 60;
        setTimeout(function () { e.target.classList.add('in'); }, d);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (t) { io.observe(t); });
  } else { rv.forEach(function (t) { t.classList.add('in'); }); }

  var stage = document.getElementById('lensStage');
  var lens = document.getElementById('lens');
  var hint = document.getElementById('lensHint');
  if (stage && lens) {
    var zoom = 2.1;
    var move = function (x, y) {
      var r = stage.getBoundingClientRect();
      var px = Math.max(0, Math.min(r.width, x));
      var py = Math.max(0, Math.min(r.height, y));
      var size = lens.offsetWidth;
      lens.style.left = px + 'px';
      lens.style.top = py + 'px';
      lens.style.backgroundSize = (r.width * zoom) + 'px ' + (r.height * zoom) + 'px';
      lens.style.backgroundPosition = (-(px * zoom - size / 2)) + 'px ' + (-(py * zoom - size / 2)) + 'px';
    };
    var show = function () {
      lens.style.backgroundImage = 'url("' + (stage.querySelector('img').currentSrc || stage.querySelector('img').src) + '")';
      stage.classList.add('is-on');
      if (hint) hint.classList.add('gone');
    };
    stage.addEventListener('pointerenter', function (e) { show(); move(e.offsetX, e.offsetY); });
    stage.addEventListener('pointermove', function (e) { show(); move(e.offsetX, e.offsetY); });
    stage.addEventListener('pointerdown', function (e) { show(); move(e.offsetX, e.offsetY); });
    stage.addEventListener('pointerleave', function () { stage.classList.remove('is-on'); });
  }

  var hd = document.getElementById('hd');
  if (hd) {
    var s = function () { hd.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', s, { passive: true });
    s();
  }
})();
