/* Resolve playwright-core without adding it to the project's dependencies.
 * Order: normal resolution -> global npm root -> npx cache.
 * Any of those is fine; a browser channel (msedge/chrome) must exist.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

function packageEntry(dir) {
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
  const main = pkg.main ?? "index.js";
  return path.join(dir, main);
}

function scan(dir, depth, found) {
  if (depth > 4 || !fs.existsSync(dir)) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const abs = path.join(dir, entry.name);
    if (entry.name === "playwright-core" || entry.name === "playwright") {
      found.push(abs);
      continue;
    }
    if (entry.name === "node_modules" || entry.name.startsWith("@") || depth < 2) {
      scan(abs, depth + 1, found);
    }
  }
}

export async function loadPlaywright() {
  const normalize = (mod) => {
    /* playwright-core is CJS: importing it by absolute path may expose the
     * API only on .default, so hand back whichever one has chromium. */
    if (mod?.chromium) return mod;
    if (mod?.default?.chromium) return mod.default;
    return null;
  };

  for (const spec of ["playwright-core", "playwright"]) {
    try {
      const mod = normalize(await import(spec));
      if (mod) return mod;
    } catch {
      /* keep looking */
    }
  }

  const roots = [];
  if (process.env.LOCALAPPDATA) roots.push(path.join(process.env.LOCALAPPDATA, "npm-cache", "_npx"));
  if (process.env.HOME) roots.push(path.join(process.env.HOME, ".npm", "_npx"));
  try {
    roots.push(execSync("npm root -g", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim());
  } catch {
    /* npm not on PATH */
  }

  for (const root of roots) {
    const found = [];
    scan(root, 0, found);
    for (const dir of found) {
      try {
        const mod = normalize(await import(pathToFileURL(packageEntry(dir)).href));
        if (mod) return mod;
      } catch {
        /* try the next candidate */
      }
    }
  }

  throw new Error(
    "playwright-core not found. Install it (npm i -D playwright-core) or run the script on a machine that has it.",
  );
}
