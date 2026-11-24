#!/usr/bin/env node
/**
 * Regenerate the Markdown CV and check the PDF, both from app/data
 * (see app/data/resume.ts):
 *   1. /resume.md  -> Denis_Choirul_Ramadhani_CV.md
 *   2. /resume.pdf -> ATS check: the text layer has the name and every
 *      section, in order, with no hyphen-split words. The PDF itself is
 *      rendered on request, so nothing is written for it.
 *
 * Needs the site running (`pnpm dev`). Override with CV_BASE_URL.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const BASE = process.env.CV_BASE_URL ?? "http://localhost:3000";
const MD_OUT = resolve("Denis_Choirul_Ramadhani_CV.md");
const SECTIONS = ["SUMMARY", "SKILLS", "EXPERIENCE", "SELECTED PROJECTS", "EDUCATION", "LANGUAGES"];

function fail(msg) {
  console.error(`\n✗ ${msg}`);
  process.exit(1);
}

function has(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function get(path) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`);
  } catch {
    fail(`Can't reach ${BASE}. Start the site first: pnpm dev`);
  }
  if (!res.ok) fail(`${BASE}${path} returned ${res.status}`);
  return res;
}

// 1. Markdown
const md = await (await get("/resume.md")).text();
writeFileSync(MD_OUT, md);
console.log(`✓ ${MD_OUT}`);

// 2. ATS check on the live PDF (needs poppler-utils: pdftotext, pdfinfo)
if (!has("pdftotext")) {
  console.warn("! pdftotext not installed, skipped the PDF ATS check.");
  process.exit(0);
}
const dir = mkdtempSync(join(tmpdir(), "cv-"));
const pdfPath = join(dir, "resume.pdf");
try {
  writeFileSync(pdfPath, Buffer.from(await (await get("/resume.pdf")).arrayBuffer()));
  // -raw follows the content stream order, closest to how ATS parsers read
  const text = execFileSync("pdftotext", ["-raw", pdfPath, "-"]).toString();

  const name = md.match(/^# (.+)$/m)?.[1];
  if (name && !text.includes(name)) fail(`PDF text is missing the name "${name}".`);
  let last = -1;
  for (const s of SECTIONS) {
    const at = text.indexOf(s);
    if (at === -1) fail(`PDF text is missing the "${s}" heading.`);
    if (at < last) fail(`"${s}" is out of order in the PDF text.`);
    last = at;
  }
  const split = text.split("\n").filter((l) => /[a-z]-$/.test(l));
  if (split.length) fail(`PDF hyphenates words at line ends:\n  ${split.join("\n  ")}`);

  const pages = has("pdfinfo")
    ? execFileSync("pdfinfo", [pdfPath]).toString().match(/Pages:\s+(\d+)/)?.[1]
    : "?";
  console.log(
    `✓ ${BASE}/resume.pdf ATS check: text readable, ${SECTIONS.length} sections in order, no split words, ${pages} page(s)`,
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
