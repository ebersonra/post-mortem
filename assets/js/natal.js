(function () {
  var root = document.documentElement;
  if (root.getAttribute("data-natal") !== "active") return;

  var cfg = window.__NATAL_SITE_CONFIG__ || {};
  var engine = window.NatalSnowEngine;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pauseKey = cfg.snowPauseStorageKey || "natal-snow-paused";

  function isMotionPaused() {
    try {
      return localStorage.getItem(pauseKey) === "1";
    } catch (e) {
      return false;
    }
  }

  function setMotionPaused(paused) {
    try {
      localStorage.setItem(pauseKey, paused ? "1" : "0");
    } catch (e) {
      /* ignore */
    }
    syncPauseUi(paused);
    if (!paused && !reducedMotion) startSnow();
    else stopSnow();
  }

  var canvas;
  var ctx;
  var rafId;
  var flakes = [];
  var animTimeMs = 0;
  var lastTs = null;
  var running = false;
  var viewW = 0;
  var viewH = 0;

  function flakeCount() {
    var w = window.innerWidth;
    if (w < 480) return 32;
    if (w < 768) return 44;
    if (w < 1280) return 58;
    return 72;
  }

  function ensureFlakes() {
    if (flakes.length && viewW > 0) return;
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    flakes = engine.createFlakes(flakeCount(), viewW, viewH, Math.random);
  }

  function snowPalette() {
    var theme = root.getAttribute("data-theme") || "light";
    if (theme === "dark") {
      return {
        fill: "rgba(255, 252, 245, 0.92)",
        stroke: "rgba(210, 230, 255, 0.45)",
        crystalFill: "rgba(240, 248, 255, 0.95)",
        crystalStroke: "rgba(180, 210, 255, 0.55)",
      };
    }
    return {
      fill: "rgba(248, 252, 255, 0.88)",
      stroke: "rgba(72, 120, 170, 0.42)",
      crystalFill: "rgba(210, 235, 255, 0.82)",
      crystalStroke: "rgba(50, 95, 150, 0.5)",
    };
  }

  function drawCrystal(cx, cy, r) {
    var arms = 6;
    var i;
    ctx.beginPath();
    for (i = 0; i < arms; i++) {
      var a = (i / arms) * Math.PI * 2;
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r * 1.8, cy + Math.sin(a) * r * 1.8);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawSnowFrame(elapsedSec) {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, viewW, viewH);
    var palette = snowPalette();
    flakes.forEach(function (f) {
      var y = engine.flakeY(f, elapsedSec, viewH);
      var x = engine.flakeX(f, elapsedSec);
      ctx.globalAlpha = f.opacity;
      if (f.crystal) {
        ctx.fillStyle = palette.crystalFill;
        ctx.strokeStyle = palette.crystalStroke;
        ctx.lineWidth = 0.7;
        drawCrystal(x, y, f.r);
      } else {
        ctx.fillStyle = palette.fill;
        ctx.strokeStyle = palette.stroke;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
  }

  function resizeCanvas() {
    if (!canvas) return;
    var newW = window.innerWidth;
    var newH = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    if (flakes.length && viewW > 0) {
      flakes = engine.resizeFlakes(flakes, viewW, newW, viewH, newH);
    } else {
      ensureFlakes();
    }
    viewW = newW;
    viewH = newH;
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = viewW + "px";
    canvas.style.height = viewH + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(ts) {
    if (!running) return;
    if (document.hidden) {
      lastTs = null;
      rafId = requestAnimationFrame(tick);
      return;
    }
    if (lastTs == null) lastTs = ts;
    animTimeMs += ts - lastTs;
    lastTs = ts;
    drawSnowFrame(animTimeMs / 1000);
    rafId = requestAnimationFrame(tick);
  }

  function startSnow() {
    if (reducedMotion || isMotionPaused()) return;
    canvas = document.getElementById("natal-snow-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resizeCanvas();
    if (!flakes.length) ensureFlakes();
    if (running) return;
    running = true;
    lastTs = null;
    rafId = requestAnimationFrame(tick);
  }

  function stopSnow() {
    running = false;
    lastTs = null;
    if (rafId) cancelAnimationFrame(rafId);
    if (ctx && viewW && viewH) {
      ctx.clearRect(0, 0, viewW, viewH);
    }
  }

  var pauseBtn;

  function syncPauseUi(paused) {
    if (paused) {
      root.setAttribute("data-natal-motion-paused", "true");
    } else {
      root.removeAttribute("data-natal-motion-paused");
    }
    if (!pauseBtn) return;
    pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    var label = pauseBtn.querySelector(".natal-snow-toggle__label");
    if (label) {
      label.textContent = paused ? "Retomar neve e luzes" : "Pausar neve e luzes";
    }
  }

  function bindPauseControl() {
    pauseBtn = document.querySelector("[data-natal-snow-toggle]");
    if (!pauseBtn) return;
    var paused = isMotionPaused();
    syncPauseUi(paused);
    pauseBtn.addEventListener("click", function () {
      setMotionPaused(!isMotionPaused());
    });
  }

  function titleTextNode(title) {
    if (!title) return null;
    for (var i = 0; i < title.childNodes.length; i++) {
      var n = title.childNodes[i];
      if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) return n;
    }
    return null;
  }

  function letterRect(title, index) {
    var tn = titleTextNode(title);
    if (!tn) return null;
    var len = tn.textContent.length;
    var i = Math.max(0, Math.min(index, len - 1));
    var range = document.createRange();
    range.setStart(tn, i);
    range.setEnd(tn, i + 1);
    return range.getBoundingClientRect();
  }

  function rectsOverlap(a, b, gap) {
    gap = gap || 0;
    return !(
      a.right < b.left - gap ||
      a.left > b.right + gap ||
      a.bottom < b.top - gap ||
      a.top > b.bottom + gap
    );
  }

  function positionSantaHat() {
    var hat = document.querySelector(".natal-title-hat");
    var title = document.querySelector(".masthead__title");
    var dateline = document.querySelector(".masthead__dateline");
    var wrap = document.querySelector(".masthead__title-wrap");
    if (!hat || !title || !wrap) return;

    var tn = titleTextNode(title);
    if (!tn) return;
    var text = tn.textContent.trim();
    var anchorIdx = 0;
    var letter = letterRect(title, anchorIdx);
    if (!letter || !letter.width) return;

    var wrapRect = wrap.getBoundingClientRect();
    var hatW = hat.offsetWidth || 40;
    var hatH = hat.offsetHeight || 34;
    var left = letter.left + letter.width * 0.15 - wrapRect.left - hatW * 0.22;
    var top = letter.top - wrapRect.top - hatH * 1.02;
    hat.style.left = left + "px";
    hat.style.top = top + "px";
    hat.style.transform = "rotate(-14deg)";

    var guard = 0;
    while (guard < 6) {
      guard++;
      var hatR = hat.getBoundingClientRect();
      var moved = false;
      if (dateline) {
        var dlR = dateline.getBoundingClientRect();
        if (rectsOverlap(hatR, dlR, 2)) {
          top += dlR.bottom - hatR.top + 4;
          hat.style.top = top + "px";
          moved = true;
        }
      }
      hatR = hat.getBoundingClientRect();
      for (var c = 0; c < tn.textContent.length; c++) {
        var lr = letterRect(title, c);
        if (!lr.width) continue;
        var letterBox = {
          left: lr.left,
          right: lr.right,
          top: lr.top + lr.height * 0.5,
          bottom: lr.bottom,
        };
        if (rectsOverlap(hatR, letterBox, 1)) {
          left += 2;
          top += 2;
          hat.style.left = left + "px";
          hat.style.top = top + "px";
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }
  }

  function hatMetrics() {
    var hat = document.querySelector(".natal-title-hat");
    var title = document.querySelector(".masthead__title");
    var dateline = document.querySelector(".masthead__dateline");
    if (!hat || hat.offsetParent === null) return { active: false };
    var hatR = hat.getBoundingClientRect();
    var dlOverlap = dateline ? rectsOverlap(hatR, dateline.getBoundingClientRect(), 0) : false;
    var titleOverlap = false;
    var tn = titleTextNode(title);
    if (tn) {
      for (var c = 0; c < tn.textContent.length; c++) {
        var lr = letterRect(title, c);
        if (!lr.width) continue;
        var letterBox = {
          left: lr.left,
          right: lr.right,
          top: lr.top + lr.height * 0.55,
          bottom: lr.bottom,
        };
        if (rectsOverlap(hatR, letterBox, 0)) {
          titleOverlap = true;
          break;
        }
      }
    }
    return {
      active: true,
      width: window.innerWidth,
      hat: { top: hatR.top, bottom: hatR.bottom, left: hatR.left, right: hatR.right },
      datelineOverlap: dlOverlap,
      titleOverlap: titleOverlap,
    };
  }

  var resizeTimer;
  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (canvas && ctx) {
        var had = running;
        resizeCanvas();
        if (had && !document.hidden) {
          drawSnowFrame(animTimeMs / 1000);
        }
      }
      positionSantaHat();
    }, 120);
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncPauseUi(isMotionPaused());
    bindPauseControl();
    positionSantaHat();
    if (reducedMotion) return;
    if (!isMotionPaused()) startSnow();
    window.addEventListener("resize", onResize);
    window.addEventListener("site-theme-change", function () {
      if (running || ctx) drawSnowFrame(animTimeMs / 1000);
    });
    window.addEventListener("load", positionSantaHat);
    document.fonts &&
      document.fonts.ready &&
      document.fonts.ready.then(function () {
        positionSantaHat();
      });
  });

  window.__natalHatMetrics__ = hatMetrics;

  window.__natalSnowRuntime__ = {
    getFlakes: function () {
      return flakes.slice();
    },
    getAnimTimeSec: function () {
      return animTimeMs / 1000;
    },
    medianSpeed: function () {
      return engine.medianSpeed(flakes);
    },
    visibleFraction: function () {
      return engine.visibleFraction(flakes, animTimeMs / 1000, viewW, viewH);
    },
  };
})();