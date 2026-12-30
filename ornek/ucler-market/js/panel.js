(function () {
  'use strict';

  var O = globalThis.MarketOrtak;
  var motor = O.motor;
  var kacir = O.kacir;
  var para = O.para;
  var miktar = O.miktar;
  var kmYaz = O.km;
  var saatYaz = O.saat;
  var simge = O.simge;
  var gorselHtml = O.gorselHtml;

  var gomulu = O.gomuluMu();
  if (gomulu) {
    document.body.classList.add('panel-gomulu');
  } else {
    O.ornekSeridi('panel');
  }

  var BOLUMLER = [
    { id: 'siparisler', ad: 'Siparişler', kisa: 'Siparişler', href: '#/siparisler', simge: 'siparisler' },
    { id: 'urunler', ad: 'Ürünler', kisa: 'Ürünler', href: '#/urunler', simge: 'paket' },
    { id: 'teslimat', ad: 'Teslimat ücreti', kisa: 'Teslimat', href: '#/teslimat', simge: 'kamyon' },
    { id: 'ozet', ad: 'Günlük özet', kisa: 'Özet', href: '#/ozet', simge: 'ozet' },
  ];

  var IPTAL_NEDENLERI = [
    'Ürün stokta yok',
    'Müşteri vazgeçti',
    'Adres teslimat dışında',
    'Diğer',
  ];

  var KANAL_ADLARI = {
    uygulama: 'Uygulama',
    site: 'Site',
    telefon: 'Telefon',
  };

  var EN_COK_TL = 1000000;

  var PARA_GIRDI_BICIM = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  var KM_GIRDI_BICIM = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
    useGrouping: false,
  });

  // Panel'e özgü ek simgeler (ortak.js değiştirilmeden)
  var EK_SIMGELER = {
    ozet: '<path d="M5 19v-6"/><path d="M12 19V5"/><path d="M19 19v-9"/><path d="M3 19h18"/>',
    kilit: '<rect x="5.5" y="11" width="13" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    yazdir: '<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    fotograf: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><circle cx="9" cy="10.5" r="1.5"/><path d="M20.5 15l-4.5-4.5L7 18.5"/>',
  };

  function panelSimge(ad, ekSinif) {
    if (EK_SIMGELER[ad]) {
      var sinif = 'simge' + (ekSinif ? ' ' + ekSinif : '');
      return (
        '<svg class="' + kacir(sinif) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        EK_SIMGELER[ad] +
        '</svg>'
      );
    }
    return simge(ad, ekSinif);
  }

  // DOM kökleri
  var menuEl = document.getElementById('panel-menu');
  var altMenuEl = document.getElementById('panel-alt-menu');
  var anaEl = document.getElementById('panel-ana');
  var detayEl = document.getElementById('panel-detay');
  var kaydetCubukEl = document.getElementById('teslimat-kaydet-cubuk');
  var canliDuyuruEl = document.getElementById('panel-canli-duyuru');
  var yazdirmaEl = document.getElementById('yazdirma-fisi');

  // Panel ekran durumu
  var etkinBolum = bolumOku();
  var seciliSiparisKod = null;
  var mobilSiparisSekme = 'yeni';
  var tamamlananAcik = false;
  var detayIptalAcikKod = null;
  var detayIptalSecim = IPTAL_NEDENLERI[0];
  var detayIptalAciklama = '';
  var detayIptalHata = '';
  var detayKatmanKapat = null;
  var detayKatmanKod = null;
  var detayKatmanEl = null;

  // Poşet toplarken işaretlenen kalemler (yalnız ekranda, sipariş kodu -> Set(urunId))
  var alinanKalemler = new Map();

  // Yeni gelen sipariş vurgusu (200 ms giriş + 4 saniye turuncu çerçeve)
  var oncekiDurum = motor.durum();
  var bilinenSiparisler = new Set(motor.siparisler().map(function (s) { return s.kod; }));
  var yeniGelenZamanlayicilar = new Map();
  var yeniGelenAnimasyonlar = new Set();
  var seritKodlari = []; // Üstteki "Yeni sipariş" şeridinde yazan kodlar
  var sonYeniSiparisZamanlayici = null;

  // Ürünler süzgeç ve Mikro güncelleme durumu
  var urunArama = '';
  var urunKategori = '';
  var urunSuzgec = 'hepsi'; // 'hepsi' | 'stokta-yok' | 'fotografli' | 'gizli'
  var sonMikroDegisenler = new Set();
  var sonMikroOzetMetin = '';
  var mikroKorumaSonu = 0;

  // Teslimat ücreti taslak durumu
  var teslimatTaslak = null;
  var teslimatDegisti = false;
  var teslimatHatalar = {};
  var denemeMahalleId = 'carsi';
  var denemeKmMetin = '3,6';
  var denemeSepetMetin = '350,00';
  var ekUcretSayac = 1;
  var yonDegisimiKilidi = false;

  // Yardımcılar
  function bolumOku() {
    var h = (location.hash || '').replace(/^#\/?/, '').split(/[/?]/)[0];
    if (h === 'siparisler' || h === 'urunler' || h === 'teslimat' || h === 'ozet') return h;
    return 'siparisler';
  }

  function yanDetayAcikMi() {
    return !gomulu && window.innerWidth >= 1240;
  }

  function panelDurumMetni(durum) {
    if (durum === 'yolda') return 'Yola çıktı';
    return O.durumMetni(durum);
  }

  function aranabilir(deger) {
    return String(deger || '')
      .toLocaleLowerCase('tr')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ı/g, 'i');
  }

  function beklemeMetni(baslangicMs) {
    var dk = Math.max(0, Math.floor((Date.now() - baslangicMs) / 60000));
    if (dk < 1) return 'Az önce';
    if (dk < 60) return dk + ' dk';
    var sa = Math.floor(dk / 60);
    var kalan = dk % 60;
    return kalan > 0 ? sa + ' sa ' + kalan + ' dk' : sa + ' sa';
  }

  function kurusCozumle(metin) {
    var temiz = String(metin || '').trim();
    if (!temiz) return NaN;
    var duz = temiz.replace(/\s+/g, '');
    if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(duz)) {
      duz = duz.replace(/\./g, '').replace(',', '.');
    } else if (/^\d+(?:[.,]\d{1,2})?$/.test(duz)) {
      duz = duz.replace(',', '.');
    } else {
      return NaN;
    }
    var sayi = Number(duz);
    if (!Number.isFinite(sayi) || sayi < 0 || sayi > EN_COK_TL) return NaN;
    return Math.round(sayi * 100);
  }

  function kmCozumle(metin) {
    var temiz = String(metin || '').trim().replace(',', '.');
    if (!temiz || !/^\d+(?:\.\d{1,2})?$/.test(temiz)) return NaN;
    var sayi = Number(temiz);
    if (!Number.isFinite(sayi)) return NaN;
    return Math.round(sayi * 100) / 100;
  }

  // Paylar tam sayı, toplamı her zaman 100: artan puan küsuratı en büyük olana gider
  function yuzdePaylari(sayilar) {
    var toplam = sayilar.reduce(function (t, n) { return t + n; }, 0);
    if (!toplam) return sayilar.map(function () { return 0; });
    var paylar = sayilar.map(function (n) { return Math.floor(n * 100 / toplam); });
    var artan = 100 - paylar.reduce(function (t, n) { return t + n; }, 0);
    sayilar
      .map(function (n, i) { return { i: i, kusurat: n * 100 % toplam }; })
      .sort(function (a, b) { return b.kusurat - a.kusurat; })
      .slice(0, artan)
      .forEach(function (oge) { paylar[oge.i]++; });
    return paylar;
  }

  // İşlemden sonra liste kayar ya da düğme değişir: çift basışın ikincisi, altına gelen düğmeyi çalıştırmasın.
  // 500 ms boyunca aynı yere gelen basış ve klavye basışı alınmaz; başka yerdeki fişe bilerek basmak çalışır.
  var sonBasis = null;
  var sonBasisZamanlayici = null;

  function ikinciBasisiBeklet(olay) {
    clearTimeout(sonBasisZamanlayici);
    sonBasis = { x: olay.clientX, y: olay.clientY };
    sonBasisZamanlayici = setTimeout(function () { sonBasis = null; }, 500);
  }

  function ikinciBasisMi(olay) {
    if (!sonBasis) return false;
    var klavyeyle = olay.detail === 0;
    return klavyeyle || (Math.abs(olay.clientX - sonBasis.x) <= 44 && Math.abs(olay.clientY - sonBasis.y) <= 44);
  }

  function basligaOdaklan() {
    var baslik = anaEl.querySelector('h1');
    baslik.tabIndex = -1;
    baslik.focus({ preventScroll: true });
  }

  function harfVarMi(metin) {
    return /[a-zA-ZçÇğĞıİöÖşŞüÜ]/.test(String(metin || ''));
  }

  function duyur(metin) {
    if (!canliDuyuruEl) return;
    canliDuyuruEl.textContent = '';
    setTimeout(function () {
      canliDuyuruEl.textContent = metin;
    }, 30);
  }

  function sonrakiDugmeMetni(durum) {
    if (durum === 'yeni') return 'Hazırlamaya başla';
    if (durum === 'hazirlaniyor') return 'Yola çıkar';
    if (durum === 'yolda') return 'Teslim edildi';
    return '';
  }

  function durumBildirimMetni(siparis) {
    if (siparis.durum === 'hazirlaniyor') return siparis.kod + ' hazırlanıyor.';
    if (siparis.durum === 'yolda') return siparis.kod + ' yola çıktı.';
    if (siparis.durum === 'teslim') return siparis.kod + ' teslim edildi.';
    return siparis.kod + ' güncellendi.';
  }

  function kategoriHaritasi() {
    var harita = {};
    var liste = motor.kategoriler();
    for (var i = 0; i < liste.length; i++) {
      harita[liste[i].id] = liste[i].ad;
    }
    return harita;
  }

  // Menü ve başlık güncelleme
  function menuCiz() {
    var yeniSayisi = motor.siparisler({ durum: 'yeni' }).length;
    var logoHtml =
      '<div class="panel-menu-marka">' +
        '<img class="panel-menu-logo" src="img/logo.webp" alt="Market logosu" width="612" height="368" fetchpriority="high">' +
      '</div>';

    var baglarHtml = BOLUMLER.map(function (b) {
      var aktif = b.id === etkinBolum ? ' aria-current="page"' : '';
      var rozet = b.id === 'siparisler'
        ? '<span class="panel-menu-sayi" data-menu-yeni' + (yeniSayisi > 0 ? '' : ' hidden') + '>' + yeniSayisi + '</span>'
        : '';
      return (
        '<a class="panel-menu-bag" href="' + b.href + '" data-bolum="' + b.id + '"' + aktif + '>' +
          panelSimge(b.simge) +
          '<span class="panel-menu-etiket">' + kacir(b.ad) + '</span>' +
          rozet +
        '</a>'
      );
    }).join('');

    menuEl.innerHTML = logoHtml + '<nav class="panel-menu-liste" aria-label="Bölümler">' + baglarHtml + '</nav>';

    altMenuEl.innerHTML = BOLUMLER.map(function (b) {
      var aktif = b.id === etkinBolum ? ' aria-current="page"' : '';
      var rozet = b.id === 'siparisler'
        ? '<span class="panel-alt-rozet" data-alt-yeni' + (yeniSayisi > 0 ? '' : ' hidden') + '>' + yeniSayisi + '</span>'
        : '';
      return (
        '<a class="panel-alt-bag" href="' + b.href + '" data-bolum="' + b.id + '"' + aktif + '>' +
          panelSimge(b.simge) +
          '<span>' + kacir(b.kisa) + '</span>' +
          rozet +
        '</a>'
      );
    }).join('');

    baslikGuncelle(yeniSayisi);
  }

  function baslikGuncelle(yeniSayisi) {
    var sayi = yeniSayisi !== undefined ? yeniSayisi : motor.siparisler({ durum: 'yeni' }).length;
    var aktif = BOLUMLER.find(function (b) { return b.id === etkinBolum; }) || BOLUMLER[0];
    document.title = (sayi > 0 ? '(' + sayi + ') ' : '') + aktif.ad + ' - Yönetim paneli';
  }

  function menuRozetGuncelle() {
    var yeniSayisi = motor.siparisler({ durum: 'yeni' }).length;
    var rozetler = document.querySelectorAll('[data-menu-yeni], [data-alt-yeni]');
    for (var i = 0; i < rozetler.length; i++) {
      rozetler[i].textContent = String(yeniSayisi);
      rozetler[i].hidden = yeniSayisi <= 0;
    }
    baslikGuncelle(yeniSayisi);
  }

  // =========================================================
  // BÖLÜM 1: SİPARİŞLER
  // =========================================================
  function fisKartiHtml(s) {
    var secili = yanDetayAcikMi() && seciliSiparisKod === s.kod;
    var yeniGeldi = yeniGelenZamanlayicilar.has(s.kod);
    var yeniGiris = yeniGelenAnimasyonlar.has(s.kod);
    var dugmeMetin = sonrakiDugmeMetni(s.durum);
    var dk = Math.max(0, Math.floor((Date.now() - s.zamanlar.yeni) / 60000));
    var uzunBekleme = s.durum === 'yeni' && dk >= 10;
    var kanalAd = KANAL_ADLARI[s.kanal] || s.kanal;
    var notHtml = s.not
      ? '<div class="fis-not-isaret"><span class="fis-not-metin">Not: ' + kacir(s.not) + '</span></div>'
      : '';

    return (
      '<article class="fis fis-durum-' + kacir(s.durum) +
        (secili ? ' fis-secili' : '') +
        (yeniGeldi ? ' fis-yeni-geldi' : '') +
        (yeniGiris ? ' fis-yeni-giris' : '') +
        '" data-siparis-kod="' + kacir(s.kod) + '">' +
        '<div class="fis-kagit">' +
          '<button type="button" class="fis-sec" data-islem="detay" data-siparis-kod="' + kacir(s.kod) + '"' +
            (secili ? ' aria-current="true"' : '') + '>' +
            '<div class="fis-ust">' +
              '<span class="fis-kod" translate="no">' + kacir(s.kod) + '</span>' +
              '<span class="fis-zaman-grup">' +
                '<span>' + kacir(saatYaz(s.zamanlar.yeni)) + '</span>' +
                '<span class="fis-bekleme' + (uzunBekleme ? ' fis-bekleme-uzun' : '') + '" data-bekleme-zaman="' + s.zamanlar.yeni + '">' +
                  kacir(beklemeMetni(s.zamanlar.yeni)) +
                '</span>' +
              '</span>' +
            '</div>' +
            '<div class="fis-musteri">' + kacir(s.musteri) + '</div>' +
            '<div class="fis-adres-satir">' +
              '<span class="fis-mahalle">' + kacir(s.adres.mahalle + ', ' + kmYaz(s.adres.km)) + '</span>' +
              '<span class="fis-kanal">' + kacir(kanalAd) + '</span>' +
            '</div>' +
            notHtml +
            '<div class="fis-ayirici" aria-hidden="true"></div>' +
            '<div class="fis-ozet">' +
              '<span class="fis-kalem">' + s.kalemler.length + ' kalem</span>' +
              '<span class="fis-tutar">' + kacir(para(s.toplam)) + '</span>' +
            '</div>' +
          '</button>' +
          (dugmeMetin
            ? '<div class="fis-aksiyon">' +
                '<button type="button" class="dugme fis-islem-dugme" data-islem="ilerlet" ' +
                  'data-siparis-kod="' + kacir(s.kod) + '" data-durum="' + kacir(s.durum) + '">' +
                  kacir(dugmeMetin) +
                '</button>' +
              '</div>'
            : '') +
        '</div>' +
        '<div class="fis-tirtik" aria-hidden="true"></div>' +
      '</article>'
    );
  }

  function iptalFormuHtml(s) {
    var seciliNeden = IPTAL_NEDENLERI.indexOf(detayIptalSecim) !== -1 ? detayIptalSecim : IPTAL_NEDENLERI[0];
    var digerMi = seciliNeden === 'Diğer';
    var hataVar = digerMi && Boolean(detayIptalHata);
    return (
      '<form class="iptal-form-kutu" data-iptal-form data-siparis-kod="' + kacir(s.kod) + '" novalidate>' +
        '<p class="iptal-form-baslik">Siparişi iptal etme nedeni</p>' +
        '<div class="iptal-secenekler" role="radiogroup" aria-label="İptal nedeni">' +
          IPTAL_NEDENLERI.map(function (neden) {
            return (
              '<label class="iptal-secenek">' +
                '<input type="radio" name="iptal-neden" value="' + kacir(neden) + '"' + (neden === seciliNeden ? ' checked' : '') + '>' +
                '<span>' + kacir(neden) + '</span>' +
              '</label>'
            );
          }).join('') +
        '</div>' +
        '<div class="alan-grup" data-iptal-diger-kutu' + (digerMi ? '' : ' hidden') + '>' +
          '<label class="alan-etiket" for="iptal-diger-girdi">Açıklama</label>' +
          '<input id="iptal-diger-girdi" class="girdi' + (hataVar ? ' girdi-hata' : '') + '" type="text" autocomplete="off" ' +
            'value="' + kacir(detayIptalAciklama) + '" placeholder="Kısa bir neden yazın…"' +
            (hataVar ? ' aria-invalid="true" aria-describedby="iptal-diger-hata"' : '') + '>' +
          '<p id="iptal-diger-hata" class="alan-hata" data-iptal-diger-hata role="alert"' + (hataVar ? '' : ' hidden') + '>' +
            kacir(detayIptalHata) +
          '</p>' +
        '</div>' +
        '<div class="iptal-form-dugmeler">' +
          '<button type="button" class="dugme dugme-ikincil" data-islem="iptal-vazgec">Vazgeç</button>' +
          '<button type="submit" class="dugme dugme-uyari">İptali onayla</button>' +
        '</div>' +
      '</form>'
    );
  }

  function detayDugmelerHtml(s) {
    var dugmeMetin = sonrakiDugmeMetni(s.durum);
    var iptalEdilebilir = s.durum !== 'teslim' && s.durum !== 'iptal';
    return (
      (dugmeMetin
        ? '<button type="button" class="dugme dugme-ana" data-islem="ilerlet" ' +
            'data-siparis-kod="' + kacir(s.kod) + '" data-durum="' + kacir(s.durum) + '">' +
            kacir(dugmeMetin) +
          '</button>'
        : '') +
      '<div class="detay-ikincil-dugmeler' + (iptalEdilebilir ? '' : ' detay-ikincil-dugmeler-tek') + '">' +
        '<button type="button" class="dugme dugme-ikincil" data-islem="yazdir" data-siparis-kod="' + kacir(s.kod) + '">' +
          panelSimge('yazdir', 'simge-16') +
          '<span>Fişi yazdır</span>' +
        '</button>' +
        (iptalEdilebilir
          ? '<button type="button" class="dugme dugme-uyari-cizgi" data-islem="iptal-ac" data-siparis-kod="' + kacir(s.kod) + '">' +
              'Siparişi iptal et' +
            '</button>'
          : '') +
      '</div>'
    );
  }

  function detayZamanMetni(s) {
    var metin = saatYaz(s.zamanlar.yeni);
    if (s.durum !== 'teslim' && s.durum !== 'iptal') {
      metin += ' · ' + beklemeMetni(s.zamanlar.yeni);
    }
    return metin;
  }

  function siparisDetayIcerikHtml(s) {
    if (!s) {
      return '<div class="panel-detay-bos">İncelemek için bir sipariş fişine dokunun.</div>';
    }

    var alinanSet = alinanKalemler.get(s.kod) || new Set();
    var alinanSayisi = 0;
    for (var k = 0; k < s.kalemler.length; k++) {
      if (alinanSet.has(s.kalemler[k].urunId)) alinanSayisi++;
    }

    var kanalAd = KANAL_ADLARI[s.kanal] || s.kanal;
    var zamanMetni = detayZamanMetni(s);

    var kalemlerHtml = s.kalemler.map(function (kalem) {
      var alindi = alinanSet.has(kalem.urunId);
      var gorsel = motor.gorsel(kalem.urunId);
      return (
        '<button type="button" class="detay-kalem-btn' + (alindi ? ' detay-kalem-alindi' : '') + '" ' +
          'data-islem="kalem-alindi" data-siparis-kod="' + kacir(s.kod) + '" data-urun-id="' + kacir(kalem.urunId) + '" ' +
          'aria-pressed="' + (alindi ? 'true' : 'false') + '">' +
          '<span class="detay-kalem-isaret" aria-hidden="true">' + (alindi ? simge('onay', 'simge-16') : '') + '</span>' +
          '<span class="detay-kalem-gorsel-kutu">' +
            gorselHtml(gorsel, kalem.ad, { genislik: 600, yukseklik: 600, sinif: 'detay-kalem-gorsel' }) +
          '</span>' +
          '<span class="detay-kalem-bilgi">' +
            '<span class="detay-kalem-ad">' + kacir(kalem.ad) + '</span>' +
            '<span class="detay-kalem-miktar">' + kacir(miktar(kalem.birim, kalem.miktar)) + '</span>' +
          '</span>' +
          '<span class="detay-kalem-tutar">' + kacir(para(kalem.tutar)) + '</span>' +
        '</button>'
      );
    }).join('');

    var ekUcretHtml = (s.ekUcretler || []).map(function (ek) {
      return (
        '<div class="detay-tutar-satir">' +
          '<span>' + kacir(ek.ad) + '</span>' +
          '<strong>' + kacir(para(ek.tutar)) + '</strong>' +
        '</div>'
      );
    }).join('');

    var iptalEdilebilir = s.durum !== 'teslim' && s.durum !== 'iptal';
    var iptalFormuAcik = iptalEdilebilir && detayIptalAcikKod === s.kod;
    var iptalBilgiVar = s.durum === 'iptal' && Boolean(s.iptalNedeni);

    return (
      '<div class="detay-kimlik">' +
        '<div class="detay-kod-satir">' +
          '<span class="detay-kod" translate="no">' + kacir(s.kod) + '</span>' +
          '<span class="detay-zaman" data-detay-zaman>' + kacir(zamanMetni) + '</span>' +
        '</div>' +
        '<div class="detay-alt-satir">' +
          '<span class="detay-musteri">' + kacir(s.musteri) + '</span>' +
          '<span class="fis-kanal">' + kacir(kanalAd) + '</span>' +
          '<span class="durum-rozet durum-rozet-' + kacir(s.durum) + '" data-detay-rozet>' + kacir(panelDurumMetni(s.durum)) + '</span>' +
        '</div>' +
      '</div>' +
      (s.not
        ? '<div class="detay-not">' +
            '<span class="detay-not-etiket">Müşteri notu</span>' +
            '<p class="detay-not-metin">' + kacir(s.not) + '</p>' +
          '</div>'
        : '') +
      '<div class="detay-iptal-kutu" data-detay-iptal-bilgi' + (iptalBilgiVar ? '' : ' hidden') + '>' +
        (iptalBilgiVar ? '<strong>İptal nedeni:</strong> ' + kacir(s.iptalNedeni) : '') +
      '</div>' +
      '<div class="detay-adres">' +
        '<div class="detay-adres-baslik">' +
          '<span>' + kacir(s.adres.mahalle + ' (' + s.adres.ad + ')') + '</span>' +
          '<span class="detay-adres-km">' + kacir(kmYaz(s.adres.km)) + '</span>' +
        '</div>' +
        '<p class="detay-adres-metin">' + kacir(O.acikAdresMetni(s.adres)) + '</p>' +
      '</div>' +
      '<div class="detay-kalem-baslik">' +
        '<h3>Ürünler (' + s.kalemler.length + ' kalem)</h3>' +
        '<span class="detay-toplama-durum" data-detay-toplama-durum>' + alinanSayisi + ' / ' + s.kalemler.length + ' alındı</span>' +
      '</div>' +
      '<div class="detay-kalemler" role="group" aria-label="Sipariş ürünleri">' + kalemlerHtml + '</div>' +
      '<div class="detay-tutarlar">' +
        '<div class="detay-tutar-satir">' +
          '<span>Ürünler toplamı</span>' +
          '<strong>' + kacir(para(s.araToplam)) + '</strong>' +
        '</div>' +
        '<div class="detay-tutar-satir">' +
          '<span>Teslimat ücreti</span>' +
          '<strong>' + (s.teslimatUcreti === 0 ? 'Ücretsiz' : kacir(para(s.teslimatUcreti))) + '</strong>' +
        '</div>' +
        ekUcretHtml +
        '<div class="detay-toplam-satir">' +
          '<span>Toplam</span>' +
          '<span class="detay-toplam-deger">' + kacir(para(s.toplam)) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="detay-iptal-yuva" data-detay-iptal-yuva>' + (iptalFormuAcik ? iptalFormuHtml(s) : '') + '</div>' +
      '<div class="detay-dugmeler" data-detay-dugmeler-yuva data-dugme-durum="' + kacir(s.durum) + '">' +
        detayDugmelerHtml(s) +
      '</div>'
    );
  }

  function siparisDetayYerindeGuncelle(govdeEl, s) {
    if (!govdeEl) return;
    if (!s) {
      govdeEl.removeAttribute('data-detay-kod');
      govdeEl.innerHTML = siparisDetayIcerikHtml(null);
      return;
    }

    if ((s.durum === 'teslim' || s.durum === 'iptal') && detayIptalAcikKod === s.kod) {
      detayIptalAcikKod = null;
      detayIptalHata = '';
    }

    if (govdeEl.getAttribute('data-detay-kod') !== s.kod) {
      govdeEl.setAttribute('data-detay-kod', s.kod);
      govdeEl.innerHTML = siparisDetayIcerikHtml(s);
      return;
    }

    // Aynı sipariş: fotoğrafları ve açık iptal formunu yıkmadan yerinde güncelle
    var zamanEl = govdeEl.querySelector('[data-detay-zaman]');
    if (zamanEl) zamanEl.textContent = detayZamanMetni(s);

    var rozetEl = govdeEl.querySelector('[data-detay-rozet]');
    if (rozetEl) {
      rozetEl.className = 'durum-rozet durum-rozet-' + s.durum;
      rozetEl.textContent = panelDurumMetni(s.durum);
    }

    var iptalBilgiEl = govdeEl.querySelector('[data-detay-iptal-bilgi]');
    if (iptalBilgiEl) {
      var iptalBilgiVar = s.durum === 'iptal' && Boolean(s.iptalNedeni);
      iptalBilgiEl.hidden = !iptalBilgiVar;
      iptalBilgiEl.innerHTML = iptalBilgiVar ? '<strong>İptal nedeni:</strong> ' + kacir(s.iptalNedeni) : '';
    }

    var alinanSet = alinanKalemler.get(s.kod) || new Set();
    var alinanSayisi = 0;
    var kalemButonlari = govdeEl.querySelectorAll('.detay-kalem-btn[data-urun-id]');
    for (var i = 0; i < kalemButonlari.length; i++) {
      var btn = kalemButonlari[i];
      var uid = btn.getAttribute('data-urun-id');
      var alindi = alinanSet.has(uid);
      if (alindi) alinanSayisi++;
      btn.classList.toggle('detay-kalem-alindi', alindi);
      btn.setAttribute('aria-pressed', alindi ? 'true' : 'false');
      var isaretEl = btn.querySelector('.detay-kalem-isaret');
      if (isaretEl) {
        var svgVar = Boolean(isaretEl.firstElementChild);
        if (alindi && !svgVar) {
          isaretEl.innerHTML = simge('onay', 'simge-16');
        } else if (!alindi && svgVar) {
          isaretEl.innerHTML = '';
        }
      }
      var imgEl = btn.querySelector('img.detay-kalem-gorsel');
      if (imgEl) {
        var yeniSrc = motor.gorsel(uid);
        if (imgEl.getAttribute('src') !== yeniSrc) {
          imgEl.setAttribute('src', yeniSrc);
        }
      }
    }

    var toplamaEl = govdeEl.querySelector('[data-detay-toplama-durum]');
    if (toplamaEl) {
      toplamaEl.textContent = alinanSayisi + ' / ' + s.kalemler.length + ' alındı';
    }

    var iptalYuva = govdeEl.querySelector('[data-detay-iptal-yuva]');
    if (iptalYuva) {
      var iptalEdilebilir = s.durum !== 'teslim' && s.durum !== 'iptal';
      var iptalFormuAcik = iptalEdilebilir && detayIptalAcikKod === s.kod;
      var mevcutForm = iptalYuva.querySelector('[data-iptal-form]');
      if (iptalFormuAcik) {
        if (!mevcutForm || mevcutForm.getAttribute('data-siparis-kod') !== s.kod) {
          iptalYuva.innerHTML = iptalFormuHtml(s);
        }
      } else if (mevcutForm) {
        iptalYuva.innerHTML = '';
      }
    }

    var dugmelerYuva = govdeEl.querySelector('[data-detay-dugmeler-yuva]');
    if (dugmelerYuva && dugmelerYuva.getAttribute('data-dugme-durum') !== s.durum) {
      var eskiOdakIslem = null;
      if (document.activeElement && dugmelerYuva.contains(document.activeElement)) {
        eskiOdakIslem = document.activeElement.getAttribute('data-islem');
      }
      dugmelerYuva.setAttribute('data-dugme-durum', s.durum);
      dugmelerYuva.innerHTML = detayDugmelerHtml(s);
      if (eskiOdakIslem) {
        var yeniOdak = dugmelerYuva.querySelector('[data-islem="' + eskiOdakIslem + '"]') ||
          dugmelerYuva.querySelector('button');
        if (yeniOdak) yeniOdak.focus();
      }
    }
  }

  function yanDetayCiz() {
    if (etkinBolum !== 'siparisler' || !yanDetayAcikMi()) {
      detayEl.hidden = true;
      return;
    }
    detayEl.hidden = false;
    var govde = detayEl.querySelector('[data-yan-detay-govde]');
    if (!govde) {
      detayEl.innerHTML =
        '<div class="panel-detay-ic">' +
          '<div class="panel-detay-ust">' +
            '<h2 class="panel-detay-baslik">Sipariş detayı</h2>' +
          '</div>' +
          '<div class="panel-detay-govde" data-yan-detay-govde></div>' +
        '</div>';
      govde = detayEl.querySelector('[data-yan-detay-govde]');
    }
    var s = seciliSiparisKod ? motor.siparis(seciliSiparisKod) : null;
    siparisDetayYerindeGuncelle(govde, s);
  }

  function detayKatmaniAc(kod, tetikleyici) {
    var s = motor.siparis(kod);
    if (!s) return;
    if (seciliSiparisKod !== kod) {
      detayIptalAcikKod = null;
      detayIptalHata = '';
    }
    seciliSiparisKod = kod;

    if (yanDetayAcikMi()) {
      siparislerCiz();
      return;
    }

    detayKatmanKod = kod;
    detayKatmanKapat = O.pencereAc({
      baslik: 'Sipariş detayı',
      tetikleyici: tetikleyici,
      icerikHtml: '<div class="detay-katman-govde" data-detay-katman-govde data-detay-kod="' + kacir(s.kod) + '">' + siparisDetayIcerikHtml(s) + '</div>',
      kur: function (el) {
        detayKatmanEl = el;
        el.addEventListener('click', detayTiklamaIsle);
        el.addEventListener('change', detayDegisimIsle);
        el.addEventListener('input', detayGirdiIsle);
        el.addEventListener('submit', detayGonderIsle);
      },
      kapaninca: function () {
        detayKatmanKapat = null;
        detayKatmanKod = null;
        detayKatmanEl = null;
        detayIptalAcikKod = null;
        detayIptalHata = '';
      },
    });
  }

  function detayKatmaniGuncelle() {
    if (!detayKatmanEl || !detayKatmanKod) return;
    var govde = detayKatmanEl.querySelector('[data-detay-katman-govde]');
    if (!govde) return;
    var s = motor.siparis(detayKatmanKod);
    if (!s) {
      if (detayKatmanKapat) detayKatmanKapat();
      return;
    }
    siparisDetayYerindeGuncelle(govde, s);
  }

  function fisiYazdir(kod) {
    var s = motor.siparis(kod);
    if (!s) return;
    var kalemlerHtml = s.kalemler.map(function (k) {
      return (
        '<div class="yf-satir">' +
          '<span><span class="yf-kalem-miktar">' + kacir(miktar(k.birim, k.miktar)) + '</span> ' + kacir(k.ad) + '</span>' +
          '<span>' + kacir(para(k.tutar)) + '</span>' +
        '</div>'
      );
    }).join('');

    var ekHtml = (s.ekUcretler || []).map(function (ek) {
      return (
        '<div class="yf-satir">' +
          '<span>' + kacir(ek.ad) + '</span>' +
          '<span>' + kacir(para(ek.tutar)) + '</span>' +
        '</div>'
      );
    }).join('');

    yazdirmaEl.innerHTML =
      '<div class="yf-baslik">' +
        '<div class="yf-marka">ÜÇLER CENTER</div>' +
        '<div class="yf-kod">' + kacir(s.kod) + '</div>' +
        '<div>' + kacir(O.tarihSaat(s.zamanlar.yeni) + ' · ' + (KANAL_ADLARI[s.kanal] || s.kanal)) + '</div>' +
      '</div>' +
      '<div class="yf-bolum">' +
        '<div><strong>' + kacir(s.musteri) + '</strong></div>' +
        '<div>' + kacir(s.adres.mahalle + ' (' + kmYaz(s.adres.km) + ')') + '</div>' +
        '<div>' + kacir(O.acikAdresMetni(s.adres)) + '</div>' +
        (s.not ? '<div class="yf-not">Not: ' + kacir(s.not) + '</div>' : '') +
      '</div>' +
      '<div class="yf-bolum">' + kalemlerHtml + '</div>' +
      '<div class="yf-bolum">' +
        '<div class="yf-satir"><span>Ara toplam</span><span>' + kacir(para(s.araToplam)) + '</span></div>' +
        '<div class="yf-satir"><span>Teslimat</span><span>' + (s.teslimatUcreti === 0 ? 'Ücretsiz' : kacir(para(s.teslimatUcreti))) + '</span></div>' +
        ekHtml +
        '<div class="yf-toplam"><span>TOPLAM</span><span>' + kacir(para(s.toplam)) + '</span></div>' +
      '</div>' +
      '<div style="text-align:center; padding-top:6px;">Kartla ödeme</div>';

    window.print();
  }

  function siparisIlerlet(btn, olay) {
    var kod = btn.getAttribute('data-siparis-kod');
    try {
      var guncel = motor.ilerlet(kod, btn.getAttribute('data-durum'));
      ikinciBasisiBeklet(olay);
      var mesaj = durumBildirimMetni(guncel);
      O.bildirim(mesaj, {
        geriAl: function () {
          try {
            motor.geriAl(kod);
            O.bildirim(kod + ' geri alındı.');
          } catch (e) {
            O.bildirim(e && e.message ? e.message : 'İşlem geri alınamadı.');
          }
        },
      });
    } catch (e) {
      O.bildirim(e && e.message ? e.message : 'Sipariş güncellenemedi.');
    }
  }

  function detayTiklamaIsle(olay) {
    if (ikinciBasisMi(olay)) return;
    var btn = olay.target.closest('[data-islem]');
    if (!btn) return;
    var islem = btn.getAttribute('data-islem');
    var kod = btn.getAttribute('data-siparis-kod');

    if (islem === 'kalem-alindi') {
      var urunId = btn.getAttribute('data-urun-id');
      var set = alinanKalemler.get(kod);
      if (!set) {
        set = new Set();
        alinanKalemler.set(kod, set);
      }
      if (set.has(urunId)) set.delete(urunId);
      else set.add(urunId);

      if (detayKatmanEl && detayKatmanKod === kod) {
        detayKatmaniGuncelle();
      } else {
        yanDetayCiz();
      }
      var hedefBtn = (detayKatmanEl || detayEl).querySelector(
        '[data-islem="kalem-alindi"][data-urun-id="' + urunId + '"]'
      );
      if (hedefBtn) hedefBtn.focus();
      return;
    }

    if (islem === 'ilerlet') {
      siparisIlerlet(btn, olay);
      return;
    }

    if (islem === 'yazdir') {
      fisiYazdir(kod);
      return;
    }

    if (islem === 'iptal-ac') {
      detayIptalAcikKod = kod;
      detayIptalSecim = IPTAL_NEDENLERI[0];
      detayIptalAciklama = '';
      detayIptalHata = '';
      if (detayKatmanEl && detayKatmanKod === kod) detayKatmaniGuncelle();
      else yanDetayCiz();
      var ilkRad = (detayKatmanEl || detayEl).querySelector('input[name="iptal-neden"]');
      if (ilkRad) ilkRad.focus();
      return;
    }

    if (islem === 'iptal-vazgec') {
      detayIptalAcikKod = null;
      detayIptalSecim = IPTAL_NEDENLERI[0];
      detayIptalAciklama = '';
      detayIptalHata = '';
      if (detayKatmanEl && detayKatmanKod) detayKatmaniGuncelle();
      else yanDetayCiz();
    }
  }

  function detayDegisimIsle(olay) {
    if (olay.target.name !== 'iptal-neden') return;
    var form = olay.target.closest('[data-iptal-form]');
    if (!form) return;
    detayIptalSecim = olay.target.value;
    detayIptalHata = '';
    var digerKutu = form.querySelector('[data-iptal-diger-kutu]');
    if (!digerKutu) return;
    var digerMi = olay.target.value === 'Diğer';
    digerKutu.hidden = !digerMi;
    var hataEl = digerKutu.querySelector('[data-iptal-diger-hata]');
    var girdi = digerKutu.querySelector('#iptal-diger-girdi');
    if (hataEl) {
      hataEl.textContent = '';
      hataEl.hidden = true;
    }
    if (girdi) {
      girdi.classList.remove('girdi-hata');
      girdi.removeAttribute('aria-invalid');
      girdi.removeAttribute('aria-describedby');
      if (digerMi) girdi.focus();
    }
  }

  function detayGirdiIsle(olay) {
    if (olay.target.id !== 'iptal-diger-girdi') return;
    detayIptalAciklama = olay.target.value;
    if (detayIptalAciklama.trim()) {
      detayIptalHata = '';
      olay.target.classList.remove('girdi-hata');
      olay.target.removeAttribute('aria-invalid');
      olay.target.removeAttribute('aria-describedby');
      var form = olay.target.closest('[data-iptal-form]');
      var hataEl = form ? form.querySelector('[data-iptal-diger-hata]') : null;
      if (hataEl) {
        hataEl.textContent = '';
        hataEl.hidden = true;
      }
    }
  }

  function detayGonderIsle(olay) {
    var form = olay.target.closest('[data-iptal-form]');
    if (!form) return;
    olay.preventDefault();
    var kod = form.getAttribute('data-siparis-kod');
    var secili = form.querySelector('input[name="iptal-neden"]:checked');
    var neden = secili ? secili.value : IPTAL_NEDENLERI[0];
    if (neden === 'Diğer') {
      var girdi = form.querySelector('#iptal-diger-girdi');
      var ozel = girdi ? girdi.value.trim() : '';
      if (!ozel) {
        detayIptalHata = 'Kısa bir neden yazın.';
        var hataEl = form.querySelector('[data-iptal-diger-hata]');
        if (hataEl) {
          hataEl.textContent = detayIptalHata;
          hataEl.hidden = false;
        }
        if (girdi) {
          girdi.classList.add('girdi-hata');
          girdi.setAttribute('aria-invalid', 'true');
          girdi.setAttribute('aria-describedby', 'iptal-diger-hata');
          girdi.focus();
        }
        return;
      }
      neden = ozel;
    }
    try {
      detayIptalAcikKod = null;
      detayIptalSecim = IPTAL_NEDENLERI[0];
      detayIptalAciklama = '';
      detayIptalHata = '';
      motor.iptalEt(kod, neden);
      O.bildirim(kod + ' iptal edildi.');
    } catch (e) {
      O.bildirim(e && e.message ? e.message : 'Sipariş iptal edilemedi.');
    }
  }

  function odakBilgisiAl(kok) {
    var el = document.activeElement;
    if (!el || !kok.contains(el)) return null;
    if (el.hasAttribute('data-islem') && el.hasAttribute('data-siparis-kod')) {
      return {
        secici: '[data-islem="' + el.getAttribute('data-islem') + '"][data-siparis-kod="' + el.getAttribute('data-siparis-kod') + '"]',
      };
    }
    if (el.hasAttribute('data-mobil-sekme')) {
      return { secici: '[data-mobil-sekme="' + el.getAttribute('data-mobil-sekme') + '"]' };
    }
    if (el.hasAttribute('data-tamamlanan-tetik')) {
      return { secici: '[data-tamamlanan-tetik]' };
    }
    return null;
  }

  function odakGeriYukle(kok, bilgi) {
    if (!bilgi || !bilgi.secici) return;
    var hedef = kok.querySelector(bilgi.secici);
    if (hedef && typeof hedef.focus === 'function') {
      hedef.focus();
    }
  }

  function siparislerCiz(secenek) {
    var ayar = secenek || {};
    var eskiOdak = odakBilgisiAl(anaEl);
    var ozet = motor.gunlukOzet();
    var yeniListe = motor.siparisler({ durum: 'yeni' });
    var hazirListe = motor.siparisler({ durum: 'hazirlaniyor' });
    var yoldaListe = motor.siparisler({ durum: 'yolda' });

    var bugun = new Date();
    var ayniGun = function (ms) {
      var t = new Date(ms);
      return t.getFullYear() === bugun.getFullYear() &&
        t.getMonth() === bugun.getMonth() &&
        t.getDate() === bugun.getDate();
    };
    var bitenListe = motor.siparisler().filter(function (s) {
      return (s.durum === 'teslim' || s.durum === 'iptal') && ayniGun(s.zamanlar[s.durum]);
    });

    // Masaüstünde seçili sipariş yoksa ilk etkin siparişi seç
    if (yanDetayAcikMi()) {
      var mevcutSecili = seciliSiparisKod ? motor.siparis(seciliSiparisKod) : null;
      if (!mevcutSecili) {
        var ilk = yeniListe[0] || hazirListe[0] || yoldaListe[0] || bitenListe[0] || null;
        seciliSiparisKod = ilk ? ilk.kod : null;
      }
    }

    var sutunlar = [
      { id: 'yeni', ad: 'Yeni', bos: 'Yeni sipariş yok.', liste: yeniListe },
      { id: 'hazirlaniyor', ad: 'Hazırlanıyor', bos: 'Hazırlanan sipariş yok.', liste: hazirListe },
      { id: 'yolda', ad: 'Yola çıktı', bos: 'Yola çıkan sipariş yok.', liste: yoldaListe },
    ];

    var sekmelerHtml =
      '<div class="siparis-sekmeler" role="tablist" aria-label="Sipariş durumları">' +
        sutunlar.map(function (st) {
          var secili = mobilSiparisSekme === st.id;
          return (
            '<button type="button" class="siparis-sekme" role="tab" ' +
              'aria-selected="' + (secili ? 'true' : 'false') + '" data-mobil-sekme="' + st.id + '">' +
              '<span>' + kacir(st.ad) + '</span>' +
              '<span class="siparis-sekme-sayi">' + st.liste.length + '</span>' +
            '</button>'
          );
        }).join('') +
      '</div>';

    var sutunlarHtml =
      '<div class="siparis-sutunlar">' +
        sutunlar.map(function (st) {
          var gizli = mobilSiparisSekme !== st.id ? ' siparis-sutun-mobil-gizli' : '';
          var kartlar = st.liste.length
            ? st.liste.map(fisKartiHtml).join('')
            : '<div class="siparis-bos">' + kacir(st.bos) + '</div>';
          return (
            '<section class="siparis-sutun' + gizli + '" aria-label="' + kacir(st.ad) + '">' +
              '<div class="siparis-sutun-baslik">' +
                '<h2 class="siparis-sutun-ad">' + kacir(st.ad) + '</h2>' +
                '<span class="siparis-sutun-sayi">' + st.liste.length + '</span>' +
              '</div>' +
              '<div class="siparis-liste">' + kartlar + '</div>' +
            '</section>'
          );
        }).join('') +
      '</div>';

    var bitenSatirlar = bitenListe.length
      ? bitenListe.map(function (s) {
          var secili = yanDetayAcikMi() && seciliSiparisKod === s.kod;
          return (
            '<button type="button" class="tamamlanan-satir" data-islem="detay" ' +
              'data-siparis-kod="' + kacir(s.kod) + '"' + (secili ? ' aria-current="true"' : '') + '>' +
              '<span class="tamamlanan-kod" translate="no">' + kacir(s.kod) + '</span>' +
              '<span class="tamamlanan-saat">' + kacir(saatYaz(s.zamanlar.yeni)) + '</span>' +
              '<span class="tamamlanan-kisi">' + kacir(s.musteri + '\u00a0· ' + s.adres.mahalle) + '</span>' +
              '<span class="durum-rozet durum-rozet-' + kacir(s.durum) + '">' + kacir(panelDurumMetni(s.durum)) + '</span>' +
              '<span class="tamamlanan-tutar">' + kacir(para(s.toplam)) + '</span>' +
            '</button>'
          );
        }).join('')
      : '<div class="siparis-bos" style="border:0; border-radius:0;">Bugün tamamlanan sipariş yok.</div>';

    var tamamlananHtml =
      '<section class="tamamlanan-bolum" aria-label="Bugün tamamlananlar">' +
        '<button type="button" class="tamamlanan-tetik" data-tamamlanan-tetik ' +
          'aria-expanded="' + (tamamlananAcik ? 'true' : 'false') + '" aria-controls="tamamlanan-liste">' +
          '<span>Bugün tamamlananlar (' + bitenListe.length + ')</span>' +
          simge('asagi') +
        '</button>' +
        '<div id="tamamlanan-liste" class="tamamlanan-liste"' + (tamamlananAcik ? '' : ' hidden') + '>' +
          bitenSatirlar +
        '</div>' +
      '</section>';

    anaEl.innerHTML =
      '<header class="bolum-ust siparis-bolum-ust">' +
        '<h1 class="bolum-baslik">Siparişler</h1>' +
        '<div class="siparis-ozet-satir" aria-label="Bugünün özeti">' +
          '<span class="siparis-ozet-adet">Bugün <strong>' + ozet.siparisSayisi + '</strong> sipariş</span>' +
          '<span class="siparis-ozet-ayirici" aria-hidden="true"></span>' +
          '<span class="siparis-ozet-ciro">' + kacir(para(ozet.ciro)) + '</span>' +
        '</div>' +
      '</header>' +
      '<div class="yeni-siparis-uyari" data-yeni-uyari' + (seritKodlari.length ? '' : ' hidden') + '>' +
        '<span>' + kacir(yeniSiparisMetni(seritKodlari)) + '</span>' +
      '</div>' +
      sekmelerHtml +
      sutunlarHtml +
      tamamlananHtml;

    if (!ayar.detayKoru) {
      yanDetayCiz();
      detayKatmaniGuncelle();
    }
    odakGeriYukle(anaEl, eskiOdak);
  }

  // =========================================================
  // BÖLÜM 2: ÜRÜNLER
  // =========================================================
  function urunleriSuz() {
    var hepsi = motor.urunler({ yalnizYayinda: false, siralama: 'ad' });
    var katAdlari = kategoriHaritasi();
    var sozcukler = urunArama ? aranabilir(urunArama).split(/\s+/).filter(Boolean) : [];

    var sayilar = {
      hepsi: hepsi.length,
      'stokta-yok': 0,
      fotografli: 0,
      gizli: 0,
    };

    var filtrelenen = [];
    for (var i = 0; i < hepsi.length; i++) {
      var u = hepsi[i];
      if (u.stok === 0) sayilar['stokta-yok']++;
      if (u.gorsel !== null) sayilar.fotografli++;
      if (!u.yayinda) sayilar.gizli++;

      if (urunKategori && u.kategori !== urunKategori) continue;
      if (urunSuzgec === 'stokta-yok' && u.stok !== 0) continue;
      if (urunSuzgec === 'fotografli' && u.gorsel === null) continue;
      if (urunSuzgec === 'gizli' && u.yayinda) continue;

      if (sozcukler.length) {
        var havuz = aranabilir(u.ad + ' ' + u.mikroKod + ' ' + (katAdlari[u.kategori] || ''));
        var uydu = true;
        for (var j = 0; j < sozcukler.length; j++) {
          if (havuz.indexOf(sozcukler[j]) === -1) {
            uydu = false;
            break;
          }
        }
        if (!uydu) continue;
      }

      filtrelenen.push(u);
    }

    return { liste: filtrelenen, sayilar: sayilar, katAdlari: katAdlari };
  }

  function urunlerIskeletCiz() {
    var durum = motor.durum();
    var sonGuncelleme = durum.sonMikro ? 'Son güncelleme ' + saatYaz(durum.sonMikro) : 'Örnek veri';
    var kategoriler = motor.kategoriler();
    var katSecenekler =
      '<option value="">Tüm kategoriler</option>' +
      kategoriler.map(function (k) {
        return '<option value="' + kacir(k.id) + '"' + (urunKategori === k.id ? ' selected' : '') + '>' + kacir(k.ad) + '</option>';
      }).join('');

    anaEl.innerHTML =
      '<header class="bolum-ust urun-bolum-ust">' +
        '<h1 class="bolum-baslik">Ürünler</h1>' +
      '</header>' +
      '<div class="mikro-serit">' +
        '<div class="mikro-bilgi">' +
          '<span class="mikro-ana-not">Stok ve fiyat Mikro’dan gelir.</span>' +
          '<span class="mikro-kisa-on">Mikro</span>' +
          '<span class="mikro-zaman" data-mikro-zaman>' + kacir(sonGuncelleme) + '</span>' +
        '</div>' +
        '<button type="button" class="dugme dugme-ikincil mikro-guncelle-btn" data-islem="mikro-guncelle">' +
          simge('yenile', 'simge-16') +
          '<span class="mikro-dugme-masaustu">Şimdi güncelle</span>' +
          '<span class="mikro-dugme-mobil">Güncelle</span>' +
        '</button>' +
      '</div>' +
      '<div class="mikro-ozet" data-mikro-ozet role="status" aria-live="polite"' + (sonMikroOzetMetin ? '' : ' hidden') + '>' +
        '<span data-mikro-ozet-metin>' + kacir(sonMikroOzetMetin) + '</span>' +
        '<button type="button" class="mikro-ozet-kapat" data-islem="mikro-ozet-kapat" aria-label="Özeti kapat">' +
          simge('kapat', 'simge-16') +
        '</button>' +
      '</div>' +
      '<div class="urun-suzgec-cubuk">' +
        '<div class="urun-ust-kontroller">' +
          '<form class="urun-arama-kutu" role="search">' +
            '<span class="urun-arama-simge">' + simge('ara', 'simge-16') + '</span>' +
            '<label class="sr-only" for="urun-arama-girdi">Ürün ara</label>' +
            '<input id="urun-arama-girdi" class="girdi urun-arama-girdi" type="search" autocomplete="off" enterkeyhint="search" ' +
              'value="' + kacir(urunArama) + '" placeholder="Ürün ara…">' +
          '</form>' +
          '<label class="sr-only" for="urun-kat-sec">Kategori süzgeci</label>' +
          '<select id="urun-kat-sec" class="girdi secim-kutu urun-kat-sec">' + katSecenekler + '</select>' +
        '</div>' +
        '<div class="urun-hap-grup" role="group" aria-label="Durum süzgeci" data-urun-haplar></div>' +
      '</div>' +
      '<div data-urun-sonuc></div>';

    var aramaGirdi = anaEl.querySelector('#urun-arama-girdi');
    var katSec = anaEl.querySelector('#urun-kat-sec');

    aramaGirdi.addEventListener('input', function () {
      urunArama = aramaGirdi.value;
      urunListesiGuncelle();
    });

    // Klavyenin "Ara" tuşu klavyeyi indirir, yazı ve sonuç kalır
    aramaGirdi.form.addEventListener('submit', function (olay) {
      olay.preventDefault();
      aramaGirdi.blur();
    });

    katSec.addEventListener('change', function () {
      urunKategori = katSec.value;
      urunListesiGuncelle();
    });

    urunListesiGuncelle();
  }

  function urunListesiGuncelle() {
    if (etkinBolum !== 'urunler') return;
    var sonucKutu = anaEl.querySelector('[data-urun-sonuc]');
    var hapKutu = anaEl.querySelector('[data-urun-haplar]');
    var zamanEl = anaEl.querySelector('[data-mikro-zaman]');
    var ozetKutu = anaEl.querySelector('[data-mikro-ozet]');
    var ozetMetinEl = anaEl.querySelector('[data-mikro-ozet-metin]');
    if (!sonucKutu || !hapKutu) {
      urunlerIskeletCiz();
      return;
    }

    var durum = motor.durum();
    if (zamanEl) {
      zamanEl.textContent = durum.sonMikro ? 'Son güncelleme ' + saatYaz(durum.sonMikro) : 'Örnek veri';
    }
    if (ozetKutu && ozetMetinEl) {
      ozetMetinEl.textContent = sonMikroOzetMetin;
      ozetKutu.hidden = !sonMikroOzetMetin;
    }

    var veri = urunleriSuz();
    var haplar = [
      { id: 'hepsi', ad: 'Hepsi', sayi: veri.sayilar.hepsi },
      { id: 'stokta-yok', ad: 'Stokta yok', sayi: veri.sayilar['stokta-yok'] },
      { id: 'fotografli', ad: 'Fotoğrafı panelden', sayi: veri.sayilar.fotografli },
      { id: 'gizli', ad: 'Gizli', sayi: veri.sayilar.gizli },
    ];

    hapKutu.innerHTML = haplar.map(function (h) {
      return (
        '<button type="button" class="suzgec-hap" data-urun-suzgec="' + h.id + '" ' +
          'aria-pressed="' + (urunSuzgec === h.id ? 'true' : 'false') + '">' +
          kacir(h.ad) + ' (' + h.sayi + ')' +
        '</button>'
      );
    }).join('');

    if (!veri.liste.length) {
      sonucKutu.innerHTML = '<div class="siparis-bos">Bu süzgeçte ürün yok.</div>';
      return;
    }

    var kilitIpucu = 'Mikro’da değiştirince burada da değişir.';

    var tabloSatirlari = veri.liste.map(function (u) {
      var degisti = sonMikroDegisenler.has(u.id);
      var gorsel = u.gorsel || ('img/urun/' + u.id + '.webp');
      var stokMetin = u.stok === 0 ? 'Stokta yok' : miktar(u.birim, u.stok);
      var etiketler = [];
      if (u.oneCikan) etiketler.push('<span class="urun-kucuk-etiket">Öne çıkan</span>');
      if (u.gorsel !== null) etiketler.push('<span class="urun-kucuk-etiket urun-kucuk-etiket-panel">Panel fotoğrafı</span>');

      return (
        '<tr class="' + (degisti ? 'urun-satir-degisti ' : '') + (!u.yayinda ? 'urun-satir-gizli' : '') + '">' +
          '<td>' +
            '<button type="button" class="urun-satir-buton" data-islem="urun-duzenle" data-urun-id="' + kacir(u.id) + '">' +
              '<span class="urun-kucuk-gorsel">' +
                gorselHtml(gorsel, u.ad, { genislik: 600, yukseklik: 600 }) +
              '</span>' +
              '<span class="urun-satir-ad-kutu">' +
                '<span class="urun-satir-ad">' + kacir(u.ad) + '</span>' +
                (etiketler.length ? '<span class="urun-etiket-satir">' + etiketler.join('') + '</span>' : '') +
              '</span>' +
            '</button>' +
          '</td>' +
          '<td class="urun-kod-hucre" translate="no">' + kacir(u.mikroKod) + '</td>' +
          '<td class="urun-kat-hucre">' + kacir(veri.katAdlari[u.kategori] || u.kategori) + '</td>' +
          '<td>' +
            '<span class="urun-kilit-hucre" title="' + kacir(kilitIpucu) + '">' +
              panelSimge('kilit', 'simge-16') +
              '<span>' + kacir(para(u.fiyat) + ' / ' + u.etiket) + '</span>' +
            '</span>' +
          '</td>' +
          '<td>' +
            '<span class="urun-kilit-hucre' + (u.stok === 0 ? ' urun-stok-yok' : '') + '" title="' + kacir(kilitIpucu) + '">' +
              panelSimge('kilit', 'simge-16') +
              '<span>' + kacir(stokMetin) + '</span>' +
            '</span>' +
          '</td>' +
          '<td>' +
            '<button type="button" class="anahtar" role="switch" aria-checked="' + (u.yayinda ? 'true' : 'false') + '" ' +
              'aria-label="' + kacir(u.ad + ' satışta') + '" data-islem="urun-yayin" data-urun-id="' + kacir(u.id) + '">' +
              '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
            '</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    var mobilSatirlar = veri.liste.map(function (u) {
      var degisti = sonMikroDegisenler.has(u.id);
      var gorsel = u.gorsel || ('img/urun/' + u.id + '.webp');
      var stokMetin = u.stok === 0 ? 'Stokta yok' : miktar(u.birim, u.stok);
      return (
        '<div class="urun-mobil-satir' + (degisti ? ' urun-satir-degisti' : '') + (!u.yayinda ? ' urun-satir-gizli' : '') + '">' +
          '<button type="button" class="urun-mobil-satir-btn" data-islem="urun-duzenle" data-urun-id="' + kacir(u.id) + '">' +
            '<span class="urun-kucuk-gorsel">' +
              gorselHtml(gorsel, u.ad, { genislik: 600, yukseklik: 600 }) +
            '</span>' +
            '<span class="urun-satir-ad-kutu">' +
              '<span class="urun-satir-ad">' + kacir(u.ad) + '</span>' +
              '<span class="urun-mobil-meta">' +
                '<span>' + kacir(para(u.fiyat) + ' / ' + u.etiket) + '</span>' +
                '<span class="' + (u.stok === 0 ? 'urun-stok-yok' : '') + '">' + kacir(stokMetin) + '</span>' +
                '<span translate="no">' + kacir(u.mikroKod) + '</span>' +
              '</span>' +
            '</span>' +
          '</button>' +
          '<button type="button" class="anahtar" role="switch" aria-checked="' + (u.yayinda ? 'true' : 'false') + '" ' +
            'aria-label="' + kacir(u.ad + ' satışta') + '" data-islem="urun-yayin" data-urun-id="' + kacir(u.id) + '">' +
            '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    sonucKutu.innerHTML =
      '<div class="urun-tablo-kapsayici">' +
        '<table class="urun-tablo">' +
          '<thead>' +
            '<tr>' +
              '<th scope="col">Ürün</th>' +
              '<th scope="col">Mikro kodu</th>' +
              '<th scope="col">Kategori</th>' +
              '<th scope="col" title="' + kacir(kilitIpucu) + '">Fiyat</th>' +
              '<th scope="col" title="' + kacir(kilitIpucu) + '">Stok</th>' +
              '<th scope="col">Satışta</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' + tabloSatirlari + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="urun-mobil-liste">' + mobilSatirlar + '</div>';
  }

  function mikrodanGuncelleCalistir() {
    var sonuc = motor.mikrodanGuncelle();
    sonMikroDegisenler = new Set();
    var parcalar = [];
    for (var i = 0; i < sonuc.degisenler.length; i++) {
      var d = sonuc.degisenler[i];
      sonMikroDegisenler.add(d.urunId);
      if (d.eskiFiyat !== d.yeniFiyat) {
        parcalar.push(d.ad + ' ' + para(d.eskiFiyat).replace(' TL', '') + ' → ' + para(d.yeniFiyat));
      } else if (d.eskiStok !== d.yeniStok) {
        var u = motor.urun(d.urunId);
        var birim = u ? u.birim : 'adet';
        parcalar.push(d.ad + ' stok ' + miktar(birim, d.eskiStok) + ' → ' + miktar(birim, d.yeniStok));
      }
    }
    sonMikroOzetMetin = parcalar.length
      ? parcalar.length + ' ürün güncellendi: ' + parcalar.join(', ')
      : 'Mikro’da yeni değişiklik yok.';
    urunListesiGuncelle();
  }

  function fotografKucult(dosya) {
    return new Promise(function (coz, reddet) {
      var ad = String(dosya.name || '');
      var tur = String(dosya.type || '').toLowerCase();
      if (/\.heic$|\.heif$/i.test(ad) || tur.indexOf('heic') !== -1 || tur.indexOf('heif') !== -1) {
        reddet(new Error('HEIC fotoğraf desteklenmiyor. JPEG, PNG veya WebP seçin.'));
        return;
      }
      var resimUzanti = /\.(jpe?g|png|webp|gif|bmp)$/i.test(ad);
      if ((tur && tur.indexOf('image/') !== 0) || (!tur && !resimUzanti)) {
        reddet(new Error('Bu dosya resim değil. JPEG, PNG veya WebP fotoğraf seçin.'));
        return;
      }

      var adres = URL.createObjectURL(dosya);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(adres);
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        if (!w || !h) {
          reddet(new Error('Fotoğraf okunamadı. Başka bir JPEG veya PNG seçin.'));
          return;
        }
        var sinir = 600;
        var oran = Math.min(1, sinir / Math.max(w, h));
        var hedefW = Math.max(1, Math.round(w * oran));
        var hedefH = Math.max(1, Math.round(h * oran));

        var tuval = document.createElement('canvas');
        tuval.width = hedefW;
        tuval.height = hedefH;
        var baglam = tuval.getContext('2d');
        baglam.fillStyle = '#FFFFFF';
        baglam.fillRect(0, 0, hedefW, hedefH);
        baglam.drawImage(img, 0, 0, hedefW, hedefH);

        var webpTest = tuval.toDataURL('image/webp', 0.82);
        var hedefTur = webpTest.indexOf('data:image/webp') === 0 ? 'image/webp' : 'image/jpeg';
        var kaliteler = [0.84, 0.72, 0.58, 0.44, 0.3];
        var veriAdresi = '';
        for (var i = 0; i < kaliteler.length; i++) {
          veriAdresi = tuval.toDataURL(hedefTur, kaliteler[i]);
          if (veriAdresi.length < 195000) break;
        }
        coz(veriAdresi);
      };
      img.onerror = function () {
        URL.revokeObjectURL(adres);
        reddet(new Error('Fotoğraf okunamadı. JPEG, PNG veya WebP bir dosya seçin.'));
      };
      img.src = adres;
    });
  }

  function urunDuzenlePenceresiAc(urunId, tetikleyici) {
    var u = motor.urun(urunId);
    if (!u) return;
    var katAd = kategoriHaritasi()[u.kategori] || u.kategori;

    function icerikHazirla(urun) {
      var gorsel = urun.gorsel || ('img/urun/' + urun.id + '.webp');
      var stokMetin = urun.stok === 0 ? 'Stokta yok' : miktar(urun.birim, urun.stok);
      return (
        '<div class="urun-duzen-ust">' +
          '<div class="urun-duzen-onizleme" data-urun-onizleme>' +
            gorselHtml(gorsel, urun.ad, { genislik: 600, yukseklik: 600, tembel: false }) +
          '</div>' +
          '<div class="urun-duzen-kimlik">' +
            '<div class="urun-duzen-ad">' + kacir(urun.ad) + '</div>' +
            '<div class="urun-duzen-meta" translate="no">' + kacir(urun.mikroKod + ' · ' + katAd) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="urun-duzen-kilit">' +
          '<div class="urun-duzen-kilit-deger">' +
            '<span class="urun-kilit-hucre">' + panelSimge('kilit', 'simge-16') + ' ' + kacir(para(urun.fiyat) + ' / ' + urun.etiket) + '</span>' +
            '<span class="urun-kilit-hucre' + (urun.stok === 0 ? ' urun-stok-yok' : '') + '">' + panelSimge('kilit', 'simge-16') + ' ' + kacir(stokMetin) + '</span>' +
          '</div>' +
          '<span>Mikro’da değiştirince burada da değişir.</span>' +
        '</div>' +
        '<div class="alan-grup">' +
          '<span class="alan-etiket">Ürün fotoğrafı</span>' +
          '<div class="urun-foto-islem">' +
            '<input id="urun-foto-girdi" class="urun-foto-dosya" type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-foto-dosya>' +
            '<label class="dugme dugme-ikincil" for="urun-foto-girdi">' +
              panelSimge('fotograf', 'simge-16') +
              '<span>Fotoğraf değiştir</span>' +
            '</label>' +
            (urun.gorsel !== null
              ? '<button type="button" class="dugme dugme-uyari-cizgi" data-foto-sifirla>Varsayılan fotoğrafa dön</button>'
              : '') +
          '</div>' +
          '<p class="alan-hata" data-foto-hata role="alert" hidden></p>' +
        '</div>' +
        '<div class="urun-anahtar-satir">' +
          '<div class="urun-anahtar-metin">' +
            '<span class="urun-anahtar-ad">Öne çıkanlarda göster</span>' +
            '<span class="urun-anahtar-alt">Uygulama ve sitenin ana vitrininde görünür.</span>' +
          '</div>' +
          '<button type="button" class="anahtar" role="switch" aria-checked="' + (urun.oneCikan ? 'true' : 'false') + '" ' +
            'aria-label="Öne çıkanlarda göster" data-duzen-onecikan>' +
            '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
          '</button>' +
        '</div>' +
        '<div class="urun-anahtar-satir">' +
          '<div class="urun-anahtar-metin">' +
            '<span class="urun-anahtar-ad">Satışta</span>' +
            '<span class="urun-anahtar-alt">Kapalıyken müşteri göremez.</span>' +
          '</div>' +
          '<button type="button" class="anahtar" role="switch" aria-checked="' + (urun.yayinda ? 'true' : 'false') + '" ' +
            'aria-label="Satışta" data-duzen-satista>' +
            '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
          '</button>' +
        '</div>'
      );
    }

    O.pencereAc({
      baslik: 'Ürün ayarları',
      tetikleyici: tetikleyici,
      icerikHtml: '<div class="alan-grup" data-urun-duzen-kok>' + icerikHazirla(u) + '</div>',
      kur: function (el) {
        var kok = el.querySelector('[data-urun-duzen-kok]');

        function tazele(hataMesaji) {
          var guncel = motor.urun(urunId);
          if (!guncel) return;
          kok.innerHTML = icerikHazirla(guncel);
          if (hataMesaji) {
            var hataEl = kok.querySelector('[data-foto-hata]');
            if (hataEl) {
              hataEl.textContent = hataMesaji;
              hataEl.hidden = false;
            }
          }
        }

        function fotografSonrasi(hataMesaji) {
          tazele(hataMesaji);
          kok.querySelector('[data-foto-dosya]').focus();
        }

        kok.addEventListener('change', function (olay) {
          if (!olay.target.matches('[data-foto-dosya]')) return;
          var dosya = olay.target.files && olay.target.files[0];
          if (!dosya) return;
          fotografKucult(dosya)
            .then(function (veriAdresi) {
              motor.urunGuncelle(urunId, { gorsel: veriAdresi });
              fotografSonrasi('');
              O.bildirim('Ürün fotoğrafı güncellendi.');
            })
            .catch(function (err) {
              // Fotoğraf motorun sınırının altına küçültüldü; yine de büyük sayılıyorsa depo dolmuştur
              fotografSonrasi(err && err.kod === 'FOTOGRAF_BUYUK'
                ? 'Fotoğraf kaydedilemedi, yer kalmadı.'
                : (err && err.message ? err.message : 'Fotoğraf kaydedilemedi.'));
            });
        });

        kok.addEventListener('click', function (olay) {
          if (olay.target.closest('[data-foto-sifirla]')) {
            motor.urunGuncelle(urunId, { gorsel: null });
            fotografSonrasi('');
            O.bildirim('Varsayılan fotoğrafa dönüldü.');
            return;
          }
          var oneBtn = olay.target.closest('[data-duzen-onecikan]');
          if (oneBtn) {
            var g = motor.urun(urunId);
            if (!g) return;
            motor.urunGuncelle(urunId, { oneCikan: !g.oneCikan });
            tazele('');
            var yeniBtn = kok.querySelector('[data-duzen-onecikan]');
            if (yeniBtn) yeniBtn.focus();
            return;
          }
          var yayinBtn = olay.target.closest('[data-duzen-satista]');
          if (yayinBtn) {
            var g2 = motor.urun(urunId);
            if (!g2) return;
            motor.urunGuncelle(urunId, { yayinda: !g2.yayinda });
            tazele('');
            var yeniBtn2 = kok.querySelector('[data-duzen-satista]');
            if (yeniBtn2) yeniBtn2.focus();
          }
        });
      },
    });
  }

  // =========================================================
  // BÖLÜM 3: TESLİMAT ÜCRETİ
  // =========================================================
  function taslakOlustur(ayar) {
    return {
      kademeler: ayar.kademeler.map(function (k, idx) {
        return {
          anahtar: 'k-' + (idx + 1),
          km: KM_GIRDI_BICIM.format(k.kmUst),
          ucret: PARA_GIRDI_BICIM.format(k.ucret / 100),
        };
      }),
      enAzTutar: PARA_GIRDI_BICIM.format(ayar.enAzTutar / 100),
      ucretsizAcik: ayar.ucretsizTutar !== null,
      ucretsizTutar: PARA_GIRDI_BICIM.format((ayar.ucretsizTutar !== null ? ayar.ucretsizTutar : 150000) / 100),
      ekUcretler: ayar.ekUcretler.map(function (ek) {
        return {
          id: ek.id,
          ad: ek.ad,
          tutar: PARA_GIRDI_BICIM.format(ek.tutar / 100),
          acik: Boolean(ek.acik),
        };
      }),
    };
  }

  function taslakDogrulaVeCoz(taslak) {
    var hatalar = {};
    var kademeler = [];
    var kmGorulen = {};

    if (!taslak.kademeler.length) {
      hatalar.kademeGenel = 'En az bir mesafe kademesi olmalı.';
    }

    for (var i = 0; i < taslak.kademeler.length; i++) {
      var k = taslak.kademeler[i];
      var kmVal = kmCozumle(k.km);
      var ucretVal = kurusCozumle(k.ucret);
      var kmHata = '';
      var ucretHata = '';

      if (!Number.isFinite(kmVal) || kmVal <= 0) {
        kmHata = '0’dan büyük bir mesafe yazın (ör. 3 veya 5,5).';
      } else if (kmGorulen[kmVal] !== undefined) {
        kmHata = kmYaz(kmVal) + ' kademesi zaten var.';
      } else {
        kmGorulen[kmVal] = i;
      }

      if (!Number.isFinite(ucretVal) || ucretVal < 0) {
        ucretHata = 'Geçerli bir tutar yazın (ör. 35,00).';
      }

      if (kmHata) hatalar['kademe-km-' + i] = kmHata;
      if (ucretHata) hatalar['kademe-ucret-' + i] = ucretHata;

      if (!kmHata && !ucretHata) {
        kademeler.push({ kmUst: kmVal, ucret: ucretVal });
      }
    }

    var enAzTutar = kurusCozumle(taslak.enAzTutar);
    if (!Number.isFinite(enAzTutar) || enAzTutar < 0) {
      hatalar.enAzTutar = 'Geçerli bir en az sipariş tutarı yazın (ör. 150,00).';
    }

    var ucretsizTutar = null;
    if (taslak.ucretsizAcik) {
      ucretsizTutar = kurusCozumle(taslak.ucretsizTutar);
      if (!Number.isFinite(ucretsizTutar) || ucretsizTutar < 0) {
        hatalar.ucretsizTutar = 'Geçerli bir ücretsiz teslimat sınırı yazın (ör. 1.500,00).';
      }
    }

    var ekUcretler = [];
    for (var j = 0; j < taslak.ekUcretler.length; j++) {
      var ek = taslak.ekUcretler[j];
      var adTemiz = String(ek.ad || '').trim();
      var ekTutar = kurusCozumle(ek.tutar);

      if (adTemiz.length < 2 || adTemiz.length > 40 || !harfVarMi(adTemiz)) {
        hatalar['ek-ad-' + j] = 'Ek ücret adı 2–40 karakter olmalı ve harf içermeli.';
      }
      if (!Number.isFinite(ekTutar) || ekTutar < 0) {
        hatalar['ek-tutar-' + j] = 'Geçerli bir ek ücret tutarı yazın.';
      }
      if (!hatalar['ek-ad-' + j] && !hatalar['ek-tutar-' + j]) {
        ekUcretler.push({
          id: ek.id,
          ad: adTemiz,
          tutar: ekTutar,
          acik: Boolean(ek.acik),
        });
      }
    }

    kademeler.sort(function (a, b) { return a.kmUst - b.kmUst; });

    return {
      gecerli: Object.keys(hatalar).length === 0,
      hatalar: hatalar,
      veri: {
        kademeler: kademeler,
        enAzTutar: Number.isFinite(enAzTutar) ? enAzTutar : 0,
        ucretsizTutar: ucretsizTutar,
        ekUcretler: ekUcretler,
      },
    };
  }

  function teslimatDegistiHesapla() {
    if (!teslimatTaslak) return false;
    var kayitli = motor.durum().teslimat;
    var cozum = taslakDogrulaVeCoz(teslimatTaslak);
    if (!cozum.gecerli) return true;
    return JSON.stringify(cozum.veri) !== JSON.stringify(kayitli);
  }

  function kaydetCubuguGuncelle() {
    var goster = etkinBolum === 'teslimat' && teslimatDegisti;
    // İçi bir kez yazılır: yeniden yazılırsa o anda basılan düğmenin tıklaması kaybolur
    if (goster && !kaydetCubukEl.firstElementChild) {
      kaydetCubukEl.innerHTML =
        '<span class="teslimat-kaydet-metin">Kaydedilmemiş teslimat değişiklikleri var.</span>' +
        '<div class="teslimat-kaydet-dugmeler">' +
          '<button type="button" class="dugme dugme-ikincil" data-islem="teslimat-vazgec">Vazgeç</button>' +
          '<button type="button" class="dugme dugme-ana" data-islem="teslimat-kaydet">Kaydet</button>' +
        '</div>';
    }
    kaydetCubukEl.hidden = !goster;
    // Bildirim çubuğun üstünde durur (panel.css .bildirim-yuva)
    document.body.style.setProperty('--kaydet-cubuk-boy', kaydetCubukEl.offsetHeight + 'px');
  }

  function kademeCizgisiHtml(kademeler) {
    if (!kademeler.length) {
      return '<div class="kademe-cizgi-kutu"><span class="kademe-sinir-not">Geçerli mesafe kademesi girin.</span></div>';
    }
    var enUzak = kademeler[kademeler.length - 1].kmUst;
    var onceki = 0;
    var parcalar = [];
    var etiketler = [];

    // Ücret arttıkça koyulaşan 3 yeşil ton
    var benzersizUcretler = [];
    for (var u = 0; u < kademeler.length; u++) {
      if (benzersizUcretler.indexOf(kademeler[u].ucret) === -1) {
        benzersizUcretler.push(kademeler[u].ucret);
      }
    }
    benzersizUcretler.sort(function (a, b) { return a - b; });

    function kademeTonSinifi(ucret) {
      if (ucret === 0) return 'kademe-ton-1';
      var sira = benzersizUcretler.indexOf(ucret);
      if (benzersizUcretler.length <= 2) {
        return sira === 0 ? 'kademe-ton-1' : 'kademe-ton-3';
      }
      if (sira <= 0) return 'kademe-ton-1';
      if (sira >= benzersizUcretler.length - 1) return 'kademe-ton-3';
      return 'kademe-ton-2';
    }

    for (var i = 0; i < kademeler.length; i++) {
      var k = kademeler[i];
      var aralik = Math.max(0.5, k.kmUst - onceki);
      var tonSinif = kademeTonSinifi(k.ucret);
      parcalar.push('<span class="kademe-parca ' + tonSinif + '" style="flex:' + aralik + ' 1 0"></span>');
      etiketler.push(
        '<span class="kademe-etiket-oge">' +
          '<span class="kademe-nokta ' + tonSinif + '"></span>' +
          '<span>' + kacir(KM_GIRDI_BICIM.format(onceki) + '–' + kmYaz(k.kmUst)) + ': <strong>' +
            (k.ucret === 0 ? 'Ücretsiz' : kacir(para(k.ucret))) +
          '</strong></span>' +
        '</span>'
      );
      onceki = k.kmUst;
    }

    parcalar.push('<span class="kademe-parca kademe-parca-uzak" style="flex:' + Math.max(1, enUzak * 0.22) + ' 1 0"></span>');
    etiketler.push(
      '<span class="kademe-etiket-oge">' +
        '<span class="kademe-nokta kademe-parca-uzak"></span>' +
        '<span>' + kacir(kmYaz(enUzak)) + ' üstü: <strong>Teslimat yok</strong></span>' +
      '</span>'
    );

    return (
      '<div class="kademe-cizgi-kutu" aria-label="Mesafe kademeleri özeti">' +
        '<div class="kademe-cubuk" aria-hidden="true">' + parcalar.join('') + '</div>' +
        '<div class="kademe-etiketler">' + etiketler.join('') + '</div>' +
      '</div>'
    );
  }

  function teslimatDenemeSonucuHtml() {
    var cozum = taslakDogrulaVeCoz(teslimatTaslak);
    var ayar = cozum.veri;
    var kmDeger = kmCozumle(denemeKmMetin);
    var sepetDeger = kurusCozumle(denemeSepetMetin);

    if (!Number.isFinite(kmDeger) || kmDeger < 0) {
      return (
        '<div class="deneme-sonuc deneme-sonuc-uyari">' +
          '<span class="deneme-sonuc-etiket">Müşteri şunu görür:</span>' +
          '<div class="deneme-sonuc-ana">Geçerli bir mesafe yazın.</div>' +
        '</div>'
      );
    }
    if (!Number.isFinite(sepetDeger) || sepetDeger < 0) {
      return (
        '<div class="deneme-sonuc deneme-sonuc-uyari">' +
          '<span class="deneme-sonuc-etiket">Müşteri şunu görür:</span>' +
          '<div class="deneme-sonuc-ana">Geçerli bir sepet tutarı yazın.</div>' +
        '</div>'
      );
    }

    var kademe = ayar.kademeler.find(function (k) { return kmDeger <= k.kmUst; }) || null;
    var uygun = kademe !== null;
    var enUzak = ayar.kademeler.length ? ayar.kademeler[ayar.kademeler.length - 1].kmUst : 0;

    if (!uygun) {
      return (
        '<div class="deneme-sonuc deneme-sonuc-uyari">' +
          '<span class="deneme-sonuc-etiket">Müşteri şunu görür:</span>' +
          '<div class="deneme-sonuc-ana">Bu adrese teslimat yok</div>' +
          '<p class="deneme-sonuc-ek">' + kacir(kmYaz(enUzak)) + ' üstüne teslimat yapılmıyor (' + kacir(kmYaz(kmDeger)) + ').</p>' +
          (teslimatDegisti ? '<span class="deneme-sonuc-taslak">Taslak üzerinden hesaplandı (henüz kaydedilmedi).</span>' : '') +
        '</div>'
      );
    }

    var ucretsizSinirAsildi = ayar.ucretsizTutar !== null && sepetDeger >= ayar.ucretsizTutar;
    var ucret = ucretsizSinirAsildi ? 0 : kademe.ucret;
    var acikEkler = ayar.ekUcretler.filter(function (e) { return e.acik; });
    var enAzEksik = ayar.enAzTutar > sepetDeger ? ayar.enAzTutar - sepetDeger : 0;

    var anaCumle = ucret === 0 ? 'Teslimat ücretsiz' : 'Teslimat ' + para(ucret);
    var aciklamalar = [];

    if (enAzEksik > 0) {
      aciklamalar.push('En az sipariş tutarı ' + para(ayar.enAzTutar) + ' (' + para(enAzEksik) + ' daha eklenmeli).');
    }
    if (ucretsizSinirAsildi) {
      aciklamalar.push(para(ayar.ucretsizTutar) + ' ve üzeri sepette ücretsiz.');
    } else if (ucret === 0) {
      aciklamalar.push(kmYaz(kademe.kmUst) + '’ye kadar ücretsiz.');
    } else if (ayar.ucretsizTutar !== null && ayar.ucretsizTutar > sepetDeger) {
      aciklamalar.push(para(ayar.ucretsizTutar - sepetDeger) + ' daha eklerse teslimat ücretsiz.');
    }

    if (acikEkler.length) {
      var ekYazi = acikEkler.map(function (e) { return e.ad + ': ' + para(e.tutar); }).join(', ');
      aciklamalar.push('Ek ücretler: ' + ekYazi + '.');
    }

    return (
      '<div class="deneme-sonuc' + (enAzEksik > 0 ? ' deneme-sonuc-uyari' : '') + '">' +
        '<span class="deneme-sonuc-etiket">Müşteri şunu görür:</span>' +
        '<div class="deneme-sonuc-ana">' + kacir(anaCumle) + '</div>' +
        aciklamalar.map(function (c) { return '<p class="deneme-sonuc-ek">' + kacir(c) + '</p>'; }).join('') +
        (teslimatDegisti ? '<span class="deneme-sonuc-taslak">Taslak üzerinden hesaplandı (henüz kaydedilmedi).</span>' : '') +
      '</div>'
    );
  }

  function teslimatCanliBolgeleriGuncelle() {
    if (etkinBolum !== 'teslimat') return;
    var cozum = taslakDogrulaVeCoz(teslimatTaslak);
    var cizgiYuva = anaEl.querySelector('[data-kademe-cizgi-yuva]');
    var sinirNotEl = anaEl.querySelector('[data-kademe-sinir-not]');
    var denemeYuva = anaEl.querySelector('[data-deneme-sonuc-yuva]');

    if (cizgiYuva) {
      cizgiYuva.innerHTML = kademeCizgisiHtml(cozum.veri.kademeler);
    }
    if (sinirNotEl) {
      var kList = cozum.veri.kademeler;
      sinirNotEl.textContent = kList.length
        ? kmYaz(kList[kList.length - 1].kmUst) + ' üstüne teslimat yok.'
        : 'En az bir mesafe kademesi ekleyin.';
    }
    if (denemeYuva) {
      denemeYuva.innerHTML = teslimatDenemeSonucuHtml();
    }

    // Hata mesajlarını alan bazında güncelle (doğru yazılınca silinir)
    var hataAlanlari = anaEl.querySelectorAll('[data-hata-anahtar]');
    for (var i = 0; i < hataAlanlari.length; i++) {
      var el = hataAlanlari[i];
      var anahtar = el.getAttribute('data-hata-anahtar');
      var mesaj = teslimatHatalar[anahtar] || '';
      if (mesaj && !cozum.hatalar[anahtar]) {
        delete teslimatHatalar[anahtar];
        mesaj = '';
      }
      el.textContent = mesaj;
      el.hidden = !mesaj;
      var girdi = anaEl.querySelector('[data-hata-bag="' + anahtar + '"]');
      if (girdi) girdi.classList.toggle('girdi-hata', Boolean(mesaj));
    }

    teslimatDegisti = teslimatDegistiHesapla();
    kaydetCubuguGuncelle();
  }

  function teslimatCiz() {
    if (!teslimatTaslak) {
      teslimatTaslak = taslakOlustur(motor.durum().teslimat);
      teslimatDegisti = false;
      teslimatHatalar = {};
    }

    var cozum = taslakDogrulaVeCoz(teslimatTaslak);
    var mahalleler = globalThis.MarketVeri.mahalleler;

    var kademelerHtml = teslimatTaslak.kademeler.map(function (k, idx) {
      var kmHata = teslimatHatalar['kademe-km-' + idx] || '';
      var ucretHata = teslimatHatalar['kademe-ucret-' + idx] || '';
      return (
        '<div class="kademe-girdi-satir">' +
          '<div class="kademe-girdi-ic">' +
            '<div class="girdi-birimli">' +
              '<label class="sr-only" for="kademe-km-' + idx + '">' + (idx + 1) + '. kademe mesafesi (km)</label>' +
              '<input id="kademe-km-' + idx + '" class="girdi girdi-kisa' + (kmHata ? ' girdi-hata' : '') + '" ' +
                'type="text" inputmode="decimal" autocomplete="off" ' +
                'data-teslimat-alan="kademe-km" data-sira="' + idx + '" data-hata-bag="kademe-km-' + idx + '" ' +
                'value="' + kacir(k.km) + '" placeholder="3…">' +
              '<span class="girdi-birim-metin">km’ye kadar</span>' +
            '</div>' +
            '<div class="girdi-birimli">' +
              '<label class="sr-only" for="kademe-ucret-' + idx + '">' + (idx + 1) + '. kademe ücreti (TL)</label>' +
              '<input id="kademe-ucret-' + idx + '" class="girdi girdi-tutar' + (ucretHata ? ' girdi-hata' : '') + '" ' +
                'type="text" inputmode="decimal" autocomplete="off" ' +
                'data-teslimat-alan="kademe-ucret" data-sira="' + idx + '" data-hata-bag="kademe-ucret-' + idx + '" ' +
                'value="' + kacir(k.ucret) + '" placeholder="35,00…">' +
              '<span class="girdi-birim-metin">TL</span>' +
            '</div>' +
            '<button type="button" class="satir-sil-dugme" data-islem="kademe-sil" data-sira="' + idx + '" ' +
              'aria-label="' + (idx + 1) + '. kademeyi sil"' + (teslimatTaslak.kademeler.length <= 1 ? ' disabled' : '') + '>' +
              simge('cop', 'simge-16') +
            '</button>' +
          '</div>' +
          '<p class="alan-hata" data-hata-anahtar="kademe-km-' + idx + '" role="alert"' + (kmHata ? '' : ' hidden') + '>' + kacir(kmHata) + '</p>' +
          '<p class="alan-hata" data-hata-anahtar="kademe-ucret-' + idx + '" role="alert"' + (ucretHata ? '' : ' hidden') + '>' + kacir(ucretHata) + '</p>' +
        '</div>'
      );
    }).join('');

    var ekUcretHtml = teslimatTaslak.ekUcretler.length
      ? teslimatTaslak.ekUcretler.map(function (ek, idx) {
          var adHata = teslimatHatalar['ek-ad-' + idx] || '';
          var tutarHata = teslimatHatalar['ek-tutar-' + idx] || '';
          return (
            '<div class="ek-ucret-satir">' +
              '<div class="ek-ucret-ic">' +
                '<label class="sr-only" for="ek-ad-' + idx + '">' + (idx + 1) + '. ek ücret adı</label>' +
                '<input id="ek-ad-' + idx + '" class="girdi ek-ucret-ad-girdi' + (adHata ? ' girdi-hata' : '') + '" ' +
                  'type="text" autocomplete="off" maxlength="40" ' +
                  'data-teslimat-alan="ek-ad" data-sira="' + idx + '" data-hata-bag="ek-ad-' + idx + '" ' +
                  'value="' + kacir(ek.ad) + '" placeholder="Örn. Soğuk paket…">' +
                '<div class="girdi-birimli">' +
                  '<label class="sr-only" for="ek-tutar-' + idx + '">' + (idx + 1) + '. ek ücret tutarı (TL)</label>' +
                  '<input id="ek-tutar-' + idx + '" class="girdi girdi-tutar' + (tutarHata ? ' girdi-hata' : '') + '" ' +
                    'type="text" inputmode="decimal" autocomplete="off" ' +
                    'data-teslimat-alan="ek-tutar" data-sira="' + idx + '" data-hata-bag="ek-tutar-' + idx + '" ' +
                    'value="' + kacir(ek.tutar) + '" placeholder="15,00…">' +
                  '<span class="girdi-birim-metin">TL</span>' +
                '</div>' +
                '<button type="button" class="anahtar" role="switch" aria-checked="' + (ek.acik ? 'true' : 'false') + '" ' +
                  'aria-label="' + kacir((ek.ad || 'Ek ücret') + ' etkin') + '" data-islem="ek-acik" data-sira="' + idx + '">' +
                  '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
                '</button>' +
                '<button type="button" class="satir-sil-dugme" data-islem="ek-sil" data-sira="' + idx + '" aria-label="Ek ücreti sil">' +
                  simge('cop', 'simge-16') +
                '</button>' +
              '</div>' +
              '<p class="alan-hata" data-hata-anahtar="ek-ad-' + idx + '" role="alert"' + (adHata ? '' : ' hidden') + '>' + kacir(adHata) + '</p>' +
              '<p class="alan-hata" data-hata-anahtar="ek-tutar-' + idx + '" role="alert"' + (tutarHata ? '' : ' hidden') + '>' + kacir(tutarHata) + '</p>' +
            '</div>'
          );
        }).join('')
      : '<p class="panel-kart-aciklama">Ek ücret tanımlı değil.</p>';

    var enAzHata = teslimatHatalar.enAzTutar || '';
    var ucretsizHata = teslimatHatalar.ucretsizTutar || '';
    var enUzakMetin = cozum.veri.kademeler.length
      ? kmYaz(cozum.veri.kademeler[cozum.veri.kademeler.length - 1].kmUst) + ' üstüne teslimat yok.'
      : 'En az bir mesafe kademesi ekleyin.';

    var mahalleSecenekler = mahalleler.map(function (m) {
      return (
        '<option value="' + kacir(m.id) + '"' + (denemeMahalleId === m.id ? ' selected' : '') + '>' +
          kacir(m.ad + ' (' + kmYaz(m.km) + ')') +
        '</option>'
      );
    }).join('') + '<option value="ozel"' + (denemeMahalleId === 'ozel' ? ' selected' : '') + '>Özel mesafe yaz</option>';

    anaEl.innerHTML =
      '<header class="bolum-ust">' +
        '<div>' +
          '<h1 class="bolum-baslik">Teslimat ücreti</h1>' +
          '<p class="bolum-aciklama">Mesafeye göre teslimat ücreti, alt sınır ve ek ücretler. Kaydedince uygulama ve sitede hemen geçerli olur.</p>' +
        '</div>' +
      '</header>' +
      '<div class="teslimat-duzen">' +
        '<div class="teslimat-form-sutun">' +
          '<section class="panel-kart" aria-labelledby="kademe-baslik">' +
            '<div>' +
              '<h2 id="kademe-baslik" class="panel-kart-baslik">Mesafe kademeleri</h2>' +
              '<p class="panel-kart-aciklama">Müşterinin mahallesine göre uygulanan ücretler.</p>' +
            '</div>' +
            '<div data-kademe-cizgi-yuva>' + kademeCizgisiHtml(cozum.veri.kademeler) + '</div>' +
            '<div class="kademe-satirlar">' + kademelerHtml + '</div>' +
            '<p class="alan-hata" data-hata-anahtar="kademeGenel" role="alert"' + (teslimatHatalar.kademeGenel ? '' : ' hidden') + '>' +
              kacir(teslimatHatalar.kademeGenel || '') +
            '</p>' +
            '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">' +
              '<button type="button" class="dugme dugme-ikincil" data-islem="kademe-ekle">' +
                simge('arti', 'simge-16') +
                '<span>Kademe ekle</span>' +
              '</button>' +
              '<p class="kademe-sinir-not" data-kademe-sinir-not>' + kacir(enUzakMetin) + '</p>' +
            '</div>' +
          '</section>' +

          '<section class="panel-kart" aria-labelledby="tutar-baslik">' +
            '<h2 id="tutar-baslik" class="panel-kart-baslik">Sepet tutarı kuralları</h2>' +
            '<div class="alan-grup">' +
              '<div class="tutar-kural-satir">' +
                '<label class="tutar-kural-etiket" for="teslimat-en-az">En az sipariş tutarı</label>' +
                '<div class="girdi-birimli">' +
                  '<input id="teslimat-en-az" class="girdi girdi-tutar' + (enAzHata ? ' girdi-hata' : '') + '" ' +
                    'type="text" inputmode="decimal" autocomplete="off" ' +
                    'data-teslimat-alan="enAzTutar" data-hata-bag="enAzTutar" ' +
                    'value="' + kacir(teslimatTaslak.enAzTutar) + '" placeholder="150,00…">' +
                  '<span class="girdi-birim-metin">TL</span>' +
                '</div>' +
              '</div>' +
              '<p class="alan-hata" data-hata-anahtar="enAzTutar" role="alert"' + (enAzHata ? '' : ' hidden') + '>' + kacir(enAzHata) + '</p>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<div class="tutar-kural-satir tutar-kural-ucretsiz">' +
                '<button type="button" class="anahtar tutar-kural-anahtar" role="switch" aria-checked="' + (teslimatTaslak.ucretsizAcik ? 'true' : 'false') + '" ' +
                  'aria-label="Bu tutarın üstünde teslimat ücretsiz" data-islem="ucretsiz-acik">' +
                  '<span class="anahtar-ray"><span class="anahtar-top"></span></span>' +
                '</button>' +
                '<label class="tutar-kural-etiket tutar-kural-ucretsiz-etiket" for="teslimat-ucretsiz">Bu tutarın üstünde teslimat ücretsiz</label>' +
                '<div class="girdi-birimli tutar-kural-girdi">' +
                  '<input id="teslimat-ucretsiz" class="girdi girdi-tutar' + (ucretsizHata ? ' girdi-hata' : '') + '" ' +
                    'type="text" inputmode="decimal" autocomplete="off" ' +
                    'data-teslimat-alan="ucretsizTutar" data-hata-bag="ucretsizTutar" ' +
                    'value="' + kacir(teslimatTaslak.ucretsizTutar) + '" placeholder="1.500,00…"' +
                    (teslimatTaslak.ucretsizAcik ? '' : ' disabled') + '>' +
                  '<span class="girdi-birim-metin">TL</span>' +
                '</div>' +
              '</div>' +
              '<p class="alan-hata" data-hata-anahtar="ucretsizTutar" role="alert"' + (ucretsizHata ? '' : ' hidden') + '>' + kacir(ucretsizHata) + '</p>' +
            '</div>' +
          '</section>' +

          '<section class="panel-kart" aria-labelledby="ek-ucret-baslik">' +
            '<div>' +
              '<h2 id="ek-ucret-baslik" class="panel-kart-baslik">Ek ücretler</h2>' +
              '<p class="panel-kart-aciklama">Açık olan ek ücretler her uygun siparişe otomatik eklenir.</p>' +
            '</div>' +
            '<div class="kademe-satirlar">' + ekUcretHtml + '</div>' +
            '<div>' +
              '<button type="button" class="dugme dugme-ikincil" data-islem="ek-ekle">' +
                simge('arti', 'simge-16') +
                '<span>Ek ücret ekle</span>' +
              '</button>' +
            '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="panel-kart canli-deneme" aria-labelledby="deneme-baslik">' +
          '<div>' +
            '<h2 id="deneme-baslik" class="panel-kart-baslik">Canlı deneme</h2>' +
            '<p class="panel-kart-aciklama">Mahalle ve sepet tutarına göre müşterinin göreceği ücret.</p>' +
          '</div>' +
          '<div class="alan-grup">' +
            '<label class="alan-etiket" for="deneme-mahalle">Mahalle</label>' +
            '<select id="deneme-mahalle" class="girdi secim-kutu" data-deneme-mahalle>' + mahalleSecenekler + '</select>' +
          '</div>' +
          '<div class="alan-grup">' +
            '<label class="alan-etiket" for="deneme-km">Mesafe (km)</label>' +
            '<div class="girdi-birimli">' +
              '<input id="deneme-km" class="girdi girdi-kisa" type="text" inputmode="decimal" autocomplete="off" ' +
                'data-deneme-km value="' + kacir(denemeKmMetin) + '" placeholder="3,6…">' +
              '<span class="girdi-birim-metin">km</span>' +
            '</div>' +
          '</div>' +
          '<div class="alan-grup">' +
            '<label class="alan-etiket" for="deneme-sepet">Sepet tutarı (TL)</label>' +
            '<div class="girdi-birimli">' +
              '<input id="deneme-sepet" class="girdi girdi-tutar" type="text" inputmode="decimal" autocomplete="off" ' +
                'data-deneme-sepet value="' + kacir(denemeSepetMetin) + '" placeholder="350,00…">' +
              '<span class="girdi-birim-metin">TL</span>' +
            '</div>' +
            '<div class="deneme-hazirlar" role="group" aria-label="Hazır sepet tutarları">' +
              '<button type="button" class="deneme-hazir-btn" data-deneme-hazir="100,00">100 TL</button>' +
              '<button type="button" class="deneme-hazir-btn" data-deneme-hazir="350,00">350 TL</button>' +
              '<button type="button" class="deneme-hazir-btn" data-deneme-hazir="1.600,00">1.600 TL</button>' +
            '</div>' +
          '</div>' +
          '<div data-deneme-sonuc-yuva aria-live="polite">' + teslimatDenemeSonucuHtml() + '</div>' +
        '</aside>' +
      '</div>';

    kaydetCubuguGuncelle();
  }

  function teslimatKaydetCalistir() {
    var cozum = taslakDogrulaVeCoz(teslimatTaslak);
    teslimatHatalar = cozum.hatalar;
    if (!cozum.gecerli) {
      teslimatCiz();
      O.bildirim('Kaydetmeden önce işaretli alanları düzeltin.');
      var ilkHata = anaEl.querySelector('.girdi-hata');
      if (ilkHata) {
        ilkHata.focus({ preventScroll: true });
        var uyari = anaEl.querySelector('[data-hata-anahtar="' + ilkHata.getAttribute('data-hata-bag') + '"]');
        var gorunum = globalThis.visualViewport;
        // getBoundingClientRect yerleşim alanına göredir; klavye açıkken görünen bölge offsetTop kadar aşağıdadır
        var gorunenUst = gorunum ? gorunum.offsetTop : 0;
        var ust = Math.max(gorunenUst, anaEl.querySelector('.bolum-ust').getBoundingClientRect().bottom) + 8;
        var alt = Math.min(gorunum ? gorunenUst + gorunum.height : globalThis.innerHeight,
          kaydetCubukEl.getBoundingClientRect().top,
          document.querySelector('.bildirim-yuva').getBoundingClientRect().top) - 8;
        var ustBosluk = ilkHata.getBoundingClientRect().top - ust;
        var altTasma = uyari.getBoundingClientRect().bottom - alt;
        if (ustBosluk < 0 || altTasma > 0) {
          globalThis.scrollBy(0, Math.min(ustBosluk, Math.max(0, altTasma)));
        }
      }
      return;
    }
    try {
      var kayitli = motor.teslimatKaydet(cozum.veri);
      teslimatTaslak = taslakOlustur(kayitli);
      teslimatDegisti = false;
      teslimatHatalar = {};
      teslimatCiz();
      basligaOdaklan();
      O.bildirim('Teslimat ayarları kaydedildi. Uygulama ve sitede hemen geçerli.');
    } catch (e) {
      O.bildirim(e && e.message ? e.message : 'Teslimat ayarları kaydedilemedi.');
    }
  }

  // =========================================================
  // BÖLÜM 4: GÜNLÜK ÖZET
  // =========================================================
  function ozetCiz() {
    var o = motor.gunlukOzet();

    var cumle = o.siparisSayisi === 0
      ? 'Bugün henüz sipariş gelmedi.'
      : o.siparisSayisi + ' sipariş' +
        (o.durumlar.iptal > 0 ? ', ' + o.durumlar.iptal + ' iptal' : '') +
        '. Ortalama sepet ' + para(o.ortalama) + ', teslimat geliri ' + para(o.teslimatGeliri) + '.';

    var durumMetin =
      o.durumlar.yeni + ' yeni, ' +
      o.durumlar.hazirlaniyor + ' hazırlanıyor, ' +
      o.durumlar.yolda + ' yola çıktı, ' +
      o.durumlar.teslim + ' teslim' +
      (o.durumlar.iptal > 0 ? ', ' + o.durumlar.iptal + ' iptal' : '');

    // Saatlik veri: siparişi olan saat aralığı + içinde bulunulan saat
    var simdiSaat = new Date().getHours();
    var doluSaatler = o.saatler.filter(function (s) { return s.adet > 0; });
    var enCokSaat = doluSaatler.reduce(function (m, s) { return Math.max(m, s.adet); }, 0);
    var saatDilimi = [];
    if (doluSaatler.length) {
      var bas = Math.max(0, doluSaatler[0].saat);
      var son = Math.min(23, Math.max(doluSaatler[doluSaatler.length - 1].saat, simdiSaat >= bas ? simdiSaat : doluSaatler[doluSaatler.length - 1].saat));
      for (var h = bas; h <= son; h++) {
        saatDilimi.push(o.saatler[h]);
      }
    }

    var aralikMetni = saatDilimi.length
      ? String(saatDilimi[0].saat).padStart(2, '0') + '.00–' + String(saatDilimi[saatDilimi.length - 1].saat).padStart(2, '0') + '.00'
      : '';
    var mobilAtla = saatDilimi.length > 8;
    var saatCubukHtml = saatDilimi.length
      ? '<div class="saat-grafik-kapsayici">' +
          '<div class="saat-grafik" style="--saat-sayi:' + saatDilimi.length + '" aria-hidden="true">' +
            saatDilimi.map(function (s, idx) {
              var yuzde = enCokSaat > 0 ? Math.round((s.adet / enCokSaat) * 100) : 0;
              var enYuksek = enCokSaat > 0 && s.adet === enCokSaat;
              var simdiMi = s.saat === simdiSaat;
              var saatEtiket = String(s.saat).padStart(2, '0');
              var atla = mobilAtla && (idx % 2 === 1);
              return (
                '<div class="saat-sutun' +
                  (simdiMi ? ' saat-sutun-simdi' : '') +
                  (enYuksek ? ' saat-sutun-en-yuksek' : '') +
                  (s.adet === 0 ? ' saat-sutun-sifir' : '') + '">' +
                  '<div class="saat-cubuk-alan">' +
                    '<div class="saat-cubuk-ray">' +
                      (s.adet > 0
                        ? '<span class="saat-cubuk" style="height:' + yuzde + '%">' +
                            '<span class="saat-deger">' + s.adet + '</span>' +
                          '</span>'
                        : '') +
                    '</div>' +
                  '</div>' +
                  '<span class="saat-etiket' + (atla ? ' saat-etiket-atla' : '') + '">' + saatEtiket + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div class="saat-alt-not" aria-hidden="true">' +
            '<span>Saat (' + aralikMetni + ')</span>' +
            '<span class="saat-simdi-gosterge"><span class="saat-simdi-kare"></span>İçinde bulunulan saat (' + String(simdiSaat).padStart(2, '0') + '.00)</span>' +
          '</div>' +
        '</div>' +
        '<table class="sr-only">' +
          '<caption>Saatlere göre sipariş sayıları</caption>' +
          '<thead><tr><th scope="col">Saat</th><th scope="col">Sipariş sayısı</th></tr></thead>' +
          '<tbody>' +
            saatDilimi.map(function (s) {
              return '<tr><td>' + String(s.saat).padStart(2, '0') + '.00</td><td>' + s.adet + '</td></tr>';
            }).join('') +
          '</tbody>' +
        '</table>'
      : '<p class="panel-kart-aciklama">Bugün saatlik sipariş verisi yok.</p>';

    var ilkBes = o.cokSatanlar.slice(0, 5);
    var cokSatanHtml = ilkBes.length
      ? '<ol class="cok-satan-liste">' +
          ilkBes.map(function (u, idx) {
            var gorsel = motor.gorsel(u.urunId);
            return (
              '<li class="cok-satan-satir">' +
                '<span class="cok-satan-sira">' + (idx + 1) + '</span>' +
                '<span class="urun-kucuk-gorsel">' +
                  gorselHtml(gorsel, u.ad, { genislik: 600, yukseklik: 600 }) +
                '</span>' +
                '<span class="cok-satan-bilgi">' +
                  '<span class="cok-satan-ad">' + kacir(u.ad) + '</span>' +
                  '<span class="cok-satan-miktar">' + kacir(miktar(u.birim, u.miktar)) + '</span>' +
                '</span>' +
                '<span class="cok-satan-tutar">' + kacir(para(u.tutar)) + '</span>' +
              '</li>'
            );
          }).join('') +
        '</ol>'
      : '<p class="panel-kart-aciklama">Bugün henüz ürün satışı yok.</p>';

    var kanalToplam = o.kanal.uygulama + o.kanal.site + o.kanal.telefon;
    var paylar = yuzdePaylari([o.kanal.uygulama, o.kanal.site, o.kanal.telefon]);

    var kanalHtml = kanalToplam > 0
      ? '<div class="kanal-cubuk" aria-hidden="true">' +
          (o.kanal.uygulama > 0 ? '<span class="kanal-pay-uygulama" style="flex:' + o.kanal.uygulama + ' 1 0"></span>' : '') +
          (o.kanal.site > 0 ? '<span class="kanal-pay-site" style="flex:' + o.kanal.site + ' 1 0"></span>' : '') +
          (o.kanal.telefon > 0 ? '<span class="kanal-pay-telefon" style="flex:' + o.kanal.telefon + ' 1 0"></span>' : '') +
        '</div>' +
        '<div class="kanal-aciklama">' +
          '<span class="kanal-oge"><span class="kanal-nokta kanal-pay-uygulama"></span>Uygulama: <strong>' + o.kanal.uygulama + ' sipariş (%' + paylar[0] + ')</strong></span>' +
          '<span class="kanal-oge"><span class="kanal-nokta kanal-pay-site"></span>Site: <strong>' + o.kanal.site + ' sipariş (%' + paylar[1] + ')</strong></span>' +
          (o.kanal.telefon > 0
            ? '<span class="kanal-oge"><span class="kanal-nokta kanal-pay-telefon"></span>Telefon: <strong>' + o.kanal.telefon + ' sipariş (%' + paylar[2] + ')</strong></span>'
            : '') +
        '</div>'
      : '<p class="panel-kart-aciklama">Bugün henüz kanal verisi yok.</p>';

    anaEl.innerHTML =
      '<header class="bolum-ust">' +
        '<h1 class="bolum-baslik">Günlük özet</h1>' +
      '</header>' +
      '<div class="ozet-duzen">' +
        '<section class="ozet-ciro-kart" aria-label="Bugünün cirosu">' +
          '<div class="ozet-ciro-sol">' +
            '<span class="ozet-ciro-etiket">Bugünün cirosu</span>' +
            '<span class="ozet-ciro-rakam">' + kacir(para(o.ciro)) + '</span>' +
          '</div>' +
          '<div class="ozet-ciro-cumle">' +
            '<p>' + kacir(cumle) + '</p>' +
            '<p class="ozet-durum-satir">' + kacir(durumMetin) + '</p>' +
          '</div>' +
        '</section>' +
        '<div class="ozet-alt-izgara">' +
          '<section class="panel-kart ozet-saat-kart" aria-labelledby="saat-baslik">' +
            '<h2 id="saat-baslik" class="panel-kart-baslik">Saatlere göre sipariş</h2>' +
            saatCubukHtml +
          '</section>' +
          '<section class="panel-kart ozet-coksatan-kart" aria-labelledby="coksatan-baslik">' +
            '<h2 id="coksatan-baslik" class="panel-kart-baslik">En çok satan 5 ürün</h2>' +
            cokSatanHtml +
          '</section>' +
        '</div>' +
        '<section class="panel-kart" aria-labelledby="kanal-baslik">' +
          '<h2 id="kanal-baslik" class="panel-kart-baslik">Uygulama ve site payı</h2>' +
          kanalHtml +
        '</section>' +
      '</div>';
  }

  // =========================================================
  // EKRAN GEÇİŞİ VE OLAY DİNLEYİCİLERİ
  // =========================================================
  function bolumuCiz() {
    menuCiz();
    kaydetCubuguGuncelle();
    detayEl.hidden = !(etkinBolum === 'siparisler' && yanDetayAcikMi());

    if (etkinBolum === 'siparisler') {
      siparislerCiz();
    } else if (etkinBolum === 'urunler') {
      urunlerIskeletCiz();
    } else if (etkinBolum === 'teslimat') {
      teslimatCiz();
    } else if (etkinBolum === 'ozet') {
      ozetCiz();
    }
  }

  // Gömülü panel telefonla aynı sekme geçmişini paylaşır; geri oku telefonda kalsın diye kayıt eklenmez
  function bolumAdresiYaz(bolum) {
    if (gomulu) location.replace('#/' + bolum);
    else location.hash = '#/' + bolum;
  }

  function bolumeGec(hedefBolum, tetikleyici) {
    if (hedefBolum === etkinBolum) return;
    if (etkinBolum === 'teslimat' && teslimatDegisti) {
      O.onaySor({
        baslik: 'Kaydedilmemiş değişiklikler var',
        metin: 'Teslimat ayarlarını kaydetmeden çıkarsanız yaptığınız değişiklikler silinir.',
        onayMetni: 'Kaydetmeden çık',
        iptalMetni: 'Kal',
        tehlikeli: true,
        tetikleyici: tetikleyici,
      }).then(function (evet) {
        if (!evet) return;
        teslimatTaslak = null;
        teslimatDegisti = false;
        teslimatHatalar = {};
        kaydetCubuguGuncelle();
        yonDegisimiKilidi = true;
        setTimeout(function () {
          bolumAdresiYaz(hedefBolum);
          etkinBolum = hedefBolum;
          bolumuCiz();
          basligaOdaklan();
          yonDegisimiKilidi = false;
        }, 40);
      });
      return;
    }
    bolumAdresiYaz(hedefBolum);
  }

  function menuTiklama(olay) {
    var bag = olay.target.closest('a[data-bolum]');
    if (!bag) return;
    if (olay.metaKey || olay.ctrlKey || olay.shiftKey || olay.altKey) return;
    var hedef = bag.getAttribute('data-bolum');
    if (gomulu || (etkinBolum === 'teslimat' && teslimatDegisti && hedef !== 'teslimat')) {
      olay.preventDefault();
      bolumeGec(hedef, bag);
    }
  }

  menuEl.addEventListener('click', menuTiklama);
  altMenuEl.addEventListener('click', menuTiklama);

  window.addEventListener('hashchange', function () {
    if (yonDegisimiKilidi) return;
    var yeni = bolumOku();
    if (yeni === etkinBolum) return;
    if (etkinBolum === 'teslimat' && teslimatDegisti) {
      // Kullanıcı tarayıcı adresi/geri tuşuyla çıkmaya çalıştıysa sor
      yonDegisimiKilidi = true;
      bolumAdresiYaz('teslimat');
      setTimeout(function () { yonDegisimiKilidi = false; }, 20);
      bolumeGec(yeni);
      return;
    }
    etkinBolum = yeni;
    bolumuCiz();
    basligaOdaklan();
  });

  window.addEventListener('beforeunload', function (olay) {
    if (etkinBolum === 'teslimat' && teslimatDegisti) {
      olay.preventDefault();
      olay.returnValue = '';
    }
  });

  // Ana alan tıklama olayları
  anaEl.addEventListener('click', function (olay) {
    if (ikinciBasisMi(olay)) return;

    var sekmeBtn = olay.target.closest('[data-mobil-sekme]');
    if (sekmeBtn) {
      mobilSiparisSekme = sekmeBtn.getAttribute('data-mobil-sekme');
      siparislerCiz();
      return;
    }

    var tamamBtn = olay.target.closest('[data-tamamlanan-tetik]');
    if (tamamBtn) {
      tamamlananAcik = !tamamlananAcik;
      siparislerCiz();
      return;
    }

    var suzgecBtn = olay.target.closest('[data-urun-suzgec]');
    if (suzgecBtn) {
      urunSuzgec = suzgecBtn.getAttribute('data-urun-suzgec');
      urunListesiGuncelle();
      return;
    }

    var hazirBtn = olay.target.closest('[data-deneme-hazir]');
    if (hazirBtn) {
      denemeSepetMetin = hazirBtn.getAttribute('data-deneme-hazir');
      var sepetGirdi = anaEl.querySelector('[data-deneme-sepet]');
      if (sepetGirdi) sepetGirdi.value = denemeSepetMetin;
      teslimatCanliBolgeleriGuncelle();
      return;
    }

    var btn = olay.target.closest('[data-islem]');
    if (!btn) return;
    var islem = btn.getAttribute('data-islem');

    if (islem === 'detay') {
      detayKatmaniAc(btn.getAttribute('data-siparis-kod'), btn);
      return;
    }

    if (islem === 'ilerlet') {
      siparisIlerlet(btn, olay);
      return;
    }

    if (islem === 'mikro-guncelle') {
      // Yavaş çift basış ikinci güncellemeyi başlatmasın; yalnız bu düğme 1 sn bekler
      if (performance.now() < mikroKorumaSonu) return;
      mikroKorumaSonu = performance.now() + 1000;
      O.basisiBeklet();
      mikrodanGuncelleCalistir();
      return;
    }

    if (islem === 'mikro-ozet-kapat') {
      sonMikroOzetMetin = '';
      sonMikroDegisenler.clear();
      urunListesiGuncelle();
      return;
    }

    if (islem === 'urun-yayin') {
      var uid = btn.getAttribute('data-urun-id');
      var urun = motor.urun(uid);
      if (!urun) return;
      motor.urunGuncelle(uid, { yayinda: !urun.yayinda });
      ikinciBasisiBeklet(olay);
      O.bildirim(urun.ad + (urun.yayinda ? ' satıştan gizlendi.' : ' satışa açıldı.'));
      var odakHedef = anaEl.querySelector('[data-islem="urun-yayin"][data-urun-id="' + uid + '"]');
      if (odakHedef) odakHedef.focus();
      return;
    }

    if (islem === 'urun-duzenle') {
      urunDuzenlePenceresiAc(btn.getAttribute('data-urun-id'), btn);
      return;
    }

    // Buradan sonrası teslimat düzenleme: satırlar kayar, kaydet çubuğu parmağın altında belirebilir
    O.basisiBeklet();

    if (islem === 'kademe-ekle') {
      var enYuksek = 0;
      for (var i = 0; i < teslimatTaslak.kademeler.length; i++) {
        var v = kmCozumle(teslimatTaslak.kademeler[i].km);
        if (Number.isFinite(v) && v > enYuksek) enYuksek = v;
      }
      var yeniKm = enYuksek > 0 ? enYuksek + 2 : 3;
      teslimatTaslak.kademeler.push({
        anahtar: 'k-' + Date.now(),
        km: KM_GIRDI_BICIM.format(yeniKm),
        ucret: '0,00',
      });
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      var yeniGirdi = anaEl.querySelector('#kademe-km-' + (teslimatTaslak.kademeler.length - 1));
      if (yeniGirdi) yeniGirdi.focus();
      return;
    }

    if (islem === 'kademe-sil') {
      var ks = Number(btn.getAttribute('data-sira'));
      if (teslimatTaslak.kademeler.length <= 1) return;
      teslimatTaslak.kademeler.splice(ks, 1);
      teslimatHatalar = {};
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      silinceOdaklan('kademe', ks);
      return;
    }

    if (islem === 'ucretsiz-acik') {
      teslimatTaslak.ucretsizAcik = !teslimatTaslak.ucretsizAcik;
      delete teslimatHatalar.ucretsizTutar;
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      var uBtn = anaEl.querySelector('[data-islem="ucretsiz-acik"]');
      if (uBtn) uBtn.focus();
      return;
    }

    if (islem === 'ek-ekle') {
      teslimatTaslak.ekUcretler.push({
        id: 'ek-' + Date.now() + '-' + (ekUcretSayac++),
        ad: '',
        tutar: '10,00',
        acik: true,
      });
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      var yeniEk = anaEl.querySelector('#ek-ad-' + (teslimatTaslak.ekUcretler.length - 1));
      if (yeniEk) yeniEk.focus();
      return;
    }

    if (islem === 'ek-acik') {
      var es = Number(btn.getAttribute('data-sira'));
      if (!teslimatTaslak.ekUcretler[es]) return;
      teslimatTaslak.ekUcretler[es].acik = !teslimatTaslak.ekUcretler[es].acik;
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      var eBtn = anaEl.querySelector('[data-islem="ek-acik"][data-sira="' + es + '"]');
      if (eBtn) eBtn.focus();
      return;
    }

    if (islem === 'ek-sil') {
      var ess = Number(btn.getAttribute('data-sira'));
      teslimatTaslak.ekUcretler.splice(ess, 1);
      teslimatHatalar = {};
      teslimatDegisti = teslimatDegistiHesapla();
      teslimatCiz();
      silinceOdaklan('ek', ess);
    }
  });

  // Silinen satırın yerine gelenin (yoksa sonuncunun) sil düğmesi, silinecek satır kalmadıysa ekle düğmesi
  function silinceOdaklan(tur, sira) {
    var kalanlar = anaEl.querySelectorAll('[data-islem="' + tur + '-sil"]:not([disabled])');
    (kalanlar[Math.min(sira, kalanlar.length - 1)] || anaEl.querySelector('[data-islem="' + tur + '-ekle"]')).focus();
  }

  // Girdinin taslaktaki yeri: [nesne, anahtar]
  function taslakYeri(girdi) {
    var alan = girdi.getAttribute('data-teslimat-alan');
    if (!alan || !teslimatTaslak) return null;
    if (alan === 'enAzTutar' || alan === 'ucretsizTutar') return [teslimatTaslak, alan];
    var parca = alan.split('-');
    var satir = (parca[0] === 'kademe' ? teslimatTaslak.kademeler : teslimatTaslak.ekUcretler)[Number(girdi.getAttribute('data-sira'))];
    return satir ? [satir, parca[1]] : null;
  }

  // Öbür sekmenin kaydettiği ayarı getirir. Odaktaki alanın yazısı o an değişmez, alandan çıkınca yenilenir.
  function teslimatEsitle() {
    var yeni = taslakOlustur(motor.durum().teslimat);
    if (JSON.stringify(yeni) === JSON.stringify(teslimatTaslak)) return;
    var odak = anaEl.contains(document.activeElement) ? document.activeElement : null;
    var yaziMi = odak && odak.tagName === 'INPUT';
    var secim = yaziMi ? [odak.value, odak.selectionStart, odak.selectionEnd] : null;
    var secici = odak && (odak.id
      ? '#' + odak.id
      : '[data-islem="' + odak.getAttribute('data-islem') + '"]' +
        (odak.hasAttribute('data-sira') ? '[data-sira="' + odak.getAttribute('data-sira') + '"]' : ''));

    teslimatTaslak = yeni;
    teslimatCiz();
    if (!odak) return;
    var hedef = anaEl.querySelector(secici);
    if (!hedef || hedef.disabled) {
      basligaOdaklan();
      return;
    }
    hedef.focus({ preventScroll: true });
    if (yaziMi) {
      hedef.value = secim[0];
      hedef.setSelectionRange(secim[1], secim[2]);
    }
  }

  // Teslimat form girdileri (odak bozulmadan canlı güncelleme)
  anaEl.addEventListener('input', function (olay) {
    if (etkinBolum !== 'teslimat') return;
    var hedef = olay.target;

    if (hedef.matches('[data-deneme-km]')) {
      denemeKmMetin = hedef.value;
      denemeMahalleId = 'ozel';
      var mSec = anaEl.querySelector('[data-deneme-mahalle]');
      if (mSec) mSec.value = 'ozel';
      teslimatCanliBolgeleriGuncelle();
      return;
    }

    if (hedef.matches('[data-deneme-sepet]')) {
      denemeSepetMetin = hedef.value;
      teslimatCanliBolgeleriGuncelle();
      return;
    }

    var yer = taslakYeri(hedef);
    if (!yer) return;
    yer[0][yer[1]] = hedef.value;
    teslimatCanliBolgeleriGuncelle();
  });

  anaEl.addEventListener('change', function (olay) {
    if (etkinBolum !== 'teslimat') return;
    if (olay.target.matches('[data-deneme-mahalle]')) {
      var id = olay.target.value;
      denemeMahalleId = id;
      if (id !== 'ozel') {
        var mahalle = globalThis.MarketVeri.mahalleler.find(function (m) { return m.id === id; });
        if (mahalle) {
          denemeKmMetin = KM_GIRDI_BICIM.format(mahalle.km);
          var kmGirdi = anaEl.querySelector('[data-deneme-km]');
          if (kmGirdi) kmGirdi.value = denemeKmMetin;
        }
      }
      teslimatCanliBolgeleriGuncelle();
    }
  });

  anaEl.addEventListener('focusout', function (olay) {
    if (etkinBolum !== 'teslimat') return;
    var hedef = olay.target;
    if (!hedef || !hedef.classList || !hedef.isConnected) return;
    var yer = taslakYeri(hedef);
    if (yer) hedef.value = yer[0][yer[1]];
    if (!hedef.classList.contains('girdi-tutar')) return;
    var kurus = kurusCozumle(hedef.value);
    if (!Number.isFinite(kurus) || kurus < 0) return;
    var bicimli = PARA_GIRDI_BICIM.format(kurus / 100);
    if (hedef.value === bicimli) return;
    hedef.value = bicimli;
    if (hedef.matches('[data-deneme-sepet]')) {
      denemeSepetMetin = bicimli;
    } else if (yer) {
      yer[0][yer[1]] = bicimli;
    }
    teslimatCanliBolgeleriGuncelle();
  });

  // Sağ detay bölmesi dinleyicileri
  detayEl.addEventListener('click', detayTiklamaIsle);
  detayEl.addEventListener('change', detayDegisimIsle);
  detayEl.addEventListener('input', detayGirdiIsle);
  detayEl.addEventListener('submit', detayGonderIsle);

  // Kaydet / Vazgeç sabit çubuk dinleyicisi
  kaydetCubukEl.addEventListener('click', function (olay) {
    var btn = olay.target.closest('[data-islem]');
    if (!btn) return;
    var islem = btn.getAttribute('data-islem');
    if (islem === 'teslimat-kaydet') {
      O.basisiBeklet();
      teslimatKaydetCalistir();
    } else if (islem === 'teslimat-vazgec') {
      O.basisiBeklet();
      teslimatTaslak = taslakOlustur(motor.durum().teslimat);
      teslimatDegisti = false;
      teslimatHatalar = {};
      teslimatCiz();
      basligaOdaklan();
      O.bildirim('Değişiklikler iptal edildi.');
    }
  });

  function ornekSiparisImzasi(durum) {
    if (!durum || !Array.isArray(durum.siparisler)) return '';
    var parcalar = [];
    for (var i = 0; i < durum.siparisler.length; i++) {
      var s = durum.siparisler[i];
      if (s.ornek) parcalar.push(s.kod + ':' + s.zamanlar.yeni);
    }
    return parcalar.join('|');
  }

  function sifirlandiMi(eski, yeni) {
    if (!eski || !yeni) return false;
    // Aynı gün içinde örnek siparişlerin başlangıç zaman damgaları yalnız sifirla() ile değişir
    if (eski.gun === yeni.gun && ornekSiparisImzasi(eski) !== ornekSiparisImzasi(yeni)) {
      return true;
    }
    if (eski.siparisler.length > yeni.siparisler.length) return true;
    if (eski.sonMikro !== null && yeni.sonMikro === null) return true;
    var yeniHarita = {};
    for (var i = 0; i < yeni.siparisler.length; i++) {
      yeniHarita[yeni.siparisler[i].kod] = yeni.siparisler[i];
    }
    for (var j = 0; j < eski.siparisler.length; j++) {
      var es = eski.siparisler[j];
      var ys = yeniHarita[es.kod];
      if (!ys) return true;
      if (es.durum === 'iptal' && ys.durum !== 'iptal') return true;
    }
    return false;
  }

  function panelDurumunuSifirla() {
    alinanKalemler.clear();
    seciliSiparisKod = null;
    mobilSiparisSekme = 'yeni';
    tamamlananAcik = false;
    detayIptalAcikKod = null;
    detayIptalSecim = IPTAL_NEDENLERI[0];
    detayIptalAciklama = '';
    detayIptalHata = '';
    urunArama = '';
    urunKategori = '';
    urunSuzgec = 'hepsi';
    sonMikroDegisenler.clear();
    sonMikroOzetMetin = '';
    teslimatTaslak = null;
    teslimatDegisti = false;
    teslimatHatalar = {};
    denemeMahalleId = 'carsi';
    denemeKmMetin = '3,6';
    denemeSepetMetin = '350,00';
    seritKodlari = [];

    if (sonYeniSiparisZamanlayici) {
      clearTimeout(sonYeniSiparisZamanlayici);
      sonYeniSiparisZamanlayici = null;
    }
    yeniGelenZamanlayicilar.forEach(function (t) { clearTimeout(t); });
    yeniGelenZamanlayicilar.clear();
    yeniGelenAnimasyonlar.clear();
    bilinenSiparisler = new Set(motor.siparisler().map(function (s) { return s.kod; }));

    if (detayKatmanKapat) {
      detayKatmanKapat();
    } else if (typeof O.katmaniKapat === 'function') {
      O.katmaniKapat('program');
    }

    var yanGovde = detayEl.querySelector('[data-yan-detay-govde]');
    if (yanGovde) yanGovde.removeAttribute('data-detay-kod');

    kaydetCubuguGuncelle();
    bolumuCiz();
  }

  function yeniSiparisMetni(kodlar) {
    return 'Yeni sipariş: ' + kodlar.join(', ');
  }

  // Canlı motor aboneliği (yeni sipariş algılama + odağı koruyan yenileme)
  function yeniSiparisKontrolEt() {
    var hepsi = motor.siparisler();
    var mevcutKodlar = new Set();
    var yeniKodlar = new Set();
    var yeniGelenler = [];

    for (var i = 0; i < hepsi.length; i++) {
      var s = hepsi[i];
      mevcutKodlar.add(s.kod);
      if (s.durum !== 'yeni') continue;
      yeniKodlar.add(s.kod);
      if (!bilinenSiparisler.has(s.kod)) yeniGelenler.push(s);
    }
    bilinenSiparisler = mevcutKodlar;
    var kalanKodlar = seritKodlari.filter(function (kod) { return yeniKodlar.has(kod); });
    if (seritKodlari.length && !kalanKodlar.length) duyur('');
    seritKodlari = kalanKodlar;

    if (yeniGelenler.length) {
      var gelenKodlar = yeniGelenler.map(function (s) { return s.kod; });
      seritKodlari = gelenKodlar.concat(seritKodlari);
      duyur(yeniSiparisMetni(gelenKodlar));

      if (sonYeniSiparisZamanlayici) clearTimeout(sonYeniSiparisZamanlayici);
      sonYeniSiparisZamanlayici = setTimeout(function () {
        seritKodlari = [];
        var uyariEl = anaEl.querySelector('[data-yeni-uyari]');
        if (uyariEl) uyariEl.hidden = true;
      }, 6000);

      for (var j = 0; j < yeniGelenler.length; j++) {
        (function (kod) {
          yeniGelenAnimasyonlar.add(kod);
          setTimeout(function () {
            yeniGelenAnimasyonlar.delete(kod);
            var fisAnim = anaEl.querySelector('.fis[data-siparis-kod="' + kod + '"]');
            if (fisAnim) fisAnim.classList.remove('fis-yeni-giris');
          }, 260);

          if (yeniGelenZamanlayicilar.has(kod)) {
            clearTimeout(yeniGelenZamanlayicilar.get(kod));
          }
          var t = setTimeout(function () {
            yeniGelenZamanlayicilar.delete(kod);
            var fisEl = anaEl.querySelector('.fis[data-siparis-kod="' + kod + '"]');
            if (fisEl) fisEl.classList.remove('fis-yeni-geldi');
          }, 4000);
          yeniGelenZamanlayicilar.set(kod, t);
        }(yeniGelenler[j].kod));
      }
    }
  }

  motor.abone(function (yeniDurum) {
    var sifirlama = sifirlandiMi(oncekiDurum, yeniDurum);
    oncekiDurum = yeniDurum;
    if (sifirlama) {
      panelDurumunuSifirla();
      return;
    }

    yeniSiparisKontrolEt();
    menuRozetGuncelle();

    if (etkinBolum === 'siparisler') {
      siparislerCiz();
    } else if (etkinBolum === 'urunler') {
      urunListesiGuncelle();
    } else if (etkinBolum === 'teslimat') {
      if (!teslimatDegisti) teslimatEsitle();
    } else if (etkinBolum === 'ozet') {
      ozetCiz();
    }
  });

  // Sekme tekrar görünür olunca dış değişiklikleri ve gün değişimini yakala
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      motor.disaridanYenile();
    }
  });

  window.addEventListener('pageshow', function () {
    motor.disaridanYenile();
  });

  // Pencere boyutu değiştiğinde yan detay görünürlüğünü güncelle
  var sonYanDetay = yanDetayAcikMi();
  window.addEventListener('resize', function () {
    kaydetCubuguGuncelle();
    var simdiYan = yanDetayAcikMi();
    if (simdiYan !== sonYanDetay) {
      sonYanDetay = simdiYan;
      if (etkinBolum === 'siparisler') {
        if (simdiYan && detayKatmanKapat) {
          detayKatmanKapat();
        }
        siparislerCiz();
      }
    }
  });

  // Bekleme sürelerini odağı bozmadan her 30 saniyede bir tazele
  setInterval(function () {
    if (etkinBolum !== 'siparisler') return;
    var dugumler = anaEl.querySelectorAll('[data-bekleme-zaman]');
    for (var i = 0; i < dugumler.length; i++) {
      var ms = Number(dugumler[i].getAttribute('data-bekleme-zaman'));
      if (Number.isFinite(ms)) {
        dugumler[i].textContent = beklemeMetni(ms);
      }
    }
  }, 30000);

  // İlk çizim
  if (!location.hash) {
    try {
      history.replaceState(null, '', '#/siparisler');
    } catch (e) {
      // file:// veya kısıtlı bağlamda hash bırakılır
    }
  }
  bolumuCiz();
}());
