/* 5., 6. ve 7. kategori: GSAP, Video yapan kodlar, Ses */
(function (E) {
  var K = String.raw;
  var GSAP_CDN = '<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>';
  var THREE_CDN = '<script src="https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js"></script>';

  /* =========================== GSAP =========================== */
  E({
    kat: "gsap", ad: "Merkezden yayılan dalga",
    aciklama: "135 nokta tek satır GSAP koduyla sırayla hareket ediyor: stagger, 'merkezden başla' der. Bir noktaya tıkla, dalga oradan çıksın.",
    lib: "GSAP (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>GSAP dalga ızgarası</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; }
  .izgara { display: grid; grid-template-columns: repeat(15, 1fr); gap: 12px; }
  .n { width: 12px; height: 12px; border-radius: 50%; background: #356594; cursor: pointer; }
</style>
` + GSAP_CDN + K`
</head>
<body>
<div class="izgara" id="izgara"></div>
<script>
  const izgara = document.getElementById('izgara');
  for (let i = 0; i < 15 * 9; i++) {
    const d = document.createElement('div');
    d.className = 'n';
    d.onclick = () => dalga(i);
    izgara.appendChild(d);
  }
  let animasyon;
  function dalga(nereden) {
    if (animasyon) animasyon.kill();
    gsap.set('.n', { scale: 1, y: 0, backgroundColor: '#356594' });
    animasyon = gsap.to('.n', {
      scale: 0.25, y: -16, backgroundColor: '#d97757',
      duration: 0.6, ease: 'power2.inOut',
      stagger: { grid: [9, 15], from: nereden, amount: 1.2 },
      repeat: -1, yoyo: true, repeatDelay: 0.2
    });
  }
  dalga('center');
</script>
</body>
</html>`
  });

  E({
    kat: "gsap", ad: "Harf patlaması",
    aciklama: "Yazı harflere bölünüyor, her harf rastgele bir yerden uçarak yerine oturuyor. Timeline ile giriş, zıplama ve çıkış sırayla oynar.",
    lib: "GSAP (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Harf patlaması</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2a2825; overflow: hidden; }
  h1 { font: 700 clamp(32px, 10vw, 96px) Georgia, serif; color: #ede6da; margin: 0; }
  h1 span { display: inline-block; }
</style>
` + GSAP_CDN + K`
</head>
<body>
<h1 id="baslik">Claude yaptı!</h1>
<script>
  const baslik = document.getElementById('baslik');
  const metin = baslik.textContent;
  baslik.textContent = '';
  for (const harf of metin) {
    const s = document.createElement('span');
    s.textContent = harf === ' ' ? ' ' : harf;
    baslik.appendChild(s);
  }
  const rastgele = gsap.utils.random;
  gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
    .from('#baslik span', {
      x: () => rastgele(-300, 300), y: () => rastgele(-200, 200), rotation: () => rastgele(-180, 180),
      scale: 0, opacity: 0, duration: 1.1, ease: 'back.out(1.7)', stagger: 0.04
    })
    .to('#baslik span', { color: '#9dbfdf', duration: 0.3, stagger: 0.03 }, '+=0.3')
    .to('#baslik span', { y: -24, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03, ease: 'power1.out' }, '<')
    .to('#baslik span', { opacity: 0, y: 80, rotation: 25, duration: 0.5, stagger: 0.02, ease: 'power2.in' }, '+=1');
</script>
</body>
</html>`
  });

  E({
    kat: "gsap", ad: "Roket fırlatma sahnesi",
    aciklama: "Yıldızlar yanar, 3-2-1 sayılır, roket titrer ve duman çıkararak kalkar. Hepsi tek bir zaman çizelgesinde (timeline), film sahnesi gibi.",
    lib: "GSAP (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Roket sahnesi</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #1b1a18; overflow: hidden; }
  svg { width: min(96vw, 640px); }
  #say { font: 700 64px Georgia, serif; fill: #ede6da; }
</style>
` + GSAP_CDN + K`
</head>
<body>
<svg viewBox="0 0 400 300">
  <g id="yildizlar"></g>
  <text id="say" x="330" y="90" text-anchor="middle"></text>
  <line x1="0" y1="252" x2="400" y2="252" stroke="#45413b" stroke-width="4"/>
  <g id="dumanlar" fill="#a0988b">
    <circle class="d" cx="185" cy="246" r="12"/><circle class="d" cx="215" cy="246" r="12"/>
    <circle class="d" cx="170" cy="249" r="9"/><circle class="d" cx="230" cy="249" r="9"/>
    <circle class="d" cx="200" cy="250" r="14"/>
  </g>
  <g id="roket">
    <path id="alev" d="M188 222 Q200 268 212 222 Z" fill="#d97757"/>
    <path d="M200 110 C224 132 228 178 221 222 L179 222 C172 178 176 132 200 110 Z" fill="#ede6da"/>
    <path d="M181 190 L160 232 L182 222 Z M219 190 L240 232 L218 222 Z" fill="#356594"/>
    <circle cx="200" cy="160" r="11" fill="#6a9bcc" stroke="#356594" stroke-width="3"/>
  </g>
</svg>
<script>
  const ns = 'http://www.w3.org/2000/svg', yildizlar = document.getElementById('yildizlar');
  for (let i = 0; i < 40; i++) {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('class', 'y');
    c.setAttribute('cx', Math.random() * 400); c.setAttribute('cy', Math.random() * 230);
    c.setAttribute('r', Math.random() * 1.6 + 0.4); c.setAttribute('fill', '#ede6da');
    yildizlar.appendChild(c);
  }
  const say = document.getElementById('say');
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
  tl.set('#roket', { x: 0, y: 0 })
    .set('#alev', { scaleY: 0.3, transformOrigin: '50% 0%' })
    .set('.d', { scale: 0, opacity: 0.9, transformOrigin: '50% 50%' })
    .from('.y', { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: { each: 0.02, from: 'random' } });
  ['3', '2', '1'].forEach(sayi => {
    tl.call(() => { say.textContent = sayi; })
      .fromTo('#say', { scale: 2, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' })
      .to('#say', { opacity: 0, duration: 0.3 }, '+=0.35');
  });
  tl.to('#roket', { x: 2.5, duration: 0.05, repeat: 13, yoyo: true, ease: 'none' })
    .to('#alev', { scaleY: 1.8, duration: 0.4, ease: 'power2.out' }, '<')
    .to('.d', { scale: 3.5, opacity: 0, duration: 1.4, stagger: 0.07, ease: 'power2.out' })
    .to('#roket', { y: -420, duration: 1.6, ease: 'power3.in' }, '<')
    .to('#alev', { scaleY: 2.6, duration: 1.2, repeat: 1, yoyo: true }, '<')
    .to('.y', { y: 30, duration: 1.6, ease: 'power3.in' }, '<')
    .to('.y', { opacity: 0, duration: 0.4 });
</script>
</body>
</html>`
  });

  E({
    kat: "gsap", ad: "Sayaç ve büyüyen grafik",
    aciklama: "Sayılar 0'dan sayarak çıkıyor, çubuklar yaylanarak büyüyor. Sunum ve tanıtım videolarında en çok kullanılan hareket bu.",
    lib: "GSAP (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Sayaç ve grafik</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; font-family: system-ui, sans-serif; color: #211f1c; }
  .pano { display: grid; gap: 22px; width: min(92vw, 520px); }
  .rakamlar { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .rakam { background: #fbf8f2; border: 1px solid #e4dacb; border-radius: 14px; padding: 10px 12px; }
  .rakam b { display: block; font: 600 clamp(20px, 6vw, 34px) Georgia, serif; }
  .rakam span { font: 500 10px Consolas, monospace; letter-spacing: .12em; color: #736c62; }
  .grafik { display: flex; align-items: flex-end; gap: 10px; height: 120px; border-bottom: 2px solid #211f1c; }
  .bar { flex: 1; background: #356594; border-radius: 8px 8px 0 0; }
  .bar:nth-child(even) { background: #6a9bcc; }
  .bar:last-child { background: #d97757; }
</style>
` + GSAP_CDN + K`
</head>
<body>
<div class="pano">
  <div class="rakamlar">
    <div class="rakam"><b class="say" data-hedef="12480">0</b><span>İZLENME</span></div>
    <div class="rakam"><b class="say" data-hedef="942">0</b><span>BEĞENİ</span></div>
    <div class="rakam"><b class="say" data-hedef="87">0</b><span>YORUM</span></div>
  </div>
  <div class="grafik">
    <div class="bar" style="height:30%"></div><div class="bar" style="height:45%"></div><div class="bar" style="height:38%"></div>
    <div class="bar" style="height:62%"></div><div class="bar" style="height:70%"></div><div class="bar" style="height:100%"></div>
  </div>
</div>
<script>
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  document.querySelectorAll('.say').forEach((el, i) => {
    const sayac = { deger: 0 };
    tl.to(sayac, {
      deger: +el.dataset.hedef, duration: 1.8, ease: 'power2.out',
      onUpdate: () => el.textContent = Math.round(sayac.deger).toLocaleString('tr-TR')
    }, i * 0.15);
  });
  tl.from('.bar', { scaleY: 0, transformOrigin: '50% 100%', duration: 1, ease: 'elastic.out(1, 0.5)', stagger: 0.1 }, 0)
    .to('.pano', { opacity: 0, y: -10, duration: 0.4 }, '+=1.6')
    .set('.pano', { opacity: 1, y: 0 });
</script>
</body>
</html>`
  });

  E({
    kat: "gsap", ad: "Mıknatıslı düğme",
    aciklama: "Fare yaklaşınca düğme ona doğru çekiliyor, uzaklaşınca lastik gibi geri dönüyor. Tıkla: halka dalgası çıkar.",
    lib: "GSAP (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Mıknatıslı düğme</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; overflow: hidden; }
  .dugme { position: relative; width: 150px; height: 150px; border-radius: 50%; border: 0; cursor: pointer;
           background: #356594; color: #fbf8f2; font: 600 20px Georgia, serif; box-shadow: 0 18px 40px -16px #2a4f78; }
  .dugme span { display: inline-block; pointer-events: none; }
  .halka { position: absolute; left: 50%; top: 50%; width: 150px; height: 150px; margin: -75px 0 0 -75px;
           border-radius: 50%; border: 2px solid #356594; pointer-events: none; }
</style>
` + GSAP_CDN + K`
</head>
<body>
<button class="dugme" id="dugme"><span id="yazi">Bas bana</span></button>
<script>
  const dugme = document.getElementById('dugme'), yazi = document.getElementById('yazi');
  const dx = gsap.quickTo(dugme, 'x', { duration: 0.5, ease: 'power3.out' });
  const dy = gsap.quickTo(dugme, 'y', { duration: 0.5, ease: 'power3.out' });
  const yx = gsap.quickTo(yazi, 'x', { duration: 0.5, ease: 'power3.out' });
  const yy = gsap.quickTo(yazi, 'y', { duration: 0.5, ease: 'power3.out' });
  let sonHareket = -9999;
  function cek(px, py) {
    const r = dugme.getBoundingClientRect();
    const mx = px - (r.left + r.width / 2 - gsap.getProperty(dugme, 'x'));
    const my = py - (r.top + r.height / 2 - gsap.getProperty(dugme, 'y'));
    if (Math.hypot(mx, my) < 220) { dx(mx * 0.4); dy(my * 0.4); yx(mx * 0.15); yy(my * 0.15); }
    else { gsap.to([dugme, yazi], { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' }); }
  }
  addEventListener('pointermove', e => { sonHareket = performance.now(); cek(e.clientX, e.clientY); });
  gsap.ticker.add(t => {          // fare yokken görünmez bir el düğmeyi oynatır
    if (performance.now() - sonHareket < 2000) return;
    cek(innerWidth / 2 + Math.cos(t * 1.3) * 140, innerHeight / 2 + Math.sin(t * 2.1) * 90);
  });
  dugme.addEventListener('click', () => {
    const h = document.createElement('div');
    h.className = 'halka';
    document.body.appendChild(h);
    gsap.fromTo(h, { scale: 1, opacity: 1 }, { scale: 2.6, opacity: 0, duration: 0.9, ease: 'power2.out', onComplete: () => h.remove() });
    gsap.fromTo(dugme, { scale: 0.9 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1.2, 0.4)' });
  });
</script>
</body>
</html>`
  });

  /* =========================== VİDEO =========================== */
  E({
    kat: "video", ad: "Canvas'tan video kaydet",
    aciklama: "Bu animasyon aynı zamanda bir kamera. '4 sn kaydet'e bas: tarayıcı çizilenleri kaydeder ve sana .webm video dosyası olarak indirir.",
    lib: "MediaRecorder",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Canvas video kaydedici</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #efe8dc; font-family: system-ui, sans-serif; overflow: hidden; }
  canvas { width: min(96vw, calc(96vh * 16 / 9 - 60px)); aspect-ratio: 16 / 9; border-radius: 12px; display: block; }
  .alt { position: fixed; left: 12px; bottom: 12px; display: flex; gap: 10px; align-items: center; }
  button { border: 0; border-radius: 10px; padding: 8px 14px; background: #b0473a; color: #fbf8f2; font: 600 14px system-ui; cursor: pointer; }
  button:disabled { opacity: .6; cursor: default; }
  #durum { font: 500 12px Consolas, monospace; color: #45413b; }
</style>
</head>
<body>
<canvas id="c" width="1280" height="720"></canvas>
<div class="alt"><button id="kaydet">● 4 sn kaydet</button><span id="durum">hazır</span></div>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d');
  let kare = 0;
  function ciz() {
    kare++;
    const t = kare / 60;
    x.fillStyle = '#2a2825'; x.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < 7; i++) {             // dönen halkalar
      x.strokeStyle = ['#356594', '#6a9bcc', '#d97757', '#e3b34f'][i % 4];
      x.lineWidth = 10;
      x.beginPath();
      const a = t * (0.6 + i * 0.25) * (i % 2 ? 1 : -1);
      x.arc(640, 360, 60 + i * 38, a, a + Math.PI * (0.6 + i * 0.15));
      x.stroke();
    }
    x.fillStyle = '#ede6da';
    x.font = '600 64px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('Bu bir video!', 640, 360 + Math.sin(t * 3) * 10);
    x.font = '24px Consolas'; x.textAlign = 'left';
    x.fillText('kare ' + kare, 40, 680);
    requestAnimationFrame(ciz);
  }
  ciz();

  const dugme = document.getElementById('kaydet'), durum = document.getElementById('durum');
  dugme.onclick = () => {
    const tur = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
    const kayit = new MediaRecorder(c.captureStream(60), { mimeType: tur, videoBitsPerSecond: 6e6 });
    const parcalar = [];
    kayit.ondataavailable = e => parcalar.push(e.data);
    kayit.onstop = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(parcalar, { type: 'video/webm' }));
      a.download = 'claude-animasyon.webm';
      a.click();
      durum.textContent = 'indirildi: claude-animasyon.webm';
      dugme.disabled = false;
    };
    kayit.start();
    dugme.disabled = true;
    let kalan = 4;
    durum.textContent = 'kaydediliyor… ' + kalan;
    const sayac = setInterval(() => { kalan--; durum.textContent = 'kaydediliyor… ' + kalan; if (!kalan) { clearInterval(sayac); kayit.stop(); } }, 1000);
  };
</script>
</body>
</html>`
  });

  E({
    kat: "video", ad: "3B sahneyi filme çek",
    aciklama: "Aynı hile Three.js ile: 3B sahne dönerken '5 sn kaydet' de, ekran kartının çizdiği her kare videoya girer. Oyun kaydı gibi.",
    lib: "Three.js (CDN) + MediaRecorder",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>3B sahne kaydı</title>
<style>
  body { margin: 0; overflow: hidden; background: #f4efe6; font-family: system-ui, sans-serif; }
  .alt { position: fixed; left: 12px; bottom: 12px; display: flex; gap: 10px; align-items: center; }
  button { border: 0; border-radius: 10px; padding: 8px 14px; background: #b0473a; color: #fbf8f2; font: 600 14px system-ui; cursor: pointer; }
  button:disabled { opacity: .6; }
  #durum { font: 500 12px Consolas, monospace; color: #45413b; }
</style>
` + THREE_CDN + K`
</head>
<body>
<div class="alt"><button id="kaydet">● 5 sn kaydet</button><span id="durum">hazır</span></div>
<script>
  const ciz = new THREE.WebGLRenderer({ antialias: true });
  ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.prepend(ciz.domElement);
  const sahne = new THREE.Scene();
  sahne.background = new THREE.Color('#f4efe6');
  const kamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  kamera.position.z = 6;
  const grup = new THREE.Group(); sahne.add(grup);
  const govde = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), new THREE.MeshStandardMaterial({ color: '#356594', flatShading: true }));
  const kafes = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), new THREE.MeshBasicMaterial({ color: '#d97757', wireframe: true }));
  grup.add(govde, kafes);
  for (let i = 0; i < 6; i++) {
    const uydu = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshStandardMaterial({ color: '#e3b34f' }));
    uydu.userData.a = i / 6 * Math.PI * 2;
    grup.add(uydu);
  }
  sahne.add(new THREE.HemisphereLight('#ffffff', '#a0988b', 1.4));
  const isik = new THREE.DirectionalLight('#ffffff', 2); isik.position.set(3, 4, 5); sahne.add(isik);
  function boyut() { ciz.setSize(innerWidth, innerHeight); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
  addEventListener('resize', boyut); boyut();
  ciz.setAnimationLoop(ms => {
    const t = ms / 1000;
    govde.rotation.set(t * 0.4, t * 0.6, 0);
    kafes.rotation.set(-t * 0.2, -t * 0.3, 0);
    grup.children.forEach(o => { if (o.userData.a !== undefined) {
      const a = o.userData.a + t; o.position.set(Math.cos(a) * 2.6, Math.sin(a * 2) * 0.6, Math.sin(a) * 2.6); } });
    ciz.render(sahne, kamera);
  });

  const dugme = document.getElementById('kaydet'), durum = document.getElementById('durum');
  dugme.onclick = () => {
    const tur = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
    const kayit = new MediaRecorder(ciz.domElement.captureStream(60), { mimeType: tur, videoBitsPerSecond: 8e6 });
    const parcalar = [];
    kayit.ondataavailable = e => parcalar.push(e.data);
    kayit.onstop = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(parcalar, { type: 'video/webm' }));
      a.download = 'claude-3b-sahne.webm'; a.click();
      durum.textContent = 'indirildi'; dugme.disabled = false;
    };
    kayit.start(); dugme.disabled = true; durum.textContent = 'kaydediliyor…';
    setTimeout(() => kayit.stop(), 5000);
  };
</script>
</body>
</html>`
  });

  E({
    kat: "video", ad: "HyperFrames: YouTube başlık kartı",
    aciklama: "HyperFrames, HTML sayfasını kare kare MP4 videoya çeviren araç. Her parçanın ne zaman göründüğü data-start ile yazılır. Önizleme döngüde oynuyor.",
    lib: "HyperFrames · 1920×1080",
    tur: "hf",
    kod: K`<!doctype html>
<!-- HyperFrames kompozisyonu (1920x1080, 5 sn).
     MP4 yapmak için: npx hyperframes render  (HyperFrames projesinde index.html olarak kaydet) -->
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1920, height=1080">
` + GSAP_CDN + K`
<style>
  html, body { margin: 0; background: #f4efe6; }
  #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #f4efe6; font-family: Georgia, serif; }
  .daire { position: absolute; right: -180px; top: 140px; width: 800px; height: 800px; border-radius: 50%; background: #dde8f3; }
  .yildiz { position: absolute; right: 320px; top: 470px; width: 140px; height: 140px; }
  .yildiz line { stroke: #356594; stroke-width: 14; stroke-linecap: round; }
  .etiket { position: absolute; left: 160px; top: 330px; font: 600 28px Consolas, monospace; letter-spacing: .3em; color: #356594; }
  .baslik { position: absolute; left: 150px; top: 380px; font-size: 170px; font-weight: 600; color: #211f1c; line-height: 1; }
  .baslik em { color: #356594; }
  .cizgi { position: absolute; left: 160px; top: 610px; width: 900px; height: 6px; background: #211f1c; }
  .alt { position: absolute; left: 160px; top: 650px; font: 400 44px system-ui, sans-serif; color: #45413b; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="5" data-width="1920" data-height="1080">
  <div class="daire clip" data-start="0" data-duration="5" data-track-index="0"></div>
  <svg class="yildiz clip" viewBox="-50 -50 100 100" data-start="0.8" data-duration="4.2" data-track-index="1">
    <line y1="-44" y2="44"/><line x1="-38" y1="-22" x2="38" y2="22"/><line x1="-38" y1="22" x2="38" y2="-22"/>
  </svg>
  <div class="etiket clip" data-start="0.2" data-duration="4.8" data-track-index="2">BÖLÜM 01</div>
  <div class="baslik clip" data-start="0.3" data-duration="4.7" data-track-index="3">Claude ile <em>video</em></div>
  <div class="cizgi clip" data-start="0.9" data-duration="4.1" data-track-index="4"></div>
  <div class="alt clip" data-start="1.3" data-duration="3.7" data-track-index="5">HTML yaz, GSAP ile oynat, MP4 olarak çıkar.</div>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  tl.from('.daire', { scale: 0, duration: 1.2, ease: 'expo.out' }, 0)
    .from('.etiket', { y: 30, opacity: 0, duration: 0.6 }, 0.2)
    .from('.baslik', { y: 90, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.3)
    .from('.yildiz', { scale: 0, rotation: -180, duration: 1, ease: 'back.out(1.6)' }, 0.8)
    .from('.cizgi', { scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'power2.inOut' }, 0.9)
    .from('.alt', { y: 20, opacity: 0, duration: 0.6 }, 1.3)
    .to('.yildiz', { rotation: 120, duration: 3, ease: 'none' }, 1.8)
    .to('.daire', { x: -120, duration: 3.6, ease: 'none' }, 1.2)
    .to(['.etiket', '.baslik', '.cizgi', '.alt', '.yildiz'], { opacity: 0, y: -30, duration: 0.45, stagger: 0.05 }, 4.4);
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
</script>
</body>
</html>`
  });

  E({
    kat: "video", ad: "HyperFrames: Reels kinetik yazı",
    aciklama: "Dikey 1080×1920 Instagram videosu. Kelimeler ritimle ekrana çarpıyor, zemin rengi her kelimede değişiyor. Yazılar telefonun güvenli alanında kalır.",
    lib: "HyperFrames · 1080×1920",
    tur: "hf",
    kod: K`<!doctype html>
<!-- HyperFrames kompozisyonu: dikey Reels (1080x1920, 30 fps, 6 sn).
     Yazılar güvenli kutuda: x 90-930, y 300-1580. Render: npx hyperframes render -->
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080, height=1920">
` + GSAP_CDN + K`
<style>
  html, body { margin: 0; background: #211f1c; }
  #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #211f1c; font-family: Georgia, serif; }
  .zemin { position: absolute; inset: 0; }
  .z1 { background: #356594; } .z2 { background: #f4efe6; } .z3 { background: #d97757; } .z4 { background: #211f1c; }
  .kelime { position: absolute; left: 90px; width: 840px; top: 760px; text-align: center; font-size: 230px; font-weight: 700; line-height: 1; }
  .k1 { color: #f4efe6; } .k2 { color: #211f1c; } .k3 { color: #f4efe6; } .k4 { color: #9dbfdf; font-style: italic; }
  .etiket { position: absolute; left: 90px; top: 320px; font: 600 34px Consolas, monospace; letter-spacing: .25em; color: #f4efe6; mix-blend-mode: difference; }
  .bar { position: absolute; left: 90px; top: 1540px; width: 840px; height: 10px; background: #f4efe6; transform-origin: left; mix-blend-mode: difference; }
</style>
</head>
<body>
<div id="root" data-composition-id="reels" data-start="0" data-duration="6" data-width="1080" data-height="1920">
  <div class="zemin z1 clip" data-start="0" data-duration="1.5" data-track-index="0"></div>
  <div class="zemin z2 clip" data-start="1.5" data-duration="1.5" data-track-index="0"></div>
  <div class="zemin z3 clip" data-start="3" data-duration="1.5" data-track-index="0"></div>
  <div class="zemin z4 clip" data-start="4.5" data-duration="1.5" data-track-index="0"></div>
  <div class="kelime k1 clip" data-start="0" data-duration="1.5" data-track-index="1">Kod</div>
  <div class="kelime k2 clip" data-start="1.5" data-duration="1.5" data-track-index="1">yaz.</div>
  <div class="kelime k3 clip" data-start="3" data-duration="1.5" data-track-index="1">Video</div>
  <div class="kelime k4 clip" data-start="4.5" data-duration="1.5" data-track-index="1">çıksın.</div>
  <div class="etiket clip" data-start="0" data-duration="6" data-track-index="2">CLAUDE × EREN</div>
  <div class="bar clip" data-start="0" data-duration="6" data-track-index="3"></div>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.set(['.z2', '.z3', '.z4', '.k2', '.k3', '.k4'], { autoAlpha: 0 });
  ['1', '2', '3', '4'].forEach((n, i) => {
    const bas = i * 1.5;
    tl.set('.z' + n, { autoAlpha: 1 }, bas)
      .fromTo('.z' + n, { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(80% at 50% 55%)', duration: 0.45, ease: 'power3.out' }, bas)
      .set('.k' + n, { autoAlpha: 1 }, bas)
      .fromTo('.k' + n, { scale: 2.4, y: -40, rotation: -6 }, { scale: 1, y: 0, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, bas + 0.05)
      .to('.k' + n, { y: -20, duration: 0.9, ease: 'none' }, bas + 0.55);
    if (i < 3) tl.set('.k' + n, { autoAlpha: 0 }, bas + 1.49);
  });
  tl.fromTo('.bar', { scaleX: 0 }, { scaleX: 1, duration: 6, ease: 'none' }, 0)
    .from('.etiket', { y: -30, opacity: 0, duration: 0.5 }, 0.1);
  window.__timelines = window.__timelines || {};
  window.__timelines["reels"] = tl;
</script>
</body>
</html>`
  });

  /* Remotion önizlemeleri: Remotion React ister, bu yüzden önizleme aynı formülleri düz JS ile oynatır. */
  var REMOTION_ARAC = K`
  // Remotion'daki interpolate() ve spring() fonksiyonlarının küçük kopyası (sadece önizleme için)
  function interpolate(f, [a, b], [c, d]) { const t = Math.min(1, Math.max(0, (f - a) / (b - a))); return c + (d - c) * t; }
  function spring(f, fps, damping, mass) {
    if (f <= 0) return 0; let x = 0, v = 0; const dt = 1 / fps;
    for (let i = 0; i < f; i++) { const a = (-100 * (x - 1) - damping * v) / (mass || 1); v += a * dt; x += v * dt; }
    return x;
  }
  function sahneyiSigdir(el, W, H) {
    const olc = () => { const s = Math.min(innerWidth / W, innerHeight / H);
      el.style.transform = 'translate(' + (innerWidth - W * s) / 2 + 'px,' + (innerHeight - H * s) / 2 + 'px) scale(' + s + ')'; };
    olc(); addEventListener('resize', olc);
  }`;

  E({
    kat: "video", ad: "Remotion: takipçi sayacı",
    aciklama: "Remotion, React ile video yapar: her kare için 'şu an kaçıncı kare?' diye sorar. Sayı ve halka kareye göre ilerler, sonda yazı yaylanarak gelir. Kod React projesi içindir.",
    lib: "Remotion (React) · 1080×1080",
    kod: K`// Remotion projesinde: src/Sayac.tsx
// Kurulum: npx create-video@latest   →   Önizleme: npx remotion studio   →   MP4: npx remotion render Sayac
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Sayac: React.FC = () => {
  const frame = useCurrentFrame();             // şu an kaçıncı karedeyiz?
  const {fps} = useVideoConfig();
  const sayi = Math.round(interpolate(frame, [0, 60], [0, 1000], {extrapolateRight: 'clamp'}));
  const halka = interpolate(frame, [0, 60], [0, 1], {extrapolateRight: 'clamp'});
  const olcek = spring({frame: frame - 55, fps, config: {damping: 12}});
  const cevre = 2 * Math.PI * 220;

  return (
    <AbsoluteFill style={{background: '#f4efe6', justifyContent: 'center', alignItems: 'center'}}>
      <svg width={520} height={520} style={{position: 'absolute'}}>
        <circle cx={260} cy={260} r={220} fill="none" stroke="#e4dacb" strokeWidth={18} />
        <circle cx={260} cy={260} r={220} fill="none" stroke="#356594" strokeWidth={18} strokeLinecap="round"
          strokeDasharray={cevre} strokeDashoffset={(1 - halka) * cevre} transform="rotate(-90 260 260)" />
      </svg>
      <div style={{fontFamily: 'Georgia, serif', fontSize: 170, fontWeight: 600, color: '#211f1c'}}>{sayi}</div>
      <div style={{position: 'absolute', top: 820, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 64,
        color: '#356594', transform: 'scale(' + olcek + ')'}}>takipçi!</div>
    </AbsoluteFill>
  );
};

// src/Root.tsx içine:
// <Composition id="Sayac" component={Sayac} durationInFrames={120} fps={30} width={1080} height={1080} />`,
    onizleme: K`<!doctype html>
<html lang="tr"><head><meta charset="utf-8">
<style>
  body { margin: 0; overflow: hidden; }
  #sahne { position: absolute; left: 0; top: 0; width: 1080px; height: 1080px; transform-origin: 0 0; background: #f4efe6;
           display: flex; justify-content: center; align-items: center; }
  svg { position: absolute; left: 280px; top: 280px; }
  #sayi { font: 600 170px Georgia, serif; color: #211f1c; }
  #yazi { position: absolute; top: 820px; font: italic 64px Georgia, serif; color: #356594; }
</style></head><body>
<div id="sahne">
  <svg width="520" height="520">
    <circle cx="260" cy="260" r="220" fill="none" stroke="#e4dacb" stroke-width="18"/>
    <circle id="halka" cx="260" cy="260" r="220" fill="none" stroke="#356594" stroke-width="18" stroke-linecap="round" transform="rotate(-90 260 260)"/>
  </svg>
  <div id="sayi">0</div><div id="yazi">takipçi!</div>
</div>
<script>` + REMOTION_ARAC + K`
  sahneyiSigdir(document.getElementById('sahne'), 1080, 1080);
  const cevre = 2 * Math.PI * 220, halkaEl = document.getElementById('halka');
  halkaEl.setAttribute('stroke-dasharray', cevre);
  let bas = performance.now();
  function kare() {
    const frame = Math.floor((performance.now() - bas) / (1000 / 30)) % 120;
    document.getElementById('sayi').textContent = Math.round(interpolate(frame, [0, 60], [0, 1000]));
    halkaEl.setAttribute('stroke-dashoffset', (1 - interpolate(frame, [0, 60], [0, 1])) * cevre);
    document.getElementById('yazi').style.transform = 'scale(' + spring(frame - 55, 30, 12) + ')';
    requestAnimationFrame(kare);
  }
  kare();
</script></body></html>`
  });

  E({
    kat: "video", ad: "Remotion: yaylanan kartlar",
    aciklama: "Üç kart sırayla aşağıdan yay gibi fırlıyor. spring() gerçek bir yay fiziği hesaplar; damping'i küçült, kartlar daha çok sallansın.",
    lib: "Remotion (React) · 1920×1080",
    kod: K`// Remotion projesinde: src/Kartlar.tsx
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const kartlar = ['CSS', 'Canvas', 'Three.js'];

export const Kartlar: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#2a2825', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 50}}>
      {kartlar.map((ad, i) => {
        const yay = spring({frame: frame - i * 8, fps, config: {damping: 10, mass: 0.8}});   // her kart 8 kare sonra
        const y = interpolate(yay, [0, 1], [700, 0]);
        const don = interpolate(yay, [0, 1], [-25, 0]);
        return (
          <div key={ad} style={{width: 420, height: 560, borderRadius: 40, background: '#fbf8f2',
            transform: 'translateY(' + y + 'px) rotate(' + don + 'deg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Georgia, serif', fontSize: 80, fontWeight: 600, color: i === 2 ? '#356594' : '#211f1c'}}>
            {ad}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// src/Root.tsx içine:
// <Composition id="Kartlar" component={Kartlar} durationInFrames={90} fps={30} width={1920} height={1080} />`,
    onizleme: K`<!doctype html>
<html lang="tr"><head><meta charset="utf-8">
<style>
  body { margin: 0; overflow: hidden; }
  #sahne { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; background: #2a2825; overflow: hidden;
           display: flex; justify-content: center; align-items: center; gap: 50px; }
  .kart { width: 420px; height: 560px; border-radius: 40px; background: #fbf8f2; display: flex; align-items: center; justify-content: center;
          font: 600 80px Georgia, serif; color: #211f1c; }
  .kart:last-child { color: #356594; }
</style></head><body>
<div id="sahne"><div class="kart">CSS</div><div class="kart">Canvas</div><div class="kart">Three.js</div></div>
<script>` + REMOTION_ARAC + K`
  sahneyiSigdir(document.getElementById('sahne'), 1920, 1080);
  const kartlar = document.querySelectorAll('.kart');
  let bas = performance.now();
  function kare() {
    const frame = Math.floor((performance.now() - bas) / (1000 / 30)) % 90;
    kartlar.forEach((k, i) => {
      const yay = spring(frame - i * 8, 30, 10, 0.8);
      k.style.transform = 'translateY(' + interpolate(yay, [0, 1], [700, 0]) + 'px) rotate(' + interpolate(yay, [0, 1], [-25, 0]) + 'deg)';
    });
    requestAnimationFrame(kare);
  }
  kare();
</script></body></html>`
  });

  /* =========================== SES =========================== */
  E({
    kat: "ses", ad: "Mini synth klavye",
    aciklama: "Tuşlara tıkla ya da klavyede A S D F G H J K bas. Ses dosyası yok: her nota bir osilatörle anında üretiliyor, yukarıda ses dalgasını görürsün.",
    lib: "Web Audio",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Mini synth</title>
<style>
  body { margin: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 14px;
         background: #2a2825; font-family: system-ui, sans-serif; user-select: none; }
  canvas { width: min(92vw, 560px); height: 90px; }
  .klavye { display: flex; gap: 4px; }
  .tus { width: clamp(30px, 9vw, 58px); height: clamp(90px, 26vh, 150px); background: #fbf8f2; border-radius: 0 0 10px 10px;
         display: flex; align-items: flex-end; justify-content: center; padding-bottom: 8px; box-sizing: border-box;
         font: 600 13px Consolas, monospace; color: #736c62; cursor: pointer; transition: transform .08s, background .08s; }
  .tus.basili { background: #6a9bcc; color: #fbf8f2; transform: translateY(4px); }
</style>
</head>
<body>
<canvas id="dalga" width="560" height="90"></canvas>
<div class="klavye" id="klavye"></div>
<script>
  const NOTALAR = [['A', 261.63, 'Do'], ['S', 293.66, 'Re'], ['D', 329.63, 'Mi'], ['F', 349.23, 'Fa'],
                   ['G', 392.00, 'Sol'], ['H', 440.00, 'La'], ['J', 493.88, 'Si'], ['K', 523.25, 'Do']];
  let ses, analiz;
  function baslat() {           // tarayıcılar sesi ilk tıklamadan sonra açar
    if (ses) return;
    ses = new AudioContext();
    analiz = ses.createAnalyser(); analiz.fftSize = 1024;
    const yanki = ses.createDelay(); yanki.delayTime.value = 0.22;
    const geriBesleme = ses.createGain(); geriBesleme.gain.value = 0.3;
    yanki.connect(geriBesleme).connect(yanki);
    analiz.connect(ses.destination); yanki.connect(analiz);
    ses.yanki = yanki;
  }
  function cal(frekans, tus) {
    baslat();
    const t = ses.currentTime, osc = ses.createOscillator(), ses2 = ses.createGain();
    osc.type = 'triangle'; osc.frequency.value = frekans;
    ses2.gain.setValueAtTime(0, t);
    ses2.gain.linearRampToValueAtTime(0.35, t + 0.01);
    ses2.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    osc.connect(ses2); ses2.connect(analiz); ses2.connect(ses.yanki);
    osc.start(t); osc.stop(t + 1.3);
    tus.classList.add('basili'); setTimeout(() => tus.classList.remove('basili'), 150);
  }
  const klavye = document.getElementById('klavye'), tuslar = {};
  NOTALAR.forEach(([harf, frekans, ad]) => {
    const t = document.createElement('div');
    t.className = 'tus'; t.textContent = ad;
    t.onpointerdown = () => cal(frekans, t);
    klavye.appendChild(t); tuslar[harf] = [frekans, t];
  });
  addEventListener('keydown', e => { const n = tuslar[e.key.toUpperCase()]; if (n && !e.repeat) cal(n[0], n[1]); });

  const cv = document.getElementById('dalga'), x = cv.getContext('2d'), veri = new Uint8Array(1024);
  function ciz(ms) {
    x.clearRect(0, 0, 560, 90);
    x.strokeStyle = '#9dbfdf'; x.lineWidth = 2; x.beginPath();
    for (let i = 0; i < 560; i++) {
      const v = analiz ? (analiz.getByteTimeDomainData(veri), veri[Math.floor(i / 560 * 1024)] / 128 - 1) : Math.sin(i / 20 + ms / 300) * 0.05;
      const y = 45 + v * 40;
      i ? x.lineTo(i, y) : x.moveTo(i, y);
    }
    x.stroke();
    requestAnimationFrame(ciz);
  }
  requestAnimationFrame(ciz);
</script>
</body>
</html>`
  });

  E({
    kat: "ses", ad: "Kendi bestesini yapan çember",
    aciklama: "'Çal'a bas: kod rastgele ama hep uyumlu bir melodi besteliyor (pentatonik dizi). Çember, sesin frekanslarına göre nefes alıp parlıyor.",
    lib: "Web Audio",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Besteleyen çember</title>
<style>
  body { margin: 0; overflow: hidden; background: #1b1a18; font-family: system-ui, sans-serif; }
  canvas { display: block; }
  button { position: fixed; left: 50%; bottom: 16px; translate: -50% 0; border: 0; border-radius: 999px; padding: 9px 22px;
           background: #356594; color: #fbf8f2; font: 600 15px system-ui; cursor: pointer; }
</style>
</head>
<body>
<canvas id="c"></canvas>
<button id="dugme">▶ Çal</button>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d'), dugme = document.getElementById('dugme');
  const DIZI = [0, 2, 4, 7, 9, 12, 14, 16];          // pentatonik: hangi notayı seçsen uyumlu
  let ses, analiz, caliyor = false, sonraki = 0, adim = 0, zaman;
  const veri = new Uint8Array(128);
  function nota(yarimTon, t, sure, tip, guc) {
    const o = ses.createOscillator(), g = ses.createGain();
    o.type = tip; o.frequency.value = 220 * Math.pow(2, yarimTon / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(guc, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + sure);
    o.connect(g).connect(analiz); o.start(t); o.stop(t + sure + 0.05);
  }
  function planla() {               // biraz ileriyi planla, ses takılmasın
    while (sonraki < ses.currentTime + 0.2) {
      if (adim % 8 === 0) nota(DIZI[(adim / 8) % 3] - 12, sonraki, 1.6, 'sine', 0.25);   // bas
      if (Math.random() < 0.75) nota(DIZI[(Math.random() * DIZI.length) | 0], sonraki, 0.4, 'triangle', 0.18);
      sonraki += 0.2; adim++;
    }
  }
  dugme.onclick = () => {
    if (!ses) { ses = new AudioContext(); analiz = ses.createAnalyser(); analiz.fftSize = 256; analiz.connect(ses.destination); }
    caliyor = !caliyor;
    if (caliyor) { ses.resume(); sonraki = ses.currentTime + 0.05; zaman = setInterval(planla, 50); dugme.textContent = '■ Durdur'; }
    else { clearInterval(zaman); dugme.textContent = '▶ Çal'; }
  };
  function ciz(ms) {
    const W = c.width = innerWidth, H = c.height = innerHeight, R = Math.min(W, H) * 0.22;
    if (analiz) analiz.getByteFrequencyData(veri);
    let toplam = 0;
    x.translate(W / 2, H / 2 - 16);
    for (let i = 0; i < 64; i++) {
      const v = analiz ? veri[i] / 255 : (Math.sin(ms / 500 + i / 4) + 1) * 0.08;
      toplam += v;
      const a = i / 64 * Math.PI * 2 + ms / 4000;
      x.strokeStyle = ['#6a9bcc', '#d97757', '#e3b34f', '#9dbfdf'][i % 4];
      x.lineWidth = 4; x.lineCap = 'round';
      x.beginPath();
      x.moveTo(Math.cos(a) * R, Math.sin(a) * R);
      x.lineTo(Math.cos(a) * (R + 8 + v * R * 0.9), Math.sin(a) * (R + 8 + v * R * 0.9));
      x.stroke();
    }
    x.fillStyle = '#356594';
    x.beginPath(); x.arc(0, 0, R * (0.55 + toplam / 64 * 0.4), 0, Math.PI * 2); x.fill();
    requestAnimationFrame(ciz);
  }
  requestAnimationFrame(ciz);
</script>
</body>
</html>`
  });
})(function (o) { window.ORNEKLER.push(o); });
