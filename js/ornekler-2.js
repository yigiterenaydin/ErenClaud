/* 3. ve 4. kategori: JavaScript Canvas, WebGL / Three.js */
(function (E) {
  var K = String.raw;

  /* =========================== CANVAS =========================== */
  E({
    kat: "canvas", ad: "Dağılan isim",
    aciklama: "Yazı binlerce noktadan oluşuyor. Fareyle yaklaş, noktalar kaçar; uzaklaşınca yaylar gibi yerine döner. İsmi değiştirmek için 'EREN' yazan yeri değiştir.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Dağılan isim</title>
<style> body { margin: 0; overflow: hidden; background: #f4efe6; } canvas { display: block; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const YAZI = 'EREN';
  const RENKLER = ['#356594', '#6a9bcc', '#d97757', '#587a4f', '#211f1c'];
  const c = document.getElementById('c'), x = c.getContext('2d');
  let W, H, noktalar = [];
  const fare = { x: -999, y: -999, gercek: false };

  function kur() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    const o = document.createElement('canvas'); o.width = W; o.height = H;
    const ox = o.getContext('2d');
    ox.font = 'bold ' + Math.min(W / 3.2, H * 0.62) + 'px Georgia';
    ox.textAlign = 'center'; ox.textBaseline = 'middle';
    ox.fillText(YAZI, W / 2, H / 2);
    const veri = ox.getImageData(0, 0, W, H).data;
    const adim = Math.max(3, Math.round(W / 150));
    noktalar = [];
    for (let y = 0; y < H; y += adim)
      for (let i = 0; i < W; i += adim)
        if (veri[(y * W + i) * 4 + 3] > 128)
          noktalar.push({ x: Math.random() * W, y: Math.random() * H, ex: i, ey: y, vx: 0, vy: 0,
                          r: adim * 0.42, renk: RENKLER[(Math.random() * RENKLER.length) | 0] });
  }

  function ciz(t) {
    if (!fare.gercek) {           // fare yokken görünmez bir el yazının üstünde gezer
      fare.x = W / 2 + Math.cos(t / 900) * W * 0.32;
      fare.y = H / 2 + Math.sin(t / 600) * H * 0.18;
    }
    x.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * 0.18;
    for (const n of noktalar) {
      const dx = n.x - fare.x, dy = n.y - fare.y, d = Math.hypot(dx, dy);
      if (d < R) { const g = (R - d) / R * 6; n.vx += dx / d * g; n.vy += dy / d * g; }
      n.vx += (n.ex - n.x) * 0.02; n.vy += (n.ey - n.y) * 0.02;   // yay: evine dön
      n.vx *= 0.86; n.vy *= 0.86;
      n.x += n.vx; n.y += n.vy;
      x.fillStyle = n.renk;
      x.beginPath(); x.arc(n.x, n.y, n.r, 0, Math.PI * 2); x.fill();
    }
    requestAnimationFrame(ciz);
  }
  addEventListener('pointermove', e => { fare.x = e.clientX; fare.y = e.clientY; fare.gercek = true; });
  addEventListener('pointerleave', () => { fare.gercek = false; });
  addEventListener('resize', kur);
  kur(); requestAnimationFrame(ciz);
</script>
</body>
</html>`
  });

  E({
    kat: "canvas", ad: "Görünmez rüzgâr (akış alanı)",
    aciklama: "Ekranın her noktasında bir ok var, ama görmüyoruz. 1500 nokta bu oklara uyup iz bırakınca rüzgârın şekli ortaya çıkar.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Akış alanı</title>
<style> body { margin: 0; overflow: hidden; background: #f4efe6; } canvas { display: block; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d');
  const RENKLER = ['#356594', '#6a9bcc', '#d97757', '#3b7470'];
  let W, H, P = [];
  function kur() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    x.fillStyle = '#f4efe6'; x.fillRect(0, 0, W, H);
    P = Array.from({ length: 1500 }, yeni);
  }
  function yeni() { return { x: Math.random() * W, y: Math.random() * H, omur: 50 + Math.random() * 150 }; }
  function aci(px, py, t) {        // "rüzgâr haritası": sinüslerin karışımı
    const s = 0.004;
    return (Math.sin(px * s + t) + Math.cos(py * s * 1.3 - t * 0.7) + Math.sin((px + py) * s * 0.5)) * Math.PI * 0.7;
  }
  function ciz(ms) {
    const t = ms / 4000;
    x.fillStyle = 'rgba(244, 239, 230, 0.06)';    // eski izleri yavaşça sil
    x.fillRect(0, 0, W, H);
    x.lineWidth = 1.2;
    for (let i = 0; i < P.length; i++) {
      const p = P[i], a = aci(p.x, p.y, t);
      const nx = p.x + Math.cos(a) * 1.8, ny = p.y + Math.sin(a) * 1.8;
      x.strokeStyle = RENKLER[i % RENKLER.length];
      x.globalAlpha = 0.55;
      x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(nx, ny); x.stroke();
      p.x = nx; p.y = ny;
      if (--p.omur < 0 || nx < 0 || ny < 0 || nx > W || ny > H) P[i] = yeni();
    }
    x.globalAlpha = 1;
    requestAnimationFrame(ciz);
  }
  addEventListener('resize', kur);
  kur(); requestAnimationFrame(ciz);
</script>
</body>
</html>`
  });

  E({
    kat: "canvas", ad: "Kaleydoskop çizim",
    aciklama: "Basılı tutup çiz: çizgin 12 kere aynalanır, mandala olur. Sen çizmezken görünmez bir kalem kendi kendine çizer. Çift tıkla, temizle.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Kaleydoskop</title>
<style> body { margin: 0; overflow: hidden; background: #2a2825; } canvas { display: block; cursor: crosshair; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const PARCA = 12;
  const RENKLER = ['#6a9bcc', '#d97757', '#e3b34f', '#ede6da', '#8fb573'];
  const c = document.getElementById('c'), x = c.getContext('2d');
  let W, H, onceki = null, basili = false, sonDokunus = -9999, renk = 0;
  function kur() { W = c.width = innerWidth; H = c.height = innerHeight; temizle(); }
  function temizle() { x.fillStyle = '#2a2825'; x.fillRect(0, 0, W, H); }
  function cizgi(a, b) {
    x.save(); x.translate(W / 2, H / 2);
    x.strokeStyle = RENKLER[renk % RENKLER.length]; x.lineWidth = 2.2; x.lineCap = 'round';
    for (let i = 0; i < PARCA; i++) {
      x.rotate(Math.PI * 2 / PARCA);
      for (const ayna of [1, -1]) {
        x.beginPath();
        x.moveTo(a.x - W / 2, (a.y - H / 2) * ayna);
        x.lineTo(b.x - W / 2, (b.y - H / 2) * ayna);
        x.stroke();
      }
    }
    x.restore();
  }
  c.addEventListener('pointerdown', e => { basili = true; onceki = { x: e.clientX, y: e.clientY }; renk++; });
  c.addEventListener('pointermove', e => {
    if (!basili) return;
    const p = { x: e.clientX, y: e.clientY }; cizgi(onceki, p); onceki = p; sonDokunus = performance.now();
  });
  addEventListener('pointerup', () => basili = false);
  c.addEventListener('dblclick', temizle);
  let kalem = null;
  function dongu(t) {
    x.fillStyle = 'rgba(42, 40, 37, 0.012)'; x.fillRect(0, 0, W, H);   // çok yavaş solma
    if (!basili && t - sonDokunus > 2500) {     // kendi kendine çizen kalem (gül eğrisi)
      const r = Math.min(W, H) * 0.42 * Math.cos(t / 2400 * 3.3);
      const p = { x: W / 2 + r * Math.cos(t / 2400), y: H / 2 + r * Math.sin(t / 2400) };
      if (kalem) cizgi(kalem, p);
      kalem = p;
      if (Math.random() < 0.004) renk++;
    } else kalem = null;
    requestAnimationFrame(dongu);
  }
  addEventListener('resize', kur);
  kur(); requestAnimationFrame(dongu);
</script>
</body>
</html>`
  });

  E({
    kat: "canvas", ad: "Rüzgârda kumaş (fizik)",
    aciklama: "Kumaş, iplerle bağlı 600 noktadan oluşuyor (Verlet fiziği). Yerçekimi ve rüzgâr var. Fareyle tutup çekebilirsin.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Kumaş fiziği</title>
<style> body { margin: 0; overflow: hidden; background: #f4efe6; } canvas { display: block; cursor: grab; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d');
  const SUT = 30, SATIR = 20;
  let W, H, noktalar = [], ipler = [], tutulan = null;
  const fare = { x: 0, y: 0 };
  function kur() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    const ara = Math.min(W * 0.8 / SUT, H * 0.75 / SATIR);
    const bx = (W - ara * (SUT - 1)) / 2, by = H * 0.08;
    noktalar = []; ipler = [];
    for (let j = 0; j < SATIR; j++)
      for (let i = 0; i < SUT; i++) {
        const p = { x: bx + i * ara, y: by + j * ara, ox: bx + i * ara, oy: by + j * ara, sabit: j === 0 && i % 3 === 0 };
        noktalar.push(p);
        if (i > 0) ipler.push([p, noktalar[noktalar.length - 2], ara]);
        if (j > 0) ipler.push([p, noktalar[noktalar.length - 1 - SUT], ara]);
      }
  }
  function adim(t) {
    const ruzgar = Math.sin(t / 900) * 0.25 + Math.sin(t / 370) * 0.1;
    for (const p of noktalar) {
      if (p.sabit) continue;
      const vx = (p.x - p.ox) * 0.99, vy = (p.y - p.oy) * 0.99;
      p.ox = p.x; p.oy = p.y;
      p.x += vx + ruzgar; p.y += vy + 0.35;     // 0.35 = yerçekimi
    }
    for (let k = 0; k < 4; k++)
      for (const [a, b, boy] of ipler) {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const fark = (d - boy) / d / 2;
        if (!a.sabit) { a.x += dx * fark; a.y += dy * fark; }
        if (!b.sabit) { b.x -= dx * fark; b.y -= dy * fark; }
      }
    if (tutulan) { tutulan.x = fare.x; tutulan.y = fare.y; }
  }
  function ciz(t) {
    adim(t);
    x.clearRect(0, 0, W, H);
    x.lineWidth = 1.2;
    for (const [a, b] of ipler) {
      const gerginlik = Math.min(1, Math.abs(Math.hypot(b.x - a.x, b.y - a.y)) / 40);
      x.strokeStyle = gerginlik > 0.6 ? '#d97757' : '#356594';
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
    }
    x.fillStyle = '#211f1c';
    for (const p of noktalar) if (p.sabit) { x.beginPath(); x.arc(p.x, p.y, 4, 0, 7); x.fill(); }
    requestAnimationFrame(ciz);
  }
  c.addEventListener('pointerdown', e => {
    fare.x = e.clientX; fare.y = e.clientY;
    let en = 1e9; for (const p of noktalar) { const d = Math.hypot(p.x - fare.x, p.y - fare.y); if (d < en) { en = d; tutulan = p; } }
    if (en > 60) tutulan = null;
  });
  addEventListener('pointermove', e => { fare.x = e.clientX; fare.y = e.clientY; });
  addEventListener('pointerup', () => tutulan = null);
  addEventListener('resize', kur);
  kur(); requestAnimationFrame(ciz);
</script>
</body>
</html>`
  });

  E({
    kat: "canvas", ad: "Sallanan fraktal ağaç",
    aciklama: "Bir dal iki küçük dala ayrılıyor, onlar da ikiye... 11 kere tekrar edince 2000 dallı bir ağaç çıkıyor. Fareyi sağa sola götür, rüzgâr değişir.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Fraktal ağaç</title>
<style> body { margin: 0; overflow: hidden; background: #f4efe6; } canvas { display: block; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d');
  let W, H, ruzgar = 0, hedefRuzgar = 0, t = 0;
  function kur() { W = c.width = innerWidth; H = c.height = innerHeight; }
  function dal(px, py, boy, aci, derinlik) {
    const salinim = Math.sin(t * 1.6 + derinlik * 0.7) * 0.035 * (12 - derinlik) + ruzgar * 0.03 * (12 - derinlik);
    const a = aci + salinim;
    const nx = px + Math.cos(a) * boy, ny = py + Math.sin(a) * boy;
    x.strokeStyle = derinlik > 3 ? '#45413b' : '#587a4f';
    x.lineWidth = Math.max(1, derinlik * 1.1);
    x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
    if (derinlik === 0) {
      x.fillStyle = (Math.floor(nx + ny) % 3 === 0) ? '#d97757' : '#e3b34f';
      x.beginPath(); x.arc(nx, ny, 3, 0, 7); x.fill();
      return;
    }
    dal(nx, ny, boy * 0.76, a - 0.42, derinlik - 1);
    dal(nx, ny, boy * 0.72, a + 0.38, derinlik - 1);
  }
  function ciz() {
    t += 0.016;
    ruzgar += (hedefRuzgar + Math.sin(t * 0.5) * 0.6 - ruzgar) * 0.05;
    x.clearRect(0, 0, W, H);
    x.lineCap = 'round';
    dal(W / 2, H, H * 0.22, -Math.PI / 2, 11);
    requestAnimationFrame(ciz);
  }
  addEventListener('pointermove', e => { hedefRuzgar = (e.clientX / W - 0.5) * 3; });
  addEventListener('resize', kur);
  kur(); ciz();
</script>
</body>
</html>`
  });

  E({
    kat: "canvas", ad: "Kuş sürüsü (boids)",
    aciklama: "Her kuş sadece üç kurala uyar: çok yaklaşma, komşunla aynı yöne uç, gruptan kopma. Lider yok ama sürü oluşur. Fare bir şahin: kuşlar kaçar.",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Boids sürüsü</title>
<style> body { margin: 0; overflow: hidden; background: #dde8f3; } canvas { display: block; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script>
  const c = document.getElementById('c'), x = c.getContext('2d');
  let W, H, kuslar = [];
  const sahin = { x: -999, y: -999 };
  function kur() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    kuslar = Array.from({ length: 140 }, () => ({ x: Math.random() * W, y: Math.random() * H,
      vx: Math.random() * 4 - 2, vy: Math.random() * 4 - 2 }));
  }
  function adim() {
    for (const k of kuslar) {
      let ax = 0, ay = 0, cx = 0, cy = 0, vx = 0, vy = 0, n = 0;
      for (const o of kuslar) {
        if (o === k) continue;
        const dx = o.x - k.x, dy = o.y - k.y, d = dx * dx + dy * dy;
        if (d < 2500) {             // 50 piksel komşuluk
          n++; cx += o.x; cy += o.y; vx += o.vx; vy += o.vy;
          if (d < 400) { ax -= dx / d * 12; ay -= dy / d * 12; }     // 1) ayrılma
        }
      }
      if (n) {
        ax += (vx / n - k.vx) * 0.05; ay += (vy / n - k.vy) * 0.05;  // 2) hizalanma
        ax += (cx / n - k.x) * 0.002; ay += (cy / n - k.y) * 0.002;  // 3) birlik
      }
      const sd = Math.hypot(k.x - sahin.x, k.y - sahin.y);
      if (sd < 120) { ax += (k.x - sahin.x) / sd * 0.8; ay += (k.y - sahin.y) / sd * 0.8; }
      k.vx += ax; k.vy += ay;
      const hiz = Math.hypot(k.vx, k.vy), max = 3.2, min = 1.6;
      if (hiz > max) { k.vx *= max / hiz; k.vy *= max / hiz; }
      if (hiz < min) { k.vx *= min / hiz; k.vy *= min / hiz; }
      k.x = (k.x + k.vx + W) % W; k.y = (k.y + k.vy + H) % H;
    }
  }
  function ciz() {
    adim();
    x.fillStyle = 'rgba(221, 232, 243, 0.35)'; x.fillRect(0, 0, W, H);
    for (const k of kuslar) {
      const a = Math.atan2(k.vy, k.vx);
      x.save(); x.translate(k.x, k.y); x.rotate(a);
      x.fillStyle = '#2a4f78';
      x.beginPath(); x.moveTo(8, 0); x.lineTo(-6, 4); x.lineTo(-3, 0); x.lineTo(-6, -4); x.closePath(); x.fill();
      x.restore();
    }
    requestAnimationFrame(ciz);
  }
  addEventListener('pointermove', e => { sahin.x = e.clientX; sahin.y = e.clientY; });
  addEventListener('pointerleave', () => { sahin.x = sahin.y = -999; });
  addEventListener('resize', kur);
  kur(); ciz();
</script>
</body>
</html>`
  });

  /* =========================== WEBGL / THREE.JS =========================== */
  var WEBGL_KURULUM = K`
  const c = document.getElementById('c');
  const gl = c.getContext('webgl');
  function derle(tur, id) {
    const s = gl.createShader(tur);
    gl.shaderSource(s, document.getElementById(id).textContent);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  }
  const p = gl.createProgram();
  gl.attachShader(p, derle(gl.VERTEX_SHADER, 'vs'));
  gl.attachShader(p, derle(gl.FRAGMENT_SHADER, 'fs'));
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);  // ekranı kaplayan üçgen
  const a = gl.getAttribLocation(p, 'p');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(p, 't'), uR = gl.getUniformLocation(p, 'r'), uM = gl.getUniformLocation(p, 'm');
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth; my = 1 - e.clientY / innerHeight; });
  function ciz(ms) {
    const dpr = Math.min(devicePixelRatio, 2);
    if (c.width !== innerWidth * dpr) { c.width = innerWidth * dpr; c.height = innerHeight * dpr; }
    gl.viewport(0, 0, c.width, c.height);
    gl.uniform1f(uT, ms / 1000);
    gl.uniform2f(uR, c.width, c.height);
    gl.uniform2f(uM, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(ciz);
  }
  requestAnimationFrame(ciz);`;

  E({
    kat: "webgl", ad: "Sıvı renkler (saf shader)",
    aciklama: "Kütüphane yok. Ekran kartı her piksel için küçük bir program (shader) çalıştırıyor: gürültüyü gürültüyle bükünce mermer gibi akan desen çıkar.",
    lib: "saf WebGL",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Sıvı renkler</title>
<style> body { margin: 0; overflow: hidden; } canvas { display: block; width: 100vw; height: 100vh; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script type="x-shader/x-vertex" id="vs">
  attribute vec2 p;
  void main() { gl_Position = vec4(p, 0.0, 1.0); }
</script>
<script type="x-shader/x-fragment" id="fs">
  precision highp float;
  uniform float t; uniform vec2 r; uniform vec2 m;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n(p); p *= 2.0; a *= 0.5; } return v; }
  void main() {
    vec2 uv = gl_FragCoord.xy / r.y;
    vec2 q = vec2(fbm(uv * 2.0 + t * 0.05), fbm(uv * 2.0 + 1.7));
    vec2 s = vec2(fbm(uv * 2.0 + q * 3.0 + m + t * 0.1), fbm(uv * 2.0 + q * 3.0 + 8.3 - t * 0.08));
    float f = fbm(uv * 2.0 + s * 2.0);
    vec3 krem = vec3(0.957, 0.937, 0.902), mavi = vec3(0.208, 0.396, 0.58);
    vec3 acik = vec3(0.416, 0.608, 0.8), kil = vec3(0.85, 0.47, 0.34);
    vec3 col = mix(krem, acik, clamp(f * f * 2.0, 0.0, 1.0));
    col = mix(col, mavi, clamp(length(q) * 0.6, 0.0, 1.0) * 0.8);
    col = mix(col, kil, clamp(s.x * s.x * 0.9 - 0.2, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
</script>
<script>` + WEBGL_KURULUM + K`
</script>
</body>
</html>`
  });

  E({
    kat: "webgl", ad: "Eriyen metal toplar (raymarching)",
    aciklama: "Burada hiç 3B model yok! Her piksel için ekrandan ileri bir ışın yollanıyor, toplara çarpana kadar adım adım ilerliyor. Toplar yaklaşınca birbirine eriyor.",
    lib: "saf WebGL",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Raymarching</title>
<style> body { margin: 0; overflow: hidden; } canvas { display: block; width: 100vw; height: 100vh; } </style>
</head>
<body>
<canvas id="c"></canvas>
<script type="x-shader/x-vertex" id="vs">
  attribute vec2 p;
  void main() { gl_Position = vec4(p, 0.0, 1.0); }
</script>
<script type="x-shader/x-fragment" id="fs">
  precision highp float;
  uniform float t; uniform vec2 r; uniform vec2 m;
  float yumusak(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
  float sahne(vec3 p) {
    float d = length(p - vec3(sin(t) * 1.2, cos(t * 1.3) * 0.5, 0.0)) - 0.7;
    d = yumusak(d, length(p - vec3(-sin(t * 0.8) * 1.1, sin(t * 1.1) * 0.7, cos(t) * 0.5)) - 0.6, 0.6);
    d = yumusak(d, length(p - vec3(cos(t * 0.6) * 0.6, sin(t * 0.9), sin(t * 0.7))) - 0.5, 0.6);
    d = yumusak(d, length(p - vec3((m.x - 0.5) * 4.0, (m.y - 0.5) * 2.5, 0.8)) - 0.35, 0.5);
    return d;
  }
  vec3 normal(vec3 p) {
    vec2 e = vec2(0.001, 0.0);
    return normalize(vec3(sahne(p + e.xyy) - sahne(p - e.xyy), sahne(p + e.yxy) - sahne(p - e.yxy), sahne(p + e.yyx) - sahne(p - e.yyx)));
  }
  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * r) / r.y;
    vec3 ro = vec3(0.0, 0.0, 4.0), rd = normalize(vec3(uv, -1.5));
    float d = 0.0; bool vurdu = false;
    for (int i = 0; i < 90; i++) {
      float s = sahne(ro + rd * d);
      if (s < 0.001) { vurdu = true; break; }
      d += s;
      if (d > 20.0) break;
    }
    vec3 col = mix(vec3(0.957, 0.937, 0.902), vec3(0.867, 0.91, 0.953), uv.y + 0.5);
    if (vurdu) {
      vec3 p = ro + rd * d, n = normal(p), l = normalize(vec3(0.6, 0.8, 0.5));
      float dif = max(dot(n, l), 0.0);
      float par = pow(max(dot(reflect(-l, n), -rd), 0.0), 32.0);
      float kenar = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
      col = vec3(0.208, 0.396, 0.58) * (0.25 + 0.75 * dif) + par * 0.8 + kenar * vec3(0.85, 0.47, 0.34);
    }
    gl_FragColor = vec4(col, 1.0);
  }
</script>
<script>` + WEBGL_KURULUM + K`
</script>
</body>
</html>`
  });

  var THREE_CDN = '<script src="https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js"></script>';

  E({
    kat: "webgl", ad: "Parlayan düğüm",
    aciklama: "Three.js ile 3B sahne: bir düğüm, etrafında dönen iki renkli lamba ve üstünde ince tel kafes. Metal yüzey lambaların rengini yansıtır.",
    lib: "Three.js (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Parlayan düğüm</title>
<style> body { margin: 0; overflow: hidden; background: #2a2825; } </style>
` + THREE_CDN + K`
</head>
<body>
<script>
  const ciz = new THREE.WebGLRenderer({ antialias: true });
  ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.appendChild(ciz.domElement);
  const sahne = new THREE.Scene();
  sahne.background = new THREE.Color('#2a2825');
  const kamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  kamera.position.z = 7;

  const sekil = new THREE.TorusKnotGeometry(1.3, 0.42, 240, 32);
  const dugum = new THREE.Mesh(sekil, new THREE.MeshStandardMaterial({ color: '#6a9bcc', roughness: 0.25, metalness: 0.6 }));
  const tel = new THREE.Mesh(sekil, new THREE.MeshBasicMaterial({ color: '#f4efe6', wireframe: true, transparent: true, opacity: 0.07 }));
  tel.scale.setScalar(1.03);
  sahne.add(dugum, tel);

  sahne.add(new THREE.AmbientLight('#ffffff', 0.35));
  const lambalar = ['#d97757', '#9dbfdf'].map(renk => {
    const l = new THREE.PointLight(renk, 60, 0, 2);
    l.add(new THREE.Mesh(new THREE.SphereGeometry(0.07), new THREE.MeshBasicMaterial({ color: renk })));
    sahne.add(l);
    return l;
  });

  function boyut() {
    ciz.setSize(innerWidth, innerHeight);
    kamera.aspect = innerWidth / innerHeight;
    kamera.updateProjectionMatrix();
  }
  addEventListener('resize', boyut); boyut();

  ciz.setAnimationLoop(ms => {
    const t = ms / 1000;
    dugum.rotation.set(t * 0.3, t * 0.45, 0);
    tel.rotation.copy(dugum.rotation);
    lambalar[0].position.set(Math.cos(t) * 3.2, Math.sin(t * 1.3) * 1.6, Math.sin(t) * 3.2);
    lambalar[1].position.set(Math.cos(t * 0.8 + 3) * 3.2, Math.cos(t) * 1.6, Math.sin(t * 0.8 + 3) * 3.2);
    ciz.render(sahne, kamera);
  });
</script>
</body>
</html>`
  });

  E({
    kat: "webgl", ad: "Hiperuzay tüneli",
    aciklama: "5000 yıldız kameraya doğru uçuyor, geçince en arkaya ışınlanıyor. Basılı tut: ışık hızına geç!",
    lib: "Three.js (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Hiperuzay</title>
<style> body { margin: 0; overflow: hidden; background: #1b1a18; cursor: pointer; } </style>
` + THREE_CDN + K`
</head>
<body>
<script>
  const ciz = new THREE.WebGLRenderer({ antialias: true });
  ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.appendChild(ciz.domElement);
  const sahne = new THREE.Scene();
  sahne.fog = new THREE.Fog('#1b1a18', 10, 60);
  sahne.background = new THREE.Color('#1b1a18');
  const kamera = new THREE.PerspectiveCamera(70, 1, 0.1, 100);

  const ADET = 5000, konum = new Float32Array(ADET * 3), renk = new Float32Array(ADET * 3);
  const palet = ['#ede6da', '#9dbfdf', '#6a9bcc', '#d97757', '#e3b34f'].map(r => new THREE.Color(r));
  for (let i = 0; i < ADET; i++) {
    const aci = Math.random() * Math.PI * 2, yaricap = 1.5 + Math.random() * 6;
    konum[i * 3] = Math.cos(aci) * yaricap;
    konum[i * 3 + 1] = Math.sin(aci) * yaricap;
    konum[i * 3 + 2] = -Math.random() * 60;
    const p = palet[i % palet.length];
    renk[i * 3] = p.r; renk[i * 3 + 1] = p.g; renk[i * 3 + 2] = p.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(konum, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  const yildizlar = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.06, vertexColors: true }));
  sahne.add(yildizlar);

  let hiz = 0.15, hedef = 0.15;
  addEventListener('pointerdown', () => hedef = 1.2);
  addEventListener('pointerup', () => hedef = 0.15);
  function boyut() { ciz.setSize(innerWidth, innerHeight); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
  addEventListener('resize', boyut); boyut();

  ciz.setAnimationLoop(ms => {
    hiz += (hedef - hiz) * 0.05;
    for (let i = 0; i < ADET; i++) {
      konum[i * 3 + 2] += hiz;
      if (konum[i * 3 + 2] > 1) konum[i * 3 + 2] = -60;
    }
    geo.attributes.position.needsUpdate = true;
    yildizlar.material.size = 0.06 + hiz * 0.08;
    yildizlar.rotation.z = ms / 6000;
    kamera.fov = 70 + hiz * 25; kamera.updateProjectionMatrix();
    ciz.render(sahne, kamera);
  });
</script>
</body>
</html>`
  });

  E({
    kat: "webgl", ad: "Dalgalanan deniz",
    aciklama: "Düz bir yüzey 6400 küçük kareden oluşuyor. Her karede noktaların yüksekliği dalga formülüyle değişince alçak poligon bir deniz olur.",
    lib: "Three.js (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Dalgalanan deniz</title>
<style> body { margin: 0; overflow: hidden; background: #f4efe6; } </style>
` + THREE_CDN + K`
</head>
<body>
<script>
  const ciz = new THREE.WebGLRenderer({ antialias: true });
  ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.appendChild(ciz.domElement);
  const sahne = new THREE.Scene();
  sahne.background = new THREE.Color('#f4efe6');
  sahne.fog = new THREE.Fog('#f4efe6', 8, 22);
  const kamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);

  const geo = new THREE.PlaneGeometry(24, 24, 80, 80);
  geo.rotateX(-Math.PI / 2);
  const deniz = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#6a9bcc', flatShading: true, roughness: 0.6 }));
  sahne.add(deniz);
  const gunes = new THREE.DirectionalLight('#fff1dc', 2.2);
  gunes.position.set(5, 8, 3);
  sahne.add(gunes, new THREE.HemisphereLight('#f4efe6', '#2a4f78', 0.9));

  const sar = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshStandardMaterial({ color: '#d97757', flatShading: true }));
  sahne.add(sar);

  const p = geo.attributes.position;
  function yukseklik(x, z, t) {
    return Math.sin(x * 0.5 + t) * 0.35 + Math.cos(z * 0.6 + t * 1.3) * 0.3 + Math.sin((x + z) * 0.9 + t * 2) * 0.12;
  }
  function boyut() { ciz.setSize(innerWidth, innerHeight); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
  addEventListener('resize', boyut); boyut();

  ciz.setAnimationLoop(ms => {
    const t = ms / 1000;
    for (let i = 0; i < p.count; i++) p.setY(i, yukseklik(p.getX(i), p.getZ(i), t));
    p.needsUpdate = true;
    geo.computeVertexNormals();
    sar.position.set(0, yukseklik(0, 0, t) + 0.45, 0);
    sar.rotation.set(t * 0.7, t, 0);
    kamera.position.set(Math.cos(t * 0.15) * 8, 3.2, Math.sin(t * 0.15) * 8);
    kamera.lookAt(0, 0, 0);
    ciz.render(sahne, kamera);
  });
</script>
</body>
</html>`
  });

  E({
    kat: "webgl", ad: "Fareyi izleyen küp ordusu",
    aciklama: "576 küp tek seferde çiziliyor (InstancedMesh), bu yüzden hızlı. Fare nereye giderse oradaki küpler yükselir ve renk değiştirir.",
    lib: "Three.js (CDN)",
    kod: K`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Küp ordusu</title>
<style> body { margin: 0; overflow: hidden; background: #efe8dc; } </style>
` + THREE_CDN + K`
</head>
<body>
<script>
  const ciz = new THREE.WebGLRenderer({ antialias: true });
  ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.appendChild(ciz.domElement);
  const sahne = new THREE.Scene();
  sahne.background = new THREE.Color('#efe8dc');
  const kamera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  kamera.position.set(0, 14, 14); kamera.lookAt(0, 0, 0);
  sahne.add(new THREE.HemisphereLight('#ffffff', '#a0988b', 1.2));
  const isik = new THREE.DirectionalLight('#ffffff', 1.6); isik.position.set(4, 10, 6); sahne.add(isik);

  const N = 24, ADET = N * N;
  const kupler = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1, 0.42), new THREE.MeshStandardMaterial({ roughness: 0.5 }), ADET);
  sahne.add(kupler);
  const kalip = new THREE.Object3D(), renk = new THREE.Color();
  const acik = new THREE.Color('#fbf8f2'), mavi = new THREE.Color('#356594'), kil = new THREE.Color('#d97757');

  const isin = new THREE.Raycaster(), fare = new THREE.Vector2(), zemin = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hedef = new THREE.Vector3(), nokta = new THREE.Vector3();
  let gercekFare = false;
  addEventListener('pointermove', e => {
    gercekFare = true;
    fare.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    isin.setFromCamera(fare, kamera);
    isin.ray.intersectPlane(zemin, hedef);
  });
  function boyut() { ciz.setSize(innerWidth, innerHeight); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
  addEventListener('resize', boyut); boyut();

  ciz.setAnimationLoop(ms => {
    const t = ms / 1000;
    if (!gercekFare) hedef.set(Math.cos(t * 0.8) * 4, 0, Math.sin(t * 1.1) * 4);
    nokta.lerp(hedef, 0.1);
    let i = 0;
    for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
      const x = (a - N / 2 + 0.5) * 0.5, z = (b - N / 2 + 0.5) * 0.5;
      const d = Math.hypot(x - nokta.x, z - nokta.z);
      const boy = 0.2 + Math.max(0, 3 - d) * 1.1 + Math.sin(d * 2 - t * 3) * 0.08;
      kalip.position.set(x, boy / 2, z);
      kalip.scale.set(1, boy, 1);
      kalip.updateMatrix();
      kupler.setMatrixAt(i, kalip.matrix);
      const k = Math.min(1, boy / 3.5);
      renk.copy(acik).lerp(mavi, k);
      if (boy > 3) renk.lerp(kil, Math.min(1, (boy - 3) / 0.5));
      kupler.setColorAt(i, renk);
      i++;
    }
    kupler.instanceMatrix.needsUpdate = true;
    kupler.instanceColor.needsUpdate = true;
    ciz.render(sahne, kamera);
  });
</script>
</body>
</html>`
  });
})(function (o) { window.ORNEKLER.push(o); });
