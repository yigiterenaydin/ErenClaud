/* Eren modu: tema düğmesi, XP / seviye, konfeti. Renkler CSS değişkenlerinden okunur. */
(function () {
  var kok = document.documentElement;
  var modDugme = document.getElementById("mod-dugme");
  function modYaz() { modDugme.textContent = kok.dataset.mod === "eren" ? "🧘 Sakin mod" : "🔥 Eren modu"; }
  modDugme.addEventListener("click", function () {
    var yeni = kok.dataset.mod === "eren" ? "claude" : "eren";
    kok.dataset.mod = yeni;
    document.getElementById("tema").href = "css/tema-" + yeni + ".css";
    try { localStorage.setItem("vitrin-mod", yeni); } catch (e) {}
    modYaz();
    if (yeni === "eren") setTimeout(function () { konfeti(innerWidth - 80, 30, 70); }, 120);
  });
  modYaz();

  // ---------- XP ----------
  var SEVIYELER = ["Çaylak", "Kodcu", "Animatör", "Büyücü", "Efsane", "Claude'un kankası"];
  var HER_SEVIYE = 50, PUAN = 10;
  var kopyalananlar = {};
  try { kopyalananlar = JSON.parse(localStorage.getItem("vitrin-xp") || "{}"); } catch (e) {}
  function xp() { return Object.keys(kopyalananlar).length * PUAN; }
  function seviye(p) { return Math.min(SEVIYELER.length - 1, Math.floor(p / HER_SEVIYE)); }
  function xpYaz() {
    var p = xp(), s = seviye(p);
    document.getElementById("xp-seviye").textContent = "Sv " + (s + 1) + " · " + SEVIYELER[s];
    document.getElementById("xp-sayi").textContent = p + " XP";
    var dolu = s === SEVIYELER.length - 1 ? 100 : (p % HER_SEVIYE) / HER_SEVIYE * 100;
    document.getElementById("xp-bar").style.width = dolu + "%";
  }
  xpYaz();

  document.addEventListener("kopyalandi", function (e) {
    if (kok.dataset.mod !== "eren") return;
    var dugme = e.detail, r = dugme.getBoundingClientRect();
    var kart = dugme.closest(".kart");
    var ad = kart ? kart.querySelector("h3").textContent : document.getElementById("buyuk-baslik").textContent;
    konfeti(r.left + r.width / 2, r.top + r.height / 2, 40);
    if (kopyalananlar[ad]) { ucanYazi(r, "zaten aldın 😉"); return; }
    var eski = seviye(xp());
    kopyalananlar[ad] = 1;
    try { localStorage.setItem("vitrin-xp", JSON.stringify(kopyalananlar)); } catch (e2) {}
    ucanYazi(r, "+" + PUAN + " XP");
    xpYaz();
    var xpKutu = document.getElementById("xp");
    xpKutu.classList.remove("salla"); void xpKutu.offsetWidth; xpKutu.classList.add("salla");
    var yeni = seviye(xp());
    if (yeni > eski) duyuru("SEVİYE ATLADIN! 🎉", "Artık: " + SEVIYELER[yeni]);
    else if (Object.keys(kopyalananlar).length === window.ORNEKLER.length) duyuru("HEPSİNİ TOPLADIN! 🏆", "Gerçek bir kod avcısısın");
  });

  function ucanYazi(r, metin) {
    var y = document.createElement("div");
    y.className = "xp-yazi"; y.textContent = metin;
    y.style.left = r.left + r.width / 2 + "px"; y.style.top = r.top - 10 + "px";
    document.body.appendChild(y);
    setTimeout(function () { y.remove(); }, 1200);
  }
  function duyuru(baslik, alt) {
    var d = document.createElement("div");
    d.className = "duyuru"; d.textContent = baslik;
    var s = document.createElement("small"); s.textContent = alt; d.appendChild(s);
    document.body.appendChild(d);
    konfeti(innerWidth / 2, innerHeight * 0.4, 160);
    setTimeout(function () { d.remove(); }, 2300);
  }

  // ---------- Konfeti ----------
  var tuval = null, ctx, parcalar = [], calisiyor = false;
  function renkler() {
    var st = getComputedStyle(kok);
    return ["--pop-lime", "--pop-pink", "--pop-orange", "--pop-blue", "--pop-yellow", "--pop-mint"]
      .map(function (v) { return st.getPropertyValue(v).trim(); }).filter(Boolean);
  }
  function konfeti(x, y, adet) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!tuval) {
      tuval = document.createElement("canvas"); tuval.className = "konfeti";
      document.body.appendChild(tuval); ctx = tuval.getContext("2d");
    }
    tuval.width = innerWidth; tuval.height = innerHeight;
    var rk = renkler();
    for (var i = 0; i < adet; i++) {
      var a = Math.random() * Math.PI * 2, h = 3 + Math.random() * 7;
      parcalar.push({ x: x, y: y, vx: Math.cos(a) * h, vy: Math.sin(a) * h - 4, d: Math.random() * 6, dv: (Math.random() - .5) * .4,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, r: rk[i % rk.length], o: 1 });
    }
    if (!calisiyor) { calisiyor = true; requestAnimationFrame(ciz); }
  }
  function ciz() {
    ctx.clearRect(0, 0, tuval.width, tuval.height);
    parcalar = parcalar.filter(function (p) { return p.o > 0 && p.y < tuval.height + 20; });
    parcalar.forEach(function (p) {
      p.vy += .25; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.d += p.dv; p.o -= .008;
      ctx.save(); ctx.globalAlpha = Math.max(0, p.o); ctx.translate(p.x, p.y); ctx.rotate(p.d);
      ctx.fillStyle = p.r; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.d * 2)) + 1);
      ctx.restore();
    });
    if (parcalar.length) requestAnimationFrame(ciz);
    else { calisiyor = false; ctx.clearRect(0, 0, tuval.width, tuval.height); }
  }
})();
