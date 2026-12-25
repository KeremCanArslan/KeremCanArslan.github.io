'use strict';

(() => {
  const kok = document.documentElement;
  const ingilizce = kok.lang === 'en';
  const ayrintiYolu = ingilizce ? 'work/' : 'isler/';
  // Eski ana sayfadan ayrıntı sayfasına taşınan bağlantılar.
  const tasinanBolumler = new Set(ingilizce ? [
    'all-demos',
    'tech',
    'how',
    'tools',
    'about',
    'experience',
    'clients',
    'guncel',
    'ornek-sayi',
    'work-kasa',
    'work-mesaj',
    'work-cari',
    'work-lastik',
    'work-sinyal',
    'work-heykel',
  ] : [
    'araclar',
    'dizin',
    'guncel',
    'hakkimda',
    'is-cari',
    'is-heykel',
    'is-kasa',
    'is-lastik',
    'is-mesaj',
    'is-sinyal',
    'musteriler',
    'nasil',
    'ornek-sayi',
    'teknoloji',
  ]);

  function parcaKimligi() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch {
      return '';
    }
  }

  function eskiBolumeGit() {
    const kimlik = parcaKimligi();
    if (!tasinanBolumler.has(kimlik) || document.getElementById(kimlik)) return false;
    const adres = new URL(ayrintiYolu, location.href);
    adres.search = location.search;
    adres.hash = location.hash;
    location.replace(adres.href);
    return true;
  }

  if (eskiBolumeGit()) return;
  addEventListener('hashchange', eskiBolumeGit);

  const hedef = document.getElementById(parcaKimligi());
  const $ = secici => document.querySelector(secici);
  const ust = $('.ust');
  const bolumler = [...document.querySelectorAll('[data-zemin]')].reverse();
  const ustRenkler = [...document.querySelectorAll('[data-ust-renk]')].reverse();
  const temaRengi = $('meta[name="theme-color"]');
  const sahneler = [...document.querySelectorAll('.sahne')];
  // Geniş düzenin ölçüleri cqw ve svh ile kurulur; bilmeyen tarayıcı yığılı düzende kalır.
  const genisDestek = CSS.supports('width', '1cqw') && CSS.supports('height', '1svh');
  const genis = matchMedia(genisDestek ? '(min-width: 1000px) and (min-aspect-ratio: 6/5)' : 'not all');

  // Afişe düşen sahnede yazılar sabit çubuğun altından geçer.
  function afisAltta() {
    return scrollY > 1 && sahneler.some(sahne => {
      if (sahne.classList.contains('sahne-etkin')) return false;
      const { top, bottom } = sahne.getBoundingClientRect();
      return top < ust.offsetHeight && bottom > 0;
    });
  }

  // Sahneler bitince üst çubuk, altındaki bölümün zeminini alır; durum çubuğu üstteki bölümün rengini alır.
  function ustCubuk() {
    const cizgi = ust.offsetHeight / 2;
    const bolum = bolumler.find(b => b.getBoundingClientRect().top - (b.dataset.zeminPayi || 0) <= cizgi);
    const renk = temaRengi && ustRenkler.length
      ? (ustRenkler.find(b => b.getBoundingClientRect().top <= 1) || ustRenkler[ustRenkler.length - 1]).dataset.ustRenk
      : '';
    if (bolum) ust.dataset.zemin = bolum.dataset.zemin;
    else if (afisAltta()) ust.dataset.zemin = 'sayfa';
    else delete ust.dataset.zemin;
    if (renk && temaRengi.content !== renk) temaRengi.content = renk;
  }

  // Üstteki satır kapanırken dokunulan başlık sınırın altında kalır; kullanıcı kaydırırsa bırakılır.
  function gorunurTut(baslik, sinir) {
    const bas = performance.now();
    const birak = new AbortController();
    const { signal } = birak;
    ['wheel', 'touchmove', 'pointerdown', 'keydown'].forEach(olay => {
      addEventListener(olay, () => birak.abort(), { passive: true, signal });
    });
    function tut() {
      if (signal.aborted) return;
      const eksik = baslik.getBoundingClientRect().top - sinir();
      if (eksik < 0) scrollBy({ top: eksik, behavior: 'instant' });
      if (performance.now() - bas < 500) requestAnimationFrame(tut);
      else birak.abort();
    }
    requestAnimationFrame(tut);
  }

  // Cümle pencereden uzunsa yapışmaz, yoksa altı hiç görünmez.
  function araEkraniKur() {
    const ara = $('.ara');
    const denetle = () => { ara.style.position = ara.offsetHeight > innerHeight + 1 ? 'relative' : ''; };
    new ResizeObserver(denetle).observe(ara);
    addEventListener('resize', denetle, { passive: true });
  }

  function hizmetleriKur() {
    document.querySelectorAll('.hizmet-listesi summary').forEach(baslik => {
      baslik.addEventListener('click', () => {
        if (!baslik.parentElement.open) gorunurTut(baslik, () => ust.offsetHeight);
      });
    });
  }

  // Kâğıt yer tutucusu, baskı görseli inince yerini ona bırakır.
  function baskilariHazirla() {
    document.querySelectorAll('.baski img').forEach(img => {
      const yuklendi = () => { if (img.naturalWidth) img.parentElement.classList.add('yuklu'); };
      if (img.complete && img.naturalWidth) yuklendi();
      else img.addEventListener('load', yuklendi, { once: true });
    });
  }

  // Alt yarının görüntüleri bir buçuk ekran önceden iner (etkin sahne yoksa).
  function gorselleriHazirla() {
    const gozlemci = new IntersectionObserver(kayitlar => {
      for (const { isIntersecting, target } of kayitlar) {
        if (!isIntersecting) continue;
        target.loading = 'eager';
        gozlemci.unobserve(target);
      }
    }, { rootMargin: '150% 0px' });
    document.querySelectorAll('.icerik img').forEach(img => gozlemci.observe(img));
  }

  function dalGolgesiniKur() {
    const isik = $('.masa-isigi');
    new IntersectionObserver(([kayit]) => {
      isik.classList.toggle('gorunur', kayit.isIntersecting);
    }).observe(isik);
  }

  function ornekleriKur() {
    const liste = $('.ornek-listesi');
    const ekran = $('.tablet-ekran');
    const cihaz = ekran.parentElement;
    const kareler = [...ekran.querySelectorAll('img')];
    const ogeler = [...liste.children].map(oge => ({
      oge,
      ad: oge.querySelector('.ornek-ad'),
      metin: oge.querySelector('p'),
    }));
    const fareli = matchMedia('(hover: hover)');
    const gecisler = new Map();
    // Ekranda üst üste duran görüntüler, en üstteki sonda.
    let yigin = [0];
    let etkin = 0;

    function kaldir(sira) {
      kareler[sira].classList.remove('acik');
      kareler[sira].style.zIndex = '';
      gecisler.get(sira)?.cancel();
      gecisler.delete(sira);
    }

    function gecisBitti(sira) {
      const yer = yigin.indexOf(sira);
      if (gecisler.get(sira).playbackRate < 0) {
        yigin.splice(yer, 1);
        kaldir(sira);
      } else {
        yigin.splice(0, yer).forEach(kaldir);
        gecisler.get(sira).cancel();
        gecisler.delete(sira);
      }
      if (yigin.length === 1) kareler[yigin[0]].style.zIndex = '';
    }

    function yonVer(sira, hiz) {
      const gecis = gecisler.get(sira);
      if (!gecis || gecis.playbackRate === hiz) return;
      gecis.playbackRate = hiz;
      gecis.play();
    }

    // Yeni görüntü alttan kayıp eskisini örter; altta bekleyen istenirse üstündekiler geri iner.
    function ekranaGetir(sira) {
      const yer = yigin.indexOf(sira);
      if (yer >= 0) {
        yonVer(sira, 1);
        yigin.slice(yer + 1).forEach(ust => yonVer(ust, -1));
        return;
      }
      const kare = kareler[sira];
      kare.style.zIndex = Number(kareler[yigin[yigin.length - 1]].style.zIndex) + 1;
      kare.classList.add('acik');
      yigin.push(sira);
      const gecis = kare.animate(
        [{ transform: 'translateY(100%)' }, { transform: 'none' }],
        { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'both' },
      );
      gecisler.set(sira, gecis);
      gecis.onfinish = () => gecisBitti(sira);
    }

    function sec(sira) {
      if (sira === etkin) return;
      ogeler[etkin].oge.classList.remove('etkin');
      ogeler[sira].oge.classList.add('etkin');
      etkin = sira;
      ekran.href = ogeler[sira].ad.href;
      durumYaz();
      const kare = kareler[sira];
      kare.loading = 'eager';
      const goster = () => { if (etkin === sira) ekranaGetir(sira); };
      if (kare.complete && kare.naturalWidth) {
        goster();
        return;
      }
      kare.addEventListener('load', goster, { once: true });
      // İnmemiş görüntü yeniden istenir; o sırada eskisi ekranda kalır.
      if (kare.complete) kare.srcset = kare.srcset;
    }

    // Dar düzende tablet listenin üstündeyse sınır onun altı; öbür düzenlerde üst çubuğun altıdır.
    function listeSiniri() {
      const tablet = cihaz.getBoundingClientRect();
      const ustte = !genis.matches && tablet.right > liste.getBoundingClientRect().left;
      return Math.max(ust.offsetHeight, ustte ? tablet.bottom : 0);
    }

    // Dokunmatikte ve dar düzende ad bir düğmedir: yalnız tableti değiştirir.
    const adDugme = () => !genis.matches || !fareli.matches;

    function durumYaz() {
      ogeler.forEach(({ ad }, sira) => {
        if (adDugme()) {
          ad.setAttribute('role', 'button');
          ad.setAttribute('aria-expanded', String(sira === etkin));
        } else {
          ad.removeAttribute('role');
          ad.removeAttribute('aria-expanded');
        }
      });
    }

    // Açıklamalar en uzununun boyunu alır, liste değişirken imlecin altından kaymaz.
    function aciklamaBoyu() {
      liste.style.removeProperty('--ek-boy');
      const boy = Math.max(...ogeler.map(({ metin }) => metin.offsetHeight));
      liste.style.setProperty('--ek-boy', `${boy}px`);
    }

    // Yığılı düzene geniş düzenin görseli gelmesin.
    if (!genisDestek) cihaz.querySelectorAll('source[media]').forEach(kaynak => kaynak.remove());
    kareler[0].classList.add('acik');
    ogeler.forEach(({ oge, ad }, sira) => {
      oge.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse' && !adDugme()) sec(sira);
      });
      ad.addEventListener('focus', () => {
        if (sira === etkin) return;
        sec(sira);
        if (adDugme()) gorunurTut(ad, listeSiniri);
      });
      ad.addEventListener('click', e => {
        if (!adDugme() || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        sec(sira);
        gorunurTut(ad, listeSiniri);
      });
    });
    [genis, fareli].forEach(medya => medya.addEventListener('change', durumYaz));
    addEventListener('resize', aciklamaBoyu, { passive: true });
    document.fonts.ready.then(aciklamaBoyu);
    durumYaz();
  }

  // Düz form boşluğu artıya çevirir; adres burada kurulur.
  function mesajiKur() {
    const form = $('.mesaj');
    const alan = form.elements.text;
    const hazirMetin = new URL($('.ust-yaz').href).searchParams.get('text');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const metin = alan.value.trim() || hazirMetin;
      window.open(`${form.action}?text=${encodeURIComponent(metin)}`, '_blank', 'noopener');
    });
  }

  kok.classList.add('is-js');
  try {
    window.sahneleriKur?.();
  } catch (hata) {
    console.error(hata);
  }

  // Sahne boyları ancak betik etkinleşince uzar; ilk bağlantıyı yeni konumuna taşı.
  // Yenilemede ve geri dönüşte okunan yeri tarayıcı geri getirir.
  if (hedef && !['back_forward', 'reload'].includes(performance.getEntriesByType('navigation')[0]?.type)) {
    hedef.scrollIntoView();
  }
  addEventListener('scroll', ustCubuk, { passive: true });
  addEventListener('resize', ustCubuk, { passive: true });
  ustCubuk();
  baskilariHazirla();
  if (!$('.sahne-etkin')) gorselleriHazirla();
  dalGolgesiniKur();
  araEkraniKur();
  ornekleriKur();
  hizmetleriKur();
  mesajiKur();
})();
