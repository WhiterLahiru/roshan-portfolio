(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ===== Entrance: preloader curtain, then hero sequence ===== */
  var pre = $('#preloader'), pct = $('#pct'), n = 0, entered = false;
  function enter() {
    if (entered) return; entered = true;
    pre.classList.add('done');
    document.body.classList.remove('loading');
    setTimeout(function () { $$('[data-count]').forEach(countUp); }, 1700);
    setTimeout(function () { pre.style.display = 'none'; }, 1800);
  }
  var timer = setInterval(function () {
    n = Math.min(100, n + Math.ceil(Math.random() * 14));
    pct.textContent = n + '%';
    if (n === 100) { clearInterval(timer); setTimeout(enter, 350); }
  }, 90);
  setTimeout(enter, 4000); /* failsafe */

  function countUp(el) {
    var end = +el.dataset.count, t0 = null;
    requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    });
  }

  /* ===== Scroll reveal (staggered per row) ===== */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(function (el) {
    var sibs = $$('.rv', el.parentNode).filter(function (s) { return s.parentNode === el.parentNode; });
    el.style.setProperty('--sd', (sibs.indexOf(el) % 4) * 0.1 + 's');
    io.observe(el);
  });

  /* ===== Scroll-driven UI ===== */
  var bar = $('#progress'), header = $('#header'), totop = $('#totop'),
      steps = $('.steps'), nav = $('#nav'),
      links = $$('#nav a[href^="#"]:not(.btn)'),
      secs = links.map(function (a) { return $(a.getAttribute('href')); }),
      lastY = 0, ticking = false;

  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    totop.classList.toggle('show', y > 700);
    lastY = y;
    if (steps) {
      var r = steps.getBoundingClientRect();
      steps.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height)));
    }
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ===== Mobile menu ===== */
  var burger = $('#burger');
  function menu(open) {
    nav.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  addEventListener('resize', function () { if (innerWidth > 1000) menu(false); });

  /* ===== Pointer effects (desktop only): card tilt + magnetic buttons ===== */
  if (fine && !calm) {
    $$('.tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        if (!c.classList.contains('in')) return;
        var r = c.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transition = 'border-color .3s,box-shadow .4s';
        c.style.transform = 'perspective(800px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg) translateY(-6px)';
      });
      c.addEventListener('mouseleave', function () {
        c.style.transition = ''; c.style.transform = '';
      });
    });
    $$('.mag').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ===== FAQ ===== */
  $$('.q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.parentNode, open = !item.classList.contains('open');
      $$('.q.open').forEach(function (o) { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
    });
  });

  /* Industry cards open the products page filtered to that category */
  $$('.card').forEach(function (c) {
    c.addEventListener('click', function () {
      location.href = 'products.html?cat=' + encodeURIComponent(c.dataset.industry);
    });
  });

  /* Selected work: each product opens its case study in the floating window.
     The link to the Products page stays as a fallback if scripts don't load. */
  $$('.shelf .wk').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var m = /[?&]p=([a-z0-9-]+)/.exec(a.getAttribute('href'));
      if (!m || !window.Cases) return;
      e.preventDefault();
      window.Cases.open(m[1], a);
    });
    /* the cut-out packaging tilts toward the pointer (desktop only) */
    var pop = $('.wk-pop', a);
    if (!pop || !fine || calm) return;
    a.addEventListener('mousemove', function (e) {
      var r = a.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      pop.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg');
      pop.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg');
    });
    a.addEventListener('mouseleave', function () {
      pop.style.removeProperty('--ry'); pop.style.removeProperty('--rx');
    });
  });

})();