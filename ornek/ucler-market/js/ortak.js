(function () {
  'use strict';

  var motor = globalThis.MarketMotoru.olustur();

  globalThis.addEventListener('storage', function () {
    motor.disaridanYenile();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      motor.disaridanYenile();
    }
  });

  globalThis.addEventListener('pageshow', function () {
    motor.disaridanYenile();
  });

  var PARA_BICIM = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  var SAYI_BICIM = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 3,
  });

  var TARIH_BICIM = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
  });

  function kacir(metin) {
    if (metin === null || metin === undefined) return '';
    return String(metin)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function para(kurus) {
    var deger = Number(kurus) || 0;
    return PARA_BICIM.format(deger / 100) + ' TL';
  }

  function etiketOkunusu(etiket) {
    if (!etiket) return '';
    var eslesme = {
      'kg': 'kilo',
      'adet': 'adet',
      'demet': 'demet',
      '1 L': '1 litre',
      '3 L': '3 litre',
      '5 L': '5 litre',
      '1 kg': '1 kilo',
      '2 kg': '2 kilo',
      '500 g': '500 gram',
      '700 g': '700 gram',
      '850 g': '850 gram',
      '200 g': '200 gram',
      '150 g': '150 gram',
      '100 g': '100 gram',
      '80 g': '80 gram',
      '750 ml': '750 mililitre',
      '400 ml': '400 mililitre',
    };
    return eslesme[etiket] || etiket;
  }

  function fiyatHtml(kurus, secenek) {
    var ayar = secenek || {};
    var boy = ayar.boy || 'orta';
    var etiket = ayar.etiket || '';
    var bicimli = PARA_BICIM.format((Number(kurus) || 0) / 100);
    var parcalar = bicimli.split(',');
    var tam = parcalar[0];
    var ondalik = parcalar[1] || '00';
    var birimMetin = etiket ? 'TL / ' + etiket : 'TL';
    var okuma = bicimli + ' lira' + (etiket ? ', ' + etiketOkunusu(etiket) : '');

    return (
      '<span class="fiyat fiyat-' + kacir(boy) + '" aria-label="' + kacir(okuma) + '">' +
        '<span class="fiyat-rakam" aria-hidden="true">' +
          '<span class="fiyat-tam">' + kacir(tam) + ',</span>' +
          '<span class="fiyat-kurus">' + kacir(ondalik) + '</span>' +
        '</span>' +
        '<span class="fiyat-birim" aria-hidden="true">' + kacir(birimMetin) + '</span>' +
      '</span>'
    );
  }

  function miktar(birim, n) {
    var sayi = Number(n) || 0;
    if (birim === 'kg') {
      if (sayi > 0 && sayi < 1000) return Math.round(sayi) + ' g';
      return SAYI_BICIM.format(sayi / 1000) + ' kg';
    }
    return Math.round(sayi) + ' adet';
  }

  function km(deger) {
    return SAYI_BICIM.format(Number(deger) || 0) + ' km';
  }

  // Açık adres ve tarif tek satırda, noktayla ayrılır
  function acikAdresMetni(adres) {
    var acik = String(adres.acikAdres || '').trim();
    var tarif = String(adres.tarif || '').trim();
    return tarif ? acik.replace(/[\s.,;]+$/, '') + '. ' + tarif : acik;
  }

  function saat(ms) {
    var t = new Date(ms);
    var s = String(t.getHours()).padStart(2, '0');
    var d = String(t.getMinutes()).padStart(2, '0');
    return s + '.' + d;
  }

  function tarihSaat(ms) {
    var t = new Date(ms);
    var simdi = new Date();
    var ayniGun =
      t.getFullYear() === simdi.getFullYear() &&
      t.getMonth() === simdi.getMonth() &&
      t.getDate() === simdi.getDate();
    return (ayniGun ? 'Bugün ' : TARIH_BICIM.format(t) + ' ') + saat(ms);
  }

  // Tek üslup SVG simge kümesi (1,75 px çizgi)
  var SIMGELER = {
    ana: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/>',
    kategoriler: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    sepet: '<path d="M3.5 5h2.4l2.1 10.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20.5 8H7"/><circle cx="10" cy="19.5" r="1.2"/><circle cx="17" cy="19.5" r="1.2"/>',
    siparisler: '<path d="M6 3.5h12v17l-2.5-1.5L13 20.5 10.5 19 8 20.5 6 19.5z"/><path d="M9.5 8.5h5"/><path d="M9.5 12.5h5"/>',
    hesap: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5"/>',
    ara: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    geri: '<path d="M15 5l-7 7 7 7"/>',
    ileri: '<path d="M9 5l7 7-7 7"/>',
    asagi: '<path d="M6 9l6 6 6-6"/>',
    kapat: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    arti: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    eksi: '<path d="M5 12h14"/>',
    cop: '<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M7 7l1 12.5h8L17 7"/>',
    konum: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
    yenile: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
    onay: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    bilgi: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    uyari: '<path d="M12 4L3 19.5h18L12 4z"/><path d="M12 10v4.5"/><path d="M12 17h.01"/>',
    kart: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 14.5h4"/>',
    paket: '<path d="M4 8.5L12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5L12 13l8-4.5"/><path d="M12 13v7"/>',
    kamyon: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/>',
    saat: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  };

  function simge(ad, ekSinif) {
    var ic = SIMGELER[ad] || SIMGELER.bilgi;
    var sinif = 'simge' + (ekSinif ? ' ' + ekSinif : '');
    return (
      '<svg class="' + kacir(sinif) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ic +
      '</svg>'
    );
  }

  // Yüklenemeyen görselleri baş harfli sade kutuya çevir (satır içi onerror yok)
  document.addEventListener('error', function (olay) {
    var hedef = olay.target;
    if (!hedef || hedef.tagName !== 'IMG' || !hedef.hasAttribute('data-yedek-harf')) return;
    if (hedef.getAttribute('data-yedek-uygulandi') === '1') return;
    hedef.setAttribute('data-yedek-uygulandi', '1');
    var harf = hedef.getAttribute('data-yedek-harf') || '?';
    var kutu = document.createElement('div');
    kutu.className = 'gorsel-yedek';
    kutu.setAttribute('aria-hidden', 'true');
    kutu.textContent = harf;
    if (hedef.parentNode) {
      hedef.parentNode.replaceChild(kutu, hedef);
    }
  }, true);

  function basHarf(metin) {
    var temiz = String(metin || '').trim();
    return temiz ? temiz.charAt(0).toLocaleUpperCase('tr') : '?';
  }

  function gorselHtml(src, alt, secenek) {
    var ayar = secenek || {};
    var genislik = ayar.genislik || 600;
    var yukseklik = ayar.yukseklik || 600;
    var tembel = ayar.tembel !== false;
    var sinif = ayar.sinif || '';
    var harf = ayar.harf || basHarf(alt);
    return (
      '<img src="' + kacir(src) + '" alt="' + kacir(alt) + '" ' +
      'width="' + genislik + '" height="' + yukseklik + '" ' +
      (tembel ? 'loading="lazy" ' : 'fetchpriority="high" ') +
      'decoding="sync" ' +
      (sinif ? 'class="' + kacir(sinif) + '" ' : '') +
      'data-yedek-harf="' + kacir(harf) + '">'
    );
  }

  function miktarKontrolHtml(urun, miktarDegeri, secenek) {
    var ayar = secenek || {};
    var acik = ayar.acik === true;
    var urunId = urun.urunId || urun.id;
    var birim = urun.birim;
    var ad = urun.ad;
    var adim = urun.adim || 1;
    var etiket = miktar(birim, miktarDegeri);
    var azaltEtiketi = miktarDegeri <= adim ? ad + ' sepetten çıkar' : ad + ' azalt';

    return (
      '<div class="miktar-ayar' + (acik ? ' miktar-ayar-acik' : '') + '" data-miktar-kutu="' + kacir(urunId) + '">' +
        '<button type="button" class="miktar-dugme" data-islem="azalt" data-urun-id="' + kacir(urunId) + '" ' +
          'aria-label="' + kacir(azaltEtiketi) + '">' + simge('eksi', 'simge-16') + '</button>' +
        '<button type="button" class="miktar-deger" data-islem="miktar-sec" data-urun-id="' + kacir(urunId) + '" ' +
          'aria-label="' + kacir(ad + ' miktarını değiştir: ' + etiket) + '">' + kacir(etiket) + '</button>' +
        '<button type="button" class="miktar-dugme" data-islem="artir" data-urun-id="' + kacir(urunId) + '" ' +
          'aria-label="' + kacir(ad + ' artır') + '">' + simge('arti', 'simge-16') + '</button>' +
      '</div>'
    );
  }

  function urunKartiIslemHtml(urun, sepetSatiri) {
    if (urun.stok === 0 || urun.yayinda === false) {
      return '<span class="urun-kart-tukendi-etiket">Tükendi</span>';
    }
    if (sepetSatiri && sepetSatiri.miktar > 0) {
      return miktarKontrolHtml(urun, sepetSatiri.miktar, { acik: false });
    }
    return (
      '<button type="button" class="arti-dugme" data-islem="ekle" data-urun-id="' + kacir(urun.id) + '" ' +
        'aria-label="' + kacir(urun.ad + ' sepete ekle') + '">' +
        simge('arti') +
      '</button>'
    );
  }

  function urunKarti(urun, sepetSatiri, secenek) {
    var ayar = secenek || {};
    var onEk = ayar.baglantiOnEk !== undefined ? ayar.baglantiOnEk : '#/urun/';
    var tembel = ayar.tembel !== false;
    var tukendi = urun.stok === 0 || urun.yayinda === false;
    var sepette = !tukendi && sepetSatiri && sepetSatiri.miktar > 0;
    var gorsel = urun.gorsel || ('img/urun/' + urun.id + '.webp');

    return (
      '<article class="urun-kart' + (tukendi ? ' urun-kart-tukendi' : '') + (sepette ? ' urun-kart-sepette' : '') + '" data-urun-kart="' + kacir(urun.id) + '">' +
        '<a class="urun-kart-bag" href="' + kacir(onEk + urun.id) + '">' +
          '<div class="urun-kart-gorsel-kutu">' +
            gorselHtml(gorsel, '', { genislik: 600, yukseklik: 600, tembel: tembel, sinif: 'urun-kart-gorsel', harf: basHarf(urun.ad) }) +
          '</div>' +
          '<h3 class="urun-kart-ad">' + kacir(urun.ad) + '</h3>' +
          '<div class="urun-kart-fiyat">' + fiyatHtml(urun.fiyat, { etiket: urun.etiket, boy: 'orta' }) + '</div>' +
        '</a>' +
        '<div class="urun-kart-islem">' + urunKartiIslemHtml(urun, sepetSatiri) + '</div>' +
      '</article>'
    );
  }

  // Katman / alt pencere yönetimi (odak tuzağı, Esc ve geri tuşu desteği)
  var katmanKoku = null;
  var etkinKatman = null;
  var bekleyenPopstate = null;
  var katmanSayac = Date.now(); // yenilemeden sonra eski kimlikle çakışmaz

  // Pencere açıkken yenilenen sayfada pencerenin geçmiş kaydı kalır; geri tuşu ona boşa basmasın
  if (history.state && history.state.marketKatman) history.back();

  function katmanKokuAyarla(el) {
    katmanKoku = el || null;
  }

  function odaklanabilirler(kok) {
    var secici = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(kok.querySelectorAll(secici)).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function tetikleyiciBilgisiAl(el) {
    if (!el || typeof el.getAttribute !== 'function') return null;
    var islem = el.getAttribute('data-islem');
    if (!islem) return null;
    return {
      islem: islem,
      urunId: el.getAttribute('data-urun-id'),
      adresId: el.getAttribute('data-adres-id'),
    };
  }

  function odakGeriVer(kapanan) {
    var tetik = kapanan.tetikleyici;
    if (tetik && tetik.isConnected && !tetik.disabled && typeof tetik.focus === 'function') {
      try {
        tetik.focus();
        return;
      } catch (e) {
        // Odaklanamıyorsa yedek aramaya düş.
      }
    }

    var bilgi = kapanan.tetikleyiciBilgi;
    if (!bilgi || !bilgi.islem) return;

    var kapsamlar = kapanan.kok ? [kapanan.kok, document] : [document];
    for (var k = 0; k < kapsamlar.length; k++) {
      var adaylar = kapsamlar[k].querySelectorAll('[data-islem]');
      for (var i = 0; i < adaylar.length; i++) {
        var el = adaylar[i];
        if (el.disabled) continue;
        if (el.getAttribute('data-islem') !== bilgi.islem) continue;
        if (bilgi.urunId !== null ? el.getAttribute('data-urun-id') !== bilgi.urunId : el.hasAttribute('data-urun-id')) continue;
        if (bilgi.adresId !== null ? el.getAttribute('data-adres-id') !== bilgi.adresId : el.hasAttribute('data-adres-id')) continue;
        try {
          el.focus();
          return;
        } catch (e) {}
      }
      if (bilgi.urunId !== null) {
        for (var j = 0; j < adaylar.length; j++) {
          var ekleEl = adaylar[j];
          if (ekleEl.disabled) continue;
          if (ekleEl.getAttribute('data-islem') === 'ekle' && ekleEl.getAttribute('data-urun-id') === bilgi.urunId) {
            try {
              ekleEl.focus();
              return;
            } catch (e) {}
          }
        }
      }
    }
  }

  // Pencere açıkken aynı kökteki öbür parçalar odak ve ekran okuyucu almaz (inert yoksa aria-hidden)
  function arkaPlaniKapat(kapsayici) {
    var nitelik = 'inert' in HTMLElement.prototype ? 'inert' : 'aria-hidden';
    var kapatilanlar = Array.prototype.filter.call(kapsayici.parentNode.children, function (el) {
      return el !== kapsayici && !el.hasAttribute('inert') && !el.hasAttribute('aria-hidden') && !el.hasAttribute('aria-live');
    });
    kapatilanlar.forEach(function (el) { el.setAttribute(nitelik, nitelik === 'inert' ? '' : 'true'); });
    return function () {
      kapatilanlar.forEach(function (el) { el.removeAttribute(nitelik); });
    };
  }

  // Ekran değişince, pencere açılınca, kapanınca ya da içi değişince parmağın altına başka düğme gelir:
  // Varsayılan 400 ms boyunca basış alınmaz. Klavye çalışır.
  var basisBeklemeSonu = 0;

  function basisiBeklet(sure) {
    var son = performance.now() + (sure === undefined ? 400 : sure);
    basisBeklemeSonu = Math.max(basisBeklemeSonu, son);
  }

  document.addEventListener('click', function (olay) {
    if (!olay.detail || olay.timeStamp >= basisBeklemeSonu) return;
    olay.preventDefault();
    olay.stopImmediatePropagation();
  }, true);

  function katmaniKapat(neden) {
    if (!etkinKatman) return;
    basisiBeklet();
    var kapanan = etkinKatman;
    etkinKatman = null;

    document.removeEventListener('keydown', kapanan.tusDinleyici);
    if (kapanan.el && kapanan.el.parentNode) {
      kapanan.el.parentNode.removeChild(kapanan.el);
    }
    kapanan.arkaPlaniAc();
    if (kapanan.kaydirmaEl) {
      kapanan.kaydirmaEl.style.overflow = kapanan.eskiOverflow;
    }

    if (neden === 'degisim') {
      if (typeof kapanan.kapaninca === 'function') {
        kapanan.kapaninca(neden);
      }
      return;
    }

    var tamamla = function () {
      if (neden !== 'rota') {
        odakGeriVer(kapanan);
      }
      if (typeof kapanan.kapaninca === 'function') {
        kapanan.kapaninca(neden);
      }
    };

    var gecmisGeriAl = kapanan.gecmisEklendi && neden !== 'popstate' && neden !== 'rota';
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
      if (bekleyenPopstate === bitirTemizleme) {
        bekleyenPopstate = null;
      }
      tamamla();
    };

    bekleyenPopstate = bitirTemizleme;
    zamanlayici = setTimeout(bitirTemizleme, 300);
    try {
      history.back();
    } catch (e) {
      bitirTemizleme();
    }
  }

  globalThis.addEventListener('popstate', function () {
    if (bekleyenPopstate) {
      var cb = bekleyenPopstate;
      bekleyenPopstate = null;
      cb();
      return;
    }
    if (etkinKatman) {
      katmaniKapat('popstate');
    }
  });

  function pencereAc(secenek) {
    var oncekiKatman = etkinKatman;
    var gecmisYenidenKullan = Boolean(oncekiKatman && oncekiKatman.gecmisEklendi);
    var devralinanTetikleyici = oncekiKatman ? oncekiKatman.tetikleyici : null;
    var devralinanBilgi = oncekiKatman ? oncekiKatman.tetikleyiciBilgi : null;
    if (oncekiKatman) katmaniKapat('degisim');

    var ayar = secenek || {};
    var kok = katmanKoku || document.body;
    var icerde = kok !== document.body;
    var tetikleyici = ayar.tetikleyici || (document.activeElement && document.activeElement.isConnected ? document.activeElement : devralinanTetikleyici);
    var tetikleyiciBilgi = tetikleyiciBilgisiAl(tetikleyici) || (!ayar.tetikleyici ? devralinanBilgi : null);
    var id = 'katman-' + (++katmanSayac);

    var kapsayici = document.createElement('div');
    kapsayici.className = 'katman-kapsayici' + (icerde ? ' katman-kapsayici-ic' : '') + (ayar.ortali ? ' katman-kapsayici-orta' : '');
    kapsayici.setAttribute('role', 'dialog');
    kapsayici.setAttribute('aria-modal', 'true');
    kapsayici.setAttribute('aria-labelledby', id + '-baslik');

    kapsayici.innerHTML =
      '<div class="katman-pencere">' +
        '<div class="katman-ust">' +
          '<h2 class="katman-baslik" id="' + id + '-baslik">' + kacir(ayar.baslik || '') + '</h2>' +
          '<button type="button" class="katman-kapat" data-katman-kapat aria-label="Kapat">' + simge('kapat') + '</button>' +
        '</div>' +
        '<div class="katman-govde">' + (ayar.icerikHtml || '') + '</div>' +
      '</div>';

    var kaydirmaEl = icerde ? kok.querySelector('.uyg-icerik') : document.documentElement;
    var eskiOverflow = kaydirmaEl ? kaydirmaEl.style.overflow : '';
    if (kaydirmaEl) kaydirmaEl.style.overflow = 'hidden';

    kok.appendChild(kapsayici);
    basisiBeklet();

    var gecmisEklendi = false;
    if (gecmisYenidenKullan) {
      gecmisEklendi = true;
      try {
        history.replaceState({ marketKatman: id }, '', location.href);
      } catch (e) {}
    } else if (!gomuluMu()) {
      // Gömülü panel sekmenin geçmişini telefonla paylaşır, kayıt eklemez
      try {
        history.pushState({ marketKatman: id }, '', location.href);
        gecmisEklendi = true;
      } catch (e) {
        gecmisEklendi = false;
      }
    }

    var tusDinleyici = function (olay) {
      if (olay.key === 'Escape') {
        olay.preventDefault();
        katmaniKapat('esc');
        return;
      }
      if (olay.key === 'Tab') {
        var liste = odaklanabilirler(kapsayici);
        if (!liste.length) return;
        var ilk = liste[0];
        var son = liste[liste.length - 1];
        if (olay.shiftKey && document.activeElement === ilk) {
          olay.preventDefault();
          son.focus();
        } else if (!olay.shiftKey && document.activeElement === son) {
          olay.preventDefault();
          ilk.focus();
        }
      }
    };

    document.addEventListener('keydown', tusDinleyici);

    kapsayici.addEventListener('click', function (olay) {
      if (olay.target === kapsayici || olay.target.closest('[data-katman-kapat]')) {
        katmaniKapat('kullanici');
      }
    });

    etkinKatman = {
      id: id,
      el: kapsayici,
      kok: kok,
      tetikleyici: tetikleyici,
      tetikleyiciBilgi: tetikleyiciBilgi,
      kaydirmaEl: kaydirmaEl,
      eskiOverflow: eskiOverflow,
      arkaPlaniAc: arkaPlaniKapat(kapsayici),
      gecmisEklendi: gecmisEklendi,
      tusDinleyici: tusDinleyici,
      kapaninca: ayar.kapaninca,
    };

    if (typeof ayar.kur === 'function') {
      ayar.kur(kapsayici, function () { katmaniKapat('program'); });
    }

    var ilkOdak = kapsayici.querySelector('[data-ilk-odak]') || odaklanabilirler(kapsayici)[0];
    if (ilkOdak && typeof ilkOdak.focus === 'function') {
      setTimeout(function () {
        try { ilkOdak.focus(); } catch (e) {}
      }, 20);
    }

    return function () { katmaniKapat('program'); };
  }

  // Telefon klavyesi görünen alanı küçültür: açık pencere ve uygulama kabuğu o alana oturur (temel.css, uygulama.css)
  (function () {
    var gorunum = globalThis.visualViewport;
    if (!gorunum) return;
    var kok = document.documentElement;
    var oncekiBoy = 0;
    var oncekiUst = 0;

    function klavyeyeUy() {
      var boy = Math.round(gorunum.height);
      var ust = Math.round(gorunum.offsetTop);
      // Yakınlaştırınca da görünen alan küçülür, o klavye değildir
      var acik = gorunum.scale < 1.05 && kok.clientHeight - boy > 150;
      if (!acik) {
        if (!oncekiBoy) return;
        oncekiBoy = 0;
        oncekiUst = 0;
        kok.classList.remove('klavye-acik');
        kok.style.removeProperty('--gorunen-ust');
        kok.style.removeProperty('--gorunen-boy');
        if (document.body.classList.contains('uyg-sayfa')) globalThis.scrollTo(0, 0);
        return;
      }
      kok.style.setProperty('--gorunen-ust', ust + 'px');
      kok.style.setProperty('--gorunen-boy', boy + 'px');
      kok.classList.add('klavye-acik');
      // Klavye açılınca ya da telefon görünen alanı birden kaydırınca yazılan kutu görünür kalır.
      // Parmakla kaydırma küçük adımlarla gelir, kutuyu geri çekmez.
      var birden = boy !== oncekiBoy || Math.abs(ust - oncekiUst) > 40;
      oncekiBoy = boy;
      oncekiUst = ust;
      if (!birden) return;
      var odak = document.activeElement;
      if (odak && odak.matches('input, textarea') && odak.closest('.katman-kapsayici, .uyg-kabuk')) {
        odak.scrollIntoView({ block: 'nearest' });
      }
    }

    gorunum.addEventListener('resize', klavyeyeUy);
    gorunum.addEventListener('scroll', klavyeyeUy);
  }());

  function onaySor(secenek) {
    var ayar = secenek || {};
    return new Promise(function (coz) {
      var secim = false;
      var sonucVerildi = false;
      var bitir = function (deger) {
        if (sonucVerildi) return;
        sonucVerildi = true;
        coz(deger);
      };

      pencereAc({
        baslik: ayar.baslik || 'Onay',
        ortali: true,
        tetikleyici: ayar.tetikleyici,
        icerikHtml:
          '<p>' + kacir(ayar.metin || '') + '</p>' +
          '<div class="katman-dugmeler">' +
            '<button type="button" class="dugme dugme-ikincil" data-onay-iptal>' + kacir(ayar.iptalMetni || 'Vazgeç') + '</button>' +
            '<button type="button" class="dugme ' + (ayar.tehlikeli ? 'dugme-uyari' : 'dugme-ana') + '" data-onay-evet>' +
              kacir(ayar.onayMetni || 'Tamam') +
            '</button>' +
          '</div>',
        kur: function (el, kapat) {
          el.querySelector('[data-onay-iptal]').addEventListener('click', function () {
            secim = false;
            kapat();
          });
          el.querySelector('[data-onay-evet]').addEventListener('click', function () {
            secim = true;
            kapat();
          });
        },
        kapaninca: function () {
          bitir(secim);
        },
      });
    });
  }

  // Adres formlarında kutunun altındaki uyarıyı yazar, boş metinle kaldırır
  function alanHatasiYaz(girdi, metin) {
    var hataEl = girdi.closest('.alan-grup').querySelector('.alan-hata');
    hataEl.textContent = metin;
    hataEl.hidden = !metin;
    girdi.classList.toggle('girdi-hata', Boolean(metin));
    if (metin) girdi.setAttribute('aria-invalid', 'true');
    else girdi.removeAttribute('aria-invalid');
  }

  // Kutu dolmaya başlayınca uyarısı kalkar
  document.addEventListener('input', function (olay) {
    var girdi = olay.target;
    if (girdi.matches('.adres-form .girdi-hata') && girdi.value.trim()) alanHatasiYaz(girdi, '');
  });

  // Miktar ayarı penceresi ("Kaç kilo?" / "Kaç adet?")
  function miktarAyari(urun, mevcutMiktar, secenek) {
    if (!urun) return;
    var ayar = secenek || {};
    var kgMi = urun.birim === 'kg';
    var baslik = kgMi ? 'Kaç kilo?' : 'Kaç adet?';
    var hazirlar = kgMi
      ? [
          { etiket: '500 g', deger: 500 },
          { etiket: '1 kg', deger: 1000 },
          { etiket: '1,5 kg', deger: 1500 },
          { etiket: '2 kg', deger: 2000 },
        ]
      : [
          { etiket: '1', deger: 1 },
          { etiket: '2', deger: 2 },
          { etiket: '3', deger: 3 },
          { etiket: '5', deger: 5 },
        ];

    var baslangic = mevcutMiktar > 0 ? mevcutMiktar : (ayar.baslangic || urun.ilk);
    var girdiBaslangic = kgMi ? SAYI_BICIM.format(baslangic / 1000) : String(baslangic);

    var hazirHtml = hazirlar.map(function (h) {
      var secili = h.deger === baslangic;
      return (
        '<button type="button" class="miktar-hazir' + (secili ? ' miktar-hazir-secili' : '') + '" ' +
          'data-hazir="' + h.deger + '">' + kacir(h.etiket) + '</button>'
      );
    }).join('');

    var cikarHtml = mevcutMiktar > 0
      ? '<button type="button" class="dugme dugme-uyari-cizgi" data-miktar-sil>Sepetten çıkar</button>'
      : '';

    pencereAc({
      baslik: baslik,
      tetikleyici: ayar.tetikleyici,
      icerikHtml:
        '<div class="miktar-sec-ozet">' +
          '<span class="miktar-sec-urun">' + kacir(urun.ad) + '</span>' +
          '<span class="miktar-sec-stok">' + kacir(para(urun.fiyat) + ' / ' + urun.etiket) + '</span>' +
        '</div>' +
        '<form class="alan-grup" data-miktar-form novalidate>' +
          '<label class="sr-only" for="miktar-girdi-alan">' + kacir(baslik) + '</label>' +
          '<div class="miktar-girdi-satir">' +
            '<input id="miktar-girdi-alan" class="girdi" type="text" ' +
              'inputmode="' + (kgMi ? 'decimal' : 'numeric') + '" ' +
              'autocomplete="off" enterkeyhint="done" data-ilk-odak ' +
              'value="' + kacir(girdiBaslangic) + '" placeholder="' + (kgMi ? '1,5…' : '2…') + '">' +
            '<span class="miktar-girdi-birim">' + (kgMi ? 'kg' : 'adet') + '</span>' +
          '</div>' +
          '<p class="alan-hata" data-miktar-hata role="alert" hidden></p>' +
          '<div class="miktar-hazirlar" role="group" aria-label="Hazır miktarlar">' + hazirHtml + '</div>' +
          '<button type="submit" class="dugme dugme-ana dugme-ana-iki" data-miktar-onay>' +
            '<span>' + kacir(ayar.onayMetni || 'Tamam') + '</span>' +
            '<span class="dugme-ana-tutar" data-miktar-tutar></span>' +
          '</button>' +
          cikarHtml +
        '</form>',
      kur: function (el, kapat) {
        var form = el.querySelector('[data-miktar-form]');
        var girdi = el.querySelector('#miktar-girdi-alan');
        var hataEl = el.querySelector('[data-miktar-hata]');
        var tutarEl = el.querySelector('[data-miktar-tutar]');
        var silDugme = el.querySelector('[data-miktar-sil]');

        function cozumle(ham) {
          var temiz = String(ham || '').trim().replace(',', '.');
          if (!temiz || !/^\d+(?:\.\d+)?$/.test(temiz)) return NaN;
          var sayi = Number(temiz);
          if (!Number.isFinite(sayi)) return NaN;
          if (kgMi) return Math.round(sayi * 1000);
          return Number.isInteger(sayi) ? sayi : NaN;
        }

        function stokUyarisi() {
          return 'Stokta ' + miktar(urun.birim, urun.stok) + ' var.';
        }

        function ozetGuncelle() {
          var deger = cozumle(girdi.value);
          var dugmeler = el.querySelectorAll('[data-hazir]');
          for (var i = 0; i < dugmeler.length; i++) {
            var hd = Number(dugmeler[i].getAttribute('data-hazir'));
            dugmeler[i].classList.toggle('miktar-hazir-secili', hd === deger);
          }
          if (Number.isFinite(deger) && deger > 0) {
            var yuvarlak = kgMi ? Math.max(50, Math.round(deger / 50) * 50) : deger;
            var tutar = kgMi ? Math.round(urun.fiyat * yuvarlak / 1000) : urun.fiyat * yuvarlak;
            if (yuvarlak > urun.stok) {
              tutarEl.textContent = '';
              hataGoster(stokUyarisi());
            } else {
              tutarEl.textContent = para(tutar);
            }
          } else {
            tutarEl.textContent = '';
          }
        }

        function hataGoster(metin) {
          if (metin) {
            hataEl.textContent = metin;
            hataEl.hidden = false;
            girdi.classList.add('girdi-hata');
          } else {
            hataEl.textContent = '';
            hataEl.hidden = true;
            girdi.classList.remove('girdi-hata');
          }
        }

        ozetGuncelle();

        girdi.addEventListener('input', function () {
          hataGoster('');
          ozetGuncelle();
        });

        el.addEventListener('click', function (olay) {
          var hazir = olay.target.closest('[data-hazir]');
          if (!hazir) return;
          var deger = Number(hazir.getAttribute('data-hazir'));
          girdi.value = kgMi ? SAYI_BICIM.format(deger / 1000) : String(deger);
          hataGoster('');
          ozetGuncelle();
        });

        if (silDugme) {
          silDugme.addEventListener('click', function () {
            if (typeof ayar.onay === 'function') {
              ayar.onay(0);
            } else {
              motor.sepettenSil(urun.id);
            }
            kapat();
          });
        }

        form.addEventListener('submit', function (olay) {
          olay.preventDefault();
          var deger = cozumle(girdi.value);
          if (!Number.isFinite(deger) || deger <= 0) {
            hataGoster(kgMi ? 'Geçerli bir kilo yazın, örneğin 1,5.' : 'Geçerli bir adet yazın.');
            girdi.focus();
            return;
          }
          var nihai = kgMi ? Math.max(50, Math.round(deger / 50) * 50) : deger;
          if (nihai > urun.stok) {
            hataGoster(stokUyarisi());
            girdi.focus();
            return;
          }
          try {
            if (typeof ayar.onay === 'function') {
              ayar.onay(nihai);
            } else {
              motor.miktarYaz(urun.id, nihai);
            }
            kapat();
          } catch (e) {
            hataGoster(e && e.message ? e.message : 'Miktar kaydedilemedi.');
          }
        });
      },
    });
  }

  // Kısa bildirim (aria-live="polite")
  var bildirimYuva = null;
  var bildirimZamanlayici = null;

  function bildirimYuvaAl() {
    var kok = katmanKoku || document.body;
    var icerde = kok !== document.body;
    if (bildirimYuva && bildirimYuva.parentNode === kok) return bildirimYuva;
    if (bildirimYuva && bildirimYuva.parentNode) {
      bildirimYuva.parentNode.removeChild(bildirimYuva);
    }
    bildirimYuva = document.createElement('div');
    bildirimYuva.className = 'bildirim-yuva' + (icerde ? ' bildirim-yuva-ic' : '');
    bildirimYuva.setAttribute('aria-live', 'polite');
    bildirimYuva.setAttribute('role', 'status');
    kok.appendChild(bildirimYuva);
    return bildirimYuva;
  }

  function bildirim(metin, secenek) {
    var ayar = secenek || {};
    var yuva = bildirimYuvaAl();
    if (bildirimZamanlayici) {
      clearTimeout(bildirimZamanlayici);
      bildirimZamanlayici = null;
    }

    var kutu = document.createElement('div');
    kutu.className = 'bildirim-kutu';
    kutu.innerHTML = '<span>' + kacir(metin) + '</span>';

    if (typeof ayar.geriAl === 'function') {
      var geriBtn = document.createElement('button');
      geriBtn.type = 'button';
      geriBtn.className = 'bildirim-geri';
      geriBtn.textContent = 'Geri al';
      geriBtn.addEventListener('click', function () {
        if (bildirimZamanlayici) clearTimeout(bildirimZamanlayici);
        yuva.innerHTML = '';
        ayar.geriAl();
      });
      kutu.appendChild(geriBtn);
    }

    yuva.innerHTML = '';
    yuva.appendChild(kutu);

    var sure = ayar.sure || (typeof ayar.geriAl === 'function' ? 5000 : 3200);
    bildirimZamanlayici = setTimeout(function () {
      yuva.innerHTML = '';
      bildirimZamanlayici = null;
    }, sure);
  }

  // Ekran değişince eski bildirimi kaldırır; "Geri al" düğmeli olan süresini tamamlar
  function bildirimKapat() {
    if (!bildirimYuva || bildirimYuva.querySelector('.bildirim-geri')) return;
    clearTimeout(bildirimZamanlayici);
    bildirimZamanlayici = null;
    bildirimYuva.innerHTML = '';
  }

  // "Ana içeriğe geç": adres # ile rota tuttuğu için bağlantı adresi değiştirmez, yalnız odağı taşır
  document.addEventListener('click', function (olay) {
    var bag = olay.target.closest('.atla-bag');
    if (!bag) return;
    olay.preventDefault();
    document.getElementById(bag.getAttribute('href').slice(1)).focus();
  });

  // Örnek şeridi (?gomulu=1 iken gösterilmez)
  function gomuluMu() {
    return /(?:^|[?&])gomulu=1(?:&|$)/.test(location.search);
  }

  function ornekSeridi(etkin) {
    if (gomuluMu()) return null;

    var serit = document.createElement('nav');
    serit.className = 'ornek-serit';
    serit.setAttribute('aria-label', 'Örnek ekran seçimi');

    var baglar = [
      { id: 'uygulama', ad: 'Uygulama', href: 'uygulama.html' },
      { id: 'site', ad: 'Site', href: 'site.html' },
      { id: 'panel', ad: 'Panel', href: 'panel.html' },
    ];

    serit.innerHTML =
      '<a class="ornek-serit-sol" href="index.html">Örnek ekran</a>' +
      '<div class="ornek-serit-baglar">' +
        baglar.map(function (b) {
          var aktif = b.id === etkin ? ' aria-current="page"' : '';
          var rozet = b.id === 'panel' ? '<span class="ornek-serit-sayi" data-panel-yeni hidden>0</span>' : '';
          return '<a class="ornek-serit-bag" href="' + b.href + '"' + aktif + '>' + kacir(b.ad) + rozet + '</a>';
        }).join('') +
      '</div>' +
      '<button type="button" class="ornek-serit-sifirla" data-ornek-sifirla aria-label="Baştan başlat" title="Baştan başlat">' +
        simge('yenile', 'simge-16') +
        '<span class="ornek-serit-sifirla-metin">Baştan başlat</span>' +
      '</button>';

    document.body.insertBefore(serit, document.body.firstChild);

    var rozetEl = serit.querySelector('[data-panel-yeni]');
    function rozetGuncelle() {
      var yeniSayisi = motor.siparisler({ durum: 'yeni' }).length;
      if (yeniSayisi > 0) {
        rozetEl.textContent = String(yeniSayisi);
        rozetEl.hidden = false;
      } else {
        rozetEl.hidden = true;
      }
    }
    rozetGuncelle();
    motor.abone(rozetGuncelle);

    serit.querySelector('[data-ornek-sifirla]').addEventListener('click', function (olay) {
      var dugme = olay.currentTarget;
      onaySor({
        baslik: 'Baştan başlatılsın mı?',
        metin: 'Verdiğiniz siparişler ve değişiklikler silinir.',
        onayMetni: 'Baştan başlat',
        iptalMetni: 'Vazgeç',
        tehlikeli: true,
        tetikleyici: dugme,
      }).then(function (evet) {
        if (!evet) return;
        motor.sifirla();
        try {
          globalThis.dispatchEvent(new CustomEvent('market:sifirlandi'));
        } catch (e) {}
        bildirim('Örnek veriler sıfırlandı.');
      });
    });

    return serit;
  }

  // Teslimat kademe listesi HTML'i
  function teslimatKademeHtml(ayar) {
    if (!ayar || !ayar.kademeler || !ayar.kademeler.length) return '';
    var satirlar = ayar.kademeler.map(function (k) {
      var ucretMetin = k.ucret === 0 ? 'Ücretsiz' : para(k.ucret);
      return (
        '<div class="kademe-satir">' +
          '<span>' + kacir(km(k.kmUst)) + '’ye kadar</span>' +
          '<strong>' + kacir(ucretMetin) + '</strong>' +
        '</div>'
      );
    });
    var enUzak = ayar.kademeler[ayar.kademeler.length - 1].kmUst;
    satirlar.push(
      '<div class="kademe-satir">' +
        '<span>' + kacir(km(enUzak)) + ' üzeri</span>' +
        '<strong>Teslimat yok</strong>' +
      '</div>'
    );
    if (ayar.ucretsizTutar !== null && ayar.ucretsizTutar > 0) {
      satirlar.push(
        '<div class="kademe-satir">' +
          '<span>' + kacir(para(ayar.ucretsizTutar)) + ' ve üzeri</span>' +
          '<strong>Ücretsiz</strong>' +
        '</div>'
      );
    }
    if (ayar.enAzTutar > 0) {
      satirlar.push(
        '<div class="kademe-satir">' +
          '<span>En az sipariş tutarı</span>' +
          '<strong>' + kacir(para(ayar.enAzTutar)) + '</strong>' +
        '</div>'
      );
    }
    return '<div class="kademe-liste">' + satirlar.join('') + '</div>';
  }

  // Durum etiketi
  function durumMetni(durum) {
    var tablo = {
      yeni: 'Alındı',
      hazirlaniyor: 'Hazırlanıyor',
      yolda: 'Yola çıktı',
      teslim: 'Teslim edildi',
      iptal: 'İptal edildi',
    };
    return tablo[durum] || durum;
  }

  globalThis.MarketOrtak = {
    motor: motor,
    kacir: kacir,
    para: para,
    fiyatHtml: fiyatHtml,
    miktar: miktar,
    km: km,
    acikAdresMetni: acikAdresMetni,
    saat: saat,
    tarihSaat: tarihSaat,
    simge: simge,
    gorselHtml: gorselHtml,
    miktarKontrolHtml: miktarKontrolHtml,
    urunKartiIslemHtml: urunKartiIslemHtml,
    urunKarti: urunKarti,
    miktarAyari: miktarAyari,
    bildirim: bildirim,
    bildirimKapat: bildirimKapat,
    pencereAc: pencereAc,
    katmaniKapat: katmaniKapat,
    katmanKokuAyarla: katmanKokuAyarla,
    onaySor: onaySor,
    basisiBeklet: basisiBeklet,
    alanHatasiYaz: alanHatasiYaz,
    ornekSeridi: ornekSeridi,
    gomuluMu: gomuluMu,
    teslimatKademeHtml: teslimatKademeHtml,
    durumMetni: durumMetni,
  };
}());
