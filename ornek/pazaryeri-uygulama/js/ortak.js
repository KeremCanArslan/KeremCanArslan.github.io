(function () {
  'use strict';

  // BayiOrtak: simge(ad), fotograf(ürün, {boyut, alt}), urunKarosu(ürün), urunSatiri(ürün veya sipariş, {yol, ad, alt, vurgu}).
  // dugme(metin, {islem, deger, yol, tur, pasif}), alan({ad, etiket, deger, tur, secenekler, hata}), baslik(metin).
  // harita({secilen, rota, islem}), bayiSecimi(bayiler, {secilen, islem}), adimCizgisi([{metin, zaman, yol, sirada}]).
  // adimlar(sipariş, motor, { bayiBakisi }), siparisDurumu(sipariş, motor), bayiEki(ad, hâl), zamanGoster(tarih).
  // siparisUrunAdi(sipariş), aliciSiparisYolu(kod), saticiSiparisYolu(kod, hesapId?), bayiIsYolu(hesapId, kod).
  // secimDugmesi(metin, islem), secimSatiri(ad, alt, {secili, islem, deger}), onayDugmeleri(metin, islem).
  // dosyaDogrula(dosya, {yalnizResim}), dosyaHazirla(dosya, tür), metniKopyala(eleman), bayiHatasi(hata).
  const kacis = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const kacir = deger => String(deger ?? '').replace(/[&<>"']/g, karakter => kacis[karakter]);
  const tam = new Intl.NumberFormat('tr-TR');
  const kurus = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const saatBicimi = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const gunBicimi = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long' });
  const tarihGecerli = deger => deger != null && deger !== '' && Number.isFinite(new Date(deger).getTime());

  function para(tutar) {
    return Number.isFinite(tutar) ? fiyatMetni(tutar) + ' TL' : '–';
  }

  const fiyatMetni = tutar => (Number.isInteger(tutar) ? tam : kurus).format(tutar);

  function saat(zaman) {
    return tarihGecerli(zaman) ? saatBicimi.format(zaman instanceof Date ? zaman : new Date(zaman)).replace(':', '.') : '–';
  }

  function gun(zaman, simdi = new Date()) {
    if (!tarihGecerli(zaman)) return '–';
    const tarih = new Date(zaman);
    const bugun = new Date(simdi);
    const dun = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() - 1);
    if (tarih.toDateString() === bugun.toDateString()) return 'Bugün';
    if (tarih.toDateString() === dun.toDateString()) return 'Dün';
    return gunBicimi.format(tarih);
  }

  const mesafe = km => Number.isFinite(km) ? tam.format(km) + ' km' : '–';

  function zamanGoster(zaman, simdi = new Date()) {
    if (!tarihGecerli(zaman)) return '–';
    const tarih = new Date(zaman);
    return (tarih.toDateString() === new Date(simdi).toDateString() ? '' : gunBicimi.format(tarih) + ' ') + saat(tarih);
  }

  function bayiEki(ad, hal) {
    const unlu = (ad.toLocaleLowerCase('tr').match(/[aeıioöuü]/g) ?? ['e']).at(-1);
    const kalin = 'aıou'.includes(unlu);
    const ekler = kalin ? { yonelme: 'na', bulunma: 'nda' } : { yonelme: 'ne', bulunma: 'nde' };
    return ad + '’' + ekler[hal];
  }

  function bayiHatasi(hata) {
    if (!(hata instanceof globalThis.BayiMotor.BayiHata)) throw hata;
    return hata.message;
  }

  function dosyaDogrula(dosya, { yalnizResim = false } = {}) {
    if (!dosya) return { hata: 'Önce dosya seçin.' };
    if (dosya.size > 15 * 1024 ** 2) return { hata: 'Dosya en fazla 15 MB olabilir.' };
    const tur = dosya.type.toLowerCase();
    const belirsiz = !tur || tur === 'application/octet-stream';
    if (!yalnizResim && (tur === 'application/pdf' || belirsiz && /\.pdf$/i.test(dosya.name))) return { tur: 'pdf' };
    if (tur.startsWith('image/') || belirsiz && /\.(?:avif|bmp|gif|heic|heif|jpe?g|png|svg|tiff?|webp)$/i.test(dosya.name)) {
      return { tur: 'resim' };
    }
    return { hata: yalnizResim ? 'Bir fotoğraf seçin.' : 'Fotoğraf ya da PDF seçin.' };
  }

  async function dosyaHazirla(dosya, tur) {
    const sonuc = { ad: dosya.name, onizleme: null };
    if (tur !== 'resim') return sonuc;
    const yol = URL.createObjectURL(dosya);
    try {
      const resim = new Image();
      resim.src = yol;
      await resim.decode();
      const tuval = document.createElement('canvas');
      const olcek = Math.min(1, 900 / Math.max(resim.naturalWidth, resim.naturalHeight));
      tuval.width = Math.max(1, Math.round(resim.naturalWidth * olcek));
      tuval.height = Math.max(1, Math.round(resim.naturalHeight * olcek));
      const baglam = tuval.getContext('2d');
      if (!baglam) return sonuc;
      baglam.fillStyle = '#fff';
      baglam.fillRect(0, 0, tuval.width, tuval.height);
      baglam.drawImage(resim, 0, 0, tuval.width, tuval.height);
      sonuc.onizleme = tuval.toDataURL('image/jpeg', 0.8);
    } catch {
      // Dekontta dosya adı gösterilir. Ürün formu geçerli bir önizleme ister.
      return sonuc;
    } finally {
      URL.revokeObjectURL(yol);
    }
    return sonuc;
  }

  async function metniKopyala(eleman) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(eleman.textContent);
        return true;
      } catch {
        // Bazı yerel dosya izinlerinde yalnız seçili metin kopyalanabilir.
        return secerekKopyala(eleman);
      }
    }
    return secerekKopyala(eleman);
  }

  function secerekKopyala(eleman) {
    if (!eleman.isConnected) return false;
    const secim = window.getSelection();
    if (!secim) return false;
    const aralik = document.createRange();
    aralik.selectNodeContents(eleman);
    secim.removeAllRanges();
    secim.addRange(aralik);
    try {
      if (!document.execCommand('copy')) return false;
      secim.removeAllRanges();
      return true;
    } catch {
      return false;
    }
  }

  const simgeYollari = {
    ev: '<path d="M3 10l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
    'ev-dolu': '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 10l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm7 5v4h4v-4z"/>',
    sepet: '<path d="M2 9h20M4 9l2 11h12l2-11M8 9l3-6m5 6l-3-6m-3 10v3m4-3v3"/>',
    'sepet-dolu': '<path d="m7 9 3-6m7 6-3-6"/><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2 8h20v2h-2l-2 11H6L4 10H2zm7 5v4h2v-4zm4 0v4h2v-4z"/>',
    liste: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="M9 11h6m-6 4h4"/>',
    'liste-dolu': '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M5 4h3V2h8v2h3a1 1 0 0 1 1 1v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zm5 0v2h4V4zm-2 6v2h8v-2zm0 5v2h6v-2z"/>',
    zil: '<path d="M19 9a7 7 0 0 0-14 0c0 5-2 5-2 8h18c0-3-2-3-2-8M9.5 20a3 3 0 0 0 5 0"/>',
    'zil-dolu': '<path fill="currentColor" stroke="none" d="M20 9a8 8 0 0 0-16 0c0 4-2 5-2 8a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1c0-3-2-4-2-8zm-11 11a3 3 0 0 0 6 0z"/>',
    canta: '<rect x="4" y="8" width="16" height="13" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
    'canta-dolu': '<rect x="4" y="8" width="16" height="13" rx="2" fill="currentColor"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
    odeme: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-6 5h3"/>',
    'odeme-dolu': '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2zm0 3h18v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm11 4v2h4v-2z"/>',
    takvim: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h1m3 0h1m3 0h1m-9 3h1m3 0h1"/>',
    'takvim-dolu': '<path d="M8 3v4m8-4v4"/><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2H3zm0 4h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm4 2v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 4v2h2v-2zm4 0v2h2v-2z"/>',
    gecmis: '<path d="M5 9a8 8 0 1 1 1 9M5 5v5H1m11-3v5l4 2"/>',
    'gecmis-dolu': '<circle cx="13" cy="12" r="9" fill="currentColor" stroke="none"/><path d="M5 5v5H1"/><path stroke="white" d="M13 7v5l4 3"/>',
    alici: '<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a5 5 0 0 1 8-4m-8 6h8m5-5v-1a2 2 0 0 1 4 0v1"/><rect x="12" y="15" width="10" height="7" rx="1.5"/>',
    dukkan: '<path d="M3 10l2-6h14l2 6v2a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2zm2 5v6h14v-6m-9 6v-5h4v5"/>',
    depo: '<path d="M2 10l10-6 10 6M4 9v12h16V9M4 12h16M8 21v-5h4v5m0 0v-3h4v3"/>',
    konum: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    'konum-dolu': '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M21 10c0 5-9 12-9 12S3 15 3 10a9 9 0 1 1 18 0zm-9-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
    ara: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    ileri: '<path d="m9 6 6 6-6 6"/>',
    asagi: '<path d="m6 9 6 6 6-6"/>',
    geri: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    secili: '<path d="m5 12 4 4 10-10"/>',
    eksi: '<path d="M5 12h14"/>',
    arti: '<path d="M5 12h14m-7-7v14"/>',
    kapat: '<path d="m6 6 12 12M18 6 6 18"/>',
    kopyala: '<rect x="3" y="8" width="12" height="13" rx="2"/><path d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4"/>',
    yukle: '<path d="M12 16V3m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    kamera: '<path d="M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
    dosya: '<path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm8 0v5h5M8 13h7m-7 4h7"/>',
    menu: '<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>'
  };

  function simge(ad) {
    return '<svg class="simge" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><use href="#simge-' + kacir(ad) + '"/></svg>';
  }

  function simgeDefteri() {
    return '<svg aria-hidden="true">' + Object.entries(simgeYollari).map(([ad, cizim]) =>
      '<symbol id="simge-' + ad + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + cizim + '</symbol>'
    ).join('') + '</svg>';
  }

  const kalemFotograflari = {
    zeytin: 'yesil-zeytin', zeytinyagi: 'zeytinyagi', bal: 'cicek-bali', tereyagi: 'tereyagi', 'sut-urunleri': 'sut'
  };
  const ornekGorseller = new Set(globalThis.BayiVeri.urunler.map(urun => urun.gorsel));
  const ornekUrunIdleri = new Set(globalThis.BayiVeri.urunler.map(urun => urun.id));
  const urunBaglantisi = id => '/alici/urun/' + encodeURIComponent(id);
  const aliciSiparisYolu = kod => '/alici/siparislerim/' + encodeURIComponent(kod);
  const saticiSiparisYolu = (kod, hesap) => '/satici/siparis/' + encodeURIComponent(kod) +
    (hesap ? '?' + new URLSearchParams({ hesap }) : '');
  const bayiIsYolu = (hesapId, kod) => '/bayi?' + new URLSearchParams(kod ? { hesap: hesapId, kod } : { hesap: hesapId });
  const siparisUrunAdi = (siparis, { miktarli = true } = {}) =>
    siparis.urunAd + (miktarli ? ', ' + siparis.miktar : '') + (siparis.adet > 1 ? ' ×' + siparis.adet : '');

  function urunleriAyir(urunler) {
    const yeni = [];
    const ornek = [];
    for (const urun of urunler) (ornekUrunIdleri.has(urun.id) ? ornek : yeni).push(urun);
    return { yeni: yeni.reverse(), ornek };
  }

  function fotograf(urun, { boyut = 'kucuk', alt = '', oncelik = false } = {}) {
    const kayit = globalThis.BayiVeri.urunler.find(ornek => ornek.id === urun.urunId);
    const gorsel = urun.gorsel;
    const kalem = urun.kalem ?? kayit?.kalem;
    const dosya = ornekGorseller.has(gorsel) ? gorsel : 'img/urun/' + (kalemFotograflari[kalem] ?? 'sut') + '.webp';
    const [ek, genislik, yukseklik] = { kucuk: ['-k', 540, 540], kare: ['', 900, 900], genis: ['-g', 1260, 900] }[boyut];
    const kaynak = /^data:image\/jpeg;base64,[a-z\d+/=]+$/i.test(gorsel ?? '') ? gorsel :
      dosya.replace(/\.webp$/, ek + '.webp');
    return '<img class="urun-fotograf" src="' + kacir(kaynak) + '" alt="' + kacir(alt) +
      '" width="' + genislik + '" height="' + yukseklik +
      '"' + (oncelik ? ' fetchpriority="high"' : ' loading="lazy"') + '>';
  }

  function urunKarosu(urun, { oncelik = false } = {}) {
    return '<a class="urun-karosu' + (urun.stok ? '' : ' tukendi') + '" href="#' + urunBaglantisi(urun.id) + '">' +
      fotograf(urun, { oncelik }) + '<span>' + kacir(urun.ad) + '</span><small>' + kacir(urun.miktar) +
      '</small><strong class="sayisal">' + para(urun.fiyat) + '</strong>' + (urun.stok ? '' : '<small>Tükendi</small>') + '</a>';
  }

  function urunSatiri(urun, { yol, ad = urun.urunAd ?? urun.ad, alt = urun.miktar, vurgu = para(urun.tutar ?? urun.fiyat),
    durum, durumZamani, hazir = false, oncelik = false } = {}) {
    const zaman = durumZamani == null ? '' : zamanEtiketi(durumZamani, { tarihli: true });
    const etiket = yol ? 'a' : 'div';
    return '<' + etiket + ' class="urun-satiri"' + (yol ? ' href="#' + kacir(yol) + '"' : '') + '>' + fotograf(urun, { oncelik }) +
      '<div><strong>' + kacir(ad) + '</strong>' +
      (alt ? '<small class="sayisal">' + kacir(alt) + '</small>' : '') +
      (vurgu ? '<b class="buyuk sayisal">' + kacir(vurgu) + '</b>' : '') +
      (durum ? '<p>' + (zaman ? '<span>' + kacir(durum) + '</span>' + zaman : kacir(durum)) + '</p>' : '') +
      (hazir ? '<small class="bayide-etiketi">Bayide hazır</small>' : '') +
      '</div></' + etiket + '>';
  }

  function siparisSatiri(siparis, { yol, durum, zaman } = {}) {
    return '<a class="siparis-satiri" href="#' + kacir(yol) + '">' +
      fotograf(siparis) + '<div><strong>' + kacir(siparis.urunAd + ' ×' + siparis.adet) + '</strong>' +
      '<p>' + kacir(durum) + '</p><div class="siparis-satiri-kunye"><span class="sayisal" translate="no">' +
      kacir(siparis.kod) + '</span>' + zamanEtiketi(zaman, { tarihli: true }) + '</div></div></a>';
  }

  function tutarSatiri(etiket, tutar, zaman) {
    return '<div class="siparis-toplami"><span>' + kacir(etiket) +
      (zaman == null ? '' : ', ' + zamanEtiketi(zaman, { tarihli: true })) +
      '</span><strong class="buyuk sayisal">' + para(tutar) + '</strong></div>';
  }

  function dugme(metin, { islem, deger, yol, tur = 'birincil', pasif = false, gizli = false, gonder = false, ikon, etiket } = {}) {
    const nitelikler = ' class="dugme dugme-' + kacir(tur) + '"' + (etiket ? ' aria-label="' + kacir(etiket) + '"' : '');
    const icerik = (ikon ? simge(ikon) : '') + kacir(metin);
    if (yol && !pasif) return '<a' + nitelikler + ' href="#' + kacir(yol) + '">' + icerik + '</a>';
    return '<button' + nitelikler + ' type="' + (gonder ? 'submit' : 'button') + '"' +
      (islem ? ' data-islem="' + kacir(islem) + '"' : '') +
      (deger == null ? '' : ' data-deger="' + kacir(deger) + '"') + (pasif ? ' disabled' : '') +
      (gizli ? ' hidden' : '') + '>' + icerik + '</button>';
  }

  function onayDugmeleri(metin, islem, tur, ikinci = { metin: 'Vazgeç', islem: 'pencere-kapat', tur: 'ikincil' }) {
    return '<div class="pencere-dugmeleri">' + dugme(metin, { islem, tur }) + dugme(ikinci.metin, ikinci) + '</div>';
  }

  const secimDugmesi = (metin, islem) => '<button class="secim-dugmesi" type="button" aria-haspopup="dialog" data-islem="' +
    kacir(islem) + '">' + kacir(metin) + simge('asagi') + '</button>';

  function alan({ ad, etiket, deger = '', tur = 'text', secenekler = [], hata, ipucu, giris, islem, gizli = false, onEk, sonEk }) {
    const nitelikler = ' id="alan-' + kacir(ad) + '" name="' + kacir(ad) + '" autocomplete="off"' +
      (ipucu ? ' placeholder="' + kacir(ipucu) + '"' : '') + (giris ? ' inputmode="' + kacir(giris) + '"' : '') +
      (islem ? ' data-islem="' + kacir(islem) + '"' : '') +
      (hata ? ' aria-invalid="true" aria-describedby="hata-' + kacir(ad) + '"' : '');
    let kontrol;
    if (tur === 'select') {
      kontrol = '<select' + nitelikler + '>' + secenekler.map(secenek =>
        '<option value="' + kacir(secenek.deger) + '"' + (deger === secenek.deger ? ' selected' : '') + '>' +
        kacir(secenek.metin) + '</option>').join('') + '</select>';
    } else if (tur === 'textarea') {
      kontrol = '<textarea' + nitelikler + '>' + kacir(deger) + '</textarea>';
    } else {
      kontrol = '<input type="' + kacir(tur) + '"' + nitelikler + (tur === 'file' ? '' : ' value="' + kacir(deger) + '"') + '>';
    }
    return '<div class="form-alani"><label' + (gizli ? ' class="gizli-metin"' : '') + ' for="alan-' + kacir(ad) + '">' + kacir(etiket) +
      '</label><div class="alan-kontrol' + (onEk ? ' alan-simgeli' : '') + (sonEk ? ' alan-ekli' : '') + '">' +
      (onEk ? simge(onEk) : '') + kontrol + (tur === 'select' ? simge('asagi') : '') +
      (sonEk ? '<span aria-hidden="true">' + kacir(sonEk) + '</span>' : '') + '</div>' +
      (hata ? '<p class="alan-hatasi" id="hata-' + kacir(ad) + '">' + kacir(hata) + '</p>' : '') + '</div>';
  }

  const baslik = metin => '<h1 tabindex="-1">' + kacir(metin) + '</h1>';

  function ustBaslik(metin, geri) {
    return '<header class="ekran-basligi"><a class="simge-dugme" href="#' + kacir(geri) +
      '" data-islem="geri" aria-label="Geri">' + simge('geri') + '</a>' + baslik(metin) + '</header>';
  }

  const rotaPozlari = [
    { x: 555, y: 440, noktalar: [[240, 284], [300, 292], [400, 312], [450, 335], [490, 362], [570, 440], [655, 540], [703, 608], [742, 580], [775, 510], [850, 365]] },
    { x: 785, y: 630, noktalar: [[543, 645], [645, 580], [668, 570], [703, 608], [775, 697], [835, 768], [925, 590], [1025, 487]] }
  ];
  const bayiPozlari = { kadikoy: [768, 528], uskudar: [834, 400], atasehir: [1025, 487], besiktas: [1135, 605] };
  const haritaKonumu = (x, y) => '--x:' + x / 14 + '%;--y:' + y / 10.5 + '%';

  function harita({ secilen, rota, islem = 'teslim-bayisi-sec' } = {}) {
    const satici = rota != null ? rotaPozlari[rota % 2] : null;
    const [x, y] = satici ? [satici.x, satici.y] : [915, 490];
    const [basX, basY] = satici?.noktalar[0] ?? [703, 608];
    const nokta = '<svg class="harita-baslangic" style="' + haritaKonumu(basX, basY) +
      '" viewBox="-14 -14 28 28" aria-hidden="true"><circle r="11"/></svg>';
    const cizgi = satici ? '<svg class="harita-cizim" viewBox="0 0 1400 1050" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline class="harita-halka" points="' + satici.noktalar.join(' ') + '"/>' +
      '<polyline class="harita-rota" points="' + satici.noktalar.join(' ') + '"/></svg>' +
      '<svg class="harita-hedef" style="' + haritaKonumu(...satici.noktalar.at(-1)) +
      '" viewBox="0 0 24 24" aria-hidden="true"><use href="#simge-konum-dolu"/></svg>' : '';
    const dugmeler = satici ? '' : globalThis.BayiVeri.bayiler.filter(bayi => Object.hasOwn(bayiPozlari, bayi.id)).map(bayi => {
      const [bx, by] = bayiPozlari[bayi.id];
      return '<button class="harita-igne" type="button" data-odak="harita-igne" style="' + haritaKonumu(bx, by) +
        '" aria-label="' + kacir(bayi.ad) + '" aria-pressed="' + (bayi.id === secilen) + '" data-islem="' + kacir(islem) +
        '" data-deger="' + kacir(bayi.id) + '">' + simge('konum-dolu') + '</button>';
    }).join('');
    return '<div class="harita' + (satici ? ' harita-satici' : '') + '" role="group" aria-label="' +
      (satici ? 'Bayiye giden örnek rota' : 'Teslim noktaları haritası') + '"><div class="harita-katman" style="--odak-x:' +
      x / 1400 + ';--odak-y:' + y +
      'px">' + cizgi + nokta + dugmeler + '</div></div>';
  }

  function bayiSecimi(bayiler, { secilen, islem = 'teslim-bayisi-sec' } = {}) {
    return '<div class="bayi-listesi" role="group" aria-label="Bayiler">' + bayiler.map(bayi =>
      secimSatiri(bayi.ad, [mesafe(bayi.aliciKm), bayi.saat].join(', '), { secili: bayi.id === secilen, islem, deger: bayi.id })
    ).join('') + '</div>';
  }

  function secimSatiri(ad, alt, { secili, islem, deger, gerekce } = {}) {
    const nitelik = islem ? ' type="button" aria-pressed="' + Boolean(secili) + '" data-islem="' + kacir(islem) +
      '" data-deger="' + kacir(deger) + '"' : secili ? ' aria-current="true"' : '';
    const etiket = islem ? 'button' : 'li';
    return '<' + etiket + ' class="bayi-satiri"' + nitelik + '><span><strong>' + kacir(ad) + '</strong><small class="sayisal">' +
      kacir(alt) + '</small>' + (gerekce ? '<small>' + kacir(gerekce) + '</small>' : '') + '</span>' +
      (islem || secili ? '<span class="bayi-isaret">' + (secili ? simge('secili') : '') + '</span>' : '') +
      '</' + etiket + '>';
  }

  function adimCizgisi(adimlar) {
    return '<ol class="adim-cizgisi">' + adimlar.map(({ metin, zaman, yol, sirada }) =>
      '<li class="' + (zaman != null ? 'adim-tamam ' : '') + (sirada ? 'adim-sirada' : '') + '"' +
      (sirada ? ' aria-current="step"' : '') + '><span class="adim-nokta" aria-hidden="true"></span>' +
      (yol ? '<a href="#' + kacir(yol) + '">' + kacir(metin) + '</a>' : '<span>' + kacir(metin) + '</span>') +
      (zaman != null ? zamanEtiketi(zaman) : '') + '</li>'
    ).join('') + '</ol>';
  }

  function zamanEtiketi(zaman, { tarihli = false } = {}) {
    if (!tarihGecerli(zaman)) return '';
    const metin = tarihli ? gunBicimi.format(new Date(zaman)) + ' ' + saat(zaman) : zamanGoster(zaman);
    return '<time class="sayisal" datetime="' + new Date(zaman).toISOString() + '">' + metin + '</time>';
  }

  function adimlar(siparis, motor, { bayiBakisi = false, aliciBakisi = !bayiBakisi } = {}) {
    const bayi = motor.bayi(siparis.aliciBayisiId)?.ad ?? 'Teslim Bayisi';
    const saticiBayisi = siparis.saticiBayisiId;
    const saticiBayiAdi = motor.bayi(saticiBayisi)?.ad;
    const ayniBayi = saticiBayisi === siparis.aliciBayisiId;
    const teslimBayisi = bayiEki(bayi, 'yonelme');
    const birakilacakBayi = saticiBayiAdi ? bayiEki(saticiBayiAdi, 'yonelme') : 'bayiye';
    const inceleyen = saticiBayiAdi ?? 'Bayi';
    const liste = [
      ['Sipariş verildi', 'siparis-olusturuldu'],
      ['Dekont yüklendi', 'dekont-yuklendi', undefined, 'Dekont yüklenecek'],
      ['Satıcı ' + birakilacakBayi + ' bıraktı', 'teslim-aldi', saticiBayisi, 'Satıcı ' + birakilacakBayi + ' bırakacak'],
      ...(siparis.durum === 'iade' ? [['Bayi ürünü satıcıya geri verdi', 'uygun-degil', saticiBayisi]] : [
        [inceleyen + ' inceleyip paketledi', 'incelendi', saticiBayisi, inceleyen + ' inceleyip paketleyecek']
      ]),
      ...(ayniBayi ? [] : [[teslimBayisi + ' yola çıktı', 'teslim-etti', saticiBayisi, teslimBayisi + ' yola çıkacak']]),
      ...(ayniBayi && bayiBakisi ? [] : [[teslimBayisi + ' ulaştı', ayniBayi ? 'incelendi' : 'teslim-aldi', siparis.aliciBayisiId, teslimBayisi + ' ulaşacak']]),
      !aliciBakisi ? [bayiEki(bayi, 'bulunma') + ' alıcıya teslim edildi', 'teslim-etti', siparis.aliciBayisiId,
        bayiEki(bayi, 'bulunma') + ' alıcıya teslim edilecek'] :
        ['Teslim aldınız', 'teslim-etti', siparis.aliciBayisiId, 'Teslim alacaksınız']
    ].slice(0, siparis.durum === 'iade' ? 4 : undefined).map(([metin, tur, bayiId, gelecek = metin]) => {
      const zaman = siparis.olaylar.find(olay => olay.olay === tur && olay.bayiId === bayiId)?.zaman;
      return { metin: zaman == null ? gelecek : metin, zaman };
    });
    if (siparis.durum === 'iade') {
      liste.push({ metin: (aliciBakisi ? '' : 'Alıcıya ') + para(siparis.tutar) + ' iade edildi',
        zaman: liste.at(-1).zaman });
    }
    const sonraki = liste.find(adim => adim.zaman == null);
    if (sonraki) sonraki.sirada = true;
    return liste;
  }

  function siparisDurumu(siparis, motor) {
    const bayi = motor.bayi(siparis.aliciBayisiId)?.ad ?? 'Teslim Bayisi';
    return {
      'dekont-bekleniyor': 'Dekont bekleniyor',
      saticida: 'Satıcı ürünü bayiye bırakacak',
      incelemede: 'Ürün bayide inceleniyor',
      iade: 'Paranız iade edildi',
      'satici-bayisinde': 'Ürün paketlendi, yola çıkacak',
      yolda: bayiEki(bayi, 'yonelme') + ' yolda',
      'alici-bayisinde': 'Ürününüz bayide',
      'teslim-edildi': 'Teslim aldınız'
    }[siparis.durum];
  }

  globalThis.BayiOrtak = {
    kacir, para, fiyatMetni, saat, gun, mesafe, simge, simgeDefteri, fotograf, urunBaglantisi, urunKarosu, urunSatiri, urunleriAyir,
    siparisSatiri, tutarSatiri,
    dugme, onayDugmeleri, secimDugmesi, secimSatiri, alan, baslik, ustBaslik, harita, bayiSecimi, adimCizgisi, adimlar, siparisDurumu, kalemFotograflari,
    bayiEki, bayiHatasi, zamanGoster, zamanEtiketi, dosyaDogrula, dosyaHazirla, metniKopyala,
    siparisUrunAdi, aliciSiparisYolu, saticiSiparisYolu, bayiIsYolu
  };
})();
