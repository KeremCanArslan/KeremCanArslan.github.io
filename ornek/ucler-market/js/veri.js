(function () {
  'use strict';

  const kategoriler = [
    { id: 'meyve-sebze', ad: 'Meyve, Sebze' },
    { id: 'et-tavuk', ad: 'Et, Tavuk' },
    { id: 'kahvaltilik', ad: 'Kahvaltılık' },
    { id: 'firin', ad: 'Fırın' },
    { id: 'temel-gida', ad: 'Temel Gıda' },
    { id: 'icecek', ad: 'İçecek' },
    { id: 'atistirmalik', ad: 'Atıştırmalık' },
    { id: 'temizlik', ad: 'Temizlik' },
    { id: 'kisisel-bakim', ad: 'Kişisel Bakım' },
  ];

  // Fiyatlar kuruş, tartılan ürünlerin miktarları gram.
  const urunGruplari = [
    ['meyve-sebze', 1, [
      ['domates', 'Domates', 'kg', 'kg', 3950, 42000, 500, 1000],
      ['salatalik', 'Salatalık', 'kg', 'kg', 3490, 36000, 500, 1000],
      ['patates', 'Patates', 'kg', 'kg', 2490, 80000, 500, 1000],
      ['kuru-sogan', 'Kuru soğan', 'kg', 'kg', 1990, 75000, 500, 1000],
      ['muz', 'Muz', 'kg', 'kg', 7490, 28000, 500, 1000],
      ['elma', 'Elma', 'kg', 'kg', 4490, 40000, 500, 1000],
      ['portakal', 'Portakal', 'kg', 'kg', 3690, 55000, 500, 1000],
      ['limon', 'Limon', 'kg', 'kg', 4990, 18000, 250, 500],
      ['sivri-biber', 'Sivri biber', 'kg', 'kg', 6990, 12000, 250, 500],
      ['kivircik', 'Kıvırcık marul', 'adet', 'adet', 2990, 24, 1, 1],
      ['maydanoz', 'Maydanoz', 'adet', 'demet', 1250, 40, 1, 1],
      ['mandalina', 'Mandalina', 'kg', 'kg', 4290, 48000, 500, 1000],
      ['havuc', 'Havuç', 'kg', 'kg', 2790, 30000, 500, 1000],
    ]],
    ['et-tavuk', 1, [
      ['dana-kiyma', 'Dana kıyma', 'kg', 'kg', 74900, 14000, 250, 500],
      ['dana-kusbasi', 'Dana kuşbaşı', 'kg', 'kg', 82900, 9000, 250, 500],
      ['tavuk-baget', 'Tavuk baget', 'kg', 'kg', 15900, 16000, 500, 1000],
      ['tavuk-gogsu', 'Tavuk göğsü', 'kg', 'kg', 21900, 12000, 250, 500],
      ['kangal-sucuk', 'Kangal sucuk', 'kg', 'kg', 68900, 6000, 250, 500],
    ]],
    ['kahvaltilik', 1, [
      ['sut', 'Süt', 'adet', '1 L', 4490, 60, 1, 1],
      ['yogurt', 'Yoğurt', 'adet', '1 kg', 7990, 32, 1, 1],
      ['beyaz-peynir', 'Beyaz peynir', 'kg', 'kg', 32900, 11000, 250, 500],
      ['kasar', 'Kaşar peyniri', 'kg', 'kg', 44900, 8000, 250, 500],
      ['tereyagi', 'Tereyağı', 'adet', '500 g', 28900, 15, 1, 1],
      ['yumurta', 'Yumurta', 'adet', '6’lı', 4490, 22, 1, 1],
      ['siyah-zeytin', 'Siyah zeytin', 'kg', 'kg', 25900, 14000, 250, 500],
      ['yesil-zeytin', 'Yeşil zeytin', 'kg', 'kg', 23900, 0, 250, 500],
      ['bal', 'Çiçek balı', 'adet', '850 g', 37900, 9, 1, 1],
    ]],
    ['firin', 1, [
      ['ekmek', 'Ekmek', 'adet', 'adet', 1500, 70, 1, 1],
      ['tam-bugday', 'Tam buğday ekmeği', 'adet', 'adet', 3990, 14, 1, 1],
      ['simit', 'Simit', 'adet', 'adet', 1500, 45, 1, 1],
      ['pogaca', 'Poğaça', 'adet', 'adet', 2000, 36, 1, 1],
    ]],
    ['temel-gida', 1, [
      ['pirinc', 'Pirinç', 'adet', '1 kg', 8990, 40, 1, 1],
      ['makarna', 'Makarna', 'adet', '500 g', 2490, 85, 1, 1],
      ['kirmizi-mercimek', 'Kırmızı mercimek', 'adet', '1 kg', 7490, 34, 1, 1],
      ['zeytinyagi', 'Zeytinyağı', 'adet', '1 L', 38900, 16, 1, 1],
      ['salca', 'Domates salçası', 'adet', '700 g', 8490, 27, 1, 1],
      ['toz-seker', 'Toz şeker', 'adet', '1 kg', 4690, 50, 1, 1],
      ['un', 'Un', 'adet', '2 kg', 5990, 38, 1, 1],
      ['aycicek-yagi', 'Ayçiçek yağı', 'adet', '1 L', 9990, 44, 1, 1],
    ]],
    ['icecek', 10, [
      ['su', 'Su', 'adet', '5 L', 3490, 90, 1, 1],
      ['maden-suyu', 'Maden suyu', 'adet', '6’lı', 6490, 48, 1, 1],
      ['portakal-suyu', 'Portakal suyu', 'adet', '1 L', 7490, 20, 1, 1],
      ['ayran', 'Ayran', 'adet', '1 L', 4990, 26, 1, 1],
      ['cay', 'Çay', 'adet', '1 kg', 24900, 18, 1, 1],
      ['turk-kahvesi', 'Türk kahvesi', 'adet', '100 g', 7990, 30, 1, 1],
    ]],
    ['atistirmalik', 10, [
      ['biskuvi', 'Bisküvi', 'adet', '200 g', 2990, 64, 1, 1],
      ['cikolata', 'Çikolata', 'adet', '80 g', 5490, 52, 1, 1],
      ['cips', 'Patates cipsi', 'adet', '150 g', 5990, 41, 1, 1],
      ['kuruyemis', 'Karışık kuruyemiş', 'kg', 'kg', 54900, 7000, 250, 250],
    ]],
    ['temizlik', 20, [
      ['bulasik-deterjani', 'Bulaşık deterjanı', 'adet', '750 ml', 8490, 25, 1, 1],
      ['camasir-deterjani', 'Çamaşır deterjanı', 'adet', '3 L', 24900, 13, 1, 1],
      ['kagit-havlu', 'Kağıt havlu', 'adet', '2’li', 7990, 33, 1, 1],
    ]],
    ['kisisel-bakim', 20, [
      ['tuvalet-kagidi', 'Tuvalet kağıdı', 'adet', '4’lü', 9490, 29, 1, 1],
      ['sivi-sabun', 'Sıvı sabun', 'adet', '400 ml', 6990, 21, 1, 1],
    ]],
  ];

  const urunler = [];
  for (const [kategori, kdv, satirlar] of urunGruplari) {
    for (const [id, ad, birim, etiket, fiyat, stok, adim, ilk] of satirlar) {
      const sira = String(urunler.length + 1).padStart(4, '0');
      urunler.push({
        id, mikroKod: 'STK-' + sira, barkod: 'ORNEK-' + sira,
        ad, kategori, birim, etiket, fiyat, stok, adim, ilk, kdv,
      });
    }
  }

  const oneCikanlar = [
    'domates', 'muz', 'ekmek', 'sut', 'yumurta', 'beyaz-peynir',
    'dana-kiyma', 'cay', 'su', 'portakal',
  ];

  const mahalleler = [
    { id: 'yenikoy', ad: 'Yeniköy', km: 1.2 },
    { id: 'merkez', ad: 'Merkez', km: 2.4 },
    { id: 'carsi', ad: 'Çarşı', km: 3.6 },
    { id: 'bahcelievler', ad: 'Bahçelievler', km: 4.8 },
    { id: 'sahil', ad: 'Sahil', km: 6.5 },
    { id: 'sanayi', ad: 'Sanayi', km: 8.9 },
    { id: 'yesiltepe', ad: 'Yeşiltepe', km: 12.5 },
  ];

  const musteri = {
    ad: 'Örnek Müşteri',
    adresler: [
      {
        id: 'ev', ad: 'Ev', mahalleId: 'merkez',
        acikAdres: 'Örnek Sokak No 12 Daire 4', tarif: 'Zil çalışmıyor, arayın',
      },
      {
        id: 'is', ad: 'İş', mahalleId: 'sahil',
        acikAdres: 'Deneme Caddesi No 3 Kat 2', tarif: '',
      },
    ],
  };

  const teslimat = {
    kademeler: [
      { kmUst: 3, ucret: 0 },
      { kmUst: 5, ucret: 3500 },
      { kmUst: 10, ucret: 7000 },
    ],
    enAzTutar: 15000,
    ucretsizTutar: 150000,
    ekUcretler: [{ id: 'soguk-paket', ad: 'Soğuk paket', tutar: 1500, acik: false }],
  };

  const mikroDegisimleri = [
    [
      { urunId: 'domates', fiyat: 3690 },
      { urunId: 'yesil-zeytin', stok: 9000 },
      { urunId: 'sut', fiyat: 4690 },
      { urunId: 'ekmek', stok: 52 },
    ],
    [
      { urunId: 'muz', fiyat: 7290 },
      { urunId: 'limon', stok: 14000 },
      { urunId: 'pirinc', fiyat: 8490 },
    ],
    [
      { urunId: 'dana-kiyma', stok: 11500 },
      { urunId: 'cay', fiyat: 23900 },
      { urunId: 'su', stok: 74 },
    ],
    [
      { urunId: 'domates', fiyat: 3950 },
      { urunId: 'yesil-zeytin', stok: 0 },
      { urunId: 'sut', fiyat: 4490 },
      { urunId: 'ekmek', stok: 70 },
    ],
    [
      { urunId: 'muz', fiyat: 7490 },
      { urunId: 'limon', stok: 18000 },
      { urunId: 'pirinc', fiyat: 8990 },
    ],
    [
      { urunId: 'dana-kiyma', stok: 14000 },
      { urunId: 'cay', fiyat: 24900 },
      { urunId: 'su', stok: 90 },
    ],
  ];

  function kalemOlustur(urun, miktar) {
    const { id: urunId, ad, birim, etiket, fiyat } = urun;
    const tutar = birim === 'kg' ? Math.round(fiyat * miktar / 1000) : fiyat * miktar;
    return { urunId, ad, birim, etiket, miktar, fiyat, tutar };
  }

  // Müşteri adı boş olan satırlar örnek müşterinin geçmiş siparişleridir.
  const ornekler = [
    ['Ayşe K.', 0, 'uygulama', 'teslim', [['yumurta'], ['sut', 2], ['ekmek', 2], ['domates']]],
    ['Mehmet D.', 2, 'site', 'teslim', [['dana-kiyma', 750], ['kuru-sogan'], ['patates', 2000]]],
    ['Elif A.', 1, 'uygulama', 'teslim', [['cay'], ['toz-seker'], ['simit', 4]]],
    [null, 1, 'uygulama', 'teslim', [['beyaz-peynir'], ['siyah-zeytin'], ['ekmek'], ['sut']]],
    ['Can Y.', 4, 'site', 'teslim', [['camasir-deterjani'], ['kagit-havlu', 2], ['sivi-sabun']]],
    ['Zeynep T.', 3, 'uygulama', 'teslim', [
      ['tavuk-gogsu', 750], ['yogurt'], ['salatalik'], ['sivri-biber'],
      ['limon'], ['pirinc'], ['maydanoz'], ['ayran'],
    ]],
    ['Emre S.', 5, 'uygulama', 'teslim', [['zeytinyagi'], ['kirmizi-mercimek'], ['salca'], ['un']]],
    ['Deniz B.', 0, 'site', 'teslim', [['kuruyemis', 500], ['portakal-suyu'], ['biskuvi', 2], ['cikolata']]],
    [null, 4, 'site', 'teslim', [['kangal-sucuk'], ['kasar'], ['tam-bugday'], ['maden-suyu']]],
    ['Mert Ç.', 2, 'uygulama', 'teslim', [['dana-kusbasi', 1750], ['patates'], ['havuc'], ['kuru-sogan']]],
    ['Ece Ö.', 3, 'uygulama', 'iptal', [['bal'], ['tereyagi'], ['simit', 3]]],
    ['Burak G.', 5, 'site', 'yolda', [['tavuk-baget', 2000], ['ayran', 2], ['ekmek', 2]]],
    ['Selin U.', 1, 'uygulama', 'hazirlaniyor', [['tuvalet-kagidi'], ['bulasik-deterjani'], ['su', 2]]],
    ['Ozan İ.', 4, 'uygulama', 'hazirlaniyor', [['turk-kahvesi', 2], ['cikolata', 2], ['biskuvi']]],
    ['Aslı E.', 0, 'uygulama', 'yeni', [['portakal', 2000], ['muz', 1500], ['mandalina'], ['elma']]],
    ['Bora Ş.', 3, 'uygulama', 'yeni', [['aycicek-yagi'], ['makarna', 3]]],
  ];

  const urunIndeksi = new Map(urunler.map(urun => [urun.id, urun]));
  const DAKIKA = 60_000;
  const etkinDakikalar = [
    { yeni: 38, hazirlaniyor: 28, yolda: 12 },
    { yeni: 23, hazirlaniyor: 8 },
    { yeni: 16, hazirlaniyor: 5 },
    { yeni: 9 },
    { yeni: 4 },
  ];

  function siparisler(simdi = Date.now()) {
    const gunBasi = new Date(simdi).setHours(0, 0, 0, 0);
    const sabah = new Date(simdi).setHours(9, 10, 0, 0);
    // Sabah aralığı oluşmadan önce biten siparişlere 55–85 dakika öncesini ayır.
    const olcek = Math.min(1, (simdi - gunBasi) / (85 * DAKIKA));
    const dakikaOnce = dakika => simdi - Math.round(dakika * DAKIKA * olcek);
    const bitenSon = dakikaOnce(55);
    const bitenSayisi = ornekler.length - etkinDakikalar.length;
    const bitenIlk = bitenSon - sabah >= 60 * DAKIKA ? sabah : dakikaOnce(85);

    return ornekler.map(([ad, mahalleSirasi, kanal, durum, urunMiktarlari], sira) => {
      const { id: mahalleId, ad: mahalle, km } = mahalleler[mahalleSirasi];
      const benim = ad === null;
      const ornekAdres = benim ? musteri.adresler.find(adres => adres.mahalleId === mahalleId)
        : { ad: 'Ev', acikAdres: 'Örnek Sokak No ' + (sira + 1), tarif: '' };
      const adres = { ad: ornekAdres.ad, mahalle, km, acikAdres: ornekAdres.acikAdres, tarif: ornekAdres.tarif };
      const kalemler = urunMiktarlari.map(([id, miktar]) => {
        const urun = urunIndeksi.get(id);
        return kalemOlustur(urun, miktar === undefined ? urun.ilk : miktar);
      });
      const araToplam = kalemler.reduce((toplam, kalem) => toplam + kalem.tutar, 0);
      const teslimatUcreti = araToplam >= teslimat.ucretsizTutar
        ? 0
        : teslimat.kademeler.find(kademe => km <= kademe.kmUst).ucret;
      let zamanlar;
      if (sira < bitenSayisi) {
        const yeni = bitenIlk + Math.floor((bitenSon - bitenIlk) * sira / (bitenSayisi - 1));
        const sonra = dakika => yeni + Math.round(dakika * DAKIKA * olcek);
        const teslimSuresi = 25 + (sira * 13) % 21;
        zamanlar = durum === 'iptal'
          ? { yeni, iptal: sonra(10) }
          : { yeni, hazirlaniyor: sonra(5), yolda: sonra(15), teslim: sonra(teslimSuresi) };
      } else {
        zamanlar = Object.fromEntries(Object.entries(etkinDakikalar[sira - bitenSayisi])
          .map(([adim, dakika]) => [adim, dakikaOnce(dakika)]));
      }
      return {
        kod: 'UC-' + (1027 + sira), kanal, musteri: benim ? musteri.ad : ad, telefon: null,
        benim, ornek: true, adres, kalemler, araToplam, teslimatUcreti, ekUcretler: [],
        toplam: araToplam + teslimatUcreti, not: '', odeme: 'kart', durum, zamanlar,
        iptalNedeni: durum === 'iptal' ? 'Müşteri isteği' : null,
      };
    });
  }

  globalThis.MarketVeri = {
    kategoriler, urunler, oneCikanlar, mahalleler, musteri, teslimat, siparisler,
    mikroDegisimleri, kalemOlustur,
  };
}());
