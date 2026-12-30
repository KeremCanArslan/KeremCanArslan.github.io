(function () {
  'use strict';

  var O = globalThis.MarketOrtak;
  var motor = O.motor;
  var veri = globalThis.MarketVeri;

  var kabukEl = document.getElementById('uyg-kabuk');
  var ustEl = document.getElementById('uyg-ust');
  var icerikEl = document.getElementById('uyg-icerik');
  var altEl = document.getElementById('uyg-alt');

  O.ornekSeridi('uygulama');
  O.katmanKokuAyarla(kabukEl);

  var ARAMA_DEPO = 'ornek-market-aramalar-v1';
  var kaydirmaKonumlari = Object.create(null);
  var rotaYigini = [];
  var sonRota = '';
  var sonGecisDegisim = false;
  var kategoriSiralama = 'onerilen';
  var aramaMetni = '';
  var urunSeciliMiktar = Object.create(null);
  var sepetKademeAcik = false;
  var odemeNotu = '';
  var odemeSuruyor = false;
  var odemeZamanlayici = null;
  var odemeBaslangici = 0;
  var siparisYonlendiriliyor = false;
  var bildirimTasinsin = false;
  var tekrarSuruyor = false;
  var siparisGeriHedef = Object.create(null);
  var izlenenSiparisDurum = { kod: null, durum: null };
  var sonBasis = null;
  var silmeBasisi = null;

  var KILO_HAZIRLAR = [500, 1000, 1500, 2000];

  var TAKIP_ADIMLARI = [
    { anahtar: 'hazirlaniyor', ad: 'Hazırlanıyor', simge: 'paket' },
    { anahtar: 'yolda', ad: 'Yola çıktı', simge: 'kamyon' },
    { anahtar: 'teslim', ad: 'Teslim edildi', simge: 'ana' },
  ];

  var SIRALAMA_ETIKETLERI = {
    'onerilen': 'Önerilen',
    'fiyat-artan': 'Ucuzdan pahalıya',
    'fiyat-azalan': 'Pahalıdan ucuza',
  };

  function takipAdimDurumu(siparisDurum, adimAnahtar) {
    var sira = { yeni: 0, hazirlaniyor: 1, yolda: 2, teslim: 3 };
    var mevcut = sira[siparisDurum];
    var hedef = sira[adimAnahtar];
    if (mevcut === undefined || hedef === undefined || mevcut === 0) return 'bekleyen';
    if (siparisDurum === 'teslim' || mevcut > hedef) return 'bitti';
    if (mevcut === hedef) return 'etkin';
    return 'bekleyen';
  }

  function sonAramalariOku() {
    try {
      var ham = globalThis.localStorage.getItem(ARAMA_DEPO);
      var liste = ham ? JSON.parse(ham) : [];
      return Array.isArray(liste) ? liste.filter(function (s) { return typeof s === 'string' && s.trim(); }) : [];
    } catch (e) {
      return [];
    }
  }

  function sonAramalariYaz(liste) {
    try {
      globalThis.localStorage.setItem(ARAMA_DEPO, JSON.stringify(liste.slice(0, 6)));
    } catch (e) {
      // Depo kapalıysa sessizce bellekte sürer.
    }
  }

  function sonAramaEkle(sorgu) {
    var temiz = String(sorgu || '').trim();
    if (temiz.length < 2) return;
    var liste = sonAramalariOku().filter(function (x) {
      return x.toLocaleLowerCase('tr') !== temiz.toLocaleLowerCase('tr');
    });
    liste.unshift(temiz);
    sonAramalariYaz(liste);
  }

  function sonAramaSil(sorgu) {
    var liste = sonAramalariOku().filter(function (x) { return x !== sorgu; });
    sonAramalariYaz(liste);
  }

  function rotaCoz(hamHash) {
    var temiz = String(hamHash || '#/').replace(/^#/, '');
    if (!temiz || temiz === '/') return { ad: 'ana', ham: '#/' };
    var parcalar = temiz.replace(/^\/+/, '').split('/');
    var ilk = parcalar[0];
    var ikinci = '';
    try {
      ikinci = decodeURIComponent(parcalar[1] || '');
    } catch (e) {
      return { ad: 'bulunamadi', ham: '#' + temiz };
    }
    if (ilk === 'kategoriler') return { ad: 'kategoriler', ham: '#/kategoriler' };
    if (ilk === 'kategori' && ikinci) return { ad: 'kategori', id: ikinci, ham: '#/kategori/' + encodeURIComponent(ikinci) };
    if (ilk === 'ara') return { ad: 'ara', ham: '#/ara' };
    if (ilk === 'urun' && ikinci) return { ad: 'urun', id: ikinci, ham: '#/urun/' + encodeURIComponent(ikinci) };
    if (ilk === 'sepet') return { ad: 'sepet', ham: '#/sepet' };
    if (ilk === 'odeme') return { ad: 'odeme', ham: '#/odeme' };
    if (ilk === 'siparis' && ikinci) return { ad: 'siparis', kod: ikinci, ham: '#/siparis/' + encodeURIComponent(ikinci) };
    if (ilk === 'siparisler') return { ad: 'siparisler', ham: '#/siparisler' };
    if (ilk === 'hesabim') return { ad: 'hesabim', ham: '#/hesabim' };
    return { ad: 'bulunamadi', ham: '#' + temiz };
  }

  function sepetHaritasi(sepet) {
    var map = Object.create(null);
    for (var i = 0; i < sepet.kalemler.length; i++) {
      map[sepet.kalemler[i].urunId] = sepet.kalemler[i];
    }
    return map;
  }

  function sepetKalemi(urunId) {
    return motor.sepet().kalemler.find(function (k) { return k.urunId === urunId; });
  }

  function adresMetni(adres) {
    return adres.ad + ', ' + adres.mahalle + ' (' + O.km(adres.km) + ')';
  }

  function aktifBenimSiparisim() {
    var liste = motor.siparisler({ kimin: 'ben' });
    for (var i = 0; i < liste.length; i++) {
      var d = liste[i].durum;
      if (d === 'yeni' || d === 'hazirlaniyor' || d === 'yolda') return liste[i];
    }
    return null;
  }

  function geriGit(varsayilan) {
    if (rotaYigini.length > 1) {
      history.back();
    } else {
      location.hash = varsayilan || '#/';
    }
  }

  // Adres seçme / ekleme alt penceresi
  function adresPenceresiAc(secenek) {
    var ayar = secenek || {};
    var formAcik = ayar.sadeceForm === true;

    function icerikOlustur() {
      var adresler = motor.adresler();
      var secili = motor.seciliAdres();
      var seciliId = secili ? secili.id : null;
      var teslimatAyar = motor.durum().teslimat;
      var enUzak = teslimatAyar.kademeler[teslimatAyar.kademeler.length - 1].kmUst;

      if (formAcik) {
        var mahalleSecenekleri = veri.mahalleler.map(function (m) {
          var uyari = m.km > enUzak ? ' (teslimat yok)' : '';
          return '<option value="' + O.kacir(m.id) + '">' + O.kacir(m.ad + ' (' + O.km(m.km) + ')' + uyari) + '</option>';
        }).join('');

        return (
          '<form class="alan-grup adres-form" data-adres-form novalidate>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="adres-ad">Adres adı</label>' +
              '<input id="adres-ad" name="ad" class="girdi" type="text" autocomplete="off" placeholder="Ev, İş, Annem…" data-ilk-odak>' +
              '<p class="alan-hata" role="alert" hidden></p>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="adres-mahalle">Mahalle</label>' +
              '<select id="adres-mahalle" name="mahalleId" class="girdi secim-kutu">' + mahalleSecenekleri + '</select>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="adres-acik">Açık adres</label>' +
              '<input id="adres-acik" name="acikAdres" class="girdi" type="text" autocomplete="street-address" placeholder="Sokak, bina ve daire numarası…">' +
              '<p class="alan-hata" role="alert" hidden></p>' +
            '</div>' +
            '<div class="alan-grup">' +
              '<label class="alan-etiket" for="adres-tarif">Adres tarifi (isteğe bağlı)</label>' +
              '<input id="adres-tarif" name="tarif" class="girdi" type="text" autocomplete="off" placeholder="Zil bilgisi, kat veya giriş tarifi…">' +
            '</div>' +
            '<div class="katman-dugmeler">' +
              (ayar.sadeceForm
                ? '<button type="button" class="dugme dugme-ikincil" data-katman-kapat>Vazgeç</button>'
                : '<button type="button" class="dugme dugme-ikincil" data-adres-listeye>Geri</button>') +
              '<button type="submit" class="dugme dugme-ana">Kaydet</button>' +
            '</div>' +
          '</form>'
        );
      }

      var listeHtml = adresler.map(function (a) {
        var seciliMi = a.id === seciliId;
        var uzak = a.km > enUzak;
        return (
          '<div class="adres-kart' + (seciliMi ? ' adres-kart-secili' : '') + '">' +
            '<button type="button" class="adres-kart-sec-dugme" data-adres-sec="' + O.kacir(a.id) + '">' +
              '<span class="adres-kart-baslik">' +
                '<span>' + O.kacir(a.ad) + '</span>' +
                (seciliMi ? '<span class="adres-secili-rozet">Seçili</span>' : '') +
              '</span>' +
              '<span class="adres-kart-detay">' + O.kacir(a.mahalle + ' (' + O.km(a.km) + ')') + (uzak ? ' (teslimat yok)' : '') + '</span>' +
              '<span class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(a)) + '</span>' +
            '</button>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="alan-grup">' + listeHtml + '</div>' +
        '<button type="button" class="dugme dugme-ikincil" data-adres-yeni>' +
          O.simge('arti', 'simge-16') + '<span>Yeni adres ekle</span>' +
        '</button>'
      );
    }

    O.pencereAc({
      baslik: formAcik ? 'Yeni adres ekle' : 'Teslimat adresi',
      tetikleyici: ayar.tetikleyici,
      icerikHtml: icerikOlustur(),
      kapaninca: function (neden) {
        if (neden !== 'degisim' && rotaCoz(location.hash).ad === 'odeme') O.basisiBeklet(1000);
      },
      kur: function (el, kapat) {
        function yenile() {
          var baslikEl = el.querySelector('.katman-baslik');
          var govdeEl = el.querySelector('.katman-govde');
          baslikEl.textContent = formAcik ? 'Yeni adres ekle' : 'Teslimat adresi';
          govdeEl.innerHTML = icerikOlustur();
          O.basisiBeklet();
          var odak = govdeEl.querySelector('[data-ilk-odak]');
          if (odak) odak.focus();
        }

        el.addEventListener('click', function (olay) {
          var secBtn = olay.target.closest('[data-adres-sec]');
          if (secBtn) {
            var id = secBtn.getAttribute('data-adres-sec');
            try {
              motor.adresSec(id);
              kapat();
            } catch (e) {
              O.bildirim(e.message || 'Adres seçilemedi.');
            }
            return;
          }
          if (olay.target.closest('[data-adres-yeni]')) {
            formAcik = true;
            yenile();
            return;
          }
          if (olay.target.closest('[data-adres-listeye]')) {
            formAcik = false;
            yenile();
          }
        });

        el.addEventListener('submit', function (olay) {
          var form = olay.target.closest('[data-adres-form]');
          if (!form) return;
          olay.preventDefault();

          var adGirdi = form.querySelector('#adres-ad');
          var mahalleGirdi = form.querySelector('#adres-mahalle');
          var acikGirdi = form.querySelector('#adres-acik');
          var tarifGirdi = form.querySelector('#adres-tarif');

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
            kapat();
            O.bildirim('Adres eklendi.');
          } catch (e) {
            O.bildirim(e.message || 'Adres kaydedilemedi.');
          }
        });
      },
    });
  }

  // Alt sekme çubuğu
  function sekmelerHtml(etkinSekme, sepetAdet, aktifSiparis) {
    var sekmeler = [
      { id: 'ana', ad: 'Ana sayfa', simge: 'ana', href: '#/' },
      { id: 'kategoriler', ad: 'Kategoriler', simge: 'kategoriler', href: '#/kategoriler' },
      { id: 'sepet', ad: 'Sepet', simge: 'sepet', href: '#/sepet', rozet: sepetAdet },
      { id: 'siparisler', ad: 'Siparişler', simge: 'siparisler', href: '#/siparisler', nokta: Boolean(aktifSiparis) },
      { id: 'hesabim', ad: 'Hesabım', simge: 'hesap', href: '#/hesabim' },
    ];

    return (
      '<nav class="uyg-sekmeler" aria-label="Ana menü">' +
        sekmeler.map(function (s) {
          var etkin = s.id === etkinSekme;
          var rozetHtml = s.rozet > 0 ? '<span class="sekme-rozet" data-sepet-rozet>' + s.rozet + '</span>' : '';
          var noktaHtml = s.nokta ? '<span class="sekme-nokta" aria-hidden="true"></span>' : '';
          return (
            '<a class="sekme' + (etkin ? ' sekme-etkin' : '') + '" href="' + s.href + '"' +
              (etkin ? ' aria-current="page"' : '') + '>' +
              '<span class="sekme-simge-kutu">' + O.simge(s.simge, 'simge-22') + rozetHtml + noktaHtml + '</span>' +
              '<span>' + O.kacir(s.ad) + '</span>' +
            '</a>'
          );
        }).join('') +
      '</nav>'
    );
  }

  // 1. Ana sayfa
  function cizAna(sepet) {
    document.title = 'Ana sayfa - Üçler Center';
    var adres = motor.seciliAdres();
    var adresMetin = adres ? adresMetni(adres) : 'Adres seçin';
    var kategoriler = motor.kategoriler();
    var oneCikanlar = motor.urunler({ siralama: 'onerilen' }).filter(function (u) { return u.oneCikan; });
    var harita = sepetHaritasi(sepet);
    var aktif = aktifBenimSiparisim();

    ustEl.className = 'uyg-ust uyg-ust-ana';
    ustEl.innerHTML =
      '<div class="ust-ana-satir">' +
        '<a class="ust-logo-bag" href="#/" aria-label="Ana sayfa">' +
          '<img class="ust-logo" src="img/logo.webp" alt="Market logosu" width="612" height="368" fetchpriority="high">' +
        '</a>' +
        '<button type="button" class="adres-sec-dugme" data-islem="adres-ac" aria-label="Teslimat adresi: ' + O.kacir(adresMetin) + '">' +
          O.simge('konum', 'simge-16') +
          '<span class="adres-sec-metin">' + O.kacir(adresMetin) + '</span>' +
          O.simge('asagi', 'simge-16') +
        '</button>' +
      '</div>';

    var aktifHtml = '';
    if (aktif) {
      var aktifDurum = aktif.durum === 'yolda' ? 'yola çıktı' : (aktif.durum === 'hazirlaniyor' ? 'hazırlanıyor' : 'alındı');
      var izHtml = TAKIP_ADIMLARI.map(function (adim) {
        var d = takipAdimDurumu(aktif.durum, adim.anahtar);
        return '<span class="aktif-iz-parca aktif-iz-' + d + '"></span>';
      }).join('');
      aktifHtml =
        '<a class="aktif-siparis-satir' + (aktif.durum === 'yeni' ? ' aktif-siparis-satir-yeni' : '') + '" href="#/siparis/' + encodeURIComponent(aktif.kod) + '">' +
          '<div class="aktif-siparis-govde">' +
            '<div class="aktif-siparis-ust">' +
              '<span class="aktif-siparis-kod">' + O.kacir(aktif.kod) + '</span>' +
              '<span class="aktif-siparis-durum">' + O.kacir(aktifDurum) + '</span>' +
            '</div>' +
            '<div class="aktif-siparis-iz" aria-hidden="true">' + izHtml + '</div>' +
          '</div>' +
          O.simge('ileri', 'simge-16') +
        '</a>';
    }

    var katHtml = kategoriler.map(function (k, indeks) {
      return (
        '<a class="kat-kutu" href="#/kategori/' + encodeURIComponent(k.id) + '">' +
          '<div class="kat-kutu-gorsel-kapsayici">' +
            O.gorselHtml('img/kat/' + k.id + '.webp', '', {
              genislik: 600,
              yukseklik: 600,
              tembel: indeks >= 6,
              sinif: 'kat-kutu-gorsel',
              harf: k.ad.charAt(0),
            }) +
          '</div>' +
          '<span class="kat-kutu-ad">' + O.kacir(k.ad) + '</span>' +
        '</a>'
      );
    }).join('');

    var oneCikanHtml = oneCikanlar.map(function (u) {
      return O.urunKarti(u, harita[u.id], { tembel: true });
    }).join('');

    icerikEl.innerHTML =
      '<div class="ekran">' +
        '<h1 class="sr-only">Ana sayfa</h1>' +
        '<a class="ana-ara-dugme" href="#/ara">' +
          O.simge('ara') + '<span>Ürün ara</span>' +
        '</a>' +
        aktifHtml +
        '<a class="bant bant-turuncu" href="#/kategori/meyve-sebze">' +
          '<img class="bant-gorsel" src="img/bant-1.webp" alt="" width="1800" height="1013" fetchpriority="high">' +
          '<span class="bant-metin">Haftanın sebze ve meyvesi</span>' +
        '</a>' +
        '<section aria-label="Kategoriler">' +
          '<div class="kat-izgara-3">' + katHtml + '</div>' +
        '</section>' +
        '<section aria-labelledby="one-cikan-baslik">' +
          '<div class="bolum-ust">' +
            '<h2 id="one-cikan-baslik" class="bolum-baslik">Öne çıkanlar</h2>' +
          '</div>' +
          '<div class="yatay-raf">' + oneCikanHtml + '</div>' +
        '</section>' +
        '<a class="bant bant-yesil" href="#/kategori/kahvaltilik">' +
          '<img class="bant-gorsel" src="img/bant-2.webp" alt="" width="1800" height="1013" loading="lazy">' +
          '<span class="bant-metin">Kahvaltılıklar</span>' +
        '</a>' +
        '<p class="ornek-dipnot">Ürün ve fiyatlar örnektir.</p>' +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('ana', sepet.adet, aktif);
  }

  // 2. Kategoriler
  function cizKategoriler(sepet) {
    document.title = 'Kategoriler - Üçler Center';
    var kategoriler = motor.kategoriler();
    var urunler = motor.urunler();
    var sayac = Object.create(null);
    for (var i = 0; i < urunler.length; i++) {
      var k = urunler[i].kategori;
      sayac[k] = (sayac[k] || 0) + 1;
    }

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
        '<h1 class="ust-bar-baslik">Kategoriler</h1>' +
        '<a class="ust-bar-sag" href="#/ara" aria-label="Ürün ara">' + O.simge('ara') + '</a>' +
      '</div>';

    icerikEl.innerHTML =
      '<div class="ekran">' +
        '<div class="kat-izgara-2">' +
          kategoriler.map(function (kat, indeks) {
            return (
              '<a class="kat-buyuk" href="#/kategori/' + encodeURIComponent(kat.id) + '">' +
                '<div class="kat-buyuk-gorsel-kapsayici">' +
                  O.gorselHtml('img/kat/' + kat.id + '.webp', '', {
                    genislik: 600,
                    yukseklik: 600,
                    tembel: indeks >= 6,
                    sinif: 'kat-kutu-gorsel',
                    harf: kat.ad.charAt(0),
                  }) +
                '</div>' +
                '<span class="kat-buyuk-ad">' + O.kacir(kat.ad) + '</span>' +
                '<span class="kat-buyuk-sayi">' + (sayac[kat.id] || 0) + ' ürün</span>' +
              '</a>'
            );
          }).join('') +
        '</div>' +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('kategoriler', sepet.adet, aktifBenimSiparisim());
  }

  // 3. Kategori ürünleri
  function cizKategori(id, sepet) {
    var kategoriler = motor.kategoriler();
    var kategori = kategoriler.find(function (k) { return k.id === id; });

    if (!kategori) {
      cizBulunamadi('Bu kategori bulunamadı.', sepet);
      return;
    }

    document.title = kategori.ad + ' - Üçler Center';
    var urunler = motor.urunler({ kategori: id, siralama: kategoriSiralama });
    var harita = sepetHaritasi(sepet);

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="geri" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<h1 class="ust-bar-baslik">' + O.kacir(kategori.ad) + '</h1>' +
        '<a class="ust-bar-sag" href="#/ara" aria-label="Ürün ara">' + O.simge('ara') + '</a>' +
      '</div>' +
      '<nav class="kat-serit" aria-label="Kategori değiştir">' +
        kategoriler.map(function (k) {
          var etkin = k.id === id;
          return (
            '<a class="kat-hap' + (etkin ? ' kat-hap-etkin' : '') + '" href="#/kategori/' + encodeURIComponent(k.id) + '" ' +
              'data-islem="kat-degistir" data-kat-id="' + O.kacir(k.id) + '"' +
              (etkin ? ' aria-current="page"' : '') + '>' + O.kacir(k.ad) + '</a>'
          );
        }).join('') +
      '</nav>';

    var seciliSiralamaEtiket = SIRALAMA_ETIKETLERI[kategoriSiralama] || 'Önerilen';

    icerikEl.innerHTML = !urunler.length
      ? '<div class="ekran ekran-bos">' +
          '<div class="bos-ekran">' +
            '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('kategoriler', 'simge-36') + '</div>' +
            '<h2 class="bos-ekran-baslik">Bu kategoride şu an ürün yok.</h2>' +
            '<a class="dugme dugme-ana bos-ekran-dugme" href="#/kategoriler">Kategorilere dön</a>' +
          '</div>' +
        '</div>'
      : '<div class="ekran ekran-bolum-zemin">' +
        '<div class="siralama-satir">' +
          '<span class="siralama-sayi">' + urunler.length + ' ürün</span>' +
          '<label class="sr-only" for="kat-siralama">Sıralama</label>' +
          '<div class="siralama-kutu">' +
            '<span class="siralama-gorunen" aria-hidden="true">' +
              '<span data-siralama-etiket>' + O.kacir(seciliSiralamaEtiket) + '</span>' +
              O.simge('asagi', 'simge-16') +
            '</span>' +
            '<select id="kat-siralama" class="siralama-secim" data-islem="sirala">' +
              '<option value="onerilen"' + (kategoriSiralama === 'onerilen' ? ' selected' : '') + '>Önerilen</option>' +
              '<option value="fiyat-artan"' + (kategoriSiralama === 'fiyat-artan' ? ' selected' : '') + '>Ucuzdan pahalıya</option>' +
              '<option value="fiyat-azalan"' + (kategoriSiralama === 'fiyat-azalan' ? ' selected' : '') + '>Pahalıdan ucuza</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="urun-izgara">' +
          urunler.map(function (u, indeks) {
            return O.urunKarti(u, harita[u.id], { tembel: indeks >= 4 });
          }).join('') +
        '</div>' +
      '</div>';

    var etkinHap = ustEl.querySelector('.kat-hap-etkin');
    if (etkinHap && typeof etkinHap.scrollIntoView === 'function') {
      etkinHap.scrollIntoView({ inline: 'center', block: 'nearest' });
    }

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('kategoriler', sepet.adet, aktifBenimSiparisim());
  }

  // 4. Arama
  function aramaSonuclariHtml(sorgu, sepet) {
    var temiz = String(sorgu || '').trim();
    var kategoriler = motor.kategoriler();

    if (!temiz) {
      var gecmis = sonAramalariOku();
      var gecmisHtml = '';
      if (gecmis.length) {
        gecmisHtml =
          '<section aria-labelledby="son-arama-baslik">' +
            '<div class="bolum-ust">' +
              '<h2 id="son-arama-baslik" class="bolum-baslik">Son aramalar</h2>' +
            '</div>' +
            '<div class="son-arama-liste">' +
              gecmis.map(function (g) {
                return (
                  '<span class="son-arama-parca">' +
                    '<button type="button" class="son-arama-sec" data-islem="arama-sec" data-sorgu="' + O.kacir(g) + '">' + O.kacir(g) + '</button>' +
                    '<button type="button" class="son-arama-sil" data-islem="arama-sil" data-sorgu="' + O.kacir(g) + '" aria-label="' + O.kacir(g + ' aramasını sil') + '">' +
                      O.simge('kapat', 'simge-16') +
                    '</button>' +
                  '</span>'
                );
              }).join('') +
            '</div>' +
          '</section>';
      }

      return (
        gecmisHtml +
        '<section aria-labelledby="ara-kat-baslik">' +
          '<h2 id="ara-kat-baslik" class="bolum-baslik" style="margin-bottom:10px">Kategoriler</h2>' +
          '<div class="kat-izgara-3">' +
            kategoriler.map(function (k) {
              return (
                '<a class="kat-kutu" href="#/kategori/' + encodeURIComponent(k.id) + '">' +
                  '<div class="kat-kutu-gorsel-kapsayici">' +
                    O.gorselHtml('img/kat/' + k.id + '.webp', '', { genislik: 600, yukseklik: 600, tembel: true, sinif: 'kat-kutu-gorsel', harf: k.ad.charAt(0) }) +
                  '</div>' +
                  '<span class="kat-kutu-ad">' + O.kacir(k.ad) + '</span>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      );
    }

    var bulunanlar = motor.urunler({ arama: temiz });
    if (!bulunanlar.length) {
      return (
        '<div class="bos-ekran">' +
          '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('ara', 'simge-36') + '</div>' +
          '<h2 class="bos-ekran-baslik">“' + O.kacir(temiz) + '” bulunamadı</h2>' +
          '<p class="bos-ekran-metin">Başka bir sözcük deneyin veya kategorilere göz atın.</p>' +
          '<a class="dugme dugme-ana bos-ekran-dugme" href="#/kategoriler">Kategorilere dön</a>' +
        '</div>'
      );
    }

    var harita = sepetHaritasi(sepet);
    return (
      '<p class="siralama-sayi">' + bulunanlar.length + ' sonuç</p>' +
      '<div class="urun-izgara">' +
        bulunanlar.map(function (u, indeks) {
          return O.urunKarti(u, harita[u.id], { tembel: indeks >= 4 });
        }).join('') +
      '</div>'
    );
  }

  function cizAra(sepet, odakla) {
    document.title = 'Ürün ara - Üçler Center';
    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ara-ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="geri" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<form class="ara-girdi-kutu" role="search">' +
          '<span class="ara-girdi-simge" aria-hidden="true">' + O.simge('ara', 'simge-16') + '</span>' +
          '<label class="sr-only" for="ara-girdi">Ürün ara</label>' +
          '<input id="ara-girdi" class="ara-girdi" type="search" autocomplete="off" enterkeyhint="search" ' +
            'placeholder="Ürün ara…" value="' + O.kacir(aramaMetni) + '">' +
          '<button type="button" class="ara-temizle" data-islem="arama-temizle" aria-label="Aramayı temizle"' +
            (aramaMetni ? '' : ' hidden') + '>' + O.simge('kapat', 'simge-16') + '</button>' +
        '</form>' +
      '</div>';

    icerikEl.innerHTML =
      '<div class="ekran" id="ara-sonuc">' +
        '<h1 class="sr-only">Ürün ara</h1>' +
        aramaSonuclariHtml(aramaMetni, sepet) +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('ana', sepet.adet, aktifBenimSiparisim());

    if (odakla) {
      var girdi = document.getElementById('ara-girdi');
      if (girdi) {
        setTimeout(function () {
          try { girdi.focus(); } catch (e) {}
        }, 30);
      }
    }
  }

  function urunAltCubukHtml(urun, sepette, seciliMiktar, tukendi) {
    if (tukendi) {
      return (
        '<div class="alt-cubuk" data-urun-alt-durum="tukendi">' +
          '<button type="button" class="dugme dugme-ana" disabled>Tükendi</button>' +
        '</div>'
      );
    }
    if (sepette) {
      var azaltEtiket = sepette.miktar <= (urun.adim || 1) ? urun.ad + ' sepetten çıkar' : urun.ad + ' azalt';
      var miktarMetin = O.miktar(urun.birim, sepette.miktar);
      return (
        '<div class="alt-cubuk" data-urun-alt-durum="sepette">' +
          '<div class="alt-cubuk-urun-sepette">' +
            '<div class="miktar-ayar" data-miktar-kutu="' + O.kacir(urun.id) + '">' +
              '<button type="button" class="miktar-dugme" data-islem="azalt" data-urun-id="' + O.kacir(urun.id) + '" aria-label="' + O.kacir(azaltEtiket) + '">' + O.simge('eksi', 'simge-16') + '</button>' +
              '<button type="button" class="miktar-deger" data-islem="miktar-sec" data-urun-id="' + O.kacir(urun.id) + '" aria-label="Sepette ' + O.kacir(miktarMetin) + ', miktarı değiştir">Sepette ' + O.kacir(miktarMetin) + '</button>' +
              '<button type="button" class="miktar-dugme" data-islem="artir" data-urun-id="' + O.kacir(urun.id) + '" aria-label="' + O.kacir(urun.ad + ' artır') + '">' + O.simge('arti', 'simge-16') + '</button>' +
            '</div>' +
            '<a class="alt-cubuk-sepete-git" href="#/sepet">Sepete git</a>' +
          '</div>' +
        '</div>'
      );
    }
    var hesapTutar = urun.birim === 'kg'
      ? Math.round(urun.fiyat * seciliMiktar / 1000)
      : urun.fiyat * seciliMiktar;
    return (
      '<div class="alt-cubuk" data-urun-alt-durum="ekle">' +
        '<button type="button" class="dugme dugme-ana dugme-ana-iki" data-islem="urun-ekle" data-urun-id="' + O.kacir(urun.id) + '">' +
          '<span>Sepete ekle</span>' +
          '<span class="dugme-ana-tutar" data-urun-ekle-tutar>' + O.kacir(O.para(hesapTutar)) + '</span>' +
        '</button>' +
      '</div>'
    );
  }

  // Kısa süre dokunuş almaz: çift dokunuşun ikincisi, yerine gelen düğmeye basmasın. Klavye çalışır.
  function dokunusBeklet(el) {
    clearTimeout(el.dokunusZamanlayici);
    el.classList.add('dokunus-bekle');
    el.dokunusZamanlayici = setTimeout(function () { el.classList.remove('dokunus-bekle'); }, 400);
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

  function baskaMiktarGuncelle(dugme, urun, miktar) {
    var hazir = KILO_HAZIRLAR.indexOf(miktar) !== -1;
    var metin = O.miktar(urun.birim, miktar);
    dugme.classList.toggle('gramaj-dugme-secili', !hazir);
    dugme.textContent = hazir ? 'Başka miktar yaz' : metin;
    if (hazir) dugme.removeAttribute('aria-label');
    else dugme.setAttribute('aria-label', metin + ' seçili, başka miktar yaz');
  }

  function urunDetayYerindeGuncelle(id, sepet) {
    var kok = icerikEl.querySelector('[data-urun-detay="' + CSS.escape(id) + '"]');
    if (!kok) return false;
    var urun = motor.urun(id);
    if (!urun) return false;
    var tukendi = urun.stok === 0 || !urun.yayinda;
    if (kok.getAttribute('data-urun-tukendi') !== (tukendi ? '1' : '0')) return false;

    var harita = sepetHaritasi(sepet);
    var sepette = harita[urun.id];
    var seciliMiktar = sepette ? sepette.miktar : (urunSeciliMiktar[urun.id] || urun.ilk);

    // Üst sepet rozeti
    var sepetLink = ustEl.querySelector('.ust-bar-sag');
    if (sepetLink) {
      sepetLink.setAttribute('aria-label', 'Sepet' + (sepet.adet ? ' (' + sepet.adet + ' ürün)' : ''));
      var rozet = sepetLink.querySelector('.ust-sepet-rozet');
      if (sepet.adet > 0) {
        if (!rozet) {
          rozet = document.createElement('span');
          rozet.className = 'ust-sepet-rozet';
          sepetLink.appendChild(rozet);
        }
        rozet.textContent = String(sepet.adet);
      } else if (rozet) {
        rozet.parentNode.removeChild(rozet);
      }
    }

    // Fiyat
    var fiyatKutu = kok.querySelector('[data-urun-detay-fiyat]');
    if (fiyatKutu) {
      fiyatKutu.innerHTML = O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'buyuk' });
    }

    gorseliYenile(kok, '.urun-detay-gorsel', motor.gorsel(urun.id));

    // Gramaj seçili durumu
    var gramajlar = kok.querySelectorAll('[data-islem="urun-gramaj"]');
    for (var i = 0; i < gramajlar.length; i++) {
      var gd = Number(gramajlar[i].getAttribute('data-miktar'));
      gramajlar[i].classList.toggle('gramaj-dugme-secili', gd === seciliMiktar);
    }
    var baskaBtn = kok.querySelector('[data-islem="urun-baska-miktar"]');
    if (baskaBtn) baskaMiktarGuncelle(baskaBtn, urun, seciliMiktar);

    // Alt çubuk: mevcut durum aynıysa yerinde güncelle, değiştiyse odak koruyarak yenile
    var altKutu = altEl.querySelector('[data-urun-alt-durum]');
    var mevcutDurum = altKutu ? altKutu.getAttribute('data-urun-alt-durum') : '';
    var yeniDurum = tukendi ? 'tukendi' : (sepette ? 'sepette' : 'ekle');

    if (mevcutDurum === 'sepette' && yeniDurum === 'sepette') {
      var azaltBtn = altEl.querySelector('[data-islem="azalt"]');
      var degerBtn = altEl.querySelector('[data-islem="miktar-sec"]');
      var miktarMetin = O.miktar(urun.birim, sepette.miktar);
      if (azaltBtn) {
        azaltBtn.setAttribute('aria-label', sepette.miktar <= (urun.adim || 1) ? urun.ad + ' sepetten çıkar' : urun.ad + ' azalt');
      }
      if (degerBtn) {
        degerBtn.textContent = 'Sepette ' + miktarMetin;
        degerBtn.setAttribute('aria-label', 'Sepette ' + miktarMetin + ', miktarı değiştir');
      }
    } else if (mevcutDurum === 'ekle' && yeniDurum === 'ekle') {
      var tutarEl = altEl.querySelector('[data-urun-ekle-tutar]');
      if (tutarEl) {
        var tutar = urun.birim === 'kg'
          ? Math.round(urun.fiyat * seciliMiktar / 1000)
          : urun.fiyat * seciliMiktar;
        tutarEl.textContent = O.para(tutar);
      }
    } else {
      altEl.innerHTML = urunAltCubukHtml(urun, sepette, seciliMiktar, tukendi);
      dokunusBeklet(altEl.firstElementChild);
    }

    // Benzer ürün kartlarını yerinde güncelle
    urunKartlariniYerindeGuncelle(sepet);
    return true;
  }

  // 5. Ürün detayı
  function cizUrun(id, sepet) {
    var urun = motor.urun(id);
    if (!urun) {
      cizBulunamadi('Bu ürün bulunamadı.', sepet);
      return;
    }

    document.title = urun.ad + ' - Üçler Center';
    var kategoriler = motor.kategoriler();
    var kategori = kategoriler.find(function (k) { return k.id === urun.kategori; });
    var harita = sepetHaritasi(sepet);
    var sepette = harita[urun.id];
    var gorsel = motor.gorsel(urun.id);
    var tukendi = urun.stok === 0 || !urun.yayinda;

    var seciliMiktar = sepette ? sepette.miktar : (urunSeciliMiktar[urun.id] || urun.ilk);

    var benzerler = motor.urunler({ kategori: urun.kategori })
      .filter(function (u) { return u.id !== urun.id; })
      .slice(0, 4);

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="geri" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<span class="ust-bar-baslik">' + O.kacir(kategori ? kategori.ad : 'Ürün') + '</span>' +
        '<a class="ust-bar-sag" href="#/sepet" aria-label="Sepet' + (sepet.adet ? ' (' + sepet.adet + ' ürün)' : '') + '">' +
          O.simge('sepet') +
          (sepet.adet > 0 ? '<span class="ust-sepet-rozet">' + sepet.adet + '</span>' : '') +
        '</a>' +
      '</div>';

    var kiloSeciciHtml = '';
    if (!tukendi && urun.birim === 'kg') {
      kiloSeciciHtml =
        '<div class="alan-grup">' +
          '<span class="alan-etiket">Miktar seçin</span>' +
          '<div class="gramaj-secenekler" role="group" aria-label="Kilo seçenekleri">' +
            KILO_HAZIRLAR.map(function (gram) {
              var secili = seciliMiktar === gram;
              return (
                '<button type="button" class="gramaj-dugme' + (secili ? ' gramaj-dugme-secili' : '') + '" ' +
                  'data-islem="urun-gramaj" data-urun-id="' + O.kacir(urun.id) + '" data-miktar="' + gram + '">' +
                  O.kacir(O.miktar('kg', gram)) +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<button type="button" class="dugme dugme-ikincil" data-islem="urun-baska-miktar" data-urun-id="' + O.kacir(urun.id) + '"></button>' +
        '</div>';
    }

    var durumBilgiHtml = urun.birim === 'kg'
      ? '<p class="urun-detay-bilgi">Tartılı ürün, kilo ile satılır.</p>'
      : '';

    var tukendiUyari = !urun.yayinda
      ? '<div class="uyari-kutu">Bu ürün şu an satışta değil.</div>'
      : (urun.stok === 0 ? '<div class="uyari-kutu">Bu ürün şu an tükendi.</div>' : '');

    icerikEl.innerHTML =
      '<div class="ekran" data-urun-detay="' + O.kacir(urun.id) + '" data-urun-tukendi="' + (tukendi ? '1' : '0') + '">' +
        '<div class="urun-detay-gorsel-kutu">' +
          O.gorselHtml(gorsel, urun.ad, { genislik: 600, yukseklik: 600, tembel: false, sinif: 'urun-detay-gorsel' }) +
        '</div>' +
        '<div class="alan-grup">' +
          '<h1 class="urun-detay-baslik">' + O.kacir(urun.ad) + '</h1>' +
          '<div data-urun-detay-fiyat>' + O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'buyuk' }) + '</div>' +
          durumBilgiHtml +
        '</div>' +
        tukendiUyari +
        kiloSeciciHtml +
        (benzerler.length
          ? '<section aria-labelledby="benzer-baslik">' +
              '<h2 id="benzer-baslik" class="bolum-baslik" style="margin-bottom:10px">Aynı kategoriden</h2>' +
              '<div class="urun-izgara">' +
                benzerler.map(function (b) { return O.urunKarti(b, harita[b.id], { tembel: true }); }).join('') +
              '</div>' +
            '</section>'
          : '') +
      '</div>';

    var baskaBtn = icerikEl.querySelector('[data-islem="urun-baska-miktar"]');
    if (baskaBtn) baskaMiktarGuncelle(baskaBtn, urun, seciliMiktar);

    kabukEl.classList.add('uyg-kabuk-cubuk');
    altEl.innerHTML = urunAltCubukHtml(urun, sepette, seciliMiktar, tukendi);
  }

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

  function sepetOzetIcHtml(sepet, adres, teslimatAyar) {
    var teslimatEtiket = adres
      ? 'Teslimat (' + adres.mahalle + ', ' + O.km(adres.km) + ')'
      : 'Teslimat';

    var teslimatDegerHtml = !sepet.teslimat.uygun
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

    var ucretsizeKalanHtml = sepet.teslimat.ucretsizeKalan > 0
      ? '<p class="ozet-bilgi-not">Ücretsiz teslimat için ' + O.kacir(O.para(sepet.teslimat.ucretsizeKalan)) + ' daha ekleyin.</p>'
      : '';

    return (
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">Ara toplam</span>' +
        '<span class="ozet-deger">' + O.kacir(O.para(sepet.araToplam)) + '</span>' +
      '</div>' +
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">' + O.kacir(teslimatEtiket) + '</span>' +
        teslimatDegerHtml +
      '</div>' +
      '<div>' +
        '<button type="button" class="ozet-kademe-dugme" data-islem="kademe-ac" aria-expanded="' + (sepetKademeAcik ? 'true' : 'false') + '">' +
          O.simge('bilgi', 'simge-16') +
          '<span>Teslimat ücreti nasıl hesaplanır?</span>' +
        '</button>' +
      '</div>' +
      (sepetKademeAcik ? '<div class="ozet-kademe-kutu">' + O.teslimatKademeHtml(teslimatAyar) + '</div>' : '') +
      ucretsizeKalanHtml +
      ekUcretHtml +
      '<div class="ozet-ayirici"></div>' +
      '<div class="ozet-satir ozet-toplam">' +
        '<span>Toplam</span>' +
        '<span>' + O.kacir(O.para(sepet.toplam)) + '</span>' +
      '</div>'
    );
  }

  function sepetAltCubukHtml(sepet, teslimatAyar) {
    var engelMesaji = '';
    if (!sepet.siparisVerilebilir) {
      if (sepet.araToplam < teslimatAyar.enAzTutar) {
        var eksik = teslimatAyar.enAzTutar - sepet.araToplam;
        engelMesaji = 'En az sipariş ' + O.para(teslimatAyar.enAzTutar) + '. ' + O.para(eksik) + ' daha ekleyin.';
      } else {
        engelMesaji = sepet.engel || 'Sipariş tamamlanamıyor.';
      }
    }
    return (
      '<div class="alt-cubuk">' +
        (engelMesaji ? '<p class="alt-cubuk-uyari">' + O.kacir(engelMesaji) + '</p>' : '') +
        (sepet.siparisVerilebilir
          ? '<a class="dugme dugme-ana dugme-ana-iki" href="#/odeme">' +
              '<span>Siparişi tamamla</span>' +
              '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
            '</a>'
          : '<button type="button" class="dugme dugme-ana dugme-ana-iki" disabled>' +
              '<span>Siparişi tamamla</span>' +
              '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
            '</button>') +
      '</div>'
    );
  }

  function sepetYerindeGuncelle(sepet) {
    if (!sepet.adet) return false;
    var listeEl = icerikEl.querySelector('.sepet-liste');
    var ozetEl = icerikEl.querySelector('[data-sepet-ozet]');
    if (!listeEl || !ozetEl) return false;

    var mevcutMap = Object.create(null);
    var mevcutSatirlar = listeEl.querySelectorAll('[data-sepet-urun]');
    for (var i = 0; i < mevcutSatirlar.length; i++) {
      mevcutMap[mevcutSatirlar[i].getAttribute('data-sepet-urun')] = mevcutSatirlar[i];
    }

    var yeniIdler = Object.create(null);
    for (var j = 0; j < sepet.kalemler.length; j++) {
      var id = sepet.kalemler[j].urunId;
      if (!mevcutMap[id]) return false;
      yeniIdler[id] = true;
    }

    for (var k = 0; k < mevcutSatirlar.length; k++) {
      var eskiId = mevcutSatirlar[k].getAttribute('data-sepet-urun');
      if (!yeniIdler[eskiId] && mevcutSatirlar[k].parentNode) {
        mevcutSatirlar[k].parentNode.removeChild(mevcutSatirlar[k]);
      }
    }

    for (var m = 0; m < sepet.kalemler.length; m++) {
      var kalem = sepet.kalemler[m];
      var satir = mevcutMap[kalem.urunId];
      gorseliYenile(satir, '.sepet-gorsel', motor.gorsel(kalem.urunId));
      var birimEl = satir.querySelector('[data-sepet-birim]');
      if (birimEl) birimEl.textContent = O.para(kalem.fiyat) + ' / ' + kalem.etiket;

      var tutarEl = satir.querySelector('[data-sepet-tutar]');
      if (tutarEl) tutarEl.textContent = O.para(kalem.tutar);

      var etiket = O.miktar(kalem.birim, kalem.miktar);
      var degerBtn = satir.querySelector('.miktar-deger');
      if (degerBtn) {
        degerBtn.textContent = etiket;
        degerBtn.setAttribute('aria-label', kalem.ad + ' miktarını değiştir: ' + etiket);
      }
      var azaltBtn = satir.querySelector('[data-islem="azalt"]');
      if (azaltBtn) {
        azaltBtn.setAttribute('aria-label', kalem.miktar <= (kalem.adim || 1) ? kalem.ad + ' sepetten çıkar' : kalem.ad + ' azalt');
      }

      var sorunEl = satir.querySelector('[data-sepet-sorun]');
      if (sorunEl) {
        var sHtml = sepetSorunHtml(kalem);
        sorunEl.innerHTML = sHtml;
        sorunEl.hidden = !sHtml;
      }
    }

    var durum = motor.durum();
    var adres = motor.seciliAdres();
    ozetEl.innerHTML = sepetOzetIcHtml(sepet, adres, durum.teslimat);
    altEl.innerHTML = sepetAltCubukHtml(sepet, durum.teslimat);
    return true;
  }

  // 6. Sepet
  function cizSepet(sepet) {
    document.title = 'Sepet - Üçler Center';
    var durum = motor.durum();
    var adres = motor.seciliAdres();
    var teslimatAyar = durum.teslimat;

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="geri" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<h1 class="ust-bar-baslik">Sepet</h1>' +
        (sepet.adet > 0
          ? '<button type="button" class="ust-bar-metin-dugme" data-islem="sepet-bosalt">Temizle</button>'
          : '<span class="ust-bar-bos" aria-hidden="true"></span>') +
      '</div>';

    if (!sepet.adet) {
      icerikEl.innerHTML =
        '<div class="ekran ekran-bos">' +
          '<div class="bos-ekran">' +
            '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('sepet', 'simge-36') + '</div>' +
            '<h2 class="bos-ekran-baslik">Sepetiniz boş</h2>' +
            '<p class="bos-ekran-metin">Alışverişe başlamak için ürün ekleyin.</p>' +
            '<a class="dugme dugme-ana bos-ekran-dugme" href="#/">Alışverişe başla</a>' +
          '</div>' +
        '</div>';
      kabukEl.classList.remove('uyg-kabuk-cubuk');
      altEl.innerHTML = sekmelerHtml('sepet', 0, aktifBenimSiparisim());
      return;
    }

    var satirlarHtml = sepet.kalemler.map(function (k, indeks) {
      var gorsel = motor.gorsel(k.urunId);
      var sorunHtml = sepetSorunHtml(k);

      return (
        '<article class="sepet-satir" data-sepet-urun="' + O.kacir(k.urunId) + '">' +
          '<div class="sepet-satir-ana">' +
            '<a class="sepet-gorsel-bag" href="#/urun/' + encodeURIComponent(k.urunId) + '">' +
              O.gorselHtml(gorsel, k.ad, { genislik: 120, yukseklik: 120, tembel: indeks >= 4, sinif: 'sepet-gorsel' }) +
            '</a>' +
            '<div class="sepet-govde">' +
              '<div class="sepet-ust-satir">' +
                '<div class="sepet-bilgi">' +
                  '<a class="sepet-ad" href="#/urun/' + encodeURIComponent(k.urunId) + '">' + O.kacir(k.ad) + '</a>' +
                  '<span class="sepet-birim-fiyat" data-sepet-birim>' + O.kacir(O.para(k.fiyat) + ' / ' + k.etiket) + '</span>' +
                '</div>' +
                '<button type="button" class="sepet-sil" data-islem="sepet-sil" data-urun-id="' + O.kacir(k.urunId) + '" aria-label="' + O.kacir(k.ad + ' sepetten çıkar') + '">' +
                  O.simge('cop', 'simge-16') +
                '</button>' +
              '</div>' +
              '<div class="sepet-alt-satir">' +
                '<div class="sepet-ayar-kutu">' + O.miktarKontrolHtml(k, k.miktar, { acik: true }) + '</div>' +
                '<span class="sepet-satir-tutar" data-sepet-tutar>' + O.kacir(O.para(k.tutar)) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="sepet-sorun-kutu" data-sepet-sorun' + (sorunHtml ? '' : ' hidden') + '>' + sorunHtml + '</div>' +
        '</article>'
      );
    }).join('');

    icerikEl.innerHTML =
      '<div class="ekran ekran-bolum-zemin">' +
        '<div class="sepet-liste">' + satirlarHtml + '</div>' +
        '<div class="ozet-kutu" data-sepet-ozet>' + sepetOzetIcHtml(sepet, adres, teslimatAyar) + '</div>' +
        '<p class="ornek-dipnot">Ürün ve fiyatlar örnektir.</p>' +
      '</div>';

    kabukEl.classList.add('uyg-kabuk-cubuk');
    altEl.innerHTML = sepetAltCubukHtml(sepet, teslimatAyar);
  }

  function odemeAdresIcHtml(sepet, adres) {
    var adresHtml = adres
      ? '<p style="font-weight:700">' + O.kacir(adresMetni(adres)) + '</p>' +
        '<p class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(adres)) + '</p>'
      : '<p class="adres-kart-detay">Kayıtlı adres seçilmedi.</p>';
    var uzakUyari = !sepet.teslimat.uygun
      ? '<div class="uyari-kutu">' + O.kacir(sepet.teslimat.neden || 'Bu adrese teslimat yapılamıyor.') + ' Başka bir adres seçin.</div>'
      : '';
    return adresHtml + uzakUyari;
  }

  function odemeOzetIcHtml(sepet, adres) {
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

    return (
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">Ara toplam (' + sepet.adet + ' ürün)</span>' +
        '<span class="ozet-deger">' + O.kacir(O.para(sepet.araToplam)) + '</span>' +
      '</div>' +
      '<div class="ozet-satir">' +
        '<span class="ozet-etiket">Teslimat' + (adres ? ' (' + O.kacir(adres.mahalle + ', ' + O.km(adres.km)) + ')' : '') + '</span>' +
        teslimatDeger +
      '</div>' +
      ekUcretHtml +
      '<div class="ozet-ayirici"></div>' +
      '<div class="ozet-satir ozet-toplam">' +
        '<span>Toplam</span>' +
        '<span>' + O.kacir(O.para(sepet.toplam)) + '</span>' +
      '</div>'
    );
  }

  function odemeAltCubukHtml(sepet, teslimatAyar) {
    var engelMesaji = '';
    if (!sepet.siparisVerilebilir) {
      if (sepet.araToplam < teslimatAyar.enAzTutar) {
        engelMesaji = 'En az sipariş ' + O.para(teslimatAyar.enAzTutar) + '.';
      } else {
        engelMesaji = sepet.engel || 'Sipariş verilemiyor.';
      }
    }
    return (
      '<div class="alt-cubuk">' +
        (engelMesaji ? '<p class="alt-cubuk-uyari">' + O.kacir(engelMesaji) + '</p>' : '') +
        '<button type="button" class="dugme dugme-ana dugme-ana-iki" data-islem="siparis-ver"' +
          (odemeSuruyor || !sepet.siparisVerilebilir ? ' disabled' : '') +
          (odemeSuruyor ? ' aria-busy="true"' : '') + '>' +
          '<span>' + (odemeSuruyor ? 'Ödeme onaylanıyor…' : 'Siparişi ver') + '</span>' +
          '<span class="dugme-ana-tutar">' + O.kacir(O.para(sepet.toplam)) + '</span>' +
        '</button>' +
      '</div>'
    );
  }

  function odemeYerindeGuncelle(sepet) {
    if (!sepet.adet) return false;
    var kok = icerikEl.querySelector('[data-odeme-ekran]');
    if (!kok || !document.getElementById('siparis-not')) return false;

    var adres = motor.seciliAdres();
    var teslimatAyar = motor.durum().teslimat;

    kok.querySelector('[data-islem="adres-ac"]').disabled = odemeSuruyor;
    document.getElementById('siparis-not').disabled = odemeSuruyor;

    var adresEl = kok.querySelector('[data-odeme-adres]');
    if (adresEl) adresEl.innerHTML = odemeAdresIcHtml(sepet, adres);

    var ozetEl = kok.querySelector('[data-odeme-ozet]');
    if (ozetEl) ozetEl.innerHTML = odemeOzetIcHtml(sepet, adres);

    altEl.innerHTML = odemeAltCubukHtml(sepet, teslimatAyar);
    return true;
  }

  // 7. Ödeme / Sipariş onayı
  function cizOdeme(sepet) {
    document.title = 'Sipariş onayı - Üçler Center';
    var adres = motor.seciliAdres();
    var teslimatAyar = motor.durum().teslimat;

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="geri" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<h1 class="ust-bar-baslik">Sipariş onayı</h1>' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
      '</div>';

    if (!sepet.adet) {
      icerikEl.innerHTML =
        '<div class="ekran ekran-bos">' +
          '<div class="bos-ekran">' +
            '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('sepet', 'simge-36') + '</div>' +
            '<h2 class="bos-ekran-baslik">Sepetiniz boş</h2>' +
            '<p class="bos-ekran-metin">Sipariş vermek için önce sepete ürün ekleyin.</p>' +
            '<a class="dugme dugme-ana bos-ekran-dugme" href="#/">Alışverişe başla</a>' +
          '</div>' +
        '</div>';
      kabukEl.classList.remove('uyg-kabuk-cubuk');
      altEl.innerHTML = sekmelerHtml('sepet', 0, aktifBenimSiparisim());
      return;
    }

    icerikEl.innerHTML =
      '<div class="ekran ekran-bolum-zemin" data-odeme-ekran>' +
        '<section class="bilgi-kutu" aria-labelledby="odeme-adres-baslik">' +
          '<div class="bilgi-kutu-ust">' +
            '<h2 id="odeme-adres-baslik" class="bilgi-kutu-baslik">Teslimat adresi</h2>' +
            '<button type="button" class="dugme-metin" data-islem="adres-ac">Değiştir</button>' +
          '</div>' +
          '<div class="odeme-adres-icerik" data-odeme-adres>' + odemeAdresIcHtml(sepet, adres) + '</div>' +
        '</section>' +

        '<section class="bilgi-kutu" aria-labelledby="odeme-not-baslik">' +
          '<label id="odeme-not-baslik" class="bilgi-kutu-baslik" for="siparis-not">Sipariş notu (isteğe bağlı)</label>' +
          '<textarea id="siparis-not" class="girdi" rows="2" maxlength="200" placeholder="Kapıda zili çalmayın, domatesler sert olsun…">' + O.kacir(odemeNotu) + '</textarea>' +
        '</section>' +

        '<section class="bilgi-kutu" aria-labelledby="odeme-yontem-baslik">' +
          '<h2 id="odeme-yontem-baslik" class="bilgi-kutu-baslik">Ödeme</h2>' +
          '<div class="odeme-kart-satir">' +
            O.simge('kart', 'simge-22') +
            '<div class="odeme-kart-metin">' +
              '<span class="odeme-kart-baslik">Kartla ödeme</span>' +
              '<p class="odeme-kart-aciklama">Gerçek uygulamada bankanın güvenli ödeme sayfası açılır. Bu örnekte kart bilgisi istenmez.</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="ozet-kutu" aria-label="Tutar dökümü" data-odeme-ozet>' +
          odemeOzetIcHtml(sepet, adres) +
        '</section>' +
      '</div>';

    kabukEl.classList.add('uyg-kabuk-cubuk');
    altEl.innerHTML = odemeAltCubukHtml(sepet, teslimatAyar);
  }

  // 8. Sipariş detayı ve canlı takip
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

  function siparisYerindeGuncelle(kod, sepet) {
    var kok = icerikEl.querySelector('[data-siparis-detay="' + CSS.escape(kod) + '"]');
    if (!kok) return false;
    var kutularEl = kok.querySelector('.takip-kutular');
    var siparis = motor.siparis(kod);
    if (!siparis || !kutularEl || siparis.durum === 'iptal') return false;

    izlenenSiparisDurum = { kod: siparis.kod, durum: siparis.durum };
    var baslik = siparisBaslikMetni(siparis.durum);
    document.title = siparis.kod + ', ' + baslik;

    var baslikEl = kok.querySelector('.siparis-durum-baslik');
    if (baslikEl) baslikEl.textContent = baslik;

    var ipucuEl = kok.querySelector('[data-takip-ipucu]');
    if (ipucuEl) ipucuEl.hidden = siparis.durum !== 'yeni';

    for (var i = 0; i < TAKIP_ADIMLARI.length; i++) {
      var adim = TAKIP_ADIMLARI[i];
      var kutuEl = kutularEl.querySelector('[data-takip-adim="' + adim.anahtar + '"]');
      if (!kutuEl) continue;
      var durumSinif = takipAdimDurumu(siparis.durum, adim.anahtar);
      kutuEl.classList.toggle('takip-kutu-bitti', durumSinif === 'bitti');
      kutuEl.classList.toggle('takip-kutu-etkin', durumSinif === 'etkin');
      kutuEl.classList.toggle('takip-kutu-bekleyen', durumSinif === 'bekleyen');
      if (durumSinif === 'etkin') kutuEl.setAttribute('aria-current', 'step');
      else kutuEl.removeAttribute('aria-current');

      var onayEl = kutuEl.querySelector('.takip-onay');
      if (onayEl) onayEl.hidden = durumSinif !== 'bitti';

      var saatEl = kutuEl.querySelector('[data-takip-saat]');
      var zaman = siparis.zamanlar[adim.anahtar];
      if (saatEl) saatEl.textContent = zaman ? O.saat(zaman) : '';
    }

    var islemKutu = kok.querySelector('[data-siparis-islem]');
    if (islemKutu) {
      var dugmeHtml = siparisIslemDugmesiHtml(siparis);
      islemKutu.innerHTML = dugmeHtml;
      islemKutu.hidden = !dugmeHtml;
    }

    altEl.innerHTML = sekmelerHtml('siparisler', sepet.adet, aktifBenimSiparisim());
    return true;
  }

  function cizSiparis(kod, sepet) {
    var siparis = motor.siparis(kod);
    if (!siparis || !siparis.benim) {
      izlenenSiparisDurum = { kod: null, durum: null };
      cizBulunamadi('Bu sipariş bulunamadı.', sepet);
      return;
    }

    izlenenSiparisDurum = { kod: siparis.kod, durum: siparis.durum };
    var baslik = siparisBaslikMetni(siparis.durum);
    document.title = siparis.kod + ', ' + baslik;

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<button type="button" class="ust-bar-sol" data-islem="siparis-geri" data-kod="' + O.kacir(siparis.kod) + '" aria-label="Geri">' + O.simge('geri') + '</button>' +
        '<span class="ust-bar-baslik">' + O.kacir(siparis.kod) + '</span>' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
      '</div>';

    var takipHtml = '';
    if (siparis.durum === 'iptal') {
      takipHtml =
        '<div class="takip-iptal-kutu" role="status">' +
          '<span class="takip-iptal-sol">' +
            '<span class="takip-iptal-simge" aria-hidden="true">' + O.simge('kapat', 'simge-16') + '</span>' +
            '<span class="takip-iptal-metin">' +
              '<strong>İptal edildi</strong>' +
              (siparis.iptalNedeni ? '<span class="takip-iptal-neden">' + O.kacir(siparis.iptalNedeni) + '</span>' : '') +
            '</span>' +
          '</span>' +
          '<span class="takip-iptal-saat">' + O.kacir(O.saat(siparis.zamanlar.iptal)) + '</span>' +
        '</div>';
    } else {
      takipHtml =
        '<ol class="takip-kutular" aria-label="Sipariş aşamaları">' +
          TAKIP_ADIMLARI.map(function (adim) {
            var durumSinif = takipAdimDurumu(siparis.durum, adim.anahtar);
            var zaman = siparis.zamanlar[adim.anahtar];
            var bittiMi = durumSinif === 'bitti';
            var etkinMi = durumSinif === 'etkin';
            return (
              '<li class="takip-kutu takip-kutu-' + durumSinif + '" data-takip-adim="' + adim.anahtar + '"' +
                (etkinMi ? ' aria-current="step"' : '') + '>' +
                '<span class="takip-onay" aria-hidden="true"' + (bittiMi ? '' : ' hidden') + '>' + O.simge('onay', 'simge-16') + '</span>' +
                '<span class="takip-simge" aria-hidden="true">' + O.simge(adim.simge, 'simge-28') + '</span>' +
                '<span class="takip-ad">' + O.kacir(adim.ad) + '</span>' +
                '<span class="takip-saat" data-takip-saat>' + (zaman ? O.kacir(O.saat(zaman)) : '') + '</span>' +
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
      '<div class="ekran ekran-bolum-zemin" data-siparis-detay="' + O.kacir(siparis.kod) + '">' +
        '<section class="bilgi-kutu takip-kart">' +
          '<div class="takip-baslik-grup">' +
            '<h1 class="siparis-durum-baslik">' + O.kacir(baslik) + '</h1>' +
            (siparis.durum !== 'iptal'
              ? '<p class="siparis-durum-ipucu" data-takip-ipucu' + (siparis.durum === 'yeni' ? '' : ' hidden') + '>Market hazırlamaya başlayınca burada görünür.</p>'
              : '') +
            '<p class="siparis-durum-alt">' + O.kacir(O.tarihSaat(siparis.zamanlar.yeni)) + '</p>' +
          '</div>' +
          takipHtml +
        '</section>' +

        '<section class="bilgi-kutu" aria-labelledby="sip-adres-baslik">' +
          '<h2 id="sip-adres-baslik" class="bilgi-kutu-baslik">Teslimat adresi</h2>' +
          '<p style="font-weight:700">' + O.kacir(adresMetni(siparis.adres)) + '</p>' +
          '<p class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(siparis.adres)) + '</p>' +
          (siparis.not ? '<p class="adres-kart-detay">Not: ' + O.kacir(siparis.not) + '</p>' : '') +
        '</section>' +

        '<section class="bilgi-kutu" aria-labelledby="sip-urun-baslik">' +
          '<h2 id="sip-urun-baslik" class="bilgi-kutu-baslik">Ürünler (' + siparis.kalemler.length + ')</h2>' +
          '<div>' +
            siparis.kalemler.map(function (k) {
              return (
                '<div class="siparis-kalem-satir">' +
                  O.gorselHtml(motor.gorsel(k.urunId), k.ad, { genislik: 88, yukseklik: 88, tembel: true, sinif: 'siparis-kalem-gorsel' }) +
                  '<div class="siparis-kalem-bilgi">' +
                    '<div class="siparis-kalem-ad">' + O.kacir(k.ad) + '</div>' +
                    '<div class="siparis-kalem-miktar">' + O.kacir(O.miktar(k.birim, k.miktar)) + '</div>' +
                  '</div>' +
                  '<span class="siparis-kalem-tutar">' + O.kacir(O.para(k.tutar)) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="bilgi-kutu" aria-label="Tutar dökümü">' +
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
        '</section>' +

        '<div data-siparis-islem' + (islemDugmesi ? '' : ' hidden') + '>' + islemDugmesi + '</div>' +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('siparisler', sepet.adet, aktifBenimSiparisim());
  }

  // 9. Siparişlerim
  function cizSiparisler(sepet) {
    document.title = 'Siparişlerim - Üçler Center';
    var siparisler = motor.siparisler({ kimin: 'ben' });

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
        '<h1 class="ust-bar-baslik">Siparişlerim</h1>' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
      '</div>';

    if (!siparisler.length) {
      icerikEl.innerHTML =
        '<div class="ekran ekran-bos">' +
          '<div class="bos-ekran">' +
            '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('siparisler', 'simge-36') + '</div>' +
            '<h2 class="bos-ekran-baslik">Henüz siparişiniz yok</h2>' +
            '<p class="bos-ekran-metin">Verdiğiniz siparişleri buradan takip edebilirsiniz.</p>' +
            '<a class="dugme dugme-ana bos-ekran-dugme" href="#/">Alışverişe başla</a>' +
          '</div>' +
        '</div>';
    } else {
      icerikEl.innerHTML =
        '<div class="ekran ekran-bolum-zemin">' +
          siparisler.map(function (s) {
            var gorunenler = s.kalemler.slice(0, 4);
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
                      genislik: 80,
                      yukseklik: 80,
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

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('siparisler', sepet.adet, aktifBenimSiparisim());
  }

  // 10. Hesabım
  function cizHesabim(sepet) {
    document.title = 'Hesabım - Üçler Center';
    var durum = motor.durum();
    var adresler = motor.adresler();
    var secili = motor.seciliAdres();
    var seciliId = secili ? secili.id : null;
    var benimSiparisSayisi = motor.siparisler({ kimin: 'ben' }).length;
    var enUzak = durum.teslimat.kademeler[durum.teslimat.kademeler.length - 1].kmUst;
    var acikEkler = durum.teslimat.ekUcretler.filter(function (e) { return e.acik; });

    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
        '<h1 class="ust-bar-baslik">Hesabım</h1>' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
      '</div>';

    var adreslerHtml = adresler.map(function (a) {
      var seciliMi = a.id === seciliId;
      var uzak = a.km > enUzak;
      var silDugme = adresler.length > 1
        ? '<button type="button" class="adres-sil-dugme" data-islem="adres-sil" data-adres-id="' + O.kacir(a.id) + '" ' +
            'data-adres-ad="' + O.kacir(a.ad) + '" aria-label="' + O.kacir(a.ad + ' adresini sil') + '">' +
            O.simge('cop', 'simge-16') +
          '</button>'
        : '';
      return (
        '<div class="adres-kart' + (seciliMi ? ' adres-kart-secili' : '') + '">' +
          '<button type="button" class="adres-kart-sec-dugme" data-islem="hesap-adres-sec" data-adres-id="' + O.kacir(a.id) + '">' +
            '<span class="adres-kart-baslik">' +
              '<span>' + O.kacir(a.ad) + '</span>' +
              (seciliMi ? '<span class="adres-secili-rozet">Seçili</span>' : '') +
            '</span>' +
            '<span class="adres-kart-detay">' + O.kacir(a.mahalle + ' (' + O.km(a.km) + ')') + (uzak ? ' (teslimat yok)' : '') + '</span>' +
            '<span class="adres-kart-detay">' + O.kacir(O.acikAdresMetni(a)) + '</span>' +
          '</button>' +
          silDugme +
        '</div>'
      );
    }).join('');

    icerikEl.innerHTML =
      '<div class="ekran ekran-bolum-zemin">' +
        '<section class="bilgi-kutu">' +
          '<p class="bilgi-kutu-baslik">' + O.kacir(durum.musteri.ad) + '</p>' +
        '</section>' +

        '<section class="bilgi-kutu" aria-labelledby="hesap-adres-baslik">' +
          '<div class="bilgi-kutu-ust">' +
            '<h2 id="hesap-adres-baslik" class="bilgi-kutu-baslik">Adreslerim</h2>' +
            '<button type="button" class="dugme-metin" data-islem="adres-ekle-ac">Yeni ekle</button>' +
          '</div>' +
          '<div class="alan-grup">' + adreslerHtml + '</div>' +
          (adresler.length === 1 ? '<p class="adres-kart-detay">Son kayıtlı adres silinemez.</p>' : '') +
        '</section>' +

        '<a class="hesap-satir" href="#/siparisler">' +
          '<span>Siparişlerim</span>' +
          '<span class="hesap-satir-sag">' +
            '<span>' + benimSiparisSayisi + ' sipariş</span>' +
            O.simge('ileri', 'simge-16') +
          '</span>' +
        '</a>' +

        '<section class="bilgi-kutu" aria-labelledby="hesap-teslimat-baslik">' +
          '<h2 id="hesap-teslimat-baslik" class="bilgi-kutu-baslik">Teslimat ücretleri</h2>' +
          O.teslimatKademeHtml(durum.teslimat) +
          (acikEkler.length
            ? '<div class="ozet-ayirici"></div><div class="kademe-liste">' +
                acikEkler.map(function (e) {
                  return '<div class="kademe-satir"><span>' + O.kacir(e.ad) + '</span><strong>' + O.kacir(O.para(e.tutar)) + '</strong></div>';
                }).join('') +
              '</div>'
            : '') +
        '</section>' +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('hesabim', sepet.adet, aktifBenimSiparisim());
  }

  // Olmayan adres / ürün / kategori / sipariş
  function cizBulunamadi(aciklama, sepet) {
    document.title = 'Sayfa bulunamadı';
    ustEl.className = 'uyg-ust';
    ustEl.innerHTML =
      '<div class="ust-bar">' +
        '<a class="ust-bar-sol" href="#/" aria-label="Ana sayfa">' + O.simge('geri') + '</a>' +
        '<span class="ust-bar-baslik">Bulunamadı</span>' +
        '<span class="ust-bar-bos" aria-hidden="true"></span>' +
      '</div>';

    icerikEl.innerHTML =
      '<div class="ekran ekran-bos">' +
        '<div class="bos-ekran">' +
          '<div class="bos-ekran-simge" aria-hidden="true">' + O.simge('bilgi', 'simge-36') + '</div>' +
          '<h1 class="bos-ekran-baslik">' + O.kacir(aciklama || 'Aradığınız sayfa bulunamadı.') + '</h1>' +
          '<a class="dugme dugme-ana bos-ekran-dugme" href="#/">Ana sayfaya dön</a>' +
        '</div>' +
      '</div>';

    kabukEl.classList.remove('uyg-kabuk-cubuk');
    altEl.innerHTML = sekmelerHtml('ana', sepet.adet, aktifBenimSiparisim());
  }

  // Kartları yerinde güncelle (zıplama ve odak kaybı olmadan)
  function urunKartlariniYerindeGuncelle(sepet, odaklanan) {
    var harita = sepetHaritasi(sepet);
    var kartlar = icerikEl.querySelectorAll('[data-urun-kart]');
    for (var i = 0; i < kartlar.length; i++) {
      var id = kartlar[i].getAttribute('data-urun-kart');
      var urun = motor.urun(id);
      if (!urun) continue;
      kartlar[i].classList.toggle('urun-kart-tukendi', urun.stok === 0 || !urun.yayinda);
      kartlar[i].querySelector('.urun-kart-fiyat').innerHTML = O.fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'orta' });
      gorseliYenile(kartlar[i], '.urun-kart-gorsel', motor.gorsel(id));
      var islemEl = kartlar[i].querySelector('.urun-kart-islem');
      if (islemEl) {
        var sepetteydi = kartlar[i].classList.contains('urun-kart-sepette');
        islemEl.innerHTML = O.urunKartiIslemHtml(urun, harita[id]);
        var sepette = Boolean(islemEl.querySelector('.miktar-ayar'));
        kartlar[i].classList.toggle('urun-kart-sepette', sepette);
        if (sepetteydi && !sepette) dokunusBeklet(kartlar[i]);
      }
    }

    // Sekme çubuğundaki sepet sayısını güncelle
    var sepetSekme = altEl.querySelector('.sekme[href="#/sepet"] .sekme-simge-kutu');
    if (sepetSekme) {
      var rozet = sepetSekme.querySelector('[data-sepet-rozet]');
      if (sepet.adet > 0) {
        if (!rozet) {
          rozet = document.createElement('span');
          rozet.className = 'sekme-rozet';
          rozet.setAttribute('data-sepet-rozet', '');
          sepetSekme.appendChild(rozet);
        }
        rozet.textContent = String(sepet.adet);
      } else if (rozet) {
        rozet.parentNode.removeChild(rozet);
      }
    }

    if (odaklanan && odaklanan.urunId) {
      var hedefIslem = odaklanan.islem === 'ekle' ? 'artir' : odaklanan.islem;
      var hedef = icerikEl.querySelector(
        '[data-urun-kart="' + odaklanan.urunId + '"] [data-islem="' + hedefIslem + '"]'
      ) || icerikEl.querySelector(
        '[data-urun-kart="' + odaklanan.urunId + '"] [data-islem="ekle"]'
      );
      if (hedef) hedef.focus();
    }
  }

  function odakDurumuAl() {
    var aktif = document.activeElement;
    if (!aktif || !kabukEl.contains(aktif) || aktif === icerikEl || aktif === document.body) return null;
    var bilgi = {
      el: aktif,
      id: aktif.id || '',
      tag: aktif.tagName,
      islem: aktif.getAttribute('data-islem'),
      urunId: aktif.getAttribute('data-urun-id'),
      adresId: aktif.getAttribute('data-adres-id'),
      deger: null,
      bas: null,
      son: null,
      yon: null,
    };
    if (aktif.tagName === 'INPUT' || aktif.tagName === 'TEXTAREA') {
      bilgi.deger = aktif.value;
      try {
        bilgi.bas = aktif.selectionStart;
        bilgi.son = aktif.selectionEnd;
        bilgi.yon = aktif.selectionDirection || 'none';
      } catch (e) {}
    }
    return bilgi;
  }

  function odakDurumuGeriYukle(bilgi) {
    if (!bilgi) return;
    if (bilgi.el && bilgi.el.isConnected) return;

    var hedef = null;
    if (bilgi.id) {
      hedef = document.getElementById(bilgi.id);
    }
    if (!hedef && bilgi.islem) {
      var adaylar = kabukEl.querySelectorAll('[data-islem]');
      for (var i = 0; i < adaylar.length; i++) {
        var el = adaylar[i];
        if (el.disabled) continue;
        if (el.getAttribute('data-islem') !== bilgi.islem) continue;
        if (bilgi.urunId !== null ? el.getAttribute('data-urun-id') !== bilgi.urunId : el.hasAttribute('data-urun-id')) continue;
        if (bilgi.adresId !== null ? el.getAttribute('data-adres-id') !== bilgi.adresId : el.hasAttribute('data-adres-id')) continue;
        hedef = el;
        break;
      }
    }
    if (!hedef || hedef.disabled) return;

    if ((hedef.tagName === 'INPUT' || hedef.tagName === 'TEXTAREA') && bilgi.deger !== null && hedef.value !== bilgi.deger) {
      hedef.value = bilgi.deger;
    }
    try {
      hedef.focus({ preventScroll: true });
    } catch (e) {
      try { hedef.focus(); } catch (e2) {}
    }
    if ((hedef.tagName === 'INPUT' || hedef.tagName === 'TEXTAREA') && bilgi.bas !== null && typeof hedef.setSelectionRange === 'function') {
      try {
        hedef.setSelectionRange(bilgi.bas, bilgi.son, bilgi.yon || 'none');
      } catch (e) {}
    }
  }

  function odagiEkranaTasi() {
    var baslik = kabukEl.querySelector('h1');
    if (baslik) baslik.tabIndex = -1;
    (baslik || icerikEl).focus({ preventScroll: true });
  }

  function yatayKonumlar() {
    return Array.prototype.map.call(kabukEl.querySelectorAll('.yatay-raf, .kat-serit'), function (el) { return el.scrollLeft; });
  }

  function ciz(secenek) {
    var ayar = secenek || {};
    var rota = rotaCoz(location.hash);
    var sepet = motor.sepet();
    var rotaDegisti = rota.ham !== sonRota;
    var odakDurumu = rotaDegisti ? null : odakDurumuAl();

    if (rotaDegisti && rota.ad === 'odeme') O.basisiBeklet(1000);

    if (rotaDegisti && sonRota) {
      kaydirmaKonumlari[sonRota] = icerikEl.scrollTop;
    }

    if (rotaDegisti && rota.ad === 'siparis') {
      if (!siparisGeriHedef[rota.kod]) {
        if (sonRota === '#/siparisler' || sonRota === '#/') {
          siparisGeriHedef[rota.kod] = 'geri';
        } else {
          siparisGeriHedef[rota.kod] = '#/siparisler';
        }
      }
    }

    if (rota.ad !== 'siparis') {
      izlenenSiparisDurum = { kod: null, durum: null };
    }

    var yerindeGuncellendi = false;
    if (!rotaDegisti && !ayar.tamCiz) {
      if (rota.ad === 'sepet') yerindeGuncellendi = sepetYerindeGuncelle(sepet);
      else if (rota.ad === 'odeme') yerindeGuncellendi = odemeYerindeGuncelle(sepet);
      else if (rota.ad === 'urun') yerindeGuncellendi = urunDetayYerindeGuncelle(rota.id, sepet);
      else if (rota.ad === 'siparis') yerindeGuncellendi = siparisYerindeGuncelle(rota.kod, sepet);
    }

    if (!yerindeGuncellendi) {
      var yatay = rotaDegisti ? [] : yatayKonumlar();
      icerikEl.classList.toggle('uyg-icerik-yeni', rotaDegisti);
      if (rota.ad === 'ana') cizAna(sepet);
      else if (rota.ad === 'kategoriler') cizKategoriler(sepet);
      else if (rota.ad === 'kategori') cizKategori(rota.id, sepet);
      else if (rota.ad === 'ara') cizAra(sepet, rotaDegisti);
      else if (rota.ad === 'urun') cizUrun(rota.id, sepet);
      else if (rota.ad === 'sepet') cizSepet(sepet);
      else if (rota.ad === 'odeme') cizOdeme(sepet);
      else if (rota.ad === 'siparis') cizSiparis(rota.kod, sepet);
      else if (rota.ad === 'siparisler') cizSiparisler(sepet);
      else if (rota.ad === 'hesabim') cizHesabim(sepet);
      else cizBulunamadi('Aradığınız sayfa bulunamadı.', sepet);
      if (yatay.length) {
        Array.prototype.forEach.call(kabukEl.querySelectorAll('.yatay-raf, .kat-serit'), function (el, i) { el.scrollLeft = yatay[i]; });
      }
    }

    if (rotaDegisti) {
      if (sonGecisDegisim) {
        sonGecisDegisim = false;
        if (rotaYigini.length) {
          rotaYigini[rotaYigini.length - 1] = rota.ham;
        } else {
          rotaYigini.push(rota.ham);
        }
        icerikEl.scrollTop = 0;
      } else {
        var oncekiIndeks = rotaYigini.length >= 2 ? rotaYigini.length - 2 : -1;
        var geriGeldi = oncekiIndeks >= 0 && rotaYigini[oncekiIndeks] === rota.ham;
        if (geriGeldi) {
          rotaYigini.pop();
          icerikEl.scrollTop = kaydirmaKonumlari[rota.ham] || 0;
        } else {
          if (rotaYigini[rotaYigini.length - 1] !== rota.ham) {
            rotaYigini.push(rota.ham);
          }
          icerikEl.scrollTop = 0;
        }
      }
      if (sonRota && rota.ad !== 'ara') odagiEkranaTasi();
      sonRota = rota.ham;
    } else {
      if (ayar.kaydirmaKoru !== undefined) {
        icerikEl.scrollTop = ayar.kaydirmaKoru;
      }
      odakDurumuGeriYukle(odakDurumu);
    }
  }

  // Sepet değişimini yerinde mi yoksa tam mı çizeceğine karar veren yardımcı
  var yerindeIslemAktif = false;

  function sepetIslemYap(fn, odaklanan) {
    var rota = rotaCoz(location.hash);
    var yerindeUygun = rota.ad === 'ana' || rota.ad === 'kategori' || rota.ad === 'ara';
    yerindeIslemAktif = yerindeUygun;
    try {
      fn();
      if (yerindeUygun) {
        urunKartlariniYerindeGuncelle(motor.sepet(), odaklanan);
      }
    } catch (e) {
      O.bildirim(e && e.message ? e.message : 'İşlem yapılamadı.');
    } finally {
      yerindeIslemAktif = false;
    }
  }

  function sepettenCikarBildirimli(urunId, odaklanan) {
    var sepet = motor.sepet();
    var kalem = sepet.kalemler.find(function (k) { return k.urunId === urunId; });
    if (!kalem) return;
    var eskiMiktar = kalem.miktar;
    var urunAd = kalem.ad;

    sepetIslemYap(function () {
      motor.sepettenSil(urunId);
    }, odaklanan);
    silmeBasisiniBeklet();

    O.bildirim(urunAd + ' sepetten çıkarıldı.', {
      geriAl: function () {
        try {
          motor.miktarYaz(urunId, eskiMiktar);
        } catch (e) {
          O.bildirim(e && e.message ? e.message : 'Geri alınamadı.');
        }
      },
    });
  }

  // Motor aboneliği (panelden gelen canlı güncellemeler dahil)
  motor.abone(function () {
    // Sepete giren ürünün önceki seçimi unutulur; sepetten çıkınca ilk miktarla başlar
    motor.sepet().kalemler.forEach(function (k) { delete urunSeciliMiktar[k.urunId]; });
    if (yerindeIslemAktif || siparisYonlendiriliyor) return;

    var rota = rotaCoz(location.hash);
    if (rota.ad === 'siparis' && izlenenSiparisDurum.kod === rota.kod) {
      var guncel = motor.siparis(rota.kod);
      if (guncel && izlenenSiparisDurum.durum && guncel.durum !== izlenenSiparisDurum.durum) {
        O.bildirim(siparisBaslikMetni(guncel.durum) + '.');
      }
    }

    var kaydirma = icerikEl.scrollTop;
    if (rota.ad === 'ara') {
      var sonucEl = document.getElementById('ara-sonuc');
      if (sonucEl) {
        sonucEl.innerHTML = '<h1 class="sr-only">Ürün ara</h1>' + aramaSonuclariHtml(aramaMetni, motor.sepet());
        urunKartlariniYerindeGuncelle(motor.sepet());
        return;
      }
    }

    ciz({ kaydirmaKoru: kaydirma });
  });

  kabukEl.addEventListener('click', function (olay) {
    if (olay.detail && ikinciBasisMi(olay)) {
      olay.preventDefault();
      olay.stopPropagation();
      return;
    }
    sonBasis = olay.detail ? { x: olay.clientX, y: olay.clientY } : null;
  }, true);

  // Tek noktadan olay temsilciliği
  kabukEl.addEventListener('click', function (olay) {
    var dugme = olay.target.closest('[data-islem]');
    if (!dugme) {
      var urunLink = olay.target.closest('a[href^="#/urun/"]');
      if (urunLink && rotaCoz(location.hash).ad === 'ara' && aramaMetni.trim()) {
        sonAramaEkle(aramaMetni);
      }
      return;
    }

    var islem = dugme.getAttribute('data-islem');
    var urunId = dugme.getAttribute('data-urun-id');

    if (islem === 'geri') {
      geriGit('#/');
      return;
    }

    if (islem === 'siparis-geri') {
      var geriKod = dugme.getAttribute('data-kod');
      var hedef = geriKod ? siparisGeriHedef[geriKod] : null;
      if (hedef === 'geri' && rotaYigini.length > 1) {
        history.back();
      } else {
        location.hash = '#/siparisler';
      }
      return;
    }

    if (islem === 'kat-degistir') {
      if (olay.metaKey || olay.ctrlKey || olay.shiftKey || olay.altKey || olay.button > 0) return;
      olay.preventDefault();
      var yeniKatId = dugme.getAttribute('data-kat-id');
      if (!yeniKatId) return;
      var hedefHash = '#/kategori/' + encodeURIComponent(yeniKatId);
      if (location.hash === hedefHash) return;
      sonGecisDegisim = true;
      location.replace(hedefHash);
      return;
    }

    if (islem === 'adres-ac') {
      adresPenceresiAc({ tetikleyici: dugme });
      return;
    }

    if (islem === 'adres-ekle-ac') {
      adresPenceresiAc({ sadeceForm: true, tetikleyici: dugme });
      return;
    }

    if (islem === 'ekle' && urunId) {
      sepetIslemYap(function () { motor.sepeteEkle(urunId); }, { islem: 'ekle', urunId: urunId });
      return;
    }

    if (islem === 'artir' && urunId) {
      sepetIslemYap(function () { motor.sepeteEkle(urunId); }, { islem: 'artir', urunId: urunId });
      return;
    }

    if (islem === 'azalt' && urunId) {
      var sepet = motor.sepet();
      var kalem = sepet.kalemler.find(function (k) { return k.urunId === urunId; });
      if (kalem && kalem.miktar <= kalem.adim) {
        sepettenCikarBildirimli(urunId, { islem: 'azalt', urunId: urunId });
      } else {
        sepetIslemYap(function () { motor.azalt(urunId); }, { islem: 'azalt', urunId: urunId });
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
        ciz({ kaydirmaKoru: icerikEl.scrollTop });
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
          if (yeniMiktar <= 0 && detaySepet) {
            sepettenCikarBildirimli(urunId);
            return;
          }
          if (detaySepet) {
            motor.miktarYaz(urunId, yeniMiktar);
          } else {
            urunSeciliMiktar[urunId] = yeniMiktar;
            ciz({ kaydirmaKoru: icerikEl.scrollTop });
          }
        },
      });
      return;
    }

    if (islem === 'urun-ekle' && urunId) {
      try {
        motor.sepeteEkle(urunId, urunSeciliMiktar[urunId] || motor.urun(urunId).ilk);
        O.bildirim('Sepete eklendi.');
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Sepete eklenemedi.');
      }
      return;
    }

    if (islem === 'sepet-sil' && urunId) {
      sepettenCikarBildirimli(urunId);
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

    if (islem === 'kademe-ac') {
      sepetKademeAcik = !sepetKademeAcik;
      ciz({ kaydirmaKoru: icerikEl.scrollTop });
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
      odemeBaslangici = Date.now();
      ciz({ kaydirmaKoru: icerikEl.scrollTop });
      odemeZamanlayici = setTimeout(function () {
        odemeZamanlayici = null;
        if (!odemeSuruyor || rotaCoz(location.hash).ad !== 'odeme') {
          odemeSuruyor = false;
          return;
        }
        siparisYonlendiriliyor = true;
        try {
          var siparis = motor.siparisVer({ kanal: 'uygulama', not: odemeNotu, odeme: 'kart' });
          odemeNotu = '';
          odemeSuruyor = false;
          siparisGeriHedef[siparis.kod] = '#/siparisler';
          sonGecisDegisim = true;
          location.replace('#/siparis/' + encodeURIComponent(siparis.kod));
        } catch (e) {
          siparisYonlendiriliyor = false;
          odemeSuruyor = false;
          if (e && e.kod === 'SEPET_BOS') {
            // Sepeti öbür sekme boşalttı: ya bu sırada sipariş verdi ya da ürünleri sildi
            var verilen = motor.siparisler({ kimin: 'ben' }).find(function (s) {
              return !s.ornek && s.zamanlar.yeni >= odemeBaslangici;
            });
            if (verilen) {
              siparisGeriHedef[verilen.kod] = '#/siparisler';
              sonGecisDegisim = true;
              location.replace('#/siparis/' + encodeURIComponent(verilen.kod));
              return;
            }
            O.bildirim('Sepetiniz boşaldı.');
            bildirimTasinsin = true;
            if (rotaYigini[rotaYigini.length - 2] === '#/sepet') {
              history.back();
            } else {
              sonGecisDegisim = true;
              location.replace('#/sepet');
            }
            return;
          }
          ciz({ kaydirmaKoru: icerikEl.scrollTop });
          O.bildirim(e && e.message ? e.message : 'Sipariş verilemedi.');
        }
      }, 900);
      return;
    }

    if (islem === 'siparis-iptal') {
      var iptalKod = dugme.getAttribute('data-kod');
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
      if (tekrarSuruyor || dugme.disabled) return;
      var tekrarKod = dugme.getAttribute('data-kod');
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
        tekrarSuruyor = false;
        dugme.disabled = false;
        O.bildirim(e && e.message ? e.message : 'Sipariş tekrarlanamadı.');
      }
      return;
    }

    if (islem === 'hesap-adres-sec') {
      var adresId = dugme.getAttribute('data-adres-id');
      try {
        motor.adresSec(adresId);
      } catch (e) {
        O.bildirim(e && e.message ? e.message : 'Adres seçilemedi.');
      }
      return;
    }

    if (islem === 'adres-sil') {
      var silId = dugme.getAttribute('data-adres-id');
      var silAd = dugme.getAttribute('data-adres-ad') || 'Adres';
      if (motor.adresler().length <= 1) {
        O.bildirim('Son kayıtlı adres silinemez.');
        return;
      }
      O.onaySor({
        baslik: 'Adres silinsin mi?',
        metin: silAd + ' adresi silinir.',
        onayMetni: 'Sil',
        iptalMetni: 'Vazgeç',
        tehlikeli: true,
        tetikleyici: dugme,
      }).then(function (evet) {
        if (!evet) return;
        try {
          motor.adresSil(silId);
          O.bildirim('Adres silindi.');
        } catch (e) {
          O.bildirim(e && e.message ? e.message : 'Adres silinemedi.');
        }
      });
      return;
    }

    if (islem === 'arama-sec') {
      aramaMetni = dugme.getAttribute('data-sorgu') || '';
      var araGirdi = document.getElementById('ara-girdi');
      if (araGirdi) araGirdi.value = aramaMetni;
      var temizle = ustEl.querySelector('[data-islem="arama-temizle"]');
      if (temizle) temizle.hidden = !aramaMetni;
      var sonucKutu = document.getElementById('ara-sonuc');
      if (sonucKutu) {
        sonucKutu.innerHTML = '<h1 class="sr-only">Ürün ara</h1>' + aramaSonuclariHtml(aramaMetni, motor.sepet());
      }
      return;
    }

    if (islem === 'arama-sil') {
      sonAramaSil(dugme.getAttribute('data-sorgu') || '');
      var kutu = document.getElementById('ara-sonuc');
      if (kutu) {
        kutu.innerHTML = '<h1 class="sr-only">Ürün ara</h1>' + aramaSonuclariHtml(aramaMetni, motor.sepet());
      }
      return;
    }

    if (islem === 'arama-temizle') {
      aramaMetni = '';
      var girdi = document.getElementById('ara-girdi');
      if (girdi) {
        girdi.value = '';
        girdi.focus();
      }
      dugme.hidden = true;
      var sKutu = document.getElementById('ara-sonuc');
      if (sKutu) {
        sKutu.innerHTML = '<h1 class="sr-only">Ürün ara</h1>' + aramaSonuclariHtml('', motor.sepet());
      }
    }
  });

  kabukEl.addEventListener('change', function (olay) {
    var secim = olay.target.closest('[data-islem="sirala"]');
    if (!secim) return;
    kategoriSiralama = secim.value;
    ciz({ kaydirmaKoru: 0 });
  });

  kabukEl.addEventListener('input', function (olay) {
    if (olay.target.id === 'ara-girdi') {
      aramaMetni = olay.target.value;
      var temizle = ustEl.querySelector('[data-islem="arama-temizle"]');
      if (temizle) temizle.hidden = !aramaMetni;
      var sonucEl = document.getElementById('ara-sonuc');
      if (sonucEl) {
        sonucEl.innerHTML = '<h1 class="sr-only">Ürün ara</h1>' + aramaSonuclariHtml(aramaMetni, motor.sepet());
      }
      return;
    }
    if (olay.target.id === 'siparis-not') {
      odemeNotu = olay.target.value;
    }
  });

  // Klavyenin "Ara" tuşu klavyeyi indirir, yazı ve sonuç kalır
  ustEl.addEventListener('submit', function (olay) {
    olay.preventDefault();
    if (aramaMetni.trim()) sonAramaEkle(aramaMetni);
    document.getElementById('ara-girdi').blur();
  });

  globalThis.addEventListener('market:sifirlandi', function () {
    if (odemeZamanlayici) {
      clearTimeout(odemeZamanlayici);
      odemeZamanlayici = null;
    }
    odemeSuruyor = false;
    siparisYonlendiriliyor = false;
    tekrarSuruyor = false;
    urunSeciliMiktar = Object.create(null);
    odemeNotu = '';
    aramaMetni = '';
    kategoriSiralama = 'onerilen';
    sepetKademeAcik = false;
    kaydirmaKonumlari = Object.create(null);
    siparisGeriHedef = Object.create(null);
    izlenenSiparisDurum = { kod: null, durum: null };
    rotaYigini = ['#/'];
    try {
      globalThis.localStorage.removeItem(ARAMA_DEPO);
    } catch (e) {}
    if (location.hash !== '#/') {
      sonGecisDegisim = true;
      bildirimTasinsin = true;
      location.hash = '#/';
    } else {
      ciz({ tamCiz: true });
    }
  });

  globalThis.addEventListener('hashchange', function () {
    if (odemeZamanlayici && rotaCoz(location.hash).ad !== 'odeme') {
      clearTimeout(odemeZamanlayici);
      odemeZamanlayici = null;
      odemeSuruyor = false;
    }
    siparisYonlendiriliyor = false;
    tekrarSuruyor = false;
    O.basisiBeklet();
    O.katmaniKapat('rota');
    if (!bildirimTasinsin) O.bildirimKapat();
    bildirimTasinsin = false;
    ciz();
  });

  if (!location.hash) {
    try {
      history.replaceState(null, '', '#/');
    } catch (e) {
      location.hash = '#/';
    }
  }
  ciz();
}());
