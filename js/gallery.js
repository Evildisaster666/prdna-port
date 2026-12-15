/* Galeri kegiatan, sertifikat, dan lightbox. */
(function () {
  "use strict";

  document.addEventListener("site:ready", function () {
    var A = window.App, S = window.SITE, $ = A.$, $$ = A.$$, esc = A.esc;

    function shot(group, src, caption, ratio) {
      return '<button type="button" class="shot" data-lightbox="' + group + '" data-src="' + esc(A.safeUrl(src)) + '" data-caption="' + esc(caption) +
        '" aria-label="Perbesar: ' + esc(caption) + '"><img src="' + esc(A.safeUrl(src)) + '" alt="' + esc(caption) + '" width="800" height="' + ratio + '" loading="lazy" decoding="async"></button>';
    }

    var grid = $("#galleryGrid");
    if (grid) {
      grid.innerHTML = S.gallery.map(function (g) {
        return '<figure class="card photo reveal" data-cat="' + esc(g.category) + '">' + shot("gallery", g.image, g.caption, 500) +
          "<figcaption><strong>" + esc(g.category) + "</strong><span>" + esc(g.caption) + "</span>" +
          A.linkButton(g.link, "Dokumentasi lengkap", "Album lengkap untuk kegiatan ini belum ditautkan.", "text-link") + "</figcaption></figure>";
      }).join("");

      var cats = ["Semua", "Teaching Activities", "Student Projects", "Industry Collaboration", "School Activities", "Training and Workshop", "Professional Development"];
      S.gallery.forEach(function (g) { if (cats.indexOf(g.category) < 0) cats.push(g.category); });
      var bar = $("#galleryFilters");
      bar.innerHTML = cats.map(function (c, i) {
        return '<button type="button" class="chip" data-gfilter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
      }).join("");
      bar.addEventListener("click", function (e) {
        var b = e.target.closest("[data-gfilter]");
        if (!b) return;
        var f = b.getAttribute("data-gfilter"), shown = 0;
        $$(".chip", bar).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
        $$(".photo", grid).forEach(function (fig) {
          var on = f === "Semua" || fig.getAttribute("data-cat") === f;
          fig.hidden = !on;
          fig.classList.remove("pending");
          if (on) shown++;
        });
        $("#galleryCount").textContent = shown ? shown + " dokumentasi ditampilkan" : "Belum ada dokumentasi pada kategori ini.";
      });
      $("#galleryMore").innerHTML = A.linkButton(S.galleryFullLink, "Lihat dokumentasi lengkap", "Album dokumentasi lengkap belum ditautkan.", "btn ghost");
    }

    var certs = $("#certGrid");
    if (certs) {
      certs.innerHTML = S.certificates.map(function (c) {
        var label = c.type + ": " + c.name;
        return '<article class="card cert reveal">' + shot("cert", c.image, label, 566) +
          '<div class="card-body"><h3>' + esc(c.type) + "</h3><p>" + esc(c.name) + '</p><p class="meta"><span>' + esc(c.issuer) + "</span><span>" + esc(c.year) +
          '</span></p><button type="button" class="btn ghost small" data-zoom>Perbesar gambar</button></div></article>';
      }).join("");
      certs.addEventListener("click", function (e) {
        var z = e.target.closest("[data-zoom]");
        if (z) z.closest(".cert").querySelector(".shot").click();
      });
    }

    /* ---------- Lightbox ---------- */
    var box = $("#lightbox");
    if (!box) return;
    var pic = $("#lbImage"), cap = $("#lbCaption"), items = [], index = 0;

    function show(i) {
      index = (i + items.length) % items.length;
      var el = items[index];
      pic.src = el.getAttribute("data-src");
      pic.alt = el.getAttribute("data-caption");
      cap.textContent = el.getAttribute("data-caption") + " (" + (index + 1) + "/" + items.length + ")";
      $("#lbPrev").hidden = $("#lbNext").hidden = items.length < 2;
    }
    document.addEventListener("click", function (e) {
      var s = e.target.closest("[data-lightbox]");
      if (!s) return;
      items = $$('[data-lightbox="' + s.getAttribute("data-lightbox") + '"]').filter(function (el) { return !el.closest("[hidden]"); });
      show(items.indexOf(s));
      A.openDialog(box);
    });
    $("#lbPrev").addEventListener("click", function () { show(index - 1); });
    $("#lbNext").addEventListener("click", function () { show(index + 1); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    var startX = null;
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50 && items.length > 1) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  });
})();
