/* BA4KZG · 简约版交互：大图灯箱 + 目录高亮 */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------ lightbox */
  var lightbox = $("#lightbox");
  var img = $("#lightboxImg");
  var caption = $("#lightboxCaption");
  var closeBtn = $("#lightboxClose");
  var lastFocus = null;

  function open(href, text, alt) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    img.src = href;
    img.alt = alt || text || "大图";
    caption.textContent = text || "";
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add("is-open"); });
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () { lightbox.hidden = true; img.src = ""; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$("[data-lightbox]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var inner = $("img", link);
      open(link.getAttribute("href"),
           link.getAttribute("data-caption") || (inner ? inner.alt : ""),
           inner ? inner.alt : "");
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  /* -------------------------------------------------------------- toast */
  var toastEl = $("#toast");
  var timer = null;
  window.__toast = function (message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2000);
  };

  /* --------------------------------------------------------- article toc */
  var links = $$(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-12% 0px -70% 0px" });
    $$(".article__body h2[id]").forEach(function (h) { io.observe(h); });
  }
})();
