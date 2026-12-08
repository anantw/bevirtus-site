/* bevirtus.org — small, quiet motion and the mobile menu.
   Everything works without this file; with Reduce Motion on, nothing moves. */
(function () {
  'use strict';
  window.bvReady = true;
  var doc = document;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  var header = doc.querySelector('[data-header]');
  var btn = doc.querySelector('[data-menu-btn]');
  if (header && btn) {
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  /* Hero entrance: fade the hero text up one line after another */
  var enter = doc.querySelectorAll('[data-enter]');
  enter.forEach(function (el, i) {
    if (reduce) { el.classList.add('is-in'); return; }
    el.style.transitionDelay = (150 + i * 150) + 'ms';
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
    el.addEventListener('transitionend', function clear() { el.style.transitionDelay = ''; el.removeEventListener('transitionend', clear); });
  });

  /* Phone rises in, then floats; arch photo drifts slowly */
  doc.querySelectorAll('[data-float]').forEach(function (el) {
    if (reduce) { el.classList.add('is-in'); return; }
    setTimeout(function () { el.classList.add('is-in'); }, 500);
    setTimeout(function () { el.classList.add('is-floating'); }, 1700);
  });
  if (!reduce) doc.querySelectorAll('[data-drift]').forEach(function (el) { el.classList.add('is-drifting'); });

  /* Scroll reveals */
  var reveal = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveal.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var d = Number(el.getAttribute('data-delay') || 0);
        el.style.transitionDelay = (d * 140) + 'ms';
        el.classList.add('is-in');
        el.addEventListener('transitionend', function clear() { el.style.transitionDelay = ''; el.removeEventListener('transitionend', clear); });
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveal.forEach(function (el) { io.observe(el); });
  }

  /* "One small practice": a new line every 5 seconds */
  var line = doc.querySelector('[data-practice]');
  var tpl = doc.querySelector('[data-practice-lines]');
  if (line && tpl) {
    var lines = Array.prototype.map.call(tpl.content.querySelectorAll('span'), function (s) { return s.textContent; });
    var dots = doc.querySelectorAll('.practice__dots span');
    var i = 0, timer = null;
    var show = function (n) {
      i = n % lines.length;
      var apply = function () {
        line.textContent = lines[i];
        dots.forEach(function (d, j) { d.classList.toggle('on', j === i); });
      };
      if (reduce) { apply(); return; }
      line.classList.add('is-out');
      setTimeout(function () {
        apply();
        line.classList.remove('is-out');
        line.classList.remove('is-back');
        void line.offsetWidth;
        line.classList.add('is-back');
      }, 380);
    };
    var start = function () { if (!timer) timer = setInterval(function () { show(i + 1); }, 5000); };
    var stop = function () { clearInterval(timer); timer = null; };
    start();
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) stop(); else start(); });
  }
})();
