(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ===== Categories (keys match the industry cards on the home page) ===== */
  var CATEGORIES = [
    { key: 'all', name: 'All products' },
    { key: 'cosmetics', name: 'Cosmetics' },
    { key: 'baby', name: 'Baby Products' },
    { key: 'electronics', name: 'Electronics' },
    { key: 'household', name: 'Household' },
    { key: 'food', name: 'Food & Beverage' },
    { key: 'health', name: 'Health Supplements' },
    { key: 'pet', name: 'Pet Products' }
  ];

  /* ===== Products =====
     To add a product, copy one block below and change the values.
     cats:  one or more category keys from the list above
     cover: card image
     cs:    the case study shown in the preview window. Its images live in
            assets/cases/<dir>/ as header, title, hero, dieline, feature, brand
            and lifestyle .jpg. Paragraphs may use <b> for bold.
     images: (instead of cs) a simple list of [file, label] pictures */
  var TYPE_ROLES = [
    ['Primary Typeface', 'Brand name & headings'],
    ['Supporting Text', 'Features & technical information'],
    ['Secondary Typeface', 'Product names & subheadings'],
    ['Body Typeface', 'Product details & descriptions']
  ];
  var PRODUCTS = [
    {
      id: 'lumiwave-led-mask',
      name: 'LumiWave 7-in-1 LED Mask',
      brand: 'Nuovaglo',
      cats: ['cosmetics', 'electronics'],
      type: 'Retail box',
      cover: 'assets/products/led-mask-box.jpg',
      deliverables: ['Retail box', 'Dieline', '3D mockup', 'Brand system'],
      cs: {
        dir: 'nuovaglo', introBg: '#231f20', ink: '#ece9e6', typeBg: '#231f20',
        credit: 'Visual Identity &amp; Packaging<br>© March 2026',
        fonts: ['Century Gothic Pro', 'Inter 18pt Semibold', 'Inter 18pt Light', 'Inter 18pt Light'],
        paras: [
          'We believe that confidence begins with feeling comfortable in your own skin. Every moment of self-care, from a refreshing daily skincare routine to a relaxing beauty ritual, deserves innovation, care, and attention. The <b>LUMIWAVE 7-in-1 LED Rejuvenation Mask</b> is designed to bring advanced skincare technology into everyday beauty routines, helping users enjoy a convenient and rejuvenating experience while embracing the beauty of self-care.',
          'The LUMIWAVE packaging identity reflects innovation, sophistication, and the transformative power of modern skincare technology. A refined palette of warm white, soft grey, and elegant black, complemented by luxurious champagne-gold accents and subtle LED-inspired colour details, creates a premium and contemporary visual language. Thoughtfully balanced typography, clean layouts, and sophisticated graphic elements communicate quality, innovation, and reliability while giving the product a distinctive and luxurious presence on retail shelves.',
          'More than just packaging, <b>LUMIWAVE represents the perfect connection between beauty, technology, and self-care.</b> Designed to showcase its 7-in-1 LED rejuvenation technology, the packaging communicates a sense of modern luxury while making the product features clear and accessible. The result is a cohesive packaging concept that combines premium aesthetics with practical product communication, positioning LUMIWAVE as a sophisticated beauty-tech companion for everyday skincare and self-care rituals.'
        ]
      }
    },
    {
      id: 'kvibe-baby-wipes',
      name: 'GentleTouch Baby Wipes',
      brand: 'K-VIBE',
      cats: ['baby'],
      type: 'Flow-wrap pack',
      cover: 'assets/products/baby-wipes-pack.jpg',
      deliverables: ['Flow-wrap pack', 'Dieline', '3D mockup', 'Brand system'],
      cs: {
        dir: 'kvibe', introBg: '#d1e1f0', ink: '#1d3f8c', typeBg: 'linear-gradient(155deg,#1a4190 0%,#0b143f 42%,#0b143d 100%)',
        credit: 'Visual Identity &amp; Packaging<br>© March 2026',
        fonts: ['Elza Round Variable', 'Poppins Semibold', 'Poppins Medium', 'Poppins Regular'],
        paras: [
          'We believe that caring for a baby begins with the gentlest touch. Every little moment, from a fresh morning start to a comforting bedtime routine, deserves care, softness, and love. K-VIBE Gentle Touch Baby Wipes are designed to bring comfort and convenience to everyday baby care, helping parents feel confident that their little ones are treated with the tenderness they deserve.',
          'The K-VIBE packaging identity reflects the purity, softness, and warmth of a brand created for delicate baby skin. A calming palette of navy blue, sky blue, and white, complemented by warm yellow accents, creates a friendly yet modern visual language. Thoughtfully balanced typography, clean layouts, and gentle visual elements communicate freshness, trust, and reliability while giving the product a distinctive presence on retail shelves.',
          'More than just packaging, K-VIBE Gentle Touch represents the little moments that make parenthood special. From quick cleanups to everyday essentials, the design celebrates the bond between parents and babies through a visual identity that feels caring, approachable, and reassuring. The result is a cohesive packaging concept that combines practical product communication with a gentle personality, making K-VIBE a comforting companion in every family\'s daily routine.'
        ]
      }
    },
    {
      id: 'beeperfect-lady-shaver',
      name: '6-in-1 LadyShaver',
      brand: 'Beeperfect',
      cats: ['electronics'],
      type: 'Retail box',
      cover: 'assets/products/lady-shaver-box.jpg',
      deliverables: ['Retail box', 'Dieline', '3D mockup', 'Brand system'],
      cs: {
        dir: 'beeperfect', introBg: '#ffffff', ink: '#5a5a5c', typeBg: 'linear-gradient(90deg,#bb706d 0%,#f6a8a6 100%)',
        credit: 'Visual Identity &amp; Packaging<br>© September 2026',
        fonts: ['Montserrat ExtraBold', 'Montserrat Bold', 'Poppins Medium', 'Poppins Regular'],
        paras: [
          'We believe that personal care should be effortless, comfortable, and thoughtfully designed. The Beeperfect 6-IN-1 LadyShaver brings convenience and versatility to everyday grooming, combining multiple grooming attachments in one practical device. Designed for modern women, this multifunctional electric shaver offers a convenient grooming experience with wet and dry functionality, cordless operation, and a range of interchangeable attachments.',
          'The Beeperfect packaging identity reflects femininity, elegance, and modern personal care through a soft palette of blush pink, clean white, and subtle rose-gold accents. Delicate watercolor textures, refined graphic elements, and carefully balanced typography create a premium yet approachable visual language. The packaging highlights the product\'s multifunctional capabilities through clear feature communication, detailed attachment illustrations, and prominent product imagery, helping customers easily understand its versatility and value.',
          'More than just product packaging, the Beeperfect design aims to communicate confidence, convenience, and everyday self-care. The combination of elegant aesthetics and practical product information creates a cohesive packaging concept that balances visual appeal with functionality. From the main product presentation to the detailed attachment showcase, every element contributes to a polished retail presence that reflects the brand\'s commitment to convenient and comfortable personal grooming.'
        ]
      }
    },
    {
      id: 'zeltrix-d3-k2',
      name: 'Vitamin D3 + K2 Supplement',
      brand: 'Zeltrix',
      cats: ['health'],
      type: 'Stand-up pouch',
      cover: 'assets/cases/zeltrix/feature.jpg',
      coverPos: '70% 50%',
      deliverables: ['Stand-up pouch', 'Dieline', '3D mockup', 'Brand system'],
      cs: {
        dir: 'zeltrix', introBg: '#404042', ink: '#ecebe8', typeBg: '#404042',
        credit: 'Visual Identity &amp; Packaging<br>© March 2026',
        fonts: ['Apron Bold', 'Poppins Semibold', 'Poppins Medium', 'Poppins Light'],
        paras: [
          'We believe that everyday wellness begins with making simple, thoughtful choices for your health. From supporting your daily nutritional routine to maintaining a balanced lifestyle, quality supplements deserve packaging that communicates trust, clarity, and care. The <b>Zeltrix Vitamin D3 + K2 Dietary Supplement</b> is designed to present essential nutrients in a convenient and accessible format, combining Vitamin D3 and K2 with coconut oil in a premium supplement presentation.',
          'The ZELTRIX packaging identity reflects simplicity, modernity, and nutritional confidence. A refined combination of metallic silver, soft white, and sophisticated charcoal typography creates a clean and contemporary visual language, complemented by vibrant red accents and warm yellow tones inspired by the coconut oil ingredient. The prominent Vitamin D3 + K2 typography, carefully arranged product information, and distinctive coconut oil visual create a strong visual hierarchy while keeping the essential product details clear and accessible. Thoughtfully designed nutritional icons further communicate key product attributes, enhancing the packaging\'s informative and professional appearance.',
          'More than just packaging, <b>ZELTRIX represents the connection between nutritional wellness, quality, and everyday convenience.</b> Designed to showcase its 300 softgels, Vitamin D3 + K2 formulation, and coconut oil ingredient, the packaging communicates product benefits through a clean and engaging design approach. The stand-up pouch format combines practical functionality with a premium shelf presence, positioning ZELTRIX as a modern and approachable dietary supplement brand for everyday wellness.'
        ]
      }
    },
    {
      id: 'nord-kitchen-containers',
      name: 'Nord Kitchen Glass Food Storage',
      brand: 'Novalance',
      cats: ['household'],
      type: 'Retail box',
      cover: 'assets/cases/nord/hero.jpg',
      coverPos: '40% 50%',
      deliverables: ['Retail box', 'Dieline', '3D mockup', 'Brand system'],
      cs: {
        dir: 'nord', introBg: '#ffffff', ink: '#47474a', typeBg: '#00adef',
        credit: 'Visual Identity &amp; Packaging<br>© March 2026',
        fonts: ['NeoGram Extra bold', 'NeoGram Demi Bold', 'NeoGram Regular', 'NeoGram Regular'],
        paras: [
          'We believe that keeping food fresh begins with thoughtful everyday choices. From preparing healthy meals to storing fresh ingredients and enjoying leftovers, every moment in the kitchen deserves practicality, quality, and convenience. <b>Nord Kitchen Glass Food Storage Containers</b> are designed to make everyday food storage easier and more sustainable, helping households keep their food fresh while bringing simplicity and functionality to daily kitchen routines.',
          'The Nord Kitchen packaging identity reflects freshness, durability, and modern kitchen living. A clean combination of white, charcoal black, and vibrant sky blue creates a fresh and contemporary visual language, while high-quality product photography highlights the transparency and practicality of the glass containers. Clear typography, well-organized information, and carefully selected visual elements communicate product quality, functionality, and reliability. The packaging also emphasizes key product benefits, including its durable glass construction, BPA-free materials, and suitability for both freezing and oven use.',
          'More than just product packaging, Nord Kitchen represents a smarter and more organized approach to everyday food storage. Designed to communicate both functionality and quality, the packaging showcases the product from multiple perspectives while making its features easy for customers to understand. The result is a modern, cohesive packaging concept that combines attractive product presentation with clear communication, giving Nord Kitchen a distinctive and trustworthy presence on retail shelves.'
        ]
      }
    },
    {
      id: 'beepro-steamsense',
      name: 'SteamSense Garment Steamer',
      brand: 'Beepro',
      cats: ['household', 'electronics'],
      type: 'Product carton',
      cover: 'assets/products/steamer-packaging.jpg',
      desc: 'A bold black-and-rose-gold carton for a 2100W handheld steamer, with an icon-led feature panel, full spec table and accessories on the back.',
      deliverables: ['Product carton', 'Spec panel', 'Dieline', '3D mockup'],
      images: [
        ['assets/products/steamer-packaging.jpg', '3D product mockup'],
        ['assets/products/steamer-gift-box.jpg', 'All carton panels']
      ]
    }
  ];

  var catName = {};
  CATEGORIES.forEach(function (c) { catName[c.key] = c.name; });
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
    b.innerHTML = '<span></span><i></i>';
    b.firstChild.textContent = c.name;
    b.lastChild.textContent = n;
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
      '<button class="p-link" type="button">Preview product <span aria-hidden="true">→</span></button></div>';
    var img = $('img', a);
    img.src = p.cover;
    if (p.coverPos) img.style.objectPosition = p.coverPos;
    img.alt = p.brand + ' ' + p.name + ' packaging';
    $('.p-views', a).textContent = p.cs ? 'Case study' : p.images.length + (p.images.length === 1 ? ' view' : ' views');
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
    var where = state.cat === 'all' ? '' : ' in ' + catName[state.cat];
    $('#count').textContent = 'Showing ' + visible.length + ' of ' + PRODUCTS.length + ' products' + where + (q ? ' matching “' + state.q.trim() + '”' : '');
  }

  $('#q').addEventListener('input', function () { state.q = this.value; render(); });
  $('#sort').addEventListener('change', function () { state.sort = this.value; render(); });
  $('#reset').addEventListener('click', function () { $('#q').value = ''; state.q = ''; setCat('all', true); });

  /* ===== Preview box ===== */
  var pv = $('#pv'), cs = $('#cs'), lastFocus = null;
  function list() { return visible.length ? visible : PRODUCTS; }

  /* Case study, in the same order as the brand presentation boards:
     brand header, intro, hero shot, dieline, feature shot, typography + colours, lifestyle */
  function img(src, alt, cls) {
    return '<img class="' + (cls || 'cs-band') + '" src="' + src + '" alt="' + alt + '" decoding="async">';
  }
  function caseStudy(p) {
    var c = p.cs, d = 'assets/cases/' + c.dir + '/', who = p.brand + ' ' + p.name;
    var rows = TYPE_ROLES.map(function (r, i) {
      return '<div><dt><b>' + r[0] + '</b>' + r[1] + '</dt><dd>' + c.fonts[i] + '</dd></div>';
    }).join('');
    return img(d + 'header.jpg', p.brand + ' logo') +
      '<section class="cs-intro" style="background:' + c.introBg + ';color:' + c.ink + '">' +
        img(d + 'title.jpg', who, 'cs-title') +
        '<div class="cs-text"><p>' + c.paras.join('</p><p>') + '</p><p class="cs-credit">' + c.credit + '</p></div>' +
      '</section>' +
      img(d + 'hero.jpg', who + ' 3D product mockup') +
      img(d + 'dieline.jpg', 'Print-ready packaging design and technical dieline for ' + who) +
      img(d + 'feature.jpg', who + ' packaging mockup') +
      '<section class="cs-type">' +
        '<div class="cs-type-l" style="background:' + c.typeBg + '"><h3>Typography<br>System</h3><dl>' + rows + '</dl></div>' +
        '<div class="cs-type-r">' + img(d + 'brand.jpg', p.brand + ' logo and colour palette', 'cs-brand') + '</div>' +
      '</section>' +
      img(d + 'lifestyle.jpg', who + ' lifestyle photo');
  }
  function simpleStudy(p) {
    return '<section class="cs-intro" style="background:#fff;color:#4a4c44">' +
        '<h3 class="cs-name"></h3><p class="cs-sub"></p>' +
        '<div class="cs-text"><p class="cs-desc"></p></div>' +
      '</section>' +
      p.images.map(function (im) { return img(im[0], p.brand + ' ' + p.name + ': ' + im[1], 'cs-plain'); }).join('');
  }

  function fill(p) {
    $('#pvCat').textContent = p.cats.map(function (c) { return catName[c]; }).join(' · ');
    $('#pvTitle').textContent = p.brand + ' ' + p.name;
    $('#pvType').textContent = p.brand + ' · ' + p.type;
    var tags = $('#pvTags'); tags.innerHTML = '';
    p.deliverables.forEach(function (d) { var li = document.createElement('li'); li.textContent = d; tags.appendChild(li); });
    cs.innerHTML = p.cs ? caseStudy(p) : simpleStudy(p);
    if (!p.cs) {
      $('.cs-name', cs).textContent = p.name;
      $('.cs-sub', cs).textContent = p.brand;
      $('.cs-desc', cs).textContent = p.desc;
    }
    $('#pvScroll').scrollTop = 0;
    var l = list(), at = l.indexOf(p);
    $('#pvPrev').disabled = l.length < 2; $('#pvNext').disabled = l.length < 2;
    $('#pvPrev').dataset.to = l[(at - 1 + l.length) % l.length].id;
    $('#pvNext').dataset.to = l[(at + 1) % l.length].id;
  }

  function openPreview(id, from) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = from || lastFocus;
    fill(p);
    pv.classList.add('open');
    pv.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.x', pv).focus();
  }
  function closePreview() {
    pv.classList.remove('open');
    pv.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $('#pvPrev').addEventListener('click', function () { openPreview(this.dataset.to); });
  $('#pvNext').addEventListener('click', function () { openPreview(this.dataset.to); });
  $$('[data-close]', pv).forEach(function (c) { c.addEventListener('click', closePreview); });
  document.addEventListener('keydown', function (e) {
    if (!pv.classList.contains('open')) return;
    if (e.key === 'Escape') closePreview();
  });

  /* ===== Header: mobile menu, hide on scroll, back to top ===== */
  var nav = $('#nav'), burger = $('#burger'), header = $('#header'), totop = $('#totop'), lastY = 0;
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
})();
