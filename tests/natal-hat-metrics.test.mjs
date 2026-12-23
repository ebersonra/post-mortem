/**
 * Gorro não deve sobrepor dateline nem letras do título (Playwright).
 */
import { chromium } from "playwright";
import { createServer } from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const siteDir = join(root, "_site");

if (!existsSync(join(siteDir, "index.html"))) {
  console.error("FAIL: rode bundle exec jekyll build antes");
  process.exit(1);
}

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  createReadStream(join(siteDir, p.replace(/^\//, ""))).pipe(res);
});
await new Promise((r) => server.listen(4176, "127.0.0.1", r));

const widths = [320, 390, 768, 1024, 1280];
const browser = await chromium.launch();
const results = [];

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4176/?natal=1", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const m = await page.evaluate(() => window.__natalHatMetrics__ && window.__natalHatMetrics__());
  results.push({ width: w, ...m });
  await ctx.close();
}
await browser.close();
server.close();

let fail = false;
for (const r of results) {
  if (!r.active) {
    console.error("FAIL: gorro inativo em", r.width);
    fail = true;
    continue;
  }
  if (r.datelineOverlap || r.titleOverlap) {
    console.error(
      "FAIL:",
      r.width + "px — datelineOverlap=" + r.datelineOverlap + " titleOverlap=" + r.titleOverlap
    );
    fail = true;
  }
}
if (fail) process.exit(1);
console.log("OK: natal-hat-metrics", JSON.stringify(results.map((r) => ({ width: r.width, ok: !r.datelineOverlap && !r.titleOverlap }))));