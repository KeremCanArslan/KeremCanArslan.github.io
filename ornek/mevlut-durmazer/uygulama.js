(function () {
  'use strict';

  var EN = {
    atla: 'Skip to content',
    unvan: 'Real Estate Consultant',
    anaMenu: 'Main menu', altMenu: 'Footer menu', dil: 'Language',
    menuAc: 'Open menu', menuKapat: 'Close menu',
    mIlanlar: 'Listings', mHizmetler: 'Services', mBolgeler: 'Regions', mBlog: 'Blog', mHakkimda: 'About',
    magaza: 'My sahibinden store',
    aciklama: 'Mevlüt Durmazer, residential and commercial property specialist. Property for sale, for rent and business transfers.',
    g1: 'Istanbul first,', g2: 'then all of Türkiye,', g3: 'Cyprus and Greece.',
    girisAlt: 'Residential and commercial property specialist. Property for sale, for rent and business transfers.',
    s1a: 'I’m selling', s2a: 'I’m buying', s3a: 'I’m transferring my business', s4a: 'I’m buying from abroad', s4b: 'Citizenship and residence',
    deger: 'Free valuation', ilanGor: 'See the listings',
    ilanBas: 'Featured listings', ilanNot: 'Photos and details are on each listing’s sahibinden page.',
    t1: 'Building for sale', t2: 'Apartment for sale', t3: 'Shop for sale', t4: 'Shop for sale', t5: 'Historic building for sale',
    f1: 'TRY 60,000,000', b1: 'Entire historic building for sale in Nevizade, with active rental income', y1: 'Beyoğlu, Istanbul',
    f2: 'TRY 49,900,000', b2: 'Sea-view 2+1 apartment next to the Galata Tower', y2: 'Beyoğlu, Istanbul',
    f3: 'TRY 43,000,000', b3: 'Investment shop / commercial unit for sale on Nispetiye Avenue, Levent', y3: 'Beşiktaş, Istanbul',
    f4: 'TRY 29,000,000', b4: 'Shop for sale in Firuzağa, Cihangir, Beyoğlu', y4: 'Beyoğlu, Istanbul',
    f5: 'TRY 25,000,000', b5: 'Historic building in Fatih: 225 m² usable area, garden, 3 shops', y5: 'Fatih, Istanbul',
    gor: 'View on sahibinden', tumIlan: 'All my listings on sahibinden',
    hizmetBas: 'Services',
    h1a: 'Residential', h1b: 'Sale and rental of apartments, residences and villas.',
    h2a: 'Commercial property', h2b: 'Stores, shops, offices, office towers and warehouses.',
    h3a: 'Business transfer', h3b: 'Handover of running businesses and commercial premises.',
    h4a: 'Land', h4b: 'Value analysis, purchase and sale.',
    h5a: 'Developers and landowners', h5b: 'Bringing landowners and construction firms together for a project.',
    h6a: 'International buyers', h6b: 'Property purchase, citizenship, residence permit and notarised lease agreements.',
    bolgeBas: 'Regions',
    r1a: 'Istanbul', r1b: 'All five featured listings are here: Beyoğlu, Beşiktaş and Fatih.',
    r2a: 'Türkiye', r2b: 'Homes, business premises and land.',
    r3a: 'Cyprus', r3b: 'Investment property.',
    r4a: 'Greece', r4b: 'Investment property.',
    bantBas: 'Find out what your property is worth, free of charge',
    bantAlt: 'Send the address, the size and a few photos on WhatsApp.',
    bantDugme: 'Request a valuation on WhatsApp',
    blogBas: 'Blog', blogNot: 'You will add the articles yourself; the three titles below are samples.',
    ornek: 'Sample post', oku: 'Read',
    z1: 'Three things to check first when buying a shop',
    z2: 'Documents to prepare before letting a property',
    z3: 'Buying a home in Greece: where to start',
    yaziNot: 'This is sample text. On the live site your own article will appear here.',
    hakUnvan: 'Residential and commercial property specialist',
    hakMetin: 'I handle sales, rentals and transfers of residential and commercial property. My office is in Istanbul; I also work across Türkiye, in Cyprus and in Greece.',
    k1a: 'Specialism', k1b: 'Residential and commercial property', k2a: 'Office', k3a: 'I work in', k3b: 'Türkiye, Cyprus, Greece',
    demo: 'Demo design',
    degerMetin: 'On the live site this button opens your WhatsApp directly. The visitor’s message is ready to send:',
    degerMesaj: 'Hello, I would like a free valuation for my property.',
    tamam: 'OK'
  };

  var BASLIK = {
    tr: document.title,
    en: 'Mevlüt Durmazer | Real Estate Consultant, Istanbul'
  };

  // Örnek yazıların ilk paragrafı; başlıklar sayfadaki listeden alınır.
  var YAZI = {
    tr: {
      1: 'Cadde üzerindeki yaya akışı, vitrinin genişliği ve tapudaki niteliği. Bu üçü hem kirayı hem satışı etkiler.',
      2: 'Tapu bilgisi, demirbaş listesi ve dairenin teslim anındaki fotoğrafları. Sözleşmeden önce hazır olursa teslim hızlı biter.',
      3: 'Önce bütçe ve bölge, sonra tapu kaydının incelenmesi. Görmeye gitmeden önce kısa bir liste çıkarmak zaman kazandırır.'
    },
    en: {
      1: 'Foot traffic on the street, the width of the shop front and the use stated on the title deed. All three affect both rent and resale.',
      2: 'Title deed details, an inventory list and photos of the property at handover. If they are ready before the contract, handover is quick.',
      3: 'First the budget and the area, then a check of the title record. A short list before you travel saves time.'
    }
  };

  var kok = document.documentElement;
  var hepsi = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var bul = function (id) { return document.getElementById(id); };

  /* Dil: Türkçe metin HTML'den okunur, İngilizcesi yukarıdaki sözlükten gelir */
  var metinler = hepsi('[data-i]').map(function (el) { return { el: el, ad: el.dataset.i, tr: el.textContent }; });
  var etiketler = hepsi('[data-i-aria]').map(function (el) { return { el: el, ad: el.dataset.iAria, tr: el.getAttribute('aria-label') }; });
  var aciklama = hepsi('meta[name=description],meta[property="og:description"]');
  var aciklamaTr = aciklama[0].content;
  var dil = 'tr';

  function dilUygula(yeni) {
    dil = yeni === 'en' ? 'en' : 'tr';
    var en = dil === 'en';
    kok.lang = dil;
    document.title = BASLIK[dil];
    document.querySelector('meta[property="og:title"]').content = BASLIK[dil];
    aciklama.forEach(function (m) { m.content = en ? EN.aciklama : aciklamaTr; });
    metinler.forEach(function (m) { m.el.textContent = en ? EN[m.ad] : m.tr; });
    etiketler.forEach(function (m) { m.el.setAttribute('aria-label', en ? EN[m.ad] : m.tr); });
    hepsi('[data-dil]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.dil === dil)); });
  }

  function kayitliDil() {
    var adres = /[?&]lang=(tr|en)\b/.exec(location.search);
    if (adres) return adres[1];
    try { return localStorage.getItem('dil'); } catch (e) { return null; }
  }

  hepsi('[data-dil]').forEach(function (b) {
    b.addEventListener('click', function () {
      dilUygula(b.dataset.dil);
      try { localStorage.setItem('dil', dil); } catch (e) { /* gizli pencere */ }
      try {
        var u = new URL(location.href);
        u.searchParams.set('lang', dil);
        history.replaceState(null, '', u);
      } catch (e) { /* file:// */ }
    });
  });
  if (kayitliDil() === 'en') dilUygula('en');

  /* Pencereler ve telefon menüsü */
  var cubuk = bul('cubuk');
  var ustDeger = bul('ust-deger');
  var girisDugme = document.querySelector('.giris-dugme');
  var girisGorunur = true;
  var acan = null;

  function cubukTazele() {
    var acik = !girisGorunur && !document.querySelector('dialog[open]');
    cubuk.classList.toggle('acik', acik);
    cubuk.inert = !acik;
  }

  function ac(pencere, dugme) {
    acan = dugme;
    if (pencere.showModal) pencere.showModal();
    else {
      /* Eski Safari: yerleşimi .yedek sınıfı verir */
      pencere.classList.add('yedek');
      pencere.setAttribute('open', '');
    }
    pencere.scrollTop = 0;
    kok.classList.add('kilit');
    cubukTazele();
  }

  function kapandi() {
    kok.classList.remove('kilit');
    cubukTazele();
    if (acan) acan.focus({ preventScroll: true });
    acan = null;
  }

  function kapat(d) {
    if (d.close) { d.close(); return; }
    d.removeAttribute('open');
    kapandi();
  }

  hepsi('dialog').forEach(function (d) {
    var basilan = null;
    d.addEventListener('pointerdown', function (e) { basilan = e.target; });
    d.addEventListener('click', function (e) {
      var disari = e.target === d && basilan === d && d.id !== 'menu';
      var secilen = e.target.closest('[data-kapat], .menu a');
      if (!disari && !secilen) return;
      /* Menüden bölüme gidilirken odak menü düğmesine dönmez, bölüme geçer */
      var yol = secilen && secilen.getAttribute('href');
      var hedef = yol && yol.charAt(0) === '#' ? bul(yol.slice(1)) : null;
      if (hedef) acan = null;
      kapat(d);
      if (hedef) {
        hedef.setAttribute('tabindex', '-1');
        hedef.focus({ preventScroll: true });
      }
    });
    d.addEventListener('close', kapandi);
  });

  hepsi('[data-pencere]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.yazi) {
        bul('p-yazi-bas').textContent = b.textContent;
        bul('p-yazi-1').textContent = YAZI[dil][b.dataset.yazi];
      }
      ac(bul(b.dataset.pencere), b);
    });
  });

  var menuAc = document.querySelector('.menu-ac');
  menuAc.addEventListener('click', function () { ac(bul('menu'), menuAc); });
  var genis = matchMedia('(min-width: 1024px)');
  if (genis.addEventListener) genis.addEventListener('change', function (e) {
    if (e.matches && bul('menu').hasAttribute('open')) kapat(bul('menu'));
  });

  /* Aynı hizmet satırına ikinci kez gidilince vurgu yeniden başlasın */
  hepsi('a[href^="#hizmet-"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var ad = document.querySelector(a.getAttribute('href') + ' h3');
      ad.style.animation = 'none';
      void ad.offsetWidth;
      ad.style.animation = '';
    });
  });

  /* Alt çubuk, üst çubuktaki değerleme düğmesi ve bölüm belirmesi */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (k) {
      girisGorunur = k[k.length - 1].isIntersecting;
      ustDeger.classList.toggle('acik', !girisGorunur);
      cubukTazele();
    }, { rootMargin: '-64px 0px 0px 0px' }).observe(girisDugme);

    var izle = new IntersectionObserver(function (k) {
      k.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add('gorundu');
        izle.unobserve(x.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    hepsi('.bel').forEach(function (el) { izle.observe(el); });
    kok.classList.add('hareket');
  }
})();
