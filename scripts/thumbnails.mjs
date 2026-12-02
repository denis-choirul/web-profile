#!/usr/bin/env node
/**
 * Render project card thumbnails: thumbnails/<slug>/index.html (1600x1000)
 * -> public/work/<slug>.png. Point the project's `thumbnail` field in
 * app/data/projects.ts at "/work/<slug>.png".
 *
 *   bun run thumbnails          render all
 *   bun run thumbnails zelio    render one
 *
 * Needs Chrome/Chromium (override with CHROME=/path). No dev server needed:
 * each thumbnail is a self-contained HTML page with its own assets.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SRC = resolve("thumbnails");
const OUT = resolve("public/work");
const [W, H] = [1600, 1000];

function findChrome() {
  for (const c of [process.env.CHROME, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean)) {
    try {
      execFileSync(c, ["--version"], { stdio: "ignore" });
      return c;
    } catch {}
  }
  console.error("✗ Chrome/Chromium not found. Set CHROME=/path/to/chrome.");
  process.exit(1);
}

const only = process.argv[2];
const slugs = readdirSync(SRC, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(SRC, d.name, "index.html")))
  .map((d) => d.name)
  .filter((s) => !only || s === only);
if (!slugs.length) {
  console.error(`✗ No thumbnail source${only ? ` for "${only}"` : ""} in thumbnails/.`);
  process.exit(1);
}

const chrome = findChrome();
mkdirSync(OUT, { recursive: true });
for (const slug of slugs) {
  const out = join(OUT, `${slug}.png`);
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=1",
    `--window-size=${W},${H}`,
    "--virtual-time-budget=5000",
    `--screenshot=${out}`,
    pathToFileURL(join(SRC, slug, "index.html")).href,
  ], { stdio: "ignore" });
  console.log(`✓ ${out}`);
}

// next/image caches optimized images by URL, so a re-rendered thumbnail with
// the same filename would keep showing the old one in `bun run dev`.
for (const dir of [".next/dev/cache/images", ".next/cache/images"]) {
  rmSync(resolve(dir), { recursive: true, force: true });
}
console.log("✓ cleared the dev image cache (reload the page)");
