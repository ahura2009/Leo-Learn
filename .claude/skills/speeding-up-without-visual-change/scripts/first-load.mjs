#!/usr/bin/env node
/* First-load byte table for every built route.
 *
 *   node scripts/first-load.mjs --root out --snapshot baseline
 *   node scripts/first-load.mjs --compare baseline after
 *
 * Reads the HTML that will actually be served, resolves every <script src>
 * and <link rel="stylesheet">, and reports raw + gzip bytes per route.
 * No network, no browser, no build — it only measures what the build emitted.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);

const root = path.resolve(opt("root", "out"));
const snapshotDir = path.resolve(opt("dir", "work/speed"));
const toSnapshot = opt("snapshot", null);
const compareFrom = opt("compare", null);
const compareTo = args[args.indexOf("--compare") + 2];

if (!fs.existsSync(root)) {
  console.error(`No build at ${root}. Run a clean build first.`);
  process.exit(2);
}

/* ---------- index every emitted file so refs resolve regardless of basePath ---------- */

const index = new Map(); // normalized relative path -> absolute path
const basenames = new Map(); // basename -> [absolute paths]

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs);
    else {
      const rel = path.relative(root, abs).split(path.sep).join("/");
      index.set(rel, abs);
      const list = basenames.get(entry.name) ?? [];
      list.push(abs);
      basenames.set(entry.name, list);
    }
  }
}
walk(root);

/* Server mode emits HTML in .next/server/app; its chunks live in .next/static. */
const siblingStatic = path.resolve(root, "..", "static");
if (fs.existsSync(siblingStatic)) {
  for (const entry of fs.readdirSync(siblingStatic, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const abs = path.join(siblingStatic, entry.name);
    const rel = `static/${entry.name}`;
    index.set(rel, abs);
  }
  // one level deeper is enough for chunks/ and css/ and media/
  for (const sub of ["chunks", "css", "media"]) {
    const dir = path.join(siblingStatic, sub);
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile()) index.set(`static/${sub}/${entry.name}`, path.join(dir, entry.name));
    }
  }
}

function resolveRef(ref) {
  const clean = ref.split("?")[0].split("#")[0];
  const normalized = clean.replace(/^https?:\/\/[^/]+/, "").replace(/^\/+/, "");

  // Find the framework-relative anchor, so /Leo-Learn/_next/... still resolves.
  const nextAt = normalized.indexOf("_next/");
  if (nextAt !== -1) {
    const rel = normalized.slice(nextAt);
    if (index.has(rel)) return index.get(rel);
    const withoutPrefix = rel.slice("_next/".length);
    if (index.has(withoutPrefix)) return index.get(withoutPrefix);
    if (index.has(`static/${withoutPrefix.slice("static/".length)}`)) {
      return index.get(`static/${withoutPrefix.slice("static/".length)}`);
    }
  }

  // Public asset (image, font, json) served from the root of the build.
  if (index.has(normalized)) return index.get(normalized);

  const name = path.posix.basename(normalized);
  const candidates = basenames.get(name);
  if (candidates?.length === 1) return candidates[0];
  return null;
}

const sizeCache = new Map();
function sizes(abs) {
  if (!sizeCache.has(abs)) {
    const buf = fs.readFileSync(abs);
    sizeCache.set(abs, { raw: buf.length, gz: zlib.gzipSync(buf, { level: 9 }).length });
  }
  return sizeCache.get(abs);
}

/* ---------- collect refs per route ---------- */

const TAG = /<(script|link)\b[^>]*>/gi;
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? m[1] : null;
};

function routeOf(abs) {
  const rel = path.relative(root, abs).split(path.sep).join("/");
  if (rel === "index.html" || rel.endsWith("/index.html")) {
    const dir = rel.slice(0, rel.length - "index.html".length).replace(/\/$/, "");
    return dir ? `/${dir}/` : "/";
  }
  return `/${rel.replace(/\.html$/, "")}/`;
}

const routes = {};
const unresolved = new Set();

for (const [rel, abs] of index) {
  if (!rel.endsWith(".html")) continue;
  const html = fs.readFileSync(abs, "utf8");
  const route = routeOf(abs);
  const buckets = { js: [], css: [], assets: [] };

  for (const match of html.matchAll(TAG)) {
    const tag = match[0];
    const isScript = match[1].toLowerCase() === "script";
    if (isScript) {
      const src = attr(tag, "src");
      if (!src) continue;
      if (attr(tag, "type")?.includes("json")) continue;
      const file = resolveRef(src);
      if (file) buckets.js.push(file);
      else unresolved.add(src);
    } else {
      if (attr(tag, "rel")?.toLowerCase() !== "stylesheet") continue;
      const href = attr(tag, "href");
      if (!href) continue;
      const file = resolveRef(href);
      if (file) buckets.css.push(file);
      else unresolved.add(href);
    }
  }

  const sum = (list) => {
    let raw = 0;
    let gz = 0;
    for (const f of new Set(list)) {
      const s = sizes(f);
      raw += s.raw;
      gz += s.gz;
    }
    return { raw, gz, count: new Set(list).size };
  };

  routes[route] = {
    js: [...new Set(buckets.js)].map((f) => ({
      file: path.relative(root, f).split(path.sep).join("/"),
      ...sizes(f),
    })),
    css: [...new Set(buckets.css)].map((f) => ({
      file: path.relative(root, f).split(path.sep).join("/"),
      ...sizes(f),
    })),
    totals: { js: sum(buckets.js), css: sum(buckets.css) },
  };
}

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

if (toSnapshot) {
  fs.mkdirSync(snapshotDir, { recursive: true });
  const file = path.join(snapshotDir, `${toSnapshot}.json`);
  fs.writeFileSync(file, JSON.stringify({ root, at: new Date().toISOString(), routes }, null, 2));
  console.log(`snapshot -> ${path.relative(process.cwd(), file)}  (${Object.keys(routes).length} routes)`);
}

/* ---------- print ---------- */

function printTable(rs) {
  const rows = Object.entries(rs).sort(([a], [b]) => a.localeCompare(b));
  const w = Math.max(...rows.map(([r]) => r.length), 5);
  console.log(
    `${"route".padEnd(w)}  ${"js raw".padStart(9)} ${"js gz".padStart(9)}  ${"css raw".padStart(9)} ${"css gz".padStart(9)}  #js #css`,
  );
  for (const [route, data] of rows) {
    console.log(
      `${route.padEnd(w)}  ${kb(data.totals.js.raw).padStart(9)} ${kb(data.totals.js.gz).padStart(9)}  ` +
        `${kb(data.totals.css.raw).padStart(9)} ${kb(data.totals.css.gz).padStart(9)}  ` +
        `${String(data.totals.js.count).padStart(3)} ${String(data.totals.css.count).padStart(4)}`,
    );
  }
}

function load(name) {
  const file = path.join(snapshotDir, `${name}.json`);
  if (!fs.existsSync(file)) {
    console.error(`No snapshot ${file}. Take one with --snapshot ${name} first.`);
    process.exit(2);
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

if (compareFrom && compareTo) {
  const a = load(compareFrom).routes;
  const b = load(compareTo).routes;
  const all = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  console.log(`\n${compareFrom} -> ${compareTo}\n`);
  console.log(`${"route".padEnd(34)} ${"js gz".padStart(14)} ${"css gz".padStart(14)}`);
  let regressed = 0;
  for (const route of all) {
    const fa = a[route];
    const fb = b[route];
    if (!fa || !fb) {
      console.log(`${route.padEnd(34)} ${(!fa ? "added" : "removed").padStart(14)}`);
      continue;
    }
    const deltaOf = (key) => {
      const before = fa.totals[key].gz;
      const after = fb.totals[key].gz;
      const delta = after - before;
      const pct = before ? (delta / before) * 100 : 0;
      return `${delta >= 0 ? "+" : ""}${(delta / 1024).toFixed(1)} KB ${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`;
    };
    const js = deltaOf("js");
    const css = deltaOf("css");
    if (fb.totals.js.gz > fa.totals.js.gz || fb.totals.css.gz > fa.totals.css.gz) regressed += 1;
    console.log(`${route.padEnd(34)} ${js.padStart(14)} ${css.padStart(14)}`);
  }
  console.log(
    regressed === 0
      ? "\nNo route got heavier."
      : `\n${regressed} route(s) got heavier — a speed change must not add bytes anywhere.`,
  );
} else {
  printTable(routes);
}

if (unresolved.size) {
  console.log(`\nunresolved refs (${unresolved.size}):`);
  for (const ref of unresolved) console.log(`  ${ref}`);
}

/* Largest chunks across the whole build, to spot what dominates. */
const all = new Map();
for (const data of Object.values(routes)) {
  for (const f of [...data.js, ...data.css]) all.set(f.file, f);
}
const top = [...all.values()].sort((x, y) => y.gz - x.gz).slice(0, 8);
console.log("\nlargest shared files (gzip):");
for (const f of top) console.log(`  ${kb(f.gz).padStart(9)}  ${f.file}`);
