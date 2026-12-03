/* ==========================================================================
   BA4KZG · 王景宇 — site behaviour
   Vanilla JS, no dependencies. Everything degrades gracefully.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------- clocks */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function utcString() {
    var d = new Date();
    return pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds());
  }

  var clockNodes = [$("#navClock"), $("#consoleClock"), $("#footClock")].filter(Boolean);
  var consoleClock = $("#consoleClock");

  function tick() {
    var t = utcString();
    clockNodes.forEach(function (el) {
      if (el === consoleClock) el.textContent = "UTC " + t;
      else el.textContent = t;
    });
  }
  if (clockNodes.length) {
    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------- nav */
  var nav = $("#nav");
  var navToggle = $("#navToggle");

  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    $$(".nav__link", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------- reveal */
  var reveals = $$("[data-reveal]");
  if (reveals.length) {
    if (!("IntersectionObserver" in window) || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealIO.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      reveals.forEach(function (el) { revealIO.observe(el); });
    }
  }

  /* --------------------------------------------------------------- toast */
  var toastEl = $("#toast");
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* ---------------------------------------------------------------- copy */
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy")).then(function () {
        toast("已复制：" + btn.getAttribute("data-copy"));
      }).catch(function () {
        toast("复制失败，请手动选择邮箱地址");
      });
    });
  });

  /* ------------------------------------------------------------- lightbox */
  var lightbox = $("#lightbox");
  var lightboxImg = $("#lightboxImg");
  var lightboxCaption = $("#lightboxCaption");
  var lightboxClose = $("#lightboxClose");
  var lastFocus = null;

  function openLightbox(href, caption, alt) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lightboxImg.src = href;
    lightboxImg.alt = alt || caption || "大图";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add("is-open"); });
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      lightbox.hidden = true;
      lightboxImg.src = "";
    }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$("[data-lightbox]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      var img = $("img", el);
      openLightbox(
        el.getAttribute("href"),
        el.getAttribute("data-caption") || (img ? img.alt : ""),
        img ? img.alt : ""
      );
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
      if (nav) nav.classList.remove("is-open");
    }
    if (event.key === "Tab" && lightbox && lightbox.classList.contains("is-open")) {
      // keep focus on the single interactive element inside the dialog
      event.preventDefault();
      if (lightboxClose) lightboxClose.focus();
    }
  });

  /* ------------------------------------------------------------ qsl flip */
  var flip = $("#qslFlip");
  if (flip) {
    var faceButtons = $$("[data-face]");
    var flipToggle = $("#flipToggle");

    var setFace = function (face) {
      flip.classList.toggle("is-flipped", face === "back");
      faceButtons.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-face") === face);
      });
    };

    faceButtons.forEach(function (btn) {
      btn.addEventListener("click", function () { setFace(btn.getAttribute("data-face")); });
    });

    if (flipToggle) {
      flipToggle.addEventListener("click", function () {
        setFace(flip.classList.contains("is-flipped") ? "front" : "back");
      });
    }

    flip.addEventListener("click", function () {
      setFace(flip.classList.contains("is-flipped") ? "front" : "back");
    });
    flip.setAttribute("role", "button");
    flip.setAttribute("tabindex", "0");
    flip.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setFace(flip.classList.contains("is-flipped") ? "front" : "back");
      }
    });
  }

  /* ------------------------------------------------------------ spectrum */
  var canvas = $("#spectrum");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = 0;
    var levels = null;
    var running = false;
    var rafId = null;
    var t0 = 0;

    var BINS = 72;

    function makeLevels() {
      levels = [];
      for (var i = 0; i < BINS; i++) levels.push(0.05);
    }
    makeLevels();

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      cssW = rect.width;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(128 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function target(i, time) {
      var x = i / (BINS - 1);
      // two signal peaks: 145.800-ish receiving station + a drifting station
      var peakA = 0.9;
      var peakB = 0.34 + Math.sin(time / 5200) * 0.06;
      var a = Math.exp(-Math.pow((x - peakA) / 0.035, 2)) * 0.92;
      var b = Math.exp(-Math.pow((x - peakB) / 0.06, 2)) * 0.45;
      var noise = (Math.random() - 0.5) * 0.14;
      return Math.max(0.04, Math.min(1, 0.12 + a + b + noise));
    }

    function draw(time) {
      var W = cssW;
      if (!W) return;
      var H = 128;
      ctx.clearRect(0, 0, W, H);

      // grid
      ctx.strokeStyle = "rgba(127,211,255,0.08)";
      ctx.lineWidth = 1;
      for (var g = 1; g < 8; g++) {
        var gx = Math.round((W / 8) * g) + 0.5;
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (var h = 1; h < 3; h++) {
        var gy = Math.round((H / 3) * h) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      var pts = [];
      for (var i = 0; i < BINS; i++) {
        var level = levels[i];
        var px = (i / (BINS - 1)) * W;
        var py = H - level * (H - 12) - 4;
        pts.push([px, py]);
      }

      // filled area
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, "rgba(255,179,73,0.42)");
      grad.addColorStop(0.5, "rgba(255,179,73,0.12)");
      grad.addColorStop(1, "rgba(255,179,73,0)");
      ctx.beginPath();
      ctx.moveTo(0, H);
      pts.forEach(function (p, idx) {
        if (idx === 0) ctx.lineTo(p[0], p[1]);
        else {
          var prev = pts[idx - 1];
          var cx = (prev[0] + p[0]) / 2;
          ctx.quadraticCurveTo(prev[0], prev[1], cx, (prev[1] + p[1]) / 2);
          ctx.lineTo(p[0], p[1]);
        }
      });
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // trace
      ctx.beginPath();
      pts.forEach(function (p, idx) {
        if (idx === 0) ctx.moveTo(p[0], p[1]);
        else {
          var prev = pts[idx - 1];
          var cx = (prev[0] + p[0]) / 2;
          ctx.quadraticCurveTo(prev[0], prev[1], cx, (prev[1] + p[1]) / 2);
          ctx.lineTo(p[0], p[1]);
        }
      });
      ctx.strokeStyle = "rgba(255,196,120,0.95)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // marker at 145.800 (x = 0.9)
      var mx = Math.round(W * 0.9) + 0.5;
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = "rgba(127,211,255,0.5)";
      ctx.beginPath();
      ctx.moveTo(mx, 6);
      ctx.lineTo(mx, H);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "10px ui-monospace, Consolas, monospace";
      ctx.fillStyle = "rgba(127,211,255,0.85)";
      if (mx > W - 70) {
        ctx.textAlign = "right";
        ctx.fillText("145.800", mx - 6, 16);
        ctx.textAlign = "left";
      } else {
        ctx.fillText("145.800", mx + 6, 16);
      }
    }

    function frame(now) {
      if (!running) return;
      var dt = t0 ? Math.min((now - t0) / 1000, 0.05) : 0.016;
      t0 = now;
      for (var i = 0; i < BINS; i++) {
        var tgt = target(i, now);
        levels[i] += (tgt - levels[i]) * Math.min(1, dt * 9);
      }
      draw(now);
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduceMotion) return;
      running = true;
      t0 = 0;
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      for (var s = 0; s < BINS; s++) levels[s] = target(s, 0);
      draw(performance.now());
    } else if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.isIntersecting ? start() : stop();
        });
      }, { threshold: 0.1 }).observe(canvas);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });
  }

  /* --------------------------------------------------------------- morse */
  var MORSE = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
    I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
    Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
    Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-",
    5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----."
  };

  var morseBtn = $("#morseBtn");
  var morseLabel = $("#morseLabel");
  var callsignEl = $("#callsign");
  var CALLSIGN = "BA4KZG";

  if (morseBtn && callsignEl) {
    var audioCtx = null;
    var activeNodes = [];
    var timers = [];
    var playing = false;
    var letters = $$("span", callsignEl);

    var UNIT = 0.075; // seconds per morse unit

    var clearTimers = function () {
      timers.forEach(clearTimeout);
      timers = [];
    };

    var resetLetters = function () {
      letters.forEach(function (el) { el.classList.remove("is-key"); });
    };

    var stopMorse = function () {
      clearTimers();
      activeNodes.forEach(function (node) {
        try { node.stop(); } catch (e) { /* already stopped */ }
      });
      activeNodes = [];
      playing = false;
      morseBtn.classList.remove("is-playing");
      morseBtn.setAttribute("aria-pressed", "false");
      if (morseLabel) morseLabel.textContent = "播放呼号电码";
      resetLetters();
    };

    var playMorse = function () {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) { toast("当前浏览器不支持音频播放"); return; }
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      playing = true;
      morseBtn.classList.add("is-playing");
      morseBtn.setAttribute("aria-pressed", "true");
      if (morseLabel) morseLabel.textContent = "停止播放";

      var cursor = audioCtx.currentTime + 0.08;
      var started = performance.now() + 80;

      for (var c = 0; c < CALLSIGN.length; c++) {
        var ch = CALLSIGN[c];
        var code = MORSE[ch];
        if (!code) continue;

        // highlight this letter while it is being sent
        var letterEl = letters[c];
        var onAt = started + (cursor - audioCtx.currentTime) * 1000;
        if (letterEl) {
          (function (el, at) {
            timers.push(setTimeout(function () { el.classList.add("is-key"); }, Math.max(0, at - started)));
            timers.push(setTimeout(function () { el.classList.remove("is-key"); }, Math.max(0, at - started + code.length * UNIT * 1000 * 0.9)));
          })(letterEl, onAt);
        }

        for (var k = 0; k < code.length; k++) {
          var isDash = code[k] === "-";
          var dur = (isDash ? 3 : 1) * UNIT;
          var osc = audioCtx.createOscillator();
          var gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(700, cursor);
          gain.gain.setValueAtTime(0.0001, cursor);
          gain.gain.exponentialRampToValueAtTime(0.16, cursor + 0.006);
          gain.gain.setValueAtTime(0.16, cursor + dur - 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0001, cursor + dur);
          osc.connect(gain).connect(audioCtx.destination);
          osc.start(cursor);
          osc.stop(cursor + dur + 0.01);
          activeNodes.push(osc);
          cursor += dur + UNIT; // intra-character gap
        }
        cursor += 2 * UNIT; // inter-character gap
      }

      var totalMs = (cursor - audioCtx.currentTime) * 1000 + 260;
      timers.push(setTimeout(stopMorse, totalMs));
    };

    morseBtn.addEventListener("click", function () {
      if (playing) stopMorse();
      else playMorse();
    });
  }

  /* ------------------------------------------------------ article toc */
  var tocLinks = $$(".toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var headingIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        tocLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-15% 0px -70% 0px" });

    $$(".article__body h2[id]").forEach(function (h) { headingIO.observe(h); });
  }
})();
