(function () {
  'use strict';

  const DEPO_ANAHTARI = 'ornek-market-v1';
  const DEPO_PAY_ANAHTARI = DEPO_ANAHTARI + '-pay';
  const SURUM = 2;
  const FOTOGRAF_SINIRI = 200_000;
  const DEPO_PAYI = 150_000;
  const FOTOGRAF_MESAJI = 'Fotoğraf çok büyük, daha küçük bir fotoğraf seçin.';
  const ILK_SIPARIS_NO = 1043;
  const AKIS = ['yeni', 'hazirlaniyor', 'yolda', 'teslim'];
  const DURUMLAR = [...AKIS, 'iptal'];
  const KANALLAR = ['uygulama', 'site', 'telefon'];
  const SAYI_YAZIMI = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 3 });
  const PARA_YAZIMI = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  class MarketHata extends Error {
    constructor(kod, message) {
      super(message);
      this.name = 'MarketHata';
      this.kod = kod;
    }
  }

  function hata(kod, message) {
    throw new MarketHata(kod, message);
  }

  function kopya(deger) {
    return deger === undefined ? undefined : JSON.parse(JSON.stringify(deger));
  }

  function nesne(deger) {
    return deger !== null && typeof deger === 'object' && !Array.isArray(deger);
  }

  function metin(deger) {
    return typeof deger === 'string';
  }

  function doluMetin(deger) {
    return metin(deger) && deger.trim().length > 0;
  }

  function negatifOlmayanTamSayi(deger) {
    return Number.isSafeInteger(deger) && deger >= 0;
  }

  function pozitifTamSayi(deger) {
    return negatifOlmayanTamSayi(deger) && deger > 0;
  }

  function benzersiz(liste, anahtar) {
    return new Set(liste.map(oge => oge[anahtar])).size === liste.length;
  }

  function gunKimligi(zaman) {
    const tarih = new Date(zaman);
    return [tarih.getFullYear(), tarih.getMonth() + 1, tarih.getDate()].join('-');
  }

  function aranabilir(deger) {
    return deger.toLocaleLowerCase('tr').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  }

  function stokMesaji(urun) {
    if (urun.stok === 0) return 'Stokta kalmadı.';
    const miktar = urun.birim === 'kg' ? urun.stok / 1000 : urun.stok;
    return 'Stokta ' + SAYI_YAZIMI.format(miktar) + ' ' + urun.birim + ' var.';
  }

  function gorselGecerli(deger) {
    return deger === null || (metin(deger) && /^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,.+/i.test(deger));
  }

  function teslimatAyariGecerli(ayar) {
    return nesne(ayar) && negatifOlmayanTamSayi(ayar.enAzTutar)
      && (ayar.ucretsizTutar === null || negatifOlmayanTamSayi(ayar.ucretsizTutar))
      && Array.isArray(ayar.kademeler) && ayar.kademeler.length > 0
      && ayar.kademeler.every(kademe => nesne(kademe) && Number.isFinite(kademe.kmUst)
        && kademe.kmUst > 0 && negatifOlmayanTamSayi(kademe.ucret))
      && benzersiz(ayar.kademeler, 'kmUst') && Array.isArray(ayar.ekUcretler)
      && ayar.ekUcretler.every(ek => nesne(ek) && doluMetin(ek.id) && metin(ek.ad)
        && /^.{2,40}$/su.test(ek.ad.trim()) && /\p{L}/u.test(ek.ad)
        && negatifOlmayanTamSayi(ek.tutar) && typeof ek.acik === 'boolean')
      && benzersiz(ayar.ekUcretler, 'id');
  }

  function urunGecerli(urun, kategoriler) {
    return nesne(urun) && doluMetin(urun.id) && doluMetin(urun.ad)
      && doluMetin(urun.mikroKod) && doluMetin(urun.barkod) && doluMetin(urun.etiket)
      && kategoriler.has(urun.kategori) && ['kg', 'adet'].includes(urun.birim)
      && negatifOlmayanTamSayi(urun.fiyat) && negatifOlmayanTamSayi(urun.stok)
      && pozitifTamSayi(urun.adim) && pozitifTamSayi(urun.ilk) && [1, 10, 20].includes(urun.kdv)
      && typeof urun.yayinda === 'boolean' && typeof urun.oneCikan === 'boolean'
      && gorselGecerli(urun.gorsel) && (urun.gorsel === null || urun.gorsel.length <= FOTOGRAF_SINIRI);
  }

  function adresGecerli(adres, mahalleler) {
    return nesne(adres) && doluMetin(adres.id) && doluMetin(adres.ad)
      && mahalleler.has(adres.mahalleId) && doluMetin(adres.acikAdres) && metin(adres.tarif);
  }

  function siparisGecerli(siparis, urunIdleri) {
    return nesne(siparis) && metin(siparis.kod) && /^UC-\d+$/.test(siparis.kod)
      && KANALLAR.includes(siparis.kanal) && doluMetin(siparis.musteri) && siparis.telefon === null
      && typeof siparis.benim === 'boolean' && typeof siparis.ornek === 'boolean'
      && nesne(siparis.adres) && doluMetin(siparis.adres.ad) && doluMetin(siparis.adres.mahalle)
      && Number.isFinite(siparis.adres.km) && siparis.adres.km >= 0
      && doluMetin(siparis.adres.acikAdres) && metin(siparis.adres.tarif)
      && Array.isArray(siparis.kalemler) && siparis.kalemler.length > 0
      && siparis.kalemler.every(kalem => nesne(kalem) && urunIdleri.has(kalem.urunId)
        && doluMetin(kalem.ad) && doluMetin(kalem.etiket) && ['kg', 'adet'].includes(kalem.birim)
        && pozitifTamSayi(kalem.miktar) && negatifOlmayanTamSayi(kalem.fiyat)
        && negatifOlmayanTamSayi(kalem.tutar))
      && negatifOlmayanTamSayi(siparis.araToplam) && negatifOlmayanTamSayi(siparis.teslimatUcreti)
      && negatifOlmayanTamSayi(siparis.toplam) && Array.isArray(siparis.ekUcretler)
      && siparis.ekUcretler.every(ek => nesne(ek) && doluMetin(ek.ad) && negatifOlmayanTamSayi(ek.tutar))
      && metin(siparis.not) && siparis.odeme === 'kart' && DURUMLAR.includes(siparis.durum)
      && nesne(siparis.zamanlar) && negatifOlmayanTamSayi(siparis.zamanlar.yeni)
      && negatifOlmayanTamSayi(siparis.zamanlar[siparis.durum])
      && Object.entries(siparis.zamanlar).every(([ad, zaman]) => DURUMLAR.includes(ad)
        && negatifOlmayanTamSayi(zaman))
      && (siparis.iptalNedeni === null || metin(siparis.iptalNedeni));
  }

  function yerelDepo() {
    try {
      return globalThis.localStorage;
    } catch {
      // Tarayıcı bu bağlamda yerel depolamayı kapatmış olabilir.
      return null;
    }
  }

  function olustur({ depo = yerelDepo(), simdi = Date.now, rastgele = Math.random, veri = globalThis.MarketVeri } = {}) {
    const mahalleler = new Map(kopya(veri.mahalleler).map(mahalle => [mahalle.id, mahalle]));
    const kategoriler = new Map(kopya(veri.kategoriler).map(kategori => [kategori.id, kategori]));
    const urunIdleri = new Set(veri.urunler.map(urun => urun.id));
    const vitrinSirasi = new Map((veri.oneCikanlar || []).map((id, sira) => [id, sira]));
    const kalemOlustur = veri.kalemOlustur || globalThis.MarketVeri.kalemOlustur;
    const aboneler = new Set();
    let kayit;
    let sonDepoMetni;
    let sonBildirilen;

    function ilkKayit(zaman, sonrakiSiparisNo = ILK_SIPARIS_NO) {
      const musteri = kopya(veri.musteri);
      return {
        surum: SURUM,
        gun: gunKimligi(zaman),
        urunler: veri.urunler.map(urun => ({
          ...urun, yayinda: true, gorsel: null, oneCikan: vitrinSirasi.has(urun.id),
        })),
        musteri,
        seciliAdresId: musteri.adresler.length ? musteri.adresler[0].id : null,
        teslimat: kopya(veri.teslimat),
        sepet: [],
        siparisler: kopya(veri.siparisler(zaman)),
        sonrakiSiparisNo,
        mikroSira: 0,
        sonMikro: null,
      };
    }

    function kayitGecerli(yeni) {
      return nesne(yeni) && yeni.surum === SURUM && metin(yeni.gun) && /^\d{4}-\d{1,2}-\d{1,2}$/.test(yeni.gun)
        && Array.isArray(yeni.urunler) && yeni.urunler.length === urunIdleri.size
        && yeni.urunler.every(urun => urunGecerli(urun, kategoriler) && urunIdleri.has(urun.id))
        && benzersiz(yeni.urunler, 'id') && nesne(yeni.musteri) && doluMetin(yeni.musteri.ad)
        && Array.isArray(yeni.musteri.adresler)
        && yeni.musteri.adresler.every(adres => adresGecerli(adres, mahalleler))
        && benzersiz(yeni.musteri.adresler, 'id')
        && (yeni.musteri.adresler.length
          ? yeni.musteri.adresler.some(adres => adres.id === yeni.seciliAdresId)
          : yeni.seciliAdresId === null)
        && teslimatAyariGecerli(yeni.teslimat)
        && yeni.teslimat.kademeler.every((kademe, indeks, dizi) => indeks === 0 || dizi[indeks - 1].kmUst < kademe.kmUst)
        && Array.isArray(yeni.sepet) && yeni.sepet.every(kalem => nesne(kalem)
          && urunIdleri.has(kalem.urunId) && pozitifTamSayi(kalem.miktar))
        && benzersiz(yeni.sepet, 'urunId') && Array.isArray(yeni.siparisler)
        && yeni.siparisler.every(siparis => siparisGecerli(siparis, urunIdleri))
        && benzersiz(yeni.siparisler, 'kod') && pozitifTamSayi(yeni.sonrakiSiparisNo)
        && yeni.sonrakiSiparisNo >= ILK_SIPARIS_NO
        && yeni.siparisler.every(siparis => Number(siparis.kod.slice(3)) < yeni.sonrakiSiparisNo)
        && negatifOlmayanTamSayi(yeni.mikroSira) && yeni.mikroSira < veri.mikroDegisimleri.length
        && (yeni.sonMikro === null || negatifOlmayanTamSayi(yeni.sonMikro));
    }

    function depodanOku() {
      try {
        return depo ? depo.getItem(DEPO_ANAHTARI) : undefined;
      } catch {
        // Okuma engellenirse son bellekteki kopya kullanılabilir.
        return undefined;
      }
    }

    function depoyaYaz(yeni, fotograf = false) {
      if (!depo) return;
      const yeniMetin = JSON.stringify(yeni);
      const oncekiMetin = fotograf ? depodanOku() : undefined;
      let yazildi = false;
      try {
        depo.setItem(DEPO_ANAHTARI, yeniMetin);
        yazildi = true;
        if (fotograf && typeof depo.removeItem === 'function') {
          try {
            depo.setItem(DEPO_PAY_ANAHTARI, '0'.repeat(DEPO_PAYI));
          } finally {
            try {
              depo.removeItem(DEPO_PAY_ANAHTARI);
            } catch {
              // Geçici anahtar silinemese de ana işlem sürer.
            }
          }
        }
        sonDepoMetni = yeniMetin;
      } catch (neden) {
        if (yazildi) {
          try {
            if (metin(oncekiMetin)) depo.setItem(DEPO_ANAHTARI, oncekiMetin);
            else if (oncekiMetin === null && typeof depo.removeItem === 'function') depo.removeItem(DEPO_ANAHTARI);
          } catch {
            // Depo geri yüklenemese de bellekteki durum korunur.
          }
          hata('FOTOGRAF_BUYUK', FOTOGRAF_MESAJI);
        }
        const kota = neden && (neden.name === 'QuotaExceededError' || neden.name === 'NS_ERROR_DOM_QUOTA_REACHED'
          || neden.code === 22 || neden.code === 1014 || /quota|kota/i.test(neden.message));
        if (fotograf && kota) hata('FOTOGRAF_BUYUK', FOTOGRAF_MESAJI);
        // Yazılamayan durum bellekte kalır. Depo değişirse başka sekmenin kaydı okunur.
      }
    }

    function ornekleriBuguneTasi(zaman) {
      const gunBasi = new Date(zaman).setHours(0, 0, 0, 0);
      const ornekSaatleri = new Map(veri.siparisler(zaman).map(siparis => [siparis.kod, siparis.zamanlar]));
      const siparisler = kayit.siparisler.map(siparis => {
        if (!siparis.ornek) return siparis;
        const ornek = ornekSaatleri.get(siparis.kod);
        const adimlar = Object.entries(siparis.zamanlar);
        if (ornek && adimlar.every(([adim]) => Object.prototype.hasOwnProperty.call(ornek, adim))) {
          const zamanlar = Object.fromEntries(adimlar.map(([adim]) => [adim, ornek[adim]]));
          return { ...siparis, zamanlar };
        }
        // Panelde değiştirilen adımların aralıklarını bugüne sığacak kadar kısalt.
        const baslangic = ornek?.yeni ?? gunBasi;
        const eskiBaslangic = siparis.zamanlar.yeni;
        const sure = Math.max(...adimlar.map(([, eski]) => eski - eskiBaslangic));
        const olcek = sure > 0 ? Math.min(1, (zaman - baslangic) / sure) : 1;
        const zamanlar = Object.fromEntries(adimlar.map(([adim, eski]) => [
          adim, baslangic + Math.round(Math.max(0, eski - eskiBaslangic) * olcek),
        ]));
        return { ...siparis, zamanlar };
      });
      return { ...kayit, gun: gunKimligi(zaman), siparisler };
    }

    function yenile(zaman) {
      const metin = depodanOku();
      let yaz = false;
      if (metin !== undefined && metin !== sonDepoMetni) {
        sonDepoMetni = metin;
        try {
          const yeni = JSON.parse(metin);
          kayit = kayitGecerli(yeni) ? yeni : null;
        } catch {
          // Geçersiz JSON temiz bir örnek kayıtla değiştirilir.
          kayit = null;
        }
      }
      if (!kayit) {
        kayit = ilkKayit(zaman);
        yaz = true;
      } else if (kayit.gun !== gunKimligi(zaman)) {
        kayit = ornekleriBuguneTasi(zaman);
        yaz = true;
      }
      if (yaz) depoyaYaz(kayit);
    }

    function bildir() {
      const anlikDurum = kayit;
      sonBildirilen = anlikDurum;
      for (const abone of aboneler) {
        try {
          abone(kopya(anlikDurum));
        } catch (neden) {
          setTimeout(() => { throw neden; });
        }
      }
    }

    function oku(islem) {
      const zaman = simdi();
      yenile(zaman);
      return kopya(islem(kayit, zaman));
    }

    function degistir(islem, fotograf = false) {
      const zaman = simdi();
      yenile(zaman);
      const taslak = kopya(kayit);
      const sonuc = islem(taslak, zaman);
      depoyaYaz(taslak, fotograf);
      kayit = taslak;
      bildir();
      return kopya(sonuc);
    }

    function urunBul(durum, id) {
      return durum.urunler.find(urun => urun.id === id);
    }

    function siparisBul(durum, kod) {
      return durum.siparisler.find(siparis => siparis.kod === kod);
    }

    function urunIste(durum, id) {
      const urun = urunBul(durum, id);
      if (!urun) hata('URUN_YOK', 'Ürün bulunamadı.');
      return urun;
    }

    function siparisIste(durum, kod) {
      const siparis = siparisBul(durum, kod);
      if (!siparis) hata('SIPARIS_YOK', 'Sipariş bulunamadı.');
      return siparis;
    }

    function mahalleliAdres(adres) {
      const { ad: mahalle, km } = mahalleler.get(adres.mahalleId);
      return { ...adres, mahalle, km };
    }

    function seciliAdresiBul(durum) {
      const adres = durum.musteri.adresler.find(adres => adres.id === durum.seciliAdresId);
      return adres ? mahalleliAdres(adres) : null;
    }

    function teslimatiHesapla(ayar, km, araToplam) {
      const kademe = Number.isFinite(km) && km >= 0
        ? ayar.kademeler.find(kademe => km <= kademe.kmUst) || null
        : null;
      const uygun = kademe !== null;
      const sinirAsildi = ayar.ucretsizTutar !== null && araToplam >= ayar.ucretsizTutar;
      const ucret = uygun && !sinirAsildi ? kademe.ucret : 0;
      return {
        uygun,
        ucret,
        ucretsizMi: uygun && ucret === 0,
        neden: uygun ? null : km === null ? 'Teslimat adresi seçin.' : 'Bu adrese teslimat yapılamıyor.',
        kademe,
        ekUcretler: uygun ? ayar.ekUcretler.filter(ek => ek.acik).map(({ id, ad, tutar }) => ({ id, ad, tutar })) : [],
        ucretsizeKalan: ucret > 0 && ayar.ucretsizTutar !== null ? ayar.ucretsizTutar - araToplam : 0,
      };
    }

    function sepetiHesapla(durum) {
      const kalemler = durum.sepet.map(({ urunId, miktar }) => {
        const urun = urunBul(durum, urunId);
        let sorun = null;
        if (!urun.yayinda) sorun = 'yayinda-degil';
        else if (urun.stok === 0) sorun = 'tukendi';
        else if (miktar > urun.stok) sorun = 'stok-az';
        return { ...kalemOlustur(urun, miktar), adim: urun.adim, stok: urun.stok, sorun };
      });
      const araToplam = kalemler.reduce((toplam, kalem) => toplam + kalem.tutar, 0);
      const adres = seciliAdresiBul(durum);
      const teslimat = teslimatiHesapla(durum.teslimat, adres ? adres.km : null, araToplam);
      const ekUcretToplam = teslimat.ekUcretler.reduce((toplam, ek) => toplam + ek.tutar, 0);
      let engel = null;
      let kod = null;
      const sorunlu = kalemler.find(kalem => kalem.sorun);
      if (!kalemler.length) {
        kod = 'SEPET_BOS';
        engel = 'Sepetiniz boş.';
      } else if (sorunlu) {
        kod = sorunlu.sorun === 'yayinda-degil' ? 'YAYINDA_DEGIL' : 'STOK_YETERSIZ';
        engel = sorunlu.sorun === 'yayinda-degil'
          ? sorunlu.ad + ' satışta değil.'
          : sorunlu.sorun === 'tukendi'
            ? sorunlu.ad + ' stokta kalmadı.'
            : sorunlu.ad + ': ' + stokMesaji(sorunlu);
      } else if (araToplam < durum.teslimat.enAzTutar) {
        kod = 'EN_AZ_TUTAR';
        engel = 'En az sipariş tutarı ' + PARA_YAZIMI.format(durum.teslimat.enAzTutar / 100) + ' TL.';
      } else if (!teslimat.uygun) {
        kod = adres ? 'TESLIMAT_YOK' : 'ADRES_SECILMEDI';
        engel = teslimat.neden;
      }
      return {
        deger: {
          kalemler, adet: kalemler.length, araToplam, teslimat, ekUcretToplam,
          toplam: araToplam + teslimat.ucret + ekUcretToplam, siparisVerilebilir: engel === null, engel,
        },
        kod,
        adres,
      };
    }

    function miktariKaydet(durum, urunId, miktar) {
      const kalem = durum.sepet.find(kalem => kalem.urunId === urunId);
      if (miktar <= 0) durum.sepet = durum.sepet.filter(kalem => kalem.urunId !== urunId);
      else if (kalem) kalem.miktar = miktar;
      else durum.sepet.push({ urunId, miktar });
    }

    function stoguDogrula(urun, miktar) {
      if (!urun.yayinda) hata('YAYINDA_DEGIL', urun.ad + ' satışta değil.');
      if (miktar > urun.stok) hata('STOK_YETERSIZ', stokMesaji(urun));
    }

    function sonrakiDurum(siparis) {
      const sira = siparis ? AKIS.indexOf(siparis.durum) : -1;
      return sira < 0 ? null : AKIS[sira + 1] || null;
    }

    function siparisiIptalEt(durum, siparis, neden, zaman) {
      if (siparis.durum === 'teslim' || siparis.durum === 'iptal') {
        hata('DURUM_GECERSIZ', 'Bu sipariş iptal edilemiyor.');
      }
      if (!metin(neden)) hata('NEDEN_GECERSIZ', 'Geçerli bir iptal nedeni yazın.');
      for (const { urunId, miktar } of siparis.kalemler) urunIste(durum, urunId).stok += miktar;
      siparis.durum = 'iptal';
      siparis.zamanlar.iptal = zaman;
      siparis.iptalNedeni = neden.trim() || 'Sipariş iptal edildi.';
      return siparis;
    }

    // Bugün verilenler + hangi gün verilmişse hâlâ açık olanlar + bugün teslim ya da iptal edilenler
    function gunlukOzet(durum, zaman) {
      const bugun = gunKimligi(zaman);
      const bugunMu = ms => gunKimligi(ms) === bugun;
      const siparisler = durum.siparisler.filter(({ durum: asama, zamanlar }) => bugunMu(zamanlar.yeni)
        || (asama !== 'teslim' && asama !== 'iptal') || bugunMu(zamanlar[asama]));
      const kanal = { uygulama: 0, site: 0, telefon: 0 };
      const saatler = Array.from({ length: 24 }, (_, saat) => ({ saat, adet: 0 }));
      const durumlar = { yeni: 0, hazirlaniyor: 0, yolda: 0, teslim: 0, iptal: 0 };
      const satislar = new Map();
      let ciro = 0;
      let teslimatGeliri = 0;
      for (const siparis of siparisler) {
        kanal[siparis.kanal]++;
        if (bugunMu(siparis.zamanlar.yeni)) saatler[new Date(siparis.zamanlar.yeni).getHours()].adet++;
        durumlar[siparis.durum]++;
        if (siparis.durum === 'iptal') continue;
        ciro += siparis.toplam;
        teslimatGeliri += siparis.teslimatUcreti;
        for (const { urunId, ad, birim, miktar, tutar } of siparis.kalemler) {
          if (!satislar.has(urunId)) satislar.set(urunId, { urunId, ad, birim, miktar: 0, tutar: 0 });
          const satis = satislar.get(urunId);
          satis.miktar += miktar;
          satis.tutar += tutar;
        }
      }
      const gecerliSiparisSayisi = siparisler.length - durumlar.iptal;
      return {
        siparisSayisi: siparisler.length, ciro,
        ortalama: gecerliSiparisSayisi ? Math.round(ciro / gecerliSiparisSayisi) : 0,
        kanal, saatler, cokSatanlar: Array.from(satislar.values()).sort((a, b) => b.tutar - a.tutar),
        durumlar, teslimatGeliri,
      };
    }

    function urunleriListele(durum, secenek) {
      const { kategori, arama, siralama = 'onerilen', stokta, yalnizYayinda = true } = nesne(secenek) ? secenek : {};
      const sozcukler = metin(arama) ? aranabilir(arama).split(/\s+/).filter(Boolean) : [];
      const bulunanlar = durum.urunler.filter(urun => {
        if ((kategori && kategori !== urun.kategori) || (stokta && urun.stok === 0)
          || (yalnizYayinda && !urun.yayinda)) return false;
        const ad = aranabilir(urun.ad);
        const kategoriAdi = aranabilir(kategoriler.get(urun.kategori).ad);
        return sozcukler.every(sozcuk => ad.includes(sozcuk) || kategoriAdi.includes(sozcuk));
      });
      const vitrinPuani = urun => vitrinSirasi.has(urun.id) ? vitrinSirasi.get(urun.id) : vitrinSirasi.size;
      if (siralama === 'fiyat-artan') bulunanlar.sort((a, b) => a.fiyat - b.fiyat);
      else if (siralama === 'fiyat-azalan') bulunanlar.sort((a, b) => b.fiyat - a.fiyat);
      else if (siralama === 'ad') bulunanlar.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
      else bulunanlar.sort((a, b) => Number(b.oneCikan) - Number(a.oneCikan)
        || (a.oneCikan ? vitrinPuani(a) - vitrinPuani(b) : 0));
      return bulunanlar;
    }

    yenile(simdi());
    sonBildirilen = kayit;

    return {
      durum: () => oku(durum => durum),
      abone(fn) {
        if (typeof fn !== 'function') hata('ABONE_GECERSIZ', 'Geçerli bir abone işlevi gerekli.');
        aboneler.add(fn);
        return () => aboneler.delete(fn);
      },
      disaridanYenile() {
        yenile(simdi());
        if (kayit !== sonBildirilen) bildir();
      },
      kategoriler: () => kopya(Array.from(kategoriler.values())),
      urunler: secenek => oku(durum => urunleriListele(durum, secenek)),
      urun: id => oku(durum => urunBul(durum, id) || null),
      gorsel: id => oku(durum => {
        const urun = urunBul(durum, id);
        return urun && urun.gorsel ? urun.gorsel : 'img/urun/' + id + '.webp';
      }),
      adresler: () => oku(durum => durum.musteri.adresler.map(mahalleliAdres)),
      seciliAdres: () => oku(seciliAdresiBul),
      teslimatHesapla(secenek) {
        const { km = null, araToplam = 0 } = nesne(secenek) ? secenek : {};
        if (!negatifOlmayanTamSayi(araToplam)) hata('TUTAR_GECERSIZ', 'Geçerli bir ara toplam girin.');
        return oku(durum => teslimatiHesapla(durum.teslimat, km, araToplam));
      },
      sepet: () => oku(durum => sepetiHesapla(durum).deger),
      siparisler(secenek) {
        const { durum: filtre, kimin } = nesne(secenek) ? secenek : {};
        return oku(durum => durum.siparisler.filter(siparis => (!filtre || siparis.durum === filtre)
          && (kimin !== 'ben' || siparis.benim))
          .sort((a, b) => b.zamanlar.yeni - a.zamanlar.yeni || Number(b.kod.slice(3)) - Number(a.kod.slice(3))));
      },
      siparis: kod => oku(durum => siparisBul(durum, kod) || null),
      sonrakiDurum,
      gunlukOzet: () => oku(gunlukOzet),

      sepeteEkle(id, miktar) {
        return degistir(durum => {
          const urun = urunIste(durum, id);
          const kalem = durum.sepet.find(kalem => kalem.urunId === id);
          const ham = miktar === undefined ? (kalem ? urun.adim : urun.ilk) : miktar;
          if (!Number.isFinite(ham) || ham <= 0 || ham > Number.MAX_SAFE_INTEGER
            || (urun.birim === 'adet' && !Number.isInteger(ham))) {
            hata('MIKTAR_GECERSIZ', 'Geçerli bir miktar girin.');
          }
          const eklenecek = urun.birim === 'kg' ? Math.max(50, Math.round(ham / 50) * 50) : ham;
          const yeniMiktar = (kalem ? kalem.miktar : 0) + eklenecek;
          stoguDogrula(urun, yeniMiktar);
          miktariKaydet(durum, id, yeniMiktar);
        });
      },
      miktarYaz(id, miktar) {
        return degistir(durum => {
          const urun = urunIste(durum, id);
          if (!Number.isFinite(miktar) || miktar < 0 || miktar > Number.MAX_SAFE_INTEGER
            || (urun.birim === 'adet' && !Number.isInteger(miktar))) {
            hata('MIKTAR_GECERSIZ', 'Geçerli bir miktar girin.');
          }
          const yeniMiktar = urun.birim === 'kg' && miktar > 0
            ? Math.max(50, Math.round(miktar / 50) * 50)
            : miktar;
          if (yeniMiktar > 0) stoguDogrula(urun, yeniMiktar);
          miktariKaydet(durum, id, yeniMiktar);
        });
      },
      azalt(id) {
        return degistir(durum => {
          const urun = urunIste(durum, id);
          const kalem = durum.sepet.find(kalem => kalem.urunId === id);
          if (kalem) miktariKaydet(durum, id, kalem.miktar - urun.adim);
        });
      },
      sepettenSil(id) {
        return degistir(durum => {
          urunIste(durum, id);
          miktariKaydet(durum, id, 0);
        });
      },
      sepetiBosalt() {
        return degistir(durum => { durum.sepet = []; });
      },

      adresSec(id) {
        return degistir(durum => {
          if (!durum.musteri.adresler.some(adres => adres.id === id)) hata('ADRES_YOK', 'Adres bulunamadı.');
          durum.seciliAdresId = id;
        });
      },
      adresEkle(bilgi) {
        if (!nesne(bilgi)) hata('ADRES_GECERSIZ', 'Adres bilgilerini doldurun.');
        const { ad, mahalleId, acikAdres, tarif = '' } = bilgi;
        const alanlar = { id: 'adres', ad, mahalleId, acikAdres, tarif };
        if (!adresGecerli(alanlar, mahalleler)) hata('ADRES_GECERSIZ', 'Adres bilgilerini doldurun.');
        return degistir((durum, zaman) => {
          const govde = 'adres-' + zaman + '-' + Math.floor(rastgele() * 0x1000000).toString(36);
          let id = govde;
          let sira = 1;
          while (durum.musteri.adresler.some(adres => adres.id === id)) id = govde + '-' + sira++;
          const adres = { id, ad: ad.trim(), mahalleId, acikAdres: acikAdres.trim(), tarif: tarif.trim() };
          durum.musteri.adresler.push(adres);
          if (durum.seciliAdresId === null) durum.seciliAdresId = id;
          return mahalleliAdres(adres);
        });
      },
      adresSil(id) {
        return degistir(durum => {
          const adresler = durum.musteri.adresler.filter(adres => adres.id !== id);
          if (adresler.length === durum.musteri.adresler.length) hata('ADRES_YOK', 'Adres bulunamadı.');
          durum.musteri.adresler = adresler;
          if (durum.seciliAdresId === id) durum.seciliAdresId = adresler.length ? adresler[0].id : null;
        });
      },

      siparisVer(bilgi) {
        const { kanal, not = '', odeme } = nesne(bilgi) ? bilgi : {};
        if (kanal !== 'uygulama' && kanal !== 'site') hata('KANAL_GECERSIZ', 'Geçerli bir sipariş kanalı seçin.');
        if (odeme !== 'kart') hata('ODEME_GECERSIZ', 'Kartla ödeme seçin.');
        if (!metin(not)) hata('NOT_GECERSIZ', 'Sipariş notu yazı olmalı.');
        return degistir((durum, zaman) => {
          const { deger: sepet, kod, adres } = sepetiHesapla(durum);
          if (kod) hata(kod, sepet.engel);
          const { ad, mahalle, km, acikAdres, tarif } = adres;
          const kalemler = sepet.kalemler.map(({ urunId, ad, birim, etiket, miktar, fiyat, tutar }) => {
            urunIste(durum, urunId).stok -= miktar;
            return { urunId, ad, birim, etiket, miktar, fiyat, tutar };
          });
          const siparis = {
            kod: 'UC-' + durum.sonrakiSiparisNo++, kanal, musteri: durum.musteri.ad, telefon: null,
            benim: true, ornek: false, adres: { ad, mahalle, km, acikAdres, tarif }, kalemler,
            araToplam: sepet.araToplam, teslimatUcreti: sepet.teslimat.ucret,
            ekUcretler: sepet.teslimat.ekUcretler.map(({ ad, tutar }) => ({ ad, tutar })),
            toplam: sepet.toplam, not: not.trim(), odeme, durum: 'yeni', zamanlar: { yeni: zaman }, iptalNedeni: null,
          };
          durum.siparisler.push(siparis);
          durum.sepet = [];
          return siparis;
        });
      },
      tekrarla(kod) {
        return degistir(durum => {
          const siparis = siparisIste(durum, kod);
          let eklenen = 0;
          const eklenemeyen = [];
          for (const { urunId, miktar, ad } of siparis.kalemler) {
            const urun = urunBul(durum, urunId);
            const kalem = durum.sepet.find(kalem => kalem.urunId === urunId);
            const yeniMiktar = miktar + (kalem ? kalem.miktar : 0);
            if (!urun || !urun.yayinda || yeniMiktar > urun.stok) eklenemeyen.push(ad);
            else {
              miktariKaydet(durum, urunId, yeniMiktar);
              eklenen++;
            }
          }
          return { eklenen, eklenemeyen };
        });
      },
      musteriIptal(kod) {
        return degistir((durum, zaman) => {
          const siparis = siparisIste(durum, kod);
          if (!siparis.benim) {
            hata('DURUM_GECERSIZ', 'Yalnızca kendi yeni siparişinizi iptal edebilirsiniz.');
          }
          if (siparis.durum === 'iptal') {
            hata('DURUM_GECERSIZ', 'Bu sipariş iptal edilemiyor.');
          }
          if (siparis.durum !== 'yeni') {
            hata('DURUM_GECERSIZ', 'Siparişiniz hazırlanmaya başladı, buradan iptal edilemiyor.');
          }
          return siparisiIptalEt(durum, siparis, 'Müşteri isteği', zaman);
        });
      },

      ilerlet(kod, beklenenDurum) {
        return degistir((durum, zaman) => {
          const siparis = siparisIste(durum, kod);
          if (beklenenDurum !== undefined && siparis.durum !== beklenenDurum) {
            hata('DURUM_DEGISTI', 'Sipariş başka bir ekranda güncellendi.');
          }
          const sonraki = sonrakiDurum(siparis);
          if (!sonraki) hata('DURUM_GECERSIZ', 'Sipariş bir sonraki adıma geçemiyor.');
          siparis.durum = sonraki;
          siparis.zamanlar[sonraki] = zaman;
          return siparis;
        });
      },
      geriAl(kod) {
        return degistir(durum => {
          const siparis = siparisIste(durum, kod);
          const sira = AKIS.indexOf(siparis.durum);
          if (sira <= 0) hata('DURUM_GECERSIZ', 'Sipariş önceki adıma dönemiyor.');
          delete siparis.zamanlar[siparis.durum];
          siparis.durum = AKIS[sira - 1];
          return siparis;
        });
      },
      iptalEt(kod, neden = '') {
        return degistir((durum, zaman) => siparisiIptalEt(durum, siparisIste(durum, kod), neden, zaman));
      },
      urunGuncelle(id, alanlar) {
        if (!nesne(alanlar)) hata('URUN_GECERSIZ', 'Geçerli ürün ayarları girin.');
        const izinli = ['yayinda', 'gorsel', 'oneCikan'];
        const alanAdlari = Object.keys(alanlar);
        if (alanAdlari.some(alan => !izinli.includes(alan))) {
          hata('MIKRODAN_GELIR', 'Ürünün adı, fiyatı ve stoğu Mikro’dan gelir.');
        }
        const { yayinda, oneCikan, gorsel } = alanlar;
        const fotograf = alanAdlari.includes('gorsel') && gorsel !== '' && gorsel !== null;
        if ((alanAdlari.includes('yayinda') && typeof yayinda !== 'boolean')
          || (alanAdlari.includes('oneCikan') && typeof oneCikan !== 'boolean')
          || (fotograf && !gorselGecerli(gorsel))) {
          hata('URUN_GECERSIZ', 'Geçerli ürün ayarları girin.');
        }
        if (fotograf && gorsel.length > FOTOGRAF_SINIRI) {
          hata('FOTOGRAF_BUYUK', FOTOGRAF_MESAJI);
        }
        return degistir(durum => {
          const urun = urunIste(durum, id);
          if (alanAdlari.includes('yayinda')) urun.yayinda = yayinda;
          if (alanAdlari.includes('oneCikan')) urun.oneCikan = oneCikan;
          if (alanAdlari.includes('gorsel')) urun.gorsel = gorsel || null;
          return urun;
        }, fotograf);
      },
      mikrodanGuncelle() {
        return degistir((durum, zaman) => {
          const degisenler = [];
          for (const { urunId, fiyat, stok } of veri.mikroDegisimleri[durum.mikroSira]) {
            const urun = urunIste(durum, urunId);
            const { ad, fiyat: eskiFiyat, stok: eskiStok } = urun;
            if (fiyat !== undefined) urun.fiyat = fiyat;
            if (stok !== undefined) urun.stok = stok;
            if (urun.fiyat !== eskiFiyat || urun.stok !== eskiStok) {
              degisenler.push({ urunId, ad, eskiFiyat, yeniFiyat: urun.fiyat, eskiStok, yeniStok: urun.stok });
            }
          }
          durum.mikroSira = (durum.mikroSira + 1) % veri.mikroDegisimleri.length;
          durum.sonMikro = zaman;
          return { zaman, degisenler };
        });
      },
      teslimatKaydet(ayar) {
        if (!teslimatAyariGecerli(ayar)) hata('TESLIMAT_GECERSIZ', 'Teslimat ayarlarını kontrol edin.');
        return degistir(durum => {
          durum.teslimat = {
            kademeler: ayar.kademeler.map(({ kmUst, ucret }) => ({ kmUst, ucret })).sort((a, b) => a.kmUst - b.kmUst),
            enAzTutar: ayar.enAzTutar,
            ucretsizTutar: ayar.ucretsizTutar,
            ekUcretler: ayar.ekUcretler.map(({ id, ad, tutar, acik }) => ({ id, ad: ad.trim(), tutar, acik })),
          };
          return durum.teslimat;
        });
      },
      sifirla() {
        return degistir((durum, zaman) => Object.assign(durum, ilkKayit(zaman, durum.sonrakiSiparisNo)));
      },
    };
  }

  globalThis.MarketMotoru = { olustur, MarketHata };
}());
