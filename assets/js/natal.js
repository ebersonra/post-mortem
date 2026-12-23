(function () {
  var root = document.documentElement;
  if (root.getAttribute("data-natal") !== "active") return;

  var cfg = window.__NATAL_SITE_CONFIG__ || {};
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pauseKey = cfg.snowPauseStorageKey || "natal-snow-paused";

  function isSnowPaused() {
    try {
      return localStorage.getItem(pauseKey) === "1";
    } catch (e) {
      return false;
    }
  }

  function setSnowPaused(paused) {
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
  var startTime = 0;
  var running = false;

  function flakeCount() {
    var w = window.innerWidth;
    if (w < 480) return 28;
    if (w < 768) return 40;
    if (w < 1280) return 55;
    return 70;
  }

  function initFlakes() {
    flakes = [];
    var n = flakeCount();
    var h = Math.max(window.innerHeight, 400);
    var w = window.innerWidth;
    for (var i = 0; i < n; i++) {
      flakes.push({
        x: Math.random() * w,
        phase: Math.random() * h,
        r: 1.2 + Math.random() * 2.2,
        speed: 22 + Math.random() * 38,
        drift: 8 + Math.random() * 18,
        wobble: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.45,
      });
    }
  }

  function snowColors() {
    var theme = root.getAttribute("data-theme") || "light";
    if (theme === "dark") {
      return { fill: "rgba(255, 252, 245, 0.92)", stroke: "rgba(220, 235, 255, 0.35)" };
    }
    return {
      fill: "rgba(30, 58, 95, 0.14)",
      stroke: "rgba(30, 58, 95, 0.28)",
    };
  }

  function drawSnowFrame(elapsed) {
    if (!ctx || !canvas) return;
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    var colors = snowColors();
    var heightCss = h / (window.devicePixelRatio || 1);
    flakes.forEach(function (f) {
      var y = (f.phase + elapsed * f.speed * 0.06) % (heightCss + 40);
      var x = f.x + Math.sin(elapsed * 0.001 + f.wobble) * f.drift;
      if (x < -10) x += w;
      if (x > w + 10) x -= w;
      ctx.globalAlpha = f.opacity;
      ctx.fillStyle = colors.fill;
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      var r = f.r * (window.devicePixelRatio || 1);
      ctx.arc(x * (window.devicePixelRatio || 1), y * (window.devicePixelRatio || 1), r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  function resizeCanvas() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initFlakes();
  }

  function tick(ts) {
    if (!running) return;
    if (!startTime) startTime = ts;
    if (document.hidden) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    drawSnowFrame(ts - startTime);
    rafId = requestAnimationFrame(tick);
  }

  function startSnow() {
    if (reducedMotion || isSnowPaused()) return;
    canvas = document.getElementById("natal-snow-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resizeCanvas();
    if (running) return;
    running = true;
    startTime = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stopSnow() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  var pauseBtn;

  function syncPauseUi(paused) {
    if (paused) {
      root.setAttribute("data-natal-snow-paused", "true");
    } else {
      root.removeAttribute("data-natal-snow-paused");
    }
    if (!pauseBtn) return;
    pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    var label = pauseBtn.querySelector(".natal-snow-toggle__label");
    if (label) {
      label.textContent = paused ? "Retomar neve" : "Pausar neve";
    }
  }

  function bindPauseControl() {
    pauseBtn = document.querySelector("[data-natal-snow-toggle]");
    if (!pauseBtn) return;
    var paused = isSnowPaused();
    syncPauseUi(paused);
    pauseBtn.addEventListener("click", function () {
      setSnowPaused(!isSnowPaused());
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncPauseUi(isSnowPaused());
    bindPauseControl();
    if (reducedMotion) return;
    if (!isSnowPaused()) startSnow();
    window.addEventListener("resize", function () {
      if (running) resizeCanvas();
    });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && running && !isSnowPaused()) {
        startTime = 0;
      }
    });
    window.addEventListener("site-theme-change", function () {
      if (running) drawSnowFrame(performance.now() - startTime);
    });
  });
})();