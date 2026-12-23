/**
 * Ativação síncrona no <head>: evita flash sem decoração e expõe API de datas para testes.
 */
(function () {
  var cfg = typeof window !== "undefined" && window.__NATAL_SITE_CONFIG__;
  if (!cfg) return;

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function spParts(instant) {
    var fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: cfg.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    var map = {};
    fmt.formatToParts(instant).forEach(function (p) {
      map[p.type] = p.value;
    });
    return {
      y: +map.year,
      m: +map.month,
      d: +map.day,
      h: +map.hour,
      min: +map.minute,
      s: +map.second,
    };
  }

  function compareSp(a, b) {
    if (a.y !== b.y) return a.y - b.y;
    if (a.m !== b.m) return a.m - b.m;
    if (a.d !== b.d) return a.d - b.d;
    if (a.h !== b.h) return a.h - b.h;
    if (a.min !== b.min) return a.min - b.min;
    return a.s - b.s;
  }

  function isWithinNatalWindow(now) {
    var t = spParts(now);
    return compareSp(t, cfg.windowStartSp) >= 0 && compareSp(t, cfg.windowEndSp) < 0;
  }

  function urlOverride() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (!params.has(cfg.urlForceOn)) return null;
      var v = params.get(cfg.urlForceOn);
      if (v === cfg.urlForceOnValue || v === "") return true;
      if (v === cfg.urlForceOffValue) return false;
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function shouldActivateNatal(now) {
    if (!cfg.masterEnabled) return false;
    var forced = urlOverride();
    if (forced === true) return true;
    if (forced === false) return false;
    return isWithinNatalWindow(now);
  }

  window.__natalDateApi__ = {
    spParts: spParts,
    compareSp: compareSp,
    isWithinNatalWindow: isWithinNatalWindow,
    shouldActivateNatal: shouldActivateNatal,
  };

  if (shouldActivateNatal(new Date())) {
    document.documentElement.setAttribute("data-natal", "active");
  }
})();