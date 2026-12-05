/* Vitrin motoru: kartları çizer, önizlemeleri görünce açar, kopyalar, kayan çerçeveyi yönetir. */
(function () {
  var KATEGORILER = window.KATEGORILER;
  var ORNEKLER = window.ORNEKLER;
  var LIB = new URL("lib/", location.href).href;
  var CDN = {
    "https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js": LIB + "gsap.min.js",
    "https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js": LIB + "three.min.js"
  };
  window.__vitrinHatalari = [];
  window.addEventListener("message", function (e) {
    if (e.data && e.data.vitrinHata) window.__vitrinHatalari.push(e.data.vitrinHata);
  });

  // Önizleme belgesi: CDN adresleri yerel lib/ ile değişir, hata yakalayıcı eklenir.
  var HATA_YAKALA = "<script>window.addEventListener('error',function(e){var m=e.message||('yüklenemedi: '+((e.target&&(e.target.src||e.target.href))||''));parent.postMessage({vitrinHata:m},'*')},true);<\/script>";
  var HF_OYNAT = "<script>(function(){var k=document.getElementById('root');if(!k)return;var W=+k.dataset.width,H=+k.dataset.height;document.documentElement.style.background='transparent';document.body.style.cssText='margin:0;overflow:hidden;width:100vw;height:100vh;background:transparent';k.style.position='absolute';k.style.transformOrigin='0 0';function olc(){var s=Math.min(innerWidth/W,innerHeight/H);k.style.left=((innerWidth-W*s)/2)+'px';k.style.top=((innerHeight-H*s)/2)+'px';k.style.transform='scale('+s+')'}olc();addEventListener('resize',olc);var t=window.__timelines&&window.__timelines[k.dataset.compositionId];if(t){t.repeat(-1).repeatDelay(.5).play(0)}})();<\/script>";

  function onizlemeBelgesi(o) {
    var html = o.onizleme || o.kod;
    Object.keys(CDN).forEach(function (u) { html = html.split(u).join(CDN[u]); });
    html = html.replace(/<head>/i, "<head>" + HATA_YAKALA);
    if (o.tur === "hf") html = html.replace(/<\/body>/i, HF_OYNAT + "</body>");
    return html;
  }

  function kopyala(metin, dugme) {
    function oldu() {
      var eski = dugme.dataset.yazi || dugme.textContent;
      dugme.dataset.yazi = eski;
      dugme.textContent = "Kopyalandı ✓";
      dugme.classList.add("oldu");
      document.dispatchEvent(new CustomEvent("kopyalandi", { detail: dugme }));
      clearTimeout(dugme._z);
      dugme._z = setTimeout(function () { dugme.textContent = eski; dugme.classList.remove("oldu"); }, 1600);
    }
    function yedek() {
      var t = document.createElement("textarea");
      t.value = metin; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); oldu(); } catch (e) { dugme.textContent = "Kopyalanamadı"; }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(metin).then(oldu, yedek);
    } else yedek();
  }

  // ---------- Kayan çerçeve (GlowGrid'in düz JS hali) ----------
  function kayanCerceve(izgara) {
    var c = document.createElement("span");
    c.className = "kayan-cerceve"; c.setAttribute("aria-hidden", "true");
    izgara.prepend(c);
    var simdi = null, zaman, PAY = 12;
    function gizle() { clearTimeout(zaman); simdi = null; c.style.opacity = 0; c.classList.remove("kay"); }
    function goster(el, dokunma) {
      clearTimeout(zaman);
      if (simdi !== el) {
        c.classList.toggle("kay", !!simdi);
        simdi = el;
        c.style.left = el.offsetLeft - PAY + "px";
        c.style.top = el.offsetTop - PAY + "px";
        c.style.width = el.offsetWidth + PAY * 2 + "px";
        c.style.height = el.offsetHeight + PAY * 2 + "px";
        c.style.opacity = 1;
      }
      if (dokunma) zaman = setTimeout(gizle, 2800);
    }
    function kartOf(e) { var el = e.target.closest("[data-glow]"); return el && izgara.contains(el) ? el : null; }
    izgara.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var el = kartOf(e); if (el) goster(el, false); });
    izgara.addEventListener("pointerup", function (e) { if (e.pointerType === "mouse") return; var el = kartOf(e); if (el) goster(el, true); });
    izgara.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") gizle(); });
    window.addEventListener("resize", gizle);
    return gizle;
  }

  // ---------- Önizlemeler sadece görünürken çalışır ----------
  var HEPSI = location.hash === "#hepsi-yukle";   // deneme için: bütün önizlemeleri birden aç
  var kutular = [];
  function onizlemeAc(kutu) {
    if (kutu._iframe) return;
    var o = kutu._ornek, f = document.createElement("iframe");
    f.title = o.ad + " önizleme";
    f.srcdoc = onizlemeBelgesi(o);
    kutu.appendChild(f);
    kutu._iframe = f;
  }
  function onizlemeKapat(kutu) {
    if (HEPSI || !kutu._iframe) return;
    kutu._iframe.remove();
    kutu._iframe = null;
  }
  // Görünürlük kontrolü: hem IntersectionObserver hem kaydırma yedeği (bazı tarayıcılarda biri gecikebilir).
  function gorunurMu(kutu) {
    if (kutu.closest("[hidden]")) return false;
    var r = kutu.getBoundingClientRect(), pay = 300;
    return r.bottom > -pay && r.top < innerHeight + pay && r.height > 0;
  }
  function hepsiniDenetle() { kutular.forEach(function (k) { gorunurMu(k) ? onizlemeAc(k) : onizlemeKapat(k); }); }
  var bekleyen = false;
  function denetleSonra() { if (bekleyen) return; bekleyen = true; setTimeout(function () { bekleyen = false; hepsiniDenetle(); }, 120); }
  addEventListener("scroll", denetleSonra, { passive: true });
  addEventListener("resize", denetleSonra);
  var gozcu = "IntersectionObserver" in window ? new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) { g.isIntersecting ? onizlemeAc(g.target) : onizlemeKapat(g.target); });
  }, { rootMargin: "300px 0px" }) : null;

  // ---------- Sayfayı kur ----------
  var vitrin = document.getElementById("vitrin");
  var filtre = document.getElementById("filtre");
  var bolumler = {};
  var sayac = 0;

  function cip(id, ad, renk, say) {
    var b = document.createElement("button");
    b.className = "cip"; b.dataset.kat = id; b.setAttribute("aria-pressed", id === "hepsi" ? "true" : "false");
    if (renk) b.dataset.renk = renk;
    b.innerHTML = (renk ? '<span class="renk-nokta"></span>' : "") + ad + ' <span class="say">' + say + "</span>";
    b.addEventListener("click", function () {
      filtre.querySelectorAll(".cip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      Object.keys(bolumler).forEach(function (k) { bolumler[k].hidden = !(id === "hepsi" || id === k); });
      denetleSonra();
      window.scrollTo({ top: document.querySelector(".filtre").offsetTop, behavior: "smooth" });
    });
    filtre.appendChild(b);
  }
  cip("hepsi", "Hepsi", null, ORNEKLER.length);

  KATEGORILER.forEach(function (k, ki) {
    var liste = ORNEKLER.filter(function (o) { return o.kat === k.id; });
    cip(k.id, k.ad, k.renk, liste.length);
    var s = document.createElement("section");
    s.className = "kategori"; s.id = "kat-" + k.id; s.dataset.renk = k.renk;
    s.innerHTML =
      '<div class="kat-baslik"><span class="kat-no">' + String(ki + 1).padStart(2, "0") + "</span>" +
      '<div><span class="label-mono">' + k.arac + "</span><h2>" + k.ad + "</h2></div>" +
      "<p>" + k.not + "</p></div>";
    var iz = document.createElement("div");
    iz.className = "izgara";
    s.appendChild(iz);
    var gizle = kayanCerceve(iz);

    liste.forEach(function (o) {
      sayac++;
      var no = String(sayac).padStart(2, "0");
      var a = document.createElement("article");
      a.className = "kart"; a.setAttribute("data-glow", "");
      a.innerHTML =
        '<div class="onizleme"><button class="canli" title="Büyük aç">CANLI · büyüt ⤢</button><span class="bekle">yükleniyor…</span></div>' +
        '<div class="govde">' +
        '<div class="ust"><span class="label-mono etiket">' + k.ad + " · #" + no + "</span>" + (o.lib ? '<span class="lib">' + o.lib + "</span>" : "") + "</div>" +
        "<h3></h3><p></p>" +
        '<div class="dugmeler"><button class="btn-primary kopyala">Kodu kopyala</button><button class="btn-quiet goster">Kodu gör</button><button class="btn-quiet buyut">Büyüt</button></div>' +
        '<pre class="kod" hidden></pre></div>';
      a.querySelector("h3").textContent = o.ad;
      a.querySelector("p").textContent = o.aciklama;
      var pre = a.querySelector("pre");
      a.querySelector(".kopyala").addEventListener("click", function (e) { kopyala(o.kod, e.currentTarget); });
      a.querySelector(".goster").addEventListener("click", function (e) {
        if (!pre.textContent) pre.textContent = o.kod;
        pre.hidden = !pre.hidden;
        e.currentTarget.textContent = pre.hidden ? "Kodu gör" : "Kodu gizle";
        gizle();
      });
      a.querySelector(".buyut").addEventListener("click", function () { buyukAc(o); });
      var kutu = a.querySelector(".onizleme");
      kutu._ornek = o;
      a.querySelector(".canli").addEventListener("click", function () { buyukAc(o); });
      kutular.push(kutu);
      if (gozcu) gozcu.observe(kutu);
      iz.appendChild(a);
    });
    bolumler[k.id] = s;
    vitrin.appendChild(s);
  });

  // ---------- Büyük pencere ----------
  var dlg = document.getElementById("buyuk"), aktif = null;
  function buyukAc(o) {
    aktif = o;
    document.getElementById("buyuk-baslik").textContent = o.ad;
    document.getElementById("buyuk-kod").textContent = o.kod;
    document.getElementById("buyuk-iframe").srcdoc = onizlemeBelgesi(o);
    dlg.showModal();
  }
  document.getElementById("buyuk-kopyala").addEventListener("click", function (e) { if (aktif) kopyala(aktif.kod, e.currentTarget); });
  document.getElementById("buyuk-kapat").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("close", function () { document.getElementById("buyuk-iframe").srcdoc = ""; });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  // ---------- Sayılar ----------
  document.getElementById("sayilar").innerHTML =
    "<div><strong>" + ORNEKLER.length + '</strong><span class="label-mono">canlı örnek</span></div>' +
    "<div><strong>" + KATEGORILER.length + '</strong><span class="label-mono">araç / kategori</span></div>' +
    '<div><strong>0</strong><span class="label-mono">resim dosyası</span></div>';
  // ---------- Satırlar boş kalmasın: sütun sayısını kart sayısına göre seç ----------
  var EN_DAR = 330, ARA = 26;
  function izgaraDuzenle() {
    document.querySelectorAll(".izgara").forEach(function (iz) {
      var kartlar = iz.querySelectorAll(".kart"), n = kartlar.length;
      if (!n || !iz.clientWidth) return;
      var m = Math.max(1, Math.min(n, Math.floor((iz.clientWidth + ARA) / (EN_DAR + ARA))));
      var en = m, enBos = Infinity;
      for (var c = m; c >= Math.max(1, Math.ceil(m / 2)); c--) {
        var bos = (c - n % c) % c;
        if (bos < enBos) { enBos = bos; en = c; }
      }
      iz.style.gridTemplateColumns = "repeat(" + en + ", minmax(0, 1fr))";
      kartlar.forEach(function (k) { k.style.gridColumn = ""; });
      if (enBos) kartlar[n - 1].style.gridColumn = "span " + (enBos + 1);
    });
  }
  izgaraDuzenle();
  addEventListener("resize", izgaraDuzenle);
  filtre.addEventListener("click", function () { setTimeout(izgaraDuzenle, 0); });

  hepsiniDenetle();
  // Deneme için: index.html#ac-5 → 5. örneği büyük açar.
  var ac = /^#ac-(\d+)$/.exec(location.hash);
  if (ac && ORNEKLER[+ac[1] - 1]) buyukAc(ORNEKLER[+ac[1] - 1]);
  document.getElementById("term-satir").textContent = ORNEKLER.length + " örnek, " + KATEGORILER.length + " kategori yüklendi";
})();
