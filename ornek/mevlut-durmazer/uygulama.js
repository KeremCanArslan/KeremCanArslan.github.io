(function () {
  'use strict';

  var EN = {
    atla: 'Skip to content',
    unvan: 'Real Estate Consultant',
    anaMenu: 'Main menu', altMenu: 'Footer menu', dil: 'Language',
    menuAc: 'Open menu', menuKapat: 'Close menu',
    mHizmetler: 'Services', mBolgeler: 'Regions', mBlog: 'Blog', mBen: 'About me',
    mAna: 'Home', mHakkimda: 'About', mPortfoy: 'Listings', basarilar: 'Achievements', basariBas: 'My achievements in recent years',
    telefon: 'Phone',
    telefonMetin: 'On the live site this button will call you directly. The number above is a placeholder for now.',
    iletisim: 'Contact',
    magaza: 'Our sahibinden store',
    anaBaslik: 'Mevlüt Durmazer | Real Estate Consultant, Istanbul',
    kimBaslik: 'About me | Mevlüt Durmazer',
    aciklama: 'Mevlüt Durmazer, residential and commercial property specialist. Property for sale, for rent and business transfers.',
    girisEtiket: 'RESIDENTIAL AND COMMERCIAL REAL ESTATE CONSULTANT',
    girisUnvan1: 'Residential and Commercial', girisUnvan2: 'Real Estate Consultant',
    girisOfis: 'Our office',
    girisYil: '2015 – Present', girisPortfoy: 'View My Listings', girisIletisim: 'Get in Touch',
    seritKonut: 'Residential', seritSatis: 'Sales and Lettings', seritTicari: 'Commercial Property',
    seritOfis: 'Offices and Towers', seritDanismanlik: 'Consultancy',
    seritYatirim: 'Investment Advice', seritAnaliz: 'Valuation and Analysis',
    girisTanitim: 'We offer property owners professional marketing and consultancy for sales and lettings, matching the right property with the right buyer or tenant.',
    secimBaslik: 'How can we help with your property transaction?',
    secYaz: 'Tap to message me',
    s1a: 'I want to sell my property', s1b: 'Sales consultancy and valuation',
    s2a: 'I want to let my property', s2b: 'The right tenant and professional marketing',
    s3a: 'I want to transfer my business', s3b: 'Consultancy for business and commercial transfers',
    s4a: 'I am looking for a property to buy', s4b: 'I need a property that suits me',
    s5a: 'I am looking for a property to rent', s5b: 'I want to rent a home or business premises',
    s6a: 'I am looking for a business to take over', s6b: 'I need a business I can take over',
    s7a: 'I want to invest from abroad', s7b: 'Buying and consultancy in Türkiye',
    arayisiAnlat: 'Tell me what you need',
    deger: 'Free valuation',
    ilanBas: 'Featured listings', ilanNot: 'All of our office’s listings are in the sahibinden store.',
    t1: 'Mansion for sale', t2: 'Building for sale', t3: 'Apartment for sale', t4: 'Apartment for sale', t5: 'Land for sale',
    f1: 'TRY 25,000,000', b1: 'Historic building in Fatih: 225 m² usable area, garden, 3 shops', y1: 'Fatih, Istanbul',
    f2: 'TRY 21,000,000', b2: 'Entire corner building for sale in Fatih: basement and 3 floors', y2: 'Fatih, Istanbul',
    f3: 'TRY 13,000,000', b3: '3+1 apartment for sale in a 119-unit development in Piyalepaşa, Beyoğlu', y3: 'Beyoğlu, Istanbul',
    f4: 'TRY 6,950,000', b4: 'Corner 3+1 apartment for sale, open on three sides, full view', y4: 'Fatih, Istanbul',
    f5: 'TRY 6,500,000', b5: '16,068 m² field for sale in a prime location in Hayrabolu, Tekirdağ', y5: 'Hayrabolu, Tekirdağ',
    gor: 'View on sahibinden', tumIlan: 'All our office listings on sahibinden',
    h1a: 'Residential', h1b: 'Sale and rental of apartments, residences and villas.',
    h2b: 'Stores, shops, offices, office towers, hotels and warehouses.',
    h3b: 'Handover of running businesses and commercial premises.',
    h4b: 'Valuation and sale.',
    h5a: 'Developers and landowners', h5b: 'Bringing landowners and construction firms together for a project.',
    r1a: 'Istanbul', r1b: 'All districts of Istanbul, above all Beyoğlu, Şişli, Beşiktaş and Fatih.',
    r2a: 'Türkiye', r2b: 'Your Professional Solution Partner for Property in Every Region of Türkiye.',
    r3a: 'Northern Cyprus', r3b: 'Property and Investment Opportunities in Northern Cyprus',
    r4a: 'Greece', r4b: 'Property Investment and the Golden Visa in Greece',
    haritaBaslik: 'Google map',
    haritaBaglanti: 'Loading the map. If it does not appear, check your connection.',
    iletisimWa: 'One tap on the live site',
    iletisimTelefonEposta: 'Phone and email',
    iletisimTelefonEpostaNot: 'Shown here on the live site',
    iletisimOfis: 'Century 21 Forever. Gümüşsuyu Mah. Mete Cad. Süren Apt. No:\u00a08 D:\u00a03, Beyoğlu, Istanbul',
    bantBas: 'Find out what your property is worth, free of charge',
    bantAlt: 'Send the address, the size and a few photos on WhatsApp.',
    bolgeFoto1: 'The Bosphorus and the historic peninsula of Istanbul at sunset',
    bolgeFoto2: 'A coastal town of stone houses at sunset',
    bolgeFoto3: 'Kyrenia old harbour, its castle and the Five Finger Mountains at sunset',
    bolgeFoto4: 'A Greek island of white houses at sunset',
    bantDugme: 'Request a valuation on WhatsApp',
    blogBas: 'Blog', blogNot: 'You will add the articles yourself; the three titles below are samples.',
    ornek: 'Sample post', oku: 'Read',
    z1: 'Three things to check first when buying a shop',
    z2: 'Documents to prepare before letting a property',
    z3: 'Buying a home in Greece: where to start',
    yaziDevam: 'You will add the rest of the article.',
    baskaYazi: 'Other articles',
    hakUnvan: 'Residential and commercial property specialist',
    hakMetin: 'I handle sales, rentals and transfers of residential and commercial property. My office is in Istanbul. I also work across Türkiye, in Northern Cyprus and in Greece.',
    k1a: 'Specialism', k1b: 'Residential and commercial property', k2a: 'Office', ofisKisa: 'Century 21 Forever, Gümüşsuyu, Istanbul', k3a: 'I work in', k3b: 'Türkiye, Northern Cyprus, Greece', basari: 'Award',
    belgelerBag: 'About and credentials',
    kimBaslangic: 'Year our office opened', kimOfisAdi: 'Our office as', kimKatilma: 'Year I joined the office',
    ornekEtiket: 'Sample', kimHikaye: 'I hold a bachelor’s degree in business administration and an associate degree in justice. I started my working life running a PTT (Turkish Post) agency and spent many years in trade. I joined the CENTURY 21 Forever office in 2022. Our office has been serving clients since 2007, as RE/MAX until 2015 and as CENTURY 21 since then.',
    isletme: 'Business Administration', lisans: 'Bachelor’s degree',
    adalet: 'Justice', onLisans: 'Associate degree',
    odullerim: 'My awards',
    odulIslem: 'Second in number of transactions', odulCiro: 'Second in turnover',
    odulFoto2025: 'Award for second place in number of transactions, 2025, Mevlüt Durmazer',
    odulFoto2024: 'Awards for second place in number of transactions and in turnover, 2024, Mevlüt Durmazer',
    belgeler: 'My certificates',
    belgelerNot: 'The three frames below are samples. Once you send your certificates, yours will appear here.',
    belgeYetki: 'Licence', belgeMeslek: 'Professional qualification', belgeEgitim: 'Training certificate',
    sertifikalar: 'Training and professional certificates',
    powerStart: 'Real estate consultancy and professional sales training',
    degerlemeEgitim: 'Property Valuation Training',
    degerlemeAciklama: 'Property price analysis and valuation',
    acpEgitim: 'Accredited commercial real estate professional training',
    saatEgitim: '120-Hour Real Estate Training',
    saatAciklama: 'Vocational training in real estate consultancy',
    mykSeviye: 'MYK Level 5',
    mykEgitim: 'Responsible Real Estate Consultant vocational qualification training and certificate',
    sertifikaNot: 'I hold certificates for all of the training listed above.',
    uyelikler: 'Professional memberships and representation',
    tugemUyelik: 'Member of Tüm Girişimci Emlak Müşavirleri Derneği, an association of real estate consultants',
    networkTemsil: 'Beyoğlu Representative',
    egitimler: 'Events I have attended',
    etkinlikAgustos: 'Golden Day, August', etkinlikCeyrek: 'Golden Day, third quarter',
    etkinlikFon: 'Fund launch for real estate professionals, Istanbul', etkinlikFonTarih: '27 May 2025',
    demo: 'Demo design',
    gizlilik: 'Privacy',
    gizlilikMetin: 'The privacy notice will be written with your details when the site is set up and shown here.',
    degerMetin: 'On the live site this button opens your WhatsApp directly. The visitor’s message is ready to send:',
    degerMesaj: 'Hello, I would like a free valuation for my property.',
    whatsApp: 'WhatsApp', waYaz: 'Message on WhatsApp', waMesaj: 'Hello Mr Durmazer, I am writing from your website.',
    mulkunTuru: 'Property type', turTicari: 'Commercial', turArsa: 'Land', turDevir: 'Business transfer',
    talepYer: 'Location', talepDigerIl: 'Elsewhere in Türkiye',
    kisaNot: 'Short note', sahipIpucu: 'District, size, asking price', arayisIpucu: 'District, rooms, budget',
    talepSelam: 'Hello Mr Durmazer,',
    talepSat: 'I want to sell my property.', talepKirala: 'I want to let my property.',
    talepDevir: 'I want to transfer my business.', talepAl: 'I want to buy a property.',
    talepKiralik: 'I want to rent a property.', talepDevral: 'I am looking for a business to take over.',
    talepYatirim: 'I want to invest from abroad.',
    notEtiket: 'Note', waGonder: 'Send on WhatsApp',
    talepOnay: 'On the live site this message will reach your WhatsApp directly.',
    sayfalar: "Pages",
    hizmetBas: "Services",
    bolgeBas: "Regions",
    yetkiNot: "Licence no: shown here once you send your certificate",
    dogrula: "Where to verify the certificates",
    ttbs: "Ministry of Trade, Real Estate Trade Information System",
    meslekKisa: "Professional qualification",
    myk: "Vocational Qualifications Authority",
    bolgeyeBak: "View region",
    h6a: "Valuation and marketing",
    h6b: "Market research, accurate pricing and portfolio management.",
    yurtdisi: "Buying or renting from abroad",
    yurtdisiGiris: "For clients abroad I handle property purchase, citizenship and residence procedures, and notarised lease agreements.",
    yurtdisiAlim: "Property purchase",
    yurtdisiVatandaslik: "Citizenship procedures",
    yurtdisiIkamet: "Residence permit",
    yurtdisiKira: "Notarised lease agreement",
    yorumlar: 'Reviews',
    yorum1: "For about nine months we had been unable to let our commercial property in Ziverbey, Kadıköy. Thanks to Mevlüt Bey’s professional approach and the right marketing strategy, we let it in just two weeks. We thank him for his attention, dedication and successful work throughout, and recommend him for property advice with complete confidence.",
    yorumUnvan1: "Commercial property investor",
    yorum2: "We had long been unable to complete the sale of our property in Beyoğlu. Thanks to Mevlüt Bey’s professional approach, accurate pricing and effective marketing, we completed the sale in just 45 days. We thank him for his attention, trust and dedication at every stage, and recommend him to anyone who wants to sell at the right time and at the right price.",
    yorumUnvan2: "Property owner",
    yorumlarMetin: 'More of my reviews are on Google Maps',
    yorumlarBag: 'My Google Maps reviews',
    sorular: "Frequently asked questions",
    sorularNot: "You will approve the final wording of the answers.",
    soru1: "Is the valuation paid?",
    cevap1: "No, it is free. Just send the address, the size and a few photos on WhatsApp.",
    soru2: "How is the service fee set?",
    cevap2: "In advance, in a written contract. It cannot exceed the cap set by the Regulation on Real Estate Trade.",
    soru3: "How can I verify your licence?",
    cevap3: "Through the Ministry of Trade’s real estate trade information system. My licence number will be shown on the About me page.",
    soru4: "Do you also handle business transfers?",
    cevap4: "Yes. I handle the transfer of running businesses and commercial premises.",
    soru5: "Can foreigners buy property in Türkiye?",
    cevap5: "Citizens of many countries can; the conditions depend on the country and the location of the property. I help with the purchase, residence permit and citizenship procedures.",
    soru6: "Do you also look for property in Northern Cyprus and Greece?",
    cevap6: "Yes. Write the area and your budget, and we will go through the investment options.",
    calismaSaat: "Working hours",
    calismaSaatNot: "Weekdays 09:30–18:30",
    calismaSaatPersembe: "Thursdays until 18:00",
    calismaSaatHaftaSonu: "Saturday 09:30–17:30, closed\u00a0on\u00a0Sunday",
    haritaDis: "Open in Google Maps",
    mesajBas: "Leave a message",
    mesajAd: "Your name",
    mesajAdHata: "Enter your name.",
    mesajKonu: "Subject",
    mesajDiger: "Another subject",
    mesajDonus: "How can I reach you?",
    mesajDonusHata: "Enter your phone number or email.",
    mesajGizlilik: "I use your details only to get back to you.",
    mesajMetin: "Your message",
    mesajMetinHata: "Enter your message.",
    mesajGonder: "Send",
    mesajDurum: "Your message is ready. On the live site it will go straight to Mr Durmazer.",
    var: "Yes",
    ilanSor: "Ask about this listing",
    ilanKunye: "Listing details",
    ilanNo: "Listing no",
    ilanTur: "Type",
    ilanKonum: "Location",
    ilanFiyat: "Price",
    yaklasik: "Approximate location",
    baskaIlan: "Other listings",
    oda: "Rooms",
    brut: "Gross",
    net: "Net",
    arazi: "Land",
    katSayisi: "Floors",
    binaYasi: "Building age",
    isitma: "Heating",
    klima: "Air conditioning",
    kullanim: "Occupancy",
    bos: "Vacant",
    tapu: "Title deed",
    mustakil: "Sole title",
    dukkan: "Shops",
    bahce: "Garden",
    alan: "Area",
    herKat: "Each floor",
    kat: "Floor",
    dogalgaz: "Natural gas (combi boiler)",
    yas31: "31 or older",
    balkon: "Balcony",
    asansor: "Lift",
    otopark: "Parking",
    otoparkIkisi: "Open and covered",
    insaat: "Construction",
    yapimda: "In progress",
    teslim: "Handover",
    teslimTarihi: "1 May 2027",
    arsaTapulu: "Land title",
    katIrtifakli: "Construction servitude",
    tarlaAlani: "16,068\u00a0m²",
    imar: "Zoning",
    tarla: "Field",
    adaParsel: "Block / parcel",
    tarlaParsel: "213 / 224 and 225",
    ilanOrnek: 'The listing’s own photos will replace this drawing.',
    ilanMesaj: "Hello Mr Durmazer, I am writing about this listing on your website:",
    bolgeGiris1: "My office is in Istanbul. All districts of Istanbul, above all Beyoğlu, Şişli, Beşiktaş and Fatih.",
    bolgeIsler: "What I do here",
    istanbulKonut: "Sale and rental of apartments, residences and villas",
    istanbulTicari: "Stores, shops, offices, office towers, hotels and warehouses",
    h3a: "Business transfer",
    h4a: "Land",
    bolgeOrnek: "Your listings and your notes on this region will appear here.",
    bolgeHarita: "Region map",
    baskaBolge: "Other regions",
    bolgeGiris2: "We provide professional consultancy across Türkiye for the sale, letting and transfer of homes, commercial property, land and investment property. From positioning a property at the right value and building its marketing strategy to finding suitable buyers and tenants and managing the transaction, we are by your side at every stage with a reliable, solution-focused service.",
    turkiyeKonut: "Home sales and rentals",
    h2a: "Commercial property",
    turkiyeProje: "Bringing developers and landowners together",
    bolgeGiris3: "Explore homes, villas, residences and commercial property for sale in Northern Cyprus. We offer professional consultancy to help you assess the property options that suit your living and investment goals.",
    yatirimDanismanligi: "Investment advice",
    alimSatim: "Buying and selling",
    mulkYonetimi: "Property management",
    bolgeGiris4: "Explore homes, commercial property and investment property for sale in Greece. Consider suitable investment options under the Golden Visa programme, which grants residence in Europe through property investment. We are by your side with professional consultancy as you choose a property and invest.",
    yaziGiris1: 'Foot traffic on the street, the width of the shop front and the use stated on the title deed. All three affect both rent and resale.',
    yaziGiris2: 'Title deed details, an inventory list and photos of the property at handover. If they are ready before the contract, handover is quick.',
    yaziGiris3: 'First the budget and the area, then a check of the title record. A short list before you travel saves time.',
    tamam: 'OK', kapat: 'Close'
  };

  var ILAN = {
    1: { dis: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-fatih-te-225-m2-kullanim-alani-bahceli-3-dukkanli-tarihi-yapi-1357737638/detay', yer: 'Fatih, İstanbul', yakinlik: 13 },
    2: { dis: 'https://www.sahibinden.com/ilan/emlak-bina-satilik-fatih-te-bodrum-plus-3-kat-kose-parsel-satilik-komple-bina-1329861106/detay', yer: 'Cibali, Fatih, İstanbul', yakinlik: 15 },
    3: { dis: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-beyoglu-piyalepasa-mah-119-daireli-projede-satilik-3-plus1-daire-1357176936/detay', yer: 'Piyalepaşa, Beyoğlu, İstanbul', yakinlik: 14 },
    4: { dis: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-kose-konum-3-cephesi-acik-full-manzarali-satilik-3-plus1-1320590672/detay', yer: 'Cibali Mahallesi, Fatih, İstanbul', yakinlik: 15 },
    5: { dis: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-tekirdag-hayrabolu-da-mukemmel-konumda-satilik-16.068-m2-tarla-1354829775/detay', yer: 'Şalgamlı, Hayrabolu, Tekirdağ', yakinlik: 12 }
  };

  var kok = document.documentElement;
  var hepsi = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var bul = function (id) { return document.getElementById(id); };
  var sorgu = new URLSearchParams(location.search);
  var ilanBaslik = bul('detay-ilan-bas');
  var bolgeBaslik = bul('detay-bolge-bas');
  var yaziIcerikleri = hepsi('[data-yazi-icerik]');
  var yaziBaslik;
  var ilanHaritasi;
  var seciliBolge = 'istanbul';

  function metniAl(hedef, kaynak) {
    hedef.dataset.i = kaynak.dataset.i;
    hedef.textContent = kaynak.textContent;
  }

  function listeyeDon(hedef) {
    location.replace('index.html' + (sorgu.get('lang') === 'en' ? '?lang=en' : '') + '#' + hedef);
  }

  if (ilanBaslik) {
    var ilanNo = sorgu.get('ilan');
    if (!Object.prototype.hasOwnProperty.call(ILAN, ilanNo)) {
      listeyeDon('ilanlar');
      return;
    }
    var ilan = ILAN[ilanNo];
    ilanHaritasi = ilan;
    hepsi('[data-ilan-satir]').forEach(function (satir) {
      satir.hidden = satir.dataset.ilanSatir === ilanNo;
      if (!satir.hidden) return;
      var bilgi = satir.querySelectorAll('[data-i]');
      metniAl(bul('ilan-fiyat'), bilgi[0]);
      metniAl(bul('kunye-fiyat'), bilgi[0]);
      metniAl(ilanBaslik, bilgi[1]);
      metniAl(bul('ilan-yer'), bilgi[2]);
      metniAl(bul('kunye-yer'), bilgi[2]);
    });
    if (ilanNo !== '1') {
      var tur = bul('ilan-tur-' + ilanNo);
      metniAl(bul('ilan-tur'), tur);
      metniAl(bul('kunye-tur'), tur);
      hepsi('[data-ek-kunye]').forEach(function (satir) { satir.remove(); });
      bul('ilan-kunye').appendChild(bul('ilan-ek-' + ilanNo).content.cloneNode(true));
    }
    bul('ilan-cizim').src = 'img/ilan-' + ilanNo + '.svg';
    bul('ilan-dis').href = ilan.dis;
    bul('ilan-no').textContent = ilan.dis.match(/-(\d+)\/detay$/)[1];
  }

  if (bolgeBaslik) {
    var bolgeSatirlari = hepsi('[data-bolge-satir]');
    var seciliSatir = bolgeSatirlari.find(function (satir) {
      return satir.dataset.bolgeSatir === sorgu.get('yer');
    });
    if (!seciliSatir) {
      listeyeDon('bolgeler');
      return;
    }
    seciliBolge = seciliSatir.dataset.bolgeSatir;
    bolgeSatirlari.forEach(function (satir) { satir.hidden = satir === seciliSatir; });
    if (seciliBolge !== 'istanbul') {
      var bolgeIcerik = bul('bolge-' + seciliBolge).content.cloneNode(true);
      metniAl(bolgeBaslik, seciliSatir.querySelector('a'));
      document.querySelector('.bolge-giris').replaceWith(bolgeIcerik.querySelector('.bolge-giris'));
      bul('bolge-isler').replaceChildren(...bolgeIcerik.querySelector('ul').children);
      document.querySelector('.bolge-gorsel').replaceWith(bolgeIcerik.querySelector('.bolge-gorsel'));
      var bolgeIlanlari = hepsi('[data-ilan-bolge]').filter(function (satir) {
        satir.hidden = satir.dataset.ilanBolge !== seciliBolge;
        return !satir.hidden;
      });
      bul('bolge-ilanlar').hidden = !bolgeIlanlari.length;
      bul('bolge-ornek').hidden = Boolean(bolgeIlanlari.length);
    }
  }

  if (yaziIcerikleri.length) {
    var yaziNo = sorgu.get('yazi');
    var seciliYazi = yaziIcerikleri.find(function (yazi) {
      return yazi.dataset.yaziIcerik === yaziNo;
    });
    if (!seciliYazi) {
      listeyeDon('blog');
      return;
    }
    yaziBaslik = seciliYazi.querySelector('h1');
    yaziIcerikleri.forEach(function (yazi) {
      if (yazi !== seciliYazi) yazi.remove();
    });
    hepsi('[data-yazi-satir]').forEach(function (satir) {
      satir.hidden = satir.dataset.yaziSatir === yaziNo;
    });
  }

  /* Dil: Türkçe metin HTML'den okunur, İngilizcesi yukarıdaki sözlükten gelir */
  var metinler = hepsi('[data-i]').map(function (el) { return { el: el, ad: el.dataset.i, tr: el.textContent }; });
  var ceviriNitelikleri = { 'data-i-aria': 'aria-label', 'data-i-placeholder': 'placeholder', 'data-i-title': 'title', 'data-i-content': 'content', 'data-i-alt': 'alt' };
  var etiketler = [];
  Object.keys(ceviriNitelikleri).forEach(function (veri) {
    var nitelik = ceviriNitelikleri[veri];
    hepsi('[' + veri + ']').forEach(function (el) {
      etiketler.push({ el: el, nitelik: nitelik, ad: el.getAttribute(veri), tr: el.getAttribute(nitelik) });
    });
  });
  var sayfaBaglari = hepsi('[data-sayfa]').map(function (el) {
    return { el: el, yol: el.getAttribute('href') };
  });
  var dil = 'tr';
  var dilDegistir = bul('dil-degistir');
  var waMesaj = bul('p-wa').querySelector('blockquote');
  var waVarsayilan = waMesaj.textContent;

  var waDaire = document.querySelector('.wa-daire');
  var waEngeller = hepsi('.giris-sonrasi .dugme, .detay-giris .dugme, .bolge-manset .dugme, #mesaj-form [type="submit"]');

  function waDaireyiGuncelle() {
    if (!waDaire || !waEngeller.length) return;
    var daire = waDaire.getBoundingClientRect();
    var kesisti = waEngeller.some(function (el) {
      var kutu = el.getBoundingClientRect();
      return kutu.width > 0 && kutu.height > 0 &&
        daire.left < kutu.right && daire.right > kutu.left &&
        daire.top < kutu.bottom && daire.bottom > kutu.top;
    });
    waDaire.classList.toggle('cekil', kesisti);
  }

  if (waDaire && waEngeller.length) {
    window.addEventListener('scroll', waDaireyiGuncelle, { passive: true });
    window.addEventListener('resize', waDaireyiGuncelle);
    if (document.fonts) document.fonts.ready.then(waDaireyiGuncelle);
    var form = bul('mesaj-form');
    if (form && 'ResizeObserver' in window) new ResizeObserver(waDaireyiGuncelle).observe(form);
  }

  function dilUygula(yeni) {
    dil = yeni === 'en' ? 'en' : 'tr';
    var en = dil === 'en';
    kok.lang = dil;
    metinler.forEach(function (m) { m.el.textContent = en ? EN[m.ad] : m.tr; });
    etiketler.forEach(function (m) { m.el.setAttribute(m.nitelik, en ? EN[m.ad] : m.tr); });
    sayfaBaglari.forEach(function (a) {
      if (a.yol.charAt(0) === '#') return;
      var ayirac = a.yol.split('#')[0].includes('?') ? '&' : '?';
      a.el.setAttribute('href', en ? a.yol.replace(/#|$/, ayirac + 'lang=en$&') : a.yol);
    });
    hepsi('[data-dil]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.dil === dil)); });
    if (dilDegistir) {
      dilDegistir.querySelector('[lang="en"]').hidden = en;
      dilDegistir.querySelector('[lang="tr"]').hidden = !en;
    }
    var detayBaslik = ilanBaslik || bolgeBaslik || yaziBaslik;
    if (detayBaslik) {
      document.title = detayBaslik.textContent + ' | Mevlüt Durmazer';
      bul('detay-og-baslik').content = document.title;
    }
    waDaireyiGuncelle();
  }

  function kayitliDil() {
    var adres = sorgu.get('lang');
    if (adres === 'tr' || adres === 'en') return adres;
    try { return localStorage.getItem('dil'); } catch (e) { return null; }
  }

  function dilSec(yeni) {
    if (acikPencere || geriAliniyor) return;
    dilUygula(yeni);
    haritayiGuncelle();
    try { localStorage.setItem('dil', dil); } catch (e) { /* gizli pencere */ }
    try {
      var u = new URL(location.href);
      if (dil === 'en') u.searchParams.set('lang', dil);
      else u.searchParams.delete('lang');
      history.replaceState(null, '', u);
    } catch (e) { /* file:// */ }
  }

  hepsi('[data-dil]').forEach(function (b) {
    b.addEventListener('click', function () { dilSec(b.dataset.dil); });
  });
  if (dilDegistir) dilDegistir.addEventListener('click', function () {
    var ust = dilDegistir.getBoundingClientRect().top;
    dilSec(dil === 'en' ? 'tr' : 'en');
    window.scrollBy({ top: dilDegistir.getBoundingClientRect().top - ust, behavior: 'instant' });
  });
  dilUygula(kayitliDil());

  /* Pencereler ve telefon menüsü */
  var cubuk = bul('cubuk');
  var girisDugme = document.querySelector('.giris-dugme');
  var ilkEylem = document.querySelector('main .dugme');
  var ilkDugmeGrubu = girisDugme || (ilkEylem && (ilkEylem.closest('.hak-dugme') || ilkEylem));
  var ilkGrupYukarida = false;
  var cubukGizleyenler = new Set();
  var acan = null;
  var acikPencere = null;
  var acilisZamani = 0;
  function yeniAcildi() { return Date.now() - acilisZamani < 400; }
  var pencereKaydi = false;
  var geriAliniyor = false;
  var tekrarKaydir = null;

  function pencereKaydiniTemizle() {
    try {
      if (history.state && history.state.pencere) history.replaceState(null, '');
    } catch (e) { /* file:// veya geçmiş kullanılamıyor */ }
  }

  pencereKaydiniTemizle();

  window.addEventListener('popstate', function () {
    if (geriAliniyor) {
      geriAliniyor = false;
      ayniBolumeKaydir();
      return;
    }
    if (acikPencere) {
      pencereKaydi = false;
      if (acikPencere.hasAttribute('open')) kapat(acikPencere);
    } else {
      pencereKaydiniTemizle();
    }
  });

  function ayniBolumeKaydir() {
    if (!tekrarKaydir) return;
    var hedef = tekrarKaydir;
    tekrarKaydir = null;
    requestAnimationFrame(function () { hedef.scrollIntoView(); });
  }

  function degerlemeTazele() {
    var acik = ilkGrupYukarida && !cubukGizleyenler.size && !document.querySelector('dialog[open]');
    if (cubuk) {
      cubuk.classList.toggle('acik', acik);
      cubuk.inert = !acik;
    }
  }

  function ac(pencere, dugme) {
    acan = dugme;
    if (pencere.showModal) pencere.showModal();
    else {
      /* Eski Safari: yerleşimi .yedek sınıfı verir */
      pencere.classList.add('yedek');
      pencere.setAttribute('open', '');
    }
    acikPencere = pencere;
    acilisZamani = Date.now();
    try {
      history.pushState({ pencere: pencere.id }, '');
      pencereKaydi = true;
    } catch (e) { /* file:// veya geçmiş kullanılamıyor */ }
    pencere.scrollTop = 0;
    kok.classList.add('kilit');
    degerlemeTazele();
  }

  function kapandi(d) {
    if (acikPencere !== d) return;
    acikPencere = null;
    if (d.id === 'p-talep' && !d.hasAttribute('open')) {
      bul('p-talep-bas').textContent = '';
      bul('talep-onizleme').textContent = '';
    }
    kok.classList.remove('kilit');
    degerlemeTazele();
    if (acan) acan.focus({ preventScroll: true });
    acan = null;
    if (pencereKaydi) {
      pencereKaydi = false;
      try {
        if (history.state && history.state.pencere === d.id) {
          geriAliniyor = true;
          history.back();
        }
      } catch (e) {
        geriAliniyor = false;
        pencereKaydiniTemizle();
      }
    }
    if (!geriAliniyor) ayniBolumeKaydir();
  }

  function kapat(d) {
    if (!d.classList.contains('yedek')) { d.close(); return; }
    d.removeAttribute('open');
    d.dispatchEvent(new Event('close'));
  }

  hepsi('dialog').forEach(function (d) {
    var basilan = null;
    /* İkinci hızlı basış açılan pencerenin içindeki kutuya ya da düğmeye geçmez */
    ['touchend', 'mousedown', 'click'].forEach(function (olay) {
      d.addEventListener(olay, function (e) {
        if (!yeniAcildi()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
      }, true);
    });
    d.addEventListener('pointerdown', function (e) { basilan = e.target; });
    d.addEventListener('click', function (e) {
      var disari = e.target === d && basilan === d && d.id !== 'menu';
      var secilen = e.target.closest('[data-kapat], .menu a');
      if (!disari && !secilen) return;
      /* Menüden bölüme gidilirken odak menü düğmesine dönmez, bölüme geçer */
      var yol = secilen && secilen.getAttribute('href');
      var ayniSekme = yol && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey &&
        (!secilen.target || secilen.target === '_self');
      var hedef = ayniSekme && yol.charAt(0) === '#' ? bul(yol.slice(1)) : null;
      var ayniAdres = ayniSekme && secilen.href === location.href;
      var adresiDegistir = ayniSekme && !ayniAdres && pencereKaydi;
      if (ayniAdres || adresiDegistir) e.preventDefault();
      /* Menü kaydını hedefle değiştirirken close olayı geri gitmez. */
      if (adresiDegistir) pencereKaydi = false;
      if (hedef) acan = null;
      if (ayniAdres && hedef) tekrarKaydir = hedef;
      kapat(d);
      if (adresiDegistir) location.replace(yol);
      if (hedef) hedef.focus({ preventScroll: true });
    });
    d.addEventListener('close', function () { kapandi(d); });
  });

  /* Yedek pencerede tarayıcı Esc ve arka plan tıklamasını yönetmez. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !acikPencere || !acikPencere.matches('.yedek[open]')) return;
    e.preventDefault();
    kapat(acikPencere);
  });
  var yedekDisari = null;
  document.addEventListener('pointerdown', function (e) {
    yedekDisari = acikPencere && acikPencere.matches('.pencere.yedek[open]') &&
      !acikPencere.contains(e.target) ? acikPencere : null;
  }, true);
  document.addEventListener('click', function (e) {
    var d = yedekDisari;
    yedekDisari = null;
    if (!d || d !== acikPencere || d.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!yeniAcildi()) kapat(d);
  }, true);

  hepsi('[data-pencere]').forEach(function (b) {
    b.addEventListener('click', function () {
      var pencere = bul(b.dataset.pencere);
      if (!pencere || acikPencere || geriAliniyor) return;
      if (b.dataset.talep) talepHazirla(b);
      if (pencere.id === 'p-wa') {
        waMesaj.textContent = b.hasAttribute('data-ilan-sor') ?
          bul('ilan-mesaj').textContent + ' ' + ilanBaslik.textContent :
          (dil === 'en' ? EN.waMesaj : waVarsayilan);
      }
      ac(pencere, b);
      if (b.dataset.talep) bul('p-talep-bas').focus({ preventScroll: true });
    });
  });

  var menuAc = document.querySelector('.menu-ac');
  var menu = bul('menu');
  if (menuAc && menu) menuAc.addEventListener('click', function () {
    if (!acikPencere && !geriAliniyor) ac(menu, menuAc);
  });
  var genis = matchMedia('(min-width: 1180px)');
  if (genis.addEventListener) genis.addEventListener('change', function (e) {
    if (e.matches && menu && menu.open) {
      acan = document.querySelector('.ust-menu a');
      kapat(menu);
    }
  });

  /* Talep başlığı şeritten, mesajın parçaları formun çevrilmiş metninden gelir. */
  var talepPencere = bul('p-talep');
  var talepForm = talepPencere && talepPencere.querySelector('form');
  var talepDurum = bul('talep-durum');
  var talepNiyet;
  var sahipIpucu = talepForm && etiketler.find(function (m) { return m.el === talepForm.elements.not; });

  function talepHazirla(dugme) {
    talepNiyet = dugme.dataset.talep;
    var baslik = dugme.querySelector('.sec-ad') || bul('bolge-talep-bas');
    bul('p-talep-bas').textContent = baslik.textContent;
    talepForm.reset();
    if (dugme.id === 'bolge-talep') talepForm.elements.yer.value = seciliBolge;
    if (talepNiyet === 'devir' || talepNiyet === 'devral') talepForm.elements.tur.value = 'devir';
    var arayan = talepNiyet === 'al' || talepNiyet === 'kiralik' || talepNiyet === 'devral' || talepNiyet === 'yatirim';
    talepForm.elements.not.placeholder = arayan ? bul('talep-arayis-ipucu').textContent :
      (dil === 'en' ? EN[sahipIpucu.ad] : sahipIpucu.tr);
    talepOnizle();
  }

  function talepOnizle() {
    var alan = talepForm.elements;
    var mesaj = [
      bul('talep-selam').textContent,
      bul('talep-' + talepNiyet).textContent,
      bul('talep-tur-etiket').textContent + ': ' + alan.tur.options[alan.tur.selectedIndex].textContent + '.',
      bul('talep-yer-etiket').textContent + ': ' + alan.yer.options[alan.yer.selectedIndex].textContent + '.'
    ];
    var not = alan.not.value.trim();
    if (not) mesaj.push(bul('talep-not-etiket').textContent + ': ' + not);
    bul('talep-onizleme').textContent = mesaj.join(' ');
    talepDurum.textContent = '';
  }

  if (talepForm) {
    talepForm.elements.not.addEventListener('input', talepOnizle);
    talepForm.elements.tur.addEventListener('change', talepOnizle);
    talepForm.elements.yer.addEventListener('change', talepOnizle);
    talepForm.addEventListener('submit', function (e) {
      e.preventDefault();
      talepDurum.textContent = bul('talep-onay').textContent;
    });
  }

  /* Haritanın adresi ancak çerçeveye yaklaşılınca atanır. */
  var harita = bul('harita');
  var haritaCerceve = bul('harita-cerceve');
  var haritaKutusu = haritaCerceve && haritaCerceve.parentElement;
  var haritaBaslikEtiketi = haritaCerceve && etiketler.find(function (m) {
    return m.el === haritaCerceve && m.nitelik === 'title';
  });
  var haritaDis = bul('harita-dis');
  var haritaDugmeleri = hepsi('.harita-secim button');
  var haritaMobil = matchMedia('(max-width: 767px)');
  var haritaYakinda = false;
  var haritaBekleme = null;
  var haritaSecili = seciliBolge;
  var haritaBolge = {
    istanbul: { yer: 'Beyoğlu, İstanbul', yakinlik: 12 },
    turkiye: { yer: 'Türkiye', yakinlik: 6 },
    kibris: { yer: 'Kıbrıs', yakinlik: 9 },
    yunanistan: { yer: 'Yunanistan', yakinlik: 6 }
  };
  /* İletişim haritasında İstanbul ofisin adresini, bölge sayfasında şehri gösterir. */
  var OFIS = { yer: 'Mete Caddesi No:8, Gümüşsuyu, Beyoğlu, İstanbul', yakinlik: 16 };
  var ofisHaritasi = Boolean(bul('iletisim'));

  function haritayiGuncelle() {
    var bolge = ilanHaritasi || (ofisHaritasi && haritaSecili === 'istanbul' ? OFIS : haritaBolge[haritaSecili]);
    if (haritaDis) haritaDis.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(bolge.yer);
    if (!haritaCerceve || !haritaYakinda) return;
    if (navigator.onLine === false) {
      clearTimeout(haritaBekleme);
      haritaKutusu.classList.remove('yuklendi');
      haritaCerceve.removeAttribute('src');
      return;
    }
    var yakinlik = haritaSecili === 'kibris' && haritaMobil.matches ? 8 : bolge.yakinlik;
    var adres = 'https://www.google.com/maps?q=' + encodeURIComponent(bolge.yer) +
      '&z=' + yakinlik + '&hl=' + dil + '&output=embed';
    if (haritaCerceve.getAttribute('src') !== adres) {
      clearTimeout(haritaBekleme);
      haritaKutusu.classList.remove('yuklendi');
      /* Önceki haritanın yükleme olayı yeni adresin bekleme durumunu kapatmasın. */
      var cerceve = haritaCerceve.cloneNode(false);
      cerceve.inert = true;
      cerceve.addEventListener('load', function () {
        if (haritaCerceve !== cerceve || !cerceve.hasAttribute('src') || haritaKutusu.classList.contains('yuklendi')) return;
        clearTimeout(haritaBekleme);
        haritaBekleme = setTimeout(function () {
          haritaKutusu.classList.add('yuklendi');
          cerceve.inert = false;
        }, 2500);
      });
      cerceve.src = adres;
      haritaCerceve.replaceWith(cerceve);
      haritaCerceve = cerceve;
      haritaBaslikEtiketi.el = cerceve;
    }
  }

  if (harita && haritaCerceve) {
    haritaDugmeleri.forEach(function (el) {
      el.addEventListener('click', function () {
        haritaSecili = el.dataset.harita;
        haritaDugmeleri.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.dataset.harita === haritaSecili));
        });
        haritayiGuncelle();
      });
    });
    if ('IntersectionObserver' in window) {
      var haritaIzle = new IntersectionObserver(function (k) {
        if (!k.some(function (x) { return x.isIntersecting; })) return;
        haritaYakinda = true;
        haritayiGuncelle();
        haritaIzle.disconnect();
      }, { rootMargin: '160px 0px' });
      haritaIzle.observe(harita);
    } else {
      haritaYakinda = true;
      haritayiGuncelle();
    }
    if (haritaMobil.addEventListener) haritaMobil.addEventListener('change', haritayiGuncelle);
    window.addEventListener('online', haritayiGuncelle);
    window.addEventListener('offline', haritayiGuncelle);
  }

  var mesajForm = bul('mesaj-form');
  if (mesajForm) {
    var zorunluAlanlar = Array.from(mesajForm.querySelectorAll('[required]'));
    function mesajAlaniniDogrula(alan) {
      var deger = alan.value.trim();
      var gecerli = alan.name === 'donus'
        ? /[^\s@<>()",;:]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}\b/i.test(deger) ||
          deger.replace(/\D/g, '').length >= 10
        : Boolean(deger);
      alan.setAttribute('aria-invalid', String(!gecerli));
      bul(alan.getAttribute('aria-describedby')).hidden = gecerli;
      return gecerli;
    }
    zorunluAlanlar.forEach(function (alan) {
      alan.addEventListener('input', function () {
        if (alan.hasAttribute('aria-invalid')) mesajAlaniniDogrula(alan);
      });
    });
    /* Form kapanınca sayfa kayar; hızlı ikinci basış alttaki bağlantıya gitmesin. */
    var basisSessiz = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < basisSessiz) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
    mesajForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var eksikler = zorunluAlanlar.filter(function (alan) { return !mesajAlaniniDogrula(alan); });
      if (eksikler.length) {
        eksikler[0].focus();
        return;
      }
      basisSessiz = Date.now() + 600;
      mesajForm.reset();
      mesajForm.hidden = true;
      var durum = bul('mesaj-durum');
      durum.firstElementChild.hidden = false;
      durum.focus();
    });
    mesajForm.querySelector('[type="submit"]').disabled = false;
  }

  /* Alt çubuk, üst çubuktaki değerleme düğmesi ve bölüm belirmesi */
  degerlemeTazele();
  if ('IntersectionObserver' in window) {
    if (cubuk && ilkDugmeGrubu) {
      // Alt sınırı sayfanın dışına alarak grup atlanarak kaydırıldığında da üstten çıkışını yakala.
      new IntersectionObserver(function (k) {
        var grup = k[k.length - 1];
        ilkGrupYukarida = !grup.isIntersecting && grup.boundingClientRect.bottom <= 0;
        degerlemeTazele();
      }, { rootMargin: '0px 0px ' + document.documentElement.scrollHeight + 'px 0px' }).observe(ilkDugmeGrubu);

      var degerlemeIzle = new IntersectionObserver(function (k) {
        k.forEach(function (dugme) {
          if (dugme.isIntersecting) cubukGizleyenler.add(dugme.target);
          else cubukGizleyenler.delete(dugme.target);
        });
        degerlemeTazele();
      });
      hepsi('main [data-pencere="p-deger"], .secim, #mesaj-form').forEach(function (el) { degerlemeIzle.observe(el); });
    }

    var izle = new IntersectionObserver(function (k) {
      k.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add('gorundu');
        izle.unobserve(x.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    hepsi('.bel').forEach(function (el) { izle.observe(el); });
    kok.classList.add('hareket');
  }
})();
