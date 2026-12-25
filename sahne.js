'use strict';

(function (global) {
  const EN_COK_COZME = 2, YUMUSATMA_MS = 90, PARALAKS_MS = 110, GECIS_MS = 200;
  const FARE_MS = 220, GIRIS_BEKLEME_MS = 4000, GIRIS_BIRAKMA_MS = 200, BELIRME_PX = 14;
  const AG_BEKLEME_MS = 2000, AG_BEKLEME_EN_COK_MS = 8000, COZME_BEKLEME_MS = 8000, GORSEL_BEKLEME_MS = 8000, DURGUN_MS = 12000;
  const ISI_OPAKLIK = 0.004, ISI_KARE = 2, ISI_EKRAN_YUZDE = -0.03, ISI_YAZI_PX = -0.02;
  // Adın oturduğu üst çizgi (--ad-cizgisi) ve dikey kadraj koşulu sahne.css'te de aynı.
  const AD_CIZGISI = [0.11, 60, 76], CUBUK_ALTI = 58, DIKEY_KADRAJ = '(max-aspect-ratio: 9/10)';
  // Çubuğun altında kalan en az pay ve yarım ekran kadrajı da sahne.css'te aynı.
  const UST_PAY = [0.135, 64, 78], ICERIK_PAYI = 0.18;
  const ORTA_BOY = [0.5625, 0.635, 260, 0.895];
  const ORTA_KADRAJ = 'screen and (min-aspect-ratio: 90001/100000) and (max-aspect-ratio: 139999/100000)';
  const BETIK = document.currentScript?.src;
  const SURUM = (() => { try { return BETIK ? new URL(BETIK).search : ''; } catch { return ''; } })();
  // Çözülebiliyorsa tarayıcı kareleri de çözer.
  const AVIF_DENEMESI = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBIAAAAAAAE2NvbHJuY2x4AAEAAgAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAK21kYXQSAAoHOAA2kBAgaTIWGsJi5OYYYYFAAACQNY47czpVYSlTyA==';
  const sinir = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const yum = t => { t = sinir(t); return t * t * (3 - 2 * t); };
  const sayi = (d, v) => { const n = parseFloat(d); return Number.isFinite(n) ? n : v; };
  const opYaz = op => (op === 0 ? '0' : op === 1 ? '1' : op.toFixed(4));
  const paketDurumu = () => ({ alinan: 0, kesilen: 0, sira: 0, dusme: 0, veri: null, bitti: false });

  function sonKareAraligi(bilgi) {
    const no = bilgi.adet - 1;
    const yer = bilgi.sira[1] === no ? 1 : bilgi.sira.indexOf(no);
    if (yer < 0) return null;
    let bas = 0;
    for (let i = 0; i < yer; i++) bas += bilgi.bayt[i] || 0;
    const boy = bilgi.bayt[yer] || 0;
    return boy > 0 ? { no, bas, boy } : null;
  }

  function blobCoz(blob) {
    const yedek = () => {
      const url = URL.createObjectURL(blob), img = new Image();
      img.decoding = 'async'; img.src = url; img._url = url;
      return img.decode().then(() => img, h => { URL.revokeObjectURL(url); throw h; });
    };
    return typeof createImageBitmap === 'function' ? createImageBitmap(blob).catch(yedek) : yedek();
  }

  function kareKapat(k) {
    if (!k) return;
    if (typeof k.close === 'function') k.close();
    else if (k._url) URL.revokeObjectURL(k._url);
  }

  // Safari kareyi sayfada çözünce kaydırma takılır: çözme işçide, işçi bozulursa sayfada.
  function cozucuKur(adet) {
    const bekleyen = new Map();
    let isciler = [], sonNo = 0;
    const birak = () => {
      isciler.forEach(i => i.isci.terminate()); isciler = [];
      bekleyen.forEach(b => { clearTimeout(b.sure); b.bitir(null); }); bekleyen.clear();
    };
    const kur = () => {
      const adres = new URL('kare-coz.js', BETIK); adres.search = new URL(BETIK).search;
      for (let n = 0; n < adet; n++) {
        const i = { isci: new Worker(adres), yuk: 0 };
        i.isci.onmessage = ({ data: { no, kare } }) => {
          const b = bekleyen.get(no);
          if (!b) { kareKapat(kare); return; }
          clearTimeout(b.sure); bekleyen.delete(no); i.yuk--; b.bitir(kare);
        };
        i.isci.onerror = i.isci.onmessageerror = birak;
        isciler.push(i);
      }
    };
    if (BETIK && typeof Worker === 'function' && typeof createImageBitmap === 'function') {
      try { kur(); } catch { birak(); }
    }
    const isciyeSor = blob => new Promise(bitir => {
      const i = isciler.reduce((a, b) => (b.yuk < a.yuk ? b : a)), no = ++sonNo, b = { bitir, sure: 0 };
      // İki yarım süre: uykudan dönen sekmede sayaç, işçinin cevabından önce dolmasın.
      b.sure = setTimeout(() => { b.sure = setTimeout(birak, COZME_BEKLEME_MS / 2); }, COZME_BEKLEME_MS / 2);
      bekleyen.set(no, b); i.yuk++;
      i.isci.postMessage({ no, blob });
    });
    return {
      // İşçinin çözemediğini sayfa çözerse kusur işçidedir; bozuk kare işçiyi kapatmaz.
      coz: blob => (isciler.length ? isciyeSor(blob).then(k => k || blobCoz(blob).then(y => { birak(); return y; })) : blobCoz(blob)),
      birak
    };
  }

  function gorunurluk(aralik, p) {
    if (!aralik) return 1;
    const [a, b, c, d] = aralik;
    if (aralik.length === 4) {
      if (p <= a || p >= d) return 0;
      return p < b ? yum((p - a) / Math.max(1e-4, b - a)) : p <= c ? 1 : 1 - yum((p - c) / Math.max(1e-4, d - c));
    }
    return p < a || p >= c ? 0 : p <= b ? 1 : 1 - yum((p - b) / Math.max(1e-4, c - b));
  }

  function sahneleriKur(ayarlar = {}) {
    const kok = ayarlar.kok || document;
    const kareSonrasi = typeof ayarlar.kareSonrasi === 'function' ? ayarlar.kareSonrasi : null;
    const veriTasarrufu = Boolean(navigator.connection?.saveData);
    const hareketMedya = matchMedia('(prefers-reduced-motion: reduce)');
    const inceIsaretci = matchMedia('(pointer: fine)');
    const dokunmatik = matchMedia('(pointer: coarse)');
    const dikeyMedya = matchMedia(DIKEY_KADRAJ), ortaMedya = matchMedia(ORTA_KADRAJ), baskiMedya = matchMedia('print');
    // svh yoksa sahne boyları hesaplanamaz; afiş ve metin kalır.
    const svhVar = Boolean(global.CSS?.supports?.('height', '100svh'));
    let azalt = hareketMedya.matches;

    const olcuEl = document.createElement('div');
    olcuEl.className = 'sahne-olcu';
    olcuEl.setAttribute('aria-hidden', 'true');
    document.body.append(olcuEl);

    let toplamCozulmus = 0, etkinCozme = 0, inen = null, raf = 0, sonZaman = 0;
    let kaydirmaY = scrollY, ekranBoyu = innerHeight, fareX = 0, fareY = 0, fareGeldi = false;
    let ilkBosPlanlandi = false, tumBilgilerIstendi = false, afisIstendi = false, kaydirildi = false;
    let yokEdildi = false, cozucu = null;
    let agHata = 0, agSayaci = 0, okunan = null, okumaRaf = 0, olcumEni = innerWidth;
    const gorselKayit = new Map(), gorselSureleri = new Set();
    const cozulmusSiniri = () => (dokunmatik.matches || innerWidth < 760 ? 10 : 24);

    const sahneler = [...kok.querySelectorAll('.sahne')].map((bolum, indis) => {
      const sabit = bolum.querySelector('.sahne-sabit'), ic = bolum.querySelector('.sahne-ic'), gorsel = bolum.querySelector('.sahne-gorsel');
      const tuval = bolum.querySelector('.sahne-tuval'), ekran = bolum.querySelector('.sahne-ekran'), afisImg = bolum.querySelector('.sahne-afis img');
      const ilkStil = bolum.style.cssText, ds = bolum.dataset, hamYol = (ds.yol || '').trim();
      const yol = hamYol ? (hamYol.endsWith('/') ? hamYol : `${hamYol}/`) : '';
      const sayilar = (d, ...varsayilan) => { const l = (d || '').split(',').map(Number); return d && l.every(Number.isFinite) ? l : varsayilan; };
      const [odakBas, odakSon = odakBas] = sayilar(ds.odakX, 0.5);
      if (ds.yolBoyu) {
        const d = ds.yolBoyu.trim();
        bolum.style.setProperty('--sahne-yol', /^\d+(\.\d+)?$/.test(d) ? `${d}svh` : d);
      }
      const isaretler = [...bolum.querySelectorAll('[data-isaret]')].map(el => {
        const g = el.dataset.gorun ? el.dataset.gorun.split(',').map(Number).filter(Number.isFinite) : null;
        return { el, sira: parseInt(el.dataset.isaret, 10) || 0, gorun: g?.length >= 3 ? g : null, op: '' };
      });
      const yazilar = [...bolum.querySelectorAll('[data-belir], [data-sil]')].map(el => {
        const sil = el.dataset.sil !== undefined, [a, b] = sayilar(sil ? el.dataset.sil : el.dataset.belir, 0, 0);
        return { el, sil, a, b, op: '' };
      });
      const [girisTepe, girisSure] = sayilar(ds.giris, 0, 0);
      const etkin = Boolean(yol && sabit && gorsel && tuval && !veriTasarrufu && svhVar);
      if (etkin) bolum.classList.add('sahne-etkin');
      const s = {
        indis, bolum, ilkStil, sabit, ic, gorsel, tuval, ekran, afisImg, isaretler, yazilar, ctx: tuval?.getContext('2d') || null,
        ad: ds.sahne || bolum.id || String(indis), yol,
        odak: [odakBas, odakSon], odakAra: sayilar(ds.odakAra, 0, 1), odakDar: sayi(ds.odakXDar, odakBas), odakY: sinir(sayi(ds.odakY, 0.5)),
        adUst: sayi(getComputedStyle(bolum).getPropertyValue('--ad-ust'), 0.13),
        bindirme: ds.bindirme !== undefined, ortulme: 0, sabitBoy: 0, kaymaPayi: 0,
        giris: girisTepe > 0 && girisSure > 0 ? { tepe: girisTepe, sure: girisSure, istek: 0, hazir: false, bas: 0, birak: 0, bitti: false } : null,
        fare: Math.max(0, sayi(ds.fare, 0)), fareEk: 0,
        devir: sinir(sayi(ds.devir, 0.8), 0.05, 1), kayma: ds.kayma !== undefined ? sayi(ds.kayma, 0) : null,
        kose: Math.max(0, sayi(ds.kose, 0)), paralaks: Math.max(0, sayi(ds.paralaks, 0)),
        etkin, basarisiz: !etkin, baslangic: 0, boy: 0, mesafe: 1, en: 0, boyGorsel: 0, dpr: 1,
        yon: 'y', yer: null, tasma: 1, bilgi: null, bilgiIstendi: false, bilgiDusme: 0, yuklemeBasladi: false,
        sablonAcildi: false, ekranImg: null, ekranOp: '', ekranTik: '', isinma: 0, p: undefined, gp: undefined, hedef: 0,
        yonHareket: 1, cizilenKare: -1, cizilenYon: '', cizilenOx: 0, gecis: null, px: 0, py: 0, yenidenCiz: true, uzak: false,
        bloblar: { y: [], d: [] }, paket: { y: paketDurumu(), d: paketDurumu() },
        cozuldu: false, cozmeHata: 0,
        yuklenen: { y: 0, d: 0 }, cozulmus: new Map(), cozuluyor: new Set()
      };
      s.yenile = () => { s.yenidenCiz = true; kareIste(); };
      return s;
    });

    const etkinVar = sahneler.some(s => s.etkin);
    const masa = kok.querySelector('.icerik.masa');
    const ornekler = kok.querySelector('.icerik.ornekler');
    const kapanis = kok.querySelector('.icerik.kapanis');
    const ornekEkranlar = ornekler ? [...ornekler.querySelectorAll('.tablet-ekran img')] : [];
    const altBolumler = [
      masa && { el: masa, gorseller: [...masa.querySelectorAll('.baski img'), ...masa.querySelectorAll('.masa-isigi img')] },
      ornekler && { el: ornekler, gorseller: [ornekler.querySelector('.cihaz > picture img'), ornekEkranlar[0]].filter(Boolean), ekSecim: ornekEkranlar.slice(1) },
      kapanis && { el: kapanis, gorseller: [kapanis.querySelector('.cihaz img')].filter(Boolean) }
    ].filter(Boolean).map(b => ({ ...b, baslangic: 0, boy: 0, etkinGorseller: b.gorseller }));
    const bolumUzaklik = b => Math.max(0, b.baslangic - (kaydirmaY + ekranBoyu), kaydirmaY - (b.baslangic + b.boy));
    const hizmetler = kok.querySelector('.hizmetler');
    const hizmetGozlemci = hizmetler && typeof ResizeObserver === 'function'
      ? new ResizeObserver(() => { if (!yokEdildi) altBolumOlc(); })
      : null;

    const uzaklik = s => Math.max(0, s.baslangic - (kaydirmaY + ekranBoyu), kaydirmaY - (s.baslangic + s.boy));
    // Gelen sahne afişle durur, etkin sahne pencere kadar, örtülen sahne yalnız son kareyi çözer.
    const evre = s => (s.baslangic - kaydirmaY > 0.35 * ekranBoyu ? 'gelen' : kaydirmaY > s.baslangic + s.mesafe + 1 ? 'giden' : 'etkin');
    const oncelik = s => { const e = evre(s); return e === 'etkin' ? -1 : uzaklik(s) + (e === 'giden' ? ekranBoyu : 0); };
    const hedefKare = (s, p = s.gp ?? s.hedef) => { const a = s.bilgi?.[s.yon]?.adet || 0; return a <= 1 ? 0 : Math.round(sinir(p / s.devir) * (a - 1)); };
    const kareSil = (s, i) => { const k = s.cozulmus.get(i); if (k) { kareKapat(k); s.cozulmus.delete(i); toplamCozulmus--; } };
    const cozulmusTemizle = s => { s.cozulmus.forEach(kareKapat); toplamCozulmus -= s.cozulmus.size; s.cozulmus.clear(); s.cozuluyor.clear(); };

    function pencere(s, hk = hedefKare(s)) {
      const adet = s.bilgi?.[s.yon]?.adet || 0, e = evre(s);
      if (!adet || e === 'gelen') return [0, -1];
      if (e === 'giden') return uzaklik(s) <= 1.5 * ekranBoyu ? [adet - 1, adet - 1] : [0, -1];
      // İki kare payı, üstte kalan sahnelerin son karesi için.
      const w = Math.min(cozulmusSiniri() - 2, adet), geri = Math.floor((w - 1) / 3);
      const minK = s.yonHareket >= 0 ? Math.max(0, hk - geri) : Math.max(0, Math.min(adet - 1, hk + geri) - w + 1);
      const maxK = Math.min(adet - 1, minK + w - 1);
      return [Math.max(0, maxK - w + 1), maxK];
    }

    function bellekBudama() {
      for (const s of sahneler) {
        if (!s.cozulmus.size) continue;
        const [minK, maxK] = pencere(s);
        for (const k of [...s.cozulmus.keys()]) if (k < minK || k > maxK) kareSil(s, k);
      }
    }

    function tuvalBosalt(s) {
      s.ctx?.clearRect(0, 0, s.tuval.width, s.tuval.height);
      s.cizilenKare = -1; s.cizilenYon = ''; s.gecis = null;
    }

    function ineniBirak() {
      if (!inen) return;
      const is = inen;
      inen = null;
      is.iptal.abort();
    }

    // Sahneler afişe dönünce boyları kısalır; okunan bölüm yerinde kalsın.
    function sahneleriDusur(liste) {
      const dusenler = liste.filter(s => !s.basarisiz);
      if (!dusenler.length) return;
      if (inen && dusenler.includes(inen.s)) ineniBirak();
      const bolumler = [...sahneler.map(s => s.bolum), sahneler[sahneler.length - 1].bolum.nextElementSibling].filter(Boolean);
      const cipa = bolumler.filter(b => b.getBoundingClientRect().top <= 1).pop();
      const cipaUstu = !cipa || dusenler.some(s => s.bolum === cipa) ? 0 : cipa.getBoundingClientRect().top;
      for (const s of dusenler) {
        s.basarisiz = true; s.etkin = false;
        s.bolum.classList.remove('sahne-etkin');
        cozulmusTemizle(s);
        tuvalBosalt(s);
        s.ekranImg?.removeEventListener('load', s.yenile);
        s.ekranOp = ''; s.ekranTik = '';
        s.paket.y.veri = s.paket.d.veri = null;
        s.bolum.style.cssText = s.ilkStil;
        [s.ic, s.gorsel, s.ekran, ...s.isaretler.map(i => i.el), ...s.yazilar.map(y => y.el)].forEach(el => el?.removeAttribute('style'));
      }
      const kayma = cipa ? cipa.getBoundingClientRect().top - cipaUstu : 0;
      if (Math.abs(kayma) > 1) scrollBy({ top: kayma, behavior: 'instant' });
      olc(true);
    }

    function cozmePompala() {
      if (yokEdildi || etkinCozme >= EN_COK_COZME) return;
      const sirali = sahneler.filter(s => !s.basarisiz && s.bilgi?.[s.yon] && uzaklik(s) <= 1.5 * ekranBoyu).sort((a, b) => oncelik(a) - oncelik(b));
      for (const s of sirali) {
        const yon = s.yon, hk = hedefKare(s), [minK, maxK] = pencere(s, hk), adaylar = [];
        const ekle = i => { if (i >= minK && i <= maxK) adaylar.push(i); };
        ekle(hk);
        for (let d = 1; d < s.bilgi[yon].adet; d++) { ekle(hk + d * s.yonHareket); ekle(hk - d * s.yonHareket); }
        for (const i of adaylar) {
          if (etkinCozme >= EN_COK_COZME) return;
          if (s.cozulmus.has(i) || s.cozuluyor.has(i) || !s.bloblar[yon][i]) continue;
          if (!cozucu) cozucu = cozucuKur(dokunmatik.matches ? 1 : 2);
          s.cozuluyor.add(i); etkinCozme++;
          cozucu.coz(s.bloblar[yon][i]).then(bmp => {
            s.cozuluyor.delete(i); etkinCozme--; s.cozuldu = true;
            const [gMin, gMax] = pencere(s);
            if (yokEdildi || s.basarisiz || s.yon !== yon || i < gMin || i > gMax || s.cozulmus.has(i)) kareKapat(bmp);
            else { s.cozulmus.set(i, bmp); toplamCozulmus++; bellekBudama(); s.yenidenCiz = true; kareIste(); }
            cozmePompala();
          }, () => {
            s.cozuluyor.delete(i); etkinCozme--; s.bloblar[yon][i] = null;
            if (!yokEdildi && !s.cozuldu && ++s.cozmeHata >= Math.min(3, s.bilgi[yon].adet)) sahneleriDusur([s]);
            cozmePompala();
          });
        }
      }
    }

    const gorselTamam = img => Boolean(img && img.complete && img.naturalWidth);

    function gorselBekliyor(img) {
      if (!img || gorselTamam(img)) return false;
      const k = gorselKayit.get(img);
      return !k || (k.durum === 'iniyor' && !k.zamanAsimi);
    }

    function gorselBitir(img, durum, bildir = true) {
      const k = gorselKayit.get(img);
      if (!k || k.durum !== 'iniyor') return;
      k.durum = durum;
      if (k.sure) { clearTimeout(k.sure); gorselSureleri.delete(k.sure); k.sure = 0; }
      const liste = k.bildirimler;
      k.bildirimler = [];
      if (durum === 'bitti') liste.forEach(f => f());
      if (bildir && !yokEdildi) indirmePompala();
    }

    function gorselSifirla(img) {
      const k = gorselKayit.get(img);
      if (k?.sure) { clearTimeout(k.sure); gorselSureleri.delete(k.sure); }
      gorselKayit.delete(img);
    }

    // Görseli eager yapar ve bitişini izler; bitti / hata / 8 sn zaman aşımında true döner.
    function gorselIste(img, bitti, zorlaIzle = false) {
      if (!img) return true;
      if (!zorlaIzle && gorselTamam(img)) {
        const k = gorselKayit.get(img);
        if (k && k.durum === 'iniyor') gorselBitir(img, 'bitti', false);
        else if (!k) gorselKayit.set(img, { durum: 'bitti', zamanAsimi: false, sure: 0, bildirimler: [] });
        bitti?.();
        return true;
      }
      let k = gorselKayit.get(img);
      if (k) {
        if (bitti && k.durum === 'iniyor' && !k.bildirimler.includes(bitti)) k.bildirimler.push(bitti);
        return k.durum !== 'iniyor' || k.zamanAsimi;
      }
      if (!zorlaIzle && img.isConnected && img.getAttribute('loading') !== 'lazy' && img.complete && !img.naturalWidth && img.currentSrc) {
        gorselKayit.set(img, { durum: 'hata', zamanAsimi: false, sure: 0, bildirimler: [] });
        return true;
      }
      k = { durum: 'iniyor', zamanAsimi: false, sure: 0, bildirimler: bitti ? [bitti] : [] };
      gorselKayit.set(img, k);
      img.addEventListener('load', () => { if (gorselKayit.get(img) === k) gorselBitir(img, 'bitti', true); }, { once: true });
      img.addEventListener('error', () => { if (gorselKayit.get(img) === k) gorselBitir(img, 'hata', true); }, { once: true });
      if (img.loading === 'lazy') img.loading = 'eager';
      if (!zorlaIzle && gorselTamam(img)) {
        gorselBitir(img, 'bitti', false);
        return true;
      }
      k.sure = setTimeout(() => {
        gorselSureleri.delete(k.sure);
        k.sure = 0;
        if (!yokEdildi && gorselKayit.get(img) === k && k.durum === 'iniyor') {
          k.zamanAsimi = true;
          indirmePompala();
        }
      }, GORSEL_BEKLEME_MS);
      gorselSureleri.add(k.sure);
      return false;
    }

    // Kesintide indirme artan aralıkla yeniden denenir, ilk baytta sürer.
    function agBekle() {
      if (agSayaci || yokEdildi) return;
      agSayaci = setTimeout(agDevam, Math.min(AG_BEKLEME_EN_COK_MS, AG_BEKLEME_MS * 2 ** agHata++));
    }

    function agDevam() {
      clearTimeout(agSayaci); agSayaci = 0;
      if (yokEdildi || document.hidden) return;
      for (const s of sahneler) if (tumBilgilerIstendi || s.yuklemeBasladi || s.indis === 0) bilgiIste(s);
      indirmePompala();
    }

    function gorselYenidenIste(g, bitti) {
      if (!g.complete || g.naturalWidth || !g.currentSrc) return;
      gorselSifirla(g);
      gorselIste(g, bitti, true);
      g.src = g.getAttribute('src');
    }

    function agGeldi() {
      agHata = 0;
      // Kesintide düşen sahne ve alt bölüm görsellerini tarayıcı kendisi yeniden istemez.
      for (const s of sahneler) for (const g of s.bolum.querySelectorAll('img')) gorselYenidenIste(g, s.yenile);
      for (const b of altBolumler) {
        for (const g of b.gorseller) gorselYenidenIste(g);
        if (b.ekSecim) for (const g of b.ekSecim) if (g.loading === 'eager') gorselYenidenIste(g);
      }
      agDevam();
    }

    // 404 ve bozuk JSON kalıcıdır (null); kopan bağlantı ve sunucu hatası yeniden denenir (undefined).
    function agdanAl(adres) {
      const iptal = new AbortController();
      const sure = setTimeout(() => iptal.abort(), DURGUN_MS);
      return fetch(adres, { signal: iptal.signal })
        .then(y => (y.ok ? y.json() : y.status === 404 ? null : undefined))
        .catch(h => (h instanceof SyntaxError ? null : undefined))
        .then(veri => {
          clearTimeout(sure);
          if (veri !== undefined && agHata) agGeldi();
          return veri;
        });
    }

    function kareKaydet(s, yon, no, dilim) {
      if (s.bloblar[yon][no]) return false;
      if (s.bloblar[yon][no] === undefined) s.yuklenen[yon]++;
      s.bloblar[yon][no] = new Blob([dilim], { type: 'image/avif' });
      return true;
    }

    // Kareler kadraj başına tek pakette, seyrekten sıkı iner: yavaş ya da gecikmeli hatta istek sayısı az, hareket baştan sona var.
    async function paketIndir(s, yon, sonKareMi = false) {
      const bilgi = s.bilgi?.[yon], p = s.paket[yon];
      if (!bilgi || p.bitti) return;
      const toplam = bilgi.bayt.reduce((a, b) => a + b, 0);
      if (p.alinan >= toplam) { p.bitti = true; p.veri = null; indirmePompala(); return; }
      const onAralik = sonKareMi ? sonKareAraligi(bilgi) : null;
      if (sonKareMi && (!onAralik || s.bloblar[yon][onAralik.no] !== undefined)) { indirmePompala(); return; }
      const is = { s, yon, onKare: Boolean(onAralik), iptal: new AbortController() };
      inen = is;
      const etkinMi = () => !yokEdildi && !s.basarisiz && inen === is;
      let durgunSayac = 0, govdeAkisi = !onAralik;
      const durgunSifirla = () => {
        clearTimeout(durgunSayac);
        durgunSayac = setTimeout(() => { if (inen === is) is.iptal.abort(); }, DURGUN_MS);
      };
      let durum = 'dusme', konum = 0, onVeri = null, onKonum = 0, onBitti = false;
      const parcaIsle = parca => {
        if (!etkinMi()) return false;
        if (!parca.byteLength) return true;
        durgunSifirla();
        if (!govdeAkisi) {
          const kalan = onAralik.boy - onKonum;
          if (kalan > 0) {
            const dilim = parca.byteLength > kalan ? parca.subarray(0, kalan) : parca;
            onVeri.set(dilim, onKonum);
            onKonum += dilim.byteLength;
          }
          if (!onBitti && onKonum >= onAralik.boy) {
            onBitti = true; p.dusme = 0;
            if (kareKaydet(s, yon, onAralik.no, onVeri)) { girisDenetle(s); cozmePompala(); }
          }
          if (agHata && !onBitti) agGeldi();
          return true;
        }
        const kalan = toplam - konum;
        if (kalan > 0) {
          const dilim = parca.byteLength > kalan ? parca.subarray(0, kalan) : parca;
          p.veri.set(dilim, konum);
          konum += dilim.byteLength;
        }
        if (konum > p.alinan) {
          p.alinan = konum; p.dusme = 0;
          let cikti = false;
          while (p.sira < bilgi.bayt.length && p.kesilen + bilgi.bayt[p.sira] <= p.alinan) {
            const boy = bilgi.bayt[p.sira], a = p.kesilen, b = a + boy, no = bilgi.sira[p.sira];
            p.kesilen = b; p.sira++;
            if (kareKaydet(s, yon, no, p.veri.subarray(a, b))) cikti = true;
          }
          if (onAralik && is.onKare && s.bloblar[yon][onAralik.no] !== undefined) is.onKare = false;
          if (cikti) { girisDenetle(s); cozmePompala(); }
        }
        if (agHata && p.alinan < toplam) agGeldi();
        return true;
      };
      try {
        const baslangic = onAralik ? onAralik.bas : p.alinan, secenek = { signal: is.iptal.signal, priority: 'low' };
        if (onAralik) secenek.headers = { Range: `bytes=${onAralik.bas}-${onAralik.bas + onAralik.boy - 1}` };
        else if (baslangic > 0) secenek.headers = { Range: `bytes=${baslangic}-` };
        durgunSifirla();
        const cevap = await fetch(`${s.yol}${bilgi.paket}`, secenek);
        if (!etkinMi()) return;
        if (cevap.status === 404) {
          durum = '404';
        } else if (cevap.status === 200 || cevap.status === 206) {
          let uygun = true;
          if (cevap.status === 206) {
            const aralik = cevap.headers.get('Content-Range') || '';
            const beklenen = onAralik ? `bytes ${onAralik.bas}-${onAralik.bas + onAralik.boy - 1}/` : `bytes ${baslangic}-`;
            if (!aralik.startsWith(beklenen)) {
              uygun = false;
              cevap.body?.cancel?.().catch(() => {});
            } else if (onAralik) {
              onVeri = new Uint8Array(onAralik.boy);
            } else {
              konum = baslangic;
              if (!p.veri) p.veri = new Uint8Array(toplam);
            }
          } else {
            govdeAkisi = true;
            konum = 0;
            if (!p.veri) p.veri = new Uint8Array(toplam);
          }
          if (uygun) {
            if (cevap.body) {
              const okuyucu = cevap.body.getReader();
              while (true) {
                const { done, value } = await okuyucu.read();
                if (!etkinMi()) { okuyucu.cancel().catch(() => {}); return; }
                if (done) break;
                if (value && !parcaIsle(value)) { okuyucu.cancel().catch(() => {}); return; }
              }
            } else {
              const tampon = await cevap.arrayBuffer();
              if (!etkinMi()) return;
              parcaIsle(new Uint8Array(tampon));
            }
          }
        }
      } catch {
        // Ağ hatası, durgunluk veya bırakılma: sonuç çıkışta işlenir.
      } finally {
        clearTimeout(durgunSayac);
        if (govdeAkisi) {
          if (p.alinan >= toplam) { p.bitti = true; p.veri = null; durum = 'bitti'; }
          else if (p.alinan === p.kesilen) p.veri = null;
        } else if (onBitti && durum !== '404') {
          durum = 'parca';
        }
        const bizim = inen === is;
        if (bizim) inen = null;
        if (!bizim || yokEdildi || s.basarisiz) return;
        if (durum === 'bitti' || durum === 'parca') {
          if (agHata) agGeldi();
          else indirmePompala();
        } else if (durum === '404') {
          p.bitti = true; p.veri = null;
          if (!s.yuklenen[yon]) sahneleriDusur([s]);
          if (agHata) agGeldi();
          else indirmePompala();
        } else {
          p.dusme++;
          agBekle();
        }
      }
    }

    // Bulunulan sahneden başlayıp ileri doğru, sonra baştakiler.
    function siraliSahneler() {
      const etkinler = sahneler.filter(s => !s.basarisiz);
      if (!etkinler.length) return [];
      const bas = etkinler.find(s => evre(s) === 'etkin')
        || etkinler.find(s => s.baslangic + s.mesafe + s.sabitBoy > kaydirmaY);
      if (!bas) return etkinler;
      const i = etkinler.indexOf(bas);
      return [...etkinler.slice(i), ...etkinler.slice(0, i)];
    }

    function afisleriIste() {
      if (afisIstendi) return;
      afisIstendi = true;
      for (const s of siraliSahneler()) if (s.afisImg) gorselIste(s.afisImg, s.yenile);
    }

    function ekranAc(s) {
      if (s.basarisiz || !s.ekran || s.sablonAcildi) return;
      s.sablonAcildi = true;
      const sablon = s.ekran.querySelector('template');
      const img = sablon ? sablon.content.querySelector('img') : s.ekran.querySelector('img');
      if (img) {
        s.ekranImg = img;
        // Pencere büyüyünce srcset yeni dosya seçerse yüklenince katmanlar yeniden çizilsin.
        img.addEventListener('load', s.yenile);
        dinleyiciler.push([img, 'load', s.yenile]);
        gorselIste(img, s.yenile);
      }
      if (sablon) sablon.replaceWith(sablon.content);
      if (s.ekranImg) {
        if (gorselTamam(s.ekranImg)) gorselBitir(s.ekranImg, 'bitti', false);
        else s.ekranImg.decode?.().then(s.yenile, s.yenile);
      }
    }

    function sonKareTamam(s) {
      if (s.basarisiz) return true;
      const bilgi = s.bilgi?.[s.yon];
      if (!bilgi) return !s.bilgi ? s.bilgiDusme >= 3 : true;
      const aralik = sonKareAraligi(bilgi), p = s.paket[s.yon];
      return !aralik || p.bitti || p.dusme >= 3 || s.bloblar[s.yon][aralik.no] !== undefined;
    }

    function sonKareBaslat(s) {
      if (!s.bilgi) {
        if (s.bilgiDusme < 3) bilgiIste(s);
        if (inen && !inen.onKare) ineniBirak();
        return;
      }
      if (inen) {
        if (inen.s === s && inen.yon === s.yon && inen.onKare) return;
        ineniBirak();
      }
      paketIndir(s, s.yon, true);
    }

    function bolumGorselIste(b) {
      let bekleyen = false;
      for (const g of b.etkinGorseller) if (!gorselIste(g)) bekleyen = true;
      if (b.ekSecim) {
        for (const g of b.ekSecim) if (g.loading === 'eager' && !gorselIste(g)) bekleyen = true;
      }
      return bekleyen;
    }

    function indirmePompala() {
      if (yokEdildi || agSayaci || document.hidden || !etkinVar) return;
      if (kaydirmaY > 2) kaydirildi = true;
      if (kaydirildi || document.readyState === 'complete') {
        if (!tumBilgilerIstendi) tumBilgileriIste();
      }
      if (!kaydirildi && !sahneler[0]?.yuklemeBasladi) return;

      const sirali = siraliSahneler();
      const etkinSahne = sirali[0] && evre(sirali[0]) === 'etkin' ? sirali[0] : null;
      // 1. Bulunulan sahnenin afişi, sonra son karesi.
      if (etkinSahne) {
        if (etkinSahne.afisImg && gorselBekliyor(etkinSahne.afisImg)) {
          gorselIste(etkinSahne.afisImg, etkinSahne.yenile);
          if (inen) ineniBirak();
          return;
        }
        if (kaydirildi && !sonKareTamam(etkinSahne)) {
          sonKareBaslat(etkinSahne);
          return;
        }
      }

      // 2. Görünür alana 1,5 ekrandan yakın alt bölüm varsa görselleri öne geçer.
      const yakinBolumler = altBolumler
        .filter(b => bolumUzaklik(b) <= 1.5 * ekranBoyu)
        .sort((a, b) => bolumUzaklik(a) - bolumUzaklik(b));
      for (const b of yakinBolumler) {
        if (bolumGorselIste(b)) {
          if (inen) ineniBirak();
          return;
        }
      }

      // 3. Öbür sahnelerin afişleri.
      afisleriIste();
      for (const s of sirali) {
        if (s.afisImg && gorselBekliyor(s.afisImg)) {
          gorselIste(s.afisImg, s.yenile);
          if (inen) ineniBirak();
          return;
        }
      }

      // 4. İlk kaydırmadan sonra sırayla öbür sahnelerin son kareleri, ardından alt bölümler.
      if (kaydirildi) {
        for (const s of sirali) {
          if (sonKareTamam(s)) continue;
          sonKareBaslat(s);
          return;
        }
        for (const b of altBolumler) {
          if (bolumGorselIste(b)) {
            if (inen) ineniBirak();
            return;
          }
        }
      } else {
        // Kaydırma öncesi: ilk sahnenin ekranı (isit için) bitmeden gövde inmez.
        if (sahneler[0]?.ekran && !sahneler[0].sablonAcildi) ekranAc(sahneler[0]);
        if (sahneler[0]?.ekranImg && gorselBekliyor(sahneler[0].ekranImg)) {
          if (inen) ineniBirak();
          return;
        }
      }

      // 5. Bulunulan / yakın sahnenin ekran görüntüsü gövdeden önce istenir, gövde beklemez.
      if (kaydirildi) {
        for (const s of sirali) {
          if (s.ekran && !s.sablonAcildi && uzaklik(s) <= 1.5 * ekranBoyu) ekranAc(s);
        }
      }

      // 6. Gövde: yukarıdaki işlerden bekleyen yok. Üç kez düşen sahne sona kalır.
      const adaylar = sahneler
        .filter(s => !s.basarisiz && s.bilgi?.[s.yon] && !s.paket[s.yon].bitti && uzaklik(s) <= 3 * ekranBoyu && (s.yuklemeBasladi || kaydirildi))
        .sort((a, b) => Number(a.paket[a.yon].dusme >= 3) - Number(b.paket[b.yon].dusme >= 3) || oncelik(a) - oncelik(b));
      if (inen) {
        const halaAday = !inen.onKare && adaylar.some(s => s === inen.s && s.yon === inen.yon);
        const ilk = adaylar[0];
        const gec = ilk && ilk !== inen.s && evre(ilk) === 'etkin';
        if (!halaAday || gec) ineniBirak();
        else return;
      }
      if (!adaylar.length) return;
      paketIndir(adaylar[0], adaylar[0].yon, false);
    }

    function tumBilgileriIste() {
      tumBilgilerIstendi = true;
      for (const s of sahneler) bilgiIste(s);
    }

    function bilgiIste(s) {
      if (s.basarisiz || s.bilgiIstendi || agSayaci) return;
      s.bilgiIstendi = true;
      agdanAl(`${s.yol}paket.json${SURUM}`).then(veri => {
        if (yokEdildi || s.basarisiz) return;
        if (veri === undefined) { s.bilgiIstendi = false; s.bilgiDusme++; agBekle(); return; }
        s.bilgiDusme = 0;
        if (!veri || typeof veri !== 'object') { sahneleriDusur([s]); return; }
        for (const yon of ['y', 'd']) {
          const k = veri[yon];
          if (!k || !k.adet || !k.paket || !Array.isArray(k.sira) || !Array.isArray(k.bayt) || k.sira.length !== k.adet || k.bayt.length !== k.adet) {
            delete veri[yon];
          }
        }
        if (!veri.y && !veri.d) { sahneleriDusur([s]); return; }
        s.bilgi = veri;
        sahneOlc(s, true); indirmePompala(); cozmePompala(); kareIste();
      });
    }

    function girisDenetle(s) {
      const g = s.giris;
      if (!g || g.hazir || g.bitti) return;
      if (performance.now() - g.istek > GIRIS_BEKLEME_MS) { g.bitti = true; return; }
      const son = hedefKare(s, g.tepe);
      for (let i = 0; i <= son; i++) if (!s.bloblar[s.yon][i]) return;
      g.hazir = true;
      kareIste();
    }

    // Sayfa açılınca levhalar bir kez birleşip geri açılır.
    function girisEki(s, simdi) {
      const g = s.giris;
      if (!g || g.bitti) return 0;
      if (!g.bas) {
        if (g.birak || kaydirmaY > 1) { g.bitti = true; return 0; }
        if (!g.hazir || s.isinma === 1) return 0;
        const son = Math.min(pencere(s)[1], hedefKare(s, g.tepe));
        for (let i = 0; i <= son; i++) if (!s.cozulmus.has(i)) return 0;
        g.bas = simdi;
      }
      const t = simdi - g.bas, gidis = 0.45 * g.sure;
      const sonme = g.birak ? 1 - sinir((simdi - g.birak) / GIRIS_BIRAKMA_MS) : 1;
      if (t >= g.sure || sonme === 0) { g.bitti = true; return 0; }
      return g.tepe * sonme * (t < gidis ? yum(t / gidis) : 1 - yum((t - gidis) / (g.sure - gidis)));
    }

    function girisBirak() {
      for (const s of sahneler) if (s.giris && !s.giris.bitti && !s.giris.birak) { s.giris.birak = performance.now(); kareIste(); }
    }

    // Farenin yatay yeri ilerlemeye küçük bir ek verir; kaydırdıkça söner.
    function fareEki(s, dt) {
      const hedef = !azalt && fareGeldi && inceIsaretci.matches && !(s.giris && !s.giris.bitti) ? s.fare * (fareX + 1) / 2 : 0;
      const yeni = s.fareEk + (hedef - s.fareEk) * (1 - Math.exp(-dt / FARE_MS));
      s.fareEk = Math.abs(hedef - yeni) < 2e-4 ? hedef : yeni;
      return { deger: s.fareEk * sinir(1 - s.p / 0.12), sur: s.fareEk !== hedef };
    }

    function ilkBosluktaYukle() {
      const ilk = sahneler[0];
      if (!ilk || ilk.basarisiz || ilk.yuklemeBasladi || ilkBosPlanlandi || kaydirildi || document.hidden || document.readyState !== 'complete') return;
      ilkBosPlanlandi = true;
      const baslat = () => {
        ilkBosPlanlandi = false;
        if (yokEdildi || ilk.basarisiz || kaydirildi || document.hidden) return;
        ilk.yuklemeBasladi = true;
        if (ilk.giris && !ilk.giris.istek) ilk.giris.istek = performance.now();
        ekranAc(ilk);
        bilgiIste(ilk);
        if (!tumBilgilerIstendi) tumBilgileriIste();
        indirmePompala();
        cozmePompala();
      };
      if ('requestIdleCallback' in global) global.requestIdleCallback(baslat, { timeout: 600 }); else setTimeout(baslat, 60);
    }

    function sayfaYuklendi() {
      if (yokEdildi || !etkinVar) return;
      if (kaydirildi) indirmePompala();
      else ilkBosluktaYukle();
    }

    function yakinlariKontrolEt() {
      if (kaydirmaY > 2) kaydirildi = true;
      for (const s of sahneler) {
        if (s.basarisiz) continue;
        const u = uzaklik(s);
        if (u > 3 * ekranBoyu) {
          if (!s.uzak) { s.uzak = true; cozulmusTemizle(s); s.tuval.width = s.tuval.height = 0; s.cizilenKare = -1; s.cizilenYon = ''; s.gecis = null; }
          continue;
        }
        if (s.uzak) { s.uzak = false; sahneOlc(s, true); }
      }
      if (!kaydirildi && document.readyState === 'complete') ilkBosluktaYukle();
      indirmePompala(); cozmePompala();
    }

    function altBolumOlc() {
      for (const b of altBolumler) {
        b.baslangic = b.el.getBoundingClientRect().top + scrollY;
        b.boy = b.el.offsetHeight;
        b.etkinGorseller = b.gorseller.filter(g => g.getClientRects().length > 0);
      }
    }

    function kutuYaz(s, ad, x, y, en, boy) {
      for (const [ek, v] of [['x', x], ['y', y], ['en', en], ['boy', boy]]) s.bolum.style.setProperty(`--${ad}-${ek}`, `${v}px`);
    }

    function sahneOlc(s, zorla = false) {
      if (s.basarisiz) return;
      s.baslangic = s.bolum.getBoundingClientRect().top + scrollY;
      s.boy = s.bolum.offsetHeight; s.sabitBoy = s.sabit.offsetHeight;
      s.mesafe = Math.max(1, s.boy - s.sabitBoy * (s.bindirme ? 2 : 1));
      const en = s.gorsel.clientWidth, boy = s.gorsel.clientHeight, dpr = Math.min(global.devicePixelRatio || 1, 2);
      if (en <= 0 || boy <= 0) return;
      if (!zorla && s.yer && en === s.en && dpr === s.dpr && Math.abs(boy - s.boyGorsel) <= (olcuEl.offsetHeight || 0)) return;
      s.en = en; s.boyGorsel = boy; s.dpr = dpr;

      let yeniYon = dikeyMedya.matches ? 'd' : 'y';
      if (s.bilgi && !s.bilgi[yeniYon]) yeniYon = s.bilgi.y ? 'y' : 'd';
      if (s.yon !== yeniYon) {
        const eskiYon = s.yon;
        cozulmusTemizle(s); s.yon = yeniYon; s.cizilenKare = -1; s.cizilenYon = ''; s.gecis = null;
        if ((afisIstendi || gorselKayit.has(s.afisImg)) && s.afisImg) {
          const eskiAfis = Boolean(s.afisImg.currentSrc?.includes(`/${eskiYon}/`));
          gorselSifirla(s.afisImg);
          gorselIste(s.afisImg, s.yenile, eskiAfis);
        }
      }

      const meta = s.bilgi?.[s.yon], dar = s.yon === 'd', fw = meta ? meta.en : (dar ? 9 : 16), fh = meta ? meta.boy : (dar ? 16 : 9);
      const orta = !dar && ortaMedya.matches, [enAzBoy, enCokBoy, altPay, ekranAlti] = ORTA_BOY;
      const olcek = orta ? Math.max(enAzBoy * en, Math.min(enCokBoy * en, (boy - altPay) / ekranAlti)) / fh : Math.max(en / fw, boy / fh);
      // Yarım ekranda kare pencereden kısadır; altı düz zemin.
      const cw = fw * olcek, ch = fh * olcek, kareBoyu = orta ? ch : boy, sw = en / olcek, sh = kareBoyu / olcek;
      const adUst = meta?.yazi ? meta.yazi[1] / fh : s.adUst;
      const [bas, son] = (dar ? [s.odakDar, s.odakDar] : s.odak).map(o => (en - cw) * o);
      const [pay, enAz, enCok] = AD_CIZGISI, adCizgisi = sinir(pay * boy, enAz, enCok);
      const [ustPay, ustEnAz, ustEnCok] = UST_PAY, ustCizgi = sinir(ustPay * boy, ustEnAz, ustEnCok) - ICERIK_PAYI * ch;
      const oy = orta ? 0 : dar ? Math.max(boy - ch, Math.min(0, adCizgisi - adUst * ch)) : Math.min(0, Math.max((boy - ch) * s.odakY, ustCizgi));
      s.yer = { olcek, bas, son, oy, sy: -oy / olcek, sw, sh };
      s.tasma = s.paralaks > 0 ? Math.max((en + 2 * s.paralaks) / en, (boy + 2 * s.paralaks) / boy) : 1;

      // Örtülürken kayan sahnenin adı ve ekranı üst çubuğun altına girmesin.
      const icerikUstu = oy + olcek * Math.min(meta?.ekran?.[1] ?? fh, dar ? adUst * fh : fh);
      s.kaymaPayi = sinir(icerikUstu - CUBUK_ALTI, 0, 0.12 * s.sabitBoy);
      s.bolum.style.setProperty('--odak-bas', dar ? s.odakDar : s.odak[0]);
      kutuYaz(s, 'gorsel', son, oy, cw, ch);
      if (s.ekran && meta?.ekran) {
        const [ex, ey, ew, eh] = meta.ekran;
        kutuYaz(s, 'ekran', son + ex * olcek, oy + ey * olcek, ew * olcek, eh * olcek);
        s.bolum.style.setProperty('--ekran-kose', `${s.kose * ew * olcek}px`);
      }
      if (meta && !s.uzak) {
        const tEn = Math.max(1, Math.min(Math.round(sw), Math.round(en * dpr)));
        const tBoy = Math.max(1, Math.min(Math.round(sh), Math.round(kareBoyu * dpr)));
        if (s.tuval.width !== tEn || s.tuval.height !== tBoy) { s.tuval.width = tEn; s.tuval.height = tBoy; s.cizilenYon = ''; }
      }
      s.yenidenCiz = true;
      if (s.cizilenKare >= 0 && s.cizilenYon === '') kareCiz(s, s.cizilenKare, true);
    }

    // Yatay kırpma sahne ilerledikçe addan son ekrana kayar.
    const kareX = s => { const [a, b] = s.odakAra, { bas, son } = s.yer; return bas === son ? son : bas + (son - bas) * yum(((s.gp ?? s.hedef) - a) / Math.max(1e-4, b - a)); };

    function kareCiz(s, hk, zorla = false, simdi = performance.now()) {
      const cizemedi = () => {
        // Yalnız ilerideki kare inmişken başa dönünce eski kare afişin üstünde kalmasın.
        if (hk < s.cizilenKare && !s.bloblar[s.yon][0]) {
          const [minK, maxK] = pencere(s, hk);
          if (s.cizilenKare < minK || s.cizilenKare > maxK) { tuvalBosalt(s); return; }
        }
        if (s.gecis) { s.gecis = null; s.cizilenYon = ''; }
      };
      if (!s.yer || !s.ctx || !s.cozulmus.size) { cizemedi(); return; }
      const ox = kareX(s), kaydi = Math.abs(ox - s.cizilenOx) > 0.01;
      const boyDegisti = s.cizilenKare >= 0 && s.cizilenYon === '';
      let secilen = -1;
      if (s.cozulmus.has(hk)) secilen = hk;
      else if (s.cizilenKare < 0 || zorla) {
        let enYakin = Infinity;
        for (const k of s.cozulmus.keys()) { const d = Math.abs(k - hk); if (d < enYakin) { enYakin = d; secilen = k; } }
      } else if (hk > s.cizilenKare) {
        for (const k of s.cozulmus.keys()) if (k > s.cizilenKare && k <= hk && k > secilen) secilen = k;
      } else if (hk < s.cizilenKare) {
        let enKucuk = Infinity;
        for (const k of s.cozulmus.keys()) if (k < s.cizilenKare && k >= hk && k < enKucuk) { enKucuk = k; secilen = k; }
      }
      if (secilen < 0 && (kaydi || s.gecis)) secilen = s.gecis ? s.gecis.kare : s.cizilenKare;
      if (secilen < 0) { cizemedi(); return; }
      if (!s.gecis && !zorla && !kaydi && secilen === s.cizilenKare && s.cizilenYon === s.yon) return;
      const bmp = s.cozulmus.get(secilen), y = s.yer;
      if (!bmp) { cizemedi(); return; }
      if (boyDegisti) {
        s.gecis = null;
      } else if (s.gecis) {
        if (secilen !== s.gecis.kare) {
          if (Math.abs(secilen - s.gecis.kare) > 4) s.gecis = { kare: secilen, bas: simdi, u: 0 };
          else s.gecis.kare = secilen;
        }
      } else if (s.cizilenKare < 0 ? secilen > 0 : Math.abs(secilen - s.cizilenKare) > 4) {
        s.gecis = { kare: secilen, bas: simdi, u: 0 };
      }
      let alfa = 1;
      if (s.gecis) {
        const oran = sinir((simdi - s.gecis.bas) / GECIS_MS);
        if (oran >= 1) {
          s.gecis = null;
        } else {
          const hedefU = yum(oran);
          alfa = sinir((hedefU - s.gecis.u) / Math.max(1e-4, 1 - s.gecis.u));
          if (alfa < 0.01) {
            s.cizilenKare = secilen; s.cizilenYon = s.yon; s.cizilenOx = ox;
            return;
          }
          s.gecis.u = hedefU;
        }
      }
      if (alfa < 1) s.ctx.globalAlpha = alfa;
      try {
        s.ctx.drawImage(bmp, -ox / y.olcek, y.sy, y.sw, y.sh, 0, 0, s.tuval.width, s.tuval.height);
      } finally {
        if (alfa < 1) s.ctx.globalAlpha = 1;
      }
      s.cizilenKare = secilen; s.cizilenYon = s.yon; s.cizilenOx = ox;
    }

    function katmanlar(s, dt) {
      const p = s.gp, yer = s.yer, meta = s.bilgi?.[s.yon];
      if (s.ekran && meta?.ekran) {
        const bitis = Math.min(1, s.devir + 0.06), op = p < s.devir || s.cizilenKare < meta.adet - 1 ? 0 : yum((p - s.devir) / Math.max(1e-3, bitis - s.devir));
        const hazir = gorselTamam(s.ekranImg);
        const gorunenOp = hazir && !s.gecis && s.cizilenYon === s.yon ? op : 0;
        const opStr = opYaz(gorunenOp);
        if (opStr !== s.ekranOp) {
          s.ekran.style.opacity = opStr;
          s.ekranOp = opStr;
        }
        const tik = op > 0.5 ? 'auto' : 'none';
        if (tik !== s.ekranTik) {
          s.ekran.style.pointerEvents = tik;
          s.ekranTik = tik;
        }
        if (s.ekranImg && gorunenOp > 0) {
          const oran = bitis < 1 ? sinir((p - bitis) / (1 - bitis)) : 0;
          const [, , ew, eh] = meta.ekran, iw = s.ekranImg.naturalWidth, ih = s.ekranImg.naturalHeight;
          const enCok = iw && ih ? Math.max(0, 100 * (1 - (eh / ew) * (iw / ih))) : 0, yuzde = Math.min(s.kayma ?? enCok, enCok);
          s.ekranImg.style.transform = `translate3d(0,${(-yuzde * oran).toFixed(4)}%,0)`;
        }
      }
      if (s.isaretler.length && yer && meta?.isaret) {
        const noktalar = meta.isaret[s.cizilenKare >= 0 ? s.cizilenKare : 0];
        for (const isr of s.isaretler) {
          const nokta = noktalar?.[isr.sira], op = nokta ? gorunurluk(isr.gorun, p) : 0, opStr = opYaz(op);
          if (nokta && op > 0) isr.el.style.transform = `translate3d(${((s.cizilenKare >= 0 ? s.cizilenOx : kareX(s)) + nokta[0] * yer.olcek).toFixed(2)}px,${(yer.oy + nokta[1] * yer.olcek).toFixed(2)}px,0)`;
          if (opStr !== isr.op) { isr.el.style.opacity = opStr; isr.op = opStr; }
        }
      }
      for (const y of s.yazilar) {
        const t = yum((p - y.a) / Math.max(1e-4, y.b - y.a)), op = y.sil ? 1 - t : t, opStr = opYaz(op);
        if (opStr === y.op) continue;
        y.op = opStr;
        y.el.style.opacity = opStr;
        y.el.style.transform = `translate3d(0,${((y.sil ? op - 1 : 1 - op) * BELIRME_PX).toFixed(2)}px,0)`;
        y.el.style.pointerEvents = op > 0.5 ? 'auto' : 'none';
      }
      if (s.paralaks <= 0) return false;
      if (!azalt && inceIsaretci.matches) {
        const hpx = -fareX * s.paralaks, hpy = -fareY * s.paralaks, k = dt > 0 ? 1 - Math.exp(-dt / PARALAKS_MS) : 1;
        s.px = Math.abs(hpx - s.px) < 0.05 ? hpx : s.px + (hpx - s.px) * k;
        s.py = Math.abs(hpy - s.py) < 0.05 ? hpy : s.py + (hpy - s.py) * k;
        s.gorsel.style.transform = `translate3d(${s.px.toFixed(2)}px,${s.py.toFixed(2)}px,0) scale(${s.tasma.toFixed(5)})`;
        return s.px !== hpx || s.py !== hpy;
      }
      if (s.gorsel.style.transform) { s.px = 0; s.py = 0; s.gorsel.style.transform = ''; }
      return false;
    }

    // Windows'ta ilk kaydırmada GPU yeni çizim türlerini derleyip takılma yapmasın diye
    // açılış sahnesi dururken aynı hâlleri gözle görünmeyecek kadar silik bir kez çizdirir.
    function isit(s) {
      if (!s.giris || s.isinma || s.basarisiz || !s.bilgi?.[s.yon]?.ekran || !s.yer || !s.ekranImg?.complete || !s.ekranImg.naturalWidth || kaydirmaY > 1 || document.hidden || (s.giris.bas && !s.giris.bitti)) return;
      s.isinma = 1;
      const ilkIsr = s.isaretler[0]?.el, op = v => String(Number(v) > 0.5 ? 1 - ISI_OPAKLIK : ISI_OPAKLIK);
      const temizle = () => {
        if (s.ekranImg?.style.transform) s.ekranImg.style.transform = '';
        if (ilkIsr?.style.boxShadow) ilkIsr.style.boxShadow = '';
        s.isinma = 2;
      };
      const bitir = () => {
        temizle();
        s.ekranOp = ''; s.isaretler.forEach(i => { i.op = ''; }); s.yazilar.forEach(y => { y.op = ''; });
        s.yenidenCiz = true; kareIste();
      };
      const adimlar = [
        () => {
          s.ekran.style.opacity = op(s.ekranOp);
          s.isaretler.forEach(i => { i.el.style.opacity = op(i.op); });
          s.yazilar.forEach(y => { y.el.style.opacity = op(y.op); });
          if (ilkIsr) ilkIsr.style.boxShadow = `0 -4px 28px rgb(17 21 27 / ${ISI_OPAKLIK})`;
        },
        () => { s.ekranImg.style.transform = 'translate3d(0,0%,0)'; },
        () => { s.ekranImg.style.transform = `translate3d(0,${ISI_EKRAN_YUZDE}%,0)`; },
        () => { s.yazilar.forEach(y => { y.el.style.transform = `translate3d(0,${((y.sil ? 0 : BELIRME_PX) + ISI_YAZI_PX).toFixed(2)}px,0)`; }); }
      ];
      let adim = 0, kare = 0;
      const ilerle = () => {
        if (yokEdildi || s.basarisiz) { temizle(); return; }
        if (kaydirmaY > 1) { bitir(); return; }
        if (!kare) { if (adim >= adimlar.length) { bitir(); return; } adimlar[adim++](); }
        kare = (kare + 1) % ISI_KARE;
        requestAnimationFrame(ilerle);
      };
      requestAnimationFrame(ilerle);
    }

    function dongu(simdi) {
      raf = 0;
      if (yokEdildi || document.hidden) return;
      const dt = sonZaman ? Math.min(100, Math.max(0, simdi - sonZaman)) : 16.7, k = 1 - Math.exp(-dt / YUMUSATMA_MS);
      sonZaman = simdi;
      let devam = false;
      for (const s of sahneler) {
        if (s.basarisiz) continue;
        const u = uzaklik(s), hedef = sinir((kaydirmaY - s.baslangic) / s.mesafe);
        if (u > 2 * ekranBoyu) {
          if (s.gecis) { s.gecis = null; s.cizilenYon = ''; }
          if (s.p !== hedef) { s.p = s.gp = s.hedef = hedef; katmanlar(s, 0); kareSonrasi?.(s.bolum, s.gp); }
          if (hedef === 0 && s.cizilenKare > 0) tuvalBosalt(s);
          continue;
        }
        if (s.ic && s.bindirme) {
          const ortulme = sinir((kaydirmaY - s.baslangic - s.mesafe) / s.sabitBoy);
          if (ortulme !== s.ortulme || s.yenidenCiz) { s.ortulme = ortulme; s.ic.style.transform = ortulme ? `translate3d(0,${(-s.kaymaPayi * ortulme).toFixed(2)}px,0)` : ''; }
        }
        s.hedef = hedef;
        const onceki = s.p, oncekiGp = s.gp, anlik = onceki === undefined || azalt || Math.abs(hedef - onceki) < 2e-4;
        s.p = anlik ? hedef : onceki + (hedef - onceki) * k;
        if (s.p !== hedef) devam = true;
        let ek = 0;
        if (s.giris && !s.giris.bitti) { ek = girisEki(s, simdi); if (s.giris.bas && !s.giris.bitti) devam = true; }
        if (s.fare) { const f = fareEki(s, dt); ek += f.deger; if (f.sur) devam = true; }
        s.gp = sinir(s.p + ek);
        const degisti = s.gp !== oncekiGp;
        if (oncekiGp !== undefined && Math.abs(s.gp - oncekiGp) > 1e-5) s.yonHareket = Math.sign(s.gp - oncekiGp);
        // Afişle bekleyen sahnenin tuvalinde eski kare kalmasın.
        if (s.gp === 0 && s.cizilenKare > 0 && evre(s) === 'gelen') tuvalBosalt(s);
        if (degisti || s.yenidenCiz || s.gecis || u === 0) {
          const hk = hedefKare(s);
          if (s.bilgi) { bellekBudama(); kareCiz(s, hk, s.yenidenCiz, simdi); cozmePompala(); }
          if (s.gecis) devam = true;
          if (katmanlar(s, dt)) devam = true;
          if (s.giris && !s.isinma) isit(s);
          if (kareSonrasi && (degisti || s.yenidenCiz)) kareSonrasi(s.bolum, s.gp);
          s.yenidenCiz = false;
        }
      }
      if (devam) kareIste(); else sonZaman = 0;
    }

    const kareIste = () => { if (!raf && !yokEdildi && !document.hidden) raf = requestAnimationFrame(dongu); };
    const okunanYer = () => { const { s, p } = okunan; return s.baslangic + Math.min(1, p) * s.mesafe + Math.max(0, p - 1) * s.sabitBoy; };
    // Döndürünce okunan an yerinde kalsın: ilerleme kaydırdıkça saklanır, 1'den sonrası örtülme payıdır.
    function okunaniSakla() {
      if (okumaRaf || innerWidth !== olcumEni) return;
      const s = sahneler.filter(x => !x.basarisiz && x.baslangic <= kaydirmaY + 1).pop(), fark = s ? kaydirmaY - s.baslangic : 0;
      const p = s ? (fark <= s.mesafe ? fark / s.mesafe : 1 + (fark - s.mesafe) / s.sabitBoy) : 2;
      okunan = p < 2 ? { s, p } : null;
    }
    function okunanaDon() {
      okumaRaf = 0;
      if (Math.abs(scrollY - okunanYer()) > 2) scrollTo({ top: okunanYer(), behavior: 'instant' });
      kaydirmaY = scrollY;
    }
    const olc = (zorla = false) => {
      // Kâğıdın oranı dikey sayılır; ekrandaki kareler ve okunan yer değişmesin.
      if (baskiMedya.matches) return;
      const eskiMesafe = okunan?.s.mesafe;
      kaydirmaY = scrollY; ekranBoyu = innerHeight; olcumEni = innerWidth; sahneler.forEach(s => sahneOlc(s, zorla)); altBolumOlc();
      // Adres çubuğu açılıp kapanınca svh ve mesafe aynı kalır, sayfa kaydırılmaz.
      if (okunan && !okunan.s.basarisiz && Math.abs(okunan.s.mesafe - eskiMesafe) > 1 && !okumaRaf) {
        cancelAnimationFrame(raf); raf = 0;
        okumaRaf = requestAnimationFrame(okunanaDon);
      }
      if (okumaRaf) kaydirmaY = okunanYer();
      bellekBudama(); yakinlariKontrolEt(); kareIste();
    };
    const agYenile = () => { sahneler.forEach(s => { s.paket.y.dusme = 0; s.paket.d.dusme = 0; s.bilgiDusme = 0; }); agGeldi(); };
    // Klavye görünmeyen bir yazıya geldiyse sayfa o yazının göründüğü ana gider.
    const odagaGit = e => {
      if (!e.target.matches?.(':focus-visible')) return;
      for (const s of sahneler) {
        const y = s.basarisiz ? null : s.yazilar.find(yazi => yazi.el.contains(e.target));
        if (!y) continue;
        const p = (scrollY - s.baslangic) / s.mesafe, gorunur = y.sil ? p > -0.01 && p <= y.a : p >= y.b && p <= 1.01;
        if (!gorunur) scrollTo({ top: s.baslangic + s.mesafe * (y.sil ? 0 : Math.min(1, y.b + 0.01)), behavior: 'instant' });
      }
    };
    const dinleyiciler = [
      [document, 'focusin', odagaGit],
      ...['wheel', 'touchstart', 'pointerdown', 'keydown'].map(tur => [global, tur, girisBirak, { passive: true }]),
      [global, 'scroll', () => { kaydirmaY = scrollY; okunaniSakla(); if (kaydirmaY > 1) girisBirak(); yakinlariKontrolEt(); kareIste(); }, { passive: true }],
      [global, 'pointermove', e => { if (!azalt && e.pointerType === 'mouse') { fareGeldi = true; fareX = (e.clientX / Math.max(1, innerWidth)) * 2 - 1; fareY = (e.clientY / Math.max(1, innerHeight)) * 2 - 1; kareIste(); } }, { passive: true }],
      [global, 'resize', () => olc(false), { passive: true }],
      ...[dikeyMedya, ortaMedya].map(medya => [medya, 'change', () => olc(true)]),
      [global, 'online', agYenile],
      [hareketMedya, 'change', () => { azalt = hareketMedya.matches; if (azalt) fareX = fareY = 0; sahneler.forEach(s => { s.yenidenCiz = true; }); kareIste(); }],
      [document, 'visibilitychange', () => {
        if (document.hidden) { cancelAnimationFrame(raf); raf = 0; sonZaman = 0; }
        else {
          sonZaman = 0;
          if (etkinVar && document.readyState === 'complete') ilkBosluktaYukle();
          agYenile(); cozmePompala(); kareIste();
        }
      }]
    ];

    if (!veriTasarrufu) {
      dinleyiciler.forEach(([h, t, f, o]) => h.addEventListener(t, f, o));
      olc(true);
      if (etkinVar) {
        hizmetGozlemci?.observe(hizmetler);
        if (document.readyState === 'complete') sayfaYuklendi(); else addEventListener('load', sayfaYuklendi, { once: true });
      }
      if (sahneler[0]) bilgiIste(sahneler[0]);
      const deneme = new Image();
      deneme.src = AVIF_DENEMESI;
      deneme.decode().catch(() => sahneleriDusur(sahneler));
    }

    return {
      olc: () => olc(true),
      durum: () => ({
        cozulmus: toplamCozulmus, sinir: cozulmusSiniri(), istek: inen ? 1 : 0, inen: inen ? inen.s.ad : '',
        sahneler: sahneler.map(s => ({ ad: s.ad, etkin: s.etkin, yon: s.yon, evre: evre(s), p: s.gp ?? 0, hedef: s.hedef, kare: s.cizilenKare, adet: s.bilgi?.[s.yon]?.adet || 0, cozulmus: s.cozulmus.size, indirilen: s.yuklenen[s.yon], basarisiz: s.basarisiz }))
      }),
      yokEt: () => {
        yokEdildi = true; ineniBirak(); cancelAnimationFrame(raf); cancelAnimationFrame(okumaRaf); clearTimeout(agSayaci); cozucu?.birak();
        gorselSureleri.forEach(clearTimeout); gorselSureleri.clear(); hizmetGozlemci?.disconnect();
        removeEventListener('load', sayfaYuklendi);
        dinleyiciler.forEach(([h, t, f, o]) => h.removeEventListener(t, f, o));
        sahneler.forEach(s => { cozulmusTemizle(s); s.paket.y.veri = s.paket.d.veri = null; }); olcuEl.remove();
      }
    };
  }

  global.sahneleriKur = sahneleriKur;
  global.SahneOynatici = { kur: sahneleriKur, sahneleriKur };
})(window);
