export const AYAR = {
  sinirlar: {
    yatay: { enMin: 40, enMax: 160, boyMin: 40, boyMax: 260 },
    dikey: { enMin: 40, enMax: 160, boyMin: 40, boyMax: 260 },
    ortadan: { enMin: 80, enMax: 320, boyMin: 40, boyMax: 260 },
  },
  mmEsigi: 400,
  fiyat: {
    m2Birim: 900,
    minM2: 1,
    tulFarki: {
      standart: 0,
      kedi: 250,
      polen: 180,
    },
    altinMeseOran: 0.10,
    ortadanOran: 0.15,
    topluAdetEsigi: 5,
    topluIndirimOran: 0.08,
  },
  varsayilanPaylar: {
    kasaEni: 0.4,
    kasaBoyu: 0.4,
    kanat: 2.8,
    tul: 3.2,
  },
  varsayilanSecim: {
    yon: 'yatay',
    en: 120,
    boy: 140,
    renk: 'antrasit',
    tul: 'standart',
    adet: 1,
  },
  yonler: [
    { id: 'yatay', ad: 'Yatay', kucukAd: 'yatay' },
    { id: 'dikey', ad: 'Dikey', kucukAd: 'dikey' },
    { id: 'ortadan', ad: 'Ortadan', kucukAd: 'ortadan' },
  ],
  renkler: [
    { id: 'beyaz', ad: 'Beyaz', kucukAd: 'beyaz', hex: '#F7F7F5', koyuHex: '#D8D6CE', acikHex: '#FFFFFF', kenar: '#9C988E', kolHex: '#D6D3CA', kolKenar: '#7E7A70', kolParlak: '#FFFFFF', ahsap: false },
    { id: 'antrasit', ad: 'Antrasit', kucukAd: 'antrasit', hex: '#3B4046', koyuHex: '#25292D', acikHex: '#525860', kenar: '#23262A', kolHex: '#23272C', kolKenar: '#14171A', kolParlak: '#6E757E', ahsap: false },
    { id: 'kahve', ad: 'Kahve', kucukAd: 'kahve', hex: '#543A2A', koyuHex: '#3A261B', acikHex: '#6E4F3B', kenar: '#332116', kolHex: '#352318', kolKenar: '#1E120B', kolParlak: '#8D6B55', ahsap: false },
    { id: 'altin_mese', ad: 'Altın meşe', kucukAd: 'altın meşe', hex: '#9E6234', koyuHex: '#73431E', acikHex: '#BC7C49', kenar: '#643918', kolHex: '#693E1C', kolKenar: '#3D220D', kolParlak: '#D19966', ahsap: true },
    { id: 'siyah', ad: 'Siyah', kucukAd: 'siyah', hex: '#1B1C1E', koyuHex: '#0A0B0C', acikHex: '#35373B', kenar: '#09090A', kolHex: '#34373D', kolKenar: '#090A0B', kolParlak: '#6A7079', ahsap: false },
  ],
  tuller: [
    {
      id: 'standart',
      ad: 'Standart',
      kucukAd: 'standart',
      aciklama: 'Günlük kullanım için, sinek ve sivrisinek geçirmez',
    },
    {
      id: 'kedi',
      ad: 'Kedi tülü',
      kucukAd: 'kedi tülü',
      aciklama: 'Daha kalın iplik, tırnağa daha dayanıklı',
    },
    {
      id: 'polen',
      ad: 'Polen tülü',
      kucukAd: 'polen tülü',
      aciklama: 'Daha sık dokuma, polen geçişini azaltır',
    },
  ],
};

const tlBicimci = new Intl.NumberFormat('tr-TR', {
  maximumFractionDigits: 0,
});

const sayiBicimci = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

const hassasSayiBicimci = new Intl.NumberFormat('tr-TR', {
  maximumFractionDigits: 2,
});

export function yuvarla1(deger) {
  return Math.round((deger + Number.EPSILON) * 10) / 10;
}

export function tlBicimle(tutar) {
  return `${tlBicimci.format(Math.round(tutar))} TL`;
}

export function sayiBicimle(deger) {
  const yuvarlak = yuvarla1(deger);
  return sayiBicimci.format(Object.is(yuvarlak, -0) ? 0 : yuvarlak);
}

export function hassasSayiBicimle(deger) {
  return hassasSayiBicimci.format(deger === 0 ? 0 : deger);
}

/**
 * Virgül ve nokta kabul eder. Ölçüde bir, payda iki ondalık basamak kullanılır.
 */
export function sayiCoz(ham, ondalikBasamak = 1) {
  if (typeof ham === 'number') {
    if (!Number.isFinite(ham)) {
      return { durum: 'gecersiz', deger: null };
    }
    const metin = String(ham);
    const parcalar = metin.split('.');
    if (parcalar[1] && parcalar[1].length > ondalikBasamak) {
      return { durum: 'fazla_ondalik', deger: null };
    }
    return { durum: 'gecerli', deger: ham };
  }

  const temiz = String(ham ?? '').trim();
  if (temiz === '') {
    return { durum: 'bos', deger: null };
  }

  const parcalar = temiz.match(/^-?\d+(?:[.,](\d*))?$/);
  if (!parcalar) {
    return { durum: 'gecersiz', deger: null };
  }

  if (parcalar[1]?.length > ondalikBasamak) {
    return { durum: 'fazla_ondalik', deger: null };
  }

  const deger = Number(temiz.replace(',', '.'));
  if (!Number.isFinite(deger)) {
    return { durum: 'gecersiz', deger: null };
  }

  return { durum: 'gecerli', deger };
}

function tekOlcuKontrol({ alan, yon, ham }) {
  const sinir = AYAR.sinirlar[yon] || AYAR.sinirlar.yatay;
  const min = alan === 'en' ? sinir.enMin : sinir.boyMin;
  const max = alan === 'en' ? sinir.enMax : sinir.boyMax;
  const alanAdi = alan === 'en' ? 'En' : 'Boy';
  const temiz = typeof ham === 'string' ? ham.trim() : ham;
  const binlikNokta = typeof temiz === 'string' && /^-?\d+\.\d{3}$/.test(temiz);
  const cozum = sayiCoz(binlikNokta ? temiz.replace('.', '') : temiz);

  if (cozum.durum === 'bos') {
    return {
      gecerli: false,
      durum: 'bos',
      sessiz: true,
      deger: null,
      mesaj: `${alanAdi} ölçüsünü yazın`,
      oneri: null,
    };
  }

  if (cozum.durum === 'fazla_ondalik') {
    return {
      gecerli: false,
      durum: 'fazla_ondalik',
      sessiz: false,
      deger: null,
      mesaj: `${alanAdi} için en çok bir ondalık yazabilirsiniz`,
      oneri: null,
    };
  }

  if (cozum.durum === 'gecersiz') {
    return {
      gecerli: false,
      durum: 'gecersiz',
      sessiz: false,
      deger: null,
      mesaj: `${alanAdi} kutusuna sadece sayı yazın`,
      oneri: null,
    };
  }

  const deger = cozum.deger;
  const enAzMesaj =
    alan === 'en' && yon === 'ortadan'
      ? `Ortadan açılan modelde en, en az ${min} cm olmalı`
      : alan === 'en'
        ? `En, en az ${min} cm olmalı`
        : `${alanAdi} en az ${min} cm olmalı`;
  const enCokMesaj =
    alan === 'en'
      ? `En, en çok ${max} cm olabilir`
      : `${alanAdi} en çok ${max} cm olabilir`;

  if (deger <= 0) {
    return {
      gecerli: false,
      durum: 'negatif_veya_sifir',
      sessiz: false,
      deger: null,
      mesaj: enAzMesaj,
      oneri: null,
    };
  }

  if (deger > AYAR.mmEsigi) {
    const mmMin = min;
    const mmMax =
      alan === 'en' ? Math.max(max, AYAR.sinirlar.ortadan.enMax) : max;
    const cmHam = deger / 10;
    if (cmHam >= mmMin && cmHam <= mmMax) {
      const cmOneri = yuvarla1(cmHam);
      return {
        gecerli: false,
        durum: 'mm_suphesi',
        sessiz: false,
        deger: null,
        mesaj: 'Milimetre yazmış olabilirsiniz',
        oneri: {
          tip: 'mm_cevir',
          alan,
          yeniDeger: cmOneri,
          etiket: `${sayiBicimle(cmOneri)} cm yap`,
        },
      };
    }
  }

  if (deger < min) {
    return {
      gecerli: false,
      durum: 'kucuk',
      sessiz: false,
      deger: null,
      mesaj: enAzMesaj,
      oneri: null,
    };
  }

  if (deger > max) {
    const ortadanSinir = AYAR.sinirlar.ortadan;
    if (
      alan === 'en' &&
      yon !== 'ortadan' &&
      deger >= ortadanSinir.enMin &&
      deger <= ortadanSinir.enMax
    ) {
      return {
        gecerli: false,
        durum: 'ortadan_gerekir',
        sessiz: false,
        deger: null,
        mesaj: 'Bu ende ortadan açılan model gerekir',
        oneri: {
          tip: 'yon_ortadan',
          alan: 'en',
          yeniYon: 'ortadan',
          etiket: 'Ortadan yap',
        },
      };
    }

    return {
      gecerli: false,
      durum: 'buyuk',
      sessiz: false,
      deger: null,
      mesaj: enCokMesaj,
      oneri: null,
    };
  }

  return {
    gecerli: true,
    durum: 'gecerli',
    sessiz: false,
    deger,
    mesaj: '',
    oneri: null,
  };
}

export function olcuKontrol({ yon, enHam, boyHam }) {
  const enSonuc = tekOlcuKontrol({ alan: 'en', yon, ham: enHam });
  const boySonuc = tekOlcuKontrol({ alan: 'boy', yon, ham: boyHam });
  const gecerli = enSonuc.gecerli && boySonuc.gecerli;

  let ozetNeden = '';
  if (!gecerli) {
    if (enSonuc.durum === 'bos' && boySonuc.durum === 'bos') {
      ozetNeden = 'En ve boy ölçüsünü yazın';
    } else if (!enSonuc.gecerli) {
      ozetNeden = enSonuc.mesaj;
    } else {
      ozetNeden = boySonuc.mesaj;
    }
  }

  return {
    gecerli,
    en: enSonuc,
    boy: boySonuc,
    ozetNeden,
  };
}

/** Yazım sürerken uyarı bekletilir: boş kutu ve yarım kalmış küçük sayı. */
export function olcuYarimMi(sonuc) {
  return ['bos', 'kucuk', 'negatif_veya_sifir'].includes(sonuc.durum);
}

export function birimFiyatHesapla({ yon, en, boy, renk, tul }) {
  const gercekM2 = (en * boy) / 10000;
  const faturalananM2 = Math.max(AYAR.fiyat.minM2, gercekM2);
  const tulFarki = AYAR.fiyat.tulFarki[tul] ?? 0;
  let birimHam = faturalananM2 * (AYAR.fiyat.m2Birim + tulFarki);

  if (renk === 'altin_mese') {
    birimHam *= 1 + AYAR.fiyat.altinMeseOran;
  }
  if (yon === 'ortadan') {
    birimHam *= 1 + AYAR.fiyat.ortadanOran;
  }

  const birimTutar = Math.round(birimHam);
  return {
    gercekM2,
    faturalananM2,
    birimTutar,
  };
}

export function fiyatHesapla({ yon, en, boy, renk, tul, adet = 1 }) {
  const guvenliAdet = Math.max(1, Math.floor(Number(adet) || 1));
  const { gercekM2, faturalananM2, birimTutar } = birimFiyatHesapla({
    yon,
    en,
    boy,
    renk,
    tul,
  });

  const araToplam = birimTutar * guvenliAdet;
  const indirimVar = guvenliAdet >= AYAR.fiyat.topluAdetEsigi;
  const indirimTutar = indirimVar
    ? Math.round(araToplam * AYAR.fiyat.topluIndirimOran)
    : 0;
  const toplamTutar = araToplam - indirimTutar;

  return {
    gercekM2,
    faturalananM2,
    birimTutar,
    adet: guvenliAdet,
    araToplam,
    indirimVar,
    indirimOran: indirimVar ? AYAR.fiyat.topluIndirimOran : 0,
    indirimTutar,
    toplamTutar,
    bicimliToplam: tlBicimle(toplamTutar),
  };
}

export function sepetHesapla(satirlar) {
  let toplamAdet = 0;
  let araToplam = 0;

  const hesapliSatirlar = satirlar.map((satir) => {
    const adet = Math.max(1, Math.floor(Number(satir.adet) || 1));
    const { birimTutar } = birimFiyatHesapla(satir);
    const satirToplam = birimTutar * adet;
    toplamAdet += adet;
    araToplam += satirToplam;
    return {
      ...satir,
      adet,
      birimTutar,
      satirToplam,
    };
  });

  const indirimVar = toplamAdet >= AYAR.fiyat.topluAdetEsigi;
  const indirimTutar = indirimVar
    ? Math.round(araToplam * AYAR.fiyat.topluIndirimOran)
    : 0;
  const genelToplam = araToplam - indirimTutar;

  return {
    satirlar: hesapliSatirlar,
    toplamAdet,
    araToplam,
    indirimVar,
    indirimTutar,
    genelToplam,
  };
}

export function secimAnahtari({ yon, en, boy, renk, tul }) {
  return `${yon}|${yuvarla1(en)}|${yuvarla1(boy)}|${renk}|${tul}`;
}

export function sepetEklemeTekrarMi(onceki, anahtar, zaman) {
  return onceki?.anahtar === anahtar && zaman - onceki.zaman < 600;
}

export function sepetAdediDegistir(satirlar, indeks, fark) {
  const satir = satirlar[indeks];
  if (!satir) return satirlar;
  const adet = Math.max(1, satir.adet + fark);
  if (adet === satir.adet) return satirlar;
  const yeniSatirlar = satirlar.slice();
  yeniSatirlar[indeks] = { ...satir, adet };
  return yeniSatirlar;
}

export function sepetSatirlariTemizle(liste) {
  if (!Array.isArray(liste)) return [];
  const birlesik = new Map();

  for (const s of liste) {
    if (!s || typeof s !== 'object') continue;
    if (typeof s.yon !== 'string' || !Object.hasOwn(AYAR.sinirlar, s.yon)) continue;
    if (typeof s.en !== 'number' || typeof s.boy !== 'number') continue;
    if (!AYAR.renkler.some((r) => r.id === s.renk)) continue;
    if (!AYAR.tuller.some((t) => t.id === s.tul)) continue;
    if (!Number.isInteger(s.adet) || s.adet < 1) continue;

    const kontrol = olcuKontrol({ yon: s.yon, enHam: s.en, boyHam: s.boy });
    if (!kontrol.gecerli) continue;

    const satir = {
      yon: s.yon,
      en: kontrol.en.deger,
      boy: kontrol.boy.deger,
      renk: s.renk,
      tul: s.tul,
      adet: s.adet,
      anahtar: '',
    };
    satir.anahtar = secimAnahtari(satir);

    const mevcut = birlesik.get(satir.anahtar);
    if (mevcut) {
      mevcut.adet += satir.adet;
    } else {
      birlesik.set(satir.anahtar, satir);
    }
  }

  return [...birlesik.values()];
}

export function secimOzeti({ yon, en, boy, renk, tul }) {
  const yonAd = AYAR.yonler.find((y) => y.id === yon)?.kucukAd || yon;
  const renkAd = AYAR.renkler.find((r) => r.id === renk)?.kucukAd || renk;
  const tulAd = AYAR.tuller.find((t) => t.id === tul)?.kucukAd || tul;
  return `Plise, ${yonAd}, ${sayiBicimle(en)} x ${sayiBicimle(boy)} cm, ${renkAd}, ${tulAd}`;
}

function netOlcuHesapla(olcu, pay, bolen = 1) {
  const fark = Math.round(olcu * 100) - Math.round(pay * 100);
  return Math.round(fark / bolen) / 100;
}

export function kesimFisiHesapla({ yon, en, boy, adet = 1 }, paylar = AYAR.varsayilanPaylar) {
  const guvenliAdet = Math.max(1, Math.floor(Number(adet) || 1));
  const kasaEniPay = Number(paylar.kasaEni);
  const kasaBoyuPay = Number(paylar.kasaBoyu);
  const kanatPay = Number(paylar.kanat);
  const tulPay = Number(paylar.tul);

  const kasaYatayNet = netOlcuHesapla(en, kasaEniPay);
  const kasaDikeyNet = netOlcuHesapla(boy, kasaBoyuPay);

  const dikey = yon === 'dikey';
  const ortadan = yon === 'ortadan';
  const kanatBaz = dikey ? en : boy;
  const kanatNet = netOlcuHesapla(kanatBaz, kanatPay);
  const kanatBirimAdet = ortadan ? 2 : 1;

  const tulNet = netOlcuHesapla(kanatBaz, tulPay);
  const tulParcaAdi = dikey ? 'Tül (en)' : 'Tül (boy)';
  const digerBaz = dikey ? boy : en;
  const digerPay = dikey ? kasaBoyuPay : kasaEniPay;
  const digerNet = netOlcuHesapla(digerBaz, digerPay, kanatBirimAdet);
  const digerHesap = `${sayiBicimle(digerBaz)} − ${hassasSayiBicimle(digerPay)}`;

  const satirlar = [
    {
      id: 'kasa_yatay',
      parca: 'Kasa eni profili',
      hesap: `${sayiBicimle(en)} − ${hassasSayiBicimle(kasaEniPay)}`,
      netOlcu: kasaYatayNet,
      netMetin: `${hassasSayiBicimle(kasaYatayNet)} cm`,
      adet: 2 * guvenliAdet,
      hatali: !Number.isFinite(kasaYatayNet) || kasaYatayNet <= 0,
    },
    {
      id: 'kasa_dikey',
      parca: 'Kasa boyu profili',
      hesap: `${sayiBicimle(boy)} − ${hassasSayiBicimle(kasaBoyuPay)}`,
      netOlcu: kasaDikeyNet,
      netMetin: `${hassasSayiBicimle(kasaDikeyNet)} cm`,
      adet: 2 * guvenliAdet,
      hatali: !Number.isFinite(kasaDikeyNet) || kasaDikeyNet <= 0,
    },
    {
      id: 'kanat',
      parca: 'Kanat profili',
      hesap: `${sayiBicimle(kanatBaz)} − ${hassasSayiBicimle(kanatPay)}`,
      netOlcu: kanatNet,
      netMetin: `${hassasSayiBicimle(kanatNet)} cm`,
      adet: kanatBirimAdet * guvenliAdet,
      hatali: !Number.isFinite(kanatNet) || kanatNet <= 0,
    },
    {
      id: 'tul',
      parca: tulParcaAdi,
      hesap: `${sayiBicimle(kanatBaz)} − ${hassasSayiBicimle(tulPay)}`,
      netOlcu: tulNet,
      netMetin: `${hassasSayiBicimle(tulNet)} cm`,
      adet: kanatBirimAdet * guvenliAdet,
      hatali: !Number.isFinite(tulNet) || tulNet <= 0,
    },
    {
      id: 'tul_diger',
      parca: ortadan ? 'Tül (en, kanat başına)' : dikey ? 'Tül (boy)' : 'Tül (en)',
      hesap: ortadan ? `(${digerHesap}) ÷ 2` : digerHesap,
      netOlcu: digerNet,
      netMetin: `${hassasSayiBicimle(digerNet)} cm`,
      adet: kanatBirimAdet * guvenliAdet,
      hatali: !Number.isFinite(digerNet) || digerNet <= 0,
    },
    {
      id: 'kose_takozu',
      parca: 'Köşe takozu',
      hesap: 'Takım başına 4',
      netOlcu: null,
      netMetin: 'Hazır parça',
      adet: 4 * guvenliAdet,
      hatali: false,
    },
  ];

  const hataliSatirlar = satirlar.filter((s) => s.hatali);
  const uyariVar = hataliSatirlar.length > 0;
  const uyariMesaji = uyariVar
    ? 'Net ölçü sıfır veya eksi çıktı. Pay değerlerini ya da ölçüyü kontrol edin.'
    : '';

  return {
    satirlar,
    uyariVar,
    uyariMesaji,
    tulUzunUyarisi: tulNet > kanatNet
      ? 'Tül kanattan uzun çıkıyor, tül payını kontrol edin'
      : '',
  };
}

const PAY_SATIRI = { kasaEni: 'kasa_yatay', kasaBoyu: 'kasa_dikey', kanat: 'kanat', tul: 'tul' };

/** Payın değiştirdiği fiş satırı; fiş hesaplanamıyorsa sayı yerine null döner. */
export function paySonucu(urun, paylar, pay) {
  const satir = kesimFisiHesapla(urun, paylar).satirlar.find((s) => s.id === PAY_SATIRI[pay]);
  const payHatali = Object.values(paylar).some((d) => !Number.isFinite(d) || d < 0);
  return { parca: satir.parca, netMetin: payHatali || satir.hatali ? null : satir.netMetin };
}
