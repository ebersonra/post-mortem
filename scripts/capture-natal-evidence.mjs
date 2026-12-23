/**
 * Evidências visuais da edição de Natal (uso local / agent).
 * Uso: node scripts/capture-natal-evidence.mjs
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createReadStream, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const siteDir = join(root, "_site");
const outDir = "/opt/cursor/artifacts";

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

function staticServer() {
  return createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
      if (p.endsWith("/")) p += "index.html";
      const file = join(siteDir, p.replace(/^\//, ""));
      if (!file.startsWith(siteDir) || !existsSync(file)) {
        const fallback = join(siteDir, "404.html");
        if (existsSync(fallback)) {
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          createReadStream(fallback).pipe(res);
          return;
        }
        res.writeHead(404);
        res.end("not found");
        return;
      }
      const ext = extname(file);
      res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
      createReadStream(file).pipe(res);
    } catch (e) {
      res.writeHead(500);
      res.end(String(e));
    }
  });
}

const shots = [
  { name: "home-desktop-light-natal", url: "/?natal=1", w: 1280, h: 800, theme: "light" },
  { name: "home-desktop-dark-natal", url: "/?natal=1", w: 1280, h: 800, theme: "dark" },
  { name: "home-mobile-light-natal", url: "/?natal=1", w: 390, h: 844, theme: "light" },
  { name: "home-mobile-dark-natal", url: "/?natal=1", w: 390, h: 844, theme: "dark" },
  { name: "listagem-postmortems-desktop-natal", url: "/postmortems/?natal=1", w: 1280, h: 800, theme: "light" },
  { name: "artigo-desktop-light-natal", url: "/artigos/o-merge-levou-o-pr.html?natal=1", w: 1280, h: 800, theme: "light" },
  { name: "artigo-mobile-dark-natal", url: "/artigos/o-merge-levou-o-pr.html?natal=1", w: 390, h: 844, theme: "dark" },
  { name: "postmortem-desktop-natal", url: "/postmortems/PM-0001-boot-ready-cache-permission.html?natal=1", w: 1280, h: 800, theme: "light" },
  { name: "404-desktop-natal", url: "/caminho-inexistente?natal=1", w: 1280, h: 800, theme: "light" },
  { name: "fora-janela-desktop", url: "/", w: 1280, h: 800, theme: "light", forceOff: true },
  { name: "reduced-motion-home", url: "/?natal=1", w: 1280, h: 800, theme: "light", reducedMotion: true },
  { name: "neve-pausada-home", url: "/?natal=1", w: 1280, h: 800, theme: "light", pauseSnow: true },
];

const server = staticServer();
await new Promise((r) => server.listen(4173, "127.0.0.1", r));
const base = "http://127.0.0.1:4173";

const browser = await chromium.launch();
try {
  for (const s of shots) {
    const ctxOpts = {
      viewport: { width: s.w, height: s.h },
      colorScheme: s.theme === "dark" ? "dark" : "light",
    };
    if (s.reducedMotion) {
      ctxOpts.reducedMotion = "reduce";
    }
    const context = await browser.newContext(ctxOpts);
    const page = await context.newPage();
    if (s.forceOff) {
      await page.addInitScript(() => {
        window.__NATAL_SITE_CONFIG__ = { ...window.__NATAL_SITE_CONFIG__, masterEnabled: false };
      });
    }
    await page.goto(base + s.url, { waitUntil: "networkidle" });
    await page.waitForTimeout(s.reducedMotion ? 400 : 1200);
    if (s.pauseSnow) {
      const btn = page.locator("[data-natal-snow-toggle]");
      if (await btn.count()) await btn.click();
      await page.waitForTimeout(400);
    }
    await page.screenshot({ path: join(outDir, `${s.name}.png`) });
    await context.close();
  }

  const vctx2 = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: outDir, size: { width: 1280, height: 720 } },
  });
  const vpage2 = await vctx2.newPage();
  await vpage2.goto(base + "/?natal=1", { waitUntil: "networkidle" });
  await vpage2.waitForTimeout(5500);
  const vid = vpage2.video();
  await vctx2.close();
  if (vid) {
    await vid.saveAs(join(outDir, "natal-neve-loop-demo.webm"));
  }
} finally {
  await browser.close();
  server.close();
}

console.log("OK: evidências em " + outDir);