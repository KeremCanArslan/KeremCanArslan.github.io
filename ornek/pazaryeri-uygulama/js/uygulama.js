(function () {
  'use strict';

  const { kacir, simge, simgeDefteri, baslik, dugme, onayDugmeleri, adimlar, adimCizgisi, bayiHatasi,
    aliciSiparisYolu, saticiSiparisYolu, bayiIsYolu } = globalThis.BayiOrtak;
  const motor = globalThis.BayiMotor.olustur();
  const ekranlar = new Map();
  const roller = [
    { id: 'alici', ad: 'Alıcı', simge: 'alici', ozet: 'Ürün seçer, sipariş verir, bayiden alır' },
    { id: 'satici', ad: 'Satıcı', simge: 'dukkan', ozet: 'Ürün ekler, siparişi bayiye bırakır' },
    { id: 'bayi', ad: 'Bayi', simge: 'depo', ozet: 'Teslim alır, teslim eder' }
  ];
  const sekmeler = {
    alici: [['/alici', 'Ana sayfa', 'ev'], ['/alici/urunler', 'Ürünler', 'sepet'],
      ['/alici/siparislerim', 'Siparişlerim', 'liste'], ['/alici/bildirimler', 'Bildirimler', 'zil']],
    satici: [['/satici', 'Siparişler', 'liste'], ['/satici/urunler', 'Ürünlerim', 'canta'], ['/satici/odemeler', 'Ödemeler', 'odeme']],
    bayi: [['/bayi', 'Bugün', 'takvim'], ['/bayi/gecmis', 'Geçmiş', 'gecmis'], ['/bayi/odemeler', 'Ödemeler', 'odeme']]
  };
  const adNotu = 'BırakAl geçici addır, adınız ve logonuz buraya gelecek.';
  const demoNotu = 'Ürünler, satıcılar, bayiler ve fiyatlar örnektir.';
  const masaGenisligi = '(min-width: 900px) and (min-height: 600px)';
  const sifirlamaAnahtari = 'bayi-demo-yeni-ziyaret';
  const hesapOturumuAnahtari = 'bayi-demo-hesaplar';
  let ortam;

  function ekran(yol, tanim) {
    ekranlar.set(yol, tanim);
  }

  function bolumleriCoz(yol) {
    try {
      return yol.split('/').filter(Boolean).map(oge => decodeURIComponent(oge));
    } catch (hata) {
      if (!(hata instanceof URIError)) throw hata;
      return null;
    }
  }

  function yolEsle(hash = '') {
    const adres = hash.replace(/^#/, '');
    const soru = adres.indexOf('?');
    const parcalar = bolumleriCoz(soru < 0 ? adres : adres.slice(0, soru));
    const q = Object.fromEntries(new URLSearchParams(soru < 0 ? '' : adres.slice(soru + 1)));
    if (parcalar) {
      for (const [yol, tanim] of ekranlar) {
        const desen = yol.split('/').filter(Boolean);
        if (desen.length !== parcalar.length) continue;
        const p = {};
        const eslesti = desen.every((oge, i) => {
          if (!oge.startsWith(':')) return oge === parcalar[i];
          p[oge.slice(1)] = parcalar[i];
          return true;
        });
        if (eslesti && yol !== '/') return { yol, tanim, p, q };
      }
    }
    const ana = (ortam?.masa ?? globalThis.matchMedia?.(masaGenisligi))?.matches ? '/alici' : '/';
    return { yol: '/', tanim: ekranlar.get(ana) ?? ekranlar.get('/'), p: {}, q: {} };
  }

  function hesapId(rol) {
    return ortam?.hesaplar.get(rol) ?? motor.durum()[rol + 'Id'];
  }

  function oturumHesaplariniOku() {
    const hesaplar = new Map();
    try {
      const kayit = JSON.parse(sessionStorage.getItem(hesapOturumuAnahtari));
      for (const rol of ['satici', 'bayi']) {
        const id = kayit?.[rol];
        if (typeof id === 'string' && motor[rol](id)) hesaplar.set(rol, id);
      }
    } catch {
      // Oturum deposu kapalıysa açık hesaplar bellekte tutulur.
      return hesaplar;
    }
    return hesaplar;
  }

  function oturumHesaplariniYaz() {
    const { hesaplar } = ortam;
    try {
      if (hesaplar.size) sessionStorage.setItem(hesapOturumuAnahtari, JSON.stringify(Object.fromEntries(hesaplar)));
      else sessionStorage.removeItem(hesapOturumuAnahtari);
    } catch {
      // Oturum deposu kapalıysa sekme içindeki seçim yine çalışır.
      return;
    }
  }

  function acikHesabiKaydet(rol, id) {
    ortam.acik.yerel.hesapId = id;
    if (ortam.hesaplar.get(rol) === id) return;
    ortam.hesaplar.set(rol, id);
    oturumHesaplariniYaz();
  }

  function hesapSec(rol, id) {
    try {
      if (motor[rol](id)) {
        if (hesapId(rol) !== id) ortam.kisaBildirim = null;
        ortam.kullaniciHesaplari.set(rol, id);
        acikHesabiKaydet(rol, id);
      }
      motor.hesapSec(rol, id);
    } catch (hata) {
      kisaBildirim(bayiHatasi(hata));
      pencereKapat();
      return;
    }
    pencereKapat(() => {
      const yol = ortam.acik.adres.split('?')[0];
      const q = new URLSearchParams(ortam.acik.q);
      q.set('hesap', id);
      gec(yol + '?' + q.toString(), { yerinde: true });
    });
  }

  function bayiIsHesabi(siparis) {
    if (['saticida', 'incelemede', 'satici-bayisinde'].includes(siparis?.durum)) return siparis.saticiBayisiId;
    if (siparis?.durum === 'yolda' || siparis?.durum === 'alici-bayisinde') return siparis.aliciBayisiId;
    return null;
  }

  function rolYolu(rol, secilen, siparis, bayiIsi) {
    if (rol === 'alici') return '/alici';
    const hesap = secilen ?? (rol === 'bayi' ? bayiIsHesabi(bayiIsi) :
      siparis?.durum !== 'dekont-bekleniyor' ? siparis?.saticiId : null);
    if (!hesap) return '/' + rol;
    return rol === 'bayi' ? bayiIsYolu(hesap) : '/satici?' + new URLSearchParams({ hesap });
  }

  function rolSatirlari(sira, yollar) {
    return '<nav class="rol-satirlari" aria-label="Roller">' + roller.map(rol =>
      '<a class="rol-satiri" href="#' + kacir(yollar[rol.id]) + '">' + simge(rol.simge) +
      '<span><strong>' + rol.ad + '</strong><small>' + rol.ozet + '</small></span>' +
      (sira?.rol === rol.id ? siraNoktasi() : '') + simge('ileri') + '</a>').join('') + '</nav>';
  }

  ekran('/', {
    baslik: 'Uygulamanızı üç taraftan gezin',
    ciz: () => '<div class="acilis-gorsel"><img src="img/acilis.webp" alt="" width="1100" height="1467" fetchpriority="high">' +
      '<div class="acilis-baslik"><strong translate="no">BırakAl</strong>' + baslik('Uygulamanızı üç taraftan gezin') + '</div></div>' +
      '<div class="acilis-icerik">' + rolSatirlari(null, rolYollari(izlenenSiparis().siparis)) +
      '<p>Alıcı olarak sipariş verin, aynı siparişi satıcı ve bayi ekranlarında izleyin.</p>' +
      '<p>' + adNotu + ' ' + demoNotu + '</p></div>'
  });

  function siraNoktasi() {
    return '<span class="sira-noktasi"><span class="gizli-metin">Sırada</span></span>';
  }

  function izlenenSiparis() {
    let izlenen;
    for (const siparis of motor.aliciSiparisleri()) {
      if (siparis.ornek) continue;
      const sira = siradaki(siparis, motor, ortam.gorulenSaticiSiparisleri.has(siparis.kod));
      if (!sira) continue;
      if (izlenen) return { ...izlenen, coklu: true };
      izlenen = { siparis, sira };
    }
    return izlenen ?? { siparis: motor.sonSiparisim() };
  }

  function rolYollari(siparis) {
    const bayiIsi = bayiIsHesabi(siparis) ? siparis :
      motor.aliciSiparisleri().find(s => !s.ornek && bayiIsHesabi(s));
    return Object.fromEntries(roller.map(({ id }) => [id, rolYolu(id, ortam?.kullaniciHesaplari.get(id), siparis, bayiIsi)]));
  }

  function siradaki(siparis, kaynak = motor, saticiGoruldu = false) {
    if (!siparis) return null;
    if (siparis.durum === 'saticida' && !saticiGoruldu) {
      return { rol: 'satici', hesapId: siparis.saticiId, eylem: 'bayiye-birak',
        aciklama: 'satıcı ürünü bayiye bırakacak', yol: saticiSiparisYolu(siparis.kod, siparis.saticiId) };
    }
    const sira = kaynak.sirada(siparis.kod);
    if (!sira || sira.bitti) return null;
    const kod = encodeURIComponent(siparis.kod);
    if (sira.eylem === 'dekont') return { ...sira, aciklama: 'dekontu yükleyin', yol: '/alici/odeme/' + kod };
    if (sira.eylem === 'para') return { ...sira, aciklama: 'satıcı parasını bayiden alacak',
      yol: saticiSiparisYolu(siparis.kod, sira.hesapId) };
    const bayi = kaynak.bayi(sira.hesapId);
    const eylem = sira.eylem === 'incelendi' ? 'inceleyip paketleyecek' :
      sira.eylem === 'teslim-aldi' ? 'ürünü teslim alacak' :
      siparis.durum === 'alici-bayisinde' ? 'alıcıya teslim edecek' : 'ürünü yola çıkaracak';
    return { ...sira, aciklama: bayi.ad + ' ' + eylem, yol: bayiIsYolu(bayi.id, siparis.kod) };
  }

  function html(eleman, icerik) {
    if (ortam.parcalar.get(eleman) === icerik) return;
    ortam.parcalar.set(eleman, icerik);
    eleman.innerHTML = icerik;
  }

  function kabukCiz() {
    const { bolgeler, acik } = ortam;
    const { rol, sekme } = acik.tanim;
    const { siparis, sira, coklu } = izlenenSiparis();
    const urunAd = coklu ? siparis.urunAd : '';
    const baslik = coklu ? 'Sırada, ' + kacir(urunAd.length > 24 ? urunAd.slice(0, 23) + '…' : urunAd) : 'Sırada';
    const yollar = rolYollari(siparis);
    const okunmamis = motor.bildirimler().filter(bildirim => !bildirim.okundu).length;
    const adimBurada = sira && acik.adres.split('?')[0] === sira.yol.split('?')[0] &&
      (sira.rol === 'alici' || sira.hesapId === hesapId(sira.rol));
    const sekmeVar = Boolean(rol && sekme);
    const bildirim = rol && ortam.kisaBildirim;

    html(bolgeler.roller, rol ? '<nav class="rol-cubugu" aria-label="Demo rolleri">' + roller.map(oge =>
      '<a href="#' + kacir(yollar[oge.id]) + '"' + (rol === oge.id ? ' aria-current="true"' : '') + '>' + oge.ad +
      (sira?.rol === oge.id ? siraNoktasi() : '') + '</a>').join('') +
      '<button type="button" class="simge-dugme" data-islem="demo-menu" aria-label="Demo menüsü">' + simge('menu') + '</button></nav>' : '');
    html(bolgeler.sira, rol && sira && !adimBurada && !bildirim ? '<div class="akis-satiri siradaki-satir"><span>' + baslik + ': ' + kacir(sira.aciklama) +
      '</span><a href="#' + kacir(sira.yol) + '">Geç</a></div>' : '');
    html(bolgeler.kisa, bildirim ? '<span>' + kacir(bildirim.metin) + '</span>' +
      (bildirim.baglanti ? '<a href="#' + kacir(bildirim.baglanti.yol) + '">' + kacir(bildirim.baglanti.metin) + '</a>' : '') : '');
    html(bolgeler.sekmeler, sekmeVar ? '<nav class="sekme-cubugu" aria-label="Uygulama sekmeleri">' + sekmeler[rol].map(([yol, ad, ikon]) => {
      const etkin = yol === sekme;
      const sayiVar = ikon === 'zil' && okunmamis > 0;
      return '<a href="#' + yol + '"' + (etkin ? ' aria-current="page"' : '') + (sayiVar ? ' aria-label="' + ad +
        ', okunmamış ' + okunmamis + '"' : '') + '><span class="sekme-simge">' + simge(ikon + (etkin ? '-dolu' : '')) +
        (sayiVar ? '<span class="sekme-sayi sayisal" aria-hidden="true">' + okunmamis + '</span>' : '') + '</span><span>' + ad + '</span></a>';
    }).join('') + '</nav>' : '');

    html(bolgeler.sol, '<p class="masa-marka" translate="no">BırakAl</p><p class="masa-baslik">Uygulamanızı üç taraftan gezin</p>' +
      rolSatirlari(sira, yollar) + dugme('Demoyu baştan başlat', { islem: 'sifirlama-sor', tur: 'metin' }) +
      '<div class="masa-notlari"><p>' + adNotu + '</p><p>' + demoNotu + '</p></div>');
    let sag = '<h2>Demo siparişi</h2><p>Alıcı olarak bir sipariş verin, adımları buradan izleyin.</p>';
    if (siparis) {
      const liste = adimlar(siparis, motor, { aliciBakisi: rol === 'alici' });
      const adim = liste.find(adim => adim.sirada);
      if (adim && sira) {
        if (sira.eylem === 'para') adim.sirada = false;
        else adim.yol = sira.yol;
      }
      sag = '<h2 class="sayisal" translate="no">' + kacir(siparis.kod) + '</h2>' + adimCizgisi(liste) +
        (sira?.eylem === 'para' ? '<a class="metin-baglanti" aria-current="step" href="#' + kacir(sira.yol) +
          '">Satıcı parasını bayiden alacak</a>' : '');
    }
    html(bolgeler.sag, sag);
  }

  function secimAraligi(eleman) {
    return eleman && typeof eleman.selectionStart === 'number' ?
      [eleman.selectionStart, eleman.selectionEnd, eleman.selectionDirection] : null;
  }

  function kaydirmaYuzeyi() {
    const ana = ortam.bolgeler.ekran;
    return ana.querySelector('[data-kaydir]') ?? ana;
  }

  function ekranCiz(yenile = false) {
    const { bolgeler, acik } = ortam;
    const { tanim, p, q } = acik;
    const ana = bolgeler.ekran;
    const oncekiOdak = document.activeElement;
    const secim = secimAraligi(oncekiOdak);
    const taslaklar = new Map();
    const yatayKonumlar = new Map();
    const taslakAlanlari = '[data-taslak] :is(input, textarea, select)[name]';
    const anahtar = alan => (alan.closest('[data-taslak]').dataset.taslak || '') + '/' + alan.name + '/' + (alan.id || alan.type);

    if (yenile) {
      for (const alan of ana.querySelectorAll(taslakAlanlari)) taslaklar.set(anahtar(alan), alan);
      for (const alan of ana.querySelectorAll('[data-yatay-kaydir]')) yatayKonumlar.set(alan.dataset.yatayKaydir, alan.scrollLeft);
    }
    const konum = yenile ? kaydirmaYuzeyi().scrollTop : ortam.konumlar.get(acik.id) ?? 0;
    ana.innerHTML = tanim.ciz(p, q, acik.yerel);
    ana.dataset.ekran = acik.yol;
    let yeniOdak = yenile && ana.id === oncekiOdak?.id ? ana : null;
    for (const alan of ana.querySelectorAll(taslakAlanlari)) {
      const eski = taslaklar.get(anahtar(alan));
      if (!eski || eski.type !== alan.type) continue;
      if (alan.type === 'file') alan.replaceWith(eski);
      else if (alan.type === 'checkbox' || alan.type === 'radio') alan.checked = eski.checked;
      else alan.value = eski.value;
      if (eski === oncekiOdak) yeniOdak = alan.type === 'file' ? eski : alan;
    }

    if (!ortam.pencere) {
      const hedef = yenile ? yeniOdak ?? esOdak(ana, oncekiOdak) : ana.querySelector('h1') ?? ana;
      hedef?.focus({ preventScroll: true });
      if (secim && hedef === yeniOdak) hedef.setSelectionRange?.(...secim);
    }
    kaydirmaYuzeyi().scrollTop = konum;
    for (const alan of ana.querySelectorAll('[data-yatay-kaydir]')) {
      if (yatayKonumlar.has(alan.dataset.yatayKaydir)) alan.scrollLeft = yatayKonumlar.get(alan.dataset.yatayKaydir);
    }
    tanim.bagla?.(ana, p, q, acik.yerel, yenile);
    document.title = acik.yol === '/' ? ortam.baslangicBasligi : tanim.baslik + ', BırakAl';
  }

  function saticiDuraginiKaydet() {
    if (ortam.acik.yol !== '/satici/siparis/:kod') return;
    const siparis = motor.siparis(ortam.acik.p.kod);
    if (siparis?.durum === 'saticida' && siparis.saticiId === hesapId('satici')) {
      ortam.gorulenSaticiSiparisleri.add(siparis.kod);
    }
  }

  function esOdak(kok, onceki) {
    if (!onceki || onceki.isConnected) return null;
    return [...kok.querySelectorAll('a[href], button[data-islem], [data-odak]')].find(yeni =>
      yeni.tagName === onceki.tagName && yeni.getAttribute('href') === onceki.getAttribute('href') &&
      yeni.dataset.islem === onceki.dataset.islem && yeni.dataset.deger === onceki.dataset.deger &&
      yeni.dataset.odak === onceki.dataset.odak && !yeni.disabled);
  }

  function gecmisYaz(adres, degistir = false, durum = {}) {
    const kayit = { id: ++ortam.sonId, adres, sira: (ortam.gecmis?.sira ?? 0) + (degistir ? 0 : 1), ...durum };
    if (degistir) history.replaceState(kayit, '', '#' + adres);
    else history.pushState(kayit, '', '#' + adres);
    return kayit;
  }

  function konumuKaydet() {
    if (ortam.acik) ortam.konumlar.set(ortam.acik.id, kaydirmaYuzeyi().scrollTop);
  }

  function gec(yol, { degistir = false, yerinde = false, ustOnay, bildirim } = {}) {
    const adres = yol.replace(/^#/, '');
    const onceki = ortam.acik;
    const hedefHesap = onceki?.q.hesap;
    if (adres === onceki?.adres && (!hedefHesap || hedefHesap === hesapId(onceki.tanim.rol))) {
      pencereKapat();
      return;
    }
    if (!yerinde && taslagiSor(() => gec(yol, { degistir, ustOnay, bildirim }))) return;
    if (yerinde && onceki && yolEsle(adres).yol === onceki.yol) {
      history.replaceState({ ...history.state, adres }, '', '#' + adres);
      ortam.gecmis = history.state;
      Object.assign(onceki, { adres, q: yolEsle(adres).q });
      return;
    }
    const kapat = Boolean(ortam.pencere);
    if (kapat) pencereGizle(false);
    if (degistir && !kapat) {
      // Tamamlanan işlem eski formun geçmiş kaydını devralır.
      ortam.degisenAdres = { adres, onceki: history.state?.onceki, ustOnay, bildirim };
      location.replace('#' + adres);
      return;
    }
    konumuKaydet();
    gecmisYaz(adres, kapat, { onceki: onceki?.adres });
    adresiAc();
    if (bildirim) kisaBildirim(bildirim.metin, bildirim.baglanti);
  }

  function adresiAc() {
    if (ortam.ilkId && history.state?.id < ortam.ilkId) gecmisYaz('/', true);
    const adres = location.hash.slice(1) || '/';
    const eslesme = yolEsle(adres);
    const degisen = ortam.degisenAdres;
    let durum = history.state;
    if (!durum?.id || durum.adres !== adres) {
      const onceki = degisen?.adres === adres ? degisen.onceki : ortam.acik?.adres;
      const sira = (ortam.gecmis?.sira ?? 0) + (ortam.acik && !degisen ? 1 : 0);
      durum = gecmisYaz(adres, true, { onceki, sira });
    } else if (!Number.isInteger(durum.sira)) {
      durum = { ...durum, sira: 0 };
      history.replaceState(durum, '');
    }
    ortam.sonId = Math.max(ortam.sonId, durum.id);
    ortam.degisenAdres = null;
    if (ortam.gecmisDonusu) {
      if (durum.id !== ortam.gecmis.id || durum.sira !== ortam.gecmis.sira) return;
      const devam = ortam.gecmisDonusu;
      ortam.gecmisDonusu = null;
      devam();
    } else if (ortam.acik && ortam.acik.adres !== adres && taslakVar()) {
      const fark = durum.sira - ortam.gecmis.sira;
      if (fark) {
        // Önce formun geçmiş kaydına dönülür, böylece vazgeçince geri ve ileri yolları korunur.
        ortam.gecmisDonusu = () => {
          if (ortam.pencere?.gecmissiz) pencereKapat();
          else if (!taslagiSor(() => history.go(fark))) history.go(fark);
        };
        history.go(-fark);
        return;
      }
    }
    ortam.gecmis = durum;
    if (ortam.acik?.id === durum.id && ortam.acik.adres === adres && ortam.acik.tanim === eslesme.tanim) {
      if (durum.pencere && !ortam.pencere) {
        const icerik = ortam.pencereler.get(durum.pencere);
        if (icerik) pencereGoster(durum.pencere, icerik);
      } else if (!durum.pencere && ortam.pencere && !ortam.pencere.gecmissiz) {
        pencereGizle();
      }
      return;
    }

    konumuKaydet();
    if (ortam.pencere) pencereGizle(false);
    if (ortam.acik) ortam.gecisZamani = performance.now();
    const yerel = ortam.ekranDurumlari.get(durum.id) ?? {};
    ortam.ekranDurumlari.set(durum.id, yerel);
    ortam.acik = { ...eslesme, adres, id: durum.id, yerel };
    const rol = eslesme.tanim.rol;
    if (rol === 'bayi' || rol === 'satici') {
      const istenen = yerel.hesapId ?? eslesme.q.hesap;
      const hesap = istenen && motor[rol](istenen) ? istenen : hesapId(rol);
      // Geri gidildiğinde arama ve kaydırma konumu açıldıkları hesapta geri gelir.
      acikHesabiKaydet(rol, hesap);
    }
    ortam.kisaBildirim = degisen?.adres === adres ? degisen.bildirim : null;
    saticiDuraginiKaydet();
    cikisUyarisiGuncelle();
    if (rol !== 'alici' || ortam.bolgeler.bant.querySelector('.bant-onay')) bandiKapat();
    if (degisen?.adres === adres && degisen.ustOnay) {
      bantGoster('<div class="bant-onay">' + simge('secili') + '<strong>' + kacir(degisen.ustOnay) + '</strong></div>', 5000);
    } else {
      ustBildirim();
    }
    if (eslesme.yol === '/alici/bildirimler') bildirimleriOku();
    kabukCiz();
    ekranCiz();
  }

  function bildirimleriOku() {
    if (motor.bildirimler().some(bildirim => !bildirim.okundu)) motor.bildirimleriOku();
  }

  function geriGit(_, eleman) {
    const { acik } = ortam;
    const onceki = history.state?.onceki;
    if (onceki != null && yolEsle(onceki).tanim.rol === acik.tanim.rol) history.back();
    else if (eleman.hash || acik.tanim.geri) gec(eleman.hash || acik.tanim.geri, { degistir: true });
  }

  function taslakVar() {
    return ortam.acik?.tanim.taslakVar?.(ortam.acik.yerel);
  }

  function sayfadanCikis(olay) {
    olay.preventDefault();
    olay.returnValue = '';
  }

  function cikisUyarisiGuncelle() {
    if (taslakVar()) window.addEventListener('beforeunload', sayfadanCikis);
    else window.removeEventListener('beforeunload', sayfadanCikis);
  }

  function taslagiSor(devam) {
    if (!taslakVar()) return false;
    pencereAc({
      baslik: 'Yazdıklarınız silinsin mi?',
      icerik: onayDugmeleri('Yazmaya devam et', 'pencere-kapat', 'birincil', {
        metin: 'Yazdıklarımı sil', islem: 'taslagi-sil', tur: 'ikincil-hata'
      }),
      gecmissiz: !ortam.pencere || ortam.pencere.gecmissiz,
      olaylar: { click: { 'taslagi-sil': () => {
        ortam.acik.tanim.taslagiSil(ortam.acik.yerel);
        cikisUyarisiGuncelle();
        if (ortam.pencere.gecmissiz) pencereGizle(false);
        devam();
      } } }
    });
    return true;
  }

  function pencereAc({ baslik: ad, icerik, olaylar = {}, gecmissiz = ortam.pencere?.gecmissiz ?? false }) {
    const tanim = { ad, icerik, olaylar };
    const id = ortam.pencere?.id ?? ++ortam.sonPencereId;
    if (!gecmissiz) ortam.pencereler.set(id, tanim);
    if (!gecmissiz && !ortam.pencere) {
      ortam.gecmis = { ...history.state, pencere: id, sira: history.state.sira + 1 };
      history.pushState(ortam.gecmis, '', '#' + ortam.acik.adres);
    }
    pencereGoster(id, tanim, gecmissiz);
  }

  function pencereGoster(id, tanim, gecmissiz = false) {
    const { bolgeler } = ortam;
    const odak = ortam.pencere?.odak ?? document.activeElement;
    ortam.pencere = { id, tanim, odak, gecmissiz, kapaniyor: false };
    ortam.gecisZamani = performance.now();
    clearTimeout(ortam.pencereZaman);
    bolgeler.pencere.inert = false;
    bolgeler.pencere.classList.remove('pencere-kapaniyor');
    bolgeler.pencere.hidden = false;
    bolgeler.pencere.innerHTML = '<div class="alt-pencere" role="dialog" aria-modal="true" aria-labelledby="pencere-baslik">' +
      '<header><h2 id="pencere-baslik" tabindex="-1">' + kacir(tanim.ad) + '</h2>' +
      '<button type="button" class="simge-dugme" data-islem="pencere-kapat" aria-label="Pencereyi kapat">' + simge('kapat') +
      '</button></header><div data-pencere-icerik></div></div>';
    pencereIceriginiCiz();
    for (const eleman of [bolgeler.icerik, bolgeler.sol, bolgeler.sag]) eleman.inert = true;
    bolgeler.pencere.querySelector('h2').focus({ preventScroll: true });
  }

  function pencereIceriginiCiz(yenile = false) {
    const icerik = ortam.pencere?.tanim.icerik;
    if (icerik == null || (yenile && typeof icerik !== 'function')) return;
    const alan = ortam.bolgeler.pencere.querySelector('[data-pencere-icerik]');
    const odak = document.activeElement;
    const html = typeof icerik === 'function' ? icerik() : icerik;
    if (ortam.pencere.html === html) return;
    ortam.pencere.html = html;
    alan.innerHTML = html;
    if (yenile) esOdak(alan, odak)?.focus({ preventScroll: true });
  }

  function pencereKapat(kapaninca) {
    const { pencere } = ortam;
    if (!pencere) {
      kapaninca?.();
      return;
    }
    if (pencere.kapaniyor) return;
    ortam.gecisZamani = performance.now();
    pencere.kapaninca = kapaninca;
    if (pencere.gecmissiz) {
      pencereGizle();
      return;
    }
    pencere.kapaniyor = true;
    history.back();
  }

  function pencereGizle(odakla = true) {
    const { acik, bolgeler, pencere } = ortam;
    ortam.pencere = null;
    ortam.gecisZamani = performance.now();
    bolgeler.pencere.inert = true;
    const gizle = () => {
      bolgeler.pencere.hidden = true;
      bolgeler.pencere.replaceChildren();
      if (odakla && pencere.bildirim && ortam.acik === acik) {
        kisaBildirim(pencere.bildirim.metin, pencere.bildirim.baglanti);
      }
    };
    if (odakla) {
      bolgeler.pencere.classList.add('pencere-kapaniyor');
      ortam.pencereZaman = setTimeout(gizle, matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 260);
    } else {
      gizle();
    }
    for (const eleman of [bolgeler.icerik, bolgeler.sol, bolgeler.sag]) eleman.inert = false;
    if (odakla) {
      pencere.kapaninca?.();
      const hedef = pencere.odak?.isConnected ? pencere.odak : esOdak(bolgeler.kok, pencere.odak) ?? bolgeler.ekran.querySelector('h1');
      hedef?.focus({ preventScroll: true });
    }
  }

  function kisaBildirim(metin, baglanti) {
    const bildirim = { metin, baglanti };
    if (ortam.pencere) {
      ortam.kisaBildirim = null;
      ortam.pencere.bildirim = bildirim;
      kabukCiz();
      return;
    }
    ortam.kisaBildirim = bildirim;
    kabukCiz();
  }

  function bandiKapat() {
    clearTimeout(ortam.bantZaman);
    ortam.bantKodu = null;
    ortam.bolgeler.bant.replaceChildren();
  }

  function bantGoster(icerik, sure, kod = null) {
    clearTimeout(ortam.bantZaman);
    ortam.bantKodu = kod;
    ortam.bolgeler.bant.innerHTML = icerik;
    ortam.bantZaman = setTimeout(() => {
      bandiKapat();
      ustBildirim();
    }, sure);
  }

  function bantIzinli(acik, kod) {
    return acik.tanim.rol === 'alici' && acik.yol !== '/alici/bildirimler' &&
      !(acik.yol === '/alici/siparislerim/:kod' && acik.p.kod === kod);
  }

  function ustBildirim() {
    const { acik, bantKodu } = ortam;
    if (bantKodu && (!bantIzinli(acik, bantKodu) || !['alici-bayisinde', 'iade'].includes(motor.siparis(bantKodu)?.durum))) bandiKapat();
    if (!bantIzinli(acik, null) || ortam.bolgeler.bant.firstChild) return;
    const bantAnahtari = oge => oge.id + '/' + oge.zaman;
    const bildirim = motor.bildirimler().find(oge => !oge.okundu && !ortam.gorulenBantlar.has(bantAnahtari(oge)) &&
      bantIzinli(acik, oge.kod) && ['alici-bayisinde', 'iade'].includes(motor.siparis(oge.kod)?.durum));
    if (!bildirim) return;
    const siparis = motor.siparis(bildirim.kod);
    const bayi = motor.bayi(siparis.aliciBayisiId);
    ortam.gorulenBantlar.add(bantAnahtari(bildirim));
    const iade = bildirim.tur === 'iade';
    bantGoster('<a href="#' + kacir(aliciSiparisYolu(siparis.kod)) +
      '" data-islem="bant-ac">' + simge('zil') + '<span><strong>' + (iade ? 'Paranız iade edildi' : 'Ürününüz bayide') + '</strong><small>' +
      kacir(siparis.urunAd + ', ' + (iade ? 'ürün satıcıya geri verildi' : bayi.ad)) + '</small></span>' + simge('ileri') + '</a>', 6000, siparis.kod);
  }

  function menuAc() {
    pencereAc({
      baslik: 'Demo menüsü',
      icerik: '<div class="menu-secenekleri">' + dugme('Demoyu baştan başlat', { islem: 'sifirlama-sor', tur: 'metin' }) +
        dugme('Başlangıç ekranı', { yol: '/', tur: 'metin' }) + '</div><p>Kayıtlar yalnız bu cihazda tutulur.</p><p>' + demoNotu + '</p>'
    });
  }

  function sifirlamaSor() {
    pencereAc({
      baslik: 'Demo baştan başlatılsın mı?',
      icerik: '<p>Eklediğiniz ürünler, siparişler ve seçimler sıfırlanır.</p>' +
        onayDugmeleri('Demoyu baştan başlat', 'sifirla')
    });
  }

  function acilisaDon(motoruYenile) {
    clearTimeout(ortam.pencereZaman);
    if (ortam.pencere) pencereGizle(false);
    ortam.bolgeler.pencere.hidden = true;
    ortam.bolgeler.pencere.replaceChildren();
    bandiKapat();
    ortam.gorulenBantlar.clear();
    ortam.gorulenSaticiSiparisleri.clear();
    ortam.gecisZamani = performance.now();
    ortam.konumlar.clear();
    ortam.ekranDurumlari.clear();
    ortam.pencereler.clear();
    ortam.hesaplar.clear();
    ortam.kullaniciHesaplari.clear();
    oturumHesaplariniYaz();
    ortam.acik = null;
    ortam.gecmisDonusu = null;
    ortam.degisenAdres = null;
    cikisUyarisiGuncelle();
    ortam.ilkId = gecmisYaz('/', true).id;
    motoruYenile();
    adresiAc();
  }

  function sifirla() {
    acilisaDon(motor.sifirla);
    try {
      localStorage.setItem(sifirlamaAnahtari, String(Date.now()));
    } catch {
      // Yerel depoya erişim yoksa bu sekmenin açılışı yine temiz kalır.
      return;
    }
  }

  const islemler = {
    'icerige-gec': () => (ortam.bolgeler.ekran.querySelector('h1') ?? ortam.bolgeler.ekran).focus(),
    'demo-menu': menuAc,
    'pencere-kapat': () => pencereKapat(),
    'sifirlama-sor': sifirlamaSor,
    sifirla,
    geri: geriGit,
    'bant-ac': (_, eleman) => {
      bandiKapat();
      gec(eleman.hash);
    },
    'teslim-bayisi-sec': (_, eleman) => {
      try {
        motor.teslimBayisiSec(eleman.dataset.deger);
        pencereKapat();
      } catch (hata) {
        kisaBildirim(bayiHatasi(hata));
      }
    }
  };

  function erkenTiklama({ type, detail }, gecen) {
    return (type === 'click' || type === 'auxclick') && detail > 0 && gecen < 350;
  }

  function olayDevret(olay) {
    const { type, target } = olay;
    if (erkenTiklama(olay, performance.now() - ortam.gecisZamani)) {
      olay.preventDefault();
      return;
    }
    if (type === 'auxclick') return;
    if (type === 'click' && (olay.button !== 0 || olay.metaKey || olay.ctrlKey || olay.shiftKey || olay.altKey)) return;
    if (type === 'click' && target === ortam.bolgeler.pencere) {
      pencereKapat();
      return;
    }
    const eleman = target.closest('[data-islem], a[href^="#/"]');
    if (!eleman || eleman.disabled) return;
    const { p, q, yerel, tanim } = ortam.acik;
    const islem = eleman.dataset.islem;
    const pencere = ortam.bolgeler.pencere.contains(eleman) ? ortam.pencere : null;
    const olaylar = pencere ? pencere.tanim.olaylar : tanim.olaylar;
    const uygula = (islem && Object.hasOwn(olaylar?.[type] ?? {}, islem) ? olaylar[type][islem] : null) ??
      (type === 'click' && Object.hasOwn(islemler, islem) ? islemler[islem] : null);
    if (uygula) {
      if (type === 'click' || type === 'submit') olay.preventDefault();
      uygula(olay, eleman, p, q, yerel);
    } else if (type === 'click' && eleman.hash?.startsWith('#/')) {
      olay.preventDefault();
      gec(eleman.hash);
    }
  }

  function klavye(olay) {
    if (!ortam.pencere) return;
    if (olay.key === 'Escape') {
      olay.preventDefault();
      pencereKapat();
    } else if (olay.key === 'Tab') {
      const dialog = ortam.bolgeler.pencere.querySelector('[role="dialog"]');
      const duraklar = [...dialog.querySelectorAll('a[href], button, input, select, textarea, [tabindex="0"]')]
        .filter(oge => !oge.disabled && oge.tabIndex >= 0 && oge.getClientRects().length);
      const sira = duraklar.indexOf(document.activeElement);
      if (sira < 0 || (olay.shiftKey ? sira === 0 : sira === duraklar.length - 1)) {
        olay.preventDefault();
        (olay.shiftKey ? duraklar.at(-1) : duraklar[0])?.focus();
      }
    }
  }

  function baslat() {
    const kok = document.getElementById('kok');
    const bul = id => document.getElementById(id);
    const eskiId = Number.isSafeInteger(history.state?.id) ? history.state.id : 0;
    ortam = {
      baslangicBasligi: document.title,
      bolgeler: { kok, roller: bul('rol-alani'), sira: bul('siradaki-adim'), ekran: bul('ekran'), sekmeler: bul('sekme-alani'),
        sol: bul('masa-sol'), sag: bul('masa-sag'), kisa: bul('kisa-bildirim'), bant: bul('bildirim-bandi'),
        pencere: bul('pencere-alani'), icerik: bul('telefon-icerik') },
      sonId: eskiId, sonPencereId: 0, gecmis: null, gecmisDonusu: null, pencere: null, acik: null, parcalar: new Map(), konumlar: new Map(),
      ekranDurumlari: new Map(), pencereler: new Map(), gorulenBantlar: new Set(), gorulenSaticiSiparisleri: new Set(),
      hesaplar: oturumHesaplariniOku(), gecisZamani: -Infinity,
      kullaniciHesaplari: new Map(), masa: matchMedia(masaGenisligi)
    };
    bul('simgeler').innerHTML = simgeDefteri();
    kok.addEventListener('keydown', klavye);
    for (const tur of ['click', 'auxclick', 'input', 'change', 'submit']) kok.addEventListener(tur, olayDevret);
    window.addEventListener('popstate', adresiAc);
    window.addEventListener('hashchange', adresiAc);
    window.addEventListener('storage', olay => {
      if (olay.key === sifirlamaAnahtari && olay.newValue) acilisaDon(motor.disaridanYenile);
      else if (olay.key === globalThis.BayiMotor.DEPO_ANAHTARI || olay.key === null) motor.disaridanYenile();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') motor.disaridanYenile();
    });
    window.addEventListener('pageshow', olay => {
      if (olay.persisted) motor.disaridanYenile();
    });
    ortam.masa.addEventListener('change', () => {
      if (ortam.acik.yol === '/') adresiAc();
    });
    history.scrollRestoration = 'manual';
    if (history.state?.pencere) history.replaceState({ ...history.state, pencere: null }, '');
    adresiAc();
    motor.abone(() => {
      if (!ortam.acik) return;
      ustBildirim();
      if (ortam.acik.yol === '/alici/bildirimler' && motor.bildirimler().some(bildirim => !bildirim.okundu)) {
        bildirimleriOku();
        return;
      }
      saticiDuraginiKaydet();
      kabukCiz();
      ekranCiz(true);
      pencereIceriginiCiz(true);
    });
  }

  // Ekran olayları, olaylar[tür][data-islem] altında kökten devredilir. data-taslak alanları motor yenilemesinde korunur.
  globalThis.BayiArayuz = {
    ekran, yolEsle, motor, gec, pencereAc, pencereKapat, kisaBildirim, cikisUyarisiGuncelle, hesapId, hesapSec,
    siradaki, rolYolu, bantIzinli, erkenTiklama,
    yenile: yerel => { if (ortam.acik.yerel === yerel) ekranCiz(true); },
    kayitliYollar: () => [...ekranlar.keys()]
  };

  if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', baslat, { once: true });
})();
