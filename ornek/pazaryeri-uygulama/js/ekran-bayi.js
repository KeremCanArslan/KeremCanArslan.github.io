(function () {
  'use strict';

  const { ekran, motor, hesapId, hesapSec, gec, pencereAc, pencereKapat, kisaBildirim } = globalThis.BayiArayuz;
  const { kacir, baslik, ustBaslik, secimDugmesi, secimSatiri, dugme, onayDugmeleri, alan, para, gun, zamanEtiketi,
    urunSatiri, tutarSatiri, siparisUrunAdi, siparisSatiri, adimlar, adimCizgisi, bayiHatasi, bayiEki,
    bayiIsYolu, saticiSiparisYolu } = globalThis.BayiOrtak;
  const { bayiler } = globalThis.BayiVeri;
  const rol = 'bayi';
  const bugunYolu = '/bayi';
  const gecmisYolu = '/bayi/gecmis';
  const odemelerYolu = '/bayi/odemeler';
  const bayiId = () => hesapId(rol);
  const kisiAdi = kisi => motor[kisi.tur](kisi.id).ad;

  function hesapDugmesi() {
    return secimDugmesi(motor.bayi(bayiId()).ad, 'bayi-hesaplari');
  }

  function hesaplariGrupla(liste, gunuOku) {
    const sehirler = new Map();
    for (const bayi of liste) {
      const { gelecek, teslimEdilecek } = gunuOku(bayi.id);
      if (!sehirler.has(bayi.sehir)) sehirler.set(bayi.sehir, []);
      sehirler.get(bayi.sehir).push({ ...bayi, bekleyen: gelecek.length + teslimEdilecek.length });
    }
    return sehirler;
  }

  function hesaplariAc() {
    pencereAc({
      baslik: 'Bayi seçin',
      icerik: () => {
        const sehirler = hesaplariGrupla(bayiler, motor.bayiGunu);
        const bekleyenler = [...sehirler.values()].flat().filter(bayi => bayi.bekleyen);
        const gruplar = [
          ['Bekleyen işi olanlar', bekleyenler],
          ...Array.from(sehirler, ([sehir, liste]) => [sehir, liste.filter(bayi => !bayi.bekleyen)])
        ];
        return gruplar.filter(([, liste]) => liste.length).map(([ad, liste]) =>
          '<section class="bayi-hesap-grubu"><h3>' + kacir(ad) + '</h3>' + liste.map(bayi =>
            secimSatiri(bayi.ad, bayi.bekleyen ? bayi.bekleyen + ' bekleyen iş' : 'Bekleyen iş yok', {
              secili: bayi.id === bayiId(), islem: 'bayi-hesabi-sec', deger: bayi.id
            })).join('') + '</section>').join('');
      },
      olaylar: { click: { 'bayi-hesabi-sec': (_, eleman) => hesapSec(rol, eleman.dataset.deger) } }
    });
  }

  function teslimGorunumu(is) {
    const { kimden, kime, siparis } = is;
    if (siparis.durum === 'incelemede') return {
      eylem: 'incelendi', dugme: 'İnceledim, paketledim', soru: 'Ürünü inceleyip paketlediniz mi?',
      taraf: kimden, etiket: 'Getiren', tur: 'birincil', tutar: siparis.tutar, hazir: false
    };
    const alma = siparis.durum === 'saticida' || siparis.durum === 'yolda';
    return {
      eylem: alma ? 'teslim-aldi' : 'teslim-etti',
      dugme: alma ? 'Teslim aldım' : 'Teslim ettim',
      soru: alma ? 'Ürünü teslim aldınız mı?' : 'Ürünü teslim ettiniz mi?',
      taraf: alma ? kimden : kime,
      etiket: alma ? 'Getiren' : 'Alacak',
      tur: alma ? 'birincil' : 'murekkep',
      tutar: null,
      hazir: siparis.durum === 'alici-bayisinde'
    };
  }

  function isSatiri(is) {
    const { siparis } = is;
    const gorunum = teslimGorunumu(is);
    return '<li class="bayi-is" data-siparis="' + kacir(siparis.kod) + '">' + urunSatiri(siparis, {
      ad: siparisUrunAdi(siparis), alt: '', vurgu: siparis.kod, hazir: gorunum.hazir,
      durum: gorunum.etiket + ': ' + kisiAdi(gorunum.taraf)
    }) + dugme(gorunum.dugme, { islem: 'bayi-teslim-onayi', deger: siparis.kod, tur: gorunum.tur }) + '</li>';
  }

  function bugun() {
    const { gelecek, teslimEdilecek } = motor.bayiGunu(bayiId());
    const inceleme = is => is.siparis.durum === 'incelemede';
    const gruplar = [['İncelenecek ürünler', gelecek.filter(inceleme)],
      ['Gelecek ürünler', gelecek.filter(is => !inceleme(is))], ['Teslim edilecek ürünler', teslimEdilecek]];
    const icerik = gruplar.filter(([, liste]) => liste.length).map(([ad, liste]) =>
      '<section><h2>' + kacir(ad) + '</h2><ul>' + liste.map(isSatiri).join('') + '</ul></section>').join('');
    return '<div class="sayfa bayi-sayfa bayi-bugun">' + hesapDugmesi() + baslik('Bugün') +
      (icerik || '<div class="bos-ekran"><p>Bugün bekleyen ürün yok.</p></div>') + '</div>';
  }

  function teslimBildirimi(siparis, eylem, aliciBayisi, bildirimVar) {
    if (eylem === 'teslim-etti' && siparis.durum === 'yolda') {
      return { metin: bayiEki(aliciBayisi.ad, 'yonelme') + ' yola çıktı', baglanti: {
        metin: aliciBayisi.ad + '’ni aç', yol: bayiIsYolu(aliciBayisi.id, siparis.kod)
      } };
    }
    if (['alici-bayisinde', 'iade'].includes(siparis.durum) && bildirimVar) {
      return { metin: 'Alıcıya bildirim gitti', baglanti: {
        metin: 'Alıcı ekranında gör', yol: '/alici'
      } };
    }
    if (eylem === 'incelendi') return { metin: 'İncelendi, paketlendi', baglanti: {
      metin: 'Satıcıya geç', yol: saticiSiparisYolu(siparis.kod, siparis.saticiId)
    } };
    if (eylem === 'teslim-etti' && siparis.durum === 'teslim-edildi') {
      const tutar = para(siparis.tutar);
      if (siparis.saticiBayisiId === siparis.aliciBayisiId) {
        return { metin: 'Teslim edildi, ' + tutar + ' hesabınıza geçti' };
      }
      const bayi = motor.bayi(siparis.saticiBayisiId);
      return { metin: tutar + ' ' + bayiEki(bayi.ad, 'yonelme') + ' geçti', baglanti: {
        metin: bayi.ad + '’ni aç',
        yol: odemelerYolu + '?' + new URLSearchParams({ hesap: bayi.id })
      } };
    }
    if (eylem === 'uygun-degil') return { metin: 'Ürün satıcıya geri verildi' };
    return { metin: eylem === 'teslim-aldi' ? 'Teslim alındı' : 'Teslim edildi' };
  }

  function teslimOnayi(_, eleman) {
    const hesap = bayiId();
    const { gelecek, teslimEdilecek } = motor.bayiGunu(hesap);
    const is = [...gelecek, ...teslimEdilecek].find(is => is.siparis.kod === eleman.dataset.deger);
    if (!is) return;
    const { siparis } = is;
    onayAc(siparis, hesap, teslimGorunumu(is));
  }

  function onayAc(siparis, hesap, gorunum) {
    const eylem = {
      'teslim-aldi': motor.teslimAldi, 'teslim-etti': motor.teslimEtti,
      incelendi: motor.inceledi, 'uygun-degil': motor.uygunDegil
    }[gorunum.eylem];
    const inceleme = gorunum.eylem === 'incelendi';
    const iade = gorunum.eylem === 'uygun-degil';
    pencereAc({
      baslik: gorunum.soru,
      icerik: urunSatiri(siparis, {
        ad: siparisUrunAdi(siparis), alt: '', vurgu: siparis.kod,
        durum: gorunum.etiket + ': ' + kisiAdi(gorunum.taraf)
      }) + (gorunum.tutar == null ? '' : '<p class="sayisal">Satıcıya ödenecek <strong>' + para(gorunum.tutar) + '</strong></p>') +
        (iade ? '<p>Satıcıya ödeme yapılmaz, alıcının parası iade edilir.</p>' : '') +
        onayDugmeleri(gorunum.dugme, 'bayi-teslim-kaydet', gorunum.tur) +
        (inceleme ? dugme('Ürün uygun değil', { islem: 'uygun-degil-sor', tur: 'metin' }) : ''),
      olaylar: { click: {
        ...(inceleme ? { 'uygun-degil-sor': () => onayAc(siparis, hesap, {
          ...gorunum, eylem: 'uygun-degil', soru: 'Ürünü satıcıya geri mi veriyorsunuz?',
          dugme: 'Satıcıya geri verdim', tur: 'murekkep', tutar: null
        }) } : {}),
        'bayi-teslim-kaydet': (_, dugme) => {
          dugme.disabled = true;
          try {
            const yeni = eylem(siparis.kod, hesap);
            const bildirim = teslimBildirimi(yeni, gorunum.eylem, motor.bayi(yeni.aliciBayisiId),
              motor.bildirimler().some(oge => oge.kod === yeni.kod));
            kisaBildirim(bildirim.metin, bildirim.baglanti);
          } catch (hata) {
            const metin = bayiHatasi(hata);
            motor.disaridanYenile();
            kisaBildirim(metin);
          }
          pencereKapat();
        }
      } }
    });
  }

  function gecmisMetni(olay, siparis, kaynak) {
    if (olay.olay === 'incelendi') {
      const hareket = hesapHareketi(siparis, olay.bayiId);
      const tutar = hareket ? (hareket.gecti ? gun(hareket.zaman) + ' ' : '') + hesapTutariMetni(hareket) : '';
      return 'İncelendi, paketlendi' + (tutar ? ' · ' + tutar : '');
    }
    if (olay.olay === 'uygun-degil') return 'Ürün satıcıya geri verildi';
    if (olay.olay === 'teslim-aldi') {
      const getiren = olay.bayiId === siparis.saticiBayisiId ?
        kaynak.satici(siparis.saticiId) : kaynak.bayi(siparis.saticiBayisiId);
      return getiren.ad + ' getirdi';
    }
    if (olay.bayiId === siparis.aliciBayisiId) return kaynak.alici(siparis.aliciId).ad + ' teslim aldı';
    return bayiEki(kaynak.bayi(siparis.aliciBayisiId).ad, 'yonelme') + ' verildi';
  }

  const aramaMetni = metin => metin.toLocaleLowerCase('tr').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/[\s-]+/g, '');

  function gecmisiGrupla(kayitlar, arama, simdi = new Date()) {
    const sorgu = aramaMetni(arama);
    const gunler = new Map();
    const sirali = [...kayitlar].sort((sol, sag) => sag.zaman - sol.zaman);
    for (const kayit of sirali) {
      if (![kayit.kod, kayit.siparis.urunAd].some(metin => aramaMetni(metin).includes(sorgu))) continue;
      const tarih = new Date(kayit.zaman);
      const anahtar = tarih.toDateString();
      if (!gunler.has(anahtar)) gunler.set(anahtar, { ad: gun(tarih, simdi), kayitlar: [] });
      gunler.get(anahtar).kayitlar.push(kayit);
    }
    return [...gunler.values()];
  }

  function gecmisSonuclari(arama) {
    const hesap = bayiId();
    const kayitlar = motor.bayiGecmisi(hesap).map(olay => ({ ...olay, siparis: motor.siparis(olay.kod) }));
    const gruplar = gecmisiGrupla(kayitlar, arama);
    if (!gruplar.length) {
      return '<div class="bos-ekran"><p>' + (arama.trim() ?
        'Kayıt bulunamadı. Başka bir kod ya da ürün adı yazın.' : 'Henüz teslim kaydı yok.') + '</p></div>';
    }
    return gruplar.map(({ ad, kayitlar }) => '<section><h2>' + kacir(ad) + '</h2><ul>' + kayitlar.map(olay =>
      '<li>' + siparisSatiri(olay.siparis, {
        yol: '/bayi/yolculuk/' + encodeURIComponent(olay.kod) + '?' + new URLSearchParams({ hesap }),
        durum: gecmisMetni(olay, olay.siparis, motor), zaman: olay.zaman
      }) + '</li>').join('') + '</ul></section>').join('');
  }

  function gecmis(_, q) {
    const arama = q.ara ?? '';
    return '<div class="sayfa bayi-sayfa bayi-gecmis">' + hesapDugmesi() + baslik('Geçmiş') +
      '<form data-taslak="bayi-arama" data-islem="gecmis-ara-gonder" role="search">' + alan({
        ad: 'ara', etiket: 'Kod ya da ürün ara', deger: arama, tur: 'search', ipucu: 'Kod ya da ürün ara',
        islem: 'gecmis-ara', gizli: true, onEk: 'ara'
      }) + '</form><div id="bayi-gecmis-sonuclari">' + gecmisSonuclari(arama) + '</div></div>';
  }

  function aramaYaz(_, eleman, p, q) {
    const arama = eleman.value;
    const sorgu = new URLSearchParams();
    if (q.hesap) sorgu.set('hesap', q.hesap);
    if (arama) sorgu.set('ara', arama);
    const adres = sorgu.toString();
    gec(gecmisYolu + (adres ? '?' + adres : ''), { yerinde: true });
    eleman.closest('main').querySelector('#bayi-gecmis-sonuclari').innerHTML = gecmisSonuclari(arama);
  }

  function yolculuk(p) {
    const siparis = motor.siparis(p.kod);
    if (!siparis || ![siparis.saticiBayisiId, siparis.aliciBayisiId].includes(bayiId())) {
      return ustBaslik('Sipariş bulunamadı', gecmisYolu) +
        '<div class="sayfa bos-ekran">' + dugme('Geçmişe dön', { yol: gecmisYolu, tur: 'ikincil' }) + '</div>';
    }
    const gosterilecekAdimlar = adimlar(siparis, motor, { bayiBakisi: true });
    const hesapTutari = bayiHesapTutari(siparis, bayiId());
    return ustBaslik('Siparişin yolculuğu', gecmisYolu) +
      '<div class="sayfa durum-icerik bayi-yolculuk">' + urunSatiri(siparis, { ad: siparisUrunAdi(siparis), alt: '', vurgu: siparis.kod }) +
      hesapTutari + adimCizgisi(gosterilecekAdimlar) + '</div>';
  }

  function hesapHareketi(siparis, hesap) {
    if (siparis.saticiBayisiId !== hesap || siparis.durum === 'iade') return null;
    const inceleme = siparis.olaylar.find(olay => olay.olay === 'incelendi');
    if (!inceleme) return null;
    const gecti = siparis.durum === 'teslim-edildi';
    const zaman = gecti ? siparis.olaylar.findLast(olay => olay.olay === 'teslim-etti')?.zaman : inceleme.zaman;
    return { siparis, gecti, zaman, incelemeZamani: inceleme.zaman };
  }

  function hesapTutariMetni(hareket) {
    return para(hareket.siparis.tutar) + (hareket.gecti ?
      ' hesabınıza geçti' : ', alıcı teslim alınca hesabınıza geçecek');
  }

  const onayBekliyor = 'Satıcının onayı bekleniyor';

  function odemeBolumu(baslik, satirlar, bosMetin) {
    return '<section><h2>' + baslik + '</h2>' + (satirlar.length ?
      '<ul>' + satirlar.join('') + '</ul>' : '<p>' + bosMetin + '</p>') + '</section>';
  }

  function odemeler() {
    const hesap = bayiId();
    const hareketler = motor.bayiGecmisi(hesap).filter(olay => olay.olay === 'incelendi')
      .map(olay => hesapHareketi(motor.siparis(olay.kod), hesap)).filter(Boolean);
    const gecenler = hareketler.filter(h => h.gecti).sort((sol, sag) => sag.zaman - sol.zaman);
    const gececekler = hareketler.filter(h => !h.gecti);
    const odenecekler = hareketler.filter(h => h.siparis.paraAlindi == null);
    const odenenler = hareketler.filter(h => h.siparis.paraAlindi != null)
      .sort((sol, sag) => sag.siparis.paraAlindi - sol.siparis.paraAlindi);
    const toplam = liste => liste.reduce((kurus, h) => kurus + Math.round(h.siparis.tutar * 100), 0) / 100;
    const satir = (siparis, durum, durumZamani) => '<li class="satici-odeme-satiri">' + urunSatiri(siparis, {
      yol: '/bayi/yolculuk/' + encodeURIComponent(siparis.kod) + '?' + new URLSearchParams({ hesap }),
      ad: siparisUrunAdi(siparis, { miktarli: false }), alt: siparis.kod, durum, durumZamani
    }) + '</li>';
    return '<div class="sayfa bayi-sayfa satici-odemeler">' + hesapDugmesi() + baslik('Bakiye') +
      tutarSatiri('Hesabınıza geçen', toplam(gecenler)) +
      tutarSatiri('Geçecek', toplam(gececekler)) +
      tutarSatiri('Satıcılara ödediğiniz', toplam(odenenler)) +
      (hareketler.length ? '' : '<p class="siparis-notu">Para, ürünü satıcıdan alıp parasını ödeyen bayinin hesabına geçer.</p>') +
      odemeBolumu('Alıcı teslim alınca geçecekler', gececekler.map(h => satir(h.siparis, 'İncelendi', h.zaman)),
        'Bekleyen ödemeniz yok.') +
      odemeBolumu('Hesabınıza geçenler', gecenler.map(h => satir(h.siparis, 'Teslim edildi', h.zaman)),
        'Henüz hesabınıza ödeme geçmedi.') +
      (odenecekler.length ? odemeBolumu('Satıcılara ödenecekler',
        odenecekler.map(h => satir(h.siparis, onayBekliyor, h.incelemeZamani))) : '') +
      odemeBolumu('Satıcılara ödedikleriniz',
        odenenler.map(h => satir(h.siparis, 'Ödendi', h.siparis.paraAlindi)), 'Satıcılara ödemeniz yok.') + '</div>';
  }

  function bayiHesapTutari(siparis, hesap) {
    if (siparis.durum === 'iade') return '<p class="siparis-toplami">Satıcıya ödeme yapılmadı.</p>';
    const hareket = hesapHareketi(siparis, hesap);
    if (!hareket) return '';
    const odeme = siparis.paraAlindi == null ? onayBekliyor :
      'Satıcıya ' + para(siparis.tutar) + ' ödendi · ' + zamanEtiketi(siparis.paraAlindi, { tarihli: true });
    return '<p class="siparis-toplami">' + kacir(hesapTutariMetni(hareket)) + '</p>' +
      '<p class="siparis-notu">' + odeme + '</p>';
  }

  const hesapOlaylari = { 'bayi-hesaplari': hesaplariAc };
  ekran(bugunYolu, {
    rol, sekme: bugunYolu, baslik: 'Bugün', ciz: bugun,
    bagla(kok, p, q, yerel) {
      if (!q.kod || yerel.iseGidildi) return;
      const hedef = [...kok.querySelectorAll('[data-siparis]')].find(satir => satir.dataset.siparis === q.kod);
      if (!hedef) return;
      yerel.iseGidildi = true;
      hedef.scrollIntoView({ block: 'nearest' });
    },
    olaylar: { click: { ...hesapOlaylari, 'bayi-teslim-onayi': teslimOnayi } }
  });
  ekran(gecmisYolu, {
    rol, sekme: gecmisYolu, baslik: 'Geçmiş', ciz: gecmis,
    olaylar: {
      click: hesapOlaylari,
      input: { 'gecmis-ara': aramaYaz },
      submit: { 'gecmis-ara-gonder': (_, form) => form.querySelector('input').blur() }
    }
  });
  ekran(odemelerYolu, {
    rol, sekme: odemelerYolu, baslik: 'Bakiye', ciz: odemeler, olaylar: { click: hesapOlaylari }
  });
  ekran('/bayi/yolculuk/:kod', { rol, geri: gecmisYolu, baslik: 'Siparişin yolculuğu', ciz: yolculuk });

  globalThis.BayiEkrani = { bayiHesapTutari, hesaplariGrupla, teslimGorunumu, teslimBildirimi, gecmisMetni, gecmisiGrupla };
})();
