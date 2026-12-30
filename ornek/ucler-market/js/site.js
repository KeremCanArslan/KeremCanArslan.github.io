(function () {
  'use strict';

  var O = globalThis.MarketOrtak;
  var motor = O.motor;
  var veri = globalThis.MarketVeri;

  var ustEl = document.getElementById('site-ust');
  var kabukEl = document.getElementById('site-kabuk');
  var katNavEl = document.getElementById('site-kat-nav');
  var icerikEl = document.getElementById('site-icerik');
  var altEl = document.getElementById('site-alt');
  var mobilCubukEl = document.getElementById('mobil-sepet-cubuk');
  var duyuruEl = document.getElementById('site-duyuru');

  O.ornekSeridi('site');

  var sonRota = '';
  var kaydirmaKonumlari = Object.create(null);
  var gecmisOturumu = Date.now() + '-' + Math.random().toString(36).slice(2);
  var rotaSayac = 0;
  var sonRotaKaydi = null;
  var gecmistenGelis = false;
  var eskiKatmanTemizleniyor = false;

  var listeSiralama = 'onerilen';
  var yalnizStokta = false;
  var urunSeciliMiktar = Object.create(null);
  var odemeNotu = '';
  var odemeYeniAdresAcik = false;
  var odemeYeniAdresTaslak = {};
  var odemeSuruyor = false;
  var sonVerilenSiparisKod = null;
  var tekrarSuruyor = false;
  var bildirimTasinsin = false;
  var izlenenSiparisDurum = { kod: null, durum: null };
  var dokunusSinirlari = new WeakMap();
  var sonBasis = null;
  var silmeBasisi = null;
  var basilanIslemAlani = null;
  var cubukBelirecek = false;
  var sonSepetDuyurusu = '';
  var duyuruZamanlayici;
  var KILO_HAZIRLAR = [
    { etiket: '500 g', deger: 500 },
    { etiket: '1 kg', deger: 1000 },
    { etiket: '1,5 kg', deger: 1500 },
    { etiket: '2 kg', deger: 2000 },
  ];
  var ANA_RAFLAR = [
    { id: 'one-cikanlar', baslik: 'Öne çıkanlar' },
    { id: 'meyve-sebze', baslik: 'Meyve, Sebze' },
    { id: 'kahvaltilik', baslik: 'Kahvaltılık' },
    { id: 'firin', baslik: 'Fırın' },
  ];

  var TAKIP_ADIMLARI = [
    { anahtar: 'hazirlaniyor', ad: 'Hazırlanıyor', simge: 'paket' },
    { anahtar: 'yolda', ad: 'Yola çıktı', simge: 'kamyon' },
    { anahtar: 'teslim', ad: 'Teslim edildi', simge: 'ana' },
  ];

  // Arama öneri durumu
  var oneriAcik = false;
  var oneriSeciliIndeks = -1;
  var oneriOgeler = [];

  // Sağdan açılan sepet çekmecesi durumu
  var cekmeceKatman = null;
  var cekmeceTetikleyici = null;
  var cekmeceGecmisEklendi = false;
  var cekmeceAktifId = 0;
  var cekmeceSayac = 0;
  var cekmeceBekleyenPopstate = null;
  var cekmeceArkaPlaniAc = null;

  // Mobil klavye durumu (sabit alt çubuk yazılan alanı örtmesin)
  var klavyeCikisZamanlayici = null;
  var normalGorunumYuksekligi = globalThis.innerHeight;

  function takipAdimDurumu(siparisDurum, adimAnahtar) {
    var sira = { yeni: 0, hazirlaniyor: 1, yolda: 2, teslim: 3 };
    var mevcut = sira[siparisDurum];
    var hedef = sira[adimAnahtar];
    if (mevcut === undefined || hedef === undefined || mevcut === 0) return 'bekleyen';
    if (siparisDurum === 'teslim' || mevcut > hedef) return 'bitti';
    if (mevcut === hedef) return 'etkin';
    return 'bekleyen';
  }

  function hareketAzaltMi() {
    return Boolean(globalThis.matchMedia && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function mobilKlavyeDurumGuncelle() {
    var gorunum = globalThis.visualViewport;
    var yukseklik = gorunum ? gorunum.height * gorunum.scale : globalThis.innerHeight;
    var odak = document.activeElement;
    var odakMetin = odak && odak.matches('textarea, input[type="text"], input[type="search"], input[type="number"]');
    var mobil = mobilGorunumMu();
    if (!odakMetin || !mobil) normalGorunumYuksekligi = globalThis.innerHeight;
    var daraldi = Math.max(normalGorunumYuksekligi, globalThis.innerHeight) - yukseklik > 120;
    document.body.classList.toggle('mobil-klavye-acik', mobil && odakMetin && daraldi);
    cubukBelirinceYerAc();
  }

  // Alt çubuk ilk üründe belirince basılan düğme altında kalmasın: sayfa kayar, çubuk kısa süre dokunuş almaz.
  // Klavye açıkken çubuk çizilmez, bu iş klavye inince yapılır.
  function cubukBelirinceYerAc() {
    if (!cubukBelirecek || !mobilCubukEl.offsetHeight) return;
    cubukBelirecek = false;
    dokunusBeklet(mobilCubukEl, 500);
    var islemAlani = basilanIslemAlani;
    basilanIslemAlani = null;
    if (!islemAlani || !islemAlani.isConnected) return;
    var alan = islemAlani.getBoundingClientRect();
    var cubuk = mobilCubukEl.getBoundingClientRect();
    if (alan.bottom > cubuk.top && alan.top < cubuk.bottom) {
      globalThis.scrollBy(0, Math.ceil(alan.bottom - cubuk.top + 8));
    }
  }

  function mobilGorunumMu() {
    return globalThis.matchMedia && globalThis.matchMedia('(max-width: 700px)').matches;
  }

  function duyur(metin) {
    if (!duyuruEl) return;
    clearTimeout(duyuruZamanlayici);
    duyuruEl.textContent = '';
    duyuruZamanlayici = setTimeout(function () {
      duyuruEl.textContent = metin;
    }, 20);
  }

  function dokunusBeklet(el, sure) {
    dokunusSinirlari.set(el, performance.now() + (sure || 400));
  }

  // Sepette silinen satırın yerine sıradaki gelir: 300 ms içinde aynı yere gelen ikinci basış alınmaz.
  // Başka satıra bilerek basmak ve klavye çalışır.
  function silmeBasisiniBeklet() {
    if (sonBasis) silmeBasisi = { x: sonBasis.x, y: sonBasis.y, bitis: performance.now() + 300 };
  }

  function ikinciBasisMi(olay) {
    return Boolean(silmeBasisi) && performance.now() < silmeBasisi.bitis &&
      Math.abs(olay.clientX - silmeBasisi.x) <= 44 && Math.abs(olay.clientY - silmeBasisi.y) <= 44;
  }

  function gorseliYenile(kok, secici, src) {
    var img = kok.querySelector(secici);
    if (img && img.getAttribute('src') !== src) img.setAttribute('src', src);
  }

  function adresMetni(adres) {
    return adres.ad + ', ' + adres.mahalle + ' (' + O.km(adres.km) + ')';
  }

  function sepetKalemi(urunId) {
    return motor.sepet().kalemler.find(function (kalem) { return kalem.urunId === urunId; });
  }

  function benimSiparisim(kod) {
    var siparis = motor.siparis(kod);
    return siparis && siparis.benim ? siparis : null;
  }

  function sepetHaritasi(sepet) {
    var harita = Object.create(null);
    for (var i = 0; i < sepet.kalemler.length; i++) {
      harita[sepet.kalemler[i].urunId] = sepet.kalemler[i];
    }
    return harita;
  }

  function aktifBenimSiparisim() {
    var liste = motor.siparisler({ kimin: 'ben' });
    for (var i = 0; i < liste.length; i++) {
      var d = liste[i].durum;
      if (d === 'yeni' || d === 'hazirlaniyor' || d === 'yolda') return liste[i];
    }
    return null;
  }

  function teslimatBantCumlesi(teslimat) {
    if (!teslimat || !teslimat.kademeler || !teslimat.kademeler.length) {
      return 'Mahallenize düzenli teslimat.';
    }
    var kademeler = teslimat.kademeler;
    var ucretsizUst = null;
    for (var i = 0; i < kademeler.length; i++) {
      if (kademeler[i].ucret === 0) {
        ucretsizUst = kademeler[i].kmUst;
      } else {
        break;
      }
    }
    var parcalar = [];
    if (ucretsizUst !== null) {
      parcalar.push(O.km(ucretsizUst) + '’ye kadar ücretsiz.');
    } else {
      parcalar.push(O.km(kademeler[0].kmUst) + '’ye kadar ' + O.para(kademeler[0].ucret) + '.');
    }
    if (teslimat.enAzTutar > 0) {
      parcalar.push('En az sipariş ' + O.para(teslimat.enAzTutar) + '.');
    }
    return parcalar.join(' ');
  }

  function siparisBaslikMetni(durum) {
    var tablo = {
      yeni: 'Siparişiniz alındı',
      hazirlaniyor: 'Siparişiniz hazırlanıyor',
      yolda: 'Siparişiniz yola çıktı',
      teslim: 'Teslim edildi',
      iptal: 'Sipariş iptal edildi',
    };
    return tablo[durum] || 'Sipariş';
  }

  // Hash yönlendirme çözümleyici
  function rotaCoz(hamHash) {
    var temiz = String(hamHash || '#/').replace(/^#/, '');
    if (!temiz || temiz === '/') return { ad: 'ana', ham: '#/' };

    var soruIndeks = temiz.indexOf('?');
    var yol = soruIndeks >= 0 ? temiz.slice(0, soruIndeks) : temiz;
    var sorguMetni = soruIndeks >= 0 ? temiz.slice(soruIndeks + 1) : '';
    var parcalar = yol.replace(/^\/+/, '').replace(/\/+$/, '').split('/');
    var ilk = parcalar[0];
    var ikinci = '';
    if (parcalar[1]) {
      try {
        ikinci = decodeURIComponent(parcalar[1]);
      } catch (e) {
        ikinci = parcalar[1];
      }
    }

    if (ilk === 'kategori' && ikinci) {
      return { ad: 'kategori', id: ikinci, ham: '#/kategori/' + encodeURIComponent(ikinci) };
    }
    if (ilk === 'ara') {
      var q = '';
      try {
        var sp = new URLSearchParams(sorguMetni);
        q = sp.get('q') || '';
      } catch (e) {
        q = '';
      }
      var hamAra = q ? '#/ara?q=' + encodeURIComponent(q) : '#/ara';
      return { ad: 'ara', q: q, ham: hamAra };
    }
    if (ilk === 'urun' && ikinci) {
      return { ad: 'urun', id: ikinci, ham: '#/urun/' + encodeURIComponent(ikinci) };
    }
    if (ilk === 'sepet') return { ad: 'sepet', ham: '#/sepet' };
    if (ilk === 'odeme') return { ad: 'odeme', ham: '#/odeme' };
    if (ilk === 'siparis' && ikinci) {
      return { ad: 'siparis', kod: ikinci, ham: '#/siparis/' + encodeURIComponent(ikinci) };
    }
    if (ilk === 'siparislerim' || ilk === 'siparisler') {
      return { ad: 'siparislerim', ham: '#/siparislerim' };
    }
    return { ad: 'bulunamadi', ham: '#' + temiz };
  }

  // ==========================================================================
  // Üst başlık, sol kategori sütunu, alt bilgi ve mobil sepet çubuğu
  // ==========================================================================
  function baslikKur() {
    ustEl.innerHTML =
      '<div class="site-ust-ic">' +
        '<a class="site-logo-bag" href="#/" aria-label="Üçler Center ana sayfa">' +
          '<img class="site-logo" src="img/logo.webp" alt="Üçler Center" width="612" height="368" fetchpriority="high">' +
        '</a>' +

        '<div class="site-ara-sarici" data-ara-sarici>' +
          '<form class="site-ara-form" data-ara-form role="search">' +
            '<span class="site-ara-simge" aria-hidden="true">' + O.simge('ara', 'simge-16') + '</span>' +
            '<label class="sr-only" for="site-ara-girdi">Ürün ara</label>' +
            '<input id="site-ara-girdi" class="site-ara-girdi" name="q" type="search" ' +
              'autocomplete="off" enterkeyhint="search" placeholder="Ürün ara…" ' +
              'role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="site-ara-oneriler">' +
            '<button type="button" class="site-ara-temizle" data-islem="ara-temizle" aria-label="Aramayı temizle" hidden>' +
              O.simge('kapat', 'simge-16') +
            '</button>' +
          '</form>' +
          '<div id="site-ara-oneriler" class="site-ara-oneriler" role="listbox" aria-label="Arama önerileri" hidden></div>' +
        '</div>' +

        '<div class="site-ust-eylemler">' +
          '<button type="button" class="site-adres-dugme" data-islem="teslimat-ac">' +
            O.simge('konum') +
            '<span class="site-adres-yazi">' +
              '<span class="site-adres-ust">Teslimat:</span>' +
              '<span class="site-adres-deger" data-ust-adres></span>' +
            '</span>' +
          '</button>' +

          '<a class="site-siparisler-bag" href="#/siparislerim" data-ust-siparisler aria-label="Siparişlerim">' +
            O.simge('paket') +
            '<span class="site-siparisler-metin">Siparişlerim</span>' +
            '<span class="site-aktif-nokta" data-ust-aktif-nokta hidden aria-hidden="true"></span>' +
          '</a>' +

          '<button type="button" class="site-sepet-dugme" data-islem="sepet-ac" data-ust-sepet>' +
            O.simge('sepet') +
            '<span data-ust-sepet-metin><span class="site-sepet-sozcuk">Sepet</span><span data-ust-sepet-tutar></span></span>' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  function baslikGuncelle(sepet, rota) {
    var adres = motor.seciliAdres();
    var adresEl = ustEl.querySelector('[data-ust-adres]');
    var adresBtn = ustEl.querySelector('[data-islem="teslimat-ac"]');
    var adresMetin = adres ? adres.ad + ', ' + adres.mahalle : 'Adres seçin';
    if (adresEl) adresEl.textContent = adresMetin;
    if (adresBtn) adresBtn.setAttribute('aria-label', 'Teslimat adresi: ' + (adres ? adresMetni(adres) : adresMetin));

    var aktif = aktifBenimSiparisim();
    var siparisBag = ustEl.querySelector('[data-ust-siparisler]');
    var nokta = ustEl.querySelector('[data-ust-aktif-nokta]');
    if (siparisBag) {
      if (rota.ad === 'siparislerim') siparisBag.setAttribute('aria-current', 'page');
      else siparisBag.removeAttribute('aria-current');
      siparisBag.setAttribute('aria-label', aktif ? 'Siparişlerim (etkin sipariş var)' : 'Siparişlerim');
    }
    if (nokta) nokta.hidden = !aktif;

    var sepetBtn = ustEl.querySelector('[data-ust-sepet]');
    var sepetTutar = ustEl.querySelector('[data-ust-sepet-tutar]');
    sepetTutar.textContent = sepet.adet > 0 ? ' ' + O.para(sepet.araToplam) : '';
    if (sepetBtn) {
      sepetBtn.classList.toggle('site-sepet-dolu', sepet.adet > 0);
      sepetBtn.setAttribute('aria-label', sepet.adet > 0
        ? 'Sepet, ' + sepet.adet + ' ürün, ' + O.para(sepet.araToplam)
        : 'Sepet boş');
    }

    // Mobil sabit alt sepet / eylem çubuğu
    var teslimatAyar = motor.durum().teslimat;
    if (sepet.adet > 0 && rota.ad === 'sepet') {
      var sepetEngel = sepetEngelMetni(sepet, teslimatAyar);
      mobilCubukEl.hidden = false;
      mobilCubukEl.className = 'mobil-sepet-cubuk mobil-sepet-cubuk-eylem';
      document.body.classList.add('mobil-cubuk-var', 'mobil-cubuk-eylem-var');
      mobilCubukEl.innerHTML =
        (sepetEngel ? '<p class="mobil-cubuk-uyari">' + O.kacir(sepetEngel) + '</p>' : '') +
        (sepet.siparisVerilebilir
          ? '<a class="dugme dugme-ana dugme-ana-iki" href="#/odeme">' +
              '<span>Siparişi tamamla</span>' +
              '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
            '</a>'
          : '<button type="button" class="dugme dugme-ana dugme-ana-iki" disabled>' +
              '<span>Siparişi tamamla</span>' +
              '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
            '</button>');
    } else if (sepet.adet > 0 && rota.ad === 'odeme') {
      var odemeEngel = sepetEngelMetni(sepet, teslimatAyar);
      mobilCubukEl.hidden = false;
      mobilCubukEl.className = 'mobil-sepet-cubuk mobil-sepet-cubuk-eylem';
      document.body.classList.add('mobil-cubuk-var', 'mobil-cubuk-eylem-var');
      mobilCubukEl.innerHTML =
        (odemeEngel ? '<p class="mobil-cubuk-uyari">' + O.kacir(odemeEngel) + '</p>' : '') +
        '<button type="button" class="dugme dugme-ana dugme-ana-iki" data-islem="siparis-ver"' +
          (odemeSuruyor || !sepet.siparisVerilebilir ? ' disabled' : '') +
          (odemeSuruyor ? ' aria-busy="true"' : '') + '>' +
          '<span>' + (odemeSuruyor ? 'Sipariş veriliyor…' : 'Siparişi ver') + '</span>' +
          '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
        '</button>';
    } else if (sepet.adet > 0) {
      mobilCubukEl.hidden = false;
      mobilCubukEl.className = 'mobil-sepet-cubuk';
      document.body.classList.add('mobil-cubuk-var');
      document.body.classList.remove('mobil-cubuk-eylem-var');
      mobilCubukEl.innerHTML =
        '<div class="mobil-sepet-bilgi">' +
          '<span class="mobil-sepet-adet">' + sepet.adet + ' ürün</span>' +
          '<span class="mobil-sepet-toplam">' + O.kacir(O.para(sepet.araToplam)) + '</span>' +
        '</div>' +
        '<a class="mobil-sepet-git" href="#/sepet">' +
          O.simge('sepet', 'simge-16') +
          '<span>Sepete git</span>' +
        '</a>';
    } else {
      mobilCubukEl.hidden = true;
      mobilCubukEl.className = 'mobil-sepet-cubuk';
      document.body.classList.remove('mobil-cubuk-var', 'mobil-cubuk-eylem-var');
      mobilCubukEl.innerHTML = '';
    }
  }

  function kategoriSutunuCiz(etkinKategoriId) {
    if (katNavEl.getAttribute('data-etkin-kat') === etkinKategoriId && katNavEl.children.length) {
      return;
    }
    katNavEl.setAttribute('data-etkin-kat', etkinKategoriId);
    var kategoriler = motor.kategoriler();
    katNavEl.innerHTML =
      '<ul class="site-kat-liste">' +
        kategoriler.map(function (k, indeks) {
          var etkin = k.id === etkinKategoriId;
          return (
            '<li>' +
              '<a class="site-kat-bag" href="#/kategori/' + encodeURIComponent(k.id) + '"' +
                (etkin ? ' aria-current="page"' : '') + '>' +
                '<span class="site-kat-gorsel-kutu">' +
                  O.gorselHtml('img/kat/' + k.id + '.webp', '', {
                    genislik: 88,
                    yukseklik: 88,
                    tembel: indeks >= 6,
                    sinif: 'site-kat-gorsel',
                    harf: k.ad.charAt(0),
                  }) +
                '</span>' +
                '<span class="site-kat-ad">' + O.kacir(k.ad) + '</span>' +
              '</a>' +
            '</li>'
          );
        }).join('') +
      '</ul>';

    var etkinBag = katNavEl.querySelector('[aria-current="page"]');
    if (etkinBag && globalThis.matchMedia && globalThis.matchMedia('(max-width: 960px)').matches) {
      if (typeof etkinBag.scrollIntoView === 'function') {
        etkinBag.scrollIntoView({ inline: 'center', block: 'nearest' });
      }
    }
  }

  function altBilgiCiz() {
    var kategoriler = motor.kategoriler();
    altEl.innerHTML =
      '<div class="site-alt-ic">' +
        '<div class="site-alt-marka">' +
          '<a href="#/" aria-label="Üçler Center ana sayfa">' +
            '<img class="site-alt-logo" src="img/logo.webp" alt="Üçler Center" width="612" height="368" loading="lazy">' +
          '</a>' +
          '<p class="site-alt-not">Ürün ve fiyatlar örnektir.</p>' +
        '</div>' +

        '<div>' +
          '<h2 class="site-alt-baslik">Kategoriler</h2>' +
          '<ul class="site-alt-kat-liste">' +
            kategoriler.map(function (k) {
              return (
                '<li><a class="site-alt-bag" href="#/kategori/' + encodeURIComponent(k.id) + '">' +
                  O.kacir(k.ad) +
                '</a></li>'
              );
            }).join('') +
          '</ul>' +
        '</div>' +

        '<div>' +
          '<h2 class="site-alt-baslik">Bilgi ve siparişler</h2>' +
          '<ul class="site-alt-bag-liste">' +
            '<li><button type="button" class="site-alt-bag" data-islem="teslimat-ac">Teslimat ücretleri</button></li>' +
            '<li><a class="site-alt-bag" href="#/siparislerim">Siparişlerim</a></li>' +
            '<li><a class="site-alt-bag" href="#/sepet">Sepet</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>';
  }

  // ==========================================================================
  // Canlı arama önerileri (en çok 6 öneri, ok tuşları + Enter + Esc)
  // ==========================================================================
  function onerileriKapat() {
    var listeEl = document.getElementById('site-ara-oneriler');
    var girdi = document.getElementById('site-ara-girdi');
    oneriAcik = false;
    oneriSeciliIndeks = -1;
    oneriOgeler = [];
    if (listeEl) {
      listeEl.hidden = true;
      listeEl.innerHTML = '';
    }
    if (girdi) {
      girdi.setAttribute('aria-expanded', 'false');
      girdi.removeAttribute('aria-activedescendant');
    }
  }

  function oneriSecimGuncelle() {
    var listeEl = document.getElementById('site-ara-oneriler');
    var girdi = document.getElementById('site-ara-girdi');
    if (!listeEl || !girdi) return;
    var satirlar = listeEl.querySelectorAll('[data-oneri-indeks]');
    for (var i = 0; i < satirlar.length; i++) {
      var secili = i === oneriSeciliIndeks;
      satirlar[i].classList.toggle('etkin', secili);
      satirlar[i].setAttribute('aria-selected', secili ? 'true' : 'false');
      if (secili) {
        girdi.setAttribute('aria-activedescendant', satirlar[i].id);
        if (typeof satirlar[i].scrollIntoView === 'function') {
          satirlar[i].scrollIntoView({ block: 'nearest' });
        }
      }
    }
    if (oneriSeciliIndeks < 0) {
      girdi.removeAttribute('aria-activedescendant');
    }
  }

  function onerileriGoster(hamSorgu) {
    var listeEl = document.getElementById('site-ara-oneriler');
    var girdi = document.getElementById('site-ara-girdi');
    if (!listeEl || !girdi) return;

    var temiz = String(hamSorgu || '').trim();
    if (!temiz) {
      onerileriKapat();
      return;
    }

    var bulunanlar = motor.urunler({ arama: temiz });
    var ilkAlti = bulunanlar.slice(0, 6);
    oneriOgeler = [];
    oneriSeciliIndeks = -1;

    if (!ilkAlti.length) {
      listeEl.innerHTML = '<div class="site-oneri-bos">“' + O.kacir(temiz) + '” için ürün bulunamadı.</div>';
      listeEl.hidden = false;
      oneriAcik = true;
      girdi.setAttribute('aria-expanded', 'true');
      girdi.removeAttribute('aria-activedescendant');
      return;
    }

    var satirlarHtml = ilkAlti.map(function (u, i) {
      var href = '#/urun/' + encodeURIComponent(u.id);
      oneriOgeler.push({ href: href });
      var altMetin = u.stok === 0 ? 'Tükendi' : u.etiket;
      return (
        '<a id="ara-oneri-' + i + '" class="site-oneri-satir" role="option" aria-selected="false" ' +
          'data-oneri-indeks="' + i + '" href="' + href + '">' +
          O.gorselHtml(motor.gorsel(u.id), '', {
            genislik: 72,
            yukseklik: 72,
            tembel: false,
            sinif: 'site-oneri-gorsel',
            harf: u.ad.charAt(0),
          }) +
          '<span class="site-oneri-bilgi">' +
            '<span class="site-oneri-ad">' + O.kacir(u.ad) + '</span>' +
            '<span class="site-oneri-alt">' + O.kacir(altMetin) + '</span>' +
          '</span>' +
          '<span class="site-oneri-fiyat">' + O.kacir(O.para(u.fiyat)) + '</span>' +
        '</a>'
      );
    }).join('');

    var tumHref = '#/ara?q=' + encodeURIComponent(temiz);
    var tumIndeks = oneriOgeler.length;
    oneriOgeler.push({ href: tumHref });
    var tumSatirHtml =
      '<a id="ara-oneri-' + tumIndeks + '" class="site-oneri-satir site-oneri-tumu" role="option" aria-selected="false" ' +
        'data-oneri-indeks="' + tumIndeks + '" href="' + tumHref + '">' +
        '<span>“' + O.kacir(temiz) + '” için tüm sonuçlar (' + bulunanlar.length + ')</span>' +
        O.simge('ileri', 'simge-16') +
      '</a>';

    listeEl.innerHTML = satirlarHtml + tumSatirHtml;
    listeEl.hidden = false;
    oneriAcik = true;
    girdi.setAttribute('aria-expanded', 'true');
    girdi.removeAttribute('aria-activedescendant');
  }

  // ==========================================================================
  // Teslimat ve adres penceresi (O.pencereAc üzerinde)
  // ==========================================================================
  function teslimatPenceresiAc(secenek) {
    var ayar = secenek || {};
    var formAcik = ayar.sadeceForm === true;

    function icerikOlustur() {
      var durum = motor.durum();
      var teslimatAyar = durum.teslimat;
      var adresler = motor.adresler();
      var secili = motor.seciliAdres();
      var seciliId = secili ? secili.id : null;
      var sepet = motor.sepet();
      var hesap = motor.teslimatHesapla({ km: secili ? secili.km : null, araToplam: sepet.araToplam });
      var enUzak = teslimatAyar.kademeler[teslimatAyar.kademeler.length - 1].kmUst;
      var acikEkler = teslimatAyar.ekUcretler.filter(function (e) { return e.acik; });

      if (formAcik) {
        var mahalleSecenekleri = veri.mahalleler.map(function (m) {
          var uyari = m.km > enUzak ? ' (teslimat yok)' : '';
          return '<option value="' + O.kacir(m.id) + '">' + O.kacir(m.ad + ' (' + O.km(m.km) + ')' + uyari) + '</option>';
        }).join('');

        return (
          '<form class="alan-grup adres-form" data-modal-adres-form novalidate>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="modal-adres-ad">Adres adı</label>' +
              '<input id="modal-adres-ad" name="ad" class="girdi" type="text" autocomplete="off" placeholder="Ev, İş, Annem…" data-ilk-odak>' +
              '<p class="alan-hata" role="alert" hidden></p>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="modal-adres-mahalle">Mahalle</label>' +
              '<select id="modal-adres-mahalle" name="mahalleId" class="girdi secim-kutu">' + mahalleSecenekleri + '</select>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="modal-adres-acik">Açık adres</label>' +
              '<input id="modal-adres-acik" name="acikAdres" class="girdi" type="text" autocomplete="street-address" placeholder="Sokak, bina, daire…">' +
              '<p class="alan-hata" role="alert" hidden></p>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="modal-adres-tarif">Adres tarifi (isteğe bağlı)</label>' +
              '<input id="modal-adres-tarif" name="tarif" class="girdi" type="text" autocomplete="off" placeholder="Zil, kat, giriş…">' +
            '</div>' +
            '<div class="katman-dugmeler">' +
              '<button type="button" class="dugme dugme-ikincil" data-modal-adres-geri>Geri</button>' +
              '<button type="submit" class="dugme dugme-ana">Kaydet</button>' +
            '</div>' +
          '</form>'
        );
      }

      var ucretMetin = !hesap.uygun
        ? 'Teslimat yok'
        : (hesap.ucretsizMi ? 'Ücretsiz' : O.para(hesap.ucret));

      var ozetHtml = secili
        ? '<div class="teslimat-modal-ozet' + (hesap.uygun ? '' : ' teslimat-modal-ozet-uyari') + '">' +
            '<div class="teslimat-modal-yer">' +
              '<span class="teslimat-modal-adres">' + O.kacir(adresMetni(secili)) + '</span>' +
            '</div>' +
            '<span class="teslimat-modal-ucret">' + O.kacir(ucretMetin) + '</span>' +
          '</div>'
        : '';

      var listeHtml = adresler.map(function (a) {
        var seciliMi = a.id === seciliId;
        var uzak = a.km > enUzak;
        return (
          '<div class="adres-kart' + (seciliMi ? ' adres-kart-secili' : '') + '">' +
            '<button type="button" class="adres-kart-sec-dugme" data-modal-adres-sec="' + O.kacir(a.id) + '">' +
              '<span class="adres-kart-baslik">' +
                '<span>' + O.kacir(adresMetni(a)) + '</span>' +
                (seciliMi ? '<span class="adres-secili-rozet">Seçili</span>' : '') +
              '</span>' +
              (uzak ? '<span class="adres-kart-detay">Teslimat yok</span>' : '') +
              '<span class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(a)) + '</span>' +
            '</button>' +
          '</div>'
        );
      }).join('');

      var ekUcretlerHtml = acikEkler.length
        ? '<div class="ozet-ayirici"></div><div class="kademe-liste">' +
            acikEkler.map(function (e) {
              return '<div class="kademe-satir"><span>' + O.kacir(e.ad) + '</span><strong>' + O.kacir(O.para(e.tutar)) + '</strong></div>';
            }).join('') +
          '</div>'
        : '';

      return (
        ozetHtml +
        '<div class="alan-grup">' +
          '<span class="alan-etiket">Teslimat adresi seçin</span>' +
          listeHtml +
        '</div>' +
        '<button type="button" class="dugme dugme-ikincil" data-modal-adres-yeni>' +
          O.simge('arti', 'simge-16') + '<span>Yeni adres ekle</span>' +
        '</button>' +
        '<div class="ozet-ayirici"></div>' +
        '<div class="alan-grup">' +
          '<span class="alan-etiket">Teslimat ücretleri</span>' +
          O.teslimatKademeHtml(teslimatAyar) +
          ekUcretlerHtml +
        '</div>'
      );
    }

    O.pencereAc({
      baslik: formAcik ? 'Yeni adres ekle' : 'Teslimat adresi ve ücretleri',
      ortali: true,
      tetikleyici: ayar.tetikleyici,
      icerikHtml: icerikOlustur(),
      kapaninca: function (neden) {
        if (neden !== 'degisim' && rotaCoz(location.hash).ad === 'odeme') O.basisiBeklet(1000);
      },
      kur: function (el) {
        function yenile() {
          var baslikEl = el.querySelector('.katman-baslik');
          var govdeEl = el.querySelector('.katman-govde');
          baslikEl.textContent = formAcik ? 'Yeni adres ekle' : 'Teslimat adresi ve ücretleri';
          govdeEl.innerHTML = icerikOlustur();
          O.basisiBeklet();
          var odak = govdeEl.querySelector('[data-ilk-odak]');
          if (odak) odak.focus();
        }

        el.addEventListener('click', function (olay) {
          var secBtn = olay.target.closest('[data-modal-adres-sec]');
          if (secBtn) {
            var id = secBtn.getAttribute('data-modal-adres-sec');
            try {
              motor.adresSec(id);
              yenile();
            } catch (e) {
              O.bildirim(e.message || 'Adres seçilemedi.');
            }
            return;
          }
          if (olay.target.closest('[data-modal-adres-yeni]')) {
            formAcik = true;
            yenile();
            return;
          }
          if (olay.target.closest('[data-modal-adres-geri]')) {
            formAcik = false;
            yenile();
          }
        });

        el.addEventListener('submit', function (olay) {
          var form = olay.target.closest('[data-modal-adres-form]');
          if (!form) return;
          olay.preventDefault();

          var adGirdi = form.querySelector('#modal-adres-ad');
          var mahalleGirdi = form.querySelector('#modal-adres-mahalle');
          var acikGirdi = form.querySelector('#modal-adres-acik');
          var tarifGirdi = form.querySelector('#modal-adres-tarif');

          var ad = adGirdi.value.trim();
          var acikAdres = acikGirdi.value.trim();

          O.alanHatasiYaz(adGirdi, ad ? '' : 'Adres adı yazın.');
          O.alanHatasiYaz(acikGirdi, acikAdres ? '' : 'Açık adres yazın.');
          var ilkHatali = !ad ? adGirdi : (!acikAdres ? acikGirdi : null);

          if (ilkHatali) {
            ilkHatali.focus();
            return;
          }

          try {
            var yeni = motor.adresEkle({
              ad: ad,
              mahalleId: mahalleGirdi.value,
              acikAdres: acikAdres,
              tarif: tarifGirdi.value.trim(),
            });
            motor.adresSec(yeni.id);
            formAcik = false;
            yenile();
            O.bildirim('Adres eklendi ve seçildi.');
          } catch (e) {
            O.bildirim(e.message || 'Adres kaydedilemedi.');
          }
        });
      },
    });
  }

  // ==========================================================================
  // Ortak sepet satırları, yerinde güncelleme ve özet parçası (hem çekmece hem #/sepet)
  // ==========================================================================
  function sepetSorunHtml(k) {
    if (k.sorun === 'tukendi') {
      return (
        '<div class="sepet-uyari">' +
          '<span>Bu ürün tükendi.</span>' +
          '<button type="button" class="dugme-metin" data-islem="sepet-sil" data-urun-id="' + O.kacir(k.urunId) + '">Çıkar</button>' +
        '</div>'
      );
    }
    if (k.sorun === 'yayinda-degil') {
      return (
        '<div class="sepet-uyari">' +
          '<span>Bu ürün satışta değil.</span>' +
          '<button type="button" class="dugme-metin" data-islem="sepet-sil" data-urun-id="' + O.kacir(k.urunId) + '">Çıkar</button>' +
        '</div>'
      );
    }
    if (k.sorun === 'stok-az') {
      return (
        '<div class="sepet-uyari">' +
          '<span>Stokta ' + O.kacir(O.miktar(k.birim, k.stok)) + ' var.</span>' +
          '<button type="button" class="dugme-metin" data-islem="stok-duzelt" data-urun-id="' + O.kacir(k.urunId) + '" data-miktar="' + k.stok + '">' +
            O.kacir(O.miktar(k.birim, k.stok)) + ' yap' +
          '</button>' +
        '</div>'
      );
    }
    return '';
  }

  function sepetSatiriHtml(k) {
    var gorsel = motor.gorsel(k.urunId);
    var sorunHtml = sepetSorunHtml(k);
    var sorunImza = (k.sorun || '') + ':' + (k.stok || 0);

    return (
      '<article class="sepet-satir" data-sepet-kalem="' + O.kacir(k.urunId) + '">' +
        '<div class="sepet-satir-ust">' +
          '<a class="sepet-gorsel-bag" href="#/urun/' + encodeURIComponent(k.urunId) + '" data-cekmece-git>' +
            O.gorselHtml(gorsel, k.ad, { genislik: 120, yukseklik: 120, tembel: true, sinif: 'sepet-gorsel' }) +
          '</a>' +
          '<div class="sepet-bilgi">' +
            '<a class="sepet-ad" href="#/urun/' + encodeURIComponent(k.urunId) + '" data-cekmece-git>' + O.kacir(k.ad) + '</a>' +
            '<span class="sepet-birim-fiyat" data-sepet-birim>' + O.kacir(O.para(k.fiyat) + ' / ' + k.etiket) + '</span>' +
          '</div>' +
          '<button type="button" class="sepet-sil" data-islem="sepet-sil" data-urun-id="' + O.kacir(k.urunId) + '" ' +
            'aria-label="' + O.kacir(k.ad + ' sepetten çıkar') + '">' +
            O.simge('cop', 'simge-16') +
          '</button>' +
        '</div>' +
        '<div class="sepet-sorun-kutu" data-sepet-sorun data-sorun-imza="' + O.kacir(sorunImza) + '"' + (sorunHtml ? '' : ' hidden') + '>' +
          sorunHtml +
        '</div>' +
        '<div class="sepet-satir-alt">' +
          '<div class="sepet-ayar-kutu">' + O.miktarKontrolHtml(k, k.miktar, { acik: true }) + '</div>' +
          '<span class="sepet-satir-tutar" data-sepet-tutar>' + O.kacir(O.para(k.tutar)) + '</span>' +
        '</div>' +
      '</article>'
    );
  }

  function sepetSatiriElementiKur(k) {
    var kap = document.createElement('div');
    kap.innerHTML = sepetSatiriHtml(k);
    return kap.firstElementChild;
  }

  function sepetSatiriGuncelle(satirEl, k) {
    gorseliYenile(satirEl, '.sepet-gorsel', motor.gorsel(k.urunId));

    var birimEl = satirEl.querySelector('[data-sepet-birim]');
    if (birimEl) birimEl.textContent = O.para(k.fiyat) + ' / ' + k.etiket;

    var tutarEl = satirEl.querySelector('[data-sepet-tutar]');
    if (tutarEl) tutarEl.textContent = O.para(k.tutar);

    var etiket = O.miktar(k.birim, k.miktar);
    var degerBtn = satirEl.querySelector('.miktar-deger');
    if (degerBtn) {
      degerBtn.textContent = etiket;
      degerBtn.setAttribute('aria-label', k.ad + ' miktarını değiştir: ' + etiket);
    }
    var azaltBtn = satirEl.querySelector('[data-islem="azalt"]');
    if (azaltBtn) {
      azaltBtn.setAttribute('aria-label', k.miktar <= (k.adim || 1) ? k.ad + ' sepetten çıkar' : k.ad + ' azalt');
    }

    var sorunEl = satirEl.querySelector('[data-sepet-sorun]');
    if (sorunEl) {
      var yeniImza = (k.sorun || '') + ':' + (k.stok || 0);
      if (sorunEl.getAttribute('data-sorun-imza') !== yeniImza) {
        var sHtml = sepetSorunHtml(k);
        sorunEl.setAttribute('data-sorun-imza', yeniImza);
        sorunEl.innerHTML = sHtml;
        sorunEl.hidden = !sHtml;
      }
    }
  }

  function sepetSatiriSilmeIptal(satirEl) {
    if (satirEl._silZamanlayici) {
      clearTimeout(satirEl._silZamanlayici);
      satirEl._silZamanlayici = null;
    }
    satirEl.removeAttribute('data-siliniyor');
    satirEl.removeAttribute('aria-hidden');
    satirEl.classList.remove('sepet-satir-kapaniyor');
    satirEl.style.maxHeight = '';
    satirEl.style.overflow = '';
    var etkilesimler = satirEl.querySelectorAll('button, a');
    for (var i = 0; i < etkilesimler.length; i++) {
      etkilesimler[i].removeAttribute('tabindex');
    }
  }

  function sepetSatiriYumusakSil(satirEl, bitince) {
    if (!satirEl || !satirEl.parentNode) {
      if (bitince) bitince();
      return;
    }
    if (satirEl.getAttribute('data-siliniyor') === '1') return;

    satirEl.setAttribute('data-siliniyor', '1');
    satirEl.setAttribute('aria-hidden', 'true');
    var etkilesimler = satirEl.querySelectorAll('button, a');
    for (var i = 0; i < etkilesimler.length; i++) {
      etkilesimler[i].setAttribute('tabindex', '-1');
    }

    if (hareketAzaltMi()) {
      if (satirEl.parentNode) satirEl.parentNode.removeChild(satirEl);
      if (bitince) bitince();
      return;
    }

    satirEl.style.maxHeight = satirEl.offsetHeight + 'px';
    satirEl.style.overflow = 'hidden';
    void satirEl.offsetHeight;
    satirEl.classList.add('sepet-satir-kapaniyor');

    satirEl._silZamanlayici = setTimeout(function () {
      satirEl._silZamanlayici = null;
      if (satirEl.getAttribute('data-siliniyor') === '1' && satirEl.parentNode) {
        satirEl.parentNode.removeChild(satirEl);
      }
      if (bitince) bitince();
    }, 165);
  }

  function silmeSonrasiOdakBul(kapsayici, urunId, cekmecede) {
    if (!kapsayici) return null;
    var satirlar = Array.prototype.slice.call(
      kapsayici.querySelectorAll('[data-sepet-kalem]:not([data-siliniyor="1"])')
    );
    var idx = -1;
    for (var i = 0; i < satirlar.length; i++) {
      if (satirlar[i].getAttribute('data-sepet-kalem') === urunId) {
        idx = i;
        break;
      }
    }
    if (idx < 0) return null;

    var sonraki = satirlar[idx + 1] || null;
    if (sonraki) {
      var silBtn = sonraki.querySelector('[data-islem="sepet-sil"]');
      if (silBtn) return silBtn;
    }
    if (cekmecede) {
      return kapsayici.querySelector('[data-cekmece-kapat]');
    }
    var onceki = satirlar[idx - 1] || null;
    if (onceki) {
      var oncekiSil = onceki.querySelector('[data-islem="sepet-sil"]');
      if (oncekiSil) return oncekiSil;
    }
    return icerikEl;
  }

  function sepetListesiniYerindeGuncelle(listeEl, sepet, secenek) {
    var ayar = secenek;
    var mevcutSatirlar = Array.prototype.slice.call(listeEl.querySelectorAll('[data-sepet-kalem]'));
    var mevcutMap = Object.create(null);
    for (var i = 0; i < mevcutSatirlar.length; i++) {
      mevcutMap[mevcutSatirlar[i].getAttribute('data-sepet-kalem')] = mevcutSatirlar[i];
    }

    var yeniIdler = sepetHaritasi(sepet);

    function silmeTamamlandi() {
      if (!listeEl.querySelector('[data-sepet-kalem]') && !motor.sepet().adet && ayar.bosKalinca) {
        ayar.bosKalinca();
      }
    }

    // Silinen satırları 160 ms yumuşak kapat
    for (var k = 0; k < mevcutSatirlar.length; k++) {
      var eskiEl = mevcutSatirlar[k];
      var eskiId = eskiEl.getAttribute('data-sepet-kalem');
      if (yeniIdler[eskiId] || eskiEl.hasAttribute('data-siliniyor')) continue;
      if (eskiEl.contains(document.activeElement)) {
        var hedef = silmeSonrasiOdakBul(ayar.kapsayici, eskiId, ayar.cekmecede);
        if (hedef) hedef.focus();
      }
      sepetSatiriYumusakSil(eskiEl, silmeTamamlandi);
    }

    // Kalanları yerinde güncelle, yeni gelenleri sırasına ekle
    var oncekiNode = null;
    for (var m = 0; m < sepet.kalemler.length; m++) {
      var kalem = sepet.kalemler[m];
      var satir = mevcutMap[kalem.urunId];
      if (satir) {
        if (satir.getAttribute('data-siliniyor') === '1') {
          sepetSatiriSilmeIptal(satir);
        }
        sepetSatiriGuncelle(satir, kalem);
      } else {
        satir = sepetSatiriElementiKur(kalem);
        if (oncekiNode && oncekiNode.parentNode === listeEl) {
          listeEl.insertBefore(satir, oncekiNode.nextSibling);
        } else {
          listeEl.insertBefore(satir, listeEl.firstChild);
        }
      }
      oncekiNode = satir;
    }

    if (!sepet.adet && !mevcutSatirlar.length) silmeTamamlandi();
  }

  function sepetEngelMetni(sepet, teslimatAyar) {
    if (sepet.siparisVerilebilir) return '';
    if (sepet.araToplam < teslimatAyar.enAzTutar) {
      var eksik = teslimatAyar.enAzTutar - sepet.araToplam;
      return 'En az sipariş ' + O.para(teslimatAyar.enAzTutar) + '. ' + O.para(eksik) + ' daha ekleyin.';
    }
    return sepet.engel || 'Sipariş tamamlanamıyor.';
  }

  function sepetOzetSatirlariHtml(sepet, adres) {
    var teslimatEtiket = adres
      ? 'Teslimat (' + adres.mahalle + ', ' + O.km(adres.km) + ')'
      : 'Teslimat';

    var teslimatDeger = !sepet.teslimat.uygun
      ? '<span class="ozet-deger ozet-uyari">Teslimat yok</span>'
      : (sepet.teslimat.ucretsizMi
        ? '<span class="ozet-deger ozet-ucretsiz">Ücretsiz</span>'
        : '<span class="ozet-deger">' + O.kacir(O.para(sepet.teslimat.ucret)) + '</span>');

    var ekUcretHtml = sepet.teslimat.ekUcretler.map(function (ek) {
      return (
        '<div class="ozet-satir">' +
          '<span class="ozet-etiket">' + O.kacir(ek.ad) + '</span>' +
          '<span class="ozet-deger">' + O.kacir(O.para(ek.tutar)) + '</span>' +
        '</div>'
      );
    }).join('');

    var ucretsizNot = sepet.teslimat.ucretsizeKalan > 0
      ? '<p class="ozet-bilgi-not">Ücretsiz teslimat için ' + O.kacir(O.para(sepet.teslimat.ucretsizeKalan)) + ' daha ekleyin.</p>'
      : '';

    return (
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">Ara toplam</span>' +
        '<span class="ozet-deger">' + O.kacir(O.para(sepet.araToplam)) + '</span>' +
      '</div>' +
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">' + O.kacir(teslimatEtiket) + '</span>' +
        teslimatDeger +
      '</div>' +
      ucretsizNot +
      ekUcretHtml +
      '<div class="ozet-ayirici"></div>' +
      '<div class="ozet-satir ozet-toplam">' +
        '<span>Toplam</span>' +
        '<span>' + O.kacir(O.para(sepet.toplam)) + '</span>' +
      '</div>'
    );
  }

  // ==========================================================================
  // Sağdan açılan 420 px sepet paneli (bilgisayar)
  // ==========================================================================
  function odaklanabilirler(kok) {
    var secici = 'button, a[href], input, select, textarea, [tabindex]';
    return Array.prototype.slice.call(kok.querySelectorAll(secici)).filter(function (el) {
      return el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length;
    });
  }

  function cekmeceOdakDinleyici(olay) {
    if (!cekmeceKatman.contains(olay.target) && !document.querySelector('.katman-kapsayici')) {
      cekmeceKatman.querySelector('[data-cekmece-kapat]').focus({ preventScroll: true });
    }
  }

  function cekmeceArkaPlaniKapat() {
    var nitelik = 'inert' in HTMLElement.prototype ? 'inert' : 'aria-hidden';
    var arkaPlan = Array.prototype.filter.call(document.body.children, function (el) {
      return el !== cekmeceKatman && !el.hasAttribute(nitelik) && !el.hasAttribute('aria-live');
    });
    arkaPlan.forEach(function (el) { el.setAttribute(nitelik, nitelik === 'inert' ? '' : 'true'); });
    return function () {
      arkaPlan.forEach(function (el) { el.removeAttribute(nitelik); });
    };
  }

  function cekmeceTusDinleyici(olay) {
    if (!cekmeceKatman) return;
    // Üstte O.pencereAc (miktar ayarı, onay vb.) açıksa ona bırak
    if (document.querySelector('.katman-kapsayici')) return;

    if (olay.key === 'Escape') {
      olay.preventDefault();
      sepetCekmeceKapat('esc');
      return;
    }
    if (olay.key === 'Tab') {
      var liste = odaklanabilirler(cekmeceKatman);
      if (!liste.length) return;
      var indeks = liste.indexOf(document.activeElement);
      var sonraki = indeks < 0 ? (olay.shiftKey ? liste.length - 1 : 0)
        : (indeks + (olay.shiftKey ? -1 : 1) + liste.length) % liste.length;
      olay.preventDefault();
      liste[sonraki].focus();
    }
  }

  function sepetCekmeceKapat(neden, sonra) {
    if (!cekmeceKatman) {
      if (typeof sonra === 'function') sonra();
      return;
    }
    O.basisiBeklet();
    document.removeEventListener('keydown', cekmeceTusDinleyici);
    document.removeEventListener('focusin', cekmeceOdakDinleyici);
    var bildirim = cekmeceKatman.querySelector('.bildirim-yuva');
    if (bildirim) document.body.appendChild(bildirim);
    if (cekmeceKatman.parentNode) {
      cekmeceKatman.parentNode.removeChild(cekmeceKatman);
    }
    cekmeceKatman = null;
    cekmeceArkaPlaniAc();
    cekmeceArkaPlaniAc = null;
    document.body.classList.remove('site-cekmeceli');

    var odak = cekmeceTetikleyici;
    cekmeceTetikleyici = null;
    var gecmisVar = cekmeceGecmisEklendi;
    cekmeceGecmisEklendi = false;
    cekmeceAktifId = 0;

    var tamamla = function () {
      if (neden !== 'rota' && neden !== 'git' && neden !== 'git-yerine') {
        if (odak && odak.isConnected && typeof odak.focus === 'function') {
          odak.focus({ preventScroll: true });
        }
      }
      if (typeof sonra === 'function') sonra();
    };

    var gecmisGeriAl = gecmisVar &&
      neden !== 'popstate' &&
      neden !== 'rota' &&
      neden !== 'git-yerine';

    if (!gecmisGeriAl) {
      tamamla();
      return;
    }

    var bitti = false;
    var zamanlayici = null;
    var bitirTemizleme = function () {
      if (bitti) return;
      bitti = true;
      if (zamanlayici) {
        clearTimeout(zamanlayici);
        zamanlayici = null;
      }
      if (cekmeceBekleyenPopstate === bitirTemizleme) {
        cekmeceBekleyenPopstate = null;
      }
      tamamla();
    };

    cekmeceBekleyenPopstate = bitirTemizleme;
    zamanlayici = setTimeout(bitirTemizleme, 300);
    try {
      history.back();
    } catch (e) {
      bitirTemizleme();
    }
  }

  function sepetCekmeceBosHtml() {
    return (
      '<div class="bos-ekran">' +
        O.simge('sepet', 'simge-24') +
        '<h3 class="bos-ekran-baslik">Sepetiniz boş</h3>' +
        '<p class="bos-ekran-metin">Alışverişe başlamak için ürün ekleyin.</p>' +
        '<button type="button" class="dugme dugme-ana" data-cekmece-kapat>Ürünlere dön</button>' +
      '</div>'
    );
  }

  function sepetCekmeceAltHtml(sepet, adres, teslimatAyar) {
    var engel = sepetEngelMetni(sepet, teslimatAyar);
    return (
      sepetOzetSatirlariHtml(sepet, adres) +
      (engel ? '<p class="ozet-engel">' + O.kacir(engel) + '</p>' : '') +
      (sepet.siparisVerilebilir
        ? '<a class="dugme dugme-ana dugme-ana-iki" href="#/odeme" data-cekmece-git>' +
            '<span>Siparişi tamamla</span>' +
            '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
          '</a>'
        : '<button type="button" class="dugme dugme-ana dugme-ana-iki" disabled>' +
            '<span>Siparişi tamamla</span>' +
            '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
          '</button>') +
      '<a class="sepet-cekmece-alt-bag" href="#/sepet" data-cekmece-git>Sepeti tam sayfada aç</a>'
    );
  }

  function sepetCekmeceIcerikCiz() {
    if (!cekmeceKatman) return;
    var sepet = motor.sepet();
    var adres = motor.seciliAdres();
    var teslimatAyar = motor.durum().teslimat;

    if (!sepet.adet && cekmeceKatman.contains(document.activeElement) &&
        document.activeElement.closest('[data-cekmece-alt], [data-cekmece-temizle]')) {
      cekmeceKatman.querySelector('[data-cekmece-kapat]').focus({ preventScroll: true });
    }
    var sayiEl = cekmeceKatman.querySelector('[data-cekmece-sayi]');
    if (sayiEl) {
      sayiEl.hidden = !sepet.adet;
      sayiEl.textContent = sepet.adet > 0 ? '(' + sepet.adet + ' ürün)' : '';
    }

    var temizleBtn = cekmeceKatman.querySelector('[data-cekmece-temizle]');
    if (temizleBtn) temizleBtn.hidden = !sepet.adet;

    var govdeEl = cekmeceKatman.querySelector('[data-cekmece-govde]');
    var altElKutu = cekmeceKatman.querySelector('[data-cekmece-alt]');
    if (!govdeEl || !altElKutu) return;

    var listeEl = govdeEl.querySelector('.sepet-liste');

    if (listeEl) {
      sepetListesiniYerindeGuncelle(listeEl, sepet, {
        kapsayici: cekmeceKatman,
        cekmecede: true,
        bosKalinca: function () {
          if (govdeEl.isConnected) govdeEl.innerHTML = sepetCekmeceBosHtml();
        },
      });
    } else if (sepet.adet) {
      govdeEl.innerHTML = '<div class="sepet-liste">' + sepet.kalemler.map(sepetSatiriHtml).join('') + '</div>';
    } else {
      govdeEl.innerHTML = sepetCekmeceBosHtml();
    }

    if (!sepet.adet) {
      altElKutu.hidden = true;
      altElKutu.innerHTML = '';
      return;
    }

    altElKutu.hidden = false;
    var altHtml = sepetCekmeceAltHtml(sepet, adres, teslimatAyar);
    if (altElKutu.innerHTML !== altHtml) {
      var odakBag = altElKutu.contains(document.activeElement) && document.activeElement.getAttribute('href');
      altElKutu.innerHTML = altHtml;
      if (odakBag) {
        var hedef = altElKutu.querySelector('[href="' + odakBag + '"]') || cekmeceKatman.querySelector('[data-cekmece-kapat]');
        hedef.focus({ preventScroll: true });
      }
    }
  }

  function sepetCekmeceAc(tetikleyici) {
    if (cekmeceBekleyenPopstate || eskiKatmanTemizleniyor) return;
    if (cekmeceKatman) {
      sepetCekmeceIcerikCiz();
      return;
    }
    cekmeceTetikleyici = tetikleyici || document.activeElement;
    cekmeceKatman = document.createElement('div');
    cekmeceKatman.className = 'sepet-cekmece-katman';
    cekmeceKatman.innerHTML =
      '<aside class="sepet-cekmece" role="dialog" aria-modal="true" aria-labelledby="sepet-cekmece-baslik">' +
        '<div class="sepet-cekmece-ust">' +
          '<div class="sepet-cekmece-baslik-kutu">' +
            '<h2 id="sepet-cekmece-baslik" class="sepet-cekmece-baslik">Sepet</h2>' +
            '<span class="sepet-cekmece-sayi" data-cekmece-sayi hidden></span>' +
          '</div>' +
          '<div class="sepet-cekmece-ust-sag">' +
            '<button type="button" class="dugme-metin" data-islem="sepet-bosalt" data-cekmece-temizle hidden>Temizle</button>' +
            '<button type="button" class="katman-kapat" data-cekmece-kapat aria-label="Sepeti kapat">' +
              O.simge('kapat') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="sepet-cekmece-govde" data-cekmece-govde></div>' +
        '<div class="sepet-cekmece-alt" data-cekmece-alt hidden></div>' +
      '</aside>';

    document.body.appendChild(cekmeceKatman);
    O.basisiBeklet();
    document.body.classList.add('site-cekmeceli');

    cekmeceAktifId = gecmisOturumu + '-' + (++cekmeceSayac);
    cekmeceGecmisEklendi = false;
    try {
      history.pushState({ siteCekmece: cekmeceAktifId }, '', location.href);
      cekmeceGecmisEklendi = true;
    } catch (e) {
      cekmeceGecmisEklendi = false;
    }

    sepetCekmeceIcerikCiz();

    cekmeceKatman.addEventListener('click', function (olay) {
      if (olay.target === cekmeceKatman || olay.target.closest('[data-cekmece-kapat]')) {
        sepetCekmeceKapat('kullanici');
        return;
      }
      var gitBag = olay.target.closest('[data-cekmece-git]');
      if (gitBag) {
        if (olay.metaKey || olay.ctrlKey || olay.shiftKey || olay.altKey || olay.button !== 0) {
          return;
        }
        olay.preventDefault();
        var hedefHref = gitBag.getAttribute('href') || '';
        var mevcutHash = location.hash || '#/';
        if (hedefHref && hedefHref !== mevcutHash) {
          if (cekmeceGecmisEklendi) {
            sepetCekmeceKapat('git-yerine');
            location.replace(hedefHref);
          } else {
            sepetCekmeceKapat('git', function () {
              location.hash = hedefHref;
            });
          }
        } else {
          sepetCekmeceKapat('kullanici');
        }
        return;
      }
      islemTiklamaYonet(olay);
    });

    document.addEventListener('keydown', cekmeceTusDinleyici);
    cekmeceKatman.querySelector('[data-cekmece-kapat]').focus({ preventScroll: true });
    cekmeceArkaPlaniAc = cekmeceArkaPlaniKapat();
    document.addEventListener('focusin', cekmeceOdakDinleyici);
  }

  // ==========================================================================
  // Sayfa görünümleri
  // ==========================================================================

  function rafHtml(baslikId, baslik, kategoriId) {
    return '<section class="raf-bolum" aria-labelledby="' + baslikId + '" hidden>' +
      '<div class="raf-ust">' +
        '<h2 id="' + baslikId + '" class="raf-baslik">' + O.kacir(baslik) + '</h2>' +
        (kategoriId ? '<a class="raf-tumu" href="#/kategori/' + encodeURIComponent(kategoriId) + '">Tümünü gör ' + O.simge('ileri', 'simge-16') + '</a>' : '') +
      '</div>' +
      '<div class="site-urun-izgara raf-izgara"></div>' +
    '</section>';
  }

  // 1. Ana sayfa (#/)
  function cizAna() {
    document.title = 'Ana sayfa - Üçler Center';

    icerikEl.innerHTML =
      '<h1 class="sr-only">Üçler Center ana sayfa</h1>' +
      '<a class="aktif-siparis-serit" data-ana-aktif hidden>' +
        '<span class="aktif-siparis-sol"><span class="aktif-siparis-kod"></span><span data-ana-siparis-durum></span></span>' +
        '<span class="aktif-siparis-sag">Siparişi gör ' + O.simge('ileri', 'simge-16') + '</span>' +
      '</a>' +
      '<div class="bant-izgara">' +
        '<section class="hero-bant hero-bant-turuncu" aria-labelledby="bant-sebze-baslik">' +
          '<img class="hero-bant-gorsel" src="img/bant-1.webp" alt="" width="1800" height="1013" fetchpriority="high">' +
          '<h2 id="bant-sebze-baslik" class="hero-bant-baslik">Haftanın sebze ve meyvesi</h2>' +
          '<a class="hero-bant-dugme" href="#/kategori/meyve-sebze">Ürünlere bak</a>' +
        '</section>' +

        '<section class="hero-bant hero-bant-yesil" aria-labelledby="bant-kahvalti-baslik">' +
          '<img class="hero-bant-gorsel" src="img/bant-2.webp" alt="" width="1800" height="1013" fetchpriority="high">' +
          '<h2 id="bant-kahvalti-baslik" class="hero-bant-baslik">Kahvaltılıklar</h2>' +
          '<a class="hero-bant-dugme" href="#/kategori/kahvaltilik">Ürünlere bak</a>' +
        '</section>' +
      '</div>' +

      ANA_RAFLAR.map(function (raf) { return rafHtml('raf-' + raf.id, raf.baslik, raf.id); }).join('') +

      '<section class="teslimat-bant" aria-labelledby="teslimat-bant-baslik">' +
        '<img class="teslimat-bant-gorsel" src="img/bant-3.webp" alt="" width="1800" height="1013" loading="lazy">' +
        '<div class="teslimat-bant-ic">' +
          '<h2 id="teslimat-bant-baslik" class="teslimat-bant-baslik">Mahallenize teslimat</h2>' +
          '<p class="teslimat-bant-metin"></p>' +
          '<button type="button" class="dugme teslimat-bant-dugme" data-islem="teslimat-ac">Teslimat ücretine bak</button>' +
        '</div>' +
      '</section>';
  }

  // 2. Kategori sayfası (#/kategori/<id>)
  function cizKategori(id) {
    var kategoriler = motor.kategoriler();
    var oneCikanlarMi = id === 'one-cikanlar';
    var kategori = oneCikanlarMi
      ? { id: 'one-cikanlar', ad: 'Öne çıkanlar' }
      : kategoriler.find(function (k) { return k.id === id; });

    if (!kategori) {
      cizBulunamadi('Bu kategori bulunamadı.');
      return;
    }

    document.title = kategori.ad + ' - Üçler Center';
    icerikEl.innerHTML =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">' + O.kacir(kategori.ad) + '</span>' +
      '</nav>' +

      '<div class="liste-ust">' +
        '<div class="liste-baslik-kutu">' +
          '<h1 class="sayfa-baslik">' + O.kacir(kategori.ad) + '</h1>' +
          '<span class="liste-sayi"></span>' +
        '</div>' +
        '<div class="liste-kontroller">' +
          '<label class="stok-filtre-etiket">' +
            '<input type="checkbox" class="stok-filtre-kutu" data-islem="stok-filtre"' + (yalnizStokta ? ' checked' : '') + '>' +
            '<span>Yalnız stokta olanlar</span>' +
          '</label>' +
          '<label class="sr-only" for="site-siralama">Sıralama</label>' +
          '<select id="site-siralama" class="siralama-secim" data-islem="sirala">' +
            '<option value="onerilen"' + (listeSiralama === 'onerilen' ? ' selected' : '') + '>Önerilen</option>' +
            '<option value="fiyat-artan"' + (listeSiralama === 'fiyat-artan' ? ' selected' : '') + '>Ucuzdan pahalıya</option>' +
            '<option value="fiyat-azalan"' + (listeSiralama === 'fiyat-azalan' ? ' selected' : '') + '>Pahalıdan ucuza</option>' +
            '<option value="ad"' + (listeSiralama === 'ad' ? ' selected' : '') + '>Ada göre (A-Z)</option>' +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div data-liste-sonuc></div>';
  }

  // 3. Arama sonuç sayfası (#/ara?q=)
  function cizAra(sorgu) {
    var temiz = String(sorgu || '').trim();
    document.title = (temiz ? '“' + temiz + '” araması' : 'Ürün ara') + ' - Üçler Center';

    var girdi = document.getElementById('site-ara-girdi');
    var temizleBtn = ustEl.querySelector('[data-islem="ara-temizle"]');
    if (girdi && document.activeElement !== girdi) {
      girdi.value = temiz;
    }
    if (temizleBtn) temizleBtn.hidden = !temiz;

    if (!temiz) {
      var kategoriler = motor.kategoriler();
      icerikEl.innerHTML =
        '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
          '<a href="#/">Ana sayfa</a>' +
          '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
          '<span class="ekmek-mevcut">Arama</span>' +
        '</nav>' +
        '<div class="liste-ust">' +
          '<h1 class="sayfa-baslik">Ürün ara</h1>' +
        '</div>' +
        '<div class="bos-ekran">' +
          '<h2 class="bos-ekran-baslik">Aramak istediğiniz ürünü yazın</h2>' +
          '<p class="bos-ekran-metin">Yukarıdaki arama kutusuna ürün veya kategori adı yazabilirsiniz.</p>' +
          '<a class="dugme dugme-ana" href="#/kategori/' + encodeURIComponent(kategoriler[0].id) + '">' + O.kacir(kategoriler[0].ad) + ' ürünlerine bak</a>' +
        '</div>';
      return;
    }

    icerikEl.innerHTML =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">Arama</span>' +
      '</nav>' +

      '<div class="liste-ust">' +
        '<div class="liste-baslik-kutu">' +
          '<h1 class="sayfa-baslik">“' + O.kacir(temiz) + '” sonuçları</h1>' +
          '<span class="liste-sayi"></span>' +
        '</div>' +
        '<div class="liste-kontroller">' +
          '<label class="stok-filtre-etiket">' +
            '<input type="checkbox" class="stok-filtre-kutu" data-islem="stok-filtre"' + (yalnizStokta ? ' checked' : '') + '>' +
            '<span>Yalnız stokta olanlar</span>' +
          '</label>' +
          '<label class="sr-only" for="site-siralama">Sıralama</label>' +
          '<select id="site-siralama" class="siralama-secim" data-islem="sirala">' +
            '<option value="onerilen"' + (listeSiralama === 'onerilen' ? ' selected' : '') + '>Önerilen</option>' +
            '<option value="fiyat-artan"' + (listeSiralama === 'fiyat-artan' ? ' selected' : '') + '>Ucuzdan pahalıya</option>' +
            '<option value="fiyat-azalan"' + (listeSiralama === 'fiyat-azalan' ? ' selected' : '') + '>Pahalıdan ucuza</option>' +
            '<option value="ad"' + (listeSiralama === 'ad' ? ' selected' : '') + '>Ada göre (A-Z)</option>' +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div data-liste-sonuc></div>';
  }

  // 4. Ürün detay sayfası (#/urun/<id>)
  function urunDetayIslemHtml(urun, sepette, seciliMiktar, tukendi) {
    if (tukendi) {
      return '<button type="button" class="dugme dugme-ana" disabled>Tükendi</button>';
    }
    if (sepette) {
      var azaltEtiket = sepette.miktar <= (urun.adim || 1) ? urun.ad + ' sepetten çıkar' : urun.ad + ' azalt';
      var miktarMetin = O.miktar(urun.birim, sepette.miktar);
      return (
        '<div class="miktar-ayar" data-miktar-kutu="' + O.kacir(urun.id) + '">' +
          '<button type="button" class="miktar-dugme" data-islem="azalt" data-urun-id="' + O.kacir(urun.id) + '" aria-label="' + O.kacir(azaltEtiket) + '">' + O.simge('eksi', 'simge-16') + '</button>' +
          '<button type="button" class="miktar-deger" data-islem="miktar-sec" data-urun-id="' + O.kacir(urun.id) + '" aria-label="Sepette ' + O.kacir(miktarMetin) + ', miktarı değiştir">Sepette ' + O.kacir(miktarMetin) + '</button>' +
          '<button type="button" class="miktar-dugme" data-islem="artir" data-urun-id="' + O.kacir(urun.id) + '" aria-label="' + O.kacir(urun.ad + ' artır') + '">' + O.simge('arti', 'simge-16') + '</button>' +
        '</div>' +
        '<button type="button" class="dugme dugme-ikincil" data-islem="sepet-ac">Sepete git</button>'
      );
    }
    var hesapTutar = urun.birim === 'kg'
      ? Math.round(urun.fiyat * seciliMiktar / 1000)
      : urun.fiyat * seciliMiktar;
    return (
      '<button type="button" class="dugme dugme-ana dugme-ana-iki" data-islem="urun-ekle" data-urun-id="' + O.kacir(urun.id) + '">' +
        '<span>Sepete ekle</span>' +
        '<span class="dugme-ana-tutar" data-urun-ekle-tutar>' + O.kacir(O.para(hesapTutar)) + '</span>' +
      '</button>'
    );
  }

  function urunDetayTeslimatMetinHtml(teslimatHesap, adres) {
    var teslimatBaslik = !teslimatHesap.uygun
      ? '<span class="urun-detay-teslimat-ucret urun-detay-teslimat-yok">Bu adrese teslimat yapılamıyor</span>'
      : (teslimatHesap.ucretsizMi
        ? '<span class="urun-detay-teslimat-ucret urun-detay-teslimat-ucretsiz">Ücretsiz teslimat</span>'
        : '<span class="urun-detay-teslimat-ucret">Teslimat ücreti: ' + O.kacir(O.para(teslimatHesap.ucret)) + '</span>');

    var teslimatAlt = adres
      ? '<span class="urun-detay-teslimat-adres">' + O.kacir(adresMetni(adres)) + '</span>'
      : '<span class="urun-detay-teslimat-adres">Teslimat adresi seçilmedi</span>';

    return teslimatBaslik + teslimatAlt;
  }

  function baskaMiktarGuncelle(dugme, urun, miktar) {
    var baska = !KILO_HAZIRLAR.some(function (hazir) { return hazir.deger === miktar; });
    var metin = O.miktar(urun.birim, miktar);
    dugme.classList.toggle('gramaj-dugme-secili', baska);
    dugme.textContent = baska ? metin : 'Başka miktar';
    if (baska) dugme.setAttribute('aria-label', metin + ' seçili, başka miktar yaz');
    else dugme.removeAttribute('aria-label');
  }

  function urunSayfasiYerindeGuncelle(id, sepet) {
    var kok = icerikEl.querySelector('[data-urun-detay="' + CSS.escape(id) + '"]');
    if (!kok) return false;
    var urun = motor.urun(id);
    if (!urun) return false;

    var harita = sepetHaritasi(sepet);
    var sepette = harita[urun.id];
    var tukendi = urun.stok === 0 || !urun.yayinda;

    var seciliMiktar = sepette ? sepette.miktar : (urunSeciliMiktar[urun.id] || urun.ilk);

    gorseliYenile(kok, '.urun-detay-gorsel', motor.gorsel(urun.id));

    var fiyatEl = kok.querySelector('[data-urun-detay-fiyat]');
    if (fiyatEl) {
      fiyatEl.innerHTML = O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'buyuk' });
    }

    var uyariEl = kok.querySelector('[data-urun-detay-uyari]');
    if (uyariEl) {
      var uyariMetin = !urun.yayinda
        ? 'Bu ürün şu an satışta değil.'
        : (urun.stok === 0 ? 'Bu ürün şu an tükendi.' : '');
      uyariEl.textContent = uyariMetin;
      uyariEl.hidden = !uyariMetin;
    }

    var gramajKutu = kok.querySelector('[data-urun-gramaj-kutu]');
    if (gramajKutu) {
      gramajKutu.hidden = tukendi;
      var gramajlar = gramajKutu.querySelectorAll('[data-islem="urun-gramaj"]');
      for (var i = 0; i < gramajlar.length; i++) {
        var gd = Number(gramajlar[i].getAttribute('data-miktar'));
        gramajlar[i].classList.toggle('gramaj-dugme-secili', gd === seciliMiktar);
      }
      baskaMiktarGuncelle(gramajKutu.querySelector('[data-islem="urun-baska-miktar"]'), urun, seciliMiktar);
    }

    var islemEl = kok.querySelector('[data-urun-detay-islem]');
    if (islemEl) {
      var mevcutDurum = islemEl.getAttribute('data-urun-islem-durum') || '';
      var yeniDurum = tukendi ? 'tukendi' : (sepette ? 'sepette' : 'ekle');
      var odakIslemde = islemEl.contains(document.activeElement);
      var aktifIslem = odakIslemde && document.activeElement.getAttribute('data-islem');

      if (mevcutDurum === 'sepette' && yeniDurum === 'sepette') {
        var miktarMetin = O.miktar(urun.birim, sepette.miktar);
        var azaltBtn = islemEl.querySelector('[data-islem="azalt"]');
        var degerBtn = islemEl.querySelector('[data-islem="miktar-sec"]');
        if (azaltBtn) {
          azaltBtn.setAttribute('aria-label', sepette.miktar <= (urun.adim || 1) ? urun.ad + ' sepetten çıkar' : urun.ad + ' azalt');
        }
        if (degerBtn) {
          degerBtn.textContent = 'Sepette ' + miktarMetin;
          degerBtn.setAttribute('aria-label', 'Sepette ' + miktarMetin + ', miktarı değiştir');
        }
      } else if (mevcutDurum === 'ekle' && yeniDurum === 'ekle') {
        var tutarEl = islemEl.querySelector('[data-urun-ekle-tutar]');
        if (tutarEl) {
          var hesapTutar = urun.birim === 'kg'
            ? Math.round(urun.fiyat * seciliMiktar / 1000)
            : urun.fiyat * seciliMiktar;
          tutarEl.textContent = O.para(hesapTutar);
        }
      } else {
        islemEl.setAttribute('data-urun-islem-durum', yeniDurum);
        islemEl.innerHTML = urunDetayIslemHtml(urun, sepette, seciliMiktar, tukendi);
        if (mevcutDurum === 'ekle' && yeniDurum === 'sepette') dokunusBeklet(islemEl);
        if (odakIslemde) {
          var hedefBtn = null;
          if (yeniDurum === 'sepette') {
            hedefBtn = islemEl.querySelector('[data-islem="artir"]') || islemEl.querySelector('[data-islem="miktar-sec"]');
          } else if (yeniDurum === 'ekle') {
            hedefBtn = islemEl.querySelector('[data-islem="urun-ekle"]');
          }
          if (hedefBtn && aktifIslem !== 'sepet-ac') {
            hedefBtn.focus({ preventScroll: true });
          }
        }
      }
    }

    var adres = motor.seciliAdres();
    var teslimatHesap = motor.teslimatHesapla({
      km: adres ? adres.km : null,
      araToplam: sepet.araToplam,
    });
    var teslimatEl = kok.querySelector('[data-urun-detay-teslimat]');
    if (teslimatEl) {
      teslimatEl.innerHTML = urunDetayTeslimatMetinHtml(teslimatHesap, adres);
    }

    return true;
  }

  function cizUrun(id, sepet) {
    var urun = motor.urun(id);
    if (!urun) {
      cizBulunamadi('Bu ürün bulunamadı.');
      return;
    }

    document.title = urun.ad + ' - Üçler Center';
    var kategoriler = motor.kategoriler();
    var kategori = kategoriler.find(function (k) { return k.id === urun.kategori; });
    var harita = sepetHaritasi(sepet);
    var sepette = harita[urun.id];
    var tukendi = urun.stok === 0 || !urun.yayinda;
    var gorsel = motor.gorsel(urun.id);
    var adres = motor.seciliAdres();
    var teslimatHesap = motor.teslimatHesapla({
      km: adres ? adres.km : null,
      araToplam: sepet.araToplam,
    });

    var seciliMiktar = sepette ? sepette.miktar : (urunSeciliMiktar[urun.id] || urun.ilk);

    var kiloSeciciHtml = '';
    if (urun.birim === 'kg') {
      kiloSeciciHtml =
        '<div class="gramaj-grup" data-urun-gramaj-kutu' + (tukendi ? ' hidden' : '') + '>' +
          '<span class="alan-etiket">Miktar seçin</span>' +
          '<div class="gramaj-secenekler" role="group" aria-label="Kilo seçenekleri">' +
            KILO_HAZIRLAR.map(function (h) {
              var secili = seciliMiktar === h.deger;
              return (
                '<button type="button" class="gramaj-dugme' + (secili ? ' gramaj-dugme-secili' : '') + '" ' +
                  'data-islem="urun-gramaj" data-urun-id="' + O.kacir(urun.id) + '" data-miktar="' + h.deger + '">' +
                  O.kacir(h.etiket) +
                '</button>'
              );
            }).join('') +
            '<button type="button" class="gramaj-dugme" data-islem="urun-baska-miktar" data-urun-id="' + O.kacir(urun.id) + '">' +
              'Başka miktar' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    var islemDurum = tukendi ? 'tukendi' : (sepette ? 'sepette' : 'ekle');
    var islemHtml = urunDetayIslemHtml(urun, sepette, seciliMiktar, tukendi);

    var uyariMetin = !urun.yayinda
      ? 'Bu ürün şu an satışta değil.'
      : (urun.stok === 0 ? 'Bu ürün şu an tükendi.' : '');

    var birimBilgiHtml = urun.birim === 'kg'
      ? '<p class="urun-detay-not">Tartılı ürün, kilo ile satılır.</p>'
      : '';

    icerikEl.innerHTML =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        (kategori
          ? '<a href="#/kategori/' + encodeURIComponent(kategori.id) + '">' + O.kacir(kategori.ad) + '</a>' +
            '<span class="ekmek-ayirici" aria-hidden="true">/</span>'
          : '') +
        '<span class="ekmek-mevcut">' + O.kacir(urun.ad) + '</span>' +
      '</nav>' +

      '<div class="urun-detay-kart" data-urun-detay="' + O.kacir(urun.id) + '">' +
        '<div class="urun-detay-gorsel-kutu">' +
          O.gorselHtml(gorsel, urun.ad, { genislik: 600, yukseklik: 600, tembel: false, sinif: 'urun-detay-gorsel' }) +
        '</div>' +
        '<div class="urun-detay-bilgi">' +
          '<h1 class="sayfa-baslik">' + O.kacir(urun.ad) + '</h1>' +
          '<div data-urun-detay-fiyat>' + O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'buyuk' }) + '</div>' +
          birimBilgiHtml +
          '<div class="uyari-kutu" data-urun-detay-uyari' + (uyariMetin ? '' : ' hidden') + '>' + O.kacir(uyariMetin) + '</div>' +
          kiloSeciciHtml +
          '<div class="urun-detay-islem" data-urun-detay-islem data-urun-islem-durum="' + islemDurum + '">' + islemHtml + '</div>' +
          '<div class="urun-detay-teslimat">' +
            '<div class="urun-detay-teslimat-sol">' +
              O.simge('kamyon') +
              '<div class="urun-detay-teslimat-metin" data-urun-detay-teslimat>' +
                urunDetayTeslimatMetinHtml(teslimatHesap, adres) +
              '</div>' +
            '</div>' +
            '<button type="button" class="dugme-metin" data-islem="teslimat-ac">Adresi değiştir</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      rafHtml('benzer-baslik', 'Aynı kategoriden', kategori && kategori.id);

    var baskaBtn = icerikEl.querySelector('[data-islem="urun-baska-miktar"]');
    if (baskaBtn) baskaMiktarGuncelle(baskaBtn, urun, seciliMiktar);
  }

  // 5. Sepet sayfası (#/sepet — telefon ve bilgisayarda çalışır)
  function sepetSayfasiOzetKutuHtml(sepet, adres, teslimatAyar) {
    var engel = sepetEngelMetni(sepet, teslimatAyar);
    return (
      '<h2 class="bilgi-kutu-baslik">Sipariş özeti</h2>' +
      sepetOzetSatirlariHtml(sepet, adres) +
      '<button type="button" class="dugme-metin sepet-ozet-adres" data-islem="teslimat-ac">Teslimat adresi ve ücretleri</button>' +
      (engel ? '<p class="ozet-engel ozet-islem-masaustu">' + O.kacir(engel) + '</p>' : '') +
      (sepet.siparisVerilebilir
        ? '<a class="dugme dugme-ana dugme-ana-iki ozet-islem-masaustu" href="#/odeme">' +
            '<span>Siparişi tamamla</span>' +
            '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
          '</a>'
        : '<button type="button" class="dugme dugme-ana dugme-ana-iki ozet-islem-masaustu" disabled>' +
            '<span>Siparişi tamamla</span>' +
            '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
          '</button>')
    );
  }

  function sepetSayfasiYerindeGuncelle(sepet) {
    var kok = icerikEl.querySelector('[data-sepet-ekran]');
    if (!kok) return false;
    var listeEl = kok.querySelector('.sepet-liste');
    var ozetKutu = kok.querySelector('[data-sepet-ozet-kutu]');
    if (!listeEl || !ozetKutu) return false;

    var sayiEl = icerikEl.querySelector('[data-sepet-sayi]');
    if (sayiEl) {
      sayiEl.hidden = !sepet.adet;
      sayiEl.textContent = sepet.adet > 0 ? sepet.adet + ' ürün' : '';
    }
    var temizleBtn = icerikEl.querySelector('[data-sepet-temizle-btn]');
    if (temizleBtn) temizleBtn.hidden = !sepet.adet;

    sepetListesiniYerindeGuncelle(listeEl, sepet, {
      kapsayici: icerikEl,
      cekmecede: false,
      bosKalinca: function () {
        if (listeEl.isConnected) cizSepet(motor.sepet());
      },
    });
    if (!sepet.adet) return true;

    var adres = motor.seciliAdres();
    var teslimatAyar = motor.durum().teslimat;
    ozetKutu.innerHTML = sepetSayfasiOzetKutuHtml(sepet, adres, teslimatAyar);
    return true;
  }

  function cizSepet(sepet) {
    document.title = 'Sepet - Üçler Center';
    var bildirim = icerikEl.querySelector('.bildirim-yuva');
    if (bildirim) document.body.appendChild(bildirim);
    var adres = motor.seciliAdres();
    var teslimatAyar = motor.durum().teslimat;

    var ustHtml =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">Sepet</span>' +
      '</nav>' +
      '<div class="liste-ust">' +
        '<div class="liste-baslik-kutu">' +
          '<h1 class="sayfa-baslik">Sepet</h1>' +
          '<span class="liste-sayi" data-sepet-sayi' + (sepet.adet > 0 ? '' : ' hidden') + '>' +
            (sepet.adet > 0 ? sepet.adet + ' ürün' : '') +
          '</span>' +
        '</div>' +
        '<button type="button" class="dugme dugme-ikincil" data-islem="sepet-bosalt" data-sepet-temizle-btn' +
          (sepet.adet > 0 ? '' : ' hidden') + '>Sepeti temizle</button>' +
      '</div>';

    if (!sepet.adet) {
      icerikEl.innerHTML =
        ustHtml +
        '<div class="bos-ekran">' +
          O.simge('sepet', 'simge-24') +
          '<h2 class="bos-ekran-baslik">Sepetiniz boş</h2>' +
          '<p class="bos-ekran-metin">Alışverişe başlamak için ürün ekleyin.</p>' +
          '<a class="dugme dugme-ana" href="#/">Alışverişe başla</a>' +
        '</div>';
      if (bildirim) icerikEl.querySelector('.bos-ekran').before(bildirim);
      return;
    }

    icerikEl.innerHTML =
      ustHtml +
      '<div class="iki-sutun" data-sepet-ekran="1">' +
        '<div class="iki-sutun-sol">' +
          '<div class="sepet-liste">' + sepet.kalemler.map(sepetSatiriHtml).join('') + '</div>' +
        '</div>' +
        '<aside class="iki-sutun-sag" aria-label="Sepet özeti">' +
          '<div class="ozet-kutu" data-sepet-ozet-kutu>' +
            sepetSayfasiOzetKutuHtml(sepet, adres, teslimatAyar) +
          '</div>' +
        '</aside>' +
      '</div>';
    if (bildirim) icerikEl.querySelector('.sepet-liste').before(bildirim);
  }

  // 6. Ödeme / Sipariş onayı (#/odeme)
  function odemeAdresListeHtml(adresler, seciliId, enUzak) {
    return adresler.map(function (a) {
      var seciliMi = a.id === seciliId;
      var uzak = a.km > enUzak;
      return (
        '<label class="adres-radyo-satir' + (seciliMi ? ' adres-radyo-satir-secili' : '') + '" data-odeme-adres-id="' + O.kacir(a.id) + '">' +
          '<input class="adres-radyo-girdi" type="radio" name="odeme-adres" value="' + O.kacir(a.id) + '" ' +
            'data-islem="odeme-adres-sec"' + (seciliMi ? ' checked' : '') + '>' +
          '<span class="adres-radyo-icerik">' +
            '<span class="adres-radyo-baslik">' +
              '<span data-odeme-adres-meta>' + O.kacir(adresMetni(a)) + (uzak ? ' (teslimat yok)' : '') + '</span>' +
            '</span>' +
            '<span class="adres-radyo-detay">' + O.kacir(O.acikAdresMetni(a)) + '</span>' +
          '</span>' +
        '</label>'
      );
    }).join('');
  }

  function odemeYeniAdresFormHtml(enUzak) {
    var seciliMahalle = odemeYeniAdresTaslak.mahalleId || (veri.mahalleler[0] ? veri.mahalleler[0].id : '');
    var mahalleSecenekleri = veri.mahalleler.map(function (m) {
      var uyari = m.km > enUzak ? ' (teslimat yok)' : '';
      var secili = m.id === seciliMahalle ? ' selected' : '';
      return '<option value="' + O.kacir(m.id) + '"' + secili + '>' + O.kacir(m.ad + ' (' + O.km(m.km) + ')' + uyari) + '</option>';
    }).join('');

    return (
      '<form class="adres-yeni-form adres-form" data-odeme-adres-form novalidate>' +
        '<div class="adres-yeni-form-satir">' +
          '<div class="alan-grup">' +
            '<label class="alan-etiket" for="odeme-adres-ad">Adres adı</label>' +
            '<input id="odeme-adres-ad" name="ad" class="girdi" type="text" autocomplete="off" placeholder="Ev, İş, Annem…" value="' + O.kacir(odemeYeniAdresTaslak.ad) + '">' +
            '<p class="alan-hata" role="alert" hidden></p>' +
          '</div>' +
          '<div class="alan-grup">' +
            '<label class="alan-etiket" for="odeme-adres-mahalle">Mahalle</label>' +
            '<select id="odeme-adres-mahalle" name="mahalleId" class="girdi secim-kutu">' + mahalleSecenekleri + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="alan-grup">' +
          '<label class="alan-etiket" for="odeme-adres-acik">Açık adres</label>' +
          '<input id="odeme-adres-acik" name="acikAdres" class="girdi" type="text" autocomplete="street-address" placeholder="Sokak, bina, daire…" value="' + O.kacir(odemeYeniAdresTaslak.acikAdres) + '">' +
          '<p class="alan-hata" role="alert" hidden></p>' +
        '</div>' +
        '<div class="alan-grup">' +
          '<label class="alan-etiket" for="odeme-adres-tarif">Adres tarifi (isteğe bağlı)</label>' +
          '<input id="odeme-adres-tarif" name="tarif" class="girdi" type="text" autocomplete="off" placeholder="Zil, kat, giriş…" value="' + O.kacir(odemeYeniAdresTaslak.tarif) + '">' +
        '</div>' +
        '<div class="katman-dugmeler">' +
          '<button type="button" class="dugme dugme-ikincil" data-islem="odeme-yeni-adres-kapat">Vazgeç</button>' +
          '<button type="submit" class="dugme dugme-ana">Adresi kaydet</button>' +
        '</div>' +
      '</form>'
    );
  }

  function odemeOzetKutuHtml(sepet, secili, teslimatAyar) {
    var kalemlerHtml = sepet.kalemler.map(function (k) {
      return (
        '<div class="odeme-kalem">' +
          '<span class="odeme-kalem-ad">' + O.kacir(k.ad) + ' <span class="odeme-kalem-miktar">(' + O.kacir(O.miktar(k.birim, k.miktar)) + ')</span></span>' +
          '<span class="odeme-kalem-tutar">' + O.kacir(O.para(k.tutar)) + '</span>' +
        '</div>'
      );
    }).join('');
    var engel = sepetEngelMetni(sepet, teslimatAyar);
    return (
      '<h2 class="bilgi-kutu-baslik">Sipariş özeti (' + sepet.adet + ' ürün)</h2>' +
      '<div class="odeme-kalem-liste">' + kalemlerHtml + '</div>' +
      '<div class="ozet-ayirici"></div>' +
      sepetOzetSatirlariHtml(sepet, secili) +
      (engel ? '<p class="ozet-engel ozet-islem-masaustu">' + O.kacir(engel) + '</p>' : '') +
      '<button type="button" class="dugme dugme-ana dugme-ana-iki ozet-islem-masaustu" data-islem="siparis-ver"' +
        (odemeSuruyor || !sepet.siparisVerilebilir ? ' disabled' : '') +
        (odemeSuruyor ? ' aria-busy="true"' : '') + '>' +
        '<span>' + (odemeSuruyor ? 'Sipariş veriliyor…' : 'Siparişi ver') + '</span>' +
        '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
      '</button>'
    );
  }

  function odemeSayfasiYerindeGuncelle(sepet) {
    if (!sepet.adet) return false;
    var kok = icerikEl.querySelector('[data-odeme-ekran]');
    if (!kok) return false;

    var durum = motor.durum();
    var teslimatAyar = durum.teslimat;
    var adresler = motor.adresler();
    var secili = motor.seciliAdres();
    var seciliId = secili ? secili.id : null;
    var enUzak = teslimatAyar.kademeler[teslimatAyar.kademeler.length - 1].kmUst;

    // Adres radyo listesi: aynı kimlikler varsa yerinde güncelle, liste değiştiyse odak koruyarak yenile
    var radyoListe = kok.querySelector('[data-odeme-adres-liste]');
    if (radyoListe) {
      var mevcutEtiketler = radyoListe.querySelectorAll('[data-odeme-adres-id]');
      var ayniListe = mevcutEtiketler.length === adresler.length;
      if (ayniListe) {
        for (var i = 0; i < adresler.length; i++) {
          if (mevcutEtiketler[i].getAttribute('data-odeme-adres-id') !== adresler[i].id) {
            ayniListe = false;
            break;
          }
        }
      }
      if (ayniListe) {
        for (var j = 0; j < adresler.length; j++) {
          var a = adresler[j];
          var satir = mevcutEtiketler[j];
          var seciliMi = a.id === seciliId;
          var uzak = a.km > enUzak;
          satir.classList.toggle('adres-radyo-satir-secili', seciliMi);
          var girdi = satir.querySelector('input[type="radio"]');
          if (girdi && girdi.checked !== seciliMi) girdi.checked = seciliMi;
          var metaEl = satir.querySelector('[data-odeme-adres-meta]');
          if (metaEl) {
            metaEl.textContent = adresMetni(a) + (uzak ? ' (teslimat yok)' : '');
          }
        }
      } else {
        var odakRadyoVal = radyoListe.contains(document.activeElement) ? document.activeElement.value : null;
        radyoListe.innerHTML = odemeAdresListeHtml(adresler, seciliId, enUzak);
        if (odakRadyoVal) {
          var yeniRadyo = radyoListe.querySelector('input[value="' + CSS.escape(odakRadyoVal) + '"]');
          if (yeniRadyo) try { yeniRadyo.focus(); } catch (e) {}
        }
      }
    }

    var yeniAcBtn = kok.querySelector('[data-odeme-yeni-adres-ac-btn]');
    if (yeniAcBtn) yeniAcBtn.hidden = odemeYeniAdresAcik;

    var uzakUyariEl = kok.querySelector('[data-odeme-uzak-uyari]');
    if (uzakUyariEl) {
      if (!sepet.teslimat.uygun) {
        uzakUyariEl.textContent = (sepet.teslimat.neden || 'Bu adrese teslimat yapılamıyor.') + ' Başka bir adres seçin.';
        uzakUyariEl.hidden = false;
      } else {
        uzakUyariEl.textContent = '';
        uzakUyariEl.hidden = true;
      }
    }

    // Yeni adres formu açıksa DOKUNMA (yalnız aç/kapa geçişinde çiz)
    var formKutu = kok.querySelector('[data-odeme-yeni-adres-kutu]');
    if (formKutu) {
      var formVar = Boolean(formKutu.querySelector('[data-odeme-adres-form]'));
      if (odemeYeniAdresAcik && !formVar) {
        formKutu.innerHTML = odemeYeniAdresFormHtml(enUzak);
        formKutu.hidden = false;
      } else if (!odemeYeniAdresAcik && formVar) {
        formKutu.innerHTML = '';
        formKutu.hidden = true;
      } else if (odemeYeniAdresAcik && formVar) {
        // Sadece mahalle seçeneklerinin "(teslimat yok)" metnini güncelle, seçili değeri koru
        var mahSel = formKutu.querySelector('#odeme-adres-mahalle');
        if (mahSel) {
          var opts = mahSel.options;
          for (var m = 0; m < veri.mahalleler.length && m < opts.length; m++) {
            var mh = veri.mahalleler[m];
            var metin = mh.ad + ' (' + O.km(mh.km) + ')' + (mh.km > enUzak ? ' (teslimat yok)' : '');
            if (opts[m].textContent !== metin) opts[m].textContent = metin;
          }
        }
      }
    }

    // Not alanına DOKUNMA (odak, imleç ve yazı olduğu gibi kalır)

    var ozetKutu = kok.querySelector('[data-odeme-ozet-kutu]');
    if (ozetKutu) {
      ozetKutu.innerHTML = odemeOzetKutuHtml(sepet, secili, teslimatAyar);
    }

    return true;
  }

  function cizOdeme(sepet) {
    document.title = 'Sipariş onayı - Üçler Center';
    var durum = motor.durum();
    var teslimatAyar = durum.teslimat;
    var adresler = motor.adresler();
    var secili = motor.seciliAdres();
    var seciliId = secili ? secili.id : null;
    var enUzak = teslimatAyar.kademeler[teslimatAyar.kademeler.length - 1].kmUst;

    var ustHtml =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<a href="#/sepet">Sepet</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">Ödeme</span>' +
      '</nav>' +
      '<div class="liste-ust">' +
        '<h1 class="sayfa-baslik">Sipariş onayı</h1>' +
      '</div>';

    if (!sepet.adet) {
      icerikEl.innerHTML =
        ustHtml +
        '<div class="bos-ekran">' +
          '<h2 class="bos-ekran-baslik">Sepetiniz boş</h2>' +
          '<p class="bos-ekran-metin">Sipariş vermek için önce sepete ürün ekleyin.</p>' +
          '<a class="dugme dugme-ana" href="#/">Alışverişe başla</a>' +
        '</div>';
      return;
    }

    var radyoHtml = odemeAdresListeHtml(adresler, seciliId, enUzak);
    var uzakUyariMetin = !sepet.teslimat.uygun
      ? (sepet.teslimat.neden || 'Bu adrese teslimat yapılamıyor.') + ' Başka bir adres seçin.'
      : '';

    icerikEl.innerHTML =
      ustHtml +
      '<div class="iki-sutun" data-odeme-ekran="1">' +
        '<div class="iki-sutun-sol">' +
          '<section class="bilgi-kutu" aria-labelledby="odeme-adres-baslik">' +
            '<div class="bilgi-kutu-ust">' +
              '<h2 id="odeme-adres-baslik" class="bilgi-kutu-baslik">Teslimat adresi</h2>' +
              '<button type="button" class="dugme-metin" data-islem="odeme-yeni-adres-ac" data-odeme-yeni-adres-ac-btn' +
                (odemeYeniAdresAcik ? ' hidden' : '') + '>Yeni adres</button>' +
            '</div>' +
            '<div class="adres-radyo-liste" role="radiogroup" aria-labelledby="odeme-adres-baslik" data-odeme-adres-liste>' + radyoHtml + '</div>' +
            '<div class="uyari-kutu" data-odeme-uzak-uyari' + (uzakUyariMetin ? '' : ' hidden') + '>' + O.kacir(uzakUyariMetin) + '</div>' +
            '<div data-odeme-yeni-adres-kutu' + (odemeYeniAdresAcik ? '' : ' hidden') + '>' +
              (odemeYeniAdresAcik ? odemeYeniAdresFormHtml(enUzak) : '') +
            '</div>' +
          '</section>' +

          '<section class="bilgi-kutu" aria-labelledby="odeme-not-baslik">' +
            '<label id="odeme-not-baslik" class="bilgi-kutu-baslik" for="odeme-not">Sipariş notu (isteğe bağlı)</label>' +
            '<textarea id="odeme-not" class="girdi" name="not" rows="3" maxlength="200" placeholder="Kapıda zili çalmayın, domatesler sert olsun…">' + O.kacir(odemeNotu) + '</textarea>' +
          '</section>' +

          '<section class="bilgi-kutu" aria-labelledby="odeme-yontem-baslik">' +
            '<h2 id="odeme-yontem-baslik" class="bilgi-kutu-baslik">Ödeme</h2>' +
            '<div class="odeme-kart-satir">' +
              O.simge('kart', 'simge-22') +
              '<div class="odeme-kart-metin">' +
                '<span class="odeme-kart-baslik">Kartla ödeme</span>' +
                '<p class="odeme-kart-aciklama">Gerçek sitede bankanın güvenli ödeme sayfası açılır. Bu örnekte kart bilgisi istenmez.</p>' +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="iki-sutun-sag" aria-label="Sipariş özeti">' +
          '<div class="ozet-kutu" data-odeme-ozet-kutu>' +
            odemeOzetKutuHtml(sepet, secili, teslimatAyar) +
          '</div>' +
        '</aside>' +
      '</div>';
  }

  // 7. Sipariş detayı ve canlı takip (#/siparis/<kod>)
  function siparisIslemDugmesiHtml(siparis) {
    if (siparis.benim && siparis.durum === 'yeni') {
      return (
        '<button type="button" class="dugme dugme-uyari-cizgi" data-islem="siparis-iptal" data-kod="' + O.kacir(siparis.kod) + '">' +
          'Siparişi iptal et' +
        '</button>'
      );
    }
    if (siparis.durum === 'teslim' || siparis.durum === 'iptal') {
      return (
        '<button type="button" class="dugme dugme-ana" data-islem="tekrar-siparis" data-kod="' + O.kacir(siparis.kod) + '"' +
          (tekrarSuruyor ? ' disabled' : '') + '>' +
          'Tekrar sipariş ver' +
        '</button>'
      );
    }
    return '';
  }

  function siparisSayfasiYerindeGuncelle(kod) {
    var kok = icerikEl.querySelector('[data-siparis-detay="' + CSS.escape(kod) + '"]');
    if (!kok) return false;
    var kutularEl = kok.querySelector('.site-takip-kutular');
    var siparis = benimSiparisim(kod);
    if (!siparis || !kutularEl || siparis.durum === 'iptal') return false;

    izlenenSiparisDurum = { kod: siparis.kod, durum: siparis.durum };
    var baslik = siparisBaslikMetni(siparis.durum);
    document.title = siparis.kod + ' - ' + baslik + ' - Üçler Center';

    var baslikEl = kok.querySelector('.siparis-durum-baslik');
    if (baslikEl) baslikEl.textContent = baslik;

    var etiketEl = kok.querySelector('[data-siparis-durum-etiket]');
    if (etiketEl) {
      etiketEl.className = 'durum-etiket durum-' + siparis.durum;
      etiketEl.textContent = O.durumMetni(siparis.durum);
    }

    var ipucuEl = kok.querySelector('[data-site-takip-ipucu]');
    if (ipucuEl) ipucuEl.hidden = siparis.durum !== 'yeni';

    for (var i = 0; i < TAKIP_ADIMLARI.length; i++) {
      var adim = TAKIP_ADIMLARI[i];
      var kutuEl = kutularEl.querySelector('[data-site-takip-adim="' + adim.anahtar + '"]');
      if (!kutuEl) continue;
      var durumSinif = takipAdimDurumu(siparis.durum, adim.anahtar);
      kutuEl.classList.toggle('site-takip-kutu-bitti', durumSinif === 'bitti');
      kutuEl.classList.toggle('site-takip-kutu-etkin', durumSinif === 'etkin');
      kutuEl.classList.toggle('site-takip-kutu-bekleyen', durumSinif === 'bekleyen');
      if (durumSinif === 'etkin') kutuEl.setAttribute('aria-current', 'step');
      else kutuEl.removeAttribute('aria-current');

      var onayEl = kutuEl.querySelector('.site-takip-onay');
      if (onayEl) onayEl.hidden = durumSinif !== 'bitti';

      var saatEl = kutuEl.querySelector('[data-site-takip-saat]');
      var zaman = siparis.zamanlar[adim.anahtar];
      if (saatEl) saatEl.textContent = zaman ? O.saat(zaman) : '';
    }

    var islemEl = kok.querySelector('[data-siparis-islem]');
    if (islemEl) {
      var html = siparisIslemDugmesiHtml(siparis);
      if (islemEl.innerHTML !== html) islemEl.innerHTML = html;
      islemEl.hidden = !html;
    }

    return true;
  }

  function cizSiparis(kod) {
    var siparis = benimSiparisim(kod);
    if (!siparis) {
      izlenenSiparisDurum = { kod: null, durum: null };
      cizBulunamadi('Bu sipariş bulunamadı.');
      return;
    }

    izlenenSiparisDurum = { kod: siparis.kod, durum: siparis.durum };
    var baslik = siparisBaslikMetni(siparis.durum);
    document.title = siparis.kod + ' - ' + baslik + ' - Üçler Center';

    var takipHtml = '';
    if (siparis.durum === 'iptal') {
      takipHtml =
        '<div class="site-takip-iptal-kutu" role="status">' +
          '<span class="site-takip-iptal-sol">' +
            '<span class="site-takip-iptal-simge" aria-hidden="true">' + O.simge('kapat', 'simge-16') + '</span>' +
            '<span class="site-takip-iptal-metin">' +
              '<strong>' + O.kacir(O.durumMetni('iptal')) + '</strong>' +
              (siparis.iptalNedeni ? '<span class="site-takip-iptal-neden">' + O.kacir(siparis.iptalNedeni) + '</span>' : '') +
            '</span>' +
          '</span>' +
          '<span class="site-takip-iptal-saat">' + O.kacir(O.saat(siparis.zamanlar.iptal)) + '</span>' +
        '</div>';
    } else {
      takipHtml =
        '<ol class="site-takip-kutular" aria-label="Sipariş aşamaları">' +
          TAKIP_ADIMLARI.map(function (adim) {
            var durumSinif = takipAdimDurumu(siparis.durum, adim.anahtar);
            var zaman = siparis.zamanlar[adim.anahtar];
            var bittiMi = durumSinif === 'bitti';
            var etkinMi = durumSinif === 'etkin';
            return (
              '<li class="site-takip-kutu site-takip-kutu-' + durumSinif + '" data-site-takip-adim="' + adim.anahtar + '"' +
                (etkinMi ? ' aria-current="step"' : '') + '>' +
                '<span class="site-takip-onay" aria-hidden="true"' + (bittiMi ? '' : ' hidden') + '>' + O.simge('onay', 'simge-16') + '</span>' +
                '<span class="site-takip-simge" aria-hidden="true">' + O.simge(adim.simge, 'simge-36') + '</span>' +
                '<span class="site-takip-ad">' + O.kacir(adim.ad) + '</span>' +
                '<span class="site-takip-saat" data-site-takip-saat>' + (zaman ? O.kacir(O.saat(zaman)) : '') + '</span>' +
              '</li>'
            );
          }).join('') +
        '</ol>';
    }

    var ekUcretHtml = (siparis.ekUcretler || []).map(function (ek) {
      return (
        '<div class="ozet-satir">' +
          '<span class="ozet-etiket">' + O.kacir(ek.ad) + '</span>' +
          '<span class="ozet-deger">' + O.kacir(O.para(ek.tutar)) + '</span>' +
        '</div>'
      );
    }).join('');

    var islemDugmesi = siparisIslemDugmesiHtml(siparis);

    icerikEl.innerHTML =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<a href="#/siparislerim">Siparişlerim</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">' + O.kacir(siparis.kod) + '</span>' +
      '</nav>' +

      '<div class="iki-sutun" data-siparis-detay="' + O.kacir(siparis.kod) + '">' +
        '<div class="iki-sutun-sol">' +
          '<section class="bilgi-kutu site-takip-kart">' +
            '<div class="bilgi-kutu-ust">' +
              '<span class="siparis-kart-kod">' + O.kacir(siparis.kod) + '</span>' +
              '<span class="durum-etiket durum-' + O.kacir(siparis.durum) + '" data-siparis-durum-etiket>' + O.kacir(O.durumMetni(siparis.durum)) + '</span>' +
            '</div>' +
            '<div class="site-takip-baslik-grup">' +
              '<h1 class="siparis-durum-baslik">' + O.kacir(baslik) + '</h1>' +
              (siparis.durum !== 'iptal'
                ? '<p class="siparis-durum-ipucu" data-site-takip-ipucu' + (siparis.durum === 'yeni' ? '' : ' hidden') + '>Market hazırlamaya başlayınca burada görünür.</p>'
                : '') +
              '<p class="siparis-durum-alt">' + O.kacir(O.tarihSaat(siparis.zamanlar.yeni)) + '</p>' +
            '</div>' +
            takipHtml +
          '</section>' +

          '<section class="bilgi-kutu" aria-labelledby="sip-urunler-baslik">' +
            '<h2 id="sip-urunler-baslik" class="bilgi-kutu-baslik">Ürünler (' + siparis.kalemler.length + ')</h2>' +
            '<div>' +
              siparis.kalemler.map(function (k) {
                return (
                  '<div class="siparis-kalem-satir">' +
                    O.gorselHtml(motor.gorsel(k.urunId), k.ad, { genislik: 96, yukseklik: 96, tembel: true, sinif: 'siparis-kalem-gorsel' }) +
                    '<div class="siparis-kalem-bilgi">' +
                      '<a class="siparis-kalem-ad" href="#/urun/' + encodeURIComponent(k.urunId) + '">' + O.kacir(k.ad) + '</a>' +
                      '<div class="siparis-kalem-miktar">' + O.kacir(O.miktar(k.birim, k.miktar)) + '</div>' +
                    '</div>' +
                    '<span class="siparis-kalem-tutar">' + O.kacir(O.para(k.tutar)) + '</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="iki-sutun-sag">' +
          '<section class="bilgi-kutu" aria-labelledby="sip-adres-baslik">' +
            '<h2 id="sip-adres-baslik" class="bilgi-kutu-baslik">Teslimat adresi</h2>' +
            '<p class="siparis-adres-baslik">' + O.kacir(adresMetni(siparis.adres)) + '</p>' +
            '<p class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(siparis.adres)) + '</p>' +
            (siparis.not ? '<p class="adres-kart-detay">Not: ' + O.kacir(siparis.not) + '</p>' : '') +
          '</section>' +

          '<section class="ozet-kutu" aria-label="Tutar dökümü">' +
            '<div class="ozet-satir">' +
              '<span class="ozet-etiket">Ara toplam</span>' +
              '<span class="ozet-deger">' + O.kacir(O.para(siparis.araToplam)) + '</span>' +
            '</div>' +
            '<div class="ozet-satir">' +
              '<span class="ozet-etiket">Teslimat</span>' +
              '<span class="ozet-deger">' + (siparis.teslimatUcreti === 0 ? 'Ücretsiz' : O.kacir(O.para(siparis.teslimatUcreti))) + '</span>' +
            '</div>' +
            ekUcretHtml +
            '<div class="ozet-ayirici"></div>' +
            '<div class="ozet-satir">' +
              '<span class="ozet-toplam">Toplam</span>' +
              O.fiyatHtml(siparis.toplam, { boy: 'buyuk' }) +
            '</div>' +
            '<div data-siparis-islem' + (islemDugmesi ? '' : ' hidden') + '>' + islemDugmesi + '</div>' +
          '</section>' +
        '</aside>' +
      '</div>';
  }

  // 8. Siparişlerim (#/siparislerim)
  function cizSiparislerim(rotaDegisti) {
    document.title = 'Siparişlerim - Üçler Center';
    var siparisler = motor.siparisler({ kimin: 'ben' });

    if (!rotaDegisti) {
      var kartlar = icerikEl.querySelectorAll('.siparis-kart');
      if (kartlar.length === siparisler.length && siparisler.every(function (s, i) {
        return kartlar[i].getAttribute('href') === '#/siparis/' + encodeURIComponent(s.kod);
      })) {
        siparisler.forEach(function (s, i) {
          var etiket = kartlar[i].querySelector('.durum-etiket');
          etiket.className = 'durum-etiket durum-' + s.durum;
          etiket.textContent = O.durumMetni(s.durum);
          var resimler = kartlar[i].querySelectorAll('.siparis-kucuk-gorsel');
          s.kalemler.slice(0, 5).forEach(function (kalem, j) {
            var src = motor.gorsel(kalem.urunId);
            if (resimler[j] && resimler[j].getAttribute('src') !== src) resimler[j].setAttribute('src', src);
          });
        });
        return;
      }
    }
    var ustHtml =
      '<nav class="ekmek-kirintisi" aria-label="Konum yolu">' +
        '<a href="#/">Ana sayfa</a>' +
        '<span class="ekmek-ayirici" aria-hidden="true">/</span>' +
        '<span class="ekmek-mevcut">Siparişlerim</span>' +
      '</nav>' +
      '<div class="liste-ust">' +
        '<div class="liste-baslik-kutu">' +
          '<h1 class="sayfa-baslik">Siparişlerim</h1>' +
          (siparisler.length ? '<span class="liste-sayi">' + siparisler.length + ' sipariş</span>' : '') +
        '</div>' +
      '</div>';

    if (!siparisler.length) {
      icerikEl.innerHTML =
        ustHtml +
        '<div class="bos-ekran">' +
          O.simge('siparisler', 'simge-24') +
          '<h2 class="bos-ekran-baslik">Henüz siparişiniz yok</h2>' +
          '<p class="bos-ekran-metin">Verdiğiniz siparişleri buradan takip edebilirsiniz.</p>' +
          '<a class="dugme dugme-ana" href="#/">Alışverişe başla</a>' +
        '</div>';
      return;
    }

    icerikEl.innerHTML =
      ustHtml +
      '<div class="siparisler-izgara">' +
        siparisler.map(function (s) {
          var gorunenler = s.kalemler.slice(0, 5);
          var fazla = s.kalemler.length - gorunenler.length;
          return (
            '<a class="siparis-kart" href="#/siparis/' + encodeURIComponent(s.kod) + '">' +
              '<div class="siparis-kart-ust">' +
                '<span class="siparis-kart-kod">' + O.kacir(s.kod) + '</span>' +
                '<span class="durum-etiket durum-' + O.kacir(s.durum) + '">' + O.kacir(O.durumMetni(s.durum)) + '</span>' +
              '</div>' +
              '<div class="siparis-kart-meta">' +
                '<span>' + O.kacir(O.tarihSaat(s.zamanlar.yeni)) + ', ' + s.kalemler.length + ' ürün</span>' +
                '<span class="siparis-kart-tutar">' + O.kacir(O.para(s.toplam)) + '</span>' +
              '</div>' +
              '<div class="siparis-gorsel-sira">' +
                gorunenler.map(function (k) {
                  return O.gorselHtml(motor.gorsel(k.urunId), k.ad, {
                    genislik: 88,
                    yukseklik: 88,
                    tembel: true,
                    sinif: 'siparis-kucuk-gorsel',
                  });
                }).join('') +
                (fazla > 0 ? '<span class="siparis-kucuk-fazla">+' + fazla + '</span>' : '') +
              '</div>' +
            '</a>'
          );
        }).join('') +
      '</div>';
  }

  // Olmayan adres
  function cizBulunamadi(aciklama) {
    document.title = 'Sayfa bulunamadı - Üçler Center';
    icerikEl.innerHTML =
      '<div class="bos-ekran">' +
        '<h1 class="bos-ekran-baslik">' + O.kacir(aciklama || 'Aradığınız sayfa bulunamadı.') + '</h1>' +
        '<p class="bos-ekran-metin">Bağlantı değişmiş veya ürün kaldırılmış olabilir.</p>' +
        '<a class="dugme dugme-ana" href="#/">Ana sayfaya dön</a>' +
      '</div>';
  }

  // ==========================================================================
  // Ana çizim ve yerinde güncelleme
  // ==========================================================================
  function kenarSutunuGerekliMi(rotaAd) {
    return rotaAd === 'ana' || rotaAd === 'kategori' || rotaAd === 'ara' || rotaAd === 'urun';
  }

  function kartIslemGuncelle(el, urun, kalem) {
    var kart = el.closest('[data-urun-kart]');
    var miktarVardi = Boolean(el.querySelector('.miktar-ayar'));
    var tukendi = urun.stok === 0 || !urun.yayinda;
    kart.classList.toggle('urun-kart-tukendi', tukendi);
    kart.classList.toggle('urun-kart-sepette', Boolean(kalem) && kalem.miktar > 0 && !tukendi);
    if (miktarVardi && !kalem) dokunusBeklet(kart);
    var html = O.urunKartiIslemHtml(urun, kalem);
    if (el.innerHTML === html) return;
    var odak = el.contains(document.activeElement) && document.activeElement.getAttribute('data-islem');
    el.innerHTML = html;
    if (odak) {
      var hedef = el.querySelector('[data-islem="' + odak + '"]') || el.querySelector('[data-islem="ekle"]');
      if (hedef) hedef.focus({ preventScroll: true });
    }
  }

  function urunKartlariniYerindeGuncelle(izgara, urunler, harita, erkenYukle) {
    var kartlar = new Map();
    Array.prototype.forEach.call(izgara.children, function (kart) {
      kartlar.set(kart.getAttribute('data-urun-kart'), kart);
    });
    var urunIdleri = new Set(urunler.map(function (urun) { return urun.id; }));
    kartlar.forEach(function (kart, id) {
      if (!urunIdleri.has(id)) kart.remove();
    });
    urunler.forEach(function (urun, indeks) {
      var kart = kartlar.get(urun.id);
      if (!kart) {
        var taslak = document.createElement('template');
        taslak.innerHTML = O.urunKarti(urun, harita[urun.id], { tembel: !erkenYukle || indeks >= 6 });
        kart = taslak.content.firstElementChild;
      }
      var siradaki = izgara.children[indeks] || null;
      if (kart !== siradaki) {
        var odak = kart.contains(document.activeElement) ? document.activeElement : null;
        izgara.insertBefore(kart, siradaki);
        if (odak) odak.focus({ preventScroll: true });
      }
      gorseliYenile(kart, '.urun-kart-gorsel', urun.gorsel || 'img/urun/' + urun.id + '.webp');
      var fiyat = kart.querySelector('.urun-kart-fiyat');
      var fiyatHtml = O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'orta' });
      if (fiyat.innerHTML !== fiyatHtml) fiyat.innerHTML = fiyatHtml;
      kartIslemGuncelle(kart.querySelector('.urun-kart-islem'), urun, harita[urun.id]);
    });
  }

  function rafGuncelle(baslikId, urunler, harita, erkenYukle) {
    var raf = document.getElementById(baslikId).closest('.raf-bolum');
    raf.hidden = !urunler.length;
    urunKartlariniYerindeGuncelle(raf.querySelector('.raf-izgara'), urunler.slice(0, 6), harita, erkenYukle);
  }

  function katalogGuncelle(rota, sepet) {
    var harita = sepetHaritasi(sepet);
    if (rota.ad === 'ana') {
      var aktif = aktifBenimSiparisim();
      var bag = icerikEl.querySelector('[data-ana-aktif]');
      bag.hidden = !aktif;
      if (aktif) {
        bag.href = '#/siparis/' + encodeURIComponent(aktif.kod);
        bag.querySelector('.aktif-siparis-kod').textContent = aktif.kod;
        bag.querySelector('[data-ana-siparis-durum]').textContent = siparisBaslikMetni(aktif.durum);
      }
      var teslimat = motor.durum().teslimat;
      icerikEl.querySelector('.teslimat-bant-metin').textContent = teslimatBantCumlesi(teslimat);
      ANA_RAFLAR.forEach(function (raf, indeks) {
        var urunler = raf.id === 'one-cikanlar'
          ? motor.urunler().filter(function (urun) { return urun.oneCikan; })
          : motor.urunler({ kategori: raf.id });
        rafGuncelle('raf-' + raf.id, urunler, harita, indeks === 0);
      });
      return;
    }

    if (rota.ad === 'urun') {
      var urun = motor.urun(rota.id);
      if (urun) {
        var benzerler = motor.urunler({ kategori: urun.kategori }).filter(function (u) { return u.id !== urun.id; });
        rafGuncelle('benzer-baslik', benzerler, harita, false);
      }
      return;
    }

    var sonuc = icerikEl.querySelector('[data-liste-sonuc]');
    if (!sonuc) return;
    var arama = rota.ad === 'ara';
    var oneCikanlar = rota.id === 'one-cikanlar';
    var secenek = {
      kategori: oneCikanlar ? undefined : rota.id,
      arama: arama ? rota.q.trim() : undefined,
      siralama: listeSiralama,
      stokta: yalnizStokta,
    };
    var liste = motor.urunler(secenek);
    if (oneCikanlar) liste = liste.filter(function (u) { return u.oneCikan; });
    icerikEl.querySelector('.liste-sayi').textContent = liste.length + ' ürün';
    var izgara = sonuc.querySelector('.site-urun-izgara');
    if (liste.length) {
      if (!izgara) {
        sonuc.innerHTML = '<div class="site-urun-izgara"></div>';
        izgara = sonuc.firstElementChild;
      }
      urunKartlariniYerindeGuncelle(izgara, liste, harita, true);
      return;
    }

    var filtreBos = yalnizStokta && (!arama || motor.urunler({ arama: secenek.arama }).length > 0);
    var icerik;
    if (filtreBos) {
      icerik = '<h2 class="bos-ekran-baslik">' + (arama ? 'Stokta olan sonuç yok' : 'Gösterilecek ürün yok') + '</h2>' +
        '<p class="bos-ekran-metin">Stok filtresini kaldırarak tüm ürünleri görebilirsiniz.</p>' +
        '<button type="button" class="dugme dugme-ana" data-islem="filtre-sifirla">Tüm ürünleri göster</button>';
    } else if (arama) {
      icerik = '<h2 class="bos-ekran-baslik">“' + O.kacir(secenek.arama) + '” bulunamadı</h2>' +
        '<p class="bos-ekran-metin">Başka bir sözcük deneyin veya kategorilere göz atın.</p>' +
        '<a class="dugme dugme-ana" href="#/">Ana sayfaya dön</a>';
    } else {
      icerik = '<h2 class="bos-ekran-baslik">Bu kategoride şu an ürün yok.</h2>' +
        '<a class="dugme dugme-ana" href="#/">Tüm kategoriler</a>';
    }
    var html = '<div class="bos-ekran">' + icerik + '</div>';
    if (sonuc.innerHTML !== html) sonuc.innerHTML = html;
  }

  function odagiEkranaTasi() {
    var baslik = icerikEl.querySelector('h1') || icerikEl;
    baslik.tabIndex = -1;
    baslik.focus({ preventScroll: true });
  }

  function rotaKaydiniAl() {
    var kayit = history.state && history.state.siteRota;
    if (kayit || eskiKatmanTemizleniyor) return kayit;
    kayit = gecmisOturumu + '-' + (++rotaSayac);
    history.replaceState({ siteRota: kayit }, '');
    return kayit;
  }

  function ciz(secenek) {
    var ayar = secenek || {};
    var rota = rotaCoz(location.hash);
    var sepet = motor.sepet();
    var rotaDegisti = rota.ham !== sonRota;
    var tekrardanSepete = rotaDegisti && tekrarSuruyor && rota.ad === 'sepet';
    var cubukGizliydi = mobilCubukEl.hidden;

    if (rotaDegisti) {
      // Eski ekranın bildirimi yeni ekrana taşınmaz; gezinmeyle birlikte verilen kalır
      if (!bildirimTasinsin) O.bildirimKapat();
      bildirimTasinsin = false;
      if (rota.ad === 'odeme') O.basisiBeklet(1000);
      if (sonRotaKaydi) kaydirmaKonumlari[sonRotaKaydi] = globalThis.scrollY || 0;
      yalnizStokta = false;
      tekrarSuruyor = false;
      var bildirim = icerikEl.querySelector('.bildirim-yuva');
      if (bildirim) document.body.appendChild(bildirim);
    }
    sepet.kalemler.forEach(function (kalem) { delete urunSeciliMiktar[kalem.urunId]; });

    if (rota.ad !== 'siparis') {
      izlenenSiparisDurum = { kod: null, durum: null };
    }
    if (rota.ad !== 'odeme') {
      odemeYeniAdresAcik = false;
      odemeYeniAdresTaslak = {};
    }
    if (rota.ad !== 'ara') {
      var araGirdi = document.getElementById('site-ara-girdi');
      var araTemizle = ustEl.querySelector('[data-islem="ara-temizle"]');
      if (araGirdi && document.activeElement !== araGirdi && araGirdi.value) {
        araGirdi.value = '';
        if (araTemizle) araTemizle.hidden = true;
      }
    }

    var kenarVar = kenarSutunuGerekliMi(rota.ad);
    kabukEl.classList.toggle('site-kabuk-tek', !kenarVar);

    if (kenarVar) {
      var etkinKat = rota.ad === 'kategori' ? rota.id : (rota.ad === 'urun' ? (motor.urun(rota.id) || {}).kategori : '');
      kategoriSutunuCiz(etkinKat || '');
    }

    baslikGuncelle(sepet, rota);

    var yerinde = false;
    if (!rotaDegisti) {
      if (rota.ad === 'ana' || rota.ad === 'kategori' || rota.ad === 'ara') yerinde = true;
      else if (rota.ad === 'urun') yerinde = urunSayfasiYerindeGuncelle(rota.id, sepet);
      else if (rota.ad === 'sepet') yerinde = sepetSayfasiYerindeGuncelle(sepet);
      else if (rota.ad === 'odeme') yerinde = odemeSayfasiYerindeGuncelle(sepet);
      else if (rota.ad === 'siparis') yerinde = siparisSayfasiYerindeGuncelle(rota.kod);
    }

    if (!yerinde) {
      if (rota.ad === 'ana') cizAna();
      else if (rota.ad === 'kategori') cizKategori(rota.id);
      else if (rota.ad === 'ara') cizAra(rota.q);
      else if (rota.ad === 'urun') cizUrun(rota.id, sepet);
      else if (rota.ad === 'sepet') cizSepet(sepet);
      else if (rota.ad === 'odeme') cizOdeme(sepet);
      else if (rota.ad === 'siparis') cizSiparis(rota.kod);
      else if (rota.ad === 'siparislerim') cizSiparislerim(rotaDegisti);
      else cizBulunamadi('Aradığınız sayfa bulunamadı.');
    }
    if (kenarVar) katalogGuncelle(rota, sepet);
    mobilKlavyeDurumGuncelle();

    if (cekmeceKatman) {
      if (rotaDegisti) {
        sepetCekmeceKapat('rota');
      } else {
        sepetCekmeceIcerikCiz();
      }
    }

    if (rotaDegisti) {
      var kayit = rotaKaydiniAl();
      var kaydirma = gecmistenGelis && kayit ? kaydirmaKonumlari[kayit] || 0 : 0;
      sonRotaKaydi = kayit;
      gecmistenGelis = false;
      if (sonRota) odagiEkranaTasi();
      sonRota = rota.ham;
      globalThis.scrollTo(0, kaydirma);
      if (tekrardanSepete) {
        dokunusBeklet(icerikEl);
        dokunusBeklet(mobilCubukEl);
      }
    } else if (ayar.kaydirmaKoru !== undefined) {
      globalThis.scrollTo(0, ayar.kaydirmaKoru);
    }
    if (rotaDegisti || mobilCubukEl.hidden) cubukBelirecek = false;
    else if (cubukGizliydi) cubukBelirecek = mobilGorunumMu();
    cubukBelirinceYerAc();
    if (!cubukBelirecek) basilanIslemAlani = null;
    var sepetDuyurusu = sepet.adet > 0 ? 'Sepette ' + sepet.adet + ' ürün, ' + O.para(sepet.araToplam) : 'Sepet boş';
    if (sepetDuyurusu !== sonSepetDuyurusu) {
      if (sonSepetDuyurusu) duyur(sepetDuyurusu);
      sonSepetDuyurusu = sepetDuyurusu;
    }
  }

  // ==========================================================================
  // Sepet ve sipariş yardımcıları
  // ==========================================================================
  function sepetIslemYap(fn, odaklanan) {
    try {
      fn();
      if (odaklanan) {
        var kart = odaklanan.kart;
        if (kart && kart.isConnected) {
          var islem = odaklanan.islem === 'ekle' ? 'artir' : odaklanan.islem;
          var hedef = kart.querySelector('[data-islem="' + islem + '"]') || kart.querySelector('[data-islem="ekle"]');
          if (hedef) hedef.focus({ preventScroll: true });
        }
      }
      return true;
    } catch (e) {
      O.bildirim(e && e.message ? e.message : 'İşlem yapılamadı.');
      return false;
    }
  }

  function sepettenCikarBildirimli(urunId, odaklanan, cekmeceDugmesi) {
    var kalem = sepetKalemi(urunId);
    if (!kalem) return;
    var eskiMiktar = kalem.miktar;
    var urunAd = kalem.ad;
    var silmeAlani = cekmeceDugmesi && cekmeceDugmesi.getBoundingClientRect();
    var islemAlani = basilanIslemAlani;

    var silindi = sepetIslemYap(function () {
      motor.sepettenSil(urunId);
    }, odaklanan);
    if (!silindi) return;
    silmeBasisiniBeklet();

    O.bildirim(urunAd + ' sepetten çıkarıldı.', {
      geriAl: function () {
        basilanIslemAlani = islemAlani;
        try {
          motor.miktarYaz(urunId, eskiMiktar);
        } catch (e) {
          O.bildirim(e && e.message ? e.message : 'Geri alınamadı.');
        }
      },
    });
    var bildirim = document.body.querySelector(':scope > .bildirim-yuva');
    if (cekmeceKatman) {
      cekmeceKatman.querySelector('.sepet-cekmece').appendChild(bildirim);
      if (silmeAlani) {
        var geriAlani = bildirim.querySelector('.bildirim-geri').getBoundingClientRect();
        if (silmeAlani.left < geriAlani.right && silmeAlani.right > geriAlani.left &&
            silmeAlani.top < geriAlani.bottom && silmeAlani.bottom > geriAlani.top) {
          dokunusBeklet(bildirim);
        }
      }
    } else if (mobilGorunumMu() && rotaCoz(location.hash).ad === 'sepet') {
      var satir = icerikEl.querySelector('[data-sepet-kalem="' + CSS.escape(urunId) + '"]');
      if (satir) satir.before(bildirim);
      else icerikEl.querySelector('.bos-ekran, .sepet-liste').before(bildirim);
      dokunusBeklet(bildirim);
    }
  }

  // ==========================================================================
  // Merkezi olay yönetimi
  // ==========================================================================
  function islemTiklamaYonet(olay) {
    var dugme = olay.target.closest('[data-islem]');
    if (!dugme) return;
    basilanIslemAlani = dugme.closest('.urun-kart-islem, [data-urun-detay-islem]');

    var islem = dugme.getAttribute('data-islem');
    var urunId = dugme.getAttribute('data-urun-id');
    var cekmecede = Boolean(dugme.closest('.sepet-cekmece-katman'));
    var kart = dugme.closest('[data-urun-kart]');

    if (islem === 'teslimat-ac') {
      teslimatPenceresiAc({ tetikleyici: dugme });
      return;
    }

    if (islem === 'sepet-ac') {
      var rota = rotaCoz(location.hash);
      if (mobilGorunumMu() || rota.ad === 'sepet') {
        location.hash = '#/sepet';
      } else {
        sepetCekmeceAc(dugme);
      }
      return;
    }

    if (islem === 'ara-temizle') {
      var girdi = document.getElementById('site-ara-girdi');
      if (girdi) {
        girdi.value = '';
        girdi.focus();
      }
      dugme.hidden = true;
      onerileriKapat();
      return;
    }

    if (islem === 'ekle' && urunId) {
      sepetIslemYap(function () { motor.sepeteEkle(urunId); }, { islem: 'ekle', kart: kart });
      return;
    }

    // WebKit fareyle tıklanan düğmeye odak vermeyebilir.
    if (cekmecede && (islem === 'sepet-sil' || islem === 'azalt' || islem === 'artir')) {
      dugme.focus({ preventScroll: true });
    }

    if (islem === 'artir' && urunId) {
      sepetIslemYap(function () { motor.sepeteEkle(urunId); }, { islem: 'artir', kart: kart });
      return;
    }

    if (islem === 'azalt' && urunId) {
      var kalem = sepetKalemi(urunId);
      if (kalem && kalem.miktar <= kalem.adim) {
        sepettenCikarBildirimli(urunId, { islem: 'azalt', kart: kart }, cekmecede ? dugme : null);
      } else {
        sepetIslemYap(function () { motor.azalt(urunId); }, { islem: 'azalt', kart: kart });
      }
      return;
    }

    if (islem === 'miktar-sec' && urunId) {
      var urun = motor.urun(urunId);
      var mevcut = sepetKalemi(urunId);
      O.miktarAyari(urun, mevcut ? mevcut.miktar : 0, {
        tetikleyici: dugme,
        onay: function (yeniMiktar) {
          if (yeniMiktar <= 0 && mevcut) {
            sepettenCikarBildirimli(urunId);
          } else {
            motor.miktarYaz(urunId, yeniMiktar);
          }
        },
      });
      return;
    }

    if (islem === 'urun-gramaj' && urunId) {
      var secilen = Number(dugme.getAttribute('data-miktar'));
      if (sepetKalemi(urunId)) {
        try {
          motor.miktarYaz(urunId, secilen);
        } catch (e) {
          O.bildirim(e.message || 'Miktar değiştirilemedi.');
        }
      } else {
        urunSeciliMiktar[urunId] = secilen;
        ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
      }
      return;
    }

    if (islem === 'urun-baska-miktar' && urunId) {
      var detayUrun = motor.urun(urunId);
      var detaySepet = sepetKalemi(urunId);
      O.miktarAyari(detayUrun, detaySepet ? detaySepet.miktar : 0, {
        tetikleyici: dugme,
        baslangic: urunSeciliMiktar[urunId],
        onayMetni: detaySepet ? 'Güncelle' : 'Seç',
        onay: function (yeniMiktar) {
          var guncelKalem = sepetKalemi(urunId);
          if (yeniMiktar <= 0 && guncelKalem) {
            sepettenCikarBildirimli(urunId);
            return;
          }
          if (guncelKalem) {
            motor.miktarYaz(urunId, yeniMiktar);
          } else if (yeniMiktar > 0) {
            urunSeciliMiktar[urunId] = yeniMiktar;
            ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
          }
        },
      });
      return;
    }

    if (islem === 'urun-ekle' && urunId) {
      var eklenecek = urunSeciliMiktar[urunId];
      try {
        motor.sepeteEkle(urunId, eklenecek);
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Sepete eklenemedi.');
      }
      return;
    }

    if (islem === 'sepet-sil' && urunId) {
      sepettenCikarBildirimli(urunId, null, cekmecede ? dugme : null);
      return;
    }

    if (islem === 'stok-duzelt' && urunId) {
      var hedefStok = Number(dugme.getAttribute('data-miktar'));
      try {
        motor.miktarYaz(urunId, hedefStok);
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Miktar güncellenemedi.');
      }
      return;
    }

    if (islem === 'sepet-bosalt') {
      O.onaySor({
        baslik: 'Sepet boşaltılsın mı?',
        metin: 'Sepetteki bütün ürünler silinir.',
        onayMetni: 'Boşalt',
        iptalMetni: 'Vazgeç',
        tehlikeli: true,
        tetikleyici: dugme,
      }).then(function (evet) {
        if (!evet) return;
        motor.sepetiBosalt();
        O.bildirim('Sepet boşaltıldı.');
      });
      return;
    }

    if (islem === 'filtre-sifirla') {
      yalnizStokta = false;
      var filtre = icerikEl.querySelector('[data-islem="stok-filtre"]');
      filtre.checked = false;
      ciz({ kaydirmaKoru: 0 });
      filtre.focus({ preventScroll: true });
      return;
    }

    if (islem === 'odeme-yeni-adres-ac') {
      odemeYeniAdresAcik = true;
      O.basisiBeklet();
      ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
      var adGirdi = document.getElementById('odeme-adres-ad');
      if (adGirdi) adGirdi.focus();
      return;
    }

    if (islem === 'odeme-yeni-adres-kapat') {
      odemeYeniAdresAcik = false;
      O.basisiBeklet(1000);
      ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
      return;
    }

    if (islem === 'siparis-ver') {
      if (odemeSuruyor) return;
      var guncelSepet = motor.sepet();
      if (!guncelSepet.siparisVerilebilir) {
        O.bildirim(guncelSepet.engel || 'Sipariş verilemiyor.');
        return;
      }
      odemeSuruyor = true;
      ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
      try {
        var siparis = motor.siparisVer({ kanal: 'site', not: odemeNotu, odeme: 'kart' });
        urunSeciliMiktar = Object.create(null);
        sonVerilenSiparisKod = siparis.kod;
        odemeNotu = '';
        odemeYeniAdresAcik = false;
        odemeSuruyor = false;
        duyur('Siparişiniz alındı.');
        location.replace('#/siparis/' + encodeURIComponent(siparis.kod));
      } catch (e) {
        odemeSuruyor = false;
        if (e && e.kod === 'SEPET_BOS' && sonVerilenSiparisKod) {
          location.replace('#/siparis/' + encodeURIComponent(sonVerilenSiparisKod));
          return;
        }
        ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
        O.bildirim(e && e.message ? e.message : 'Sipariş verilemedi.');
      }
      return;
    }

    if (islem === 'siparis-iptal') {
      var iptalKod = dugme.getAttribute('data-kod');
      if (!benimSiparisim(iptalKod)) return;
      O.onaySor({
        baslik: 'Sipariş iptal edilsin mi?',
        metin: iptalKod + ' numaralı siparişiniz iptal edilir.',
        onayMetni: 'İptal et',
        iptalMetni: 'Vazgeç',
        tehlikeli: true,
        tetikleyici: dugme,
      }).then(function (evet) {
        if (!evet) return;
        try {
          motor.musteriIptal(iptalKod);
          O.bildirim('Sipariş iptal edildi.');
        } catch (e) {
          O.bildirim(e && e.message ? e.message : 'Sipariş iptal edilemedi.');
        }
      });
      return;
    }

    if (islem === 'tekrar-siparis') {
      if (tekrarSuruyor) return;
      var tekrarKod = dugme.getAttribute('data-kod');
      if (!benimSiparisim(tekrarKod)) return;
      tekrarSuruyor = true;
      dugme.disabled = true;
      try {
        var sonuc = motor.tekrarla(tekrarKod);
        if (sonuc.eklenemeyen.length) {
          O.bildirim('Eklenemeyen: ' + sonuc.eklenemeyen.join(', ') + '.');
        } else if (sonuc.eklenen > 0) {
          O.bildirim('Ürünler sepete eklendi.');
        }
        bildirimTasinsin = true;
        location.hash = '#/sepet';
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Sipariş tekrarlanamadı.');
        tekrarSuruyor = false;
        ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
      }
    }
  }

  document.addEventListener('click', function (olay) {
    sonBasis = olay.detail ? { x: olay.clientX, y: olay.clientY } : null;
    if (!olay.detail) return;
    var hedef = olay.target.closest('a[href], button');
    if (!hedef) return;
    var simdi = performance.now();
    var alan = hedef.closest('[data-urun-detay-islem], [data-urun-kart], .bildirim-yuva');
    var sayfa = hedef.closest('#site-icerik, #mobil-sepet-cubuk');
    if (ikinciBasisMi(olay) || dokunusSinirlari.get(alan) > simdi || dokunusSinirlari.get(sayfa) > simdi) {
      olay.preventDefault();
      olay.stopImmediatePropagation();
    }
  }, true);

  document.addEventListener('click', function (olay) {
    // Arama önerisi dışına tıklanınca kapat
    if (oneriAcik && !olay.target.closest('[data-ara-sarici]')) {
      onerileriKapat();
    }
    if (olay.target.closest('#site-ara-oneriler a')) {
      document.getElementById('site-ara-girdi').blur();
      onerileriKapat();
      return;
    }
    // Çekmece içi olaylar kendi dinleyicisinde işlenir
    if (olay.target.closest('.sepet-cekmece-katman')) return;
    islemTiklamaYonet(olay);
  });

  document.addEventListener('change', function (olay) {
    var hedef = olay.target;
    if (!hedef) return;

    if (hedef.id === 'odeme-adres-mahalle') {
      odemeYeniAdresTaslak.mahalleId = hedef.value;
    }

    if (hedef.getAttribute('data-islem') === 'sirala') {
      listeSiralama = hedef.value;
      ciz({ kaydirmaKoru: 0 });
      return;
    }

    if (hedef.getAttribute('data-islem') === 'stok-filtre') {
      yalnizStokta = hedef.checked;
      ciz({ kaydirmaKoru: 0 });
      return;
    }

    if (hedef.getAttribute('data-islem') === 'odeme-adres-sec') {
      try {
        motor.adresSec(hedef.value);
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Adres seçilemedi.');
      }
    }
  });

  document.addEventListener('input', function (olay) {
    var hedef = olay.target;
    if (!hedef) return;

    if (hedef.id === 'site-ara-girdi') {
      var temizle = ustEl.querySelector('[data-islem="ara-temizle"]');
      if (temizle) temizle.hidden = !hedef.value;
      onerileriGoster(hedef.value);
      return;
    }

    if (hedef.closest('[data-odeme-adres-form]')) {
      odemeYeniAdresTaslak[hedef.name] = hedef.value;
    }

    if (hedef.id === 'odeme-not') {
      odemeNotu = hedef.value;
    }
  });

  document.addEventListener('focusout', function () {
    clearTimeout(klavyeCikisZamanlayici);
    klavyeCikisZamanlayici = setTimeout(mobilKlavyeDurumGuncelle, 100);
  });
  if (globalThis.visualViewport) {
    globalThis.visualViewport.addEventListener('resize', mobilKlavyeDurumGuncelle);
  }
  globalThis.addEventListener('resize', mobilKlavyeDurumGuncelle);

  document.addEventListener('focusin', function (olay) {
    clearTimeout(klavyeCikisZamanlayici);
    mobilKlavyeDurumGuncelle();
    var hedef = olay.target;
    if (hedef && hedef.id === 'site-ara-girdi' && hedef.value.trim()) {
      onerileriGoster(hedef.value);
    } else if (oneriAcik && !hedef.closest('[data-ara-sarici]')) {
      onerileriKapat();
    }
  });

  document.addEventListener('keydown', function (olay) {
    var hedef = olay.target;
    if (!hedef || hedef.id !== 'site-ara-girdi') return;

    if (olay.key === 'Escape') {
      if (oneriAcik) {
        olay.preventDefault();
        onerileriKapat();
      }
      return;
    }

    if (olay.key === 'ArrowDown' && oneriAcik && oneriOgeler.length) {
      olay.preventDefault();
      oneriSeciliIndeks = (oneriSeciliIndeks + 1) % oneriOgeler.length;
      oneriSecimGuncelle();
      return;
    }

    if (olay.key === 'ArrowUp' && oneriAcik && oneriOgeler.length) {
      olay.preventDefault();
      oneriSeciliIndeks = oneriSeciliIndeks <= 0 ? oneriOgeler.length - 1 : oneriSeciliIndeks - 1;
      oneriSecimGuncelle();
      return;
    }

    if (olay.key === 'Enter' && !olay.isComposing && oneriAcik && oneriSeciliIndeks >= 0 && oneriOgeler[oneriSeciliIndeks]) {
      olay.preventDefault();
      var hedefHref = oneriOgeler[oneriSeciliIndeks].href;
      hedef.blur();
      onerileriKapat();
      location.hash = hedefHref;
    }
  });

  document.addEventListener('submit', function (olay) {
    var araForm = olay.target.closest('[data-ara-form]');
    if (araForm) {
      olay.preventDefault();
      var girdi = document.getElementById('site-ara-girdi');
      var q = girdi ? girdi.value.trim() : '';
      if (girdi) girdi.blur();
      onerileriKapat();
      location.hash = q ? '#/ara?q=' + encodeURIComponent(q) : '#/ara';
      return;
    }

    var odemeAdresForm = olay.target.closest('[data-odeme-adres-form]');
    if (odemeAdresForm) {
      olay.preventDefault();
      var adGirdi = odemeAdresForm.querySelector('#odeme-adres-ad');
      var mahalleGirdi = odemeAdresForm.querySelector('#odeme-adres-mahalle');
      var acikGirdi = odemeAdresForm.querySelector('#odeme-adres-acik');
      var tarifGirdi = odemeAdresForm.querySelector('#odeme-adres-tarif');

      var ad = adGirdi.value.trim();
      var acikAdres = acikGirdi.value.trim();

      O.alanHatasiYaz(adGirdi, ad ? '' : 'Adres adı yazın.');
      O.alanHatasiYaz(acikGirdi, acikAdres ? '' : 'Açık adres yazın.');
      var ilkHatali = !ad ? adGirdi : (!acikAdres ? acikGirdi : null);

      if (ilkHatali) {
        ilkHatali.focus();
        return;
      }

      try {
        var yeni = motor.adresEkle({
          ad: ad,
          mahalleId: mahalleGirdi.value,
          acikAdres: acikAdres,
          tarif: tarifGirdi.value.trim(),
        });
        odemeYeniAdresAcik = false;
        odemeYeniAdresTaslak = {};
        O.basisiBeklet(1000);
        motor.adresSec(yeni.id);
        O.bildirim('Adres eklendi ve seçildi.');
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Adres kaydedilemedi.');
      }
    }
  });

  // Motor aboneliği (canlı sipariş ve stok/fiyat yenilemesi)
  motor.abone(function () {
    var rota = rotaCoz(location.hash);
    if (rota.ad === 'siparis' && izlenenSiparisDurum.kod === rota.kod) {
      var guncel = benimSiparisim(rota.kod);
      if (guncel && izlenenSiparisDurum.durum && guncel.durum !== izlenenSiparisDurum.durum) {
        O.bildirim(siparisBaslikMetni(guncel.durum) + '.');
      }
    }

    ciz({ kaydirmaKoru: globalThis.scrollY || 0 });
  });

  // Sekme tekrar görünür olunca dış güncellemeleri ve gün değişimini oku
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      motor.disaridanYenile();
    }
  });

  globalThis.addEventListener('pageshow', function () {
    motor.disaridanYenile();
  });

  globalThis.addEventListener('popstate', function (olay) {
    if (eskiKatmanTemizleniyor) {
      eskiKatmanTemizle();
      if (!eskiKatmanTemizleniyor) sonRotaKaydi = rotaKaydiniAl();
      return;
    }
    if (cekmeceBekleyenPopstate) {
      cekmeceBekleyenPopstate();
      return;
    }
    // Ortak pencere kapanınca geçmişte yine çekmecenin kaydı etkin olur.
    if (cekmeceKatman && (!olay.state || olay.state.siteCekmece !== cekmeceAktifId)) {
      sepetCekmeceKapat('popstate');
    }
    gecmistenGelis = Boolean(olay.state && olay.state.siteRota && rotaCoz(location.hash).ham !== sonRota);
  });

  globalThis.addEventListener('market:sifirlandi', function () {
    onerileriKapat();
    document.getElementById('site-ara-girdi').value = '';
    ustEl.querySelector('[data-islem="ara-temizle"]').hidden = true;
    listeSiralama = 'onerilen';
    yalnizStokta = false;
    urunSeciliMiktar = Object.create(null);
    odemeNotu = '';
    odemeYeniAdresTaslak = {};
    odemeYeniAdresAcik = false;
    odemeSuruyor = false;
    tekrarSuruyor = false;
    sonVerilenSiparisKod = null;
    kaydirmaKonumlari = Object.create(null);
    sonRotaKaydi = null;
    sonRota = '';
    if (cekmeceKatman) sepetCekmeceKapat('rota');
    history.replaceState(null, '', '#/');
    ciz();
  });

  globalThis.addEventListener('hashchange', function () {
    onerileriKapat();
    O.basisiBeklet();
    O.katmaniKapat('rota');
    ciz();
  });

  // Yenilemeden kalan çekmece ve üst pencere kayıtlarını geri al.
  function eskiKatmanTemizle(ilkAcilis) {
    var kayit = history.state;
    eskiKatmanTemizleniyor = Boolean(kayit && (kayit.siteCekmece || kayit.marketKatman));
    // İlk pencere kaydı için ortak.js geri geçişi zaten başlattı.
    if (eskiKatmanTemizleniyor && !(ilkAcilis && kayit.marketKatman)) history.back();
  }

  // İlk kurulum
  baslikKur();
  altBilgiCiz();
  history.scrollRestoration = 'manual';
  eskiKatmanTemizle(true);

  if (!location.hash) {
    try {
      history.replaceState(null, '', '#/');
    } catch (e) {
      location.hash = '#/';
    }
  }
  ciz();
}());
