/* ==========================================================================
   Main script — renders content from config.js, gallery, lightbox, header.
   You normally don't need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  // Categories without photos are hidden everywhere until images are added.
  SITE.categories = (SITE.categories || []).filter(function (c) {
    if (!c.images || !c.images.length) return false;
    if (!c.cover) c.cover = c.images[0];
    return true;
  });
  // A photo reused as a cover or in the home selection takes the description
  // written for it in its gallery, so swapping only "src" keeps the alt correct.
  var galleryAlt = {};
  SITE.categories.forEach(function (c) {
    c.images.forEach(function (im) { if (im.alt) galleryAlt[im.src] = im.alt; });
  });
  function withGalleryAlt(im) {
    return im && galleryAlt[im.src] ? { src: im.src, alt: galleryAlt[im.src], caption: im.caption, focus: im.focus } : im;
  }
  SITE.categories.forEach(function (c) { c.cover = withGalleryAlt(c.cover); });
  SITE.selected = (SITE.selected || []).map(withGalleryAlt);
  var body = document.body;
  // Relative path back to the site root ("" on index.html, "../" inside /pages)
  var ROOT = body.getAttribute("data-root") || "";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helpers ---------- */
  function url(path) { return /^(https?:)?\/\//.test(path) ? path : ROOT + path; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function category(id) {
    return (SITE.categories || []).filter(function (c) { return c.id === id; })[0];
  }
  // Image sizes and thumbnail widths, written by scripts/preparar-fotos.js
  var FOTOS = window.FOTOS || { widths: [], sizes: {} };
  // Gallery columns: 3 on desktop, 2 on tablets, 1 on phones (see .gallery in style.css)
  var GALLERY_SIZES = "(max-width: 575.98px) 100vw, (max-width: 991.98px) 50vw, 33vw";
  // "thumbs/x-600.jpg 600w, thumbs/x-1100.jpg 1100w, x.jpg 1600w", or "" when there are no thumbnails
  function srcset(src) {
    var dims = FOTOS.sizes[src];
    if (!dims) return "";
    var base = src.replace(/([^/]+)\.jpe?g$/i, "thumbs/$1-");
    var set = FOTOS.widths.filter(function (w) { return w < dims[0]; })
      .map(function (w) { return url(base + w + ".jpg") + " " + w + "w"; });
    return set.length ? set.concat(url(src) + " " + dims[0] + "w").join(", ") : "";
  }
  function img(image, cls, eager, sizes) {
    var dims = FOTOS.sizes[image.src], extra = "";
    if (dims) {
      // width/height reserve the photo's space, so lazy loading only fetches what is near the screen
      extra = ' width="' + dims[0] + '" height="' + dims[1] + '"';
      var set = srcset(image.src);
      if (set) extra += ' srcset="' + esc(set) + '" sizes="' + (sizes || "100vw") + '"';
    }
    return '<img src="' + esc(url(image.src)) + '" alt="' + esc(image.alt) + '"' + extra +
      (cls ? ' class="' + cls + '"' : "") +
      (eager === "high" ? ' fetchpriority="high"' : eager ? "" : ' loading="lazy"') + ' decoding="async">';
  }

  // On a gallery page, WhatsApp opens with that category's own message (config.js → whatsappMessage)
  var pageCat = category(body.getAttribute("data-category"));
  var waMessage = (pageCat && pageCat.whatsappMessage) || SITE.whatsappMessage;

  // Links built from config.js. An empty value hides every link that uses it.
  var links = {
    email: SITE.email ? "mailto:" + SITE.email : "",
    instagram: SITE.instagram ? "https://www.instagram.com/" + SITE.instagram + "/" : "",
    whatsapp: SITE.whatsapp
      ? "https://wa.me/" + SITE.whatsapp + (waMessage ? "?text=" + encodeURIComponent(waMessage) : "")
      : "",
    phone: SITE.whatsapp ? "tel:+" + SITE.whatsapp : "",
    maps: SITE.address
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.address + ", " + (SITE.city || ""))
      : ""
  };

  /* ---------- Floating WhatsApp button (every page) ---------- */
  if (links.whatsapp) {
    var fab = document.createElement("a");
    fab.className = "wa-fab";
    fab.setAttribute("data-link", "whatsapp");
    fab.setAttribute("aria-label", "Escríbeme por WhatsApp");
    fab.title = "Escríbeme por WhatsApp";
    fab.innerHTML = '<i class="bi bi-whatsapp" aria-hidden="true"></i>';
    document.body.appendChild(fab);
    // Hide the floating button while a page's own WhatsApp button is on screen (e.g. the home hero)
    var inline = $$(".btn-wa");
    if (inline.length && "IntersectionObserver" in window) {
      var seen = new Set();
      var waIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
        fab.classList.toggle("is-hidden", seen.size > 0);
      });
      inline.forEach(function (el) { waIO.observe(el); });
    }
  }

  /* ---------- Fill text & links from config ---------- */
  $$("[data-site]").forEach(function (el) {
    var value = SITE[el.getAttribute("data-site")];
    if (value) el.textContent = value;
  });
  $$("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    if (!links[key]) { el.hidden = true; return; }
    el.href = links[key];
    if (key !== "email" && key !== "phone") { el.target = "_blank"; el.rel = "noopener"; }
  });
  // Hide whole rows whose value is empty in config.js (e.g. email, availability)
  $$("[data-hide-if-empty]").forEach(function (el) {
    if (!SITE[el.getAttribute("data-hide-if-empty")]) el.hidden = true;
  });
  $$("[data-handle]").forEach(function (el) { if (SITE.instagram) el.textContent = "@" + SITE.instagram; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if (SITE.name) {
    document.title = document.title.replace("Isaias Carrera Ventura", SITE.name);
  }

  /* ---------- Work process ---------- */
  $$("[data-process]").forEach(function (el) {
    el.innerHTML = (SITE.process || []).map(function (step, i) {
      return '<li class="step reveal"><span class="index">' + pad(i + 1) + "</span>" +
        "<h3>" + esc(step.title) + "</h3><p>" + esc(step.text) + "</p></li>";
    }).join("");
  });

  /* ---------- Reviews (home) ---------- */
  var reviews = SITE.reviews || {};
  $$("[data-reviews]").forEach(function (el) {
    var items = reviews.items || [];
    if (!items.length) { var sec = el.closest("section"); if (sec) sec.hidden = true; return; }
    el.innerHTML = items.map(function (r, i) {
      return '<figure class="review" aria-label="' + (i + 1) + " de " + items.length + '"><blockquote><p>' + esc(r.text) + "</p></blockquote>" +
        '<figcaption class="eyebrow">' + esc(r.name) + "</figcaption></figure>";
    }).join("");

    // Carousel: native horizontal scroll with snap; buttons move one slide
    var root = el.closest("[data-reviews-carousel]");
    if (!root) return;
    var prev = $("[data-reviews-prev]", root), next = $("[data-reviews-next]", root), count = $("[data-reviews-count]", root);
    var idx = 0, target = null;
    var update = function () {
      if (count) count.textContent = pad(idx + 1) + " / " + pad(items.length);
      if (prev) prev.disabled = idx <= 0;
      if (next) next.disabled = idx >= items.length - 1;
    };
    var go = function (dir) {
      idx = Math.max(0, Math.min(items.length - 1, idx + dir));
      target = idx;   // while our own scroll runs, the counter keeps this value
      update();
      el.scrollTo({ left: idx * el.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    };
    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    });
    // When any scroll finishes (buttons, swipe, trackpad), read the slide from the position
    var settle = function () {
      var at = Math.round(el.scrollLeft / el.clientWidth);
      if (target !== null && at !== target) {   // an interrupted animation: finish it
        el.scrollTo({ left: target * el.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      target = null; idx = at; update();
    };
    if ("onscrollend" in window) {
      el.addEventListener("scrollend", settle);
    } else {
      var t;
      el.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(settle, 150); }, { passive: true });
    }
    window.addEventListener("resize", function () { el.scrollLeft = idx * el.clientWidth; });
    update();
  });
  $$("[data-reviews-summary]").forEach(function (el) {
    if (!reviews.rating || !reviews.url) { el.hidden = true; return; }
    el.href = reviews.url;
    el.innerHTML = esc(reviews.rating) + " ★ · " + esc(reviews.count) + ' reseñas en Google <span aria-hidden="true">→</span>';
  });

  /* ---------- Header: solid background after scrolling ---------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Home hero: three large photos, each opening its gallery ---------- */
  var hero = $("[data-hero]");
  if (hero && SITE.hero && SITE.hero.length) {
    hero.innerHTML = SITE.hero.map(withGalleryAlt).map(function (im, i) {
      var page = SITE.hero[i].page, label = SITE.hero[i].label || "";
      return '<a class="hero__frame" href="' + esc(url(page)) + '" style="--i:' + i + '">' +
        '<span class="hero__media">' +
        img(im, "hero__img", i === 0 ? "high" : true, "(max-width: 767.98px) 80vw, 33vw") + "</span>" +
        '<span class="hero__label">' + esc(label) + ' <span aria-hidden="true">→</span></span></a>';
    }).join("");
    // Each frame opens once its photo has loaded, so the reveal never shows an empty box
    $$(".hero__frame", hero).forEach(function (frame) {
      var im = $("img", frame);
      var open = function () { frame.classList.add("is-in"); };
      if (im.complete) open(); else { im.addEventListener("load", open); im.addEventListener("error", open); }
    });
  }

  /* ---------- Selected frames (home) ---------- */
  var selected = $("[data-selected]");
  if (selected && SITE.selected) {
    renderGallery(selected, SITE.selected, "selected");
  }

  /* ---------- Portfolio index ---------- */
  // Used on the Portfolio page and on the home page ("Galerías").
  var index = $("[data-category-index]");
  if (index) {
    var titleTag = index.getAttribute("data-heading") === "h3" ? "h3" : "h2";
    index.innerHTML = (SITE.categories || []).map(function (c, i) {
      return '<article class="project reveal">' +
        '<a class="project__media" href="' + esc(url(c.page)) + '" tabindex="-1" aria-hidden="true">' + img(c.cover, null, false, "(max-width: 991.98px) 100vw, 58vw") + "</a>" +
        '<div class="project__text">' +
        '<span class="index">' + pad(i + 1) + " / " + pad(SITE.categories.length) + "</span>" +
        '<' + titleTag + ' class="project__title"><a href="' + esc(url(c.page)) + '">' + esc(c.title) + "</a></" + titleTag + ">" +
        '<p class="project__desc">' + esc(c.description) + "</p>" +
        '<a class="link-arrow" href="' + esc(url(c.page)) + '">Ver galería <span aria-hidden="true">→</span></a>' +
        "</div></article>";
    }).join("");
  }

  // "Historias en tres capítulos": the number follows how many categories have photos
  $$("[data-cat-total]").forEach(function (el) {
    var words = ["", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];
    var n = (SITE.categories || []).length;
    if (words[n]) el.textContent = words[n];
  });

  /* ---------- Category navigation ---------- */
  var activeId = body.getAttribute("data-category");
  $$("[data-category-nav]").forEach(function (nav) {
    nav.innerHTML = (SITE.categories || []).map(function (c) {
      var current = c.id === activeId;
      return '<a href="' + esc(url(c.page)) + '"' + (current ? ' aria-current="page"' : "") + ">" + esc(c.title) + "</a>";
    }).join("");
  });

  /* ---------- Category page ---------- */
  if (activeId) {
    var cat = category(activeId);
    if (cat) {
      var list = SITE.categories;
      var pos = list.indexOf(cat);
      var next = list[(pos + 1) % list.length];
      $$("[data-cat-title]").forEach(function (el) { el.textContent = cat.title; });
      $$("[data-cat-desc]").forEach(function (el) { el.textContent = cat.description; });
      $$("[data-cat-count]").forEach(function (el) { el.textContent = cat.images.length + " fotografías"; });
      $$("[data-cat-cta]").forEach(function (el) {
        if (!cat.cta || !links.whatsapp) return;
        $("[data-cat-cta-title]", el).textContent = cat.cta;
        el.hidden = false;
      });
      var gallery = $("[data-gallery]");
      if (gallery) renderGallery(gallery, cat.images, cat.id);
      var nextLink = $("[data-next]");
      if (nextLink && next) {
        nextLink.href = url(next.page);
        $("[data-next-title]", nextLink).textContent = next.title;
      }
    }
  }

  /* ---------- About images ---------- */
  $$("[data-about-image]").forEach(function (el) {
    var key = el.getAttribute("data-about-image");
    if (SITE.about && SITE.about[key]) el.innerHTML = img(SITE.about[key], null, false, "(max-width: 991.98px) 100vw, 50vw");
  });

  /* ---------- Gallery ---------- */
  function renderGallery(container, images, group) {
    var sizes = container.classList.contains("gallery--selected")
      ? "(max-width: 991.98px) 50vw, 33vw" : GALLERY_SIZES;
    container.innerHTML = images.map(function (im, i) {
      return '<figure class="gallery__item reveal">' +
        '<button type="button" class="gallery__btn" data-lightbox="' + esc(group) + '" data-index="' + i + '" ' +
        'aria-label="Abrir imagen ' + (i + 1) + ": " + esc(im.alt) + '">' + img(im, null, false, sizes) + "</button>" +
        (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") +
        "</figure>";
    }).join("");
    container._images = images;
  }

  // Fade images in once loaded (avoids harsh pop-in)
  $$("img").forEach(function (el) {
    if (el.complete) return el.classList.add("is-loaded");
    el.addEventListener("load", function () { el.classList.add("is-loaded"); });
    el.addEventListener("error", function () {
      el.classList.add("is-loaded");
      var tile = el.closest(".gallery__item");
      if (tile) tile.hidden = true;
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = buildLightbox();
  var lbImages = [], lbIndex = 0, lastFocus = null;

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lightbox]");
    if (!btn) return;
    var container = btn.closest("[data-gallery], [data-selected]");
    if (!container || !container._images) return;
    lastFocus = btn;
    openLightbox(container._images, parseInt(btn.getAttribute("data-index"), 10));
  });

  function buildLightbox() {
    var el = document.createElement("div");
    el.className = "lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Visor de imágenes");
    el.hidden = true;
    el.innerHTML =
      '<div class="lightbox__top"><span class="lightbox__counter" aria-live="polite"></span>' +
      '<div class="lightbox__actions">' +
      (links.whatsapp ? '<a class="lightbox__quote" href="' + esc(links.whatsapp) + '" target="_blank" rel="noopener">Cotizar<span class="lightbox__long"> por WhatsApp</span> <span aria-hidden="true">→</span></a>' : "") +
      '<button type="button" class="lightbox__close" aria-label="Cerrar">Cerrar <span aria-hidden="true">✕</span></button></div></div>' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Imagen anterior"><span aria-hidden="true">←</span></button>' +
      '<figure class="lightbox__stage"><img alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Imagen siguiente"><span aria-hidden="true">→</span></button>';
    document.body.appendChild(el);

    $(".lightbox__close", el).addEventListener("click", closeLightbox);
    $(".lightbox__nav--prev", el).addEventListener("click", function () { show(lbIndex - 1); });
    $(".lightbox__nav--next", el).addEventListener("click", function () { show(lbIndex + 1); });
    el.addEventListener("click", function (e) {
      if (e.target === el || e.target.classList.contains("lightbox__stage")) closeLightbox();
    });

    // Swipe on touch devices
    var startX = null, startY = null;
    el.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(lbIndex + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLightbox();
      startX = null;
    });

    document.addEventListener("keydown", function (e) {
      if (el.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") show(lbIndex + 1);
      else if (e.key === "ArrowLeft") show(lbIndex - 1);
      else if (e.key === "Tab") trapFocus(e);
    });
    return el;
  }

  function trapFocus(e) {
    var focusable = $$("button, a[href]", lb).filter(function (b) { return b.offsetParent !== null; });
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openLightbox(images, i) {
    lbImages = images;
    lb.hidden = false;
    lb.classList.toggle("is-single", images.length < 2);
    document.documentElement.classList.add("no-scroll");
    show(i);
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    $(".lightbox__close", lb).focus();
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    document.documentElement.classList.remove("no-scroll");
    setTimeout(function () { lb.hidden = true; }, reduceMotion ? 0 : 300);
    if (lastFocus) lastFocus.focus();
  }

  function show(i) {
    var n = lbImages.length;
    lbIndex = (i + n) % n;
    var data = lbImages[lbIndex];
    var image = $(".lightbox__stage img", lb);
    image.classList.remove("is-loaded");
    image.onload = function () { image.classList.add("is-loaded"); };
    setSource(image, data.src);
    image.alt = data.alt || "";
    if (image.complete) image.classList.add("is-loaded");
    $(".lightbox__caption", lb).textContent = data.caption || "";
    $(".lightbox__counter", lb).textContent = pad(lbIndex + 1) + " / " + pad(n);
    fitImage();
    // Preload neighbours for instant navigation
    [lbIndex + 1, lbIndex - 1].forEach(function (k) {
      setSource(new Image(), lbImages[(k + n) % n].src);
    });
  }

  // Size the open photo to the largest box that fits the stage (minus the caption), keeping its
  // proportions. Done here, not left to the browser, because a srcset image's natural size comes
  // from "sizes", so it would never grow past that guess (phones in landscape, after rotating…).
  function fitImage() {
    if (lb.hidden || !lbImages.length) return;
    var image = $(".lightbox__stage img", lb);
    var dims = FOTOS.sizes[lbImages[lbIndex].src];
    if (!dims) { image.style.width = image.style.height = ""; return; }
    var stage = $(".lightbox__stage", lb), cs = getComputedStyle(stage);
    var caption = $(".lightbox__caption", lb);
    var w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - caption.offsetHeight;
    var scale = Math.min(w / dims[0], h / dims[1], 1);
    if (!(scale > 0)) return;
    image.style.width = Math.floor(dims[0] * scale) + "px";
    image.style.height = Math.floor(dims[1] * scale) + "px";
    if (image.srcset) image.sizes = Math.floor(dims[0] * scale) + "px";   // sharp after rotating too
  }
  var fitQueued = false;
  function queueFit() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(function () { fitQueued = false; fitImage(); });
  }
  window.addEventListener("resize", queueFit);
  window.addEventListener("orientationchange", queueFit);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", queueFit);

  // Give a lightbox image the thumbnail set; "sizes" only picks the file to download
  function setSource(image, src) {
    var dims = FOTOS.sizes[src], set = srcset(src);
    if (dims && set) {
      var shown = Math.min(window.innerWidth, window.innerHeight * dims[0] / dims[1]);
      image.sizes = Math.round(shown) + "px";
      image.srcset = set;
    } else {
      image.removeAttribute("srcset");
      image.removeAttribute("sizes");
    }
    image.src = url(src);
  }

  /* ---------- Contact form: sends to enviar.php without leaving the page ---------- */
  $$("[data-contact-form]").forEach(function (form) {
    var status = $("[data-form-status]", form), button = $("[data-submit]", form);
    var messages = {
      nombre: "Escribe tu nombre.",
      email: "Escribe un correo válido.",
      telefono: "Escribe un teléfono de 10 dígitos.",
      servicio: "Elige el tipo de servicio.",
      mensaje: "Cuéntame un poco más sobre tu evento o sesión."
    };
    function showStatus(text, isError) {
      status.textContent = text;
      status.classList.toggle("is-error", !!isError);
      status.hidden = false;
      status.focus({ preventScroll: true });
      status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
    function setError(name, text) {
      var field = form.elements[name], out = $('[data-error-for="' + name + '"]', form);
      if (!field || !out) return;
      out.textContent = text || "";
      field.closest(".field").classList.toggle("has-error", !!text);
      if (text) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", out.id || (out.id = "err-" + name)); }
      else field.removeAttribute("aria-invalid");
    }
    function check(name) {
      var f = form.elements[name], v = (f.value || "").trim(), bad = false;
      if (name === "telefono") { var d = v.replace(/\D/g, ""); bad = d.length < 10 || d.length > 15; }
      else if (name === "email") bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      else if (name === "nombre") bad = v.length < 2;
      else if (name === "mensaje") bad = v.length < 10;
      else if (name === "servicio") bad = !v;
      setError(name, bad ? messages[name] : "");
      return !bad;
    }
    // Errors appear after leaving a field, and clear as soon as it's fixed
    Object.keys(messages).forEach(function (name) {
      var f = form.elements[name];
      f.addEventListener("blur", function () { if (f.value) check(name); });
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("has-error")) check(name); });
      f.addEventListener("change", function () { if (f.closest(".field").classList.contains("has-error")) check(name); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(messages).forEach(function (name) { if (!check(name) && !firstBad) firstBad = form.elements[name]; });
      if (firstBad) { firstBad.focus(); return; }

      button.disabled = true;
      var label = button.textContent;
      button.textContent = "Enviando…";
      status.hidden = true;

      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) { return res.json().catch(function () { return { ok: false }; }); })
        .then(function (data) {
          if (data.ok) {
            form.classList.add("is-sent");
            showStatus(data.message || "Gracias, recibí tu mensaje y te contactaré pronto.");
            form.reset();
          } else {
            var errs = data.errors || {};
            Object.keys(errs).forEach(function (name) { setError(name, errs[name]); });
            showStatus(data.message || "No se pudo enviar el mensaje. Intenta de nuevo o escríbeme por WhatsApp.", true);
          }
        })
        .catch(function () {
          showStatus("No se pudo enviar el mensaje. Revisa tu conexión o escríbeme por WhatsApp.", true);
        })
        .then(function () { button.disabled = false; button.textContent = label; });
    });

    // Result after a submit without JavaScript (enviar.php redirects back here)
    var q = location.search;
    if (/[?&]enviado=1/.test(q)) { form.classList.add("is-sent"); showStatus("Gracias, recibí tu mensaje y te contactaré pronto."); }
    else if (/[?&]error=1/.test(q)) showStatus("No se pudo enviar el mensaje. Intenta de nuevo o escríbeme por WhatsApp.", true);
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
