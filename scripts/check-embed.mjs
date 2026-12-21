// End-to-end check of everything the StudioVertix live-preview viewer relies on. It builds the
// site, serves it, and loads every template inside real iframes (the way the viewer does) at
// 1440, 768 and 390 px. It checks:
//
//   Headers     CSP frame-ancestors (www + non-www main site) on every page, no X-Frame-Options,
//               X-Robots-Tag, robots meta on every page, robots.txt disallows everything
//   Manifest    every v1 field present with its type, CORS answers each allowed origin (and no
//               other), s-maxage=300 + stale-while-revalidate, every URL in it returns 200
//   Events      template-ready exactly once per load, not before load/fonts/first-screen images;
//               viewer-hello is answered; viewer-device sets data-viewer-device (parent only);
//               template-navigate on link clicks, back and forward
//   Links       external links open a new tab with rel="noopener noreferrer"; tel:/mailto: links
//               left alone; no link targets _top/_parent
//   Layout      no sideways scroll on any page at any width; fixed bars never cover the footer or
//               form buttons; no vh units in template CSS
//   Menus       (390 px) mobile menu opens, traps Tab, closes on Escape and on link click
//   Widgets     tabs, carousels, lightboxes, dialogs, filters, fee estimator, ZIP checker
//   Forms       empty submit shows errors; filled submit shows success ending with
//               "Demo, nothing was sent."; no request other than GET is ever made
//   Clean       no console errors or warnings, no third-party requests or scripts
//   Speed       first-screen hero image not lazy, below-the-fold images lazy, fonts preloaded
//   Isolation   no stylesheet is shared between templates or with the internal pages
//   A11y        axe-core WCAG 2.1 A/AA (contrast, alt text, labels, ARIA) at 1440 and 390 px
//
//   npm run check                 build, then check
//   npm run check -- --no-build   reuse the current build (it must have been made by this script)
//
// It builds with a temporary extra parent origin (a local stand-in for the main site on port
// 4124), so run "npm run build" again afterwards before running thumbnails.

import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_PORT = 4125;
const PARENT_PORT = 4124;
const app = `http://localhost:${APP_PORT}`;
// 127.0.0.1, not localhost: a different site from the app, so the template runs in its own cross-site
// frame (as on studiovertix.com) and site-isolation-only issues show up.
const parentOrigin = `http://127.0.0.1:${PARENT_PORT}`;
const MAIN = ["https://www.studiovertix.com", "https://studiovertix.com"];
const SLUGS = ["accounting-firm", "contractor-portfolio", "plumber-modern", "restaurant-classic", "salon-editorial"];
const DEMO_NOTE = "Demo, nothing was sent.";
const widths = [
  { w: 1440, h: 900 },
  { w: 768, h: 1024 },
  { w: 390, h: 844 },
];
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

/** Where each template's demo form lives, and its root element. */
const FORMS = {
  "accounting-firm": { path: "/contact", root: ".appt" },
  "contractor-portfolio": { path: "/contact", root: ".est" },
  "plumber-modern": { path: "/quote", root: ".quote" },
  "restaurant-classic": { path: "/reserve", root: ".rsv" },
  "salon-editorial": { path: "/", root: ".bk" },
};

const failures = [];
const fail = (msg) => {
  failures.push(msg);
  console.log(`  ✗ ${msg}`);
};
const pass = (msg) => console.log(`  ✓ ${msg}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!process.argv.includes("--no-build")) {
  console.log(`Building with ${parentOrigin} as an extra allowed parent…`);
  execSync("npm run build", { cwd: root, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_EXTRA_PARENT_ORIGINS: parentOrigin } });
}

const server = spawn(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(APP_PORT)], { cwd: root, stdio: "ignore" });

// The stand-in "main site": frames a template and records its messages with arrival times.
const parent = http.createServer((req, res) => {
  const url = new URL(req.url, parentOrigin);
  const src = url.searchParams.get("src") || "";
  const w = url.searchParams.get("w") || "1440";
  const h = url.searchParams.get("h") || "900";
  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<!doctype html><title>viewer</title><body style="margin:0"><iframe id="f" src="${app}${src}" width="${w}" height="${h}" style="border:0"></iframe>
<script>window.messages=[];addEventListener("message",e=>{if(e.origin==="${app}")messages.push({...e.data,at:Date.now()})});
window.hello=()=>document.getElementById("f").contentWindow.postMessage({type:"viewer-hello"},"${app}");
window.device=(d)=>document.getElementById("f").contentWindow.postMessage({type:"viewer-device",device:d},"${app}");</script></body>`);
});
parent.listen(PARENT_PORT);

// Runs in every frame: records (wall clock) when the page has loaded, its fonts are in and every
// image in the first screen is complete, so template-ready can be checked against it.
const FRAME_PROBE = `(() => {
  if (window === window.top) return;
  const done = () => document.readyState === "complete" && document.fonts.status === "loaded" &&
    [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.width && r.height && r.bottom > 0 && r.top < innerHeight; }).every((i) => i.complete);
  const tick = () => { if (done()) window.__settledAt = Date.now(); else requestAnimationFrame(tick); };
  addEventListener("load", () => requestAnimationFrame(tick));
})();`;

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${app}/robots.txt`)).ok) return;
    } catch {
      /* not up yet */
    }
    await sleep(500);
  }
  throw new Error("App server did not start");
}

const href = (slug, p = "/") => `/t/${slug}${p === "/" ? "" : p}`;

/** A page inside the stand-in viewer, with console, error and network watchers. */
async function openInViewer(browser, slug, p, { w, h }) {
  const context = await browser.newContext({ viewport: { width: w + 40, height: h + 40 } });
  await context.addInitScript(FRAME_PROBE);
  const page = await context.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push(`error: ${e}`));
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on("request", (r) => {
    const u = r.url();
    if (!u.startsWith(app) && !u.startsWith(parentOrigin) && !u.startsWith("data:")) problems.push(`third-party request: ${u}`);
    if (!["GET", "HEAD"].includes(r.method())) problems.push(`${r.method()} request sent: ${u}`);
  });
  await page.goto(`${parentOrigin}/?src=${href(slug, p)}&w=${w}&h=${h}`);
  await page.waitForFunction(() => window.messages.some((m) => m.type === "template-ready"), null, { timeout: 30000 }).catch(() => {});
  const frame = page.frames().find((fr) => fr.url().startsWith(`${app}/t/${slug}`));
  return { context, page, frame, problems };
}

const messages = (page) => page.evaluate(() => window.messages);
async function waitForMessage(page, type, pathWanted, count = 1) {
  await page
    .waitForFunction(([t, p, n]) => window.messages.filter((m) => m.type === t && (p === null || m.path === p)).length >= n, [type, pathWanted, count], { timeout: 15000 })
    .catch(() => {});
  return (await messages(page)).filter((m) => m.type === type && (pathWanted === null || m.path === pathWanted)).length >= count;
}

async function runAxe(frame) {
  await frame.evaluate(axeSource);
  return frame.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }, resultTypes: ["violations"] });
    return r.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
  });
}

/** Fill every empty visible field in root with valid demo data. */
async function fillVisible(frame, rootSel) {
  await frame.evaluate((sel) => {
    const root = document.querySelector(sel);
    if (!root) return;
    const visible = (el) => el.getClientRects().length > 0;
    const set = (el, value) => {
      const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
      el.dispatchEvent(new Event(el instanceof HTMLSelectElement ? "change" : "input", { bubbles: true }));
    };
    const groups = new Set();
    for (const el of root.querySelectorAll("input, select, textarea")) {
      if (el.disabled) continue;
      if (el.type === "radio") {
        if (groups.has(el.name)) continue;
        groups.add(el.name);
        const all = [...root.querySelectorAll(`input[type=radio][name="${el.name}"]`)];
        if (!all.some((r) => r.checked)) all.find((r) => !r.disabled)?.click();
        continue;
      }
      if (el.type === "checkbox") {
        if (!el.checked) el.click();
        continue;
      }
      if (!visible(el) || el.type === "hidden" || el.type === "range") continue;
      if (el.value) continue;
      if (el instanceof HTMLSelectElement) {
        const opt = [...el.options].find((o) => o.value && !o.disabled);
        if (opt) set(el, opt.value);
      } else if (el instanceof HTMLTextAreaElement) set(el, "Kitchen sink drains slowly and gurgles after the dishwasher runs.");
      else if (el.type === "email") set(el, "jordan.avery@example.com");
      else if (el.type === "tel") set(el, "(614) 555-0110");
      else if (el.type === "date") set(el, "2027-03-12");
      else if (el.type === "time") set(el, "18:30");
      else if (el.type === "number") set(el, el.min || "2");
      else if (/zip|postal/i.test(`${el.name} ${el.autocomplete} ${el.id}`) || el.maxLength === 5) set(el, "43201");
      else if (/name/i.test(`${el.name} ${el.autocomplete}`)) set(el, "Jordan Avery");
      else set(el, "Demo answer for the form");
    }
  }, rootSel);
}

/** The main action button in a form widget: the last visible, enabled, non-"Back" button. */
async function clickPrimary(frame, rootSel) {
  return frame.evaluate((sel) => {
    const root = document.querySelector(sel);
    const btns = [...root.querySelectorAll("button")].filter(
      (b) => b.getClientRects().length && !b.disabled && !/back|previous|fewer|more|−|\+/i.test(b.textContent + (b.getAttribute("aria-label") || "")),
    );
    const b = btns[btns.length - 1] || document.querySelector("button[form]");
    if (!b) return false;
    b.click();
    return true;
  }, rootSel);
}

try {
  await waitForServer();

  // ---------------------------------------------------------------- headers and manifest
  console.log("\nManifest, headers, robots");
  const manifestRes = await fetch(`${app}/templates.json`);
  const manifest = await manifestRes.json();
  const cc = manifestRes.headers.get("cache-control") || "";
  /s-maxage=300/.test(cc) && /stale-while-revalidate/.test(cc) ? pass(`templates.json cache: ${cc}`) : fail(`templates.json Cache-Control is "${cc}"`);
  for (const origin of [...MAIN, parentOrigin]) {
    for (const p of ["/templates.json", `/thumbnails/${SLUGS[0]}.webp`]) {
      const acao = (await fetch(`${app}${p}`, { headers: { origin } })).headers.get("access-control-allow-origin");
      if (acao !== origin) fail(`${p} from ${origin}: Access-Control-Allow-Origin is "${acao}"`);
    }
  }
  const evil = (await fetch(`${app}/templates.json`, { headers: { origin: "https://evil.example" } })).headers.get("access-control-allow-origin");
  if (evil === "*" || evil === "https://evil.example") fail(`templates.json allows a foreign origin (${evil})`);
  pass("CORS answers www, non-www and the test viewer, and no one else");

  const types = { version: "number", baseUrl: "string", allowedOrigin: "string", events: "object", templates: "object" };
  for (const [k, t] of Object.entries(types)) if (typeof manifest[k] !== t) fail(`manifest.${k} should be a ${t}`);
  if (manifest.version !== 1) fail(`manifest.version is ${manifest.version}`);
  if (manifest.allowedOrigin !== MAIN[0]) fail(`manifest.allowedOrigin is ${manifest.allowedOrigin}`);
  if (!MAIN.every((o) => manifest.allowedOrigins?.includes(o))) fail(`manifest.allowedOrigins doesn't list ${MAIN.join(" and ")}`);
  const tFields = { slug: "string", name: "string", business: "string", industry: "string", category: "string", description: "string", tags: "array", themeColor: "string", previewUrl: "string", thumbnailUrl: "string", thumbnail: "object", pages: "array" };
  const slugs = manifest.templates.map((t) => t.slug);
  for (const s of SLUGS) if (!slugs.includes(s)) fail(`manifest is missing template ${s}`);
  const local = (u) => u.replace(manifest.baseUrl, app);
  let urls = 0;
  for (const t of manifest.templates) {
    for (const [k, ty] of Object.entries(tFields)) if (ty === "array" ? !Array.isArray(t[k]) : typeof t[k] !== ty) fail(`${t.slug}.${k} should be a ${ty}`);
    if (t.thumbnail?.width !== 1280 || t.thumbnail?.height !== 800) fail(`${t.slug}.thumbnail is not 1280×800`);
    for (const p of t.pages) if (typeof p.title !== "string" || typeof p.path !== "string" || typeof p.url !== "string") fail(`${t.slug} page entry malformed`);
    for (const u of [t.previewUrl, t.thumbnailUrl, ...t.pages.map((p) => p.url)]) {
      urls++;
      const r = await fetch(local(u));
      if (r.status !== 200) fail(`${u} returned ${r.status}`);
    }
  }
  pass(`manifest v1 fields and types intact; ${urls} URLs all return 200`);

  const robots = await (await fetch(`${app}/robots.txt`)).text();
  /Disallow:\s*\/\s*$/m.test(robots) ? pass("robots.txt disallows everything") : fail("robots.txt does not disallow /");

  const allPaths = ["/", ...SLUGS.map((s) => `/preview/${s}`), "/does-not-exist"];
  for (const t of manifest.templates) for (const p of t.pages) allPaths.push(href(t.slug, p.path));
  const sheetsBy = {};
  for (const p of allPaths) {
    const res = await fetch(`${app}${p}`);
    const csp = res.headers.get("content-security-policy") || "";
    const html = await res.text();
    for (const o of MAIN) if (!csp.includes(o)) fail(`${p}: frame-ancestors doesn't include ${o}`);
    if (!csp.includes("frame-ancestors 'self'")) fail(`${p}: missing frame-ancestors 'self'`);
    if (res.headers.get("x-frame-options")) fail(`${p}: sends X-Frame-Options`);
    if (!/noindex/.test(res.headers.get("x-robots-tag") || "")) fail(`${p}: missing X-Robots-Tag`);
    if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) fail(`${p}: missing robots meta`);
    for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) if (/^https?:/.test(m[1]) && !m[1].startsWith(app)) fail(`${p}: third-party script ${m[1]}`);
    if (/googletagmanager|google-analytics|gtag\(|plausible|segment\.com|hotjar|intercom|crisp\.chat|tawk/i.test(html)) fail(`${p}: analytics or chat script found`);
    if (p.startsWith("/t/")) {
      if (!/<link rel="preload" href="[^"]+\.woff2" as="font"/.test(html)) fail(`${p}: no preloaded font`);
      if (!/data-template=/.test(html)) fail(`${p}: <html> lacks data-template`);
    }
    const key = p.startsWith("/t/") ? p.split("/")[2] : "internal";
    sheetsBy[key] ??= new Set();
    for (const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) sheetsBy[key].add(m[1]);
  }
  pass(`${allPaths.length} pages: CSP frame-ancestors (self, www, non-www), no X-Frame-Options, noindex meta + header, no third-party scripts, fonts preloaded`);

  const owners = {};
  for (const [key, set] of Object.entries(sheetsBy)) for (const s of set) (owners[s] ??= []).push(key);
  const shared = Object.entries(owners).filter(([, o]) => o.length > 1);
  shared.length ? shared.forEach(([s, o]) => fail(`stylesheet ${s} is shared by ${o.join(", ")}`)) : pass("isolation: no stylesheet is shared between templates or with internal pages");

  for (const s of SLUGS) {
    for (const file of fs.readdirSync(path.join(root, "templates", s)).filter((f) => f.endsWith(".css"))) {
      const css = fs.readFileSync(path.join(root, "templates", s, file), "utf8");
      if (/\d(?:\.\d+)?vh\b/.test(css)) fail(`templates/${s}/${file} uses vh units (use dvh/svh)`);
    }
  }

  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

  for (const t of manifest.templates) {
    console.log(`\n${t.slug}`);

    for (const size of widths) {
      const { w } = size;
      const pageProblems = [];
      const axeIssues = [];
      let overflow = 0;
      for (const p of t.pages) {
        const { context, page, frame, problems } = await openInViewer(browser, t.slug, p.path, size);
        if (!frame) {
          fail(`${w}px ${p.path}: template iframe did not load`);
          await context.close();
          continue;
        }
        // template-ready: once, after load + fonts + first-screen images, with the right slug and path.
        await sleep(1200);
        const readies = (await messages(page)).filter((m) => m.type === "template-ready");
        const settled = await frame.evaluate(() => window.__settledAt ?? null);
        if (readies.length !== 1) fail(`${w}px ${p.path}: ${readies.length} template-ready messages (want exactly 1)`);
        else {
          const r = readies[0];
          if (r.slug !== t.slug || r.path !== p.path) fail(`${w}px ${p.path}: template-ready says ${r.slug} ${r.path}`);
          if (settled === null) fail(`${w}px ${p.path}: page never settled (fonts/images)`);
          else if (r.at + 60 < settled) fail(`${w}px ${p.path}: template-ready came ${settled - r.at}ms before fonts/images were done`);
        }
        // viewer-hello is answered.
        await page.evaluate(() => window.hello());
        if (!(await waitForMessage(page, "template-ready", p.path, 2))) fail(`${w}px ${p.path}: no template-ready in reply to viewer-hello`);

        // viewer-device: phone and tablet hide the scrollbars; desktop brings them back; the template
        // itself (not its parent) can't set it.
        if (p.path === "/") {
          const deviceState = () =>
            frame.evaluate(() => [document.documentElement.dataset.viewerDevice ?? "", getComputedStyle(document.documentElement).scrollbarWidth]);
          await frame.evaluate(() => window.postMessage({ type: "viewer-device", device: "mobile" }, "*"));
          await sleep(100);
          const [selfSet] = await deviceState();
          if (selfSet) fail(`${w}px: viewer-device accepted from a source other than the parent`);
          for (const [d, want] of [["mobile", "none"], ["tablet", "none"], ["desktop", "auto"]]) {
            await page.evaluate((dev) => window.device(dev), d);
            await sleep(100);
            const [got, sw] = await deviceState();
            if (got !== d || sw !== want) fail(`${w}px: viewer-device ${d} gave data-viewer-device="${got}", scrollbar-width ${sw} (want ${want})`);
          }
        }

        const o = await frame.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (o > 0) fail(`${w}px ${p.path}: horizontal overflow of ${o}px inside the iframe`);
        overflow = Math.max(overflow, o);

        // Links.
        const bad = await frame.evaluate(() => {
          const out = [];
          const base = location.pathname.split("/").slice(0, 3).join("/");
          for (const a of document.querySelectorAll("a[href]")) {
            const u = new URL(a.href, location.href);
            const rel = (a.rel || "").split(/\s+/);
            if (/^https?:$/.test(u.protocol) && u.origin !== location.origin && (a.target !== "_blank" || !rel.includes("noopener") || !rel.includes("noreferrer"))) out.push(`external without target/rel: ${a.href}`);
            if (/^(tel|mailto|sms):$/.test(u.protocol) && a.target) out.push(`${u.protocol} link has target=${a.target}`);
            if (/^_(top|parent)$/i.test(a.target)) out.push(`link targets ${a.target}: ${a.href}`);
            if (u.origin === location.origin && u.pathname !== base && !u.pathname.startsWith(`${base}/`)) out.push(`internal link leaves the template: ${a.href}`);
          }
          return out;
        });
        bad.forEach((b) => fail(`${w}px ${p.path}: ${b}`));

        // Images: first-screen hero not lazy; images far below the fold lazy; optimized; alt present.
        const img = await frame.evaluate(() => {
          const out = [];
          const imgs = [...document.images].filter((i) => i.getClientRects().length);
          const first = imgs.filter((i) => i.getBoundingClientRect().top < innerHeight && i.getBoundingClientRect().bottom > 0);
          const biggest = first.sort((a, b) => b.width * b.height - a.width * a.height)[0];
          if (biggest && biggest.width * biggest.height > 60000 && biggest.loading === "lazy") out.push(`largest first-screen image is lazy: ${biggest.currentSrc}`);
          for (const i of imgs) {
            if (!i.hasAttribute("alt")) out.push(`image without alt: ${i.currentSrc}`);
            const top = i.getBoundingClientRect().top + scrollY;
            if (top > innerHeight * 2 && i.loading !== "lazy") out.push(`below-the-fold image not lazy: ${i.currentSrc.slice(0, 80)}`);
            if (i.currentSrc && !/\/_next\/image|\.(webp|avif|svg)|^data:/.test(i.currentSrc)) out.push(`image not optimized: ${i.currentSrc}`);
          }
          return out;
        });
        img.forEach((b) => fail(`${w}px ${p.path}: ${b}`));

        // Fixed bars never cover the end of the page.
        const covered = await frame.evaluate(async () => {
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 250));
          const bars = [...document.querySelectorAll("body *")].filter((el) => {
            const s = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            return s.position === "fixed" && r.height > 0 && r.bottom >= innerHeight - 1 && r.height < innerHeight / 2 && s.display !== "none" && s.visibility !== "hidden";
          });
          if (!bars.length) return null;
          const top = Math.min(...bars.map((b) => b.getBoundingClientRect().top));
          const last = [...document.querySelectorAll("footer p, footer a, footer li")].filter((e) => e.getClientRects().length).pop();
          const r = last?.getBoundingClientRect();
          return r && r.bottom > top + 1 ? `fixed bar covers the footer (${Math.round(r.bottom - top)}px)` : null;
        });
        if (covered) fail(`${w}px ${p.path}: ${covered}`);

        if (w !== 768) {
          const v = await runAxe(frame);
          axeIssues.push(...v.map((x) => `${p.path} ${x}`));
        }
        pageProblems.push(...problems.map((x) => `${p.path} ${x}`));
        await context.close();
      }
      axeIssues.forEach((x) => fail(`${w}px a11y: ${x}`));
      pageProblems.forEach((x) => fail(`${w}px console/network: ${x}`));
      if (!axeIssues.length && !pageProblems.length && overflow <= 0)
        pass(`${w}px: ${t.pages.length} page(s): one template-ready after fonts/images, hello answered, no overflow, links ok, clean console${w !== 768 ? ", axe clean" : ""}`);
    }

    // ------------------------------------------------------------ navigation incl. back/forward
    if (t.pages.length > 1) {
      const { context, page, frame, problems } = await openInViewer(browser, t.slug, "/", widths[0]);
      const target = t.pages[1].path;
      await frame.click(`header a[href="${href(t.slug, target)}"]`);
      const nav1 = await waitForMessage(page, "template-navigate", target);
      await frame.evaluate(() => history.back());
      const nav2 = await waitForMessage(page, "template-navigate", "/");
      await frame.evaluate(() => history.forward());
      const nav3 = await waitForMessage(page, "template-navigate", target, 2);
      const readies = (await messages(page)).filter((m) => m.type === "template-ready").length;
      nav1 && nav2 && nav3 && readies === 1
        ? pass(`template-navigate on click (${target}), back (/) and forward (${target}); no extra template-ready`)
        : fail(`navigation events: click=${nav1} back=${nav2} forward=${nav3} readies=${readies}`);
      if (!page.url().startsWith(parentOrigin)) fail("the parent page navigated");
      problems.forEach((x) => fail(`nav console/network: ${x}`));
      await context.close();
    }

    // ------------------------------------------------------------ mobile menu (390)
    {
      const { context, page, frame, problems } = await openInViewer(browser, t.slug, "/", widths[2]);
      const result = await frame.evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const toggle = document.querySelector(".hdr__toggle");
        const nav = document.getElementById(toggle?.getAttribute("aria-controls") || "");
        if (!toggle || !nav) return "no menu toggle";
        const shown = () => nav.getClientRects().length > 0 && getComputedStyle(nav).display !== "none";
        if (shown()) return "menu visible before opening";
        toggle.click();
        await wait(150);
        if (!shown() || toggle.getAttribute("aria-expanded") !== "true") return "menu did not open";
        toggle.focus();
        return null;
      });
      if (result) fail(`390px menu: ${result}`);
      else {
        let escaped = false;
        for (let i = 0; i < 12; i++) {
          await page.keyboard.press(i % 5 === 4 ? "Shift+Tab" : "Tab");
          const inside = await frame.evaluate(() => {
            const toggle = document.querySelector(".hdr__toggle");
            const nav = document.getElementById(toggle.getAttribute("aria-controls"));
            return document.activeElement === toggle || nav.contains(document.activeElement);
          });
          if (!inside) escaped = true;
        }
        if (escaped) fail("390px menu: Tab moves focus out of the open menu");
        await page.keyboard.press("Escape");
        const esc = await frame.evaluate(() => {
          const toggle = document.querySelector(".hdr__toggle");
          return toggle.getAttribute("aria-expanded") === "false" && document.activeElement === toggle;
        });
        if (!esc) fail("390px menu: Escape doesn't close it and return focus to the toggle");
        const linkClose = await frame.evaluate(async () => {
          const toggle = document.querySelector(".hdr__toggle");
          const nav = document.getElementById(toggle.getAttribute("aria-controls"));
          toggle.click();
          await new Promise((r) => setTimeout(r, 150));
          const link = [...nav.querySelectorAll("a[href]")].find((a) => a.getClientRects().length);
          link.click();
          await new Promise((r) => setTimeout(r, 600));
          return toggle.getAttribute("aria-expanded") === "false";
        });
        if (!linkClose) fail("390px menu: clicking a link doesn't close it");
        if (!escaped && esc && linkClose) pass("390px menu: opens, traps Tab, Escape closes and refocuses toggle, link click closes");
      }
      problems.forEach((x) => fail(`menu console/network: ${x}`));
      await context.close();
    }

    // ------------------------------------------------------------ widgets on every page
    for (const p of t.pages) {
      const { context, frame, problems } = await openInViewer(browser, t.slug, p.path, widths[0]);
      const r = await frame.evaluate(async () => {
        const wait = (ms) => new Promise((res) => setTimeout(res, ms));
        const out = { ok: [], bad: [] };
        // Tabs
        for (const list of document.querySelectorAll('[role="tablist"]')) {
          const tabs = [...list.querySelectorAll('[role="tab"]')];
          if (tabs.length < 2 || !list.getClientRects().length) continue;
          tabs[1].click();
          await wait(80);
          const panel = document.getElementById(tabs[1].getAttribute("aria-controls"));
          if (tabs[1].getAttribute("aria-selected") !== "true" || panel?.hidden) out.bad.push(`tabs "${list.getAttribute("aria-label")}" click`);
          tabs[1].focus();
          tabs[1].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
          await wait(80);
          const next = tabs[2 % tabs.length];
          if (next.getAttribute("aria-selected") !== "true") out.bad.push(`tabs "${list.getAttribute("aria-label")}" arrow key`);
          else out.ok.push("tabs");
        }
        // Carousels
        for (const c of document.querySelectorAll('[aria-roledescription="carousel"]')) {
          const next = c.querySelector('button[aria-label="Next slide"]');
          const track = c.querySelector("[tabindex]");
          if (!next || !track || next.disabled || !c.getClientRects().length) continue;
          const before = track.scrollLeft;
          next.click();
          await wait(700);
          if (track.scrollLeft <= before) out.bad.push(`carousel "${c.getAttribute("aria-label")}" next button`);
          else out.ok.push("carousel");
        }
        // Lightbox gallery
        const photo = document.querySelector('button[aria-label^="Open photo"]');
        if (photo) {
          photo.click();
          await wait(150);
          const d = document.querySelector("dialog[open]");
          const count = () => d?.textContent.match(/(\d+) \/ \d+/)?.[1];
          const c1 = count();
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
          await wait(100);
          if (!d || count() === c1) out.bad.push("lightbox open/next");
          d?.querySelector('button[aria-label="Close photo viewer"]')?.click();
          await wait(80);
          if (document.querySelector("dialog[open]")) out.bad.push("lightbox close");
          else out.ok.push("lightbox");
        }
        // Project filters + details dialog
        const filters = document.querySelectorAll(".filters button");
        if (filters.length > 1) {
          const n0 = document.querySelectorAll(".pcard").length;
          filters[1].click();
          await wait(120);
          const n1 = document.querySelectorAll(".pcard").length;
          filters[0].click();
          await wait(120);
          if (!(n1 < n0) || document.querySelectorAll(".pcard").length !== n0) out.bad.push("project filters");
          else out.ok.push("filters");
          document.querySelector(".pcard__btn").click();
          await wait(200);
          const d = document.querySelector("dialog[open]");
          if (!d) out.bad.push("project dialog open");
          d?.querySelector(".pm__close")?.click();
          await wait(120);
          if (document.querySelector("dialog[open]")) out.bad.push("project dialog close");
          else out.ok.push("project dialog");
        }
        // Fee estimator
        const range = document.querySelector(".est__range");
        const entity = document.querySelector(".est select");
        if (range && entity) {
          const before = range.textContent;
          const set = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
          set.call(entity, entity.options[entity.options.length - 1].value);
          entity.dispatchEvent(new Event("change", { bubbles: true }));
          await wait(100);
          range.textContent !== before ? out.ok.push("fee estimator") : out.bad.push("fee estimator doesn't update");
        }
        // ZIP checker
        for (const form of document.querySelectorAll("form.zip")) {
          const input = form.querySelector("input");
          const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
          const tryZip = async (z) => {
            set.call(input, z);
            input.dispatchEvent(new Event("input", { bubbles: true }));
            await wait(30);
            form.querySelector("button[type=submit]").click();
            await wait(80);
            return form.querySelector(".zip__result").textContent;
          };
          const a = await tryZip("43201");
          const b = await tryZip("99999");
          const c = await tryZip("12");
          if (/Yes, we cover/.test(a) && /outside/.test(b) && /5-digit/.test(c)) out.ok.push("ZIP checker");
          else out.bad.push(`ZIP checker: "${a}" / "${b}" / "${c}"`);
        }
        return out;
      });
      r.bad.forEach((b) => fail(`${p.path}: ${b}`));
      if (r.ok.length) pass(`${p.path}: ${[...new Set(r.ok)].join(", ")} work`);
      problems.forEach((x) => fail(`${p.path} widgets console/network: ${x}`));
      await context.close();
    }

    // ------------------------------------------------------------ demo form
    const form = FORMS[t.slug];
    for (const size of [widths[0], widths[2]]) {
      const { context, frame, problems } = await openInViewer(browser, t.slug, form.path, size);
      await frame.locator(form.root).first().scrollIntoViewIfNeeded();
      // Empty submit -> errors, no success.
      const before = await frame.evaluate((s) => document.querySelector(s).innerText, form.root);
      await clickPrimary(frame, form.root);
      await sleep(900);
      const afterEmpty = await frame.evaluate((s) => ({ text: document.querySelector(s).innerText, note: !!document.querySelector("[data-demo-note]") }), form.root);
      if (afterEmpty.note) fail(`${size.w}px form: an empty form "succeeded"`);
      else if (afterEmpty.text === before) fail(`${size.w}px form: an empty submit shows no error`);

      // The form's last button isn't covered by a fixed bar (390).
      if (size.w === 390) {
        const coveredBtn = await frame.evaluate((s) => {
          const root = document.querySelector(s);
          const btns = [...root.querySelectorAll("button")].filter((b) => b.getClientRects().length);
          const b = btns[btns.length - 1];
          b.scrollIntoView({ block: "end", behavior: "instant" });
          const r = b.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.bottom - 4);
          return hit && !b.contains(hit) ? String(hit.className || hit.tagName) : null;
        }, form.root);
        if (coveredBtn) fail(`390px form: the last form button is covered by "${coveredBtn}"`);
      }

      // Fill and step through to success.
      let done = false;
      for (let i = 0; i < 6 && !done; i++) {
        await fillVisible(frame, form.root);
        await sleep(120);
        await fillVisible(frame, form.root);
        await sleep(120);
        await clickPrimary(frame, form.root);
        await sleep(1100);
        done = await frame.evaluate(() => !!document.querySelector("[data-demo-note]"));
      }
      if (!done) {
        const errs = await frame.evaluate((s) => document.querySelector(s)?.innerText.slice(0, 300), form.root);
        fail(`${size.w}px form ${form.path}: never reached success. Form says: ${errs}`);
      } else {
        const check = await frame.evaluate((note) => {
          const n = document.querySelector("[data-demo-note]");
          const status = n.closest('[role="status"]');
          if (n.textContent.trim() !== note) return `note says "${n.textContent.trim()}"`;
          if (!status) return "success message has no role=status";
          const after = [];
          for (let el = n.nextElementSibling; el; el = el.nextElementSibling) if (el.tagName !== "BUTTON" && el.textContent.trim()) after.push(el.textContent.trim());
          if (after.length) return `text after the demo note: ${after.join(" ")}`;
          if (!status.contains(document.activeElement) && document.activeElement !== status) return "focus not moved to the success message";
          const r = status.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return "success message is out of view";
          return null;
        }, DEMO_NOTE);
        check ? fail(`${size.w}px form: ${check}`) : pass(`${size.w}px form ${form.path}: errors on empty submit, success ends with "${DEMO_NOTE}", focused and in view, nothing sent`);
      }
      problems.forEach((x) => fail(`${size.w}px form console/network: ${x}`));
      await context.close();
    }
  }
  await browser.close();
} finally {
  server.kill();
  parent.close();
}

console.log(failures.length ? `\n${failures.length} problem(s) found.` : "\nAll checks passed.");
process.exit(failures.length ? 1 : 0);
