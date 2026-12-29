(function () {
  'use strict';

  const { ekran, motor, gec, pencereAc, kisaBildirim, yenile } = globalThis.BayiArayuz;
  const { kacir, simge, baslik, ustBaslik, alan, dugme, para, mesafe, fotograf, urunKarosu, urunSatiri, urunleriAyir,
    harita, bayiSecimi, bayiEki, bayiHatasi, adimlar, adimCizgisi, kalemFotograflari, siparisDurumu, zamanEtiketi,
    dosyaDogrula, dosyaHazirla, metniKopyala, aliciSiparisYolu, siparisSatiri, tutarSatiri } = globalThis.BayiOrtak;
  const { kalemler, bayiler } = globalThis.BayiVeri;
  const zeytinGrubu = { id: 'zeytin-ve-zeytinyagi', ad: 'Zeytin ve zeytinyağı' };
  const zeytinKalemleri = new Set(['zeytin', 'zeytinyagi']);
  const teslimBasligi = 'Teslim alacağınız bayi';
  const urunlerYolu = '/alici/urunler';
  const bildirimYolu = '/alici/bildirimler';
  const siparislerYolu = '/alici/siparislerim';
  const siparisYolu = siparis => aliciSiparisYolu(siparis.kod);
  const odemeYolu = siparis => '/alici/odeme/' + encodeURIComponent(siparis.kod);
  const aliciBayileri = bayiler.filter(bayi => Number.isFinite(bayi.aliciKm));
  const seciliBayi = () => motor.bayi(motor.durum().teslimBayisiId);
  const aliciSiparisi = kod => motor.aliciSiparisleri().find(siparis => siparis.kod === kod);
  const dekontBekleniyor = siparis => siparis.durum === 'dekont-bekleniyor';
  const bitti = siparis => ['teslim-edildi', 'iade'].includes(siparis.durum);
  const bayide = siparis => siparis.durum === 'alici-bayisinde';
  const dosyaHarfleri = new Intl.Segmenter('tr');
  const siralamalar = [
    { deger: 'onerilen', metin: 'Önerilen' },
    { deger: 'fiyat-artan', metin: 'Önce düşük fiyat' },
    { deger: 'fiyat-azalan', metin: 'Önce yüksek fiyat' }
  ];

  function urunlerAdresi({ kalem, ara, sirala, odak } = {}) {
    const q = new URLSearchParams();
    for (const [ad, deger] of Object.entries({ kalem, ara, sirala, odak })) {
      if (deger && (ad !== 'sirala' || deger !== 'onerilen')) q.set(ad, deger);
    }
    const sorgu = q.toString();
    return urunlerYolu + (sorgu ? '?' + sorgu : '');
  }

  function bayiPenceresi() {
    pencereAc({
      baslik: teslimBasligi,
      icerik: () => bayiSecimi(aliciBayileri, { secilen: seciliBayi()?.id })
    });
  }

  function urunIzgarasi(urunler, ilkSirayaOncelik = true) {
    return '<div class="urun-izgarasi">' + urunler.map((urun, i) =>
      urunKarosu(urun, { oncelik: ilkSirayaOncelik && i < 2 })).join('') + '</div>';
  }

  function urunBolumu(ad, icerik, yol) {
    return '<section class="urun-bolumu"><div class="bolum-basligi"><h2>' + kacir(ad) + '</h2>' +
      (yol ? dugme('Tümü', { yol, tur: 'metin', etiket: 'Tümü, ' + ad }) : '') + '</div>' + icerik + '</section>';
  }

  function urunSirasi(ad, urunler, yol) {
    if (!urunler.length) return '';
    return urunBolumu(ad, '<div class="urun-sirasi" data-yatay-kaydir="' + kacir(ad) + '">' +
      urunler.map(urun => urunKarosu(urun)).join('') + '</div>', yol);
  }

  function anaSiparis() {
    const siparis = motor.aliciSiparisleri().find(siparis => !bitti(siparis));
    if (!siparis) return '';
    const yol = dekontBekleniyor(siparis) ? odemeYolu(siparis) : siparisYolu(siparis);
    return '<a class="ana-siparis' + (bayide(siparis) ? ' bayide' : '') + '" href="#' + yol + '">' +
      fotograf(siparis, { oncelik: true }) + '<span><strong>' + kacir(siparisDurumu(siparis, motor)) + '</strong><small>' +
      kacir(siparis.urunAd) + '</small></span>' + simge('ileri') + '</a>';
  }

  function anaSayfa() {
    const urunler = motor.urunler();
    const { yeni: yeniEklenenler } = urunleriAyir(urunler);
    const sutKalemi = kalemler.find(kalem => kalem.id === 'sut-urunleri');
    const bayi = seciliBayi();
    const secim = { secilen: bayi?.id };
    return '<div class="sayfa alici-ana"><h1 class="gizli-metin" tabindex="-1">Ana sayfa</h1><header class="alici-ust">' +
      '<button type="button" class="bayi-ac" data-islem="bayi-penceresi">' + simge('konum-dolu') +
      '<span><small>' + teslimBasligi + '</small><strong>' + kacir(bayi?.ad ?? 'Bayi seçin') + simge('asagi') + '</strong></span></button></header>' +
      '<a class="alan-baglanti" href="#' + urunlerAdresi({ odak: 'ara' }) + '">' + simge('ara') + '<span>Ürün ara</span></a>' +
      anaSiparis() + '<section class="urun-bandi"><img src="img/band.webp" alt="" width="1100" height="619" fetchpriority="high">' +
      '<div><h2>Siparişiniz<br>bayinize<br>gelsin</h2><p>Hazır olunca haber veririz</p></div></section>' +
      '<nav class="kalem-fotograflari" data-yatay-kaydir="kalemler" aria-label="Ürün kalemleri">' + kalemler.map(kalem =>
        '<a href="#' + urunlerAdresi({ kalem: kalem.id }) + '">' +
        fotograf({ gorsel: 'img/urun/' + kalemFotograflari[kalem.id] + '.webp' }, { oncelik: true }) +
        '<span>' + kacir(kalem.ad) + '</span></a>').join('') + '</nav>' +
      urunSirasi('Yeni eklenenler', yeniEklenenler) +
      urunBolumu('Ürünler', urunIzgarasi(urunler.slice(0, 4), false), urunlerYolu) +
      urunSirasi(sutKalemi.ad, urunler.filter(urun => urun.kalem === sutKalemi.id), urunlerAdresi({ kalem: sutKalemi.id })) +
      urunSirasi(zeytinGrubu.ad, urunler.filter(urun => zeytinKalemleri.has(urun.kalem)), urunlerAdresi({ kalem: zeytinGrubu.id })) +
      '<section class="ana-teslim"><h2>Teslim noktaları</h2>' + harita(secim) + bayiSecimi(aliciBayileri, secim) + '</section></div>';
  }

  function suzgecler(q) {
    return {
      kalem: q.kalem === zeytinGrubu.id || kalemler.some(kalem => kalem.id === q.kalem) ? q.kalem : '',
      ara: q.ara ?? '',
      sirala: siralamalar.some(secenek => secenek.deger === q.sirala) ? q.sirala : 'onerilen'
    };
  }

  function suzulenUrunler({ ara, kalem, sirala }) {
    if (kalem === zeytinGrubu.id) {
      return motor.urunler({ arama: ara, siralama: sirala }).filter(urun => zeytinKalemleri.has(urun.kalem));
    }
    return motor.urunler({ arama: ara, kalem, siralama: sirala });
  }

  function sonuclar(urunler) {
    return urunler.length ? urunIzgarasi(urunler) :
      '<div class="bos-ekran"><h2>Ürün bulunamadı</h2><p>Başka bir ürün adı yazın ya da farklı bir kalem seçin.</p>' +
      dugme('Aramayı temizle', { yol: urunlerYolu, tur: 'ikincil' }) + '</div>';
  }

  function urunlerSayfasi(_, q) {
    const suzgec = suzgecler(q);
    const urunler = suzulenUrunler(suzgec);
    const kalemSecenekleri = [{ id: '', ad: 'Tümü' }, ...kalemler];
    if (suzgec.kalem === zeytinGrubu.id) kalemSecenekleri.splice(1, 0, zeytinGrubu);
    return '<div class="sayfa urunler-sayfasi">' + baslik('Ürünler') + '<form data-islem="arama-gonder" data-taslak="arama" role="search">' +
      alan({ ad: 'ara', etiket: 'Ürün ara', deger: suzgec.ara, tur: 'search', ipucu: 'Ürün ara', islem: 'arama-yaz', gizli: true, onEk: 'ara' }) + '</form>' +
      '<nav class="kalem-suzgecleri" data-yatay-kaydir="suzgecler" aria-label="Ürün kalemleri">' + kalemSecenekleri.map(kalem =>
        '<a href="#' + kacir(urunlerAdresi({ ...suzgec, kalem: kalem.id })) + '"' +
        (suzgec.kalem === kalem.id ? ' aria-current="true"' : '') + '>' + kacir(kalem.ad) + '</a>').join('') + '</nav>' +
      '<div class="sonuc-cubugu"><p id="sonuc-sayisi" class="sayisal" role="status">' + urunler.length + ' ürün</p>' +
      alan({ ad: 'sirala', etiket: 'Sıralama', deger: suzgec.sirala, tur: 'select', secenekler: siralamalar, islem: 'siralama-sec', gizli: true }) +
      '</div><div id="urun-sonuclari">' + sonuclar(urunler) + '</div></div>';
  }

  function aramaGuncelle(alan, q) {
    const suzgec = { ...suzgecler(q), ara: alan.value };
    const kok = alan.closest('main');
    const urunler = suzulenUrunler(suzgec);
    gec(urunlerAdresi(suzgec), { yerinde: true });
    for (const baglanti of kok.querySelectorAll('.kalem-suzgecleri a')) {
      const parametreler = new URLSearchParams(baglanti.hash.split('?')[1]);
      baglanti.href = '#' + urunlerAdresi({ ...suzgec, kalem: parametreler.get('kalem') });
    }
    kok.querySelector('#sonuc-sayisi').textContent = urunler.length + ' ürün';
    kok.querySelector('#urun-sonuclari').innerHTML = sonuclar(urunler);
  }

  function detayAltCiz(urun, yerel) {
    const adet = Math.max(1, Math.min(urun.stok, yerel.adet ?? 1));
    const adetDugmesi = (degisim, simgeAdi, etiket, pasif) => '<button class="simge-dugme" type="button" data-islem="adet-degistir" data-deger="' +
      degisim + '" aria-label="' + etiket + '"' + (pasif ? ' disabled' : '') + '>' + simge(simgeAdi) + '</button>';
    return '<div class="adet" role="group" aria-label="Adet">' +
      adetDugmesi(-1, 'eksi', 'Adedi azalt', adet === 1) + '<output class="sayisal">' + (urun.stok ? adet : 0) + '</output>' +
      adetDugmesi(1, 'arti', 'Adedi artır', adet >= urun.stok) + '</div>' +
      dugme('Sipariş ver', { yol: '/alici/siparis/' + encodeURIComponent(urun.id) + '?adet=' + adet, pasif: !urun.stok });
  }

  function detay(p, q, yerel) {
    const urun = motor.urun(p.id);
    if (!urun) return bulunamadi('urun');
    const satici = motor.satici(urun.saticiId);
    const bayi = seciliBayi();
    const digerUrunler = motor.urunler({ saticiId: urun.saticiId }).filter(oge => oge.id !== urun.id);
    const fiyat = '<strong class="buyuk sayisal">' + para(urun.fiyat) + '</strong>';
    return '<div class="detay-akis" data-kaydir><div class="detay-gorsel">' +
      fotograf(urun, { boyut: 'genis', alt: urun.ad, oncelik: true }) +
      '<a class="simge-dugme detay-geri" href="#' + urunlerYolu + '" data-islem="geri" aria-label="Geri">' + simge('geri') + '</a></div>' +
      '<div class="sayfa detay-icerik"><div class="detay-urun">' + baslik(urun.ad) + '<small>' + kacir(urun.miktar) + '</small>' +
      (urun.stok ? fiyat : '<div class="detay-fiyat-satiri">' + fiyat + '<strong class="detay-tukendi">Tükendi</strong></div>') + '</div>' +
      '<div class="bilgi-satiri">' + simge('dukkan') + '<span><small>Satıcı</small><strong>' +
      kacir([satici?.ad, satici?.sehir].filter(Boolean).join(', ')) + '</strong></span></div>' +
      '<div class="bilgi-satiri">' + simge('konum') + '<span><small>Teslim noktası</small><strong>' +
      kacir(bayi ? bayi.ad + ', ' + mesafe(bayi.aliciKm) : 'Bayi seçin') + '</strong></span>' +
      dugme('Değiştir', { islem: 'bayi-penceresi', tur: 'metin' }) + '</div>' +
      '<div class="detay-aciklama">' + (urun.stok ? '<p>Stokta ' + urun.stok + ' adet</p>' : '') +
      (urun.aciklama ? '<p>' + kacir(urun.aciklama) + '</p>' : '') + '<small>Örnek ürün</small></div>' +
      urunSirasi('Aynı satıcıdan', digerUrunler) + '</div></div>' +
      '<footer class="alt-islem" id="detay-alt">' + detayAltCiz(urun, yerel) + '</footer>';
  }

  function adetDegistir(_, eleman, p, q, yerel) {
    const urun = motor.urun(p.id);
    if (!urun?.stok) return;
    const eldeki = Math.max(1, Math.min(urun.stok, yerel.adet ?? 1));
    yerel.adet = Math.max(1, Math.min(urun.stok, eldeki + Number(eleman.dataset.deger)));
    const alt = eleman.closest('#detay-alt');
    const odakli = eleman === document.activeElement;
    alt.innerHTML = detayAltCiz(urun, yerel);
    if (odakli) {
      const dugme = alt.querySelector('[data-deger="' + eleman.dataset.deger + '"]:enabled') ?? alt.querySelector('a');
      dugme?.focus({ preventScroll: true });
    }
  }

  function bulunamadi(tur) {
    const urun = tur === 'urun';
    return '<div class="sayfa bulunamadi">' + baslik(urun ? 'Ürün bulunamadı' : 'Bu sipariş bulunamadı.') +
      (urun ? '<p>Ürünler sayfasından başka bir ürün seçin.</p>' : '') +
      dugme(urun ? 'Ürünlere dön' : 'Siparişlerime dön', { yol: urun ? urunlerYolu : siparislerYolu, tur: 'ikincil' }) + '</div>';
  }

  function siparisAdedi(stok, istek) {
    const sayi = /^\d+$/.test(istek ?? '') ? Number(istek) : 1;
    const istenen = Number.isSafeInteger(sayi) && sayi > 0 ? sayi : 1;
    return {
      adet: Math.min(istenen, stok),
      uyari: stok === 0 ? 'Bu ürün tükendi.' :
        stok < istenen ? 'Stok azaldı. En fazla ' + stok + ' adet sipariş verebilirsiniz.' : ''
    };
  }

  function siparis(p, q, yerel) {
    const urun = motor.urun(p.urunId);
    if (!urun) return bulunamadi('urun');
    const { adet, uyari } = siparisAdedi(urun.stok, q.adet);
    const secilen = seciliBayi()?.id;
    const secim = { secilen };
    const toplam = Math.round(urun.fiyat * 100) * adet / 100;
    return '<form class="islem-formu" data-islem="siparis-onayla"><div class="islem-icerik" data-kaydir>' +
      ustBaslik(teslimBasligi, '/alici/urun/' + encodeURIComponent(urun.id)) +
      '<div class="sayfa siparis-urun-ozeti">' + urunSatiri(urun, { alt: adet + ' adet × ' + urun.miktar, vurgu: '', oncelik: true }) + '</div>' +
      harita(secim) + '<div class="sayfa siparis-bayileri">' + bayiSecimi(aliciBayileri, secim) + '</div></div>' +
      '<footer class="alt-islem siparis-alt"><p class="alan-hatasi" role="status">' + kacir(yerel.gonderiliyor ? '' : yerel.hata || uyari) + '</p>' +
      '<p class="siparis-notu">Ürünler bozulabildiği için sipariş verildikten sonra iptal edilemez.</p>' +
      '<div class="siparis-alt-satir">' + tutarSatiri('Toplam', toplam) +
      dugme('Siparişi onayla', { gonder: true, pasif: !adet || !secilen || yerel.gonderiliyor }) + '</div></footer></form>';
  }

  function siparisOnayla(_, form, p, q, yerel) {
    const urun = motor.urun(p.urunId);
    if (!urun || yerel.gonderiliyor) return;
    const { adet } = siparisAdedi(urun.stok, q.adet);
    const bayiId = seciliBayi()?.id;
    if (!adet || !bayiId) return;
    yerel.hata = '';
    yerel.gonderiliyor = true;
    try {
      const yeni = motor.siparisOlustur({ urunId: urun.id, adet, bayiId });
      gec(odemeYolu(yeni), { degistir: true });
    } catch (hata) {
      yerel.gonderiliyor = false;
      const mesaj = bayiHatasi(hata);
      if (hata.kod === 'STOK_YETERSIZ' || hata.kod === 'BULUNAMADI') {
        motor.disaridanYenile();
      } else {
        yerel.hata = mesaj;
        form.querySelector('.alan-hatasi').textContent = mesaj;
      }
    }
  }

  function ornekDekont(siparis) {
    const svg = document.createElement('template');
    svg.innerHTML = '<svg width="360" height="240" viewBox="0 0 360 240">' +
      '<rect width="360" height="240" fill="#f1f4f8"/><rect x="20" y="20" width="320" height="200" rx="10" fill="white"/>' +
      '<g fill="#12192c" font-family="sans-serif"><text x="42" y="72" font-size="22" font-weight="bold">Örnek dekont</text>' +
      '<path d="M42 96h276" stroke="#e1e6ee"/><text x="42" y="138" font-size="18">' + kacir(siparis.kod) + '</text>' +
      '<text x="42" y="184" font-size="30" font-weight="bold">' + kacir(para(siparis.tutar)) + '</text></g></svg>';
    const kaynak = new XMLSerializer().serializeToString(svg.content.firstElementChild);
    return { ad: 'Örnek dekont', onizleme: 'data:image/svg+xml,' + encodeURIComponent(kaynak), ornek: true };
  }

  function dekontGorseli(dekont, alt = '') {
    const kaynak = dekont.onizleme ?? '';
    if (!/^data:image\/(?:jpeg;base64,[a-z\d+/=]+|svg\+xml,%3Csvg%20[^\s]+)$/i.test(kaynak)) return '';
    return '<img class="dekont-gorseli" src="' + kacir(kaynak) + '" alt="' + kacir(alt) + '">';
  }

  function dekontAdi(ad) {
    const nokta = ad.lastIndexOf('.');
    const govde = nokta > 0 ? ad.slice(0, nokta) : ad;
    const bolum = dosyaHarfleri.segment(govde).containing(govde.length - 1)?.index ?? 0;
    return '<span class="gizli-metin">' + kacir(ad) + '</span><span class="dosya-adi" dir="ltr" aria-hidden="true">' +
      '<span>' + kacir(ad.slice(0, bolum)) + '</span><span>' + kacir(ad.slice(bolum)) + '</span></span>';
  }

  function dosyaEtiketi(dekont, hazirlaniyor) {
    if (hazirlaniyor) return '<span role="status">Dekont hazırlanıyor…</span>';
    if (!dekont) return simge('yukle') + '<strong>Dekontu yükleyin</strong><small>Fotoğraf ya da PDF</small>';
    return (dekontGorseli(dekont) || simge('dosya')) + '<strong>' + dekontAdi(dekont.ad) + '</strong><span>Değiştir</span>';
  }

  function odeme(p, q, yerel) {
    const siparis = aliciSiparisi(p.kod);
    if (!siparis) return bulunamadi();
    const ust = ustBaslik('Ödeme', siparisYolu(siparis));
    if (!yerel.gonderiliyor && !dekontBekleniyor(siparis)) {
      return ust + '<div class="sayfa bos-ekran"><p>Dekont zaten yüklendi.</p>' +
        dugme('Siparişi gör', { yol: siparisYolu(siparis) }) + '</div>';
    }
    return '<form class="islem-formu" data-islem="dekont-gonder"><div class="islem-icerik" data-kaydir>' +
      ust + '<div class="sayfa odeme-icerik"><p class="buyuk odeme-tutari sayisal">' + para(siparis.tutar) + '</p>' +
      '<div class="odeme-kodu"><div><span>Açıklamaya yazın</span><strong id="odeme-kodu" class="buyuk sayisal" translate="no">' +
      kacir(siparis.kod) + '</strong></div><button type="button" class="simge-dugme" data-islem="kod-kopyala" aria-label="Kodu kopyala">' +
      simge('kopyala') + '</button></div><div class="odeme-bilgisi"><p>Şirketinizin banka bilgileri burada görünecek</p>' +
      '<small>Demoda gerçek para gönderilmez.</small></div>' +
      '<div class="dekont-alani" data-taslak="dekont"><input type="file" class="gizli-metin" id="dekont-dosya" name="dekont" accept="image/*,.pdf,application/pdf"' +
      ' data-islem="dekont-sec" aria-describedby="dekont-hatasi"' + (yerel.hata ? ' aria-invalid="true"' : '') + '>' +
      '<label class="dekont-secim" for="dekont-dosya">' + dosyaEtiketi(yerel.dekont, yerel.hazirlaniyor) + '</label>' +
      '<p id="dekont-hatasi" class="alan-hatasi" role="status">' + kacir(yerel.hata) + '</p></div>' +
      dugme('Örnek dekont kullan', { islem: 'ornek-dekont', tur: 'metin', gizli: yerel.dekont?.ornek }) + '</div></div>' +
      '<footer class="alt-islem">' + dugme('Dekontu gönder', { gonder: true, pasif: yerel.gonderiliyor }) + '</footer></form>';
  }

  function dekontGuncelle(form, yerel, odakla = false) {
    if (!form.isConnected) return;
    const dosya = form.querySelector('#dekont-dosya');
    const etiket = dosya.labels[0];
    const hata = form.querySelector('#dekont-hatasi');
    etiket.innerHTML = dosyaEtiketi(yerel.dekont, yerel.hazirlaniyor);
    hata.textContent = yerel.hata ?? '';
    form.querySelector('[data-islem="ornek-dekont"]').hidden = Boolean(yerel.dekont?.ornek);
    if (yerel.hata) dosya.setAttribute('aria-invalid', 'true');
    else dosya.removeAttribute('aria-invalid');
    if (odakla) dosya.focus({ preventScroll: true });
    if (odakla || yerel.hata) etiket.scrollIntoView({ block: 'nearest' });
    if (yerel.hata) hata.scrollIntoView({ block: 'nearest' });
  }

  async function dekontSec(_, alan, p, q, yerel) {
    const dosya = alan.files[0];
    if (!dosya) return;
    alan.value = '';
    const secim = dosyaDogrula(dosya);
    const istek = Symbol();
    Object.assign(yerel, { istek, hata: secim.hata, dekont: null, hazirlaniyor: !secim.hata });
    dekontGuncelle(alan.form, yerel);
    if (secim.hata) return;
    const dekont = await dosyaHazirla(dosya, secim.tur);
    if (yerel.istek !== istek) return;
    Object.assign(yerel, { dekont, hata: '', hazirlaniyor: false });
    if (alan.isConnected) dekontGuncelle(alan.form, yerel);
    else yenile(yerel);
  }

  function ornekDekontSec(_, dugme, p, q, yerel) {
    const siparis = aliciSiparisi(p.kod);
    if (!siparis || !dekontBekleniyor(siparis)) return;
    Object.assign(yerel, { istek: null, dekont: ornekDekont(siparis), hata: '', hazirlaniyor: false });
    dekontGuncelle(dugme.form, yerel, true);
  }

  async function kodKopyala(_, dugme) {
    const kopyalandi = await metniKopyala(dugme.form.querySelector('#odeme-kodu'));
    if (dugme.isConnected) kisaBildirim(kopyalandi ? 'Kopyalandı' : 'Kodu seçip kopyalayın.');
  }

  function dekontGonder(_, form, p, q, yerel) {
    const siparis = aliciSiparisi(p.kod);
    if (!siparis || !dekontBekleniyor(siparis) || yerel.gonderiliyor) return;
    if (!yerel.dekont) {
      yerel.hata = yerel.hazirlaniyor ? 'Dekont hazırlanıyor.' : yerel.hata || 'Önce dekontu ekleyin.';
      dekontGuncelle(form, yerel, true);
      return;
    }
    yerel.gonderiliyor = true;
    try {
      const guncel = motor.dekontYukle(siparis.kod, yerel.dekont);
      gec(siparisYolu(guncel), { degistir: true, ustOnay: 'Dekontunuz alındı' });
    } catch (hata) {
      yerel.gonderiliyor = false;
      yerel.hata = bayiHatasi(hata);
      if (hata.kod === 'ZATEN_YAPILDI' || hata.kod === 'BULUNAMADI') {
        motor.disaridanYenile();
        kisaBildirim(yerel.hata);
      } else {
        dekontGuncelle(form, yerel, true);
      }
    }
  }

  function siparisler() {
    const liste = motor.aliciSiparisleri();
    if (!liste.length) return '<div class="sayfa">' + baslik('Siparişlerim') +
      '<div class="bos-ekran"><p>Henüz siparişiniz yok.</p>' + dugme('Ürünleri gör', { yol: urunlerYolu, tur: 'ikincil' }) + '</div></div>';
    const gruplar = [
      ['Süren siparişler', liste.filter(siparis => !bitti(siparis))],
      ['Biten siparişler', liste.filter(bitti)]
    ];
    return '<div class="sayfa siparisler-sayfasi">' + baslik('Siparişlerim') + gruplar.map(([ad, siparisler]) => siparisler.length ?
      '<section><h2>' + ad + '</h2>' + siparisler.map(siparis => siparisSatiri(siparis, {
        yol: siparisYolu(siparis), durum: siparisDurumu(siparis, motor), zaman: siparis.olaylar[0].zaman
      })).join('') + '</section>' : '').join('') + '</div>';
  }

  function siparisDurumSayfasi(p) {
    const siparis = aliciSiparisi(p.kod);
    if (!siparis) return bulunamadi();
    const bayi = motor.bayi(siparis.aliciBayisiId);
    const hazir = bayide(siparis);
    const { dekont } = siparis;
    const onizleme = dekont && dekontGorseli(dekont);
    const adimListesi = adimlar(siparis, motor);
    let teslimBilgisi = 'Teslim noktanız: ' + kacir(bayi.ad);
    if (siparis.durum === 'iade') teslimBilgisi = 'Bayi ürünü uygun bulmadı, satıcıya geri verdi. ' + para(siparis.tutar) + ' iade edildi.';
    if (hazir) teslimBilgisi = kacir(bayi.ad + ', ' + bayi.saat);
    if (siparis.durum === 'teslim-edildi') {
      teslimBilgisi = kacir(bayi.ad) + ', ' + zamanEtiketi(adimListesi.at(-1).zaman, { tarihli: true });
    }
    return ustBaslik(siparis.kod, siparislerYolu) +
      '<section class="sayfa durum-bandi' + (hazir ? ' bayide' : '') + '"><h2>' + kacir(siparisDurumu(siparis, motor)) + '</h2>' +
      '<p class="sayisal">' + teslimBilgisi + '</p>' +
      (hazir ? '<p class="teslim-kodu">Bayide bu kodu gösterin<strong class="buyuk sayisal" translate="no">' +
        kacir(siparis.kod) + '</strong></p>' : '') + '</section><div class="sayfa durum-icerik">' +
      (dekontBekleniyor(siparis) ? dugme('Dekontu yükle', { yol: odemeYolu(siparis) }) : '') +
      urunSatiri(siparis, { alt: siparis.adet > 1 ? siparis.adet + ' adet × ' + siparis.miktar : siparis.miktar }) +
      adimCizgisi(adimListesi) +
      (dekont ? '<section class="durum-dekont"><h2>Dekont</h2>' + (onizleme ?
        '<button class="dekont-ac" type="button" data-islem="dekont-ac">' + onizleme + dekontAdi(dekont.ad) +
        '<span class="gizli-metin">Dekontu büyüt</span>' + simge('ileri') + '</button>' :
        '<p>' + dekontAdi(dekont.ad) + '</p>') + '</section>' : '') + '</div>';
  }

  function dekontAc(_, eleman, p) {
    const dekont = aliciSiparisi(p.kod)?.dekont;
    if (!dekont) return;
    pencereAc({ baslik: 'Dekont', icerik: '<div class="dekont-buyuk">' + dekontGorseli(dekont, dekont.ad) + '</div>' });
  }

  function bildirimler() {
    const liste = motor.bildirimler();
    return '<div class="sayfa bildirimler-sayfasi">' + baslik('Bildirimler') + (liste.length ?
      '<ul class="bildirim-listesi">' + liste.map(bildirim => {
        const siparis = motor.siparis(bildirim.kod);
        const bayi = motor.bayi(siparis.aliciBayisiId);
        return '<li>' + siparisSatiri(siparis, {
          yol: siparisYolu(siparis), durum: bildirim.tur === 'iade' ? siparisDurumu(siparis, motor) : 'Ürününüz ' + bayiEki(bayi.ad, 'bulunma'),
          zaman: bildirim.zaman
        }) + '</li>';
      }).join('') + '</ul>' : '<div class="bos-ekran">' + simge('zil') + '<p>Ürününüz bayiye ulaşınca burada haber veririz.</p></div>') + '</div>';
  }

  const rol = 'alici';
  const bayiOlaylari = { 'bayi-penceresi': bayiPenceresi };
  ekran('/alici', { rol, sekme: '/alici', baslik: 'Ana sayfa', ciz: anaSayfa, olaylar: { click: bayiOlaylari } });
  ekran(urunlerYolu, {
    rol, sekme: urunlerYolu, baslik: 'Ürünler', ciz: urunlerSayfasi,
    bagla(kok, p, q, yerel, yenileniyor) {
      if (!yenileniyor) {
        const serit = kok.querySelector('.kalem-suzgecleri');
        const secili = serit.querySelector('[aria-current]').getBoundingClientRect();
        const sinir = serit.getBoundingClientRect();
        if (secili.left < sinir.left) serit.scrollLeft -= Math.ceil(sinir.left - secili.left);
        else if (secili.right > sinir.right) serit.scrollLeft += Math.ceil(secili.right - sinir.right);
      }
      if (q.odak === 'ara' && !yerel.aramaAcildi) {
        yerel.aramaAcildi = true;
        kok.querySelector('#alan-ara').focus({ preventScroll: true });
      }
    },
    olaylar: {
      input: { 'arama-yaz': (_, eleman, p, q) => aramaGuncelle(eleman, q) },
      submit: { 'arama-gonder': (_, form) => form.querySelector('input').blur() },
      change: {
        'siralama-sec': (_, eleman, p, q) => gec(urunlerAdresi({ ...suzgecler(q), sirala: eleman.value }))
      }
    }
  });
  ekran('/alici/urun/:id', {
    rol, geri: urunlerYolu, baslik: 'Ürün detayı', ciz: detay,
    olaylar: { click: { ...bayiOlaylari, 'adet-degistir': adetDegistir } }
  });
  ekran(bildirimYolu, { rol, sekme: bildirimYolu, baslik: 'Bildirimler', ciz: bildirimler });

  ekran('/alici/siparis/:urunId', {
    rol, baslik: teslimBasligi, ciz: siparis,
    olaylar: { submit: { 'siparis-onayla': siparisOnayla } }
  });
  ekran('/alici/odeme/:kod', {
    rol, baslik: 'Ödeme', ciz: odeme,
    bagla(kok, p, q, yerel) {
      const form = kok.querySelector('.islem-formu');
      if (form) dekontGuncelle(form, yerel);
    },
    olaylar: {
      click: { 'ornek-dekont': ornekDekontSec, 'kod-kopyala': kodKopyala },
      change: { 'dekont-sec': dekontSec },
      submit: { 'dekont-gonder': dekontGonder }
    }
  });
  ekran(siparislerYolu, { rol, baslik: 'Siparişlerim', sekme: siparislerYolu, ciz: siparisler });
  ekran(siparislerYolu + '/:kod', {
    rol, baslik: 'Sipariş durumu', ciz: siparisDurumSayfasi,
    olaylar: { click: { 'dekont-ac': dekontAc } }
  });
})();
