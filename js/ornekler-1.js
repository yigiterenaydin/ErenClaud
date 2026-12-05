/* Kategoriler + 1. ve 2. kategori örnekleri (Saf CSS, SVG).
   Her örnek: { kat, ad, aciklama, lib?, kod, onizleme?, tur? }
   kod = "Kodu kopyala" ile giden tam HTML dosyası. */
window.KATEGORILER = [
  { id: "css", ad: "Saf CSS", renk: "teal", arac: "araç: CSS (stil dili)",
    not: "JavaScript yok (bir tanesi hariç, 10 satır). Tarayıcının stil dili tek başına döndürür, zıplatır, çizer." },
  { id: "svg", ad: "SVG", renk: "sage", arac: "araç: SVG (vektör çizim)",
    not: "Şekiller koordinatla çizilir, ne kadar büyütürsen büyüt bozulmaz. Filtrelerle sıvı, dalga, yapışkan efektler." },
  { id: "canvas", ad: "JavaScript Canvas", renk: "ochre", arac: "araç: canvas 2D + JavaScript",
    not: "Her saniye 60 kere yeniden çizilen tuval. Parçacık, fizik, sürü, fraktal: hepsi küçük matematik." },
  { id: "webgl", ad: "WebGL / Three.js", renk: "plum", arac: "araç: ekran kartı (GPU)",
    not: "Ekran kartıyla 3B çizim. İlk ikisi saf WebGL shader, kalanı Three.js. Three.js kopyalanan kodda CDN'den gelir (internet ister); bu sayfada lib/ klasöründen çalışır." },
  { id: "gsap", ad: "GSAP kütüphanesi", renk: "brick", arac: "araç: GSAP (animasyon kütüphanesi)",
    not: "Profesyonel sitelerin kullandığı animasyon motoru. Zaman çizelgesi (timeline) ile sahne sahne hareket. Kopyalanan kod GSAP'ı CDN'den alır." },
  { id: "video", ad: "Video yapan kodlar", renk: "sky", arac: "araç: MediaRecorder · HyperFrames · Remotion",
    not: "Bunlar video dosyasına dönüşen kodlar. İlk ikisi tarayıcıda WebM kaydeder. HyperFrames ve Remotion örnekleri MP4'e render edilir (Adnan'ın video işlerinde kullandığı yöntem)." },
  { id: "ses", ad: "Ses (Web Audio)", renk: "dusk", arac: "araç: Web Audio API",
    not: "Tarayıcı kendi sesini üretir, mp3 yok. Tıklayınca çalar (tarayıcılar sessiz başlamayı ister)." }
];

window.ORNEKLER = [];
(function (E) {
  var K = String.raw;

  /* =========================== SAF CSS =========================== */
  E({
    kat: "css", ad: "Nefes alan Claude yıldızı",
    aciklama: "12 kol aynı animasyonu biraz gecikmeli oynuyor, o yüzden yıldız nefes alıyor gibi görünür. Gecikmeyi değiştir, hareket değişsin.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Nefes alan yıldız</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; overflow: hidden; }
  .yildiz { position: relative; width: 200px; height: 200px; animation: don 14s linear infinite; }
  .yildiz i { position: absolute; inset: 0; transform: rotate(calc(var(--n) * 30deg)); }
  .yildiz i::before {
    content: ""; position: absolute; left: calc(50% - 7px); top: 8px; width: 14px; height: 92px;
    border-radius: 7px; background: #356594; transform-origin: 50% 100%;
    animation: nefes 2.4s ease-in-out infinite; animation-delay: calc(var(--n) * -0.2s);
  }
  .yildiz i:nth-child(even)::before { background: #6a9bcc; }
  @keyframes nefes { 0%, 100% { transform: scaleY(.35); } 50% { transform: scaleY(1); } }
  @keyframes don { to { transform: rotate(360deg); } }
</style>
</head>
<body>
  <div class="yildiz">
    <i style="--n:0"></i><i style="--n:1"></i><i style="--n:2"></i><i style="--n:3"></i>
    <i style="--n:4"></i><i style="--n:5"></i><i style="--n:6"></i><i style="--n:7"></i>
    <i style="--n:8"></i><i style="--n:9"></i><i style="--n:10"></i><i style="--n:11"></i>
  </div>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Küp içinde küp (3B)",
    aciklama: "CSS düz bir sayfayı 3B'ye çevirebilir: perspective ve translateZ ile altı yüz bir küp olur. İçteki küp ters yöne döner.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Küp içinde küp</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2a2825; perspective: 800px; overflow: hidden; }
  .sahne { position: relative; width: 140px; height: 140px; transform-style: preserve-3d; animation: don 10s linear infinite; }
  .kup { position: absolute; left: 50%; top: 50%; width: var(--s); height: var(--s);
         margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2); transform-style: preserve-3d; }
  .dis { --s: 140px; }
  .ic { --s: 60px; animation: don 4s linear infinite reverse; }
  .kup b { position: absolute; inset: 0; display: grid; place-items: center; font: 600 40px Georgia, serif; color: #f4efe6;
           border: 2px solid #f4efe6; background: rgba(106, 155, 204, .28); }
  .ic b { background: rgba(217, 119, 87, .75); border-color: #f4efe6; font-size: 0; }
  .kup b:nth-child(1) { transform: translateZ(calc(var(--s) / 2)); }
  .kup b:nth-child(2) { transform: rotateY(180deg) translateZ(calc(var(--s) / 2)); }
  .kup b:nth-child(3) { transform: rotateY(90deg) translateZ(calc(var(--s) / 2)); }
  .kup b:nth-child(4) { transform: rotateY(-90deg) translateZ(calc(var(--s) / 2)); }
  .kup b:nth-child(5) { transform: rotateX(90deg) translateZ(calc(var(--s) / 2)); }
  .kup b:nth-child(6) { transform: rotateX(-90deg) translateZ(calc(var(--s) / 2)); }
  @keyframes don { from { transform: rotateX(0) rotateY(0); } to { transform: rotateX(360deg) rotateY(720deg); } }
</style>
</head>
<body>
  <div class="sahne">
    <div class="kup dis"><b>C</b><b>S</b><b>S</b><b>3</b><b>B</b><b>!</b></div>
    <div class="kup ic"><b></b><b></b><b></b><b></b><b></b><b></b></div>
  </div>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Kayan çerçeve",
    aciklama: "Fareyi kartların üstünde gezdir: arkadaki çerçeve kayarak peşinden gelir. Bu vitrinin kartlarında da aynı efekt var.",
    lib: "CSS + 10 satır JS",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Kayan çerçeve</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4efe6; font-family: system-ui, sans-serif; }
  .izgara { position: relative; display: grid; grid-template-columns: repeat(3, 92px); gap: 16px; }
  .kart { position: relative; z-index: 1; height: 76px; border-radius: 16px; background: #fbf8f2; border: 1px solid #e4dacb;
          display: grid; place-items: center; color: #211f1c; font: 600 18px Georgia, serif; }
  .cerceve { position: absolute; z-index: 0; pointer-events: none; border-radius: 24px; opacity: 0;
             border: 2px solid rgba(53, 101, 148, .55); background: rgba(106, 155, 204, .18);
             box-shadow: 0 14px 36px rgba(33, 31, 28, .18); transition: opacity .2s; }
  .cerceve.kay { transition: left .35s cubic-bezier(.22,1,.36,1), top .35s cubic-bezier(.22,1,.36,1),
                 width .35s, height .35s, opacity .2s; }
</style>
</head>
<body>
  <div class="izgara" id="izgara">
    <span class="cerceve" id="cerceve"></span>
    <div class="kart">CSS</div><div class="kart">SVG</div><div class="kart">Canvas</div>
    <div class="kart">WebGL</div><div class="kart">GSAP</div><div class="kart">Video</div>
  </div>
<script>
  const izgara = document.getElementById('izgara'), cerceve = document.getElementById('cerceve');
  const kartlar = [...izgara.querySelectorAll('.kart')];
  let simdi = null, otomatik = true, sira = 0;
  function goster(kart) {
    if (kart === simdi) return;
    cerceve.classList.toggle('kay', !!simdi);   // ilk seferde atlar, sonra kayar
    simdi = kart;
    cerceve.style.left = (kart.offsetLeft - 10) + 'px';
    cerceve.style.top = (kart.offsetTop - 10) + 'px';
    cerceve.style.width = (kart.offsetWidth + 20) + 'px';
    cerceve.style.height = (kart.offsetHeight + 20) + 'px';
    cerceve.style.opacity = 1;
  }
  izgara.addEventListener('pointermove', e => { otomatik = false; const k = e.target.closest('.kart'); if (k) goster(k); });
  izgara.addEventListener('pointerleave', () => { simdi = null; cerceve.style.opacity = 0; otomatik = true; });
  setInterval(() => { if (otomatik) goster(kartlar[sira++ % kartlar.length]); }, 900);  // fare yokken kendi gezer
</script>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Daktilo yazısı",
    aciklama: "Yazı harf harf açılıyor, sonda yanıp sönen imleç var. Sır: steps(25) animasyonu 25 harfi tek tek gösterir.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Daktilo</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2a2825; }
  .satir { display: flex; font: 500 20px Consolas, ui-monospace, monospace; }
  .istem { color: #9dbfdf; margin-right: 10px; }
  .yazi { color: #ede6da; white-space: nowrap; overflow: hidden; width: 0;
          border-right: 3px solid #9dbfdf;
          animation: yaz 4s steps(25) .3s infinite alternate, imlec .7s step-end infinite; }
  @keyframes yaz { 0%, 10% { width: 0; } 90%, 100% { width: 25ch; } }
  @keyframes imlec { 50% { border-color: transparent; } }
</style>
</head>
<body>
  <div class="satir"><span class="istem">&gt;</span><div class="yazi">Merhaba Eren, ben Claude.</div></div>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Zıplayan harfler",
    aciklama: "Her harf aynı zıplamayı yapıyor ama sırayla başlıyor; böylece yazının üstünden dalga geçer. --i harfin sırası.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Zıplayan harfler</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; overflow: hidden; }
  h1 { font: 700 clamp(30px, 11vw, 90px) Georgia, serif; color: #211f1c; margin: 0; }
  h1 span { display: inline-block; animation: zipla 1.8s cubic-bezier(.3, 1.6, .5, 1) infinite;
            animation-delay: calc(var(--i) * .08s); }
  @keyframes zipla {
    0%, 55%, 100% { transform: translateY(0) rotate(0); color: #211f1c; }
    25% { transform: translateY(-.45em) rotate(-8deg); color: #356594; }
  }
</style>
</head>
<body>
  <h1>
    <span style="--i:0">Ş</span><span style="--i:1">O</span><span style="--i:2">V</span><span style="--i:3">&nbsp;</span><span style="--i:4">Z</span><span style="--i:5">A</span><span style="--i:6">M</span><span style="--i:7">A</span><span style="--i:8">N</span><span style="--i:9">I</span><span style="--i:10">!</span>
  </h1>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Sonsuz dağ yolculuğu",
    aciklama: "Üç dağ katmanı farklı hızda kayıyor: uzaktaki yavaş, yakındaki hızlı. Buna paralaks denir, oyunlarda derinlik hissi böyle verilir.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Paralaks dağlar</title>
<style>
  body { margin: 0; height: 100vh; overflow: hidden; background: #f4efe6; position: relative; }
  .gunes { position: absolute; left: 62%; top: 16%; width: 18vmin; height: 18vmin; border-radius: 50%;
           background: #d97757; animation: gunes 6s ease-in-out infinite alternate; }
  .kat { position: absolute; left: 0; bottom: 0; width: 200%;
         clip-path: polygon(0% 100%, 0% 60%, 8% 40%, 15% 55%, 25% 30%, 35% 50%, 42% 38%, 50% 60%,
                            58% 40%, 65% 55%, 75% 30%, 85% 50%, 92% 38%, 100% 60%, 100% 100%);
         animation: kay linear infinite; }
  .k1 { height: 70%; background: #d3c6b3; animation-duration: 40s; }
  .k2 { height: 52%; background: #a0988b; animation-duration: 22s; transform: scaleX(-1); }
  .k3 { height: 34%; background: #45413b; animation-duration: 11s; }
  @keyframes kay { from { translate: 0 0; } to { translate: -50% 0; } }
  @keyframes gunes { to { transform: translateY(14px) scale(1.06); } }
</style>
</head>
<body>
  <div class="gunes"></div>
  <div class="kat k1"></div>
  <div class="kat k2"></div>
  <div class="kat k3"></div>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Kendi kendine dönen kartlar",
    aciklama: "Kartın ön ve arka yüzü var; backface-visibility arkayı saklar. Fareyle üstüne gelince kart durur.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Dönen kartlar</title>
<style>
  body { margin: 0; height: 100vh; display: flex; gap: 18px; justify-content: center; align-items: center;
         background: #efe8dc; perspective: 900px; font-family: Georgia, serif; }
  .kart { width: 96px; height: 136px; }
  .ic { position: relative; width: 100%; height: 100%; transform-style: preserve-3d;
        animation: cevir 6s cubic-bezier(.6, 0, .3, 1) infinite; animation-delay: calc(var(--i) * .3s); }
  .kart:hover .ic { animation-play-state: paused; }
  .yuz { position: absolute; inset: 0; border-radius: 14px; display: grid; place-items: center;
         backface-visibility: hidden; font-size: 30px; font-weight: 600; box-shadow: 0 10px 24px -12px rgba(33,31,28,.35); }
  .on { background: #fbf8f2; color: #356594; border: 1px solid #e4dacb; }
  .arka { background: #356594; color: #fbf8f2; transform: rotateY(180deg); }
  @keyframes cevir { 0%, 35% { transform: rotateY(0); } 50%, 85% { transform: rotateY(180deg); } 100% { transform: rotateY(360deg); } }
</style>
</head>
<body>
  <div class="kart" style="--i:0"><div class="ic"><div class="yuz on">?</div><div class="yuz arka">CSS</div></div></div>
  <div class="kart" style="--i:1"><div class="ic"><div class="yuz on">?</div><div class="yuz arka">3B</div></div></div>
  <div class="kart" style="--i:2"><div class="ic"><div class="yuz on">?</div><div class="yuz arka">ŞOV</div></div></div>
</body>
</html>`
  });

  E({
    kat: "css", ad: "Etrafında dönen ışık",
    aciklama: "Kenarda dönen ışık aslında bir koni boyası (conic-gradient). @property ile açısını canlandırıyoruz, arkadaki bulanık kopya parlama yapar.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Dönen ışık</title>
<style>
  @property --aci { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2a2825; }
  .kutu { position: relative; width: 240px; height: 140px; border-radius: 20px; padding: 3px;
          background: conic-gradient(from var(--aci), transparent 0 65%, #6a9bcc 78%, #f4efe6 84%, #d97757 90%, transparent 100%);
          animation: don 3s linear infinite; }
  .kutu::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: inherit;
                  filter: blur(18px); opacity: .8; z-index: -1; }
  .ic { height: 100%; border-radius: 17px; background: #2a2825; display: grid; place-items: center;
        color: #ede6da; font: 600 24px Georgia, serif; }
  @keyframes don { to { --aci: 360deg; } }
</style>
</head>
<body>
  <div class="kutu"><div class="ic">Eren'in kartı</div></div>
</body>
</html>`
  });

  /* =========================== SVG =========================== */
  E({
    kat: "svg", ad: "Kendini çizen roket",
    aciklama: "Çizgiler sanki kalemle çiziliyor. Hile: çizgiyi kesikli yapıp kesiği kaydırıyoruz (stroke-dashoffset). pathLength=\"1\" hesabı kolaylaştırır.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Kendini çizen roket</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; }
  svg { width: min(90vw, 520px); }
  .c { fill: none; stroke: #356594; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
       stroke-dasharray: 1; stroke-dashoffset: 1; animation: ciz 5s ease-in-out infinite;
       animation-delay: calc(var(--d) * .22s); }
  .alev { stroke: #d97757; }
  .yildiz { stroke: #a8781f; }
  @keyframes ciz { 0% { stroke-dashoffset: 1; } 45%, 75% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -1; } }
</style>
</head>
<body>
<svg viewBox="0 0 400 220">
  <path class="c" style="--d:0" pathLength="1" d="M200 20 C240 60 245 115 235 160 L165 160 C155 115 160 60 200 20 Z"/>
  <circle class="c" style="--d:1" pathLength="1" cx="200" cy="90" r="16"/>
  <path class="c" style="--d:2" pathLength="1" d="M166 130 L134 172 L170 164"/>
  <path class="c" style="--d:2" pathLength="1" d="M234 130 L266 172 L230 164"/>
  <path class="c alev" style="--d:3" pathLength="1" d="M180 164 Q200 214 220 164"/>
  <path class="c yildiz" style="--d:4" pathLength="1" d="M80 50 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z"/>
  <path class="c yildiz" style="--d:5" pathLength="1" d="M320 80 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z"/>
  <path class="c" style="--d:6" pathLength="1" d="M40 200 Q120 186 200 200 T360 200"/>
</svg>
</body>
</html>`
  });

  E({
    kat: "svg", ad: "Şekil değiştiren damlalar",
    aciklama: "Bir şekil başka bir şekle eriyor (morph). Şartı: iki şekil aynı sayıda noktadan oluşmalı. SMIL <animate> ile JS olmadan çalışır.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Morph damlalar</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; }
  svg { width: min(70vmin, 420px); overflow: visible; }
  .d { mix-blend-mode: multiply; }
  text { font: italic 600 34px Georgia, serif; fill: #211f1c; }
</style>
</head>
<body>
<svg viewBox="0 0 200 200">
  <path class="d" fill="#6a9bcc">
    <animate attributeName="d" dur="7s" repeatCount="indefinite"
      values="M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z;
              M100,10 C150,30 190,50 170,100 C150,150 150,190 100,170 C50,150 10,160 30,100 C50,40 50,0 100,10 Z;
              M110,30 C160,10 170,80 180,110 C190,150 120,190 90,170 C50,150 0,130 30,90 C50,50 70,40 110,30 Z;
              M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z"/>
    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
  </path>
  <path class="d" fill="#d97757" opacity=".8">
    <animate attributeName="d" dur="9s" repeatCount="indefinite"
      values="M110,30 C160,10 170,80 180,110 C190,150 120,190 90,170 C50,150 0,130 30,90 C50,50 70,40 110,30 Z;
              M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z;
              M100,10 C150,30 190,50 170,100 C150,150 150,190 100,170 C50,150 10,160 30,100 C50,40 50,0 100,10 Z;
              M110,30 C160,10 170,80 180,110 C190,150 120,190 90,170 C50,150 0,130 30,90 C50,50 70,40 110,30 Z"/>
    <animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="26s" repeatCount="indefinite"/>
  </path>
  <text x="100" y="112" text-anchor="middle">erir</text>
</svg>
</body>
</html>`
  });

  E({
    kat: "svg", ad: "Yapışkan toplar (gooey)",
    aciklama: "Toplar birbirine yaklaşınca bal gibi yapışıyor. İki filtre yetiyor: önce bulanıklaştır, sonra kenarı yeniden keskinleştir.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Gooey toplar</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; }
  svg { width: min(92vw, 560px); }
</style>
</head>
<body>
<svg viewBox="0 0 400 250">
  <defs>
    <filter id="yapiskan">
      <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="bulanik"/>
      <feColorMatrix in="bulanik" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/>
    </filter>
  </defs>
  <g filter="url(#yapiskan)" fill="#356594">
    <circle cx="200" cy="125" r="42"/>
    <circle r="24"><animateMotion dur="3.2s" repeatCount="indefinite" path="M90,125 a110,60 0 1,0 220,0 a110,60 0 1,0 -220,0"/></circle>
    <circle r="18"><animateMotion dur="4.5s" repeatCount="indefinite" path="M310,125 a110,80 0 1,0 -220,0 a110,80 0 1,0 220,0"/></circle>
    <circle r="15"><animateMotion dur="2.6s" repeatCount="indefinite" path="M200,40 L200,210 L200,40"/></circle>
    <circle r="20"><animateMotion dur="5.5s" repeatCount="indefinite" path="M120,60 Q200,240 280,60 Q200,-40 120,60"/></circle>
  </g>
  <g filter="url(#yapiskan)" fill="#d97757">
    <circle r="14"><animateMotion dur="3.8s" repeatCount="indefinite" path="M60,200 C150,120 250,260 340,180 C250,120 150,260 60,200"/></circle>
    <circle r="11"><animateMotion dur="3.8s" begin="-0.4s" repeatCount="indefinite" path="M60,200 C150,120 250,260 340,180 C250,120 150,260 60,200"/></circle>
  </g>
</svg>
</body>
</html>`
  });

  E({
    kat: "svg", ad: "Su altında yazı",
    aciklama: "feTurbulence rastgele bir gürültü haritası üretir, feDisplacementMap yazıyı bu haritaya göre büker. Gürültü değişince yazı dalgalanır.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Dalgalı yazı</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #dde8f3; }
  svg { width: min(94vw, 640px); }
  text { font: 700 96px Georgia, serif; }
</style>
</head>
<body>
<svg viewBox="0 0 600 260">
  <defs>
    <filter id="su" x="-10%" y="-20%" width="120%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="2" seed="3" result="gurultu">
        <animate attributeName="baseFrequency" dur="8s" repeatCount="indefinite"
                 values="0.012 0.05; 0.02 0.09; 0.012 0.05"/>
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" in2="gurultu" scale="22" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g filter="url(#su)">
    <text x="300" y="150" text-anchor="middle" fill="#356594">Dalgalı</text>
    <path d="M0 200 Q75 185 150 200 T300 200 T450 200 T600 200" stroke="#6a9bcc" stroke-width="6" fill="none"/>
    <path d="M0 225 Q75 210 150 225 T300 225 T450 225 T600 225" stroke="#6a9bcc" stroke-width="4" fill="none" opacity=".6"/>
  </g>
</svg>
</body>
</html>`
  });

  E({
    kat: "svg", ad: "Gerçek saat",
    aciklama: "60 çizgi JavaScript ile döngüyle çizildi. Akrep, yelkovan ve saniye bilgisayarın gerçek saatini gösterir; saniye tıklamadan kayar.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>SVG saat</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #f4efe6; }
  svg { width: min(80vmin, 400px); }
  .yuz { fill: #fbf8f2; stroke: #211f1c; stroke-width: 3; }
  .cizgi { stroke: #a0988b; stroke-width: 1.5; }
  .cizgi.kalin { stroke: #211f1c; stroke-width: 4; }
  .el { stroke-linecap: round; }
  text { font: 600 16px Georgia, serif; fill: #211f1c; }
</style>
</head>
<body>
<svg viewBox="-110 -110 220 220">
  <circle class="yuz" r="100"/>
  <g id="cizgiler"></g>
  <text y="-62" text-anchor="middle" dominant-baseline="middle">12</text>
  <text x="66" text-anchor="middle" dominant-baseline="middle">3</text>
  <text y="66" text-anchor="middle" dominant-baseline="middle">6</text>
  <text x="-66" text-anchor="middle" dominant-baseline="middle">9</text>
  <line id="akrep" class="el" y2="-46" stroke="#211f1c" stroke-width="7"/>
  <line id="yelkovan" class="el" y2="-72" stroke="#356594" stroke-width="5"/>
  <line id="saniye" class="el" y1="18" y2="-84" stroke="#d97757" stroke-width="2"/>
  <circle r="5" fill="#d97757"/>
</svg>
<script>
  const g = document.getElementById('cizgiler');
  for (let i = 0; i < 60; i++) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    c.setAttribute('class', i % 5 === 0 ? 'cizgi kalin' : 'cizgi');
    c.setAttribute('y1', i % 5 === 0 ? -84 : -90);
    c.setAttribute('y2', -96);
    c.setAttribute('transform', 'rotate(' + i * 6 + ')');
    g.appendChild(c);
  }
  function tikla() {
    const s = new Date();
    const sn = s.getSeconds() + s.getMilliseconds() / 1000;
    const dk = s.getMinutes() + sn / 60;
    const sa = (s.getHours() % 12) + dk / 60;
    document.getElementById('saniye').setAttribute('transform', 'rotate(' + sn * 6 + ')');
    document.getElementById('yelkovan').setAttribute('transform', 'rotate(' + dk * 6 + ')');
    document.getElementById('akrep').setAttribute('transform', 'rotate(' + sa * 30 + ')');
    requestAnimationFrame(tikla);
  }
  tikla();
</script>
</body>
</html>`
  });

  E({
    kat: "svg", ad: "Dönen yazı halkaları",
    aciklama: "Yazı bir dairenin üstüne dizildi (textPath). İki halka ters yöne dönüyor, ortadaki yıldız da kendi hızında.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Yazı halkaları</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2a2825; }
  svg { width: min(86vmin, 440px); }
  text { font: 600 15px Consolas, ui-monospace, monospace; letter-spacing: 3px; }
</style>
</head>
<body>
<svg viewBox="0 0 300 300">
  <defs>
    <path id="dis" d="M150,150 m-120,0 a120,120 0 1,1 240,0 a120,120 0 1,1 -240,0"/>
    <path id="ic" d="M150,150 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/>
  </defs>
  <g>
    <text fill="#ede6da"><textPath href="#dis">CLAUDE • SVG • KOD • ŞOV • EREN • CLAUDE • SVG • KOD • ŞOV • EREN •</textPath></text>
    <animateTransform attributeName="transform" type="rotate" from="0 150 150" to="360 150 150" dur="24s" repeatCount="indefinite"/>
  </g>
  <g>
    <text fill="#9dbfdf"><textPath href="#ic">dön • dön • dön • dön • dön • dön • dön •</textPath></text>
    <animateTransform attributeName="transform" type="rotate" from="360 150 150" to="0 150 150" dur="14s" repeatCount="indefinite"/>
  </g>
  <g stroke="#d97757" stroke-width="9" stroke-linecap="round">
    <line x1="150" y1="118" x2="150" y2="182"/>
    <line x1="122" y1="134" x2="178" y2="166"/>
    <line x1="122" y1="166" x2="178" y2="134"/>
    <animateTransform attributeName="transform" type="rotate" from="0 150 150" to="360 150 150" dur="6s" repeatCount="indefinite"/>
  </g>
</svg>
</body>
</html>`
  });
})(function (o) { window.ORNEKLER.push(o); });
