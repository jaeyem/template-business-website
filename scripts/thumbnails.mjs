// Generates public/thumbnails/<slug>.webp (1280x800) for every template.
//
//   npm run build && npm run thumbnails            # all templates
//   npm run thumbnails -- plumber-modern           # just one
//
// Starts the production server on a spare port, takes a 1280x800 screenshot of each template's
// home page, converts it to WebP and stops the server. Commit the generated files.
// Uses Playwright's Chromium (run "npx playwright install chromium" once), or set CHROME to the
// path of any Chromium/Chrome executable.

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "thumbnails");
const port = Number(process.env.THUMB_PORT || 4123);
const base = `http://localhost:${port}`;

if (!fs.existsSync(path.join(root, ".next", "BUILD_ID"))) {
  console.error('No production build found. Run "npm run build" first.');
  process.exit(1);
}

const only = process.argv.slice(2);
const slugs = fs
  .readdirSync(path.join(root, "templates"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
  .map((d) => d.name)
  .filter((s) => only.length === 0 || only.includes(s));

const server = spawn(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(port)], {
  cwd: root,
  stdio: "ignore",
});

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${base}/robots.txt`);
      if (r.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server did not start");
}

try {
  await waitForServer();
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  for (const slug of slugs) {
    await page.goto(`${base}/t/${slug}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].filter((i) => i.getBoundingClientRect().top < 800).every((i) => i.complete), null, { timeout: 60000 });
    await page.waitForTimeout(300);
    const png = await page.screenshot({ type: "png" });
    const file = path.join(outDir, `${slug}.webp`);
    await sharp(png).resize(1280, 800).webp({ quality: 80 }).toFile(file);
    console.log(`  ✓ ${path.relative(root, file)}`);
  }
  await browser.close();
} finally {
  server.kill();
}
