import { chromium } from "playwright-core";

const url = process.argv[2] ?? "http://localhost:3000/";
const out = process.argv[3] ?? "work/shots/landing-scale.png";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1200);

const info = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { size: cs.fontSize, w: Math.round(r.width), h: Math.round(r.height) };
  };
  return {
    h1: pick("h1"),
    sub: pick("h1 + p, p"),
    container: pick("main section > div"),
    sectionH2: pick("h2"),
  };
});
console.log(JSON.stringify(info, null, 2));

await page.screenshot({ path: out, fullPage: false });
await page.screenshot({ path: out.replace(".png", "-full.png"), fullPage: true });
await browser.close();
console.log("saved", out);
