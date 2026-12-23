import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const engineSrc = readFileSync(join(root, "assets/js/natal-snow-engine.js"), "utf8");

function loadEngine() {
  const sandbox = { window: {}, Math };
  vm.runInNewContext(engineSrc, sandbox);
  return sandbox.window.NatalSnowEngine;
}

const E = loadEngine();
function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
}

const rng = (function () {
  let s = 42;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
})();

const flakes = E.createFlakes(80, 1280, 800, rng);
const med = E.medianSpeed(flakes);
assert(med >= E.SPEED_MIN && med <= E.SPEED_MAX, "mediana de velocidade entre 25 e 80 px/s: " + med);

const small = flakes.find((f) => f.r < 2);
const big = flakes.find((f) => f.r > 3.5);
assert(small && big && big.speed > small.speed, "flocos maiores mais rápidos");

const viewH = 800;
const viewW = 1280;
let prevY = null;
for (let t = 0; t < 5; t += 0.016) {
  for (const f of flakes) {
    const y = E.flakeY(f, t, viewH);
    if (y >= 0 && y <= viewH && prevY !== null && y < prevY - 100) {
      assert(false, "salto visível para dentro da tela em y=" + y);
    }
  }
}

const frac1280 = E.visibleFraction(flakes, 12, 1280, 800);
assert(frac1280 >= 0.85, "≥85% flocos visíveis em 1280x800 após 12s: " + (frac1280 * 100).toFixed(1) + "%");

const flakesMob = E.createFlakes(32, 390, 844, rng);
const frac390 = E.visibleFraction(flakesMob, 8, 390, 844);
assert(frac390 >= 0.85, "≥85% flocos visíveis em 390x844: " + (frac390 * 100).toFixed(1) + "%");

const resized = E.resizeFlakes(
  flakesMob.map((f) => ({ ...f })),
  390,
  390,
  844,
  700
);
assert(resized.length === flakesMob.length, "resize não recria flocos");

const elapsedWrap = 800 / E.SPEED_MIN;
const f0 = { y0: 0, speed: 40, r: 2 };
const yTop = E.flakeY(f0, 0.01, 800);
assert(yTop < 0 || yTop > 800, "início fora ou entrada suave fora da área");

console.log("OK: natal-snow (mediana=" + med.toFixed(1) + " px/s, frac1280=" + (frac1280 * 100).toFixed(1) + "%)");