(function () {
  var lang = "ar";
  var btn = document.getElementById("langBtn");
  var grid = document.getElementById("filesGrid");
  var empty = document.getElementById("emptyBox");
  var page = document.body.dataset.page;

  var IMAGES = ["png", "jpg", "jpeg", "gif", "webp", "svg"];
  var BADGES = {
    pdf: "PDF", ppt: "PPT", pptx: "PPT", pps: "PPT", doc: "DOC", docx: "DOC",
    xls: "XLS", xlsx: "XLS", csv: "CSV", txt: "TXT", zip: "ZIP", rar: "ZIP",
    mp4: "MP4", mov: "MOV", mp3: "MP3", wav: "WAV"
  };

  /* حفظ النص العربي الأصلي لكل عنصر عنده data-en */
  var translatable = Array.prototype.slice.call(document.querySelectorAll("[data-en]"));
  translatable.forEach(function (el) { el.dataset.ar = el.innerHTML; });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pick(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] || v.ar || v.en || "";
  }
  function fileInfo(path) {
    var name = decodeURIComponent(path.split("/").pop());
    var ext = name.indexOf(".") > -1 ? name.split(".").pop().toLowerCase() : "";
    return { name: name, ext: ext, base: name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() };
  }

  function renderFiles() {
    if (!grid) return;
    var items = (window.SITE_FILES && window.SITE_FILES[page]) || [];
    grid.hidden = items.length === 0;
    if (empty) empty.hidden = items.length > 0;

    grid.innerHTML = items.map(function (it) {
      var local = !!it.file;
      var info = local ? fileInfo(it.file) : null;
      var url = local ? encodeURI(it.file) : it.href;
      var title = pick(it.title) || (info ? info.base : "");
      var desc = pick(it.desc);
      var openLabel = pick(it.label) || (lang === "en" ? "Open" : "فتح");
      var isImage = local && IMAGES.indexOf(info.ext) > -1;
      var badge = it.badge || (local ? (BADGES[info.ext] || info.ext.toUpperCase().slice(0, 4) || "FILE") : "LINK");

      var thumb = isImage
        ? '<img src="' + esc(url) + '" alt="' + esc(title) + '" loading="lazy">'
        : '<span class="file-badge">' + esc(badge) + "</span>";

      var actions = '<a class="file-btn primary" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(openLabel) + "</a>";
      if (local) {
        actions += '<a class="file-btn" href="' + esc(url) + '" download="' + esc(info.name) + '">' + (lang === "en" ? "Download" : "تنزيل") + "</a>";
      }

      return '<article class="file-card"><div class="file-thumb">' + thumb + '</div>' +
        '<div class="file-body"><h3>' + esc(title) + "</h3>" + (desc ? "<p>" + esc(desc) + "</p>" : "") + "</div>" +
        '<div class="file-actions">' + actions + "</div></article>";
    }).join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("en", lang === "en");
    translatable.forEach(function (el) {
      el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.ar;
    });
    btn.textContent = lang === "ar" ? "EN" : "عربي";
    var cta = document.querySelector(".small-cta");
    if (cta) cta.textContent = lang === "en" ? "Home page ↗" : "الصفحة الرئيسية ↗";
    renderFiles();
  }

  btn.addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    applyLang();
  });

  renderFiles();
})();
