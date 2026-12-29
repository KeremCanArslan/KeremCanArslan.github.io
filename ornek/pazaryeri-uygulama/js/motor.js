(function () {
  'use strict';

  const DEPO_ANAHTARI = 'bayi-demo-v2';
  const DURUMLAR = ['dekont-bekleniyor', 'saticida', 'incelemede', 'satici-bayisinde', 'yolda', 'alici-bayisinde', 'teslim-edildi'];
  const TESLIM_SIRASI = {
    saticida: { bayi: 'saticiBayisiId', eylem: 'teslim-aldi' },
    incelemede: { bayi: 'saticiBayisiId', eylem: 'incelendi' },
    'satici-bayisinde': { bayi: 'saticiBayisiId', eylem: 'teslim-etti' },
    yolda: { bayi: 'aliciBayisiId', eylem: 'teslim-aldi' },
    'alici-bayisinde': { bayi: 'aliciBayisiId', eylem: 'teslim-etti' },
  };

  class BayiHata extends Error {
    constructor(kod, mesaj, alanlar) {
      super(mesaj);
      this.name = 'BayiHata';
      this.kod = kod;
      if (alanlar) this.alanlar = alanlar;
    }
  }

  function kopyala(deger) {
    return JSON.parse(JSON.stringify(deger));
  }

  function dondur(deger) {
    if (deger && typeof deger === 'object') {
      Object.values(deger).forEach(dondur);
      Object.freeze(deger);
    }
    return deger;
  }

  function anlik(deger) {
    return dondur(kopyala(deger));
  }

  function sade(metin) {
    return metin.normalize('NFC').toLocaleLowerCase('tr').normalize('NFD')
      .replace(/\p{M}/gu, '').replace(/ı/g, 'i');
  }

  function aramaMetni(metin) {
    return sade(metin).replace(/\s+/g, '');
  }

  function metin(deger) {
    return typeof deger === 'string' ? deger.trim() : '';
  }

  function fiyatOku(deger) {
    let ifade = metin(deger);
    if (/^[1-9]\d{0,2}(\.\d{3})+(,\d{1,2})?$/.test(ifade)) {
      ifade = ifade.replace(/\./g, '');
    }
    if (!/^\d+([.,]\d{1,2})?$/.test(ifade)) return null;
    const fiyat = Number(ifade.replace(',', '.'));
    return Number.isSafeInteger(Math.round(fiyat * 100)) ? fiyat : null;
  }

  function bayiAta(satici, siparisler, veri = globalThis.BayiVeri, simdi = Date.now()) {
    const yukler = new Map();
    const haftaBasi = simdi - 7 * 24 * 60 * 60 * 1000;
    for (const { ornek, saticiBayisiId, olaylar } of siparisler) {
      const verilis = olaylar?.[0]?.zaman;
      if (ornek !== true && saticiBayisiId && verilis >= haftaBasi && verilis <= simdi) {
        yukler.set(saticiBayisiId, (yukler.get(saticiBayisiId) ?? 0) + 1);
      }
    }

    const adaylar = satici.bayiler.map(({ bayiId, km }) => {
      const bayi = veri.bayiler.find(bayi => bayi.id === bayiId);
      if (!bayi) throw new BayiHata('GECERSIZ_BAYI', 'Satıcı bayisi bulunamadı.');
      return { bayiId, km, is: bayi.haftalikIs + (yukler.get(bayiId) ?? 0), yakin: km <= 10 };
    }).sort((sol, sag) => sol.km - sag.km);

    const yakinlar = adaylar.filter(aday => aday.yakin);
    yakinlar.sort((sol, sag) => sol.is - sag.is || sol.km - sag.km);
    return { adaylar, secilen: (yakinlar[0] ?? adaylar[0])?.bayiId ?? null };
  }

  function bayiAdimi(siparis) {
    const adim = TESLIM_SIRASI[siparis.durum];
    return adim && { hesapId: siparis[adim.bayi], eylem: adim.eylem };
  }

  function siradaki(siparis) {
    const { durum, aliciId, saticiId, paraAlindi } = siparis;
    if (durum === 'iade') return { bitti: true };
    if (durum === 'dekont-bekleniyor') return { rol: 'alici', hesapId: aliciId, eylem: 'dekont', bitti: false };
    if (durum === 'teslim-edildi' || paraAlinabilir(siparis)) {
      return { rol: 'satici', hesapId: saticiId, eylem: 'para', bitti: durum === 'teslim-edildi' && paraAlindi !== null };
    }
    return { rol: 'bayi', ...bayiAdimi(siparis), bitti: false };
  }

  function paraAlinabilir(siparis) {
    return siparis.paraAlindi === null && DURUMLAR.indexOf(siparis.durum) >= DURUMLAR.indexOf('satici-bayisinde');
  }

  function tutarHesapla(fiyat, adet) {
    return Math.round(fiyat * 100) * adet / 100;
  }

  function tarayiciDeposu() {
    try {
      return globalThis.localStorage;
    } catch {
      // Tarayıcı depoyu engellerse motor bellekte çalışır.
      return null;
    }
  }

  function olustur({ depo = tarayiciDeposu(), simdi = Date.now, rastgele = Math.random, veri = globalThis.BayiVeri } = {}) {
    const katalog = kopyala({ kalemler: veri.kalemler, bayiler: veri.bayiler, saticilar: veri.saticilar, alicilar: veri.alicilar });
    const ilkUrunler = kopyala(veri.urunler);
    const bul = (liste, id) => liste.find(oge => oge.id === id) ?? null;
    const ben = katalog.alicilar.find(alici => alici.ben);
    const aliciBayisi = id => Number.isFinite(bul(katalog.bayiler, id)?.aliciKm);

    function ilkDurum() {
      return {
        surum: 2,
        urunler: kopyala(ilkUrunler),
        siparisler: kopyala(veri.ornekSiparisler?.(simdi()) ?? []),
        bildirimler: [],
        teslimBayisiId: aliciBayisi('kadikoy') ? 'kadikoy' : katalog.bayiler.find(bayi => aliciBayisi(bayi.id))?.id ?? null,
        saticiId: (bul(katalog.saticilar, 'mehmet') ?? katalog.saticilar[0])?.id ?? null,
        bayiId: (bul(katalog.bayiler, 'gorukle') ?? katalog.bayiler[0])?.id ?? null,
      };
    }

    function urunDogrula(alanlar) {
      const ad = metin(alanlar.ad);
      const miktar = metin(alanlar.miktar);
      const fiyat = typeof alanlar.fiyat === 'number' ? alanlar.fiyat : fiyatOku(alanlar.fiyat);
      const stokMetni = metin(alanlar.stok);
      const stok = /^\d+$/.test(stokMetni) ? Number(stokMetni) : alanlar.stok;
      const hatalar = {};

      if (ad.length < 2 || ad.length > 60) hatalar.ad = 'Ad 2–60 karakter olmalı.';
      if (miktar.length < 1 || miktar.length > 20) hatalar.miktar = 'Miktar 1–20 karakter olmalı.';
      if (!bul(katalog.kalemler, alanlar.kalem)) hatalar.kalem = 'Bir ürün kalemi seçin.';
      if (!bul(katalog.saticilar, alanlar.saticiId)) hatalar.saticiId = 'Bir satıcı seçin.';
      if (!Number.isFinite(fiyat) || fiyat < 1 || fiyat > 100_000 || fiyat !== Math.round(fiyat * 100) / 100) {
        hatalar.fiyat = 'Fiyatı 1–100.000 arasında, en fazla iki ondalık haneyle yazın.';
      }
      if (!Number.isInteger(stok) || stok < 0 || stok > 9_999) hatalar.stok = 'Stok 0–9.999 arasında bir tam sayı olmalı.';
      if (alanlar.aciklama != null && typeof alanlar.aciklama !== 'string') hatalar.aciklama = 'Açıklama metin olmalı.';
      if (alanlar.gorsel != null && typeof alanlar.gorsel !== 'string') hatalar.gorsel = 'Görsel yolu geçersiz.';

      if (Object.keys(hatalar).length) throw new BayiHata('ALAN_HATASI', 'Ürün bilgilerini kontrol edin.', hatalar);
      return { ad, kalem: alanlar.kalem, saticiId: alanlar.saticiId, miktar, fiyat, stok,
        aciklama: metin(alanlar.aciklama), gorsel: metin(alanlar.gorsel) || null };
    }

    const bayiVar = id => Boolean(bul(katalog.bayiler, id));
    const saticiVar = id => Boolean(bul(katalog.saticilar, id));
    const gorselGecerli = gorsel => gorsel === null || typeof gorsel === 'string';
    const onizlemeGecerli = onizleme => onizleme === null ||
      (typeof onizleme === 'string' && /^data:[^,]*,/i.test(onizleme));

    function siparisGecerli(siparis, urunler) {
      if (!siparis || typeof siparis.kod !== 'string' || !/^BA-\d{4}$/.test(siparis.kod) || !bul(urunler, siparis.urunId) ||
          !bul(katalog.alicilar, siparis.aliciId) || !saticiVar(siparis.saticiId) || !aliciBayisi(siparis.aliciBayisiId) ||
          !metin(siparis.urunAd) || !metin(siparis.miktar) || !gorselGecerli(siparis.gorsel) ||
          (siparis.kalem !== undefined && !bul(katalog.kalemler, siparis.kalem)) ||
          !Number.isFinite(siparis.fiyat) || siparis.fiyat < 1 || !Number.isInteger(siparis.adet) || siparis.adet < 1 ||
          siparis.tutar !== tutarHesapla(siparis.fiyat, siparis.adet) || !Array.isArray(siparis.olaylar)) return false;

      const { durum, atama, saticiBayisiId, aliciBayisiId, paraAlindi, dekont, olaylar } = siparis;
      const adim = durum === 'iade' ? DURUMLAR.indexOf('satici-bayisinde') : DURUMLAR.indexOf(durum);
      const ayniBayi = saticiBayisiId === aliciBayisiId;
      if (adim < 0 || (ayniBayi && ['satici-bayisinde', 'yolda'].includes(durum))) return false;
      if (adim === 0) {
        if (saticiBayisiId !== null || atama !== null || dekont !== null) return false;
      } else if (!bayiVar(saticiBayisiId) || atama?.secilen !== saticiBayisiId || !Array.isArray(atama.adaylar) ||
          !atama.adaylar.some(aday => aday?.bayiId === saticiBayisiId) ||
          !atama.adaylar.every((aday, sira) => aday && bayiVar(aday.bayiId) && Number.isFinite(aday.km) &&
            Number.isInteger(aday.is) && aday.yakin === (aday.km <= 10) && (sira === 0 || atama.adaylar[sira - 1].km <= aday.km)) ||
          !metin(dekont?.ad) || !onizlemeGecerli(dekont.onizleme)) return false;

      const adimlar = [ ['siparis-olusturuldu'], ['dekont-yuklendi'], ['teslim-aldi', saticiBayisiId],
        [durum === 'iade' ? 'uygun-degil' : 'incelendi', saticiBayisiId], ['teslim-etti', saticiBayisiId],
        ['teslim-aldi', aliciBayisiId], ['teslim-etti', aliciBayisiId] ].slice(0, adim + 1);
      if (ayniBayi) adimlar.splice(4, 2);
      if (!olaylar.every((olay, sira) => olay && Number.isFinite(olay.zaman) &&
          (sira === 0 || olaylar[sira - 1].zaman <= olay.zaman))) return false;

      const teslimOlaylari = olaylar.filter(olay => olay.olay !== 'para-alindi');
      if (teslimOlaylari.length !== adimlar.length || !adimlar.every(([olay, bayiId], sira) =>
        teslimOlaylari[sira].olay === olay && teslimOlaylari[sira].bayiId === bayiId)) return false;

      if (paraAlindi === null) return olaylar.length === adimlar.length;
      const paraSirasi = olaylar.findIndex(olay => olay.olay === 'para-alindi');
      return olaylar.length === adimlar.length + 1 && paraSirasi >= 4 && olaylar[3].olay === 'incelendi' && olaylar[paraSirasi].zaman === paraAlindi;
    }

    function incelemeEkle(siparis) {
      if (!DURUMLAR.includes(siparis.durum) || siparis.durum === 'incelemede' ||
          siparis.olaylar.some(olay => ['incelendi', 'uygun-degil'].includes(olay.olay))) return false;
      const teslim = siparis.olaylar[2];
      if (teslim?.olay === 'teslim-aldi') {
        siparis.olaylar.splice(3, 0, { ...teslim, olay: 'incelendi' });
      }
      return true;
    }

    function kayitOku(ham) {
      if (ham == null) return ilkDurum();
      try {
        const kayit = JSON.parse(ham);
        if ([1, 2].includes(kayit?.surum) && Array.isArray(kayit.urunler) && Array.isArray(kayit.siparisler) && Array.isArray(kayit.bildirimler) &&
            (kayit.teslimBayisiId === null ? !katalog.bayiler.some(bayi => aliciBayisi(bayi.id)) : aliciBayisi(kayit.teslimBayisiId)) &&
            (kayit.saticiId === null ? !katalog.saticilar.length : saticiVar(kayit.saticiId)) &&
            (kayit.bayiId === null ? !katalog.bayiler.length : bayiVar(kayit.bayiId))) {
          const urunIdleri = new Set(kayit.urunler.map(urun => urun.id));
          const siparisKodlari = new Set(kayit.siparisler.map(siparis => siparis.kod));
          if (urunIdleri.size === kayit.urunler.length && siparisKodlari.size === kayit.siparisler.length &&
              kayit.urunler.every(urun => typeof urun.id === 'string' && urun.id && Number.isFinite(urun.fiyat) &&
                Number.isInteger(urun.stok) && urunDogrula(urun)) &&
              (kayit.surum === 2 || kayit.siparisler.every(incelemeEkle)) &&
              kayit.siparisler.every(siparis => siparisGecerli(siparis, kayit.urunler)) &&
              kayit.bildirimler.every(bildirim => bildirimGecerli(bildirim, kayit.siparisler)) &&
              new Set(kayit.bildirimler.map(bildirim => bildirim.id)).size === kayit.bildirimler.length) {
            const urunKalemleri = new Map(kayit.urunler.map(urun => [urun.id, urun.kalem]));
            for (const siparis of kayit.siparisler) siparis.kalem ??= urunKalemleri.get(siparis.urunId);
            return kayit;
          }
        }
      } catch {
        // Okunamayan ya da doğrulanamayan kayıt yerine başlangıç verisi kullanılır.
        return ilkDurum();
      }
      return ilkDurum();
    }

    function bildirimGecerli(bildirim, siparisler) {
      if (!bildirim || !['bayide', 'iade'].includes(bildirim.tur) || typeof bildirim.okundu !== 'boolean') return false;
      const { id, kod, zaman, tur } = bildirim;
      const siparis = siparisler.find(siparis => siparis.kod === kod);
      if (id !== `${kod}-${tur}` || !siparis || siparis.aliciId !== ben.id) return false;
      if (tur === 'iade') return siparis.durum === 'iade' && siparis.olaylar.at(-1).zaman === zaman;
      const varis = siparis.saticiBayisiId === siparis.aliciBayisiId ? 'incelendi' : 'teslim-aldi';
      return siparis.olaylar.some(olay => olay.olay === varis && olay.bayiId === siparis.aliciBayisiId && olay.zaman === zaman);
    }

    function depoOku(anahtar = DEPO_ANAHTARI) {
      try {
        return depo?.getItem(anahtar);
      } catch {
        // Erişim engellendiğinde son bellek durumu korunur.
        return undefined;
      }
    }

    function onizlemesiz(kayit) {
      const hafif = kopyala(kayit);
      for (const oge of [...hafif.urunler, ...hafif.siparisler]) {
        if (/^(data|blob):/i.test(oge.gorsel ?? '')) oge.gorsel = null;
        if (oge.dekont) oge.dekont.onizleme = null;
      }
      return hafif;
    }

    function depoYaz(kayit) {
      if (!depo) return;
      try {
        const ham = JSON.stringify(kayit);
        depo.setItem(DEPO_ANAHTARI, ham);
        sonKayit = ham;
      } catch {
        try {
          const ham = JSON.stringify(onizlemesiz(kayit));
          depo.setItem(DEPO_ANAHTARI, ham);
          sonKayit = ham;
        } catch {
          // Küçük kayıt da yazılamazsa işlemler mevcut bellekte sürer.
          return;
        }
      }
    }

    const aboneler = new Set();
    let sonKayit = depoOku();
    const eskiKayit = sonKayit === null ? depoOku('bayi-demo-v1') : null;
    let kayit = kaydiYukle(eskiKayit ?? sonKayit, eskiKayit != null);

    function kaydiYukle(ham, eskiAnahtardan = false) {
      sonKayit = ham;
      const okunan = kayitOku(ham);
      if (okunan.surum === 1 || eskiAnahtardan) {
        okunan.surum = 2;
        depoYaz(okunan);
      }
      return okunan;
    }

    function duyur() {
      if (!aboneler.size) return;
      const gorunum = anlik(kayit);
      for (const abone of [...aboneler]) {
        try {
          abone(gorunum);
        } catch (hata) {
          console.error('Sipariş güncellemesi aboneye iletilemedi.', hata);
        }
      }
    }

    function yaz(islem) {
      const ham = depoOku();
      const guncel = ham !== undefined && ham !== sonKayit ? kayitOku(ham) : kayit;
      const sonuc = islem(guncel);
      kayit = guncel;
      kayit.surum = 2;
      if (ham !== undefined) sonKayit = ham;
      depoYaz(kayit);
      const gorunum = sonuc === undefined ? undefined : anlik(sonuc);
      duyur();
      return gorunum;
    }

    function siparisBul(kayit, kod) {
      const siparis = kayit.siparisler.find(siparis => siparis.kod === kod);
      if (!siparis) throw new BayiHata('BULUNAMADI', 'Sipariş bulunamadı.');
      return siparis;
    }

    function bayiDogrula(bayiId) {
      if (!bayiVar(bayiId)) throw new BayiHata('GECERSIZ_BAYI', 'Bayi bulunamadı.');
    }

    function aliciBayisiDogrula(bayiId) {
      if (!aliciBayisi(bayiId)) throw new BayiHata('GECERSIZ_BAYI', 'Bir alıcı bayisi seçin.');
    }

    function kodUret(siparisler) {
      const kodlar = new Set(siparisler.map(siparis => siparis.kod));
      const baslangic = Math.min(9_999, Math.floor(rastgele() * 10_000));
      for (let sira = 0; sira < 10_000; sira++) {
        const kod = `BA-${String((baslangic + sira) % 10_000).padStart(4, '0')}`;
        if (!kodlar.has(kod)) return kod;
      }
      throw new BayiHata('ALAN_HATASI', 'Yeni sipariş kodu oluşturulamadı.');
    }

    function olayEkle(siparis, olay, bayiId) {
      const zaman = Math.max(simdi(), siparis.olaylar.at(-1).zaman);
      const kayit = { olay, zaman };
      if (bayiId !== undefined) kayit.bayiId = bayiId;
      siparis.olaylar.push(kayit);
      return zaman;
    }

    function teslim(kod, bayiId, eylem) {
      return yaz(kayit => {
        const siparis = siparisBul(kayit, kod);
        bayiDogrula(bayiId);
        const sira = bayiAdimi(siparis);
        const iade = eylem === 'uygun-degil';
        if (sira?.hesapId !== bayiId || sira.eylem !== (iade ? 'incelendi' : eylem)) {
          if (siparis.olaylar.some(olay => olay.olay === eylem && olay.bayiId === bayiId)) {
            throw new BayiHata('ZATEN_YAPILDI', 'Bu teslim adımı zaten kaydedildi.');
          }
          throw new BayiHata('SIRA_DEGIL', 'Bu teslim adımının sırası gelmedi.');
        }

        const aliciyaGeldi = siparis.durum === 'yolda' || (eylem === 'incelendi' && bayiId === siparis.aliciBayisiId);
        const adim = DURUMLAR.indexOf(siparis.durum);
        const zaman = olayEkle(siparis, eylem, bayiId);
        siparis.durum = iade ? 'iade' : aliciyaGeldi ? 'alici-bayisinde' : DURUMLAR[adim + 1];
        if ((aliciyaGeldi || iade) && siparis.aliciId === ben.id) {
          const tur = iade ? 'iade' : 'bayide';
          kayit.bildirimler.push({ id: `${kod}-${tur}`, tur, kod, zaman, okundu: false });
        }
        return siparis;
      });
    }

    function yeniSirada(liste) {
      return [...liste].reverse();
    }

    return {
      durum: () => anlik(kayit),
      abone(fn) {
        aboneler.add(fn);
        return () => aboneler.delete(fn);
      },
      sifirla() {
        const ham = depoOku();
        if (ham !== undefined) sonKayit = ham;
        kayit = ilkDurum();
        depoYaz(kayit);
        duyur();
      },
      disaridanYenile() {
        const ham = depoOku();
        if (ham !== undefined && ham !== sonKayit) {
          kayit = kaydiYukle(ham);
        }
        duyur();
      },
      urunler({ arama, kalem, saticiId, siralama = 'onerilen' } = {}) {
        const sorgu = aramaMetni(metin(arama));
        const bulunanlar = kayit.urunler.filter(urun => {
          if (kalem && urun.kalem !== kalem) return false;
          if (saticiId && urun.saticiId !== saticiId) return false;
          return !sorgu || [urun.ad, bul(katalog.kalemler, urun.kalem).ad, bul(katalog.saticilar, urun.saticiId).ad]
            .some(ad => aramaMetni(ad).includes(sorgu));
        });
        if (siralama === 'fiyat-artan') bulunanlar.sort((sol, sag) => sol.fiyat - sag.fiyat);
        if (siralama === 'fiyat-azalan') bulunanlar.sort((sol, sag) => sag.fiyat - sol.fiyat);
        return anlik(bulunanlar);
      },
      urun: id => anlik(bul(kayit.urunler, id)),
      bayi: id => anlik(bul(katalog.bayiler, id)),
      satici: id => anlik(bul(katalog.saticilar, id)),
      alici: id => anlik(bul(katalog.alicilar, id)),
      siparis: kod => anlik(kayit.siparisler.find(siparis => siparis.kod === kod) ?? null),
      bayiAta: (satici, siparisler = kayit.siparisler) => anlik(bayiAta(satici, siparisler, katalog, simdi())),
      teslimBayisiSec(bayiId) {
        aliciBayisiDogrula(bayiId);
        yaz(kayit => { kayit.teslimBayisiId = bayiId; });
      },
      hesapSec(rol, id) {
        if (rol === 'bayi') bayiDogrula(id);
        else if (rol !== 'satici' || !saticiVar(id)) throw new BayiHata('BULUNAMADI', 'Hesap bulunamadı.');
        yaz(kayit => { kayit[rol === 'bayi' ? 'bayiId' : 'saticiId'] = id; });
      },
      siparisOlustur(alanlar) {
        const { urunId, adet, bayiId } = alanlar ?? {};
        return yaz(kayit => {
          const urun = bul(kayit.urunler, urunId);
          if (!urun) throw new BayiHata('BULUNAMADI', 'Ürün bulunamadı.');
          const aliciBayisiId = bayiId === undefined ? kayit.teslimBayisiId : bayiId;
          aliciBayisiDogrula(aliciBayisiId);
          if (!Number.isInteger(adet) || adet < 1) throw new BayiHata('GECERSIZ_ADET', 'Geçerli bir adet girin.');
          if (adet > urun.stok) throw new BayiHata('STOK_YETERSIZ', 'Yeterli stok yok.');

          const { ad: urunAd, saticiId, kalem, miktar, gorsel, fiyat } = urun;
          const siparis = {
            kod: kodUret(kayit.siparisler), aliciId: ben.id, urunId, saticiId, urunAd, kalem, miktar, gorsel, fiyat,
            adet, tutar: tutarHesapla(fiyat, adet), durum: 'dekont-bekleniyor', aliciBayisiId,
            saticiBayisiId: null, atama: null, dekont: null, paraAlindi: null, ornek: false,
            olaylar: [{ olay: 'siparis-olusturuldu', zaman: simdi() }],
          };
          urun.stok -= adet;
          kayit.siparisler.push(siparis);
          return siparis;
        });
      },
      dekontYukle(kod, dekont) {
        const { ad, onizleme = null } = dekont ?? {};
        return yaz(kayit => {
          const siparis = siparisBul(kayit, kod);
          if (siparis.dekont) throw new BayiHata('ZATEN_YAPILDI', 'Dekont zaten yüklendi.');
          if (!metin(ad) || !onizlemeGecerli(onizleme)) throw new BayiHata('ALAN_HATASI', 'Geçerli bir dekont seçin.');
          const atama = bayiAta(bul(katalog.saticilar, siparis.saticiId), kayit.siparisler, katalog, simdi());
          if (!atama.secilen) throw new BayiHata('GECERSIZ_BAYI', 'Satıcı için bayi bulunamadı.');

          olayEkle(siparis, 'dekont-yuklendi');
          siparis.dekont = { ad: metin(ad), onizleme };
          siparis.durum = 'saticida';
          siparis.saticiBayisiId = atama.secilen;
          siparis.atama = atama;
          return siparis;
        });
      },
      teslimAldi: (kod, bayiId) => teslim(kod, bayiId, 'teslim-aldi'),
      inceledi: (kod, bayiId) => teslim(kod, bayiId, 'incelendi'),
      uygunDegil: (kod, bayiId) => teslim(kod, bayiId, 'uygun-degil'),
      teslimEtti: (kod, bayiId) => teslim(kod, bayiId, 'teslim-etti'),
      paramiAldim(kod) {
        return yaz(kayit => {
          const siparis = siparisBul(kayit, kod);
          if (siparis.paraAlindi !== null) throw new BayiHata('ZATEN_YAPILDI', 'Ödeme zaten kaydedildi.');
          if (!paraAlinabilir(siparis)) throw new BayiHata('SIRA_DEGIL', 'Bayi inceleyip paketledikten sonra ödeme alabilirsiniz.');
          siparis.paraAlindi = olayEkle(siparis, 'para-alindi');
          return siparis;
        });
      },
      urunEkle(alanlar) {
        return yaz(kayit => {
          const urun = urunDogrula(alanlar ?? {});
          const kok = sade(urun.ad).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'urun';
          let id = kok;
          for (let sira = 2; bul(kayit.urunler, id); sira++) id = `${kok}-${sira}`;
          const yeni = { id, ...urun };
          kayit.urunler.push(yeni);
          return yeni;
        });
      },
      urunGuncelle(id, alanlar = {}) {
        return yaz(kayit => {
          const urun = bul(kayit.urunler, id);
          if (!urun) throw new BayiHata('BULUNAMADI', 'Ürün bulunamadı.');
          return Object.assign(urun, urunDogrula({ ...urun, ...alanlar }));
        });
      },
      aliciSiparisleri: () => anlik(yeniSirada(kayit.siparisler.filter(siparis => siparis.aliciId === ben.id))),
      saticiSiparisleri: id => anlik(yeniSirada(kayit.siparisler.filter(siparis => siparis.saticiId === id))),
      saticiOdemeleri: id => anlik(yeniSirada(kayit.siparisler.filter(siparis =>
        siparis.saticiId === id && (siparis.paraAlindi !== null || paraAlinabilir(siparis))))),
      bayiGunu(bayiId) {
        bayiDogrula(bayiId);
        const gelecek = [];
        const teslimEdilecek = [];
        for (const siparis of yeniSirada(kayit.siparisler)) {
          const sira = bayiAdimi(siparis);
          if (sira?.hesapId !== bayiId) continue;
          const { durum, saticiId, saticiBayisiId, aliciId, aliciBayisiId } = siparis;
          const bayi = { tur: 'bayi', id: bayiId };
          if (sira.eylem === 'teslim-aldi' || sira.eylem === 'incelendi') {
            const kimden = durum !== 'yolda' ? { tur: 'satici', id: saticiId } : { tur: 'bayi', id: saticiBayisiId };
            gelecek.push({ siparis, kimden, kime: bayi });
          } else {
            const kime = durum === 'alici-bayisinde' ? { tur: 'alici', id: aliciId } : { tur: 'bayi', id: aliciBayisiId };
            teslimEdilecek.push({ siparis, kimden: bayi, kime });
          }
        }
        return anlik({ gelecek, teslimEdilecek });
      },
      bayiGecmisi(bayiId) {
        bayiDogrula(bayiId);
        const olaylar = yeniSirada(kayit.siparisler).flatMap(siparis => yeniSirada(siparis.olaylar)
          .filter(olay => olay.bayiId === bayiId && ['teslim-aldi', 'incelendi', 'uygun-degil', 'teslim-etti'].includes(olay.olay))
          .map(olay => ({ ...olay, kod: siparis.kod })));
        return anlik(olaylar.sort((sol, sag) => sag.zaman - sol.zaman));
      },
      izSur: kod => anlik(siparisBul(kayit, kod).olaylar),
      bildirimler: () => anlik(yeniSirada(kayit.bildirimler)),
      bildirimleriOku() {
        yaz(kayit => { kayit.bildirimler.forEach(bildirim => { bildirim.okundu = true; }); });
      },
      sirada: kod => anlik(siradaki(siparisBul(kayit, kod))),
      sonSiparisim: () => anlik(kayit.siparisler.findLast(siparis => siparis.aliciId === ben.id && siparis.ornek !== true) ?? null),
      bekleyenler() {
        const sayac = { alici: 0, satici: 0, bayi: 0 };
        for (const siparis of kayit.siparisler) {
          if (siparis.ornek === true) continue;
          if (siparis.durum === 'dekont-bekleniyor') sayac.alici++;
          if (bayiAdimi(siparis)) sayac.bayi++;
          if (paraAlinabilir(siparis)) sayac.satici++;
        }
        return anlik(sayac);
      },
    };
  }

  globalThis.BayiMotor = { DEPO_ANAHTARI, olustur, bayiAta, fiyatOku, paraAlinabilir, BayiHata };
})();
