/* Kartu proyek, filter, halaman detail proyek (project.html) dan artikel (article.html). */
(function () {
  "use strict";

  var FILTERS = ["Networking", "Fiber Optic", "IoT", "Programming", "Educational Technology", "Electronics"];

  document.addEventListener("site:ready", function () {
    var A = window.App, S = window.SITE, $ = A.$, esc = A.esc;
    var param = new URLSearchParams(location.search).get("id");

    function img(src, alt, extra) {
      return '<img src="' + esc(A.safeUrl(src)) + '" alt="' + esc(alt) + '" width="800" height="500" loading="lazy" decoding="async"' + (extra || "") + ">";
    }
    function formatDate(d) {
      if (!d) return "Tanggal belum ditentukan";
      var dt = new Date(d + "T00:00:00");
      return isNaN(dt) ? d : dt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    }

    /* ---------- Daftar proyek + filter ---------- */
    var grid = $("#projectGrid");
    if (grid) {
      grid.innerHTML = S.projects.map(function (p) {
        return '<article class="card project reveal" data-cats="' + esc(p.categories.join("|")) + '">' +
          img(p.image, "Gambar proyek " + p.title) +
          '<div class="card-body"><ul class="tags">' + p.categories.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
          "</ul><h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + '</p><p class="status">' + esc(p.status) + "</p>" +
          '<a class="btn ghost small" href="project.html?id=' + encodeURIComponent(p.id) + '" aria-label="Detail proyek ' + esc(p.title) + '">Detail proyek</a></div></article>';
      }).join("");

      var bar = $("#projectFilters");
      bar.innerHTML = ["Semua"].concat(FILTERS).map(function (f, i) {
        return '<button type="button" class="chip" data-filter="' + esc(f) + '" aria-pressed="' + (i === 0) + '">' + esc(f) + "</button>";
      }).join("");
      bar.addEventListener("click", function (e) {
        var b = e.target.closest("[data-filter]");
        if (!b) return;
        var f = b.getAttribute("data-filter"), shown = 0;
        A.$$(".chip", bar).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
        A.$$(".project", grid).forEach(function (card) {
          var on = f === "Semua" || card.getAttribute("data-cats").split("|").indexOf(f) > -1;
          card.hidden = !on;
          card.classList.remove("pending");
          if (on) shown++;
        });
        $("#projectCount").textContent = shown ? shown + " proyek ditampilkan" : "Belum ada proyek pada kategori ini.";
      });
    }

    /* ---------- Daftar artikel ---------- */
    var arts = $("#articleGrid");
    if (arts) {
      $("#articleCats").innerHTML = S.articleCategories.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
      arts.innerHTML = S.articles.map(function (a) {
        return '<article class="card post reveal">' + img(a.thumbnail, "") + '<div class="card-body">' +
          (a.published ? "" : '<p class="flag">Contoh, belum diterbitkan</p>') +
          "<h3>" + esc(a.title) + '</h3><p class="meta"><span>' + esc(a.category) + "</span><span>" + esc(formatDate(a.date)) + "</span></p><p>" +
          esc(a.summary) + '</p><a class="btn ghost small" href="article.html?id=' + encodeURIComponent(a.id) + '" aria-label="Read more: ' + esc(a.title) + '">Read More</a></div></article>';
      }).join("") || "<p>Belum ada artikel.</p>";
    }

    function notFound(box, what, back) {
      box.innerHTML = "<h1>" + what + " tidak ditemukan</h1><p>Alamat yang Anda buka tidak cocok dengan data di situs ini.</p>" +
        '<p><a class="btn primary" href="index.html#' + back + '">Kembali ke beranda</a></p>';
    }

    /* ---------- Halaman detail proyek ---------- */
    var detail = $("#projectDetail");
    if (detail) {
      var i = S.projects.findIndex(function (p) { return p.id === param; });
      if (i < 0) return notFound(detail, "Proyek", "projects");
      var p = S.projects[i];
      document.title = p.title + " | " + S.profile.shortName;
      var empty = '<p class="muted">Bagian ini belum dilengkapi. Dokumentasi akan ditambahkan setelah dikonfirmasi.</p>';
      var text = function (v) { return v ? "<p>" + esc(v) + "</p>" : empty; };
      var list = function (v, tag) {
        return v && v.length ? "<" + tag + ">" + v.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + tag + ">" : empty;
      };
      var gallery = p.gallery && p.gallery.length ? p.gallery : [{ image: "assets/images/projects/dokumentasi.svg", caption: "Belum ada foto dokumentasi" }];
      var sections = [
        ["Project Overview", text(p.overview)], ["Background", text(p.background)],
        ["Objectives", list(p.objectives, "ul")], ["Components and Tools", list(p.components, "ul")],
        ["Technology Used", list(p.technology, "ul")], ["Working Principle", list(p.principle, "ol")],
        ["Implementation", text(p.implementation)],
        ["Documentation Gallery", '<div class="mini-gallery">' + gallery.map(function (g) {
          return '<button type="button" class="shot" data-lightbox="detail" data-src="' + esc(A.safeUrl(g.image)) + '" data-caption="' + esc(g.caption) + '">' +
            img(g.image, g.caption) + "</button>";
        }).join("") + "</div>"],
        ["Results and Evaluation", text(p.results)]
      ];
      var prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
      var next = S.projects[(i + 1) % S.projects.length];
      detail.innerHTML = '<a class="back" href="index.html#projects">Kembali ke daftar proyek</a><h1>' + esc(p.title) + "</h1>" +
        '<ul class="tags">' + p.categories.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
        '<p class="status">' + esc(p.status) + "</p>" + img(p.image, "Gambar proyek " + p.title, ' class="cover"') +
        sections.map(function (s) { return "<section><h2>" + s[0] + "</h2>" + s[1] + "</section>"; }).join("") +
        '<nav class="pager" aria-label="Proyek lain"><a class="btn ghost" href="project.html?id=' + encodeURIComponent(prev.id) + '">Sebelumnya: ' + esc(prev.title) + "</a>" +
        '<a class="btn ghost" href="project.html?id=' + encodeURIComponent(next.id) + '">Berikutnya: ' + esc(next.title) + "</a></nav>";
    }

    /* ---------- Halaman artikel ---------- */
    var page = $("#articleDetail");
    if (page) {
      var a = S.articles.find(function (x) { return x.id === param; });
      if (!a) return notFound(page, "Artikel", "articles");
      document.title = a.title + " | " + S.profile.shortName;
      page.innerHTML = '<a class="back" href="index.html#articles">Kembali ke daftar artikel</a>' +
        (a.published ? "" : '<p class="flag">Contoh, belum diterbitkan</p>') + "<h1>" + esc(a.title) + "</h1>" +
        '<p class="meta"><span>' + esc(a.category) + "</span><span>" + esc(formatDate(a.date)) + "</span></p>" +
        img(a.thumbnail, "", ' class="cover"') +
        a.content.map(function (t) {
          return t.indexOf("## ") === 0 ? "<h2>" + esc(t.slice(3)) + "</h2>" : "<p>" + esc(t) + "</p>";
        }).join("");
    }
  });
})();
