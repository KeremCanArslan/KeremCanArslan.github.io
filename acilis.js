'use strict';

(() => {
  const kok = document.documentElement;
  const ingilizce = kok.lang === 'en';
  const ayrintiYolu = ingilizce ? 'work/' : 'isler/';
  // Eski ana sayfadan ayrıntı sayfasına taşınan bağlantılar.
  const tasinanBolumler = new Set(ingilizce ? [
    'all-demos',
    'tech',
    'how',
    'tools',
    'about',
    'experience',
    'clients',
    'guncel',
    'ornek-sayi',
    'work-kasa',
    'work-mesaj',
    'work-cari',
    'work-lastik',
    'work-sinyal',
    'work-heykel',
  ] : [
    'araclar',
    'dizin',
    'guncel',
    'hakkimda',
    'is-cari',
    'is-heykel',
    'is-kasa',
    'is-lastik',
    'is-mesaj',
    'is-sinyal',
    'musteriler',
    'nasil',
    'ornek-sayi',
    'teknoloji',
  ]);

  function parcaKimligi() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch {
      return '';
    }
  }

  function eskiBolumeGit() {
    const kimlik = parcaKimligi();
    if (!tasinanBolumler.has(kimlik) || document.getElementById(kimlik)) return false;
    const adres = new URL(ayrintiYolu, location.href);
    adres.search = location.search;
    adres.hash = location.hash;
    location.replace(adres.href);
    return true;
  }

  if (eskiBolumeGit()) return;
  addEventListener('hashchange', eskiBolumeGit);

  const hedef = document.getElementById(parcaKimligi());
  const $ = secici => document.querySelector(secici);
  const mix = (a, b, t) => a + (b - a) * t;
  const sinir=t=>Math.min(1,Math.max(0,t));
  const yum=t=>{t=sinir(t);return t*t*(3-2*t)};
  const hareketTercihi=matchMedia('(prefers-reduced-motion: reduce)');
  const dokunmatik=matchMedia('(pointer: coarse)');
  const hafifCiz=()=>innerWidth<760||dokunmatik.matches;
  const ust=$('.ust'),menuSeridi=$('.menu-seridi');

  const portly = $('#portly');
  const g = portly.querySelector('.grup');
  const ip = portly.querySelector('.ip');
  const isr = portly.querySelector('.isr');
  const portlyGiris = portly.querySelector('.yazi');
  const portlySon = portly.querySelector('.son');
  const L=[...g.querySelectorAll('.lev')],Y=[...g.querySelectorAll('.yt')];
  const isler=[...document.querySelectorAll('.is-bolum')].map(bolum=>({
    bolum,
    gecis:bolum.querySelector('.is-gecis'),
    medya:bolum.querySelector('.is-medya'),
    golge:bolum.querySelector('.is-golge'),
    levha:bolum.querySelector('.is-levha'),
    telefon:bolum.querySelector('.is-telefon'),
    yon:bolum.classList.contains('ters')?-1:1
  }));
  const bolumler=[portly,...isler.map(is=>is.bolum)];
  const menuTonlari=isler.map(is=>is.bolum.style.getPropertyValue('--is-onceki'));
  const sonSahneTonu=bolumler.at(-1).style.getPropertyValue('--is-ton');
  const ilerlemeler=[],yenidenCiz=bolumler.map(()=>true);
  let fx=0,fy=0,hx=0,hy=0;
  let olcumler,W,H,y,sonSahneBitisi,menuAlti;
  let etkin=-1,raf=null,azalt=false,hazirlaniyor=false;
  let bosHazirlikPlanlandi = false;

  function kalinlikEkle(levha,adim){
    if(hafifCiz())return;
    for(let kat=6;kat>0;kat--){
      const kenar=document.createElement('div');
      kenar.className='kal';
      kenar.style.transform=`translateZ(${-kat*adim}px)`;
      levha.prepend(kenar);
    }
  }

  function portlyOlcegi(W,H){
    return W<760?Math.min(W/390,H/800)*.66:Math.min(W/1440,H/860);
  }

  function portlyCiz(W, H, hp) {
    const tel = W < 760;
    const bir = yum(hp / .45);
    const dol = yum((hp - .46) / .36);
    const ac = yum((hp - .66) / .3);
    const m = portlyOlcegi(W, H);
    const yari = hafifCiz() && CSS.supports('zoom', '.5');
    const s = mix(mix(tel ? .36 : .44, .5, bir), .6, dol) * m * (yari ? 2 : 1);
    g.classList.toggle('kucuk', yari);
    const ry = mix(mix(49, 26, bir), -9, dol) + hx * 7;
    const rx = mix(mix(-10, -6, bir), -2, dol) - hy * 5;
    const ortaX = W * (tel ? .5 : mix(mix(.70, .72, bir), .69, dol));
    const ortaY = H * (tel ? mix(.73, .72, dol) : mix(.50, .515, dol));

    g.style.transform = `translate3d(${ortaX}px,${ortaY}px,0) scale3d(${s},${s},${s}) rotateX(${rx}deg) rotateY(${ry}deg)`;
    const ar = mix(tel ? 390 : 455, 24, bir);
    L.forEach((levha, i) => {
      levha.style.transform = `translateZ(${(i - 1.5) * ar}px)`;
      levha.lastElementChild.style.opacity = 1 - yum(hp / .3);
      if (i < 3) levha.style.opacity = 1 - yum((hp - .6) / .08);
    });
    const isaretOpakligi = 1 - yum((hp - .3) / .12);
    isr.style.opacity = isaretOpakligi;
    ip.style.opacity = isaretOpakligi;
    ip.style.transform = `translateZ(${-1.5 * ar}px) rotateY(-90deg) scaleX(${3 * ar / 1365})`;
    Y.forEach((levha, i) => {
      const yon = i ? 1 : -1;
      levha.style.opacity = ac;
      levha.style.transform = `translate3d(${yon * mix(0, 470, ac)}px,${mix(0, i ? 34 : -34, ac)}px,${mix(0, -190, ac)}px) rotateY(${-yon * mix(0, 17, ac)}deg)`;
    });
    const girisOpakligi = 1 - yum((hp - .4) / .14);
    const sonOpakligi = yum((hp - .62) / .18);
    portlyGiris.style.opacity = girisOpakligi;
    portlySon.style.opacity = sonOpakligi;
    portlyGiris.classList.toggle('etkin-bag', girisOpakligi > .5);
    portlySon.classList.toggle('etkin-bag', sonOpakligi > .5);
  }

  function ilkIsiBosluktaHazirla() {
    if (document.readyState !== 'complete' || bosHazirlikPlanlandi || hazirlaniyor ||
        isler[0].sayfa || navigator.connection?.saveData) return;
    bosHazirlikPlanlandi = true;
    const hazirla = () => {
      bosHazirlikPlanlandi = false;
      if (!navigator.connection?.saveData) sahneHazirla(true);
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(hazirla);
    else setTimeout(hazirla, 200);
  }

  async function sahneHazirla(ilkIsUzakta = false){
    if(hazirlaniyor)return;
    const y=scrollY,H=innerHeight;
    let sira=-1,enYakin=Infinity,enGorunen=-1;
    for(const [i,aday] of isler.entries()){
      if(aday.sayfa)continue;
      const {baslangic,boy,mesafe}=olcumler[i+1];
      const bitis=baslangic+boy+mesafe;
      const gorunen=Math.max(0,Math.min(y+H,bitis)-Math.max(y,baslangic));
      const uzaklik=Math.max(0,baslangic-y-H,y-bitis);
      if(uzaklik<=1.5*H&&(gorunen>enGorunen||(gorunen===enGorunen&&uzaklik<enYakin))){
        sira=i;
        enYakin=uzaklik;
        enGorunen=gorunen;
      }
    }
    // Yakındaki sahneler önce gelir; uzaktaki ilk iş yalnız boşta hazırlanır.
    if(sira<0){
      if(!ilkIsUzakta||isler[0].sayfa)return;
      sira=0;
    }

    const is=isler[sira];
    hazirlaniyor=true;
    isOlc(is);
    kalinlikEkle(is.levha,4);
    is.bolum.querySelectorAll('template').forEach(sablon=>sablon.replaceWith(sablon.content));
    is.sayfa=is.levha.querySelector('img');
    is.telefonSayfasi=is.telefon.querySelector('img');
    is.telefonKayma=100*(1-2.1*Number(is.telefonSayfasi.getAttribute('width'))/Number(is.telefonSayfasi.getAttribute('height')));
    yenidenCiz[sira+1]=true;
    kareIste();
    await Promise.all([is.sayfa,is.telefonSayfasi].map(async img=>{
      try{
        await img.decode();
      }catch(hata){
        console.warn('Sahne görseli önceden çözülemedi',img.currentSrc||img.src,hata);
      }
    }));
    hazirlaniyor=false;
    sahneHazirla();
    ilkIsiBosluktaHazirla();
  }

  function levhaAltKenari(is,x,y,z,rx,ry,rz,olcek){
    const radyan=Math.PI/180;
    const sinX=Math.sin(rx*radyan),cosX=Math.cos(rx*radyan);
    const sinY=Math.sin(ry*radyan),cosY=Math.cos(ry*radyan);
    const sinZ=Math.sin(rz*radyan),cosZ=Math.cos(rz*radyan);
    const alt=is.levhaBoy*olcek/2;
    const kose=yon=>{
      const yan=yon*is.levhaEn*olcek/2;
      const donenX=yan*cosZ-alt*sinZ;
      const donenY=yan*sinZ+alt*cosZ;
      const donenZ=-donenX*sinY;
      const perspektif=1450/(1450-z-donenY*sinX-donenZ*cosX);
      return {
        x:(x+donenX*cosY)*perspektif,
        y:is.perspektifY+(y+donenY*cosX-donenZ*sinX-is.perspektifY)*perspektif,
        perspektif
      };
    };
    const sol=kose(-1),sag=kose(1);
    return {
      x:(sol.x+sag.x)/2,y:(sol.y+sag.y)/2,
      genislik:Math.hypot(sag.x-sol.x,sag.y-sol.y),
      aci:Math.atan2(sag.y-sol.y,sag.x-sol.x),
      olcek:olcek*(sol.perspektif+sag.perspektif)/2
    };
  }

  function golgeCiz(is,x,y,z,rx,ry,rz,olcek){
    const son=is.golgeSon;
    if(!son.genislik)return;
    const kenar=levhaAltKenari(is,x*is.levhaEn/100,y*is.levhaBoy/100,z,rx,ry,rz,olcek);
    is.golge.style.transform=`translate(${kenar.x-son.x}px,${kenar.y-son.y}px)
      rotate(${kenar.aci-son.aci}rad) scale(${kenar.genislik/son.genislik},${kenar.olcek/son.olcek})`;
  }

  function isCiz(is,p,W){
    is.gecis.style.opacity=1-yum(p/.22);
    if(!is.sayfa)return;
    const mobil=W<760;
    const levhaOpaklik=yum(p/.08);
    const donus=yum((p-.06)/.36);
    const aci=1-donus;
    const sayfa=yum((p-.42)/.47);
    const telefonSureci=(p-(mobil?.12:.44))/(mobil?.30:.28);
    const telefonGiris=yum(telefonSureci);
    const telefonSayfa=yum((p-(mobil?.40:.56))/(mobil?.54:.34));
    const yon=is.yon;

    is.levha.style.opacity=levhaOpaklik;
    is.golge.style.opacity=levhaOpaklik*mix(.72,.38,donus);
    const x=mobil?0:4*yon*aci,y=6*aci,z=-.305*W*aci;
    const rx=mix(-10,mobil?18:0,donus),ry=yon*mix(46,mobil?12:0,donus),rz=mobil?-7*yon*donus:0;
    const olcek=mix(.78,1,donus);
    // Derinlik, öne gelen kenarı da perspektif düzleminin gerisinde tutar.
    is.levha.style.transform=`translate3d(${x}%,${y}%,${z}px)
      rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${olcek})`;
    if(donus<1)golgeCiz(is,x,y,z,rx,ry,rz,olcek);
    else is.golge.style.transform='none';
    is.sayfa.style.transform=`translateY(${-55*sayfa}%)`;
    is.telefon.style.opacity=yum(telefonSureci/.15);
    is.telefon.style.transform=`translate3d(0,${is.telefonYolu*(1-telefonGiris)}px,${mix(-24,mobil?0:28,telefonGiris)}px)
      rotateX(${mix(-12,0,telefonGiris)}deg) rotateY(${mix(-25*yon,0,telefonGiris)}deg) scale(${mix(.92,1,telefonGiris)})`;
    is.telefonSayfasi.style.transform=`translateY(${-(mobil?is.telefonKayma:58)*telefonSayfa}%)`;
  }

  function kareIste(){
    if(raf===null)raf=requestAnimationFrame(kare);
  }

  function isOlc(is){
    const mobil=innerWidth<760;
    const medyaUstu=is.medya.offsetTop,medyaBoy=is.medya.offsetHeight;
    const levhaUstu=is.levha.offsetTop;
    is.levhaEn=is.levha.offsetWidth;
    is.levhaBoy=is.levha.offsetHeight;
    is.perspektifY=medyaBoy*.46-levhaUstu-is.levhaBoy/2;
    is.golgeSon=levhaAltKenari(is,0,0,0,mobil?18:0,mobil?is.yon*12:0,mobil?-7*is.yon:0,1);

    const medyaAltPayi=Math.max(0,innerHeight-medyaUstu-medyaBoy);
    const telefonMesafesi=medyaBoy-is.telefon.offsetTop+medyaAltPayi;
    const cercevePayi=12+is.telefon.offsetHeight*.12+innerHeight*.03;
    // İlk görünür karelerde perspektif ve çerçeve de ekranın altında kalsın.
    is.telefonYolu=Math.max(telefonMesafesi+Math.max(44,innerHeight*.09),
      (telefonMesafesi+cercevePayi)/(1-yum(.15)));
  }

  function olc(){
    W=innerWidth;
    H=innerHeight;
    olcumler=bolumler.map(bolum=>{
      const boy=bolum.firstElementChild.offsetHeight;
      return {baslangic:bolum.offsetTop,boy,mesafe:Math.max(1,bolum.offsetHeight-boy)};
    });
    const son = olcumler.at(-1);
    sonSahneBitisi = son.baslangic + son.boy + son.mesafe;
    menuAlti = ust.getBoundingClientRect().bottom;
    menuSeridi.style.setProperty('--menu-alti', `${menuAlti}px`);
    for(const is of isler){
      if(is.sayfa)isOlc(is);
    }
    y=scrollY;
    yenidenCiz.fill(true);
    sahneHazirla();
    kareIste();
  }

  function sahneCiz(sahne,hedef,etkinMi){
    const onceki=ilerlemeler[sahne];
    const anlik=onceki===undefined||azalt||Math.abs(hedef-onceki)<.0001;
    const ilerleme=anlik?hedef:mix(onceki,hedef,sahne===0?.12:.16);
    if(etkinMi||ilerleme!==onceki||yenidenCiz[sahne]){
      if(sahne===0)portlyCiz(W,H,ilerleme);
      else isCiz(isler[sahne-1],ilerleme,W);
      ilerlemeler[sahne]=ilerleme;
      yenidenCiz[sahne]=false;
    }
    if(ilerleme!==hedef)kareIste();
  }

  function menuBelirisi(gecis) {
    return 1 - (1 - sinir(gecis / .06)) ** 4;
  }

  function kare(){
    raf=null;
    const son = isler.length;
    const kalanSon = sonSahneBitisi - y;
    const icerikte = kalanSon <= menuAlti;
    ust.classList.toggle('icerikte', icerikte);
    if (kalanSon <= 0) {
      ust.style.removeProperty('--icerik-zemini');
      if (etkin === son && ilerlemeler[son] !== 1) {
        isCiz(isler[son - 1], 1, W);
        ilerlemeler[son] = 1;
      }
      etkin = -1;
      if (menuSeridi.style.opacity !== '0') menuSeridi.style.opacity = 0;
      return;
    }

    const sonBoy = olcumler[son].boy;
    if (kalanSon < sonBoy) {
      menuSeridi.style.backgroundColor = sonSahneTonu;
      menuSeridi.style.opacity = menuBelirisi(1 - kalanSon / sonBoy) * yum(2 * kalanSon / menuAlti);
      // İçerik zemini menünün alt kenarında görünmeye başlar.
      if (icerikte) ust.style.setProperty('--icerik-zemini', yum(1 - kalanSon / menuAlti));
      sahneCiz(son, 1, false);
      etkin = son;
      return;
    }

    let sahne = 0;
    // Gelen sahneyi ekrana girmeden veya çıkan sahne kaymaya başlarken hazırla.
    while (sahne < isler.length && olcumler[sahne + 1].baslangic - y < Math.max(H, olcumler[sahne].boy)) sahne++;

    const { baslangic, mesafe } = olcumler[sahne];
    const hedef = sinir((y - baslangic) / mesafe);
    const boy = sahne > 0 ? olcumler[sahne - 1].boy : 0;
    const kalan = baslangic - y;
    if (kalan > 0 && kalan < boy) {
      menuSeridi.style.backgroundColor = menuTonlari[sahne - 1];
      menuSeridi.style.opacity = menuBelirisi(1 - kalan / boy) * yum(kalan / 14);
      sahneCiz(sahne - 1, 1, false);
    } else if (menuSeridi.style.opacity !== '0') {
      menuSeridi.style.opacity = 0;
    }
    etkin = sahne;

    if(sahne===0){
      hx=mix(hx,fx,.08);
      hy=mix(hy,fy,.08);
      if(Math.abs(fx-hx)>.0001||Math.abs(fy-hy)>.0001)kareIste();
    }
    sahneCiz(sahne,hedef,true);
  }

  function hareketiAyarla(){
    azalt=hareketTercihi.matches;
    if(azalt)fx=fy=hx=hy=0;
    kareIste();
  }

  function isOnizlemesiniKur() {
    const fare = matchMedia('(min-width: 1100px) and (any-hover: hover) and (any-pointer: fine)');
    const levha = $('.is-onizleme');
    const gorsel = levha.querySelector('img');
    const baglar = document.querySelectorAll('[data-onizleme]');
    const metin = document.createRange();
    const kenarPayi = 24;
    let acilis = null;
    let alan;
    let kare = null;
    let y;

    function gizle() {
      acilis = null;
      levha.classList.remove('acik');
      if (kare !== null) cancelAnimationFrame(kare);
      kare = null;
    }

    function alaniOlc() {
      const ustSinir = menuAlti + 12;
      const enBuyukBoy = innerHeight - ustSinir - kenarPayi;
      if (enBuyukBoy <= 0) return null;
      levha.style.maxHeight = `${enBuyukBoy}px`;
      let adSonu = 0;
      let turBasi = Infinity;
      for (const bag of baglar) {
        metin.selectNodeContents(bag.querySelector('.is-adi'));
        adSonu = Math.max(adSonu, metin.getBoundingClientRect().right);
        turBasi = Math.min(turBasi, bag.querySelector('.is-turu').getBoundingClientRect().left);
      }
      const { width, height } = levha.getBoundingClientRect();
      if (turBasi - adSonu < width + 2 * kenarPayi) return null;
      return { sol: (adSonu + turBasi - width) / 2, boy: height, ustSinir };
    }

    function olcumuSifirla() {
      alan = undefined;
      gizle();
    }

    function konumlandir() {
      kare = null;
      if (!acilis) return;
      const ust = Math.max(alan.ustSinir, Math.min(y - alan.boy / 2, innerHeight - alan.boy - kenarPayi));
      levha.style.transform = `translateY(${ust}px)`;
    }

    function izle(e) {
      if (!acilis || e.pointerType !== 'mouse') return;
      y = e.clientY;
      if (kare === null) kare = requestAnimationFrame(konumlandir);
    }

    baglar.forEach(bag => {
      bag.addEventListener('pointerenter', async e => {
        if (!fare.matches || e.pointerType !== 'mouse') return;
        if (alan === undefined) alan = alaniOlc();
        if (!alan) return;
        acilis = e;
        levha.style.left = `${alan.sol}px`;
        y = e.clientY;
        konumlandir();
        gorsel.src = bag.dataset.onizleme;
        try {
          await gorsel.decode();
          if (acilis === e) levha.classList.add('acik');
        } catch {
          if (acilis === e) gizle();
        }
      });
      bag.addEventListener('pointermove', izle, { passive: true });
      bag.addEventListener('pointerleave', gizle);
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && acilis) gizle();
    });
    addEventListener('resize', olcumuSifirla, { passive: true });
    fare.addEventListener('change', olcumuSifirla);
    document.fonts?.ready.then(() => {
      alan = undefined;
      if (!acilis) return;
      alan = alaniOlc();
      if (!alan) {
        gizle();
        return;
      }
      levha.style.left = `${alan.sol}px`;
      if (kare === null) kare = requestAnimationFrame(konumlandir);
    });
  }

  kok.classList.add('is-js');
  L.forEach(levha => kalinlikEkle(levha, 3));
  ip.style.width = '1365px';
  addEventListener('scroll', () => {
    y = scrollY;
    if (y < sonSahneBitisi) sahneHazirla();
    kareIste();
  }, { passive: true });
  addEventListener('pointermove', e => {
    if (azalt || etkin !== 0 || e.pointerType !== 'mouse') return;
    fx = e.clientX / innerWidth * 2 - 1;
    fy = e.clientY / innerHeight * 2 - 1;
    kareIste();
  }, { passive: true });
  hareketTercihi.addEventListener('change', hareketiAyarla);
  addEventListener('resize', olc, { passive: true });
  document.fonts?.ready.then(olc);

  // Sahne boyları ancak betik etkinleşince uzar; ilk bağlantıyı yeni konumuna taşı.
  if (hedef && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    hedef.scrollIntoView();
  }
  hareketiAyarla();
  olc();
  isOnizlemesiniKur();
  if (document.readyState === 'complete') ilkIsiBosluktaHazirla();
  else addEventListener('load', ilkIsiBosluktaHazirla, { once: true });
})();
