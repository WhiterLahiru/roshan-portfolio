(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Product data and the preview window live in cases.js */
  var C = window.Cases, CATEGORIES = C.CATEGORIES, PRODUCTS = C.PRODUCTS, catName = C.catName;
  var openPreview = C.open;
  var state = { cat: 'all', q: '', sort: 'featured' };
  var visible = [];

  /* ===== Filter chips ===== */
  var chips = $('#chips');
  CATEGORIES.forEach(function (c) {
    var n = c.key === 'all' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cats.indexOf(c.key) > -1; }).length;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (n ? '' : ' none');
    b.dataset.cat = c.key;
    b.setAttribute('role', 'tab');
    b.textContent = c.name;
    b.addEventListener('click', function () { setCat(c.key, true); });
    chips.appendChild(b);
  });

  function setCat(key, push) {
    if (!catName[key]) key = 'all';
    state.cat = key;
    $$('.chip', chips).forEach(function (b) {
      var on = b.dataset.cat === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
      if (on && chips.scrollWidth > chips.clientWidth) chips.scrollLeft = b.offsetLeft - chips.offsetLeft - 20;
    });
    if (push) history.replaceState(null, '', key === 'all' ? 'products.html' : 'products.html?cat=' + key);
    render();
  }

  /* ===== Grid ===== */
  var grid = $('#grid');
  function card(p, i) {
    var a = document.createElement('article');
    a.className = 'p-card';
    a.style.setProperty('--d', (i % 3) * 0.06 + 's');
    a.innerHTML =
      '<button class="p-media" type="button"><img loading="lazy" alt=""><span class="p-views"></span><span class="p-open">Preview</span></button>' +
      '<div class="p-body"><p class="p-cat"></p><h3></h3><p class="p-brand"></p><ul class="tags"></ul>' +
      '<button class="p-link" type="button">Preview project <span aria-hidden="true">→</span></button></div>';
    var img = $('img', a);
    img.src = p.cover;
    if (p.coverPos) img.style.objectPosition = p.coverPos;
    img.alt = p.brand + ' ' + p.name + ' packaging';
    var badge = $('.p-views', a);
    if (p.cs) { a.classList.add('is-cs'); badge.classList.add('cs-badge'); badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z"/></svg>Case study'; }
    else badge.textContent = p.images.length + (p.images.length === 1 ? ' view' : ' views');
    $('.p-cat', a).textContent = p.cats.map(function (c) { return catName[c]; }).join(' · ');
    $('h3', a).textContent = p.name;
    $('.p-brand', a).textContent = p.brand + ' · ' + p.type;
    var tags = $('.tags', a);
    p.deliverables.forEach(function (d) { var li = document.createElement('li'); li.textContent = d; tags.appendChild(li); });
    $('.p-media', a).setAttribute('aria-label', 'Preview ' + p.name);
    /* the whole card opens the case study */
    a.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      openPreview(p.id, b || $('.p-link', a));
    });
    return a;
  }

  function render() {
    var q = state.q.trim().toLowerCase();
    visible = PRODUCTS.filter(function (p) {
      var inCat = state.cat === 'all' || p.cats.indexOf(state.cat) > -1;
      var hay = (p.name + ' ' + p.brand + ' ' + p.type).toLowerCase();
      return inCat && (!q || hay.indexOf(q) > -1);
    });
    if (state.sort !== 'featured') {
      visible = visible.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (state.sort === 'za') visible.reverse();
    }
    grid.innerHTML = '';
    visible.forEach(function (p, i) { grid.appendChild(card(p, i)); });
    $('#empty').hidden = visible.length > 0;
    var what = state.cat === 'all' ? (q ? 'projects' : 'all projects') : catName[state.cat] + ' projects';
    $('#count').textContent = (visible.length ? 'Showing ' : 'No ') + what + (q ? ' matching “' + state.q.trim() + '”' : '') + (visible.length || q ? '' : ' yet');
  }

  $('#q').addEventListener('input', function () { state.q = this.value; render(); });
  $('#sort').addEventListener('change', function () { state.sort = this.value; render(); });
  $('#reset').addEventListener('click', function () { $('#q').value = ''; state.q = ''; setCat('all', true); });

  C.setList(function () { return visible.length ? visible : PRODUCTS; });

  /* ===== Header: mobile menu, hide on scroll, back to top ===== */
  var nav = $('#nav'), burger = $('#burger'), header = $('#header'), totop = $('#totop'), lastY = 0;
  /* "Scroll for more" cue: stays at the bottom of the screen through the case studies,
     and leaves once the designs below come into view */
  var cue = $('#cue'), listSec = $('#case-studies'), moreSec = $('#more');
  function showCue() {
    var vh = innerHeight;
    cue.classList.toggle('show', listSec.getBoundingClientRect().top < vh * 0.6 && moreSec.getBoundingClientRect().top > vh - 140);
  }
  addEventListener('scroll', showCue, { passive: true });
  addEventListener('resize', showCue);
  new ResizeObserver(showCue).observe(listSec); /* filters change the section height */

  function menu(open) {
    nav.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  addEventListener('resize', function () { if (innerWidth > 1000) menu(false); });
  addEventListener('scroll', function () {
    var y = scrollY;
    totop.classList.toggle('show', y > 700);
    lastY = y;
  }, { passive: true });
  totop.addEventListener('click', function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ===== Start: category from the URL (products.html?cat=baby) ===== */
  var m = /[?&]cat=([a-z]+)/.exec(location.search);
  setCat(m ? m[1] : 'all', false);
  var pm = /[?&]p=([a-z0-9-]+)/.exec(location.search);
  if (pm) openPreview(pm[1]);

  /* ===== More designs: a grid of extra packaging designs, each opens in a simple lightbox.
     Add more by dropping 1600px JPGs into assets/more and listing them here. */
  var MORE = [
    'assets/more/design-01.jpg', 'assets/more/design-02.jpg', 'assets/more/design-03.jpg',
    'assets/more/design-04.jpg', 'assets/more/design-05.jpg'
  ];
  var moreGrid = $('#moreGrid'), lb = $('#lb'), lbImg = $('img', lb), lbN = $('.lb-n', lb), lbAt = 0, lbFrom = null;
  MORE.forEach(function (src, i) {
    var li = document.createElement('li');
    li.style.setProperty('--d', (i % 2) * 0.08 + 's');
    li.innerHTML = '<button type="button" aria-label="View design ' + (i + 1) + '"><img loading="lazy" alt=""></button>';
    $('img', li).src = src;
    $('button', li).addEventListener('click', function () { lbFrom = this; showLb(i); });
    moreGrid.appendChild(li);
  });
  function showLb(i) {
    lbAt = (i + MORE.length) % MORE.length;
    lbImg.src = MORE[lbAt];
    lbN.textContent = (lbAt + 1) + ' / ' + MORE.length;
    if (lb.hidden) { lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-x', lb).focus(); }
  }
  function hideLb() {
    lb.hidden = true; document.body.style.overflow = '';
    if (lbFrom) lbFrom.focus();
  }
  $('.lb-x', lb).addEventListener('click', hideLb);
  $('.lb-prev', lb).addEventListener('click', function () { showLb(lbAt - 1); });
  $('.lb-next', lb).addEventListener('click', function () { showLb(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) hideLb(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') hideLb();
    else if (e.key === 'ArrowLeft') showLb(lbAt - 1);
    else if (e.key === 'ArrowRight') showLb(lbAt + 1);
  });
})();
