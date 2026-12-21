// End-to-end embed check: loads every template inside real iframes, the way the StudioVertix
// viewer does, at 1440, 768 and 390 px wide, and verifies:
//   - framing headers (CSP frame-ancestors present, no X-Frame-Options), robots meta + header
//   - the template posts { type: "template-ready" } to the parent, with the right slug
//   - clicking an internal link posts { type: "template-navigate" } and stays inside the template
//   - no horizontal scrolling inside the iframe at any width
//   - external links open in a new tab; no console errors
//   - /templates.json is CORS-restricted to the main site
//
//   npm run check
//
// It builds the site with a temporary extra parent origin (a local stand-in for the main site on
// port 4124), so run "npm run build" again afterwards before running thumbnails.

import { execSync, spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_PORT = 4125;
const PARENT_PORT = 4124;
const app = `http://localhost:${APP_PORT}`;
const parentOrigin = `http://localhost:${PARENT_PORT}`;
const widths = [
  { w: 1440, h: 900 },
  { w: 768, h: 1024 },
  { w: 390, h: 844 },
];

const failures = [];
const fail = (msg) => {
  failures.push(msg);
  console.log(`  ✗ ${msg}`);
};
const pass = (msg) => console.log(`  ✓ ${msg}`);

if (!process.argv.includes("--no-build")) {
  console.log(`Building with ${parentOrigin} as an extra allowed parent…`);
  execSync("npm run build", { cwd: root, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_EXTRA_PARENT_ORIGINS: parentOrigin } });
}

const server = spawn(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(APP_PORT)], { cwd: root, stdio: "ignore" });

// The stand-in "main site": a page that frames a template and records its messages.
const parent = http.createServer((req, res) => {
  const url = new URL(req.url, parentOrigin);
  const src = url.searchParams.get("src") || "";
  const w = url.searchParams.get("w") || "1440";
  const h = url.searchParams.get("h") || "900";
  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<!doctype html><body style="margin:0"><iframe id="f" src="${app}${src}" width="${w}" height="${h}" style="border:0"></iframe>
<script>window.messages=[];addEventListener("message",e=>{if(e.origin==="${app}")messages.push(e.data)});</script></body>`);
});
parent.listen(PARENT_PORT);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${app}/robots.txt`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("App server did not start");
}

try {
  await waitForServer();

  console.log("\nHeaders and manifest");
  const manifestRes = await fetch(`${app}/templates.json`);
  const manifest = await manifestRes.json();
  const acao = manifestRes.headers.get("access-control-allow-origin");
  acao && acao !== "*" ? pass(`templates.json CORS: ${acao}`) : fail(`templates.json CORS header is "${acao}"`);
  const robots = await (await fetch(`${app}/robots.txt`)).text();
  /Disallow:\s*\/\s*$/m.test(robots) ? pass("robots.txt disallows everything") : fail("robots.txt does not disallow /");

  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

  for (const t of manifest.templates) {
    console.log(`\n${t.slug}`);
    for (const p of t.pages) {
      const res = await fetch(`${app}/t/${t.slug}${p.path === "/" ? "" : p.path}`);
      const csp = res.headers.get("content-security-policy") || "";
      const html = await res.text();
      if (!csp.includes("frame-ancestors")) fail(`${p.path}: missing CSP frame-ancestors`);
      if (res.headers.get("x-frame-options")) fail(`${p.path}: sends X-Frame-Options`);
      if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) fail(`${p.path}: missing robots meta`);
    }
    pass(`${t.pages.length} page(s): CSP frame-ancestors, no X-Frame-Options, noindex`);

    for (const { w, h } of widths) {
      const page = await browser.newPage({ viewport: { width: w + 40, height: h + 40 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(`${parentOrigin}/?src=/t/${t.slug}&w=${w}&h=${h}`);
      await page.waitForFunction(() => window.messages.some((m) => m.type === "template-ready"), null, { timeout: 30000 }).catch(() => {});
      const msgs = await page.evaluate(() => window.messages);
      const ready = msgs.find((m) => m.type === "template-ready");
      if (!ready || ready.slug !== t.slug) fail(`${w}px: no template-ready from ${t.slug}`);

      const frame = page.frames().find((fr) => fr.url().startsWith(`${app}/t/${t.slug}`));
      if (!frame) {
        fail(`${w}px: template iframe did not load`);
        await page.close();
        continue;
      }
      let overflow = 0;
      for (const p of t.pages) {
        if (p.path !== "/") await frame.goto(`${app}/t/${t.slug}${p.path}`, { waitUntil: "load" });
        const o = await frame.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (o > 0) fail(`${w}px ${p.path}: horizontal overflow of ${o}px inside the iframe`);
        overflow = Math.max(overflow, o);
      }
      if (t.pages.length > 1) {
        await frame.goto(`${app}/t/${t.slug}`, { waitUntil: "load" });
        await page.evaluate(() => (window.messages = []));
      }

      const external = await frame.evaluate(() =>
        [...document.querySelectorAll('a[href^="http"]')].filter((a) => new URL(a.href).origin !== location.origin && (a.target !== "_blank" || !/noopener/.test(a.rel))).map((a) => a.href),
      );
      if (external.length) fail(`${w}px: external links without target=_blank rel=noopener: ${external.join(", ")}`);

      if (w === 1440 && t.pages.length > 1) {
        const target = t.pages[1].path;
        await frame.click(`a[href="/t/${t.slug}${target}"]`);
        await page.waitForFunction((path) => window.messages.some((m) => m.type === "template-navigate" && m.path === path), target, { timeout: 15000 }).catch(() => {});
        const nav = (await page.evaluate(() => window.messages)).find((m) => m.type === "template-navigate");
        nav && nav.path === target ? pass(`template-navigate posted for ${target}`) : fail(`no template-navigate for ${target}`);
      }
      if (errors.length) fail(`${w}px: console errors: ${errors.join(" | ")}`);
      else if (ready && overflow <= 0) pass(`${w}px: template-ready, no overflow on ${t.pages.length} page(s), no errors`);
      await page.close();
    }
  }
  await browser.close();
} finally {
  server.kill();
  parent.close();
}

console.log(failures.length ? `\n${failures.length} problem(s) found.` : "\nAll embed checks passed.");
process.exit(failures.length ? 1 : 0);
