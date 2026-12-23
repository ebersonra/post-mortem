import { chromium } from "playwright";
import { createServer } from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const siteDir = join(root, "_site");
const outDir = "/opt/cursor/artifacts";

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  createReadStream(join(siteDir, p.replace(/^\//, ""))).pipe(res);
});
await new Promise((r) => server.listen(4173, "127.0.0.1", r));
const base = "http://127.0.0.1:4173";

const hatMetrics = [];
const browser = await chromium.launch();

async function pageShot(spec) {
  const ctx = await browser.newContext({
    viewport: { width: spec.w, height: spec.h },
    deviceScaleFactor: spec.dpr || 1,
    colorScheme: spec.theme === "dark" ? "dark" : "light",
  });
  const page = await ctx.newPage();
  await page.goto(base + (spec.url || "/?natal=1"), { waitUntil: "networkidle" });
  if (spec.openMenu) {
    await page.locator("[data-nav-toggle]").click();
    await page.waitForTimeout(400);
  }
  await page.waitForTimeout(spec.wait ?? 1200);
  if (spec.measureHat) {
    hatMetrics.push({
      width: spec.w,
      ...(await page.evaluate(() => window.__natalHatMetrics__())),
    });
  }
  if (spec.locator) {
    await page.locator(spec.locator).screenshot({ path: join(outDir, spec.name) });
  } else {
    await page.screenshot({ path: join(outDir, spec.name) });
  }
  await ctx.close();
}

const shots = [
  { name: "home-desktop-light-v3.png", w: 1280, h: 800, theme: "light", dpr: 1 },
  { name: "home-desktop-dark-v3.png", w: 1280, h: 800, theme: "dark", dpr: 1 },
  { name: "home-mobile-light-v3.png", w: 390, h: 844, theme: "light", dpr: 3 },
  { name: "home-mobile-dark-v3.png", w: 390, h: 844, theme: "dark", dpr: 3 },
  {
    name: "header-hat-luzes-claro-fase-a-v3.png",
    w: 1280,
    h: 280,
    theme: "light",
    dpr: 3,
    wait: 900,
    locator: ".site-header",
  },
  {
    name: "header-hat-luzes-claro-fase-b-v3.png",
    w: 1280,
    h: 280,
    theme: "light",
    dpr: 3,
    wait: 2100,
    locator: ".site-header",
  },
  {
    name: "header-hat-luzes-escuro-fase-a-v3.png",
    w: 1280,
    h: 280,
    theme: "dark",
    dpr: 3,
    wait: 900,
    locator: ".site-header",
  },
  {
    name: "header-hat-luzes-escuro-fase-b-v3.png",
    w: 1280,
    h: 280,
    theme: "dark",
    dpr: 3,
    wait: 2100,
    locator: ".site-header",
  },
  {
    name: "bmc-quadro-desktop-claro-v3.png",
    url: "/artigos/o-merge-levou-o-pr.html?natal=1",
    w: 1280,
    h: 800,
    theme: "light",
    dpr: 3,
    locator: ".bmc-cta",
  },
  {
    name: "bmc-quadro-desktop-escuro-v3.png",
    url: "/artigos/o-merge-levou-o-pr.html?natal=1",
    w: 1280,
    h: 800,
    theme: "dark",
    dpr: 3,
    locator: ".bmc-cta",
  },
  {
    name: "bmc-quadro-mobile-claro-v3.png",
    url: "/artigos/o-merge-levou-o-pr.html?natal=1",
    w: 390,
    h: 844,
    theme: "light",
    dpr: 3,
    locator: ".bmc-cta",
  },
  {
    name: "bmc-quadro-mobile-escuro-v3.png",
    url: "/artigos/o-merge-levou-o-pr.html?natal=1",
    w: 390,
    h: 844,
    theme: "dark",
    dpr: 3,
    locator: ".bmc-cta",
  },
  {
    name: "menu-mobile-aberto-v3.png",
    w: 390,
    h: 844,
    theme: "light",
    dpr: 3,
    openMenu: true,
  },
];

for (const s of shots) await pageShot(s);

for (const w of [320, 390, 768, 1024, 1280]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(base + "/?natal=1", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  hatMetrics.push({ width: w, ...(await page.evaluate(() => window.__natalHatMetrics__())) });
  await ctx.close();
}

const vctx = await browser.newContext({ viewport: { width: 1280, height: 360 }, recordVideo: { dir: outDir, size: { width: 1280, height: 360 } } });
const vp = await vctx.newPage();
await vp.goto(base + "/?natal=1", { waitUntil: "networkidle" });
await vp.waitForTimeout(4000);
await vp.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
await vp.waitForTimeout(4000);
const vid = vp.video();
await vctx.close();
if (vid) await vid.saveAs(join(outDir, "natal-luzes-v3.webm"));
try {
  execSync(
    `ffmpeg -y -i "${outDir}/natal-luzes-v3.webm" -c:v libx264 -pix_fmt yuv420p -t 8 "${outDir}/natal-luzes-v3.mp4"`,
    { stdio: "ignore" }
  );
} catch {
  /* webm only */
}

await browser.close();
server.close();

writeFileSync(join(outDir, "natal-hat-metrics-v3.json"), JSON.stringify(hatMetrics, null, 2));
console.log(JSON.stringify(hatMetrics.map((h) => ({ width: h.width, datelineOverlap: h.datelineOverlap, titleOverlap: h.titleOverlap })), null, 2));