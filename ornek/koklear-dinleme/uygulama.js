(function () {
  'use strict';

  const KAYIT_ANAHTARI = 'koklear-dinleme-sonuclar';
  // Pembe gürültü tamponu RMS 1'e ölçeklenir; 0,018 kazanç yaklaşık -35 dBFS eder. Kelime kayıtlarının
  // konuşma bölümü -23 ile -16 dBFS arasında (ses-uret.sh çıktısı ölçüldü), gürültü en az 12 dB aşağıda kalır.
  const GURULTU_KAZANCI = 0.018;
  const GOSTERILEN_KARISIKLIK = 3;
  // Kelime bu süre içinde çalmaya başlamaz ya da takılıp sürmezse çalma başarısız sayılır.
  const SES_BEKLEME_MS = 5000;

  const veri = window.KELIMELER;
  const $ = (id) => document.getElementById(id);

  const el = {
    giris: $('ekran-giris'),
    soru: $('ekran-soru'),
    sonuc: $('ekran-sonuc'),
    girisBaslik: $('giris-baslik'),
    yuklemeHatasi: $('yukleme-hatasi'),
    bolumListesi: $('bolum-listesi'),
    gurultuAnahtari: $('gurultu-anahtari'),
    gurultuDurumu: $('gurultu-durumu'),
    geri: $('geri-dugmesi'),
    ilerlemeMetni: $('ilerleme-metni'),
    ilerlemeDolgu: $('ilerleme-dolgu'),
    soruBolumAdi: $('soru-bolum-adi'),
    dinle: $('dinle-dugmesi'),
    dinleIpucu: $('dinle-ipucu'),
    sesUyarisi: $('ses-uyarisi'),
    secenekler: $('secenekler'),
    geriBildirim: $('geri-bildirim'),
    karsilastir: $('karsilastir'),
    dogrusunuDinle: $('dogrusunu-dinle'),
    secileniDinle: $('secilen-dinle'),
    dogruKelime: $('dogru-kelime'),
    secilenKelime: $('secilen-kelime'),
    sonraki: $('sonraki-dugmesi'),
    sonucBolumAdi: $('sonuc-bolum-adi'),
    sonucBaslik: $('sonuc-baslik'),
    skorSayi: $('skor-sayi'),
    karisiklar: $('karisiklar'),
    karisikYok: $('karisik-yok'),
    kayitUyarisi: $('kayit-uyarisi'),
    yeniden: $('yeniden-dugmesi'),
    bolumlereDon: $('bolumlere-don')
  };

  const durum = { bolum: null, sorular: [], sira: 0, dogruSayisi: 0, yanlislar: [], cevap: null };
  let gurultuAcik = false;

  /* ---------- Veri ---------- */

  function veriSorunlari(v) {
    if (!v || typeof v !== 'object') return ['kelimeler.js yüklenmedi ya da boş.'];
    const sorunlar = [];
    const sesler = v.sesler && typeof v.sesler === 'object' ? v.sesler : null;
    if (!sesler) sorunlar.push('"sesler" eşlemesi yok.');
    if (!Array.isArray(v.bolumler) || v.bolumler.length === 0) {
      sorunlar.push('"bolumler" listesi boş.');
      return sorunlar;
    }
    v.bolumler.forEach((b, bi) => {
      if (!b || typeof b.id !== 'string' || typeof b.ad !== 'string') {
        sorunlar.push(`${bi + 1}. bölümün id ya da adı eksik.`);
        return;
      }
      if (!Array.isArray(b.sorular) || b.sorular.length === 0) {
        sorunlar.push(`${b.ad}: soru yok.`);
        return;
      }
      b.sorular.forEach((s, si) => {
        const yer = `${b.ad}, ${si + 1}. soru`;
        if (!s || !Array.isArray(s.secenekler) || s.secenekler.length < 2) {
          sorunlar.push(`${yer}: en az iki seçenek gerekli.`);
          return;
        }
        if (!s.secenekler.includes(s.dogru)) sorunlar.push(`${yer}: doğru cevap seçeneklerde yok.`);
        if (new Set(s.secenekler).size !== s.secenekler.length) sorunlar.push(`${yer}: aynı seçenek iki kez var.`);
        if (sesler) {
          s.secenekler.forEach((k) => {
            if (!Object.prototype.hasOwnProperty.call(sesler, k)) sorunlar.push(`${yer}: "${k}" için ses dosyası tanımlı değil.`);
          });
        }
      });
    });
    return sorunlar;
  }

  /* ---------- Kayıtlı sonuçlar ---------- */

  function sonuclariOku() {
    let ham;
    try {
      ham = window.localStorage.getItem(KAYIT_ANAHTARI);
    } catch (hata) {
      console.warn('Kayıtlı sonuçlar okunamadı:', hata);
      return {};
    }
    if (!ham) return {};
    try {
      const v = JSON.parse(ham);
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch (hata) {
      console.warn('Kayıtlı sonuçlar bozuk, yok sayıldı:', hata);
      return {};
    }
  }

  function sonucuKaydet(bolumId, dogru, toplam) {
    const hepsi = sonuclariOku();
    hepsi[bolumId] = { dogru, toplam };
    try {
      window.localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(hepsi));
      return true;
    } catch (hata) {
      console.warn('Sonuç kaydedilemedi:', hata);
      return false;
    }
  }

  function sonSonucMetni(kayit) {
    if (!kayit || !Number.isInteger(kayit.dogru) || !Number.isInteger(kayit.toplam) || kayit.toplam <= 0) {
      return 'Henüz çalışılmadı';
    }
    return `Son sonuç: ${kayit.dogru} / ${kayit.toplam} doğru`;
  }

  /* ---------- Yardımcılar ---------- */

  function yazi(sinif, metin) {
    const s = document.createElement('span');
    s.className = sinif;
    if (metin) s.textContent = metin;
    return s;
  }

  function karistir(dizi) {
    for (let i = dizi.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dizi[i], dizi[j]] = [dizi[j], dizi[i]];
    }
    return dizi;
  }

  // Aynı uzunluktaki kelimelerde harfin kelimeden kelimeye değiştiği konumlar.
  function farkliKonumlar(kelimeler) {
    const harfler = kelimeler.map((k) => Array.from(k));
    const uzunluk = harfler[0].length;
    const konumlar = new Set();
    if (harfler.some((h) => h.length !== uzunluk)) return konumlar;
    for (let i = 0; i < uzunluk; i++) {
      if (harfler.some((h) => h[i] !== harfler[0][i])) konumlar.add(i);
    }
    return konumlar;
  }

  function isaretliKelime(kelime, konumlar) {
    const kap = yazi('kelime');
    Array.from(kelime).forEach((harf, i) => {
      if (konumlar.has(i)) {
        const b = document.createElement('b');
        b.className = 'fark';
        b.textContent = harf;
        kap.append(b);
      } else {
        kap.append(harf);
      }
    });
    return kap;
  }

  // Yanlış cevapta hangi sesin hangisiyle karıştığı. Tek harf farkı yoksa kelimelerin kendisi döner.
  function karisiklik(hedef, secilen) {
    const a = Array.from(hedef);
    const b = Array.from(secilen);
    if (a.length === b.length) {
      const farklar = [];
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) farklar.push(i);
      if (farklar.length === 1) return { hedef: a[farklar[0]], secilen: b[farklar[0]] };
    }
    return { hedef, secilen };
  }

  function ekraniGoster(ekran, odak) {
    [el.giris, el.soru, el.sonuc].forEach((e) => { e.hidden = e !== ekran; });
    window.scrollTo(0, 0);
    odak.focus({ preventScroll: true });
  }

  /* ---------- Arka plan gürültüsü (WebAudio, pembe gürültü) ---------- */

  let ses = null;
  let gurultuZamanlayici = 0;

  // Paul Kellet'in pembe gürültü süzgeci; döngü yerinde tık olmasın diye sonu başına yumuşakça bindirilir.
  function pembeGurultuTamponu(ctx) {
    const uzunluk = Math.round(ctx.sampleRate * 4);
    const bindirme = Math.round(ctx.sampleRate * 0.05);
    const g = new Float32Array(uzunluk + bindirme);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < g.length; i++) {
      const beyaz = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + beyaz * 0.0555179;
      b1 = 0.99332 * b1 + beyaz * 0.0750759;
      b2 = 0.96900 * b2 + beyaz * 0.1538520;
      b3 = 0.86650 * b3 + beyaz * 0.3104856;
      b4 = 0.55000 * b4 + beyaz * 0.5329522;
      b5 = -0.7616 * b5 - beyaz * 0.0168980;
      g[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + beyaz * 0.5362;
      b6 = beyaz * 0.115926;
    }
    const tampon = ctx.createBuffer(1, uzunluk, ctx.sampleRate);
    const v = tampon.getChannelData(0);
    let kareToplam = 0;
    for (let i = 0; i < uzunluk; i++) {
      v[i] = i < bindirme ? g[i] * (i / bindirme) + g[uzunluk + i] * (1 - i / bindirme) : g[i];
      kareToplam += v[i] * v[i];
    }
    const olcek = 1 / Math.sqrt(kareToplam / uzunluk);
    for (let i = 0; i < uzunluk; i++) v[i] *= olcek;
    return tampon;
  }

  // iOS Safari ses bağlamını yalnız bir dokunuşun içinde başlatır: bağlam ilk kez kelimeyiCal() içinde
  // (dokunuşta) kurulur; "playing" olayındaki çağrı kurulmuş bağlamı kullanır.
  function sesBaglami() {
    if (!ses) {
      const Baglam = window.AudioContext || window.webkitAudioContext;
      if (!Baglam) return null;
      const ctx = new Baglam();
      const kazanc = ctx.createGain();
      kazanc.gain.value = 0;
      kazanc.connect(ctx.destination);
      ses = { ctx, kazanc, tampon: pembeGurultuTamponu(ctx), kaynak: null };
    }
    // iOS'ta "suspended" dışında "interrupted" da olabilir (arama, başka uygulama).
    if (ses.ctx.state !== 'running') {
      ses.ctx.resume().catch((hata) => {
        console.error('Arka plan gürültüsü başlatılamadı:', hata);
        sesUyarisi('Arka plan gürültüsü başlatılamadı, kelime gürültüsüz çalınıyor.');
      });
    }
    return ses;
  }

  function gurultuBaslat() {
    const s = sesBaglami();
    if (!s) {
      sesUyarisi('Bu tarayıcı arka plan gürültüsünü desteklemiyor, kelime gürültüsüz çalınıyor.');
      return;
    }
    clearTimeout(gurultuZamanlayici);
    if (!s.kaynak) {
      const kaynak = s.ctx.createBufferSource();
      kaynak.buffer = s.tampon;
      kaynak.loop = true;
      kaynak.connect(s.kazanc);
      kaynak.start();
      s.kaynak = kaynak;
    }
    const t = s.ctx.currentTime;
    s.kazanc.gain.cancelScheduledValues(t);
    s.kazanc.gain.setTargetAtTime(GURULTU_KAZANCI, t, 0.05);
  }

  function gurultuDurdur() {
    if (!ses || !ses.kaynak) return;
    const t = ses.ctx.currentTime;
    ses.kazanc.gain.cancelScheduledValues(t);
    ses.kazanc.gain.setTargetAtTime(0, t, 0.08);
    clearTimeout(gurultuZamanlayici);
    gurultuZamanlayici = setTimeout(() => {
      if (!ses.kaynak) return;
      ses.kaynak.stop();
      ses.kaynak.disconnect();
      ses.kaynak = null;
    }, 600);
  }

  /* ---------- Kelime sesi ---------- */

  const oynatici = new Audio();
  oynatici.preload = 'auto';
  let calanDugme = null;
  let yukluYol = '';
  let calmaNo = 0;
  let beklemeZamanlayici = 0;

  function sesUyarisi(metin) {
    el.sesUyarisi.textContent = metin;
  }

  function beklemeyiBirak() {
    clearTimeout(beklemeZamanlayici);
    beklemeZamanlayici = 0;
  }

  function takilmaBekle() {
    beklemeyiBirak();
    const no = calmaNo;
    beklemeZamanlayici = setTimeout(() => {
      beklemeZamanlayici = 0;
      if (no !== calmaNo || !calanDugme || oynatici.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
      console.error('Ses dosyası zamanında yüklenmedi:', yukluYol);
      sesiDurdur();
      yukluYol = '';
      sesUyarisi('Ses dosyası açılamadı. Bağlantını kontrol edip düğmeye yeniden dokun.');
    }, SES_BEKLEME_MS);
  }

  function calmaBitti() {
    beklemeyiBirak();
    if (calanDugme) {
      calanDugme.classList.remove('caliyor');
      calanDugme = null;
    }
    gurultuDurdur();
  }

  function sesiDurdur() {
    calmaNo++;
    oynatici.pause();
    calmaBitti();
  }

  function kelimeyiCal(kelime, dugme) {
    const yol = 'ses/' + veri.sesler[kelime] + '.m4a';
    const no = ++calmaNo;
    sesUyarisi('');
    if (calanDugme) calanDugme.classList.remove('caliyor');
    // Önceki çalma ve gürültüsü kesilir; gürültü yeni kelime gerçekten çalmaya başlayınca ("playing") yeniden açılır.
    oynatici.pause();
    gurultuDurdur();
    calanDugme = dugme;
    dugme.classList.add('caliyor');
    if (gurultuAcik) sesBaglami();
    if (yukluYol !== yol) {
      oynatici.src = yol;
      yukluYol = yol;
    } else {
      oynatici.currentTime = 0;
    }
    takilmaBekle();
    oynatici.play().catch((hata) => {
      // AbortError: daha yeni bir çalma ya da durdurma bunu kesti. NotSupportedError: dosya açılamadı,
      // onu aşağıdaki "error" olayı bildirir.
      if (no !== calmaNo || hata.name === 'AbortError' || hata.name === 'NotSupportedError') return;
      console.error('Ses çalınamadı:', yol, hata);
      sesUyarisi('Ses başlatılamadı. Düğmeye yeniden dokun.');
      calmaBitti();
    });
  }

  oynatici.addEventListener('playing', () => {
    beklemeyiBirak();
    if (gurultuAcik && calanDugme) gurultuBaslat();
  });
  // Veri gelmeyince gürültü susar; çalma SES_BEKLEME_MS içinde sürmezse takilmaBekle() hata verir.
  function takildi() {
    if (!calanDugme || oynatici.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
    gurultuDurdur();
    if (!beklemeZamanlayici) takilmaBekle();
  }
  oynatici.addEventListener('waiting', takildi);
  oynatici.addEventListener('stalled', takildi);
  oynatici.addEventListener('ended', calmaBitti);
  oynatici.addEventListener('error', () => {
    console.error('Ses dosyası açılamadı:', yukluYol, oynatici.error ? 'hata kodu ' + oynatici.error.code : '');
    yukluYol = '';
    sesUyarisi('Ses dosyası açılamadı. Bağlantını kontrol edip düğmeye yeniden dokun.');
    calmaBitti();
  });

  /* ---------- Ekranlar ---------- */

  function girisiCiz() {
    const kayitlar = sonuclariOku();
    el.bolumListesi.replaceChildren(...veri.bolumler.map((bolum) => {
      const ornekler = bolum.sorular[0].secenekler;
      const konumlar = farkliKonumlar(ornekler);
      const ornek = yazi('bolum-ornek', 'Örnek: ');
      ornekler.forEach((k, i) => {
        if (i > 0) ornek.append(', ');
        ornek.append(isaretliKelime(k, konumlar));
      });
      const alt = yazi('bolum-alt');
      alt.append(yazi('bolum-sayi', `${bolum.sorular.length} soru`), yazi('bolum-son', sonSonucMetni(kayitlar[bolum.id])));

      const dugme = document.createElement('button');
      dugme.type = 'button';
      dugme.className = 'bolum-karti';
      dugme.append(yazi('bolum-ad', bolum.ad), ornek, alt);
      dugme.addEventListener('click', () => bolumuBaslat(bolum));

      const li = document.createElement('li');
      li.append(dugme);
      return li;
    }));
  }

  function bolumuBaslat(bolum) {
    durum.bolum = bolum;
    durum.sorular = karistir(bolum.sorular.map((s) => ({ dogru: s.dogru, secenekler: karistir(s.secenekler.slice()) })));
    durum.sira = 0;
    durum.dogruSayisi = 0;
    durum.yanlislar = [];
    el.soruBolumAdi.textContent = bolum.ad;
    el.dinleIpucu.textContent = gurultuAcik
      ? 'İstediğin kadar tekrar dinleyebilirsin. Arka plan gürültüsü açık.'
      : 'İstediğin kadar tekrar dinleyebilirsin.';
    soruyuCiz();
    ekraniGoster(el.soru, el.dinle);
  }

  function soruyuCiz() {
    const soru = durum.sorular[durum.sira];
    const toplam = durum.sorular.length;
    durum.cevap = null;
    el.ilerlemeMetni.textContent = `Soru ${durum.sira + 1} / ${toplam}`;
    el.ilerlemeDolgu.style.transform = `scaleX(${(durum.sira + 1) / toplam})`;
    el.secenekler.replaceChildren(...soru.secenekler.map((kelime) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'secenek';
      d.dataset.kelime = kelime;
      d.append(yazi('secenek-kelime', kelime), yazi('secenek-etiket'));
      d.addEventListener('click', () => cevapla(kelime));
      return d;
    }));
    el.geriBildirim.replaceChildren();
    el.geriBildirim.className = 'geri-bildirim';
    el.karsilastir.hidden = true;
    el.sonraki.hidden = true;
    el.sonraki.textContent = durum.sira + 1 === toplam ? 'Sonucu gör' : 'Sonraki';
    sesUyarisi('');
  }

  function cevapla(secilen) {
    if (durum.cevap !== null) return;
    const soru = durum.sorular[durum.sira];
    const dogruMu = secilen === soru.dogru;
    durum.cevap = secilen;
    if (dogruMu) durum.dogruSayisi++;
    else durum.yanlislar.push({ hedef: soru.dogru, secilen });

    el.secenekler.querySelectorAll('.secenek').forEach((d) => {
      const kelime = d.dataset.kelime;
      const etiket = d.querySelector('.secenek-etiket');
      d.setAttribute('aria-disabled', 'true');
      if (kelime === soru.dogru) {
        d.classList.add('dogru');
        etiket.textContent = dogruMu ? 'Doğru' : 'Doğrusu';
      } else if (kelime === secilen) {
        d.classList.add('yanlis');
        etiket.textContent = 'Seçimin';
      } else {
        d.classList.add('soluk');
      }
    });

    if (dogruMu) {
      el.geriBildirim.className = 'geri-bildirim dogru';
      el.geriBildirim.append(yazi('geri-bildirim-sonuc', 'Doğru.'), ' Duyduğun kelime ', isaretliKelime(soru.dogru, new Set()), '.');
    } else {
      const konumlar = farkliKonumlar([soru.dogru, secilen]);
      el.geriBildirim.className = 'geri-bildirim yanlis';
      el.geriBildirim.append(
        yazi('geri-bildirim-sonuc', 'Yanlış.'), ' Doğrusu ', isaretliKelime(soru.dogru, konumlar),
        ', senin seçimin ', isaretliKelime(secilen, konumlar), '.'
      );
      el.dogruKelime.textContent = soru.dogru;
      el.secilenKelime.textContent = secilen;
      el.karsilastir.hidden = false;
    }
    el.sonraki.hidden = false;
  }

  function sonrakiSoru() {
    sesiDurdur();
    if (durum.sira + 1 < durum.sorular.length) {
      durum.sira++;
      soruyuCiz();
      window.scrollTo(0, 0);
      el.dinle.focus({ preventScroll: true });
    } else {
      bolumuBitir();
    }
  }

  function bolumuBitir() {
    const bolum = durum.bolum;
    const toplam = durum.sorular.length;
    const kaydedildi = sonucuKaydet(bolum.id, durum.dogruSayisi, toplam);

    el.sonucBolumAdi.textContent = bolum.ad;
    el.skorSayi.textContent = `${durum.dogruSayisi} / ${toplam}`;

    const sayac = new Map();
    durum.yanlislar.forEach(({ hedef, secilen }) => {
      const k = karisiklik(hedef, secilen);
      const anahtar = k.hedef + '\u0000' + k.secilen;
      const kayit = sayac.get(anahtar);
      if (kayit) kayit.sayi++;
      else sayac.set(anahtar, { hedef: k.hedef, secilen: k.secilen, sayi: 1 });
    });
    const liste = Array.from(sayac.values()).sort((a, b) => b.sayi - a.sayi).slice(0, GOSTERILEN_KARISIKLIK);
    el.karisiklar.replaceChildren(...liste.map((k) => {
      const li = document.createElement('li');
      // Tek ses farkıysa harfler işaretlenir; değilse (karisiklik() kelimeyi döndürdüyse) kelimeler düz yazılır.
      const tekHarf = Array.from(k.hedef).length === 1 && Array.from(k.secilen).length === 1;
      const konum = tekHarf ? new Set([0]) : new Set();
      const sesler = yazi('karisik-ses');
      sesler.append(isaretliKelime(k.hedef, konum), ' yerine ', isaretliKelime(k.secilen, konum));
      li.append(sesler, yazi('karisik-sayi', `${k.sayi} kez`));
      return li;
    }));
    el.karisiklar.hidden = liste.length === 0;
    el.karisikYok.hidden = liste.length > 0;
    el.kayitUyarisi.hidden = kaydedildi;

    girisiCiz();
    ekraniGoster(el.sonuc, el.sonucBaslik);
  }

  function girise() {
    sesiDurdur();
    ekraniGoster(el.giris, el.girisBaslik);
  }

  /* ---------- Başlangıç ---------- */

  const sorunlar = veriSorunlari(veri);
  if (sorunlar.length > 0) {
    sorunlar.forEach((s) => console.error('Kelime listesi:', s));
    el.yuklemeHatasi.textContent = 'Alıştırma yüklenemedi: kelime listesi okunamadı. Sayfayı yenileyip yeniden dene.';
    el.yuklemeHatasi.hidden = false;
    el.gurultuAnahtari.disabled = true;
    return;
  }

  girisiCiz();

  el.gurultuAnahtari.addEventListener('click', () => {
    gurultuAcik = !gurultuAcik;
    el.gurultuAnahtari.setAttribute('aria-checked', String(gurultuAcik));
    el.gurultuDurumu.textContent = gurultuAcik ? 'Açık' : 'Kapalı';
  });
  el.geri.addEventListener('click', girise);
  el.dinle.addEventListener('click', () => kelimeyiCal(durum.sorular[durum.sira].dogru, el.dinle));
  el.dogrusunuDinle.addEventListener('click', () => kelimeyiCal(durum.sorular[durum.sira].dogru, el.dogrusunuDinle));
  el.secileniDinle.addEventListener('click', () => {
    if (durum.cevap !== null) kelimeyiCal(durum.cevap, el.secileniDinle);
  });
  el.sonraki.addEventListener('click', sonrakiSoru);
  el.yeniden.addEventListener('click', () => bolumuBaslat(durum.bolum));
  el.bolumlereDon.addEventListener('click', girise);
})();
