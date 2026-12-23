/**
 * Física da neve (testável em Node e usada no canvas).
 */
(function (global) {
  var SPEED_MIN = 25;
  var SPEED_MAX = 80;
  var BLEED = 24;

  function speedForRadius(r, rMin, rMax) {
    var t = (r - rMin) / (rMax - rMin || 1);
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    return SPEED_MIN + t * (SPEED_MAX - SPEED_MIN);
  }

  function travelDistance(viewH) {
    return viewH + 2 * BLEED;
  }

  /** Posição Y em px CSS; floco entra/sai fora da viewport. */
  function flakeY(flake, elapsedSec, viewH) {
    var travel = travelDistance(viewH);
    return ((flake.y0 + elapsedSec * flake.speed) % travel) - BLEED;
  }

  function flakeX(flake, elapsedSec) {
    return flake.x + Math.sin(elapsedSec * 0.9 + flake.wobble) * flake.drift;
  }

  function isFlakeInView(flake, elapsedSec, viewW, viewH) {
    var y = flakeY(flake, elapsedSec, viewH);
    var x = flakeX(flake, elapsedSec);
    var pad = flake.r + 2;
    return y >= -pad && y <= viewH + pad && x >= -pad && x <= viewW + pad;
  }

  function visibleFraction(flakes, elapsedSec, viewW, viewH) {
    if (!flakes.length) return 0;
    var n = 0;
    for (var i = 0; i < flakes.length; i++) {
      if (isFlakeInView(flakes[i], elapsedSec, viewW, viewH)) n++;
    }
    return n / flakes.length;
  }

  function createFlakes(count, viewW, viewH, rng) {
    var rMin = 1.4;
    var rMax = 4.2;
    var travel = travelDistance(viewH);
    var flakes = [];
    for (var i = 0; i < count; i++) {
      var r = rMin + rng() * (rMax - rMin);
      flakes.push({
        x: rng() * viewW,
        y0: rng() * travel,
        r: r,
        speed: speedForRadius(r, rMin, rMax),
        drift: 6 + rng() * 14,
        wobble: rng() * Math.PI * 2,
        opacity: 0.4 + rng() * 0.45,
        crystal: rng() < 0.38,
      });
    }
    return flakes;
  }

  function resizeFlakes(flakes, oldW, newW, oldH, newH) {
    if (!flakes.length || oldW <= 0) return flakes;
    var sx = newW / oldW;
    for (var i = 0; i < flakes.length; i++) {
      flakes[i].x *= sx;
      if (flakes[i].x > newW + BLEED) flakes[i].x = newW * Math.random();
    }
    return flakes;
  }

  /** Mediana de px/s para um conjunto de flocos. */
  function medianSpeed(flakes) {
    if (!flakes.length) return 0;
    var speeds = flakes.map(function (f) {
      return f.speed;
    });
    speeds.sort(function (a, b) {
      return a - b;
    });
    var mid = Math.floor(speeds.length / 2);
    return speeds.length % 2 ? speeds[mid] : (speeds[mid - 1] + speeds[mid]) / 2;
  }

  global.NatalSnowEngine = {
    SPEED_MIN: SPEED_MIN,
    SPEED_MAX: SPEED_MAX,
    BLEED: BLEED,
    speedForRadius: speedForRadius,
    flakeY: flakeY,
    flakeX: flakeX,
    isFlakeInView: isFlakeInView,
    visibleFraction: visibleFraction,
    createFlakes: createFlakes,
    resizeFlakes: resizeFlakes,
    medianSpeed: medianSpeed,
    travelDistance: travelDistance,
  };
})(typeof window !== "undefined" ? window : globalThis);