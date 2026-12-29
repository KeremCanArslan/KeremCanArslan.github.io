(function () {
  'use strict';

  const kalemler = [
    { id: 'zeytin', ad: 'Zeytin' },
    { id: 'zeytinyagi', ad: 'Zeytinyağı' },
    { id: 'bal', ad: 'Bal' },
    { id: 'tereyagi', ad: 'Tereyağı' },
    { id: 'sut-urunleri', ad: 'Süt ürünleri' },
  ];

  const bayiler = [
    { id: 'kadikoy', ad: 'Kadıköy Bayisi', sehir: 'İstanbul', haftalikIs: 0, aliciKm: 1.4 },
    { id: 'uskudar', ad: 'Üsküdar Bayisi', sehir: 'İstanbul', haftalikIs: 0, aliciKm: 3.8 },
    { id: 'atasehir', ad: 'Ataşehir Bayisi', sehir: 'İstanbul', haftalikIs: 0, aliciKm: 5.1 },
    { id: 'besiktas', ad: 'Beşiktaş Bayisi', sehir: 'İstanbul', haftalikIs: 0, aliciKm: 6.7 },
    { id: 'nilufer', ad: 'Nilüfer Bayisi', sehir: 'Bursa', haftalikIs: 9 },
    { id: 'gorukle', ad: 'Görükle Bayisi', sehir: 'Bursa', haftalikIs: 4 },
    { id: 'osmangazi', ad: 'Osmangazi Bayisi', sehir: 'Bursa', haftalikIs: 12 },
    { id: 'mudanya', ad: 'Mudanya Bayisi', sehir: 'Bursa', haftalikIs: 1 },
    { id: 'edremit', ad: 'Edremit Bayisi', sehir: 'Balıkesir', haftalikIs: 7 },
    { id: 'burhaniye', ad: 'Burhaniye Bayisi', sehir: 'Balıkesir', haftalikIs: 3 },
    { id: 'ayvalik', ad: 'Ayvalık Bayisi', sehir: 'Balıkesir', haftalikIs: 2 },
    { id: 'milas', ad: 'Milas Bayisi', sehir: 'Muğla', haftalikIs: 5 },
    { id: 'bodrum', ad: 'Bodrum Bayisi', sehir: 'Muğla', haftalikIs: 11 },
    { id: 'yatagan', ad: 'Yatağan Bayisi', sehir: 'Muğla', haftalikIs: 6 },
  ].map(bayi => ({ ...bayi, saat: '09.00–20.00' }));

  const saticilar = [
    { id: 'mehmet', ad: 'Mehmet K.', sehir: 'Bursa', bayiler: [
      { bayiId: 'nilufer', km: 3.2 }, { bayiId: 'gorukle', km: 4.1 },
      { bayiId: 'osmangazi', km: 7.6 }, { bayiId: 'mudanya', km: 21 },
    ] },
    { id: 'ayse', ad: 'Ayşe T.', sehir: 'Balıkesir', bayiler: [
      { bayiId: 'edremit', km: 2.4 }, { bayiId: 'burhaniye', km: 8.9 }, { bayiId: 'ayvalik', km: 38 },
    ] },
    { id: 'hasan', ad: 'Hasan D.', sehir: 'Muğla', bayiler: [
      { bayiId: 'milas', km: 5.5 }, { bayiId: 'yatagan', km: 9.3 }, { bayiId: 'bodrum', km: 46 },
    ] },
  ];

  const alicilar = [
    { id: 'elif', ad: 'Elif Y.', ben: true },
    { id: 'selin', ad: 'Selin A.' },
    { id: 'can', ad: 'Can B.' },
  ];

  const urunler = [
    { id: 'zeytinyagi', ad: 'Sızma zeytinyağı', kalem: 'zeytinyagi', saticiId: 'ayse', miktar: '1 L', fiyat: 390, stok: 15,
      aciklama: 'Şişede sızma zeytinyağı. Kapağı kapalı olarak serin ve karanlık bir yerde saklayın.' },
    { id: 'beyaz-peynir', ad: 'Beyaz peynir', kalem: 'sut-urunleri', saticiId: 'mehmet', miktar: '1 kg', fiyat: 420, stok: 14,
      aciklama: 'Salamurada bekletilmiş beyaz peynir. Buzdolabında kendi salamurasında saklayın.' },
    { id: 'cicek-bali', ad: 'Çiçek balı', kalem: 'bal', saticiId: 'hasan', miktar: '850 g', fiyat: 480, stok: 12,
      aciklama: 'Kavanozda süzme çiçek balı. Kapağı kapalı şekilde serin ve kuru yerde saklayın.' },
    { id: 'yesil-zeytin', ad: 'Yeşil zeytin', kalem: 'zeytin', saticiId: 'ayse', miktar: '1 kg', fiyat: 260, stok: 20,
      aciklama: 'Salamurada bütün yeşil zeytin. Açıldıktan sonra buzdolabında salamurasıyla saklayın.' },
    { id: 'tereyagi', ad: 'Tereyağı', kalem: 'tereyagi', saticiId: 'ayse', miktar: '500 g', fiyat: 340, stok: 9,
      aciklama: 'Blok hâlinde tuzsuz tereyağı. Buzdolabında ambalajı kapalı saklayın.' },
    { id: 'eski-kasar', ad: 'Eski kaşar', kalem: 'sut-urunleri', saticiId: 'mehmet', miktar: '1 kg', fiyat: 680, stok: 8,
      aciklama: 'Olgunlaştırılmış, sert dokulu kaşar. Buzdolabında sarılı olarak saklayın.' },
    { id: 'siyah-zeytin', ad: 'Siyah zeytin', kalem: 'zeytin', saticiId: 'hasan', miktar: '1 kg', fiyat: 280, stok: 18,
      aciklama: 'Bütün siyah zeytin. Açıldıktan sonra buzdolabında kapalı kapta saklayın.' },
    { id: 'zeytinyagi-teneke', ad: 'Zeytinyağı, teneke', kalem: 'zeytinyagi', saticiId: 'hasan', miktar: '5 L', fiyat: 1750, stok: 6,
      aciklama: 'Beş litrelik tenekede zeytinyağı. Kapağı kapalı olarak ısı ve ışıktan uzak tutun.' },
    { id: 'petek-bal', ad: 'Petek bal', kalem: 'bal', saticiId: 'hasan', miktar: '1 kg', fiyat: 640, stok: 5,
      aciklama: 'Dilimlenmiş petek bal. Kapalı kabında, güneş görmeyen serin bir yerde saklayın.' },
    { id: 'suzme-yogurt', ad: 'Süzme yoğurt', kalem: 'sut-urunleri', saticiId: 'mehmet', miktar: '1 kg', fiyat: 185, stok: 10,
      aciklama: 'Suyu süzülmüş, koyu kıvamlı yoğurt. Buzdolabında kapağı kapalı saklayın.' },
    { id: 'orgu-peyniri', ad: 'Örgü peyniri', kalem: 'sut-urunleri', saticiId: 'ayse', miktar: '500 g', fiyat: 290, stok: 11,
      aciklama: 'Örgü biçiminde, lifli dokulu peynir. Buzdolabında kapalı kapta saklayın.' },
    { id: 'sut', ad: 'Günlük süt', kalem: 'sut-urunleri', saticiId: 'mehmet', miktar: '1 L', fiyat: 55, stok: 24,
      aciklama: 'Bir litrelik şişede süt. Buzdolabında kapağı kapalı saklayın.' },
  ].map(urun => ({ ...urun, gorsel: `img/urun/${urun.id}.webp` }));

  function ornekSiparisler(simdi) {
    const tarih = new Date(simdi);
    const yil = tarih.getFullYear();
    const ay = tarih.getMonth();
    const gun = tarih.getDate();
    const yerelZaman = ([once, saat, dakika]) => new Date(yil, ay, gun - once, saat, dakika).getTime();
    const ornekler = [
      { kod: 'BA-2107', aliciId: 'elif', urunId: 'cicek-bali', adet: 1, durum: 'teslim-edildi', secilen: 'milas',
        zamanlar: [[5, 10, 13], [5, 10, 28], [5, 13, 42], [5, 16, 17], [4, 10, 26], [4, 14, 53]], odeme: [5, 13, 46] },
      { kod: 'BA-2984', aliciId: 'can', urunId: 'beyaz-peynir', adet: 1, durum: 'teslim-edildi', secilen: 'gorukle',
        zamanlar: [[3, 9, 47], [3, 10, 6], [3, 12, 23], [3, 15, 48], [2, 10, 12], [2, 17, 39]], odeme: [3, 13, 14] },
      { kod: 'BA-3364', aliciId: 'selin', urunId: 'tereyagi', adet: 2, durum: 'alici-bayisinde', secilen: 'burhaniye',
        zamanlar: [[2, 11, 19], [2, 11, 34], [2, 14, 57], [2, 18, 8], [1, 10, 44]], odeme: [2, 15, 1] },
      { kod: 'BA-3518', aliciId: 'can', urunId: 'suzme-yogurt', adet: 1, durum: 'yolda', secilen: 'gorukle',
        zamanlar: [[1, 12, 11], [1, 12, 29], [1, 15, 46], [1, 17, 10]], odeme: [1, 15, 50] },
      { kod: 'BA-3590', aliciId: 'selin', urunId: 'eski-kasar', adet: 1, durum: 'saticida', secilen: 'gorukle',
        zamanlar: [[1, 16, 20], [1, 16, 35]] },
    ];

    return ornekler.map(({ kod, aliciId, urunId, adet, durum, secilen, zamanlar, odeme }) => {
      const { ad: urunAd, saticiId, kalem, miktar, gorsel, fiyat } = urunler.find(urun => urun.id === urunId);
      const aliciBayisiId = 'kadikoy';
      const adaylar = saticilar.find(satici => satici.id === saticiId).bayiler
        .map(({ bayiId, km }) => ({ bayiId, km, is: bayiler.find(bayi => bayi.id === bayiId).haftalikIs, yakin: km <= 10 }))
        .sort((sol, sag) => sol.km - sag.km);
      const olaylar = [
        { olay: 'siparis-olusturuldu' },
        { olay: 'dekont-yuklendi' },
        { olay: 'teslim-aldi', bayiId: secilen },
        { olay: 'teslim-etti', bayiId: secilen },
        { olay: 'teslim-aldi', bayiId: aliciBayisiId },
        { olay: 'teslim-etti', bayiId: aliciBayisiId },
      ].slice(0, zamanlar.length).map((olay, sira) => ({ ...olay, zaman: yerelZaman(zamanlar[sira]) }));
      const paraAlindi = odeme ? yerelZaman(odeme) : null;
      if (odeme) {
        olaylar.splice(3, 0, { olay: 'incelendi', bayiId: secilen, zaman: olaylar[2].zaman + 2 * 60_000 },
          { olay: 'para-alindi', zaman: paraAlindi });
      }

      return {
        kod, aliciId, urunId, saticiId, urunAd, kalem, miktar, gorsel, fiyat, adet, tutar: fiyat * adet,
        durum, aliciBayisiId, saticiBayisiId: secilen, atama: { adaylar, secilen },
        dekont: { ad: `${kod}-dekont`, onizleme: null }, paraAlindi, olaylar, ornek: true,
      };
    });
  }

  globalThis.BayiVeri = { kalemler, bayiler, saticilar, alicilar, urunler, ornekSiparisler };
})();
