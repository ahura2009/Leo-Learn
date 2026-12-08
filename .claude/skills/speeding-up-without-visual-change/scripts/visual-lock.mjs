#!/usr/bin/env node
/* Visual lock: screenshot + computed-style digest for every route.
 *
 *   node scripts/visual-lock.mjs --base http://localhost:3000 --snapshot baseline
 *   node scripts/visual-lock.mjs --base http://localhost:3000 --snapshot after --compare baseline
 *
 * A speed change passes only when the pixel count is 0 AND no element's
 * computed style changed. The digest is what catches a CSS cascade-order
 * change that a screenshot at one scroll position would miss.
 *
 * Needs playwright-core with a local Chromium/Edge (channel: msedge).
 */
import fs from "node:fs";
import path from "node:path";
import { loadPlaywright } from "./lib/load-playwright.mjs";

const { chromium } = await loadPlaywright();

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};

const base = (opt("base", "http://localhost:3000")).replace(/\/+$/, "");
const outDir = path.resolve(opt("dir", "work/speed/visual"));
/* --snapshot NAME captures a new one. --to NAME compares against an existing
 * one without capturing (useful for re-checking, or for testing the lock). */
const captureName = opt("snapshot", null);
const existingName = opt("to", null);
const name = captureName ?? existingName;
const compareTo = opt("compare", null);
const skipCapture = !captureName;
if (!name) {
  console.error("Pass --snapshot NAME (to capture) or --to NAME (to compare only).");
  process.exit(2);
}
const channel = opt("channel", "msedge");
const viewport = { width: 1440, height: 1000 };
const settleMs = Number(opt("settle", "900"));

/* Routes: pass --routes a,b,c or a file with one path per line.
 * Git Bash rewrites a bare "/" argument into a Windows path; use --routes-file
 * there, or MSYS_NO_PATHCONV=1. Anything not starting with "/" is dropped
 * loudly rather than navigated to. */
const ROUTES = (() => {
  const inline = opt("routes", null);
  const raw = (() => {
    if (!inline) {
      return [
        "/",
        "/App/",
        "/App/sign-in/",
        "/App/sign-up/",
        "/App/verify/",
        "/App/forgot-password/",
        "/App/reset-password/",
        "/App/onboarding/",
        "/App/practice/",
        "/App/progress/",
        "/App/review/",
        "/App/profile/",
        "/App/settings/",
        "/App/settings/support/",
        "/App/subscription/",
        "/App/achievements/",
        "/App/grammar/",
        "/App/grammar/past-simple/",
        "/App/scenario/cafe-order/",
        "/App/scenario/cafe-order/lesson/",
        "/App/tools/text/",
        "/privacy/",
        "/rules/",
        "/support/",
        "/refund/",
      ];
    }
    if (fs.existsSync(inline)) {
      return fs.readFileSync(inline, "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    }
    return inline.split(",").map((s) => s.trim()).filter(Boolean);
  })();

  const kept = raw.filter((r) => r.startsWith("/"));
  const dropped = raw.filter((r) => !r.startsWith("/"));
  if (dropped.length) {
    console.error(
      `Ignoring ${dropped.length} route(s) that are not paths: ${dropped.join(", ")}\n` +
        `Git Bash rewrote them. Use --routes-file, or MSYS_NO_PATHCONV=1.`,
    );
  }
  if (!kept.length) {
    console.error("No routes to capture.");
    process.exit(2);
  }
  return kept;
})();

const slug = (route) => (route === "/" ? "index" : route.replace(/^\/|\/$/g, "").replace(/\//g, "__"));

/* Wait until nothing is animating and two consecutive style samples match.
 * Without this, a mid-flight transition (theme fade, scroll reveal, parallax
 * settle) shows up as a fake visual change and the lock is worthless. */
async function waitForStable(page, maxMs = 10_000) {
  return page.evaluate(async (limit) => {
    /* Infinite animations never finish. Pin them to t=0 so both snapshots
     * render the same frame — this only affects the measurement, never the
     * page as a user sees it. */
    for (const animation of document.getAnimations()) {
      const timing = animation.effect?.getTiming?.();
      const infinite =
        timing?.iterations === Infinity || animation.effect?.getComputedTiming?.().endTime === Infinity;
      if (infinite && animation.playState === "running") {
        animation.pause();
        try {
          animation.currentTime = 0;
        } catch {
          /* scroll-driven animations may reject a seek; leave them paused */
        }
      }
    }

    const deadline = performance.now() + limit;
    let previous = null;
    let stableFrames = 0;
    while (performance.now() < deadline) {
      const running = document.getAnimations().filter((a) => a.playState === "running");
      const sample = [...document.querySelectorAll("body *")]
        .map((el) => {
          const cs = getComputedStyle(el);
          return `${cs.opacity};${cs.transform};${cs.backgroundColor};${cs.color}`;
        })
        .join("|");
      if (running.length === 0 && sample === previous) stableFrames += 1;
      else stableFrames = 0;
      previous = sample;
      if (stableFrames >= 2) return { settled: true, running: 0 };
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 120)));
    }
    return { settled: false, running: document.getAnimations().filter((a) => a.playState === "running").length };
  }, maxMs);
}

/* One snapshot. Scrolls first so reveal-on-scroll content has settled, then
 * reads a stable style digest for every element that has a box. */
async function capture(page, route) {
  await page.goto(base + route, { waitUntil: "networkidle", timeout: 45_000 });
  await page.waitForTimeout(settleMs);
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(settleMs);
  const stability = await waitForStable(page);
  if (!stability.settled) {
    throw new Error(`page never settled (${stability.running} animations still running)`);
  }

  const digest = await page.evaluate(() => {
    const props = [
      "color",
      "background-color",
      "font-family",
      "font-size",
      "font-weight",
      "font-style",
      "line-height",
      "letter-spacing",
      "text-align",
      "text-transform",
      "direction",
      "opacity",
      "visibility",
      "border-top-width",
      "border-top-color",
      "border-radius",
      "transform",
      "box-shadow",
      "display",
      "position",
      "overflow-x",
      "z-index",
    ];
    const out = [];
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      const styles = {};
      for (const p of props) styles[p] = cs.getPropertyValue(p);
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: typeof el.className === "string" ? el.className : "",
        box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
        styles,
      });
    }
    return out;
  });

  const png = await page.screenshot({ fullPage: true, animations: "disabled", caret: "hide" });
  return { digest, png };
}

const dir = path.join(outDir, name);

if (!skipCapture) {
  fs.mkdirSync(path.join(dir, "png"), { recursive: true });
  fs.mkdirSync(path.join(dir, "digest"), { recursive: true });

  const browser = await chromium.launch({ channel });
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, colorScheme: "light" });
  const page = await ctx.newPage();

  const failed = [];
  for (const route of ROUTES) {
    const file = slug(route);
    try {
      const { digest, png } = await capture(page, route);
      fs.writeFileSync(path.join(dir, "png", `${file}.png`), png);
      fs.writeFileSync(path.join(dir, "digest", `${file}.json`), JSON.stringify(digest));
      console.log(`ok   ${route.padEnd(40)} ${digest.length} elements`);
    } catch (err) {
      failed.push(route);
      console.log(`FAIL ${route.padEnd(40)} ${String(err).split("\n")[0]}`);
    }
  }
  await browser.close();

  fs.writeFileSync(
    path.join(dir, "run.json"),
    JSON.stringify({ base, at: new Date().toISOString(), viewport, routes: ROUTES, failed }, null, 2),
  );
  console.log(`\nsnapshot -> ${path.relative(process.cwd(), dir)}  (${ROUTES.length - failed.length}/${ROUTES.length} routes)`);
  if (failed.length) console.log(`failed: ${failed.join(", ")}`);
}

/* ---------- compare ---------- */

if (compareTo) {
  const before = path.join(outDir, compareTo);
  if (!fs.existsSync(before)) {
    console.error(`\nNo snapshot at ${before}.`);
    process.exit(2);
  }

  const diffBrowser = await chromium.launch({ channel });
  const diffPage = await diffBrowser.newPage();
  await diffPage.setContent("<canvas id=c></canvas>");

  const pixelDiff = (aBuf, bBuf) =>
    diffPage.evaluate(
      async ([a, b]) => {
        const load = (src) =>
          new Promise((res, rej) => {
            const img = new Image();
            img.onload = () => res(img);
            img.onerror = rej;
            img.src = src;
          });
        const A = await load(a);
        const B = await load(b);
        if (A.width !== B.width || A.height !== B.height) {
          return { sizeMismatch: [A.width, A.height, B.width, B.height] };
        }
        const c = document.getElementById("c");
        c.width = A.width;
        c.height = A.height;
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(A, 0, 0);
        const da = g.getImageData(0, 0, A.width, A.height).data;
        g.clearRect(0, 0, A.width, A.height);
        g.drawImage(B, 0, 0);
        const db = g.getImageData(0, 0, A.width, A.height).data;
        let differing = 0;
        let maxDelta = 0;
        for (let i = 0; i < da.length; i += 4) {
          const d = Math.max(
            Math.abs(da[i] - db[i]),
            Math.abs(da[i + 1] - db[i + 1]),
            Math.abs(da[i + 2] - db[i + 2]),
            Math.abs(da[i + 3] - db[i + 3]),
          );
          if (d > 0) differing += 1;
          if (d > maxDelta) maxDelta = d;
        }
        return { differing, maxDelta, total: da.length / 4 };
      },
      [`data:image/png;base64,${aBuf.toString("base64")}`, `data:image/png;base64,${bBuf.toString("base64")}`],
    );

  console.log(`\n${compareTo} -> ${name}\n`);
  let bad = 0;
  for (const route of ROUTES) {
    const file = slug(route);
    const pa = path.join(before, "png", `${file}.png`);
    const pb = path.join(dir, "png", `${file}.png`);
    if (!fs.existsSync(pa) || !fs.existsSync(pb)) {
      console.log(`skip ${route}  (missing in ${!fs.existsSync(pa) ? compareTo : name})`);
      continue;
    }

    const px = await pixelDiff(fs.readFileSync(pa), fs.readFileSync(pb));

    let styleChanges = 0;
    let firstChanges = [];
    const ga = path.join(before, "digest", `${file}.json`);
    const gb = path.join(dir, "digest", `${file}.json`);
    if (fs.existsSync(ga) && fs.existsSync(gb)) {
      const A = JSON.parse(fs.readFileSync(ga, "utf8"));
      const B = JSON.parse(fs.readFileSync(gb, "utf8"));
      if (A.length !== B.length) {
        styleChanges += Math.abs(A.length - B.length);
        firstChanges.push(`element count ${A.length} -> ${B.length}`);
      }
      for (let i = 0; i < Math.min(A.length, B.length); i += 1) {
        const a = A[i];
        const b = B[i];
        const diffs = [];
        if (a.tag !== b.tag) diffs.push(`tag ${a.tag}->${b.tag}`);
        if (a.cls !== b.cls) diffs.push("class");
        if (a.box.join() !== b.box.join()) diffs.push(`box ${a.box}->${b.box}`);
        for (const k of Object.keys(a.styles)) {
          if (a.styles[k] !== b.styles[k]) diffs.push(`${k}: ${a.styles[k]} -> ${b.styles[k]}`);
        }
        if (diffs.length) {
          styleChanges += 1;
          if (firstChanges.length < 4) firstChanges.push(`<${a.tag} class="${a.cls}"> ${diffs.join("; ")}`);
        }
      }
    }

    const pixels = px.sizeMismatch ? `size ${px.sizeMismatch.join("x")}` : `${px.differing} px (max Δ${px.maxDelta})`;
    const ok = !px.sizeMismatch && px.differing === 0 && styleChanges === 0;
    if (!ok) bad += 1;
    console.log(`${ok ? "same" : "DIFF"} ${route.padEnd(38)} ${pixels.padStart(20)}  styles:${styleChanges}`);
    for (const c of firstChanges) console.log(`       ${c}`);
  }
  await diffBrowser.close();

  console.log(
    bad === 0
      ? "\nIdentical: 0 pixels, 0 computed-style changes."
      : `\n${bad} route(s) changed. A speed change must not change any of them.`,
  );
  process.exit(bad === 0 ? 0 : 1);
}
