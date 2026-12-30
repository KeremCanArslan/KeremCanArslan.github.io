import {
  AYAR,
  sayiCoz,
  sayiBicimle,
  hassasSayiBicimle,
  tlBicimle,
  olcuKontrol,
  olcuYarimMi,
  fiyatHesapla,
  sepetHesapla,
  sepetAdediDegistir,
  sepetEklemeTekrarMi,
  sepetSatirlariTemizle,
  secimAnahtari,
  secimOzeti,
  kesimFisiHesapla,
  paySonucu,
} from './hesap.js?v=27eb5bfeaa';

const DEPOLAMA_ANAHTARI = 'plise_sineklik_sepet_v1';
const SVG_NS = 'http://www.w3.org/2000/svg';

let depolamaAktif = true;
let svgSayac = 0;

const durum = {
  yon: AYAR.varsayilanSecim.yon,
  enHam: String(AYAR.varsayilanSecim.en),
  boyHam: String(AYAR.varsayilanSecim.boy),
  sonGecerliSecim: AYAR.varsayilanSecim,
  renk: AYAR.varsayilanSecim.renk,
  tul: AYAR.varsayilanSecim.tul,
  adet: AYAR.varsayilanSecim.adet,
  tulOrani: 0.72,
  tulToplanmis: false,
  sepet: [],
  sonSilinen: null,
  kesimKaynak: 'secim',
  payHam: {
    kasaEni: hassasSayiBicimle(AYAR.varsayilanPaylar.kasaEni),
    kasaBoyu: hassasSayiBicimle(AYAR.varsayilanPaylar.kasaBoyu),
    kanat: hassasSayiBicimle(AYAR.varsayilanPaylar.kanat),
    tul: hassasSayiBicimle(AYAR.varsayilanPaylar.tul),
  },
};

const el = {
  form: document.getElementById('siparis-formu'),
  cizimAlani: document.getElementById('cizim-alani'),
  miniCizim: document.getElementById('satin-mini-cizim'),
  acKapatDugme: document.getElementById('ac-kapat-dugme'),
  enGirdi: document.getElementById('en-girdi'),
  boyGirdi: document.getElementById('boy-girdi'),
  olcuYardimDugme: document.getElementById('olcu-yardim-dugme'),
  olcuYardimSema: document.getElementById('olcu-yardim-sema'),
  olcuMesajlari: document.getElementById('olcu-mesajlari'),
  tulAciklama: document.getElementById('tul-aciklama'),
  adetAzalt: document.getElementById('adet-azalt'),
  adetArtir: document.getElementById('adet-artir'),
  adetDeger: document.getElementById('adet-deger'),
  fiyatDeger: document.getElementById('fiyat-deger'),
  fiyatSutun: document.querySelector('.fiyat-sutun'),
  fiyatNot: document.getElementById('fiyat-not'),
  fiyatAltBilgi: document.getElementById('fiyat-alt-bilgi'),
  fiyatTabanNot: document.getElementById('fiyat-taban-not'),
  sepeteEkleDugme: document.getElementById('sepete-ekle-dugme'),
  sepetBildirim: document.getElementById('sepet-bildirim'),
  sepetAdetRozet: document.getElementById('sepet-adet-rozet'),
  sepetGeriAl: document.getElementById('sepet-geri-al'),
  sepetIcerik: document.getElementById('sepet-icerik'),
  kesimUrunOzeti: document.getElementById('kesim-secim-ozeti'),
  kesimYazdirTarihi: document.getElementById('kesim-yazdir-tarihi'),
  kesimKaynakCubugu: document.getElementById('kesim-kaynak-cubugu'),
  kesimYazdirPayOzeti: document.getElementById('kesim-yazdir-pay-ozeti'),
  kesimUyari: document.getElementById('kesim-uyari'),
  kesimTabloKapsayici: document.getElementById('kesim-tablo-kapsayici'),
  kesimTabloGovde: document.getElementById('kesim-tablo-govde'),
  yazdirDugme: document.getElementById('yazdir-dugme'),
  paySonucParca: document.getElementById('pay-sonuc-parca'),
  paySonucDeger: document.getElementById('pay-sonuc-deger'),
  payGirdileri: {
    kasaEni: document.getElementById('pay-kasa-eni'),
    kasaBoyu: document.getElementById('pay-kasa-boyu'),
    kanat: document.getElementById('pay-kanat'),
    tul: document.getElementById('pay-tul'),
  },
};

let aktifCizimImza = '';
let aktifCizimHareket = null;
let aktifMiniCizimImza = '';
let aktifMiniCizimHareket = null;
let aktifOlcuMesajImza = null;
let aktifGeriAlImza = null;
let aktifSepetImza = null;
let aktifKesimKaynakListeImza = null;
let aktifKesimTabloImza = null;
let cizimOlcu = { w: 0, h: 0 };
let bildirimZamanlayici = 0;
let olcuZamanlayici = 0;
let bekleyenOlcu = null;
let sonSepetEkleme = null;

function sinirla(deger, min, max) {
  return Math.max(min, Math.min(max, deger));
}

function svgOge(ad, nitelikler = {}) {
  const oge = document.createElementNS(SVG_NS, ad);
  for (const [anahtar, deger] of Object.entries(nitelikler)) {
    oge.setAttribute(anahtar, String(deger));
  }
  return oge;
}

function renkBilgisi(renkId) {
  return AYAR.renkler.find((r) => r.id === renkId) || AYAR.renkler[1];
}

function tulBilgisi(tulId) {
  return AYAR.tuller.find((t) => t.id === tulId) || AYAR.tuller[0];
}

function yonBilgisi(yonId) {
  return AYAR.yonler.find((y) => y.id === yonId) || AYAR.yonler[0];
}

function sepetiYukle() {
  let ham;
  try {
    ham = window.localStorage.getItem(DEPOLAMA_ANAHTARI);
  } catch (hata) {
    depolamaAktif = false;
    return [];
  }
  if (!ham) return [];

  let liste;
  try {
    liste = JSON.parse(ham);
  } catch (hata) {
    try {
      window.localStorage.removeItem(DEPOLAMA_ANAHTARI);
    } catch (silmeHatasi) {
      depolamaAktif = false;
    }
    return [];
  }

  if (!Array.isArray(liste)) {
    try {
      window.localStorage.removeItem(DEPOLAMA_ANAHTARI);
    } catch (silmeHatasi) {
      depolamaAktif = false;
    }
    return [];
  }

  return sepetSatirlariTemizle(liste);
}

function sepetiKaydet() {
  if (!depolamaAktif) return;
  try {
    window.localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(durum.sepet));
  } catch (hata) {
    depolamaAktif = false;
  }
}

/**
 * Teknik plise sineklik SVG çizimini üretir.
 * Ana ekranda ölçü çizgili ve hareketli, sepette sade küçük önizleme olarak kullanılır.
 */
function sineklikSvgOlustur({
  yon,
  en,
  boy,
  renk,
  tul,
  oran = 0.72,
  kucuk = false,
  genislik = 520,
  yukseklik = 480,
}) {
  svgSayac += 1;
  const onek = `snk${svgSayac}`;
  const vw = kucuk ? 120 : Math.max(240, Math.round(genislik));
  const vh = kucuk ? 96 : Math.max(180, Math.round(yukseklik));
  const kompakt = !kucuk && (vw < 420 || vh < 300);

  const svg = svgOge('svg', {
    viewBox: `0 0 ${vw} ${vh}`,
    class: kucuk ? 'sepet-svg' : 'cizim-svg',
    'aria-hidden': 'true',
  });

  const renkObj = renkBilgisi(renk);
  const beyazProfil = renkObj.id === 'beyaz';

  // Ölçü oranına göre pencere kutusunu kapsayıcının gerçek alanına sığdır
  const ustBosluk = kucuk ? 10 : kompakt ? 36 : 44;
  const altBosluk = kucuk ? 14 : kompakt ? 20 : 28;
  const solBosluk = kucuk ? 12 : kompakt ? 20 : 28;
  const sagBosluk = kucuk ? 12 : kompakt ? 44 : 52;

  const kullanilabilirW = Math.max(40, vw - solBosluk - sagBosluk);
  const kullanilabilirH = Math.max(40, vh - ustBosluk - altBosluk);
  const olcek = Math.min(kullanilabilirW / en, kullanilabilirH / boy);

  const minPencere = kucuk ? 18 : kompakt ? 36 : 48;
  const pencereW = Math.min(kullanilabilirW, Math.max(minPencere, en * olcek));
  const pencereH = Math.min(kullanilabilirH, Math.max(minPencere, boy * olcek));
  const pencereX = solBosluk + (kullanilabilirW - pencereW) / 2;
  const pencereY = ustBosluk + (kullanilabilirH - pencereH) / 2;

  // Profil kalınlığını aşırı incelip kalınlaşmayacak şekilde sınırla
  const kasaKalinlik = kucuk
    ? sinirla(Math.round(olcek * 3.5), 3, 5)
    : kompakt
      ? sinirla(Math.round(olcek * 3.2), 6, 10)
      : sinirla(Math.round(olcek * 3.4), 8, 14);
  const guvenliKasa = Math.min(kasaKalinlik, Math.floor(Math.min(pencereW, pencereH) * 0.14));
  const kanatKalinlik = kucuk
    ? Math.max(2.5, guvenliKasa - 1)
    : kompakt
      ? sinirla(Math.round(guvenliKasa * 0.9), 5, 9)
      : sinirla(Math.round(guvenliKasa * 0.9), 7, 12);

  const icX = pencereX + guvenliKasa;
  const icY = pencereY + guvenliKasa;
  const icW = Math.max(8, pencereW - guvenliKasa * 2);
  const icH = Math.max(8, pencereH - guvenliKasa * 2);

  const defs = svgOge('defs');

  // Duvar rengi gradyanı
  const duvarGrad = svgOge('linearGradient', {
    id: `${onek}-duvar`,
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
  });
  duvarGrad.append(
    svgOge('stop', { offset: '0%', 'stop-color': '#E4DED3' }),
    svgOge('stop', { offset: '60%', 'stop-color': '#DDD7CB' }),
    svgOge('stop', { offset: '100%', 'stop-color': '#D2CBC0' }),
  );
  defs.appendChild(duvarGrad);

  // Denizlik gölge gradyanı
  const denizlikGolge = svgOge('linearGradient', {
    id: `${onek}-denizlik-golge`,
    x1: '0%',
    y1: '0%',
    x2: '0%',
    y2: '100%',
  });
  denizlikGolge.append(
    svgOge('stop', { offset: '0%', 'stop-color': '#3A362F', 'stop-opacity': '0.24' }),
    svgOge('stop', { offset: '100%', 'stop-color': '#3A362F', 'stop-opacity': '0' }),
  );
  defs.appendChild(denizlikGolge);

  // Cam parıltısı
  const camParilti = svgOge('linearGradient', {
    id: `${onek}-cam`,
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
  });
  camParilti.append(
    svgOge('stop', { offset: '0%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.16' }),
    svgOge('stop', { offset: '45%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.02' }),
    svgOge('stop', { offset: '100%', 'stop-color': '#E8F0EC', 'stop-opacity': '0.09' }),
  );
  defs.appendChild(camParilti);

  // Altın meşe ahşap damar desenleri (yatay ve dikey profiller için ayrı yön)
  if (renkObj.ahsap) {
    const ahsapYatay = svgOge('pattern', {
      id: `${onek}-ahsap-y`,
      width: '48',
      height: '12',
      patternUnits: 'userSpaceOnUse',
    });
    ahsapYatay.append(
      svgOge('rect', { width: '48', height: '12', fill: '#A26536' }),
      svgOge('path', {
        d: 'M0 2.5 Q14 1.2 28 2.8 T48 2.2 M0 6.2 Q16 7.5 32 5.8 T48 6.4 M0 9.6 Q12 8.7 26 10.1 T48 9.4',
        stroke: '#7A4720',
        'stroke-width': '1.05',
        fill: 'none',
        opacity: '0.68',
      }),
      svgOge('path', {
        d: 'M0 4.3 Q20 3.5 38 4.8 T48 4.2 M0 8 Q18 8.8 36 7.6 T48 8.1',
        stroke: '#BF814C',
        'stroke-width': '0.8',
        fill: 'none',
        opacity: '0.52',
      }),
    );

    const ahsapDikey = svgOge('pattern', {
      id: `${onek}-ahsap-d`,
      width: '12',
      height: '48',
      patternUnits: 'userSpaceOnUse',
    });
    ahsapDikey.append(
      svgOge('rect', { width: '12', height: '48', fill: '#A26536' }),
      svgOge('path', {
        d: 'M2.5 0 Q1.2 14 2.8 28 T2.2 48 M6.2 0 Q7.5 16 5.8 32 T6.4 48 M9.6 0 Q8.7 12 10.1 26 T9.4 48',
        stroke: '#7A4720',
        'stroke-width': '1.05',
        fill: 'none',
        opacity: '0.68',
      }),
      svgOge('path', {
        d: 'M4.3 0 Q3.5 20 4.8 38 T4.2 48 M8 0 Q8.8 18 7.6 36 T8.1 48',
        stroke: '#BF814C',
        'stroke-width': '0.8',
        fill: 'none',
        opacity: '0.52',
      }),
    );

    defs.append(ahsapYatay, ahsapDikey);
  }

  // Tül dokusu deseni (Standart, Kedi, Polen gözle ayırt edilir)
  const tulAyar =
    tul === 'kedi'
      ? {
          boyut: kucuk ? 3.5 : 4.6,
          cizgiRenk: '#16181A',
          cizgiKalinlik: kucuk ? 0.9 : 1.25,
          cizgiOpak: 0.72,
          tabanRenk: '#1F2225',
          tabanOpak: 0.42,
          pileKoyu: 'rgba(14, 16, 18, 0.34)',
          pileAcik: 'rgba(140, 146, 152, 0.14)',
          pileCizgi: 'rgba(12, 13, 15, 0.48)',
        }
      : tul === 'polen'
        ? {
            boyut: kucuk ? 2.2 : 2.3,
            cizgiRenk: '#889196',
            cizgiKalinlik: kucuk ? 0.55 : 0.6,
            cizgiOpak: 0.55,
            tabanRenk: '#E5EAEB',
            tabanOpak: 0.48,
            pileKoyu: 'rgba(130, 139, 142, 0.24)',
            pileAcik: 'rgba(255, 255, 255, 0.42)',
            pileCizgi: 'rgba(115, 124, 128, 0.36)',
          }
        : {
            boyut: kucuk ? 3.8 : 4.2,
            cizgiRenk: '#3E4347',
            cizgiKalinlik: kucuk ? 0.45 : 0.55,
            cizgiOpak: 0.42,
            tabanRenk: '#51565A',
            tabanOpak: 0.22,
            pileKoyu: 'rgba(35, 38, 41, 0.24)',
            pileAcik: 'rgba(230, 234, 236, 0.18)',
            pileCizgi: 'rgba(46, 50, 54, 0.34)',
          };

  const dokuDesen = svgOge('pattern', {
    id: `${onek}-doku`,
    width: tulAyar.boyut,
    height: tulAyar.boyut,
    patternUnits: 'userSpaceOnUse',
  });
  dokuDesen.append(
    svgOge('path', {
      d: `M ${tulAyar.boyut} 0 L 0 0 0 ${tulAyar.boyut}`,
      fill: 'none',
      stroke: tulAyar.cizgiRenk,
      'stroke-width': tulAyar.cizgiKalinlik,
      opacity: tulAyar.cizgiOpak,
    }),
  );
  defs.appendChild(dokuDesen);

  // Akordeon pile ışık-gölge deseni (yatay/ortadan için dikey pile, dikey için yatay pile)
  const pileAdim = kucuk ? 5 : 9;
  const dikeyPile = yon !== 'dikey';
  const pileDesen = svgOge('pattern', {
    id: `${onek}-pile`,
    width: dikeyPile ? pileAdim : 16,
    height: dikeyPile ? 16 : pileAdim,
    patternUnits: 'userSpaceOnUse',
  });

  if (dikeyPile) {
    pileDesen.append(
      svgOge('rect', { x: 0, y: 0, width: pileAdim * 0.5, height: 16, fill: tulAyar.pileAcik }),
      svgOge('rect', { x: pileAdim * 0.5, y: 0, width: pileAdim * 0.5, height: 16, fill: tulAyar.pileKoyu }),
      svgOge('line', {
        x1: pileAdim * 0.5,
        y1: 0,
        x2: pileAdim * 0.5,
        y2: 16,
        stroke: tulAyar.pileCizgi,
        'stroke-width': kucuk ? 0.5 : 0.75,
      }),
    );
  } else {
    pileDesen.append(
      svgOge('rect', { x: 0, y: 0, width: 16, height: pileAdim * 0.5, fill: tulAyar.pileAcik }),
      svgOge('rect', { x: 0, y: pileAdim * 0.5, width: 16, height: pileAdim * 0.5, fill: tulAyar.pileKoyu }),
      svgOge('line', {
        x1: 0,
        y1: pileAdim * 0.5,
        x2: 16,
        y2: pileAdim * 0.5,
        stroke: tulAyar.pileCizgi,
        'stroke-width': kucuk ? 0.5 : 0.75,
      }),
    );
  }
  defs.appendChild(pileDesen);

  // İç pencere kırpma alanı
  const icKlip = svgOge('clipPath', { id: `${onek}-ic-klip` });
  icKlip.appendChild(svgOge('rect', { x: icX, y: icY, width: icW, height: icH }));
  defs.appendChild(icKlip);

  svg.appendChild(defs);

  // 1. Duvar yüzeyi (ana çizimde kapsayıcının duvarı kesintisiz görünür; küçük önizlemede çizilir)
  if (kucuk) {
    svg.appendChild(svgOge('rect', { x: 0, y: 0, width: vw, height: vh, fill: `url(#${onek}-duvar)` }));
  }

  // 2. Pencere boşluğu (niş) ve dış gölge
  const nisPay = kucuk ? 3 : kompakt ? 5 : 7;
  svg.appendChild(
    svgOge('rect', {
      x: pencereX - nisPay,
      y: pencereY - nisPay,
      width: pencereW + nisPay * 2,
      height: pencereH + nisPay,
      fill: beyazProfil ? '#CFC9BE' : '#ECE8E0',
      stroke: beyazProfil ? '#BDB6AA' : '#D2CCC0',
      'stroke-width': 1,
    }),
  );

  // Niş üst-sol iç derinlik gölgesi
  if (!kucuk) {
    svg.appendChild(
      svgOge('polygon', {
        points: `${pencereX - nisPay},${pencereY - nisPay} ${pencereX + pencereW + nisPay},${pencereY - nisPay} ${pencereX + pencereW},${pencereY} ${pencereX},${pencereY}`,
        fill: '#BDB6A9',
        opacity: '0.72',
      }),
    );
    svg.appendChild(
      svgOge('polygon', {
        points: `${pencereX - nisPay},${pencereY - nisPay} ${pencereX},${pencereY} ${pencereX},${pencereY + pencereH} ${pencereX - nisPay},${pencereY + pencereH}`,
        fill: '#C7C0B4',
        opacity: '0.55',
      }),
    );
  }

  // 3. Arkadaki bahçe manzarası ve beyaz iç pencere doğraması
  const icGrup = svgOge('g', { 'clip-path': `url(#${onek}-ic-klip)` });

  icGrup.appendChild(
    svgOge('image', {
      href: 'gorsel/bahce.webp',
      x: icX,
      y: icY,
      width: icW,
      height: icH,
      preserveAspectRatio: 'xMidYMid slice',
    }),
  );

  // Cam parıltısı
  icGrup.appendChild(
    svgOge('rect', {
      x: icX,
      y: icY,
      width: icW,
      height: icH,
      fill: `url(#${onek}-cam)`,
    }),
  );

  // Arkadaki beyaz PVC pencere kanadı çerçevesi (gerçek pencere derinliği verir)
  if (!kucuk) {
    const pvcKalinlik = sinirla(Math.round(guvenliKasa * 1.15), 7, 13);
    icGrup.appendChild(
      svgOge('rect', {
        x: icX + pvcKalinlik / 2,
        y: icY + pvcKalinlik / 2,
        width: Math.max(2, icW - pvcKalinlik),
        height: Math.max(2, icH - pvcKalinlik),
        fill: 'none',
        stroke: '#F2F1EC',
        'stroke-width': pvcKalinlik,
      }),
    );
    icGrup.appendChild(
      svgOge('rect', {
        x: icX + pvcKalinlik,
        y: icY + pvcKalinlik,
        width: Math.max(2, icW - pvcKalinlik * 2),
        height: Math.max(2, icH - pvcKalinlik * 2),
        fill: 'none',
        stroke: 'rgba(60, 58, 52, 0.2)',
        'stroke-width': 1,
      }),
    );
  }

  // 4. Plise tül + gergi ipleri + hareketli kanat profili
  const hareketKapsayici = svgOge('g', {
    transform: `translate(${icX}, ${icY})`,
  });

  const profilYatayDolgu = renkObj.ahsap ? `url(#${onek}-ahsap-y)` : renkObj.hex;
  const profilDikeyDolgu = renkObj.ahsap ? `url(#${onek}-ahsap-d)` : renkObj.hex;
  const hareketParcalari = { yon, icW, icH, kanatKalinlik, dugumler: [] };

  // Gergi ipleri (tül hareket yönüne paralel ince kılavuz ipler)
  const ipGrubu = svgOge('g', { opacity: kucuk ? '0.28' : '0.42' });
  if (yon !== 'dikey') {
    const ipSayisi = icH > 190 ? 3 : 2;
    for (let i = 1; i <= ipSayisi; i += 1) {
      const yPos = (icH / (ipSayisi + 1)) * i;
      ipGrubu.appendChild(
        svgOge('line', {
          x1: 0,
          y1: yPos,
          x2: icW,
          y2: yPos,
          stroke: '#2C2F32',
          'stroke-width': kucuk ? 0.45 : 0.7,
        }),
      );
    }
  } else {
    const ipSayisi = icW > 190 ? 3 : 2;
    for (let i = 1; i <= ipSayisi; i += 1) {
      const xPos = (icW / (ipSayisi + 1)) * i;
      ipGrubu.appendChild(
        svgOge('line', {
          x1: xPos,
          y1: 0,
          x2: xPos,
          y2: icH,
          stroke: '#2C2F32',
          'stroke-width': kucuk ? 0.45 : 0.7,
        }),
      );
    }
  }
  hareketKapsayici.appendChild(ipGrubu);

  function tulDikdortgenEkle(hedef, x, y, w, h) {
    hedef.append(
      svgOge('rect', { x, y, width: w, height: h, fill: tulAyar.tabanRenk, opacity: tulAyar.tabanOpak }),
      svgOge('rect', { x, y, width: w, height: h, fill: `url(#${onek}-doku)` }),
      svgOge('rect', { x, y, width: w, height: h, fill: `url(#${onek}-pile)` }),
    );
  }

  function dikeyKanatOlustur(xBaslangic, kolYonu) {
    const g = svgOge('g', { class: 'kanat-hareket' });
    g.appendChild(
      svgOge('rect', {
        x: xBaslangic,
        y: 0,
        width: kanatKalinlik,
        height: icH,
        fill: profilDikeyDolgu,
        stroke: renkObj.kenar,
        'stroke-width': kucuk ? 0.6 : 0.9,
      }),
    );
    // İnce alüminyum ışık kenarı
    if (!kucuk) {
      g.appendChild(
        svgOge('line', {
          x1: xBaslangic + 1.5,
          y1: 1,
          x2: xBaslangic + 1.5,
          y2: icH - 1,
          stroke: renkObj.acikHex,
          'stroke-width': 0.9,
          opacity: '0.45',
        }),
      );
      // Kanat tutma kolu (dikey, profilden ayrışan hafif çıkıntılı kol)
      const kolBoy = sinirla(Math.round(icH * 0.19), kompakt ? 22 : 28, kompakt ? 44 : 64);
      const kolCikinti = kompakt ? 4 : 5.5;
      const kolBindirme = Math.max(3, Math.round(kanatKalinlik * 0.45));
      const kolEn = kolCikinti + kolBindirme;
      const kolY = (icH - kolBoy) / 2;
      const kolX =
        kolYonu === 'sag'
          ? xBaslangic + kanatKalinlik - kolBindirme
          : xBaslangic - kolCikinti;
      const parlakX =
        kolYonu === 'sag' ? kolX + kolEn - 1.6 : kolX + 1.6;
      g.append(
        svgOge('rect', {
          x: kolX + (kolYonu === 'sag' ? 1.4 : -1.4),
          y: kolY + 1.4,
          width: kolEn,
          height: kolBoy,
          rx: 2.4,
          fill: '#141517',
          opacity: '0.22',
        }),
        svgOge('rect', {
          x: kolX,
          y: kolY,
          width: kolEn,
          height: kolBoy,
          rx: 2.2,
          fill: renkObj.kolHex,
          stroke: renkObj.kolKenar,
          'stroke-width': 1,
        }),
        svgOge('line', {
          x1: parlakX,
          y1: kolY + 3,
          x2: parlakX,
          y2: kolY + kolBoy - 3,
          stroke: renkObj.kolParlak,
          'stroke-width': 1,
          'stroke-linecap': 'round',
          opacity: '0.78',
        }),
      );
    }
    return g;
  }

  if (yon === 'yatay') {
    const yol = Math.max(4, icW - kanatKalinlik);
    const tulG = svgOge('g', {
      class: 'tul-hareket',
      style: 'transform-origin: 0px 0px;',
    });
    tulDikdortgenEkle(tulG, 0, 0, yol, icH);
    const kanatG = dikeyKanatOlustur(0, 'sag');

    hareketKapsayici.append(tulG, kanatG);
    hareketParcalari.dugumler.push({
      tip: 'yatay',
      yol,
      tulG,
      kanatG,
    });
  } else if (yon === 'dikey') {
    const yol = Math.max(4, icH - kanatKalinlik);
    const tulG = svgOge('g', {
      class: 'tul-hareket',
      style: 'transform-origin: 0px 0px;',
    });
    tulDikdortgenEkle(tulG, 0, 0, icW, yol);

    const kanatG = svgOge('g', { class: 'kanat-hareket' });
    kanatG.appendChild(
      svgOge('rect', {
        x: 0,
        y: 0,
        width: icW,
        height: kanatKalinlik,
        fill: profilYatayDolgu,
        stroke: renkObj.kenar,
        'stroke-width': kucuk ? 0.6 : 0.9,
      }),
    );
    if (!kucuk) {
      kanatG.appendChild(
        svgOge('line', {
          x1: 1,
          y1: 1.5,
          x2: icW - 1,
          y2: 1.5,
          stroke: renkObj.acikHex,
          'stroke-width': 0.9,
          opacity: '0.45',
        }),
      );
      // Alt yatay tutma kolu (profilden ayrışan hafif çıkıntılı kol)
      const kolGen = sinirla(Math.round(icW * 0.2), kompakt ? 24 : 32, kompakt ? 48 : 68);
      const kolCikinti = kompakt ? 4 : 5.5;
      const kolBindirme = Math.max(3, Math.round(kanatKalinlik * 0.45));
      const kolYuk = kolCikinti + kolBindirme;
      const kolX = (icW - kolGen) / 2;
      const kolY = kanatKalinlik - kolBindirme;
      kanatG.append(
        svgOge('rect', {
          x: kolX,
          y: kolY + 1.5,
          width: kolGen,
          height: kolYuk,
          rx: 2.4,
          fill: '#141517',
          opacity: '0.22',
        }),
        svgOge('rect', {
          x: kolX,
          y: kolY,
          width: kolGen,
          height: kolYuk,
          rx: 2.2,
          fill: renkObj.kolHex,
          stroke: renkObj.kolKenar,
          'stroke-width': 1,
        }),
        svgOge('line', {
          x1: kolX + 3,
          y1: kolY + kolYuk - 1.6,
          x2: kolX + kolGen - 3,
          y2: kolY + kolYuk - 1.6,
          stroke: renkObj.kolParlak,
          'stroke-width': 1,
          'stroke-linecap': 'round',
          opacity: '0.78',
        }),
      );
    }

    hareketKapsayici.append(tulG, kanatG);
    hareketParcalari.dugumler.push({
      tip: 'dikey',
      yol,
      tulG,
      kanatG,
    });
  } else {
    // Ortadan açılan: iki yandan merkeze gelir, iki kol ortada buluşur
    const yariW = icW / 2;
    const yariYol = Math.max(2, yariW - kanatKalinlik);

    const solTulG = svgOge('g', {
      class: 'tul-hareket',
      style: 'transform-origin: 0px 0px;',
    });
    tulDikdortgenEkle(solTulG, 0, 0, yariYol, icH);
    const solKanatG = dikeyKanatOlustur(0, 'sag');

    const sagTulG = svgOge('g', {
      class: 'tul-hareket',
      style: `transform-origin: ${icW}px 0px;`,
    });
    tulDikdortgenEkle(sagTulG, icW - yariYol, 0, yariYol, icH);
    const sagKanatG = dikeyKanatOlustur(icW - kanatKalinlik, 'sol');

    hareketKapsayici.append(solTulG, sagTulG, solKanatG, sagKanatG);
    hareketParcalari.dugumler.push({
      tip: 'ortadan',
      yol: yariYol,
      solTulG,
      solKanatG,
      sagTulG,
      sagKanatG,
    });
  }

  hareketKonumuUygula(hareketParcalari, oran);
  icGrup.appendChild(hareketKapsayici);
  svg.appendChild(icGrup);

  // 5. Dış sineklik kasası (45 derece gönye kesimli 4 profil parçası)
  const kasaGrubu = svgOge('g');
  const x0 = pencereX;
  const y0 = pencereY;
  const x1 = pencereX + pencereW;
  const y1 = pencereY + pencereH;
  const k = guvenliKasa;

  const kasaKenar = {
    stroke: renkObj.kenar,
    'stroke-width': kucuk ? 0.65 : beyazProfil ? 1.15 : 0.9,
    'stroke-linejoin': 'round',
  };

  // Üst profil
  kasaGrubu.appendChild(
    svgOge('polygon', {
      points: `${x0},${y0} ${x1},${y0} ${x1 - k},${y0 + k} ${x0 + k},${y0 + k}`,
      fill: profilYatayDolgu,
      ...kasaKenar,
    }),
  );
  // Alt profil
  kasaGrubu.appendChild(
    svgOge('polygon', {
      points: `${x0 + k},${y1 - k} ${x1 - k},${y1 - k} ${x1},${y1} ${x0},${y1}`,
      fill: profilYatayDolgu,
      ...kasaKenar,
    }),
  );
  // Sol profil
  kasaGrubu.appendChild(
    svgOge('polygon', {
      points: `${x0},${y0} ${x0 + k},${y0 + k} ${x0 + k},${y1 - k} ${x0},${y1}`,
      fill: profilDikeyDolgu,
      ...kasaKenar,
    }),
  );
  // Sağ profil
  kasaGrubu.appendChild(
    svgOge('polygon', {
      points: `${x1 - k},${y0 + k} ${x1},${y0} ${x1},${y1} ${x1 - k},${y1 - k}`,
      fill: profilDikeyDolgu,
      ...kasaKenar,
    }),
  );

  // Kasa iç kenar ışık çizgisi
  if (!kucuk) {
    kasaGrubu.appendChild(
      svgOge('rect', {
        x: icX + 0.5,
        y: icY + 0.5,
        width: Math.max(2, icW - 1),
        height: Math.max(2, icH - 1),
        fill: 'none',
        stroke: beyazProfil ? '#AAA59A' : renkObj.acikHex,
        'stroke-width': 0.8,
        opacity: beyazProfil ? '0.85' : '0.32',
      }),
    );
  }
  svg.appendChild(kasaGrubu);

  // 6. Denizlik (alt çıkıntı ve duvar gölgesi)
  const denizlikTasma = kucuk ? 5 : kompakt ? 8 : 12;
  const denizlikYuk = kucuk ? 4 : kompakt ? 7 : 10;
  const denizlikGolgeYuk = kompakt ? 8 : 12;
  const denizlikX = pencereX - nisPay - denizlikTasma;
  const denizlikY = pencereY + pencereH;
  const denizlikW = pencereW + (nisPay + denizlikTasma) * 2;

  if (!kucuk) {
    svg.appendChild(
      svgOge('rect', {
        x: denizlikX + 4,
        y: denizlikY + denizlikYuk,
        width: denizlikW - 8,
        height: denizlikGolgeYuk,
        fill: `url(#${onek}-denizlik-golge)`,
      }),
    );
  }

  svg.appendChild(
    svgOge('rect', {
      x: denizlikX,
      y: denizlikY,
      width: denizlikW,
      height: denizlikYuk,
      rx: kucuk ? 0.5 : 1.5,
      fill: '#F6F5F1',
      stroke: '#C9C4BA',
      'stroke-width': kucuk ? 0.6 : 0.9,
    }),
  );

  if (!kucuk) {
    svg.appendChild(
      svgOge('line', {
        x1: denizlikX + 1,
        y1: denizlikY + 1.2,
        x2: denizlikX + denizlikW - 1,
        y2: denizlikY + 1.2,
        stroke: '#FFFFFF',
        'stroke-width': 1.2,
      }),
    );
  }

  // 7. Üst en ve sağ boy ölçü çizgileri (yalnız ana çizimde, her genişlikte >= 12 px)
  if (!kucuk) {
    const olcuRenk = '#4A4944';
    const yaziBoyut = kompakt ? 12 : 13;
    const olcuG = svgOge('g', {
      class: 'cizim-olculeri',
      stroke: olcuRenk,
      fill: olcuRenk,
      'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      'font-size': String(yaziBoyut),
      'font-weight': '500',
    });

    // Üst yatay ölçü çizgisi (En)
    const ustY = pencereY - (kompakt ? 17 : 21);
    olcuG.append(
      svgOge('line', { x1: x0, y1: pencereY - nisPay - 2, x2: x0, y2: ustY - 5, 'stroke-width': 0.85, opacity: '0.7' }),
      svgOge('line', { x1: x1, y1: pencereY - nisPay - 2, x2: x1, y2: ustY - 5, 'stroke-width': 0.85, opacity: '0.7' }),
      svgOge('line', { x1: x0 + 1, y1: ustY, x2: x1 - 1, y2: ustY, 'stroke-width': 1 }),
      svgOge('path', {
        d: `M ${x0 + 6} ${ustY - 3.2} L ${x0 + 0.5} ${ustY} L ${x0 + 6} ${ustY + 3.2}`,
        fill: 'none',
        'stroke-width': 1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      svgOge('path', {
        d: `M ${x1 - 6} ${ustY - 3.2} L ${x1 - 0.5} ${ustY} L ${x1 - 6} ${ustY + 3.2}`,
        fill: 'none',
        'stroke-width': 1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    );

    const enYazi = svgOge('text', {
      x: (x0 + x1) / 2,
      y: ustY - (kompakt ? 6 : 8),
      'text-anchor': 'middle',
      stroke: 'none',
      fill: '#2C2B28',
    });
    enYazi.textContent = `${sayiBicimle(en)} cm`;
    olcuG.appendChild(enYazi);

    // Sağ dikey ölçü çizgisi (Boy)
    const sagX = x1 + (kompakt ? 19 : 24);
    olcuG.append(
      svgOge('line', { x1: x1 + nisPay + 2, y1: y0, x2: sagX + 5, y2: y0, 'stroke-width': 0.85, opacity: '0.7' }),
      svgOge('line', { x1: x1 + nisPay + 2, y1: y1, x2: sagX + 5, y2: y1, 'stroke-width': 0.85, opacity: '0.7' }),
      svgOge('line', { x1: sagX, y1: y0 + 1, x2: sagX, y2: y1 - 1, 'stroke-width': 1 }),
      svgOge('path', {
        d: `M ${sagX - 3.2} ${y0 + 6} L ${sagX} ${y0 + 0.5} L ${sagX + 3.2} ${y0 + 6}`,
        fill: 'none',
        'stroke-width': 1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      svgOge('path', {
        d: `M ${sagX - 3.2} ${y1 - 6} L ${sagX} ${y1 - 0.5} L ${sagX + 3.2} ${y1 - 6}`,
        fill: 'none',
        'stroke-width': 1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    );

    const boyOrtaY = (y0 + y1) / 2;
    const boyYaziX = sagX + (kompakt ? 14 : 15);
    const boyYazi = svgOge('text', {
      x: boyYaziX,
      y: boyOrtaY,
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      transform: `rotate(90 ${boyYaziX} ${boyOrtaY})`,
      stroke: 'none',
      fill: '#2C2B28',
    });
    boyYazi.textContent = `${sayiBicimle(boy)} cm`;
    olcuG.appendChild(boyYazi);

    svg.appendChild(olcuG);
  }

  return { svg, hareketParcalari };
}

function hareketKonumuUygula(hareket, oran) {
  if (!hareket) return;
  const r = sinirla(oran, 0.08, 1);

  for (const parca of hareket.dugumler) {
    if (parca.tip === 'yatay') {
      parca.tulG.style.transform = `scaleX(${r})`;
      parca.kanatG.style.transform = `translateX(${(parca.yol * r).toFixed(2)}px)`;
    } else if (parca.tip === 'dikey') {
      parca.tulG.style.transform = `scaleY(${r})`;
      parca.kanatG.style.transform = `translateY(${(parca.yol * r).toFixed(2)}px)`;
    } else if (parca.tip === 'ortadan') {
      parca.solTulG.style.transform = `scaleX(${r})`;
      parca.solKanatG.style.transform = `translateX(${(parca.yol * r).toFixed(2)}px)`;
      parca.sagTulG.style.transform = `scaleX(${r})`;
      parca.sagKanatG.style.transform = `translateX(${(-parca.yol * r).toFixed(2)}px)`;
    }
  }
}

function cizimOlcusuAl() {
  if (cizimOlcu.w >= 80 && cizimOlcu.h >= 80) {
    return cizimOlcu;
  }
  const w = Math.round(el.cizimAlani.clientWidth);
  const h = Math.round(el.cizimAlani.clientHeight);
  if (w >= 80 && h >= 80) {
    cizimOlcu = { w, h };
    return cizimOlcu;
  }
  return window.innerWidth < 768 ? { w: 340, h: 232 } : { w: 520, h: 500 };
}

function cizimiGuncelle() {
  const { yon, en, boy } = durum.sonGecerliSecim;
  const { renk, tul } = durum;
  const { w, h } = cizimOlcusuAl();
  const imza = `${yon}|${en}|${boy}|${renk}|${tul}|${w}x${h}`;

  if (window.innerWidth < 768) {
    const miniImza = secimAnahtari({ ...durum.sonGecerliSecim, renk, tul });
    if (miniImza !== aktifMiniCizimImza) {
      const { svg, hareketParcalari } = sineklikSvgOlustur({
        yon, en, boy, renk, tul, oran: durum.tulOrani, kucuk: true,
      });
      aktifMiniCizimImza = miniImza;
      aktifMiniCizimHareket = hareketParcalari;
      el.miniCizim.replaceChildren(svg);
    }
  }

  const yonAd = yonBilgisi(yon).kucukAd;
  const renkAd = renkBilgisi(renk).kucukAd;
  const tulAd = tulBilgisi(tul).kucukAd;
  const aciklama = el.cizimAlani.hasAttribute('data-olcu-hatali')
    ? 'Plise sineklik teknik çizimi, ölçüler geçersiz'
    : `${yonAd} plise sineklik, ${sayiBicimle(en)} x ${sayiBicimle(boy)} cm, ${renkAd} profil, ${tulAd}`;
  el.cizimAlani.setAttribute('aria-label', aciklama);

  if (imza === aktifCizimImza && aktifCizimHareket) {
    hareketKonumuUygula(aktifCizimHareket, durum.tulOrani);
    return;
  }

  aktifCizimImza = imza;
  const { svg, hareketParcalari } = sineklikSvgOlustur({
    yon,
    en,
    boy,
    renk,
    tul,
    oran: durum.tulOrani,
    kucuk: false,
    genislik: w,
    yukseklik: h,
  });
  aktifCizimHareket = hareketParcalari;
  el.cizimAlani.replaceChildren(svg);
}

function cizimBoyutIzleyiciKur() {
  if (typeof ResizeObserver === 'undefined') return;
  let planli = 0;
  const gozlemci = new ResizeObserver((kayitlar) => {
    const kayit = kayitlar[kayitlar.length - 1];
    if (!kayit) return;
    const yeniW = Math.round(kayit.contentRect.width);
    const yeniH = Math.round(kayit.contentRect.height);
    if (yeniW < 80 || yeniH < 80) return;
    if (Math.abs(yeniW - cizimOlcu.w) < 2 && Math.abs(yeniH - cizimOlcu.h) < 2) {
      return;
    }
    cizimOlcu = { w: yeniW, h: yeniH };
    if (!planli) {
      planli = requestAnimationFrame(() => {
        planli = 0;
        cizimiGuncelle();
      });
    }
  });
  gozlemci.observe(el.cizimAlani);
}

function paylariCoz() {
  const sonuclar = {};
  let gecersizVar = false;
  let mesaj = '';

  for (const [anahtar, ham] of Object.entries(durum.payHam)) {
    const cozum = sayiCoz(ham, 2);
    if (cozum.durum !== 'gecerli') {
      gecersizVar = true;
      if (!mesaj) {
        mesaj =
          cozum.durum === 'fazla_ondalik'
            ? 'Pay değerlerinde en çok iki ondalık basamak olabilir.'
            : 'Pay kutularına geçerli bir sayı yazın.';
      }
      sonuclar[anahtar] = NaN;
    } else if (cozum.deger < 0) {
      gecersizVar = true;
      if (!mesaj) {
        mesaj = 'Pay değeri sıfırdan küçük olamaz.';
      }
      sonuclar[anahtar] = cozum.deger;
    } else {
      sonuclar[anahtar] = cozum.deger;
    }
  }

  return { degerler: sonuclar, gecersizVar, mesaj };
}

function uyariSatiriOlustur(alanSonuc) {
  const satir = document.createElement('div');
  satir.className = alanSonuc.oneri ? 'olcu-uyari-satir oneri-var' : 'olcu-uyari-satir';

  const metin = document.createElement('span');
  metin.textContent = alanSonuc.mesaj;
  satir.appendChild(metin);

  if (alanSonuc.oneri) {
    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.className = 'duzelt-dugme';
    dugme.textContent = alanSonuc.oneri.etiket;
    dugme.addEventListener('click', () => {
      if (alanSonuc.oneri.tip === 'yon_ortadan') {
        durum.yon = 'ortadan';
        const radyo = el.form.querySelector('input[name="yon"][value="ortadan"]');
        if (radyo) radyo.checked = true;
      } else if (alanSonuc.oneri.tip === 'mm_cevir') {
        const yeniMetin = sayiBicimle(alanSonuc.oneri.yeniDeger);
        if (alanSonuc.oneri.alan === 'en') {
          durum.enHam = yeniMetin;
          el.enGirdi.value = yeniMetin;
        } else {
          durum.boyHam = yeniMetin;
          el.boyGirdi.value = yeniMetin;
        }
      }
      durum.kesimKaynak = 'secim';
      ekraniGuncelle();
    });
    satir.appendChild(dugme);
  }

  return satir;
}

function alanMesajImzasi(goster, sonuc) {
  if (!goster) return '';
  const oneri = sonuc.oneri
    ? `${sonuc.oneri.tip}|${sonuc.oneri.alan ?? ''}|${sonuc.oneri.yeniYon ?? ''}|${sonuc.oneri.yeniDeger ?? ''}|${sonuc.oneri.etiket}`
    : '';
  return `${sonuc.durum}|${sonuc.mesaj}|${oneri}`;
}

function olcuUyarisiBekliyor(girdi, sonuc) {
  return bekleyenOlcu === girdi && document.activeElement === girdi && olcuYarimMi(sonuc);
}

function olcuBeklemesiniBitir() {
  clearTimeout(olcuZamanlayici);
  bekleyenOlcu = null;
}

function paneliGuncelle(kontrol, enBekliyor, boyBekliyor, fiyatBekliyor) {
  // Tül açıklaması
  el.tulAciklama.textContent = tulBilgisi(durum.tul).aciklama;

  // Adet göstergesi
  el.adetDeger.textContent = String(durum.adet);
  el.adetAzalt.disabled = durum.adet <= 1;

  // Ölçü kutularının hata durumu (boşken bağırmaz)
  const enGoster = !kontrol.en.gecerli && !kontrol.en.sessiz && !enBekliyor;
  const boyGoster = !kontrol.boy.gecerli && !kontrol.boy.sessiz && !boyBekliyor;

  el.enGirdi.setAttribute('aria-invalid', enGoster ? 'true' : 'false');
  el.boyGirdi.setAttribute('aria-invalid', boyGoster ? 'true' : 'false');

  const olcuMesajImza = `${alanMesajImzasi(enGoster, kontrol.en)}||${alanMesajImzasi(boyGoster, kontrol.boy)}`;
  if (olcuMesajImza !== aktifOlcuMesajImza) {
    aktifOlcuMesajImza = olcuMesajImza;
    el.olcuMesajlari.replaceChildren();
    if (enGoster) {
      el.olcuMesajlari.appendChild(uyariSatiriOlustur(kontrol.en));
    }
    if (boyGoster) {
      el.olcuMesajlari.appendChild(uyariSatiriOlustur(kontrol.boy));
    }
  }

  // Fiyat ve Sepete ekle düğmesi
  el.fiyatSutun.classList.toggle('soluk', fiyatBekliyor);
  if (kontrol.gecerli || fiyatBekliyor) {
    const fiyat = fiyatHesapla(durum.sonGecerliSecim);
    el.fiyatDeger.textContent = fiyat.bicimliToplam;
    el.fiyatDeger.classList.remove('hatali', 'bos');
    el.fiyatNot.hidden = false;
    el.sepeteEkleDugme.disabled = false;

    if (fiyat.indirimVar) {
      const indirimYuzde = hassasSayiBicimle(AYAR.fiyat.topluIndirimOran * 100);
      el.fiyatAltBilgi.textContent = `%${indirimYuzde} indirim, −${tlBicimle(fiyat.indirimTutar)}`;
      el.fiyatAltBilgi.className = 'fiyat-alt-bilgi indirim-var';
    } else {
      el.fiyatAltBilgi.textContent = '';
      el.fiyatAltBilgi.className = 'fiyat-alt-bilgi';
    }

    if (fiyat.gercekM2 < AYAR.fiyat.minM2) {
      const minM2Metin = hassasSayiBicimle(AYAR.fiyat.minM2);
      el.fiyatTabanNot.textContent = `${minM2Metin} m² altı, ${minM2Metin} m² sayılır`;
      el.fiyatTabanNot.hidden = false;
    } else {
      el.fiyatTabanNot.textContent = '';
      el.fiyatTabanNot.hidden = true;
    }
  } else {
    const yalnizBos = [kontrol.en, kontrol.boy].every((sonuc) => sonuc.gecerli || sonuc.sessiz);
    el.fiyatDeger.textContent = yalnizBos ? 'Ölçü bekleniyor' : 'Ölçüyü düzeltin';
    el.fiyatDeger.classList.add('hatali');
    el.fiyatDeger.classList.toggle('bos', yalnizBos);
    el.fiyatNot.hidden = true;
    el.sepeteEkleDugme.disabled = true;
    el.fiyatAltBilgi.textContent = enBekliyor ? kontrol.boy.mesaj : kontrol.ozetNeden;
    el.fiyatAltBilgi.className =
      kontrol.en.durum === 'bos' || kontrol.boy.durum === 'bos'
        ? 'fiyat-alt-bilgi'
        : 'fiyat-alt-bilgi neden-hata';
    el.fiyatTabanNot.textContent = '';
    el.fiyatTabanNot.hidden = true;
  }
}

function sepetiGuncelle() {
  const hesap = sepetHesapla(durum.sepet);
  el.sepetAdetRozet.textContent = `${hesap.toplamAdet} adet`;

  // Geri al çubuğu
  const geriAlImza = durum.sonSilinen
    ? `${durum.sonSilinen.indeks}|${durum.sonSilinen.satir.anahtar}|${durum.sonSilinen.satir.adet}`
    : '';
  if (geriAlImza !== aktifGeriAlImza) {
    aktifGeriAlImza = geriAlImza;
    if (durum.sonSilinen) {
      el.sepetGeriAl.hidden = false;
      el.sepetGeriAl.replaceChildren();
      const yazi = document.createElement('span');
      yazi.textContent = 'Satır sepetten çıkarıldı.';
      const geriDugme = document.createElement('button');
      geriDugme.type = 'button';
      geriDugme.className = 'satir-dugme';
      geriDugme.textContent = 'Geri al';
      geriDugme.addEventListener('click', () => {
        if (!durum.sonSilinen) return;
        const { satir, indeks } = durum.sonSilinen;
        const hedefIndeks = Math.min(indeks, durum.sepet.length);
        durum.sepet.splice(hedefIndeks, 0, satir);
        durum.sonSilinen = null;
        sepetiKaydet();
        ekraniGuncelle();
        const silDugmeleri = el.sepetIcerik.querySelectorAll('.sil-dugme');
        silDugmeleri[hedefIndeks]?.focus();
      });
      el.sepetGeriAl.append(yazi, geriDugme);
    } else {
      el.sepetGeriAl.hidden = true;
      el.sepetGeriAl.replaceChildren();
    }
  }

  const sepetImza =
    durum.sepet.length === 0
      ? 'bos'
      : durum.sepet.map((s) => `${s.anahtar}:${s.adet}`).join(';');
  if (sepetImza === aktifSepetImza) {
    return;
  }
  aktifSepetImza = sepetImza;

  el.sepetIcerik.replaceChildren();

  if (hesap.satirlar.length === 0) {
    const bos = document.createElement('p');
    bos.className = 'sepet-bos';
    bos.textContent = 'Sepetiniz boş. Yukarıdan ölçü seçip sepete ekleyebilirsiniz.';
    el.sepetIcerik.appendChild(bos);
    return;
  }

  const liste = document.createElement('ul');
  liste.className = 'sepet-liste';

  hesap.satirlar.forEach((satir, indeks) => {
    const li = document.createElement('li');
    li.className = 'sepet-satir';

    const onizleme = document.createElement('div');
    onizleme.className = 'sepet-kucuk-cizim';
    const { svg } = sineklikSvgOlustur({
      yon: satir.yon,
      en: satir.en,
      boy: satir.boy,
      renk: satir.renk,
      tul: satir.tul,
      oran: 0.72,
      kucuk: true,
    });
    onizleme.appendChild(svg);

    const bilgi = document.createElement('div');
    bilgi.className = 'sepet-bilgi';
    const ozet = document.createElement('p');
    ozet.className = 'sepet-ozet-yazi';
    ozet.textContent = secimOzeti(satir);

    const detay = document.createElement('p');
    detay.className = 'sepet-alt-detay';
    detay.textContent = `Birim ${tlBicimle(satir.birimTutar)}`;

    const adetKontrol = document.createElement('div');
    adetKontrol.className = 'sepet-adet-kontrol';
    adetKontrol.setAttribute('role', 'group');
    adetKontrol.setAttribute('aria-label', 'Sepet satırı adedi');

    const adetMetni = document.createElement('span');
    adetMetni.textContent = String(satir.adet);
    for (const [fark, simge, etiket] of [[-1, '−', 'Adedi azalt'], [1, '+', 'Adedi artır']]) {
      const dugme = document.createElement('button');
      dugme.type = 'button';
      dugme.className = 'satir-dugme';
      dugme.dataset.adetFarki = String(fark);
      dugme.textContent = simge;
      dugme.setAttribute('aria-label', etiket);
      if (fark < 0 && satir.adet === 1) dugme.setAttribute('aria-disabled', 'true');
      dugme.addEventListener('click', () => {
        sepetBildirimiGizle();
        const yeniSepet = sepetAdediDegistir(durum.sepet, indeks, fark);
        if (yeniSepet === durum.sepet) return;
        durum.sepet = yeniSepet;
        sepetiKaydet();
        sepetiGuncelle();
        kesimFisiniGuncelle();
        el.sepetIcerik.querySelectorAll('.sepet-satir')[indeks]
          ?.querySelector(`[data-adet-farki="${fark}"]`)?.focus({ preventScroll: true });
      });
      adetKontrol.appendChild(dugme);
      if (fark < 0) adetKontrol.appendChild(adetMetni);
    }
    bilgi.append(ozet, detay, adetKontrol);

    const islemler = document.createElement('div');
    islemler.className = 'sepet-islemler';

    const tutar = document.createElement('span');
    tutar.className = 'sepet-tutar';
    tutar.textContent = tlBicimle(satir.satirToplam);

    const kesimBtn = document.createElement('button');
    kesimBtn.type = 'button';
    kesimBtn.className = 'satir-dugme';
    kesimBtn.textContent = 'Kesim fişi';
    kesimBtn.addEventListener('click', () => {
      durum.kesimKaynak = satir.anahtar;
      kesimFisiniGuncelle();
      const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('kesim-bolumu')?.scrollIntoView({
        behavior: azalt ? 'auto' : 'smooth',
        block: 'start',
      });
    });

    const silBtn = document.createElement('button');
    silBtn.type = 'button';
    silBtn.className = 'satir-dugme sil-dugme';
    silBtn.textContent = 'Sil';
    silBtn.setAttribute('aria-label', `${secimOzeti(satir)} satırını sil`);
    silBtn.addEventListener('click', () => {
      sepetBildirimiGizle();
      const silinen = durum.sepet.splice(indeks, 1)[0];
      durum.sonSilinen = { satir: silinen, indeks };
      if (durum.kesimKaynak === silinen.anahtar) {
        durum.kesimKaynak = 'secim';
      }
      sepetiKaydet();
      ekraniGuncelle();
      el.sepetGeriAl.querySelector('button')?.focus();
    });

    islemler.append(tutar, kesimBtn, silBtn);
    li.append(onizleme, bilgi, islemler);
    liste.appendChild(li);
  });

  const alt = document.createElement('div');
  alt.className = 'sepet-alt';

  const odemeNot = document.createElement('p');
  odemeNot.className = 'odeme-kapali';
  odemeNot.textContent = 'Ödeme adımı bu örnekte kapalı';

  const toplamKutu = document.createElement('div');
  toplamKutu.className = 'sepet-toplam-kutu';

  if (hesap.indirimVar) {
    const ara = document.createElement('p');
    ara.className = 'sepet-ara-satir';
    ara.textContent = `Ara toplam: ${tlBicimle(hesap.araToplam)}`;

    const ind = document.createElement('p');
    ind.className = 'sepet-indirim-satir';
    const indirimYuzde = hassasSayiBicimle(AYAR.fiyat.topluIndirimOran * 100);
    ind.textContent = `%${indirimYuzde} toplu adet indirimi (${hesap.toplamAdet} adet): −${tlBicimle(hesap.indirimTutar)}`;

    toplamKutu.append(ara, ind);
  }

  const genel = document.createElement('p');
  genel.className = 'sepet-genel-toplam';
  genel.textContent = `Toplam: ${tlBicimle(hesap.genelToplam)}`;
  toplamKutu.appendChild(genel);

  alt.append(odemeNot, toplamKutu);
  el.sepetIcerik.append(liste, alt);
}

function kesimHedefiBul() {
  if (durum.kesimKaynak !== 'secim') {
    const sepette = durum.sepet.find((s) => s.anahtar === durum.kesimKaynak);
    if (sepette) {
      return { kaynakTip: 'sepet', urun: sepette };
    }
    durum.kesimKaynak = 'secim';
  }
  return {
    kaynakTip: 'secim',
    urun: durum.sonGecerliSecim,
  };
}

function paySonucunuGuncelle(urun, paylar, olcuGecersiz) {
  const odakli = Object.entries(el.payGirdileri).find(([, girdi]) => girdi === document.activeElement);
  if (!odakli) return;
  const sonuc = paySonucu(urun, paylar, odakli[0]);
  el.paySonucParca.textContent = sonuc.parca;
  el.paySonucDeger.textContent = (!olcuGecersiz && sonuc.netMetin) || 'Hesaplanamadı';
}

function kesimFisiniGuncelle(mevcutKontrol, olcuBekliyor = false) {
  const kontrol =
    mevcutKontrol ||
    olcuKontrol({
      yon: durum.yon,
      enHam: durum.enHam,
      boyHam: durum.boyHam,
    });

  const { kaynakTip, urun } = kesimHedefiBul();

  // Kaynak seçim çubuğu (sepette ürün varsa gösterilir; liste değişmedikçe düğmeler yeniden kurulmaz)
  const kaynakListeImza =
    durum.sepet.length === 0
      ? ''
      : durum.sepet.map((s) => s.anahtar).join(';');

  if (kaynakListeImza !== aktifKesimKaynakListeImza) {
    const odakliKaynak =
      document.activeElement instanceof HTMLElement &&
      el.kesimKaynakCubugu.contains(document.activeElement)
        ? document.activeElement.dataset.kaynak ?? null
        : null;

    aktifKesimKaynakListeImza = kaynakListeImza;

    if (durum.sepet.length > 0) {
      el.kesimKaynakCubugu.hidden = false;
      el.kesimKaynakCubugu.replaceChildren();

      const secimBtn = document.createElement('button');
      secimBtn.type = 'button';
      secimBtn.className = 'kaynak-dugme';
      secimBtn.dataset.kaynak = 'secim';
      secimBtn.textContent = 'Ekrandaki seçim';
      secimBtn.addEventListener('click', () => {
        durum.kesimKaynak = 'secim';
        kesimFisiniGuncelle();
      });
      el.kesimKaynakCubugu.appendChild(secimBtn);

      durum.sepet.forEach((satir, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kaynak-dugme';
        btn.dataset.kaynak = satir.anahtar;
        const yonAd = yonBilgisi(satir.yon).ad;
        const renkAd = renkBilgisi(satir.renk).kucukAd;
        const tulEk =
          satir.tul !== 'standart' ? `, ${tulBilgisi(satir.tul).kucukAd}` : '';
        btn.textContent = `Sepet ${idx + 1}: ${yonAd} ${sayiBicimle(satir.en)} x ${sayiBicimle(satir.boy)}, ${renkAd}${tulEk}`;
        btn.addEventListener('click', () => {
          durum.kesimKaynak = satir.anahtar;
          kesimFisiniGuncelle();
        });
        el.kesimKaynakCubugu.appendChild(btn);
      });

      if (odakliKaynak !== null) {
        for (const btn of el.kesimKaynakCubugu.querySelectorAll('button.kaynak-dugme')) {
          if (btn instanceof HTMLButtonElement && btn.dataset.kaynak === odakliKaynak) {
            btn.focus();
            break;
          }
        }
      }
    } else {
      el.kesimKaynakCubugu.hidden = true;
      el.kesimKaynakCubugu.replaceChildren();
    }
  }

  if (durum.sepet.length > 0) {
    for (const btn of el.kesimKaynakCubugu.querySelectorAll('button.kaynak-dugme')) {
      if (btn instanceof HTMLButtonElement) {
        btn.setAttribute(
          'aria-pressed',
          btn.dataset.kaynak === durum.kesimKaynak ? 'true' : 'false',
        );
      }
    }
  }

  const payCozum = paylariCoz();
  for (const [anahtar, girdi] of Object.entries(el.payGirdileri)) {
    const val = payCozum.degerler[anahtar];
    girdi.setAttribute('aria-invalid', !Number.isFinite(val) || val < 0 ? 'true' : 'false');
  }

  if (payCozum.gecersizVar) {
    el.kesimYazdirPayOzeti.textContent = '';
  } else {
    el.kesimYazdirPayOzeti.textContent =
      `Paylar (cm): Kasa eni ${hassasSayiBicimle(payCozum.degerler.kasaEni)}, ` +
      `Kasa boyu ${hassasSayiBicimle(payCozum.degerler.kasaBoyu)}, ` +
      `kanat ${hassasSayiBicimle(payCozum.degerler.kanat)}, ` +
      `tül ${hassasSayiBicimle(payCozum.degerler.tul)}`;
  }

  const olcuGecersiz = kaynakTip === 'secim' && !kontrol.gecerli;
  paySonucunuGuncelle(urun, payCozum.degerler, olcuGecersiz);
  if (olcuGecersiz) {
    el.kesimUrunOzeti.textContent = 'Ekrandaki seçim';
  } else {
    const yonAd = yonBilgisi(urun.yon).ad;
    const renkAd = renkBilgisi(urun.renk).kucukAd;
    const tulAd = tulBilgisi(urun.tul).kucukAd;
    el.kesimUrunOzeti.textContent = `${yonAd}, ${sayiBicimle(urun.en)} x ${sayiBicimle(urun.boy)} cm, ${renkAd}, ${tulAd}, ${urun.adet} adet`;
  }

  const tabloGizli = olcuGecersiz || payCozum.gecersizVar;
  el.kesimTabloKapsayici.toggleAttribute('data-gecersiz', tabloGizli);
  el.kesimUyari.classList.remove('tul-uzun');
  if (tabloGizli) {
    el.kesimUyari.hidden = olcuBekliyor && !payCozum.gecersizVar;
    el.kesimUyari.textContent = olcuGecersiz && !olcuBekliyor ?
      'Ölçü kutusunu düzeltince fiş hesaplanır' : payCozum.mesaj;
    el.yazdirDugme.disabled = true;
    return;
  }

  const fis = kesimFisiHesapla(urun, payCozum.degerler);
  el.kesimUyari.hidden = !fis.uyariVar && !fis.tulUzunUyarisi;
  el.kesimUyari.classList.toggle('tul-uzun', !fis.uyariVar && Boolean(fis.tulUzunUyarisi));
  el.kesimUyari.textContent = [fis.uyariMesaji, fis.tulUzunUyarisi].filter(Boolean).join(' ');
  el.yazdirDugme.disabled = fis.uyariVar;

  const tabloImza = fis.satirlar
    .map((s) => `${s.id}|${s.parca}|${s.hesap}|${s.netMetin}|${s.adet}|${s.hatali ? 1 : 0}`)
    .join(';');
  if (tabloImza === aktifKesimTabloImza) {
    return;
  }
  aktifKesimTabloImza = tabloImza;

  el.kesimTabloGovde.replaceChildren();
  for (const satir of fis.satirlar) {
    const tr = document.createElement('tr');
    if (satir.hatali) tr.className = 'hatali-satir';

    const tdParca = document.createElement('td');
    tdParca.textContent = satir.parca;

    const tdHesap = document.createElement('td');
    tdHesap.className = 'hesap-hucre';
    tdHesap.textContent = satir.hesap;

    const tdNet = document.createElement('td');
    tdNet.className = 'sayisal-sutun';
    tdNet.textContent = satir.netMetin;

    const tdAdet = document.createElement('td');
    tdAdet.className = 'sayisal-sutun';
    tdAdet.textContent = `${satir.adet} adet`;

    tr.append(tdParca, tdHesap, tdNet, tdAdet);
    el.kesimTabloGovde.appendChild(tr);
  }
}

function ekraniGuncelle() {
  const kontrol = olcuKontrol({
    yon: durum.yon,
    enHam: durum.enHam,
    boyHam: durum.boyHam,
  });

  if (kontrol.gecerli) {
    durum.sonGecerliSecim = {
      yon: durum.yon,
      en: kontrol.en.deger,
      boy: kontrol.boy.deger,
      renk: durum.renk,
      tul: durum.tul,
      adet: durum.adet,
    };
  }

  const enBekliyor = olcuUyarisiBekliyor(el.enGirdi, kontrol.en);
  const boyBekliyor = olcuUyarisiBekliyor(el.boyGirdi, kontrol.boy);
  const fiyatBekliyor = (enBekliyor && kontrol.boy.gecerli) ||
    (boyBekliyor && kontrol.en.gecerli);
  el.cizimAlani.classList.toggle('soluk', !kontrol.gecerli);
  el.miniCizim.classList.toggle('soluk', !kontrol.gecerli);
  el.cizimAlani.toggleAttribute('data-olcu-hatali', !kontrol.gecerli && !fiyatBekliyor);
  cizimiGuncelle();
  paneliGuncelle(kontrol, enBekliyor, boyBekliyor, fiyatBekliyor);
  sepetiGuncelle();
  kesimFisiniGuncelle(kontrol, fiyatBekliyor);
}

function sepetBildirimiKapat() {
  if (bildirimZamanlayici) {
    clearTimeout(bildirimZamanlayici);
    bildirimZamanlayici = 0;
  }
  el.sepetBildirim.classList.remove('acik', 'gizli');
  el.sepetBildirim.replaceChildren();
}

function sepetBildirimiGizle() {
  el.sepetBildirim.classList.add('gizli');
}

function sepetBildirimiGoster(eklenenAdet) {
  if (bildirimZamanlayici) {
    clearTimeout(bildirimZamanlayici);
  }

  const metin = document.createElement('span');
  metin.className = 'sepet-bildirim-metin';
  metin.textContent = `${eklenenAdet} adet sepete eklendi`;

  const gorDugme = document.createElement('button');
  gorDugme.type = 'button';
  gorDugme.className = 'sepet-bildirim-dugme';
  gorDugme.textContent = 'Sepeti gör';
  gorDugme.addEventListener('click', () => {
    sepetBildirimiKapat();
    const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('sepet-bolumu')?.scrollIntoView({
      behavior: azalt ? 'auto' : 'smooth',
      block: 'start',
    });
  });

  el.sepetBildirim.replaceChildren(metin, gorDugme);
  el.sepetBildirim.classList.remove('gizli');
  el.sepetBildirim.classList.add('acik');

  bildirimZamanlayici = window.setTimeout(() => {
    sepetBildirimiKapat();
  }, 5000);
}

function sepeteEkle() {
  const kontrol = olcuKontrol({
    yon: durum.yon,
    enHam: durum.enHam,
    boyHam: durum.boyHam,
  });
  if (!kontrol.gecerli) return;

  const yeniUrun = {
    yon: durum.yon,
    en: kontrol.en.deger,
    boy: kontrol.boy.deger,
    renk: durum.renk,
    tul: durum.tul,
    adet: durum.adet,
  };
  yeniUrun.anahtar = secimAnahtari(yeniUrun);
  const zaman = performance.now();
  if (sepetEklemeTekrarMi(sonSepetEkleme, yeniUrun.anahtar, zaman)) return;
  sonSepetEkleme = { anahtar: yeniUrun.anahtar, zaman };

  const mevcut = durum.sepet.find((s) => s.anahtar === yeniUrun.anahtar);
  if (mevcut) {
    mevcut.adet += yeniUrun.adet;
  } else {
    durum.sepet.push(yeniUrun);
  }

  durum.sonSilinen = null;
  durum.adet = 1;
  durum.kesimKaynak = yeniUrun.anahtar;
  sepetiKaydet();
  ekraniGuncelle();
  sepetBildirimiGoster(yeniUrun.adet);
}

/**
 * Mobil klavye açıkken sabit alt çubuğun içeriği kapatmasını engeller
 * ve boş yere dokununca odağı bırakarak iOS sayı klavyesinin kapanmasını sağlar.
 */
function mobilKlavyeYonetimiKur() {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  const satinKapsayici = document.querySelector('.satin-kapsayici');
  const payGirdileri = Object.values(el.payGirdileri);
  const klavyeBoyEsigi = 120;
  let frame = 0;
  let kaydirmaIstendi = false;
  let durulmaZamanlayicisi = 0;
  let tekrarZamanlayicisi = 0;
  let elleKaydirildi = false;
  let sonGorunenBoy = viewport?.height ?? window.innerHeight;
  let klavyeKapandi = false;
  let sonEn = root.clientWidth;
  let enBuyukBoy = root.clientHeight;
  let gosterZamanlayicisi = 0;
  let sonOdakCikisi = -Infinity;

  const duzenlenebilirMi = (oge) =>
    oge instanceof HTMLElement &&
    oge.matches('input[type="text"], input[type="number"], input:not([type]), textarea');

  const sayfaBoyunuOlc = (yaziOdakta, gorunenBoy) => {
    const boy = root.clientHeight;
    if (root.clientWidth !== sonEn) {
      sonEn = root.clientWidth;
      enBuyukBoy = boy;
      sonGorunenBoy = gorunenBoy;
      klavyeKapandi = false;
    }
    enBuyukBoy = yaziOdakta ? Math.max(enBuyukBoy, boy) : boy;
    return boy;
  };

  const guncelle = () => {
    frame = 0;
    const aktif = document.activeElement;
    const yaziOdakta = duzenlenebilirMi(aktif);
    const kaydir = kaydirmaIstendi;
    kaydirmaIstendi = false;
    const gorunenH = viewport?.height ?? window.innerHeight;
    const ust = viewport?.offsetTop ?? 0;
    const duzenH = window.innerHeight;
    const boy = sayfaBoyunuOlc(yaziOdakta, gorunenH);
    const sayfaKisaldi = enBuyukBoy - boy > klavyeBoyEsigi;
    const alt = sayfaKisaldi ? 0 : Math.max(0, duzenH - gorunenH - ust);
    const klavyeAcik = window.innerWidth < 768 && yaziOdakta &&
      (duzenH - gorunenH > 140 || sayfaKisaldi);
    const olcuOdakta = aktif === el.enGirdi || aktif === el.boyGirdi;
    const cubukGizli = klavyeAcik && (!olcuOdakta || gorunenH < 260);
    const paySonucAcik = klavyeAcik && payGirdileri.includes(aktif) && gorunenH >= 260;

    root.style.setProperty('--vv-height', `${gorunenH}px`);
    root.style.setProperty('--vv-top', `${ust}px`);
    root.style.setProperty('--vv-bottom', `${alt}px`);
    root.dataset.keyboardOpen = klavyeAcik ? 'true' : 'false';
    root.toggleAttribute('data-satin-gizli', cubukGizli);
    root.toggleAttribute('data-pay-sonuc', paySonucAcik);

    if (!kaydir || !yaziOdakta || window.innerWidth >= 768) return;

    // Safari'de offsetTop ile kutu aynı koordinat sisteminde olmayabilir.
    const gorunenUst = viewport ? viewport.pageTop + root.getBoundingClientRect().top : 0;
    const cubukH = cubukGizli && !paySonucAcik ? 0 : satinKapsayici?.getBoundingClientRect().height ?? 0;
    const kullanilabilirBoy = gorunenH - cubukH;
    if (kullanilabilirBoy <= 0) return;

    const kutu = aktif.getBoundingClientRect();
    const etiket = document.querySelector(`label[for="${CSS.escape(aktif.id)}"]`);
    const etiketUst = Math.min(kutu.top, etiket?.getBoundingClientRect().top ?? kutu.top);
    // Kutu sığdığı sürece altını koru ve etikete yer bırak.
    const hedefUst = Math.max(etiketUst, Math.min(kutu.top, kutu.bottom - kullanilabilirBoy));
    let hedefAlt = kutu.bottom;
    const mesaj = olcuOdakta ? el.olcuMesajlari :
      payGirdileri.includes(aktif) && !el.kesimUyari.hidden ? el.kesimUyari : null;
    if (mesaj) {
      const uyari = mesaj.getBoundingClientRect();
      if (uyari.height > 0) hedefAlt = Math.max(hedefAlt, uyari.bottom);
    }

    const ustFark = hedefUst - gorunenUst;
    const altFark = hedefAlt - (gorunenUst + kullanilabilirBoy);
    if (ustFark < 0) {
      window.scrollBy(0, Math.min(ustFark, Math.max(ustFark - 8, altFark)));
    } else if (altFark > 0 && ustFark > 0) {
      window.scrollBy(0, Math.min(ustFark, altFark + (olcuOdakta ? 8 : 12)));
    }
  };

  const planla = (kaydir = false) => {
    kaydirmaIstendi ||= kaydir;
    if (!frame) frame = requestAnimationFrame(guncelle);
  };

  const odakOlcumleriniIptalEt = () => {
    clearTimeout(durulmaZamanlayicisi);
    clearTimeout(tekrarZamanlayicisi);
    durulmaZamanlayicisi = 0;
    tekrarZamanlayicisi = 0;
    kaydirmaIstendi = false;
  };

  const durulmayiBekle = () => {
    odakOlcumleriniIptalEt();
    planla();
    if (!duzenlenebilirMi(document.activeElement) || window.innerWidth >= 768) return;

    durulmaZamanlayicisi = setTimeout(() => {
      durulmaZamanlayicisi = 0;
      planla(true);
      tekrarZamanlayicisi = setTimeout(() => {
        tekrarZamanlayicisi = 0;
        planla(true);
      }, 250);
    }, 140);
  };

  // Kaydırma yalnız başlamış bir durulma beklemesini uzatır.
  const kaydirmaBeklemesiniYenile = () => {
    if (durulmaZamanlayicisi) durulmayiBekle();
  };

  // Alt çubuğun arkasında kalan açıklamayı, üstü ekrandan çıkmadan yukarı alır.
  const cubugunUstuneAl = (oge) => {
    clearTimeout(gosterZamanlayicisi);
    const klavyeIniyor = performance.now() - sonOdakCikisi < 350;
    gosterZamanlayicisi = setTimeout(() => {
      const kutu = oge.getBoundingClientRect();
      if (window.innerWidth >= 768 || kutu.height === 0) return;
      const altFark = kutu.bottom + 8 - satinKapsayici.getBoundingClientRect().top;
      const fark = Math.min(altFark, kutu.top - 8);
      if (fark <= 0) return;
      const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: fark, behavior: azalt ? 'auto' : 'smooth' });
    }, klavyeIniyor ? 350 : 0);
  };

  const boyDegisti = () => {
    const gorunenBoy = viewport?.height ?? window.innerHeight;
    sayfaBoyunuOlc(duzenlenebilirMi(document.activeElement), gorunenBoy);
    // Pencere ve görünen alan aynı boyu ayrı ayrı bildirebilir.
    if (gorunenBoy !== sonGorunenBoy) {
      const klavyesizBoy = Math.max(window.innerHeight, enBuyukBoy);
      klavyeKapandi = gorunenBoy > sonGorunenBoy && klavyesizBoy - gorunenBoy < klavyeBoyEsigi;
      sonGorunenBoy = gorunenBoy;
    }
    if (elleKaydirildi || klavyeKapandi) {
      odakOlcumleriniIptalEt();
      planla();
      return;
    }
    durulmayiBekle();
  };

  guncelle();
  viewport?.addEventListener('resize', boyDegisti);
  viewport?.addEventListener('scroll', () => {
    planla();
    kaydirmaBeklemesiniYenile();
  });
  window.addEventListener('resize', boyDegisti);
  window.addEventListener('scroll', kaydirmaBeklemesiniYenile, { passive: true });
  // Pay uyarısı aynı input olayında yazılır ve sonraki karede ölçülür.
  document.addEventListener('input', (olay) => {
    if (!duzenlenebilirMi(olay.target)) return;
    elleKaydirildi = false;
    planla(!durulmaZamanlayicisi);
  });
  document.addEventListener('focusin', (olay) => {
    elleKaydirildi = false;
    if (duzenlenebilirMi(olay.target)) clearTimeout(gosterZamanlayicisi);
    durulmayiBekle();
  });
  document.addEventListener('touchmove', () => {
    elleKaydirildi = true;
    clearTimeout(gosterZamanlayicisi);
    odakOlcumleriniIptalEt();
  }, { passive: true });
  // Yakalama aşaması: kutunun kendi blur işleyicisinden önce yazılır.
  document.addEventListener('blur', (olay) => {
    if (duzenlenebilirMi(olay.target)) sonOdakCikisi = performance.now();
  }, true);
  document.addEventListener('focusout', () => {
    odakOlcumleriniIptalEt();
    planla(false);
    setTimeout(planla, 180, false);
  });

  // Boş alana dokununca sayı/ondalık klavyesini kapat (iOS geri/Bitti tuşu yok)
  document.addEventListener('pointerdown', (olay) => {
    const hedef = olay.target;
    if (duzenlenebilirMi(hedef)) {
      elleKaydirildi = false;
      durulmayiBekle();
      return;
    }
    const aktif = document.activeElement;
    if (!duzenlenebilirMi(aktif)) return;
    if (!(hedef instanceof Element)) return;
    if (hedef.closest('input, textarea, select, button, label, a')) return;
    aktif.blur();
  });

  return {
    mobilOdakKonumunuGuncelle: () => {
      if (!elleKaydirildi) planla(true);
    },
    cubugunUstuneAl,
  };
}

function olaylariBagla({ mobilOdakKonumunuGuncelle, cubugunUstuneAl }) {
  el.olcuYardimDugme.addEventListener('click', () => {
    const acik = el.olcuYardimSema.hidden;
    el.olcuYardimSema.hidden = !acik;
    el.olcuYardimDugme.setAttribute('aria-expanded', String(acik));
    if (acik) cubugunUstuneAl(el.olcuYardimSema);
  });

  // Yön, renk, tül radyo değişimleri
  el.form.addEventListener('change', (olay) => {
    const hedef = olay.target;
    if (!(hedef instanceof HTMLInputElement)) return;
    if (hedef.name === 'yon') {
      durum.yon = hedef.value;
      durum.kesimKaynak = 'secim';
      ekraniGuncelle();
      cubugunUstuneAl(el.olcuMesajlari);
    } else if (hedef.name === 'renk') {
      durum.renk = hedef.value;
      durum.kesimKaynak = 'secim';
      ekraniGuncelle();
    } else if (hedef.name === 'tul') {
      durum.tul = hedef.value;
      durum.kesimKaynak = 'secim';
      ekraniGuncelle();
    }
  });

  for (const [alan, girdi] of [['enHam', el.enGirdi], ['boyHam', el.boyGirdi]]) {
    girdi.addEventListener('input', () => {
      durum[alan] = girdi.value;
      durum.kesimKaynak = 'secim';
      olcuBeklemesiniBitir();
      bekleyenOlcu = girdi;
      olcuZamanlayici = setTimeout(() => {
        const uyariGizli = girdi.getAttribute('aria-invalid') !== 'true';
        bekleyenOlcu = null;
        ekraniGuncelle();
        if (uyariGizli && girdi === document.activeElement && girdi.getAttribute('aria-invalid') === 'true') {
          mobilOdakKonumunuGuncelle();
        }
      }, 900);
      ekraniGuncelle();
    });
    girdi.addEventListener('blur', () => {
      olcuBeklemesiniBitir();
      ekraniGuncelle();
      cubugunUstuneAl(el.olcuMesajlari);
    });
    girdi.addEventListener('keydown', (olay) => {
      if (olay.key === 'Enter') {
        olay.preventDefault();
        girdi.blur();
      }
    });
  }

  // Adet düğmeleri (hatalı ölçüdeyken de çalışır)
  el.adetAzalt.addEventListener('click', () => {
    if (durum.adet > 1) {
      durum.adet -= 1;
      durum.kesimKaynak = 'secim';
      ekraniGuncelle();
    }
  });
  el.adetArtir.addEventListener('click', () => {
    durum.adet += 1;
    durum.kesimKaynak = 'secim';
    ekraniGuncelle();
  });

  // Aç / kapat tül animasyonu
  el.acKapatDugme.addEventListener('click', () => {
    if (!durum.tulToplanmis) {
      durum.tulToplanmis = true;
      durum.tulOrani = 0.11;
    } else {
      durum.tulToplanmis = false;
      durum.tulOrani = 1;
    }
    el.acKapatDugme.setAttribute('aria-pressed', durum.tulToplanmis ? 'true' : 'false');
    hareketKonumuUygula(aktifCizimHareket, durum.tulOrani);
    hareketKonumuUygula(aktifMiniCizimHareket, durum.tulOrani);
  });

  // Sepete ekle (form submit)
  el.form.addEventListener('submit', (olay) => {
    olay.preventDefault();
    if (
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== el.sepeteEkleDugme
    ) {
      document.activeElement.blur();
    }
    if (bekleyenOlcu) {
      olcuBeklemesiniBitir();
      ekraniGuncelle();
    }
    sepeteEkle();
    el.sepeteEkleDugme.focus({ preventScroll: true });
  });

  // Geri / ileri önbelleğinden dönüşte kutular ve ekran aynı şeyi göstersin
  window.addEventListener('pageshow', (olay) => {
    if (!olay.persisted) return;
    if (depolamaAktif) {
      durum.sepet = sepetiYukle();
      durum.sonSilinen = null;
    }
    formdanDurumaEsitle();
    ekraniGuncelle();
  });

  // Kesim fişi pay kutuları
  for (const [anahtar, girdi] of Object.entries(el.payGirdileri)) {
    girdi.addEventListener('input', () => {
      durum.payHam[anahtar] = girdi.value;
      kesimFisiniGuncelle();
    });
    girdi.addEventListener('focus', () => kesimFisiniGuncelle());
    girdi.addEventListener('keydown', (olay) => {
      if (olay.key === 'Enter') {
        olay.preventDefault();
        girdi.blur();
      }
    });
  }

  // Fişi yazdır
  window.addEventListener('beforeprint', () => {
    const tarih = new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date());
    el.kesimYazdirTarihi.textContent = `, ${tarih}`;
  });
  el.yazdirDugme.addEventListener('click', () => {
    if (el.yazdirDugme.disabled) return;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.print();
  });
}

function formuBaslangicaDondur() {
  el.form.reset();
  for (const [anahtar, girdi] of Object.entries(el.payGirdileri)) {
    girdi.value = hassasSayiBicimle(AYAR.varsayilanPaylar[anahtar]);
  }
}

function formdanDurumaEsitle() {
  const seciliYon = el.form.querySelector('input[name="yon"]:checked');
  if (seciliYon instanceof HTMLInputElement && Object.hasOwn(AYAR.sinirlar, seciliYon.value)) {
    durum.yon = seciliYon.value;
  }
  const seciliRenk = el.form.querySelector('input[name="renk"]:checked');
  if (
    seciliRenk instanceof HTMLInputElement &&
    AYAR.renkler.some((r) => r.id === seciliRenk.value)
  ) {
    durum.renk = seciliRenk.value;
  }
  const seciliTul = el.form.querySelector('input[name="tul"]:checked');
  if (
    seciliTul instanceof HTMLInputElement &&
    AYAR.tuller.some((t) => t.id === seciliTul.value)
  ) {
    durum.tul = seciliTul.value;
  }
  durum.enHam = el.enGirdi.value;
  durum.boyHam = el.boyGirdi.value;
  for (const [anahtar, girdi] of Object.entries(el.payGirdileri)) {
    durum.payHam[anahtar] = girdi.value;
  }
}

function baslat() {
  formuBaslangicaDondur();
  durum.sepet = sepetiYukle();
  const mobilKlavye = mobilKlavyeYonetimiKur();
  cizimBoyutIzleyiciKur();
  olaylariBagla(mobilKlavye);
  ekraniGuncelle();
}

baslat();
