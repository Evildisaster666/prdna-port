/* Logika umum: render konten dari config, navigasi, tema, animasi, formulir. */
(function () {
  "use strict";

  var S = window.SITE;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  // Amankan teks dari config sebelum dimasukkan ke HTML.
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Hanya izinkan tautan http(s), mailto, atau path relatif.
  function safeUrl(u) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:)/i.test(u)) return u;
    return /^[a-z][a-z0-9+.-]*:/i.test(u) ? "" : u;
  }

  /* ---------- Toast & dialog ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    // Dialog modal berada di lapisan teratas, jadi toast harus ikut masuk ke dalamnya.
    (document.querySelector("dialog[open]") || document.body).appendChild(t);
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 5000);
  }
  function openDialog(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  function closeDialog(d) {
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
  }

  /* Tombol tautan: bila tautan kosong, tampilkan penjelasan, bukan tombol mati. */
  function linkButton(url, label, emptyMsg, cls) {
    var u = safeUrl(url);
    if (u) return '<a class="' + cls + '" href="' + esc(u) + '" target="_blank" rel="noopener">' + label + "</a>";
    return '<button type="button" class="' + cls + '" data-empty="' + esc(emptyMsg) + '">' + label + "</button>";
  }

  window.App = { $: $, $$: $$, esc: esc, safeUrl: safeUrl, toast: toast, openDialog: openDialog,
    closeDialog: closeDialog, linkButton: linkButton, reduceMotion: reduceMotion };

  // Pasang tema tersimpan secepat mungkin.
  try { if (localStorage.getItem("hap-theme") === "light") root.setAttribute("data-theme", "light"); } catch (e) {}

  /* ---------- Loader ---------- */
  function hideLoader() { var l = $("#loader"); if (l) l.classList.add("done"); }

  /* ---------- Data config ke HTML ---------- */
  function bindText() {
    var P = S.profile;
    $$("[data-bind]").forEach(function (el) {
      var v = el.getAttribute("data-bind").split(".").reduce(function (o, k) { return o && o[k]; }, S);
      if (typeof v === "string" && v) el.textContent = v;
    });
    $$("[data-photo]").forEach(function (img) {
      var fallback = "assets/images/profile/foto-profil.svg";
      img.onerror = function () { img.onerror = null; img.src = fallback; };
      img.src = safeUrl(P.photo) || fallback;
      img.alt = "Foto profil " + P.name;
    });
  }

  function renderAbout() {
    var box = $("#aboutText");
    if (!box) return;
    var P = S.profile;
    box.innerHTML = P.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var facts = [["Nama lengkap", P.name], ["Profesi", P.profession], ["Instansi", P.school],
      ["Bidang keahlian", P.fields], ["Fokus pembelajaran", P.learningFocus], ["Minat teknologi", P.interests]];
    $("#aboutFacts").innerHTML = facts.map(function (f) {
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("");
    [["#eduList", P.education, "Riwayat pendidikan belum diisi."],
     ["#expList", P.experience, "Pengalaman kerja belum diisi."]].forEach(function (x) {
      $(x[0]).innerHTML = (x[1] && x[1].length)
        ? x[1].map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("")
        : '<li class="muted">' + x[2] + "</li>";
    });
  }

  function renderExpertise() {
    var box = $("#expertiseGrid");
    if (!box) return;
    box.innerHTML = S.expertise.map(function (g) {
      return '<article class="card skill reveal"><header><span class="badge">' + window.icon(g.icon) + "</span><h3>" + esc(g.title) +
        "</h3></header><p>" + esc(g.summary) + "</p><ul>" + g.items.map(function (i) {
          return "<li>" + window.icon(i[1]) + "<span>" + esc(i[0]) + "</span></li>";
        }).join("") + "</ul></article>";
    }).join("");
  }

  function renderTeaching() {
    var box = $("#teachingGrid");
    if (!box) return;
    box.innerHTML = S.teaching.map(function (t, i) {
      return '<button type="button" class="card teach reveal" data-teach="' + i + '" aria-haspopup="dialog">' +
        '<span class="badge">' + window.icon(t.icon) + "</span><h3>" + esc(t.title) + "</h3><p>" + esc(t.summary) +
        "</p><ul>" + t.items.map(function (x) { return "<li>" + esc(x.name) + "</li>"; }).join("") +
        '</ul><span class="more">Lihat detail</span></button>';
    }).join("");
    box.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-teach]");
      if (!btn) return;
      var t = S.teaching[+btn.getAttribute("data-teach")];
      $("#infoTitle").textContent = t.title;
      $("#infoBody").innerHTML = "<p>" + esc(t.summary) + '</p><ul class="doclist">' + t.items.map(function (x) {
        return "<li><span>" + esc(x.name) + "</span>" +
          linkButton(x.link, "Buka", "Tautan untuk “" + x.name + "” belum ditambahkan.", "btn small ghost") + "</li>";
      }).join("") + "</ul>" +
        linkButton(t.link, "View Documentation", "Dokumentasi " + t.title + " belum ditautkan. Pemilik situs dapat mengisinya di js/config.js.", "btn primary");
      openDialog($("#infoDialog"));
    });
  }

  function renderContact() {
    var box = $("#contactList");
    if (!box) return;
    var C = S.contact;
    var wa = String(C.whatsapp || "").replace(/\D/g, "").replace(/^0/, "62");
    var list = [
      ["mail", "Email", C.email, C.email ? "mailto:" + C.email : ""],
      ["whatsapp", "WhatsApp", wa ? "+" + wa : "", wa ? "https://wa.me/" + wa + "?text=" + encodeURIComponent(C.waGreeting) : ""],
      ["instagram", "Instagram", C.instagram, C.instagram],
      ["facebook", "Facebook", C.facebook, C.facebook],
      ["linkedin", "LinkedIn", C.linkedin, C.linkedin],
      ["github", "GitHub", C.github, C.github]
    ];
    box.innerHTML = list.map(function (c) {
      var shown = c[2] ? String(c[2]).replace(/^https?:\/\/(www\.)?/, "") : "Belum ditambahkan";
      return "<li>" + linkButton(c[3], window.icon(c[0]) + "<span><strong>" + c[1] + "</strong><small>" + esc(shown) + "</small></span>",
        c[1] + " belum ditambahkan oleh pemilik situs.", "contact-item") + "</li>";
    }).join("");

    var form = $("#contactForm");
    var note = $("#formNote");
    var endpoint = /^https:\/\//.test(C.formspree) ? C.formspree : "";
    note.textContent = endpoint ? "Pesan dikirim melalui layanan Formspree."
      : wa ? "Tombol kirim akan membuka WhatsApp berisi pesan Anda. Tekan kirim di WhatsApp untuk mengirimnya."
      : C.email ? "Tombol kirim akan membuka aplikasi email Anda berisi pesan ini."
      : "Formulir belum terhubung ke layanan pengiriman, sehingga pesan belum dapat dikirim.";

    function compose() {
      var d = new FormData(form);
      return { subject: d.get("subject"), body: "Nama: " + d.get("name") + "\nEmail: " + d.get("email") +
        "\nSubjek: " + d.get("subject") + "\n\n" + d.get("message") };
    }
    function viaWhatsApp() {
      if (!wa) return toast("Nomor WhatsApp belum ditambahkan oleh pemilik situs.");
      window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(C.waGreeting + "\n\n" + compose().body), "_blank", "noopener");
    }

    $("#waSend").addEventListener("click", function () { if (form.reportValidity()) viaWhatsApp(); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (endpoint) {
        var btn = $("#sendBtn");
        btn.disabled = true; btn.textContent = "Mengirim…";
        fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("gagal");
            form.reset(); toast("Pesan terkirim. Terima kasih.");
          })
          .catch(function () { toast("Pesan gagal terkirim. Periksa koneksi atau gunakan WhatsApp."); })
          .then(function () { btn.disabled = false; btn.textContent = "Send Message"; });
      } else if (wa) {
        viaWhatsApp();
      } else if (C.email) {
        var m = compose();
        window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.body);
      } else {
        toast("Pesan belum terkirim: kontak pemilik situs belum dikonfigurasi.");
      }
    });
  }

  /* ---------- Guru mapel ---------- */
  function normWa(n) { return String(n || "").replace(/\D/g, "").replace(/^0/, "62"); }
  function renderTeachers() {
    var box = $("#teacherGrid");
    if (!box) return;
    var owner = S.contact || {};
    function info(t) {
      return { wa: normWa(t.useOwnerContact && !t.whatsapp ? owner.whatsapp : t.whatsapp),
               mail: (t.useOwnerContact && !t.email ? owner.email : t.email) || "" };
    }
    $("#teacherNote").textContent = S.teachersNote;
    box.innerHTML = S.teachers.map(function (t) {
      var i = info(t);
      return '<article class="card teacher reveal"><span class="badge">' + window.icon("users") + "</span><h3>" + esc(t.name) + "</h3><p>" + esc(t.subject) +
        '</p><div class="actions">' +
        linkButton(i.wa ? "https://wa.me/" + i.wa + "?text=" + encodeURIComponent("Halo " + t.name + ", saya siswa SMK Muhammadiyah 1 Wonosobo.") : "",
          window.icon("whatsapp") + "WhatsApp", "Nomor WhatsApp " + t.name + " belum ditambahkan.", "btn small ghost") +
        linkButton(i.mail ? "mailto:" + i.mail : "", window.icon("mail") + "Email", "Email " + t.name + " belum ditambahkan.", "btn small ghost") +
        "</div></article>";
    }).join("");

    var sel = $("#stTeacher");
    sel.innerHTML = S.teachers.map(function (t, k) {
      return '<option value="' + k + '">' + esc(t.name) + " (" + esc(t.subject) + ")</option>";
    }).join("");
    $("#stTopic").innerHTML = S.topics.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("");
    var form = $("#studentForm");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var t = S.teachers[+sel.value], i = info(t), d = new FormData(form);
      var body = "Halo " + t.name + ",\nNama: " + d.get("sname") + "\nKelas: " + d.get("sclass") + "\nTopik: " + d.get("topic") + "\n\n" + d.get("smsg");
      if (i.wa) window.open("https://wa.me/" + i.wa + "?text=" + encodeURIComponent(body), "_blank", "noopener");
      else if (i.mail) window.location.href = "mailto:" + i.mail + "?subject=" + encodeURIComponent(d.get("topic") + " - " + d.get("sname")) + "&body=" + encodeURIComponent(body);
      else toast("Kontak " + t.name + " belum ditambahkan. Silakan temui guru di sekolah.");
    });
  }

  function setupCv() {
    var cv = safeUrl(S.profile.cv);
    $$("[data-cv]").forEach(function (a) {
      if (cv) { a.href = cv; a.setAttribute("download", ""); }
      else a.addEventListener("click", function (e) { e.preventDefault(); toast("CV belum diunggah. Silakan cek kembali nanti."); });
    });
  }

  /* ---------- Navigasi ---------- */
  function setupNav() {
    var header = $("#header"), toggle = $("#navToggle"), menu = $("#navMenu");
    function setMenu(open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      toggle.innerHTML = window.icon(open ? "close" : "menu");
    }
    if (toggle) {
      setMenu(false);
      toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); }
      });
      document.addEventListener("click", function (e) {
        if (menu.classList.contains("open") && e.composedPath().indexOf(header) < 0) setMenu(false);
      });
    }

    var top = $("#toTop");
    var sections = $$("main section[data-nav]");
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY;
      header.classList.toggle("scrolled", y > 20);
      if (top) top.classList.toggle("show", y > 600);
      if (!sections.length) return;
      var current = sections[0].getAttribute("data-nav");
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s.getAttribute("data-nav");
      });
      if (window.innerHeight + y >= document.body.scrollHeight - 4) current = sections[sections.length - 1].getAttribute("data-nav");
      $$("#navMenu a").forEach(function (a) {
        var on = a.getAttribute("href") === "#" + current;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
    if (top) top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  function setupTheme() {
    var btn = $("#themeToggle");
    if (!btn) return;
    function paint() {
      var light = root.getAttribute("data-theme") === "light";
      btn.innerHTML = window.icon(light ? "moon" : "sun");
      btn.setAttribute("aria-label", light ? "Ganti ke tema gelap" : "Ganti ke tema terang");
    }
    btn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") !== "light";
      if (light) root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
      try { localStorage.setItem("hap-theme", light ? "light" : "dark"); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ---------- Animasi ---------- */
  function typing() {
    var el = $("#typing");
    if (!el || reduceMotion) return;
    var words = S.profile.heroRoles, w = 0, n = words[0].length, del = true;
    el.textContent = words[0];
    (function step() {
      var word = words[w];
      n += del ? -1 : 1;
      el.textContent = word.slice(0, n) || " ";
      var wait = del ? 40 : 75;
      if (!del && n === word.length) { del = true; wait = 1900; }
      else if (del && n === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(step, wait);
    })();
  }

  function reveal() {
    var els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { el.classList.add("pending"); io.observe(el); });
  }

  function cursor() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var c = document.createElement("div");
    c.className = "cursor";
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    document.addEventListener("pointermove", function (e) {
      c.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
      c.classList.add("on");
      c.classList.toggle("big", !!(e.target.closest && e.target.closest("a,button")));
    }, { passive: true });
    root.addEventListener("mouseleave", function () { c.classList.remove("on"); });
  }

  /* Latar topologi: node, tautan, dan paket data yang bergerak. */
  function topology() {
    var cv = $("#topology");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), nodes = [], packets = [], W = 0, H = 0, raf = 0, visible = true;
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(48, Math.round(W * H / 24000));
      nodes = [];
      for (var i = 0; i < count; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18 });
      packets = [];
    }
    function draw() {
      var light = root.getAttribute("data-theme") === "light";
      var line = light ? "37,99,235" : "0,245,255";
      ctx.clearRect(0, 0, W, H);
      var links = [];
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 150) {
            links.push([a, b]);
            ctx.strokeStyle = "rgba(" + line + "," + (0.2 * (1 - d / 150)) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(" + line + ",.55)";
        ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
      }
      if (links.length && packets.length < 6 && Math.random() < 0.03) {
        var l = links[Math.floor(Math.random() * links.length)];
        packets.push({ a: l[0], b: l[1], t: 0 });
      }
      ctx.fillStyle = "#FF00A8";
      packets = packets.filter(function (p) {
        p.t += 0.012;
        ctx.beginPath();
        ctx.arc(p.a.x + (p.b.x - p.a.x) * p.t, p.a.y + (p.b.y - p.a.y) * p.t, 2.2, 0, 7);
        ctx.fill();
        return p.t < 1;
      });
    }
    function loop() { draw(); raf = requestAnimationFrame(loop); }
    function run() {
      cancelAnimationFrame(raf);
      if (reduceMotion) draw(); else if (visible && !document.hidden) loop();
    }
    var lastW = window.innerWidth;
    window.addEventListener("resize", function () {
      // Abaikan perubahan tinggi akibat address bar ponsel.
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; size(); run(); }
    });
    document.addEventListener("visibilitychange", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; run(); }).observe(cv);
    size(); run();
  }

  /* ---------- Delegasi klik umum ---------- */
  document.addEventListener("click", function (e) {
    var empty = e.target.closest("[data-empty]");
    if (empty) toast(empty.getAttribute("data-empty"));
    var closer = e.target.closest("[data-close]");
    if (closer) closeDialog(closer.closest("dialog"));
    if (e.target.tagName === "DIALOG") closeDialog(e.target); // klik area gelap
  });

  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", window.icon(el.getAttribute("data-icon"))); });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    setupTheme();
    setupNav();
    if (!S) {
      hideLoader();
      var warn = document.createElement("p");
      warn.className = "config-error";
      warn.textContent = "js/config.js gagal dimuat. Biasanya karena ada koma atau tanda kutip yang hilang. Buka Console (F12) untuk melihat nomor barisnya.";
      document.body.prepend(warn);
      return;
    }
    bindText(); renderAbout(); renderExpertise(); renderTeaching(); renderContact(); renderTeachers(); setupCv();
    // projects.js dan gallery.js mendengarkan event ini.
    document.dispatchEvent(new CustomEvent("site:ready"));
    reveal(); typing(); topology(); cursor();
    hideLoader();
    // Konten dirender lewat JS, jadi lompatan ke #bagian perlu diulang.
    if (location.hash.length > 1) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "auto" });
    }
  });
})();
