#!/usr/bin/env node
/**
 * Capture screenshots of a running app with headless Chrome (DevTools
 * protocol, no extra dependencies).
 *
 *   bun run capture zelio                 every shot in captures/zelio.json
 *   bun run capture zelio d-home m-rmbg   only these shots (by name)
 *   bun run capture --url <url> --out <file> [--mobile] [--full] [--hires]
 *                                      one-off shot, e.g. to review a page of
 *                                      this site (--full = whole page). 1x
 *                                      pixels unless --hires, to keep review
 *                                      images small.
 *
 * Config (captures/<slug>.json):
 *   {
 *     "project": "/path/to/app", "start": "bun run dev --port 3100",  // notes for humans
 *     "baseUrl": "http://localhost:3100/en",
 *     "shots": [
 *       {
 *         "name": "d-home",                 // used for filtering + contact sheet
 *         "path": "/",                      // appended to baseUrl
 *         "viewport": "desktop",            // desktop 1440x900@2 | mobile 390x844@3
 *         "before": "http://localhost:3100/login-as/demo",  // optional, URL visited first (log in as a demo user)
 *         "out": ["thumbnails/zelio/screens/d-home.png"],  // .png or .jpg
 *         "upload": ["/abs/or/repo-relative/file.jpg"],    // optional, first file input
 *         "actions": [                      // optional, run in order
 *           { "click": "Compress" },        // button/link by exact visible text
 *           { "fill": "example\\.com", "value": "https://..." },  // input by placeholder/name/type/aria-label regex
 *           { "wait": 5000 },
 *           { "eval": "localStorage.setItem('k', 'v'); location.reload()" },  // raw JS
 *           { "scrollTo": "Sample results", "offset": 120 }       // heading text regex
 *         ]
 *       }
 *     ]
 *   }
 *
 * Every shot hides the Next.js dev indicator and emulates light mode with
 * reduced motion. After a config run, a low-res contact sheet of all outputs
 * is written to .captures/<slug>-contact.jpg for a cheap review.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, isAbsolute, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false },
  mobile: { width: 390, height: 844, deviceScaleFactor: 3, mobile: true },
};
const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}

/* ---------- Chrome over the DevTools protocol ---------- */

async function openChrome() {
  const bin = process.env.CHROME ?? "google-chrome";
  const port = 9300 + Math.floor(Math.random() * 600);
  const proc = spawn(
    bin,
    ["--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", `--remote-debugging-port=${port}`, "about:blank"],
    { stdio: "ignore" },
  );
  proc.on("error", () => fail(`Can't start ${bin}. Set CHROME=/path/to/chrome.`));
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = list.find((t) => t.type === "page");
    } catch {}
    if (!target) await sleep(200);
  }
  if (!target) fail("Chrome did not start.");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "eval failed");
    return r.result.value;
  };
  await send("Page.enable");
  await send("DOM.enable");
  return { send, evaluate, close: () => (ws.close(), proc.kill()) };
}

const HIDE_DEV = `document.querySelectorAll("nextjs-portal").forEach((e) => e.remove())`;

const ACTIONS = {
  click: (a) => `(() => {
    const el = [...document.querySelectorAll("button, a, [role=button]")]
      .find((e) => e.textContent.trim() === ${JSON.stringify(a.click)});
    if (!el) throw new Error("click: no element with text " + ${JSON.stringify(a.click)});
    el.click();
  })()`,
  fill: (a) => `(() => {
    const re = new RegExp(${JSON.stringify(a.fill)});
    const el = [...document.querySelectorAll("input, textarea")].find((e) =>
      [e.placeholder, e.name, e.type, e.getAttribute("aria-label")].some((v) => v && re.test(v)));
    if (!el) throw new Error("fill: no input whose placeholder, name, type, or aria-label matches " + re);
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, "value").set.call(el, ${JSON.stringify(a.value ?? "")});
    el.dispatchEvent(new Event("input", { bubbles: true }));
  })()`,
  eval: (a) => a.eval, // raw JS, e.g. set localStorage before a reload
  scrollTo: (a) => `(() => {
    const re = new RegExp(${JSON.stringify(a.scrollTo)}, "i");
    const el = [...document.querySelectorAll("h1, h2, h3")].find((e) => re.test(e.textContent));
    if (!el) throw new Error("scrollTo: no heading matching " + re);
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - ${Number(a.offset ?? 120)});
  })()`,
};

async function shoot(chrome, { url, before, viewport = "desktop", out, upload, actions = [], full = false, settle = 6000, scale }) {
  const vp = VIEWPORTS[viewport] ?? fail(`unknown viewport "${viewport}"`);
  await chrome.send("Emulation.setDeviceMetricsOverride", { ...vp, ...(scale && { deviceScaleFactor: scale }) });
  await chrome.send("Emulation.setUserAgentOverride", { userAgent: vp.mobile ? MOBILE_UA : "" });
  await chrome.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: "light" },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });
  if (before) {
    // e.g. a login URL: Chrome keeps the session cookie for the shots that follow
    await chrome.send("Page.navigate", { url: before });
    await sleep(2500);
  }
  await chrome.send("Page.navigate", { url });
  await sleep(settle);
  await chrome.evaluate(HIDE_DEV);

  if (upload?.length) {
    const { root } = await chrome.send("DOM.getDocument", { depth: -1, pierce: true });
    const { nodeId } = await chrome.send("DOM.querySelector", { nodeId: root.nodeId, selector: 'input[type="file"]' });
    if (!nodeId) throw new Error("upload: no file input on the page");
    await chrome.send("DOM.setFileInputFiles", { nodeId, files: upload });
    await sleep(2500);
  }
  for (const a of actions) {
    if (a.wait) await sleep(a.wait);
    else {
      const kind = Object.keys(ACTIONS).find((k) => k in a);
      if (!kind) throw new Error(`unknown action ${JSON.stringify(a)}`);
      await chrome.evaluate(ACTIONS[kind](a));
      await sleep(800);
    }
  }
  if (full) {
    // walk the page so scroll-triggered reveals fire, then return to the top
    await chrome.evaluate(`(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      scrollTo(0, 0);
    })()`);
    await sleep(1200);
  }
  await chrome.evaluate(HIDE_DEV);

  const exts = new Set(out.map((f) => (/\.jpe?g$/i.test(f) ? "jpg" : extname(f).toLowerCase())));
  if (exts.size > 1) throw new Error(`"out" files must share one format: ${out.join(", ")}`);
  const jpeg = exts.has("jpg");
  const { data } = await chrome.send("Page.captureScreenshot", {
    format: jpeg ? "jpeg" : "png",
    ...(jpeg && { quality: 88 }),
    captureBeyondViewport: full,
  });
  for (const file of out) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(data, "base64"));
    console.log(`✓ ${file}`);
  }
}

async function contactSheet(chrome, slug, files) {
  const html = `<!doctype html><html><body style="margin:0;padding:16px;background:#888;font:12px sans-serif;
    display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;width:1568px">${files
      .map(
        (f) => `<figure style="margin:0;background:#fff;padding:4px"><img src="${pathToFileURL(resolve(f)).href}"
          style="display:block;height:${/[\\/]m-|mobile/.test(f) ? 360 : 240}px"><figcaption>${f.split(/[\\/]/).pop()}</figcaption></figure>`,
      )
      .join("")}</body></html>`;
  mkdirSync(".captures", { recursive: true });
  const page = resolve(`.captures/${slug}-contact.html`);
  writeFileSync(page, html);
  await chrome.send("Emulation.setDeviceMetricsOverride", { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
  await chrome.send("Page.navigate", { url: pathToFileURL(page).href });
  await sleep(1500);
  const { data } = await chrome.send("Page.captureScreenshot", { format: "jpeg", quality: 70, captureBeyondViewport: true });
  const out = `.captures/${slug}-contact.jpg`;
  writeFileSync(out, Buffer.from(data, "base64"));
  console.log(`✓ ${out} (review this one: one low-res image of every shot)`);
}

/* ---------- CLI ---------- */

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};

const chrome = await openChrome();
try {
  if (flag("--url")) {
    const out = flag("--out") ?? fail("--out is required with --url");
    await shoot(chrome, {
      url: flag("--url"),
      viewport: args.includes("--mobile") ? "mobile" : "desktop",
      out: [out],
      full: args.includes("--full"),
      scale: args.includes("--hires") ? undefined : 1,
    });
  } else {
    const slug = args[0] ?? fail("usage: bun run capture <slug> [shot names...]");
    const file = resolve(`captures/${slug}.json`);
    if (!existsSync(file)) fail(`No config at captures/${slug}.json`);
    const config = JSON.parse(readFileSync(file, "utf8"));
    const only = args.slice(1);
    const shots = config.shots.filter((s) => !only.length || only.includes(s.name));
    if (!shots.length) fail(`No shots named ${only.join(", ")}`);
    try {
      await fetch(config.baseUrl);
    } catch {
      fail(`Can't reach ${config.baseUrl}. Start the app first.`);
    }
    for (const s of shots) {
      const upload = s.upload?.map((f) => (isAbsolute(f) ? f : resolve(f)));
      await shoot(chrome, { ...s, upload, url: config.baseUrl + (s.path ?? "") });
    }
    await contactSheet(chrome, slug, shots.map((s) => s.out[0]));
  }
} catch (e) {
  chrome.close();
  fail(e.message);
}
chrome.close();
