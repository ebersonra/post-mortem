/**
 * Evidências v2 + medições de neve.
 */
import { createServer } from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const siteDir = join(root, "_site");
const outDir = "/opt/cursor/artifacts";

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

function staticServer() {
  return createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = join(siteDir, p.replace(/^\//, ""));
    if (!file.startsWith(siteDir) || !existsSync(file)) {
      const fallback = join(siteDir, "404.html");
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      createReadStream(fallback).pipe(res);
      return;
    }
    res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream" });
    createReadStream(file).pipe(res);
  });
}

const server = staticServer();
await new Promise((r) => server.listen(4173, "127.0.0.1", r));
const base = "http://127.0.0.1:4173";

const measurements = {};

async function measureSnow(page) {
  return page.evaluate(async () => {
    const rt = window.__natalSnowRuntime__;
    const E = window.NatalSnowEngine;
    if (!rt || !E) return null;
    await new Promise((r) => setTimeout(r, 600));
    const flakes = rt.getFlakes();
    const t0 = rt.getAnimTimeSec();
    const y0 = flakes.slice(0, 5).map((f) => E.flakeY(f, t0, window.innerHeight));
    await new Promise((r) => setTimeout(r, 400));
    const t1 = rt.getAnimTimeSec();
    const y1 = flakes.slice(0, 5).map((f) => E.flakeY(f, t1, window.innerHeight));
    const dt = t1 - t0;
    const speeds = y1.map((y, i) => ((y - y0[i]) / dt));
    speeds.sort((a, b) => a - b);
    const emp = speeds[Math.floor(speeds.length / 2)];
    return {
      medianConfigured: rt.medianSpeed(),
      medianEmpirical: emp,
      visibleFrac: rt.visibleFraction(),
      noHorizontalScroll: document.documentElement.scrollWidth <= window.innerWidth + 1,
    };
  });
}

async function shot(browser, spec) {
  const ctx = await browser.newContext({
    viewport: { width: spec.w, height: spec.h },
    deviceScaleFactor: spec.dpr || 1,
    colorScheme: spec.theme === "dark" ? "dark" : "light",
    reducedMotion: spec.reducedMotion ? "reduce" : "no-preference",
  });
  const page = await ctx.newPage();
  await page.goto(base + spec.url, { waitUntil: "networkidle" });
  if (spec.pause) {
    await page.locator("[data-natal-snow-toggle]").click();
    await page.waitForTimeout(300);
  }
  await page.waitForTimeout(spec.wait || 1400);
  if (spec.measureKey) {
    measurements[spec.measureKey] = await measureSnow(page);
  }
  if (spec.scrollCheck) {
    const ok = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1
    );
    measurements["scroll_" + spec.w] = ok;
  }
  await page.screenshot({ path: join(outDir, spec.name) });
  await ctx.close();
}

const browser = await chromium.launch();

const shots = [
  { name: "home-desktop-light-v2.png", url: "/?natal=1", w: 1280, h: 800, theme: "light", dpr: 1, measureKey: "desktop1280", scrollCheck: true },
  { name: "home-desktop-dark-v2.png", url: "/?natal=1", w: 1280, h: 800, theme: "dark", dpr: 1 },
  { name: "home-mobile-light-v2.png", url: "/?natal=1", w: 390, h: 844, theme: "light", dpr: 3, measureKey: "mobile390dpr3", scrollCheck: true },
  { name: "home-mobile-dark-v2.png", url: "/?natal=1", w: 390, h: 844, theme: "dark", dpr: 3, scrollCheck: true },
  { name: "listagem-postmortems-v2.png", url: "/postmortems/?natal=1", w: 1280, h: 800, theme: "light", dpr: 1 },
  { name: "artigo-desktop-light-v2.png", url: "/artigos/o-merge-levou-o-pr.html?natal=1", w: 1280, h: 800, theme: "light", dpr: 1 },
  { name: "artigo-mobile-dark-v2.png", url: "/artigos/o-merge-levou-o-pr.html?natal=1", w: 390, h: 844, theme: "dark", dpr: 3 },
  { name: "postmortem-desktop-v2.png", url: "/postmortems/PM-0001-boot-ready-cache-permission.html?natal=1", w: 1280, h: 800, theme: "light", dpr: 1 },
  { name: "404-desktop-v2.png", url: "/nao-existe?natal=1", w: 1280, h: 800, theme: "light", dpr: 1 },
  { name: "bmc-rodape-desktop-v2.png", url: "/artigos/o-merge-levou-o-pr.html?natal=1", w: 1280, h: 800, theme: "light", dpr: 1, wait: 800 },
  { name: "reduced-motion-home-v2.png", url: "/?natal=1", w: 1280, h: 800, theme: "light", reducedMotion: true },
  { name: "hat-320-v2.png", url: "/?natal=1", w: 320, h: 640, theme: "light", dpr: 2 },
  { name: "hat-768-v2.png", url: "/?natal=1", w: 768, h: 900, theme: "light", dpr: 2 },
];

for (const s of shots) await shot(browser, s);

const bmcPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await bmcPage.goto(base + "/artigos/o-merge-levou-o-pr.html?natal=1", { waitUntil: "networkidle" });
await bmcPage.waitForTimeout(1000);
const bmc = bmcPage.locator(".bmc-cta");
await bmc.scrollIntoViewIfNeeded();
await bmc.screenshot({ path: join(outDir, "bmc-close-v2.png") });
const foot = bmcPage.locator(".site-footer");
await foot.scrollIntoViewIfNeeded();
await bmcPage.waitForTimeout(400);
await foot.screenshot({ path: join(outDir, "rodape-close-v2.png") });
await bmcPage.close();

for (const [name, delay] of [
  ["luzes-fase-a-v2.png", 0],
  ["luzes-fase-b-v2.png", 1200],
]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 220 } });
  const page = await ctx.newPage();
  await page.goto(base + "/?natal=1", { waitUntil: "networkidle" });
  await page.waitForTimeout(800 + delay);
  const garland = page.locator(".natal-garland-wrap");
  await garland.screenshot({ path: join(outDir, name) });
  await ctx.close();
}

async function recordVideo(name, w, h, dpr) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: dpr,
    recordVideo: { dir: outDir, size: { width: w, height: h } },
  });
  const page = await ctx.newPage();
  await page.goto(base + "/?natal=1", { waitUntil: "networkidle" });
  await page.waitForTimeout(10000);
  const vid = page.video();
  await ctx.close();
  if (vid) await vid.saveAs(join(outDir, name + ".webm"));
}

await recordVideo("natal-desktop-v2", 1280, 720, 1);
await recordVideo("natal-celular-v2", 390, 844, 3);

for (const w of [320, 390, 768, 1280]) {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(base + "/?natal=1", { waitUntil: "networkidle" });
  measurements["scroll_" + w] = await p.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1
  );
  await ctx.close();
  await b.close();
}

await browser.close();
server.close();

writeFileSync(join(outDir, "natal-metrics-v2.json"), JSON.stringify(measurements, null, 2));
console.log(JSON.stringify(measurements, null, 2));

const { execSync } = await import("node:child_process");
try {
  execSync(
    `ffmpeg -y -i "${outDir}/natal-desktop-v2.webm" -c:v libx264 -pix_fmt yuv420p "${outDir}/natal-desktop-v2.mp4"`,
    { stdio: "ignore" }
  );
  execSync(
    `ffmpeg -y -i "${outDir}/natal-celular-v2.webm" -c:v libx264 -pix_fmt yuv420p "${outDir}/natal-celular-v2.mp4"`,
    { stdio: "ignore" }
  );
} catch {
  /* webm only */
}