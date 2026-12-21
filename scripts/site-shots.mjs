// Full-page screenshots in the format the StudioVertix main site uses for its template cards and carousel:
//
//   <out>/template-shots/<slug>.jpg          1280 px wide, the whole home page
//   <out>/template-shots-mobile/<slug>.jpg   780 px wide (390 px at 2x), cut at 11000 px tall
//
//   npm run build && npm run site-shots -- --out "../Business Website/mockup-templates/portfolio/public" [slug …]
//
// Copy the files into the main site's public/ folder (or point --out at it) and commit them there.
// Uses Playwright's Chromium, or set CHROME to the path of a Chrome/Chromium executable.

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
if (outIdx === -1 || !args[outIdx + 1]) {
  console.error('Pass --out <folder>, e.g. --out "../Business Website/mockup-templates/portfolio/public".');
  process.exit(1);
}
const out = path.resolve(args[outIdx + 1]);
const only = args.filter((a, i) => i !== outIdx && i !== outIdx + 1);
if (!fs.existsSync(path.join(root, ".next", "BUILD_ID"))) {
  console.error('No production build found. Run "npm run build" first.');
  process.exit(1);
}

const slugs = fs
  .readdirSync(path.join(root, "templates"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
  .map((d) => d.name)
  .filter((s) => only.length === 0 || only.includes(s));

const port = Number(process.env.SHOTS_PORT || 4126);
const base = `http://localhost:${port}`;
const server = spawn(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(port)], {
  cwd: root,
  stdio: "ignore",
});

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${base}/robots.txt`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server did not start");
}

/** Load every lazy image (scroll through the page), then hide fixed bars so they don't float mid-shot. */
async function settle(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.7)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    // Only images that are shown: lazy photos in hidden tab panels never load. Give up after 10 s.
    const shown = [...document.images].filter((i) => i.getClientRects().length > 0 && !i.complete);
    await Promise.race([
      Promise.all(
        shown.map(
          (i) =>
            new Promise((done) => {
              i.addEventListener("load", done, { once: true });
              i.addEventListener("error", done, { once: true });
            }),
        ),
      ),
      new Promise((r) => setTimeout(r, 10000)),
    ]);
    await document.fonts.ready;
    for (const el of document.querySelectorAll("body *")) {
      if (getComputedStyle(el).position === "fixed") el.style.display = "none";
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

try {
  await waitForServer();
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const dir of ["template-shots", "template-shots-mobile"]) fs.mkdirSync(path.join(out, dir), { recursive: true });
  for (const slug of slugs) {
    for (const v of [
      { dir: "template-shots", width: 1280, height: 800, scale: 1, maxHeight: Infinity },
      { dir: "template-shots-mobile", width: 390, height: 844, scale: 2, maxHeight: 11000 },
    ]) {
      const page = await browser.newPage({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.scale });
      await page.goto(`${base}/t/${slug}`, { waitUntil: "networkidle" });
      await settle(page);
      const png = await page.screenshot({ type: "png", fullPage: true });
      const img = sharp(png);
      const { width, height } = await img.metadata();
      const file = path.join(out, v.dir, `${slug}.jpg`);
      await img
        .extract({ left: 0, top: 0, width, height: Math.min(height, v.maxHeight) })
        .jpeg({ quality: 78, mozjpeg: true })
        .toFile(file);
      console.log(`  ✓ ${file} (${width}×${Math.min(height, v.maxHeight)})`);
      await page.close();
    }
  }
  await browser.close();
} finally {
  server.kill();
}
