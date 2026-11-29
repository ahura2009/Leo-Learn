import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "msedge" });
const shots = [
  [1440, 1000, "work/why-after-1440.png"],
  [390, 844, "work/why-after-390.png"],
];
for (const [w, h, out] of shots) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  // انیمیشن ظهور را خاموش کن تا محتوای بلندتر از viewport هم در عکس بیاید
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 60000 });
  const el = page.locator("#features");
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await el.screenshot({ path: out });
  console.log("saved", out);
  await page.close();
}
await browser.close();
