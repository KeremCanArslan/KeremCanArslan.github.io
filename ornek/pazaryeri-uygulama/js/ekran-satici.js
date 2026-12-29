(function () {
  'use strict';

  const { ekran, motor, hesapId, hesapSec, gec, pencereAc, pencereKapat, kisaBildirim, yenile, cikisUyarisiGuncelle } = globalThis.BayiArayuz;
  const { kacir, para, fiyatMetni, mesafe, simge, baslik, ustBaslik, dugme, onayDugmeleri, secimDugmesi, secimSatiri, siparisSatiri, tutarSatiri,
    alan, urunSatiri, urunleriAyir, fotograf, urunBaglantisi, harita, dosyaDogrula, dosyaHazirla, bayiHatasi,
    siparisUrunAdi, saticiSiparisYolu: siparisYolu } = globalThis.BayiOrtak;
  const { kalemler, saticilar } = globalThis.BayiVeri;
  const { fiyatOku, paraAlinabilir } = globalThis.BayiMotor;
  const rol = 'satici';
  const siparislerYolu = '/satici';
  const urunlerYolu = '/satici/urunler';
  const odemelerYolu = '/satici/odemeler';
  const eklemeYolu = '/satici/urun-ekle';
  const saticiId = () => hesapId(rol);

  function hesapDugmesi() {
    return secimDugmesi(motor.satici(saticiId())?.ad ?? 'Satıcı seçin', 'satici-hesaplari');
  }

  function hesaplariAc() {
    const secilen = saticiId();
    pencereAc({
      baslik: 'Satıcı seçin',
      icerik: saticilar.map(satici => secimSatiri(satici.ad, satici.sehir, {
        secili: satici.id === secilen, islem: 'satici-hesabi-sec', deger: satici.id
      })).join(''),
      olaylar: { click: { 'satici-hesabi-sec': (_, eleman) => hesapSec(rol, eleman.dataset.deger) } }
    });
  }

  function saticiSiparisi(kod) {
    const siparis = motor.siparis(kod);
    return siparis?.saticiId === saticiId() ? siparis : null;
  }

  function atanmisBayi(siparis) {
    const bayi = motor.bayi(siparis.saticiBayisiId);
    const aday = siparis.atama?.adaylar.find(aday => aday.bayiId === siparis.saticiBayisiId);
    return { ad: bayi?.ad ?? 'Bayi', km: aday?.km, saat: bayi?.saat };
  }

  const teslimDurumlari = {
    incelemede: 'Bayi ürünü inceliyor', iade: 'Ürün geri verildi',
    'satici-bayisinde': 'İncelendi, paketlendi', yolda: 'Yolda',
    'alici-bayisinde': 'Alıcının bayisinde', 'teslim-edildi': 'Teslim edildi'
  };
  const bayiyeTeslimEdildi = siparis => Object.hasOwn(teslimDurumlari, siparis.durum);
  const yeniSiparisOnce = (sol, sag) => sag.olaylar[0].zaman - sol.olaylar[0].zaman;

  function siparisleriAyir(liste) {
    return {
      birakilacak: liste.filter(siparis => siparis.durum === 'saticida').sort(yeniSiparisOnce),
      teslimEdilen: liste.filter(bayiyeTeslimEdildi).sort(yeniSiparisOnce)
    };
  }

  function siparisGorunumu(siparis) {
    if (siparis.durum === 'dekont-bekleniyor') return { baslik: 'Dekont bekleniyor' };
    if (siparis.durum === 'saticida') return { baslik: 'Bu bayiye bırakın', rota: true };
    if (siparis.durum === 'incelemede') return {
      baslik: 'Bayi ürünü inceliyor', aciklama: 'İnceleme bitince paranızı bayiden alırsınız.'
    };
    if (siparis.durum === 'iade') return {
      baslik: 'Ürün geri verildi', aciklama: 'Bayi ürünü uygun bulmadı, bu sipariş için ödeme yapılmaz.'
    };
    if (siparis.paraAlindi != null) return { baslik: 'Ödeme alındı', kayit: true };
    return { baslik: 'Ürün incelendi', eylem: 'Paramı aldım' };
  }

  function siparisListesi() {
    const { birakilacak, teslimEdilen } = siparisleriAyir(motor.saticiSiparisleri(saticiId()));
    const gruplar = [['Bayiye bırakılacak', birakilacak], ['Bıraktıklarınız', teslimEdilen]];
    const satirlar = gruplar.filter(([, liste]) => liste.length).map(([ad, liste]) =>
      '<section><h2>' + kacir(ad) + '</h2>' + liste.map(siparis => {
        const bayi = atanmisBayi(siparis);
        return siparisSatiri(siparis, { yol: siparisYolu(siparis.kod),
          durum: teslimDurumlari[siparis.durum] ?? [bayi.ad, mesafe(bayi.km)].join(', '), zaman: siparis.olaylar[0].zaman });
      }).join('') + '</section>'
    ).join('');
    return '<div class="sayfa satici-sayfa siparisler-sayfasi">' + hesapDugmesi() + baslik('Siparişler') +
      (satirlar || '<div class="bos-ekran"><p>Henüz bayiye bırakılacak siparişiniz yok.</p></div>') + '</div>';
  }

  function siparisDetayi(p) {
    const siparis = saticiSiparisi(p.kod);
    if (!siparis) return ustBaslik('Sipariş bulunamadı', siparislerYolu) +
      '<div class="sayfa bos-ekran">' + dugme('Siparişlere dön', { yol: siparislerYolu, tur: 'ikincil' }) + '</div>';
    const gorunum = siparisGorunumu(siparis);
    const bayi = atanmisBayi(siparis);
    const satici = motor.satici(siparis.saticiId);
    const rota = satici?.bayiler.findIndex(aday => aday.bayiId === siparis.saticiBayisiId) ?? -1;
    const bayiBilgisi = siparis.saticiBayisiId ? '<div class="satici-bayi-bilgisi"><div><h2>' + kacir(bayi.ad) +
      '</h2><small class="sayisal">' + kacir([mesafe(bayi.km), bayi.saat].filter(Boolean).join(', ')) + '</small></div>' +
      (gorunum.rota ? dugme('Bu bayi nasıl seçildi?', { islem: 'bayi-atamasi', tur: 'metin' }) : '') + '</div>' : '';
    const urun = urunSatiri(siparis, {
      ad: siparisUrunAdi(siparis),
      alt: '', vurgu: siparis.kod, oncelik: true
    });
    const tutar = gorunum.aciklama ? '<p>' + kacir(gorunum.aciklama) + '</p>' :
      gorunum.kayit ? tutarSatiri('Alındı', siparis.tutar, siparis.paraAlindi) :
      siparis.saticiBayisiId ? tutarSatiri('Bayiden alacağınız', siparis.tutar) : '';
    return '<div class="satici-detay">' + ustBaslik(gorunum.baslik, siparislerYolu) +
      (gorunum.rota ? harita({ rota: Math.max(0, rota) }) : '') +
      '<div class="sayfa satici-detay-icerik">' + bayiBilgisi + urun + tutar +
      (gorunum.eylem ? dugme(gorunum.eylem, { islem: 'para-onayi', deger: siparis.kod }) : '') + '</div></div>';
  }

  function atamayiAc(_, eleman, p) {
    const siparis = saticiSiparisi(p.kod);
    if (!siparis?.atama) return;
    pencereAc({
      baslik: 'Bu bayi nasıl seçildi?',
      icerik: '<p>10 km içindeki bayilerden bu hafta en az işi olan seçilir.</p><ul class="atama-listesi">' +
        siparis.atama.adaylar.map(aday => secimSatiri(motor.bayi(aday.bayiId)?.ad ?? 'Bayi',
          mesafe(aday.km) + ', bu hafta ' + aday.is + ' iş', {
            secili: aday.bayiId === siparis.atama.secilen,
            gerekce: aday.yakin ? '' : '10 km dışında olduğu için seçilmedi'
          })).join('') + '</ul>'
    });
  }

  function paraOnayi(_, eleman) {
    const kod = eleman.dataset.deger;
    const siparis = saticiSiparisi(kod);
    if (!siparis || !siparisGorunumu(siparis).eylem) return;
    pencereAc({
      baslik: 'Paranızı aldınız mı?',
      icerik: '<p class="sayisal">' + kacir(atanmisBayi(siparis).ad) + ', ' + para(siparis.tutar) + '</p>' +
        onayDugmeleri('Paramı aldım', 'parayi-kaydet'),
      olaylar: { click: { 'parayi-kaydet': (_, dugme) => {
        dugme.disabled = true;
        try {
          if (!saticiSiparisi(kod)) kisaBildirim('Sipariş bulunamadı.');
          else {
            motor.paramiAldim(kod);
            kisaBildirim('Ödeme kaydedildi');
          }
        } catch (hata) {
          kisaBildirim(bayiHatasi(hata));
        }
        pencereKapat();
      } } }
    });
  }

  function odemeleriAyir(liste) {
    const alacaklar = liste.filter(paraAlinabilir).sort(yeniSiparisOnce);
    const alinanlar = liste.filter(siparis => siparis.paraAlindi != null).sort((sol, sag) => sag.paraAlindi - sol.paraAlindi);
    const toplam = alinanlar.reduce((kurus, siparis) => kurus + Math.round(siparis.tutar * 100), 0) / 100;
    return { alacaklar, alinanlar, toplam };
  }

  function odemeSatiri(siparis, alindi) {
    return '<li class="satici-odeme-satiri">' + urunSatiri(siparis, {
      yol: siparisYolu(siparis.kod), alt: siparis.kod, durum: atanmisBayi(siparis).ad, durumZamani: siparis.paraAlindi
    }) + (alindi ? '' :
      dugme('Paramı aldım', { islem: 'para-onayi', deger: siparis.kod })) + '</li>';
  }

  function odemeler() {
    const { alacaklar, alinanlar, toplam } = odemeleriAyir(motor.saticiOdemeleri(saticiId()));
    return '<div class="sayfa satici-sayfa satici-odemeler">' + hesapDugmesi() + baslik('Ödemeler') +
      tutarSatiri('Alınan toplam', toplam) +
      '<section><h2>Bayiden alacaklarınız</h2>' + (alacaklar.length ? '<ul>' + alacaklar.map(siparis => odemeSatiri(siparis, false)).join('') +
        '</ul>' : '<p>Bekleyen ödemeniz yok.</p>') + '</section><section><h2>Aldıklarınız</h2>' +
      (alinanlar.length ? '<ul>' + alinanlar.map(siparis => odemeSatiri(siparis, true)).join('') +
        '</ul>' : '<p>Henüz aldığınız ödeme yok.</p>') + '</section></div>';
  }

  function urunler() {
    const { yeni, ornek } = urunleriAyir(motor.urunler({ saticiId: saticiId() }));
    const liste = [...yeni, ...ornek];
    return '<div class="sayfa satici-sayfa satici-urunler">' + hesapDugmesi() +
      '<div class="satici-urunler-baslik">' + baslik('Ürünlerim') +
      dugme('Ürün ekle', { yol: eklemeYolu, tur: 'metin', ikon: 'arti' }) + '</div>' + (liste.length ?
        liste.map(urun => urunSatiri(urun, { yol: '/satici/urun/' + encodeURIComponent(urun.id), alt: 'Stok ' + urun.stok })).join('') :
        '<div class="bos-ekran"><p>Henüz eklediğiniz ürün yok.</p></div>') + '</div>';
  }

  const urunAlanlari = [
    { ad: 'ad', etiket: 'Ürün adı' },
    { ad: 'kalem', etiket: 'Ürün kalemi', tur: 'select', secenekler: [
      { deger: '', metin: 'Bir ürün kalemi seçin' }, ...kalemler.map(kalem => ({ deger: kalem.id, metin: kalem.ad }))
    ] },
    { ad: 'miktar', etiket: 'Miktar', ipucu: 'Ör. 1 kg' },
    { ad: 'fiyat', etiket: 'Fiyat', giris: 'decimal', sonEk: 'TL' },
    { ad: 'stok', etiket: 'Stok', giris: 'numeric' },
    { ad: 'aciklama', etiket: 'Açıklama', tur: 'textarea' }
  ];

  function urunDogrula(alanlar) {
    const ad = alanlar.ad.trim();
    const miktar = alanlar.miktar.trim();
    const fiyatGirdisi = alanlar.fiyat.trim();
    const fiyat = fiyatOku(fiyatGirdisi);
    const stokMetni = alanlar.stok.trim();
    const stok = /^\d+$/.test(stokMetni) ? Number(stokMetni) : NaN;
    const hatalar = {};
    if (!ad) hatalar.ad = 'Ürün adını yazın.';
    else if (ad.length < 2 || ad.length > 60) hatalar.ad = 'Ad 2–60 karakter olmalı.';
    if (!alanlar.kalem.trim()) hatalar.kalem = 'Ürün kalemini seçin.';
    else if (!kalemler.some(kalem => kalem.id === alanlar.kalem)) hatalar.kalem = 'Bir ürün kalemi seçin.';
    if (!miktar) hatalar.miktar = 'Miktarı yazın.';
    else if (miktar.length > 20) hatalar.miktar = 'Miktar 1–20 karakter olmalı.';
    if (!fiyatGirdisi) hatalar.fiyat = 'Fiyatı yazın.';
    else if (fiyat == null || fiyat < 1 || fiyat > 100_000) {
      hatalar.fiyat = 'Fiyatı 1–100.000 arasında, en fazla iki ondalık haneyle yazın.';
    }
    if (!stokMetni) hatalar.stok = 'Stok adedini yazın.';
    else if (!Number.isInteger(stok) || stok > 9_999) hatalar.stok = 'Stok 0–9.999 arasında bir tam sayı olmalı.';
    return { degerler: { ...alanlar, ad, miktar, fiyat, stok }, hatalar };
  }

  function formBaslat(urun, sahip) {
    const ilk = Object.fromEntries(urunAlanlari.map(({ ad }) => [ad, String(urun?.[ad] ?? '')]));
    if (urun) ilk.fiyat = fiyatMetni(urun.fiyat);
    return { ilk, alanlar: { ...ilk }, saticiId: sahip, gorsel: urun?.gorsel ?? null };
  }

  const fotoDegisti = form => form.hazirlaniyor || Boolean(form.foto || (form.foto === null && form.gorsel));

  function taslakVar(yerel) {
    const form = yerel.form;
    return Boolean(form && !form.gonderiliyor &&
      (fotoDegisti(form) || urunAlanlari.some(({ ad }) => form.alanlar[ad] !== form.ilk[ad])));
  }

  function fotoAlani(form) {
    const gorsel = form.foto === undefined ? form.gorsel : form.foto?.onizleme;
    const icerik = gorsel ? fotograf({ gorsel }, { boyut: 'kare', alt: 'Ürün fotoğrafı', oncelik: true }) : '';
    return '<div class="urun-foto-alani">' + icerik + '<div class="' + (gorsel ? 'foto-degistir' : 'foto-bos') + '">' +
      '<input type="file" class="gizli-metin" name="foto" id="urun-foto" accept="image/*" data-islem="urun-foto-sec"' +
      ' data-odak="urun-foto" aria-describedby="urun-foto-hatasi"' + (form.fotoHatasi ? ' aria-invalid="true"' : '') + '>' +
      '<label for="urun-foto">' + (gorsel ? 'Değiştir' : simge('kamera') + '<strong>Fotoğraf ekle</strong>') + '</label>' +
      (gorsel ? dugme('Kaldır', { islem: 'urun-foto-kaldir', tur: 'metin' }) : '') + '</div>' +
      '<p class="alan-hatasi" id="urun-foto-hatasi" role="status">' + kacir(form.fotoHatasi) + '</p>' +
      (form.hazirlaniyor ? '<small role="status">Fotoğraf hazırlanıyor…</small>' : '') + '</div>';
  }

  function urunFormu(p, q, yerel) {
    const duzenleme = p.id != null;
    if (!yerel.form) {
      const urun = duzenleme ? motor.urun(p.id) : null;
      const sahip = saticiId();
      if (duzenleme && (!urun || urun.saticiId !== sahip)) {
        return ustBaslik('Ürün bulunamadı', urunlerYolu) +
          '<div class="sayfa bos-ekran">' + dugme('Ürünlerime dön', { yol: urunlerYolu, tur: 'ikincil' }) + '</div>';
      }
      yerel.form = formBaslat(urun, sahip);
    }
    const form = yerel.form;
    const [ad, kalem, miktar, fiyat, stok, aciklama] = urunAlanlari.map(tanim => alan({
      ...tanim, deger: form.alanlar[tanim.ad], hata: form.hatalar?.[tanim.ad]
    }));
    return '<form class="islem-formu urun-formu" novalidate data-islem="urun-kaydet">' +
      '<div class="islem-icerik" data-kaydir>' + ustBaslik(duzenleme ? 'Ürünü düzenle' : 'Ürün ekle', urunlerYolu) +
      '<div class="sayfa urun-form-alanlari">' + fotoAlani(form) + '<div class="urun-form-alanlari" data-taslak="satici-urun">' +
      ad + kalem + miktar + '<div class="urun-form-cifti">' + fiyat + stok + '</div>' + aciklama + '</div></div></div>' +
      '<footer class="alt-islem">' + dugme(duzenleme ? 'Değişiklikleri kaydet' : 'Ürünü yayınla', {
        gonder: true, pasif: form.gonderiliyor || form.hazirlaniyor
      }) + '</footer></form>';
  }

  function alanDegisti(olay, eleman, p, q, yerel) {
    const kontrol = olay.target;
    const { name, value } = kontrol;
    const { alanlar, hatalar } = yerel.form;
    if (Object.hasOwn(alanlar, name)) {
      alanlar[name] = value;
      if (hatalar?.[name]) {
        const hata = urunDogrula(alanlar).hatalar[name];
        if (!hata) {
          delete hatalar[name];
          kontrol.removeAttribute('aria-invalid');
          kontrol.removeAttribute('aria-describedby');
          eleman.querySelector('#hata-' + name)?.remove();
        } else if (hata !== hatalar[name]) {
          hatalar[name] = hata;
          const yazi = eleman.querySelector('#hata-' + name);
          if (yazi) yazi.textContent = hata;
        }
      }
    }
    cikisUyarisiGuncelle();
  }

  async function fotoSec(_, eleman, p, q, yerel) {
    const dosya = eleman.files[0];
    if (!dosya) return;
    eleman.value = '';
    const form = yerel.form;
    const secim = dosyaDogrula(dosya, { yalnizResim: true });
    const istek = Symbol();
    Object.assign(form, { istek, fotoHatasi: secim.hata, hazirlaniyor: !secim.hata });
    cikisUyarisiGuncelle();
    yenile(yerel);
    if (secim.hata) {
      document.getElementById('urun-foto')?.focus({ preventScroll: true });
      return;
    }
    const foto = await dosyaHazirla(dosya, secim.tur);
    if (yerel.form !== form || form.istek !== istek) return;
    if (foto.onizleme) form.foto = foto;
    else form.fotoHatasi = 'Bu fotoğraf açılamadı. Başka bir fotoğraf seçin.';
    form.hazirlaniyor = false;
    cikisUyarisiGuncelle();
    yenile(yerel);
  }

  function fotoKaldir(_, eleman, p, q, yerel) {
    Object.assign(yerel.form, { istek: null, foto: null, fotoHatasi: '', hazirlaniyor: false });
    cikisUyarisiGuncelle();
    yenile(yerel);
    document.getElementById('urun-foto')?.focus();
  }

  function urunHatalariniGoster(yerel, hatalar) {
    yerel.form.hatalar = hatalar;
    yenile(yerel);
    const ilkHata = urunAlanlari.find(({ ad }) => hatalar[ad]);
    if (ilkHata) document.getElementById('alan-' + ilkHata.ad)?.focus();
    return Boolean(ilkHata);
  }

  function urunKaydet(_, eleman, p, q, yerel) {
    const form = yerel.form;
    if (form.gonderiliyor || form.hazirlaniyor) return;
    const guncel = p.id != null ? motor.urun(p.id) : null;
    if (p.id != null && guncel?.saticiId !== form.saticiId) {
      kisaBildirim('Ürün bulunamadı.');
      return;
    }
    const degisen = urunAlanlari.filter(({ ad }) => form.alanlar[ad] !== form.ilk[ad]);
    const birlesik = guncel ? formBaslat(guncel, form.saticiId).alanlar : form.alanlar;
    for (const { ad } of degisen) birlesik[ad] = form.alanlar[ad];
    const { degerler, hatalar } = urunDogrula(birlesik);
    if (Object.keys(hatalar).length) {
      urunHatalariniGoster(yerel, hatalar);
      return;
    }
    const gorsel = form.foto?.onizleme ?? null;
    form.gonderiliyor = true;
    eleman.querySelector('button[type="submit"]').disabled = true;
    try {
      const degisiklikler = Object.fromEntries(degisen.map(({ ad }) => [ad, degerler[ad]]));
      if (fotoDegisti(form)) degisiklikler.gorsel = gorsel;
      const urun = guncel ? motor.urunGuncelle(p.id, degisiklikler) :
        motor.urunEkle({ ...degerler, saticiId: form.saticiId, gorsel });
      cikisUyarisiGuncelle();
      gec(urunlerYolu, { degistir: true, bildirim: {
        metin: guncel ? 'Değişiklikler kaydedildi' : 'Ürün yayında',
        baglanti: { metin: 'Alıcı ekranında gör', yol: urunBaglantisi(urun.id) }
      } });
    } catch (hata) {
      const metin = bayiHatasi(hata);
      form.gonderiliyor = false;
      if (!urunHatalariniGoster(yerel, hata.alanlar ?? {})) kisaBildirim(metin);
    }
  }

  const hesapOlaylari = { 'satici-hesaplari': hesaplariAc };
  const formEkrani = {
    rol, geri: urunlerYolu, ciz: urunFormu,
    olaylar: {
      input: { 'urun-kaydet': alanDegisti },
      change: { 'urun-kaydet': alanDegisti, 'urun-foto-sec': fotoSec },
      click: { 'urun-foto-kaldir': fotoKaldir },
      submit: { 'urun-kaydet': urunKaydet }
    },
    taslakVar, taslagiSil: yerel => { delete yerel.form; }
  };
  ekran(siparislerYolu, { rol, sekme: siparislerYolu, baslik: 'Siparişler', ciz: siparisListesi, olaylar: { click: hesapOlaylari } });
  ekran('/satici/siparis/:kod', { rol, geri: siparislerYolu, baslik: 'Sipariş', ciz: siparisDetayi,
    olaylar: { click: { 'bayi-atamasi': atamayiAc, 'para-onayi': paraOnayi } } });
  ekran(urunlerYolu, { rol, sekme: urunlerYolu, baslik: 'Ürünlerim', ciz: urunler, olaylar: { click: hesapOlaylari } });
  ekran(eklemeYolu, { ...formEkrani, baslik: 'Ürün ekle' });
  ekran('/satici/urun/:id', { ...formEkrani, baslik: 'Ürünü düzenle' });
  ekran(odemelerYolu, { rol, sekme: odemelerYolu, baslik: 'Ödemeler', ciz: odemeler,
    olaylar: { click: { ...hesapOlaylari, 'para-onayi': paraOnayi } } });

  globalThis.BayiSatici = { urunDogrula, siparisGorunumu, siparisleriAyir, odemeleriAyir };
})();
