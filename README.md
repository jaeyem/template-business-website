# StudioVertix templates

The template host behind the live-preview viewer on [studiovertix.com](https://www.studiovertix.com). Each website template is a small, self-contained demo site that the viewer loads in an iframe. This is not the public marketing site: every page is `noindex, nofollow`, `robots.txt` blocks all crawlers, and nothing collects analytics.

Built with Next.js (App Router). Every page is prerendered at build time and served from Vercel's CDN; no server code runs per request.

Live at **https://template-business-website.vercel.app**.

| URL | What it is |
|---|---|
| `/` | Internal index of all templates, with thumbnails and page links. For the team only. |
| `/preview/<slug>` | QA page: one template at 1440, 768 and 390 px side by side, in real iframes, with a log of the messages each frame sends. |
| `/t/<slug>` | A template's home page. Other pages live under it, e.g. `/t/restaurant-classic/menu`. |
| `/templates.json` | The manifest the viewer reads (also at `/api/templates.json`). |
| `/thumbnails/<slug>.webp` | 1280 × 800 screenshot of each template's home page. |

Slugs are permanent: the main site links to them. Current templates: `accounting-firm` (Ledger), `contractor-portfolio` (Blueprint), `plumber-modern` (Workhorse), `restaurant-classic` (Trattoria), `salon-editorial` (Atelier).

## Device frames (December 2026)

The main site's viewer now shows each template inside a drawn iPhone, iPad or monitor. Only one thing changed on this host for it: templates accept a `viewer-device` message (see [Messages](#messages)). On phone and tablet they hide their scrollbars and show a touch cursor. The manifest's `events` lists the new message under the added key `device`. `npm run check` tests that the message works from the parent and is ignored from anywhere else.

Testing the frames also turned up a production bug, now fixed in `lib/kit/Image.tsx`. On studiovertix.com a template runs in a cross-site iframe. Chrome chose the srcset size for a responsive hero preload before such a frame knew its width, so it downloaded a small copy first, then the right one, and warned that the preload went unused. This happened on 7 of the 9 pages with a hero image. Eager responsive images now load at high priority without a preload link. They're wrapped in a `display: contents` `<picture>`, because React would otherwise add the preload itself. Mobile Lighthouse on those pages stays at 95 to 97, with CLS 0. `npm run check` now serves its test parent from `127.0.0.1`, a different site from the app, so problems like this show up in the check.

## What changed in the December 2026 audit

Goal: the live viewer on the main site works smoothly at every width. Nothing was rebuilt, no URL changed, and no manifest field was renamed, removed or retyped.

**Embedding**
- `frame-ancestors` now allows both `https://www.studiovertix.com` and `https://studiovertix.com` (plus `'self'`). It is set for every path in `next.config.ts`, so new templates get it automatically. No `X-Frame-Options` is sent.
- `/templates.json` and `/thumbnails/*` answer CORS for whichever of the two main-site origins asks, and only those. The manifest response also sends `Vary: Origin`.
- The manifest keeps `allowedOrigin` as the www origin (a string, as before) and adds two optional fields: `allowedOrigins` (both origins) and `events.hello`.
- One setting drives all of this: `NEXT_PUBLIC_MAIN_SITE_ORIGIN` in `lib/site.ts`. Its www/non-www twin is derived from it.

**Viewer events** (`lib/kit/FrameBridge.tsx`)
- `template-ready` now waits for the load event, the page's fonts and every image in the first screen, capped at 4 s. It fires exactly once per page load, including in React Strict Mode.
- `template-navigate` fires on every page change inside a template, including the browser's back and forward buttons.
- New: the template answers `{ type: "viewer-hello" }` from the parent with `template-ready`, for a viewer whose listener attached late.
- Messages go to the parent's actual origin (from `location.ancestorOrigins`, the hello message or the referrer), and only if that origin is on the allow-list. Never to `"*"`.

**Links**
- `tel:`, `mailto:` and `sms:` links now behave as on a real site (before, they were blocked).
- An internal link with `target="_top"` or `"_parent"` is kept inside the frame, so nothing can navigate the parent window.
- Every external link (LinkedIn, Instagram, Houzz, Facebook, Google, maps) was confirmed to open a new tab with `rel="noopener noreferrer"`.

**Mobile menus** (new `lib/kit/useMobileMenu.ts`, used by all five headers)
- Tab and Shift+Tab stay inside the open menu, Escape closes it and returns focus to the toggle, and any link click closes it (including a link to the current page).
- The menu also closes when the window grows to the desktop layout.

**Forms** (`lib/kit/useDemoForm.ts`, `DemoNote`)
- Every success message now ends with "Demo, nothing was sent."
- The success message gets focus and scrolls into view, because it replaces the form the visitor was looking at.
- Focusing an invalid field, or the salon's "Book" buttons, scrolls only the template, never the main site's page (new `lib/kit/focusInFrame.ts`).

**Layout**
- Workhorse's mobile call bar: the page's bottom padding now includes the safe-area inset, and `scroll-padding-bottom` keeps fields reached with Tab clear of the bar.
- Skip links go to `#main` in every template. Atelier's used to say "Skip to booking".

**Speed**
- Images marked `preload` are now also requested at high priority (`fetchpriority="high"`). Before, the hero was requested at low priority, behind scripts.
- Workhorse `/services`: the first tab's photo is no longer lazy.
- Blueprint `/projects`: photos past the first row skip rendering until scrolled near (`content-visibility`), so they don't compete with the first photo. Layout shift is zero.

**Accessibility and copy**
- Fixed AA contrast in four places: Blueprint team roles and current nav link, Trattoria's gluten-free tag, Atelier's stylist levels, booking category labels and testimonial captions. Each uses a darker shade of the template's own colour.
- Fixed logo link names that didn't contain their visible text (Ledger, Workhorse) and the star ratings' ARIA in Workhorse.
- Ledger's footer now uses the standard line: "Fictional business created for a website template preview."

**QA tooling**
- `/preview/<slug>` shows each frame's messages live and has a "Send viewer-hello" button.
- `npm run check` now covers the whole list below, including axe-core accessibility checks. `axe-core` was added as a dev dependency.

### Results (local production build)

- `npm run check`: all checks pass for all five templates at 1440, 768 and 390 px.
- Lighthouse 12 performance, mobile preset: 95–98 on all 16 template pages. Desktop preset: 100 on every page.
- CLS is 0 on every page. Blueprint `/projects` is the tightest page at 95.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Requires Node 20.9 or newer.

## Adding a template

Everything for a template lives in one folder, `templates/<slug>/`. A script turns it into the routes under `/t/<slug>`. You never edit `app/`, `next.config.ts` or any shared file.

1. **Pick a permanent slug** in the form `industry-style` (e.g. `dental-calm`), lowercase with dashes. Create the folder `templates/<slug>/`. The quickest start is to copy the existing template closest to what you want and rename it.

2. **Fill in `template.ts`.** This is the template's manifest entry. It appears in `/templates.json` automatically:

   ```ts
   import type { TemplateMeta } from "../../lib/kit/types";

   export default {
     slug: "barber-classic",                // must match the folder name
     name: "Fade",                          // one-word design name, shown in the viewer
     business: "Sal's Barbershop",          // the fictional business in the demo
     industry: "Barbershop",
     category: "Salon, spa & barber",
     description: "One or two sentences shown in the viewer.",
     tags: ["one-page", "booking"],
     themeColor: "#1B2A41",                 // browser theme colour and favicon
     pages: [
       { path: "/", title: "Home" },        // the first page must be "/"
       { path: "/services", title: "Services" },
     ],
   } satisfies TemplateMeta;
   ```

3. **Add `layout.tsx`.** It loads the template's fonts and stylesheet and wraps every page in `TemplateDocument`. That component renders `<html>`/`<body>`, the robots meta tags and the iframe bridge:

   ```tsx
   import type { ReactNode } from "react";
   import { Oswald, Inter } from "next/font/google";
   import { TemplateDocument } from "@/lib/kit/TemplateDocument";
   import meta from "./template";
   import "./styles.css";

   const display = Oswald({ subsets: ["latin"], weight: ["500", "700"], display: "swap", variable: "--font-display" });
   const text = Inter({ subsets: ["latin"], display: "swap", variable: "--font-text" });

   export default function Layout({ children }: { children: ReactNode }) {
     return (
       <TemplateDocument meta={meta} className={`${display.variable} ${text.variable}`}>
         <a className="skip" href="#main">Skip to content</a>
         {/* header */}
         <main id="main" tabIndex={-1}>{children}</main>
         {/* footer, ending with "Fictional business created for a website template preview." */}
       </TemplateDocument>
     );
   }
   ```

4. **Add pages** in `templates/<slug>/pages/`. The file path is the route:

   | File | URL |
   |---|---|
   | `pages/index.tsx` | `/t/<slug>` |
   | `pages/services.tsx` | `/t/<slug>/services` |
   | `pages/work/kitchens.tsx` | `/t/<slug>/work/kitchens` |

   Each file default-exports a React component. Every page file must be listed in `template.ts` `pages`, and every listed page must have a file; the build stops with a clear message if they don't match. Put shared pieces in `components/`, copy text in `content.ts` and photos in `images/`. Files and folders starting with `_` are ignored.

5. **Run it:** `npm run dev`, then open `http://localhost:3000/preview/<slug>` to see all three widths at once.

6. **Make the 1280 × 800 thumbnail:** `npm run build`, then `npm run thumbnails -- <slug>`. This writes `public/thumbnails/<slug>.webp`. Commit it: Vercel doesn't generate thumbnails.

7. **QA pass:**
   - `npm run check`. It must end with "All checks passed". Add the new template's form to `FORMS` at the top of `scripts/check-embed.mjs` first, so its form gets tested too.
   - Then `npm run build` again, because `check` builds with a test origin allowed.
   - Open `/preview/<slug>` and look at all three widths. The layout should look designed, not just unbroken. Each frame's log should show one `template-ready`. Clicking links inside a frame should log `template-navigate`, and "Send viewer-hello" should log another `template-ready`.
   - Confirm the template shows on `/` with its thumbnail.

8. **Commit and push.** Vercel deploys, and within about 5 minutes the new template appears in `/templates.json` (the manifest is cached for 300 s).

To remove a template, delete its folder and its thumbnail. Don't remove one the main site still links to.

### Rules for templates

These keep templates fast and safe inside the viewer's iframe.

- **Stay self-contained.** Import from your own folder and from `lib/kit` only, never from another template. Each template is its own root layout, so no CSS or fonts leak between them. `npm run check` fails if a stylesheet is shared.
- **Links between pages:** use `Link` from `@/lib/kit/Link` with `templateHref(slug, "/services")`. Don't import `next/link` directly; the kit version waits until the page has loaded before prefetching other pages. Never use `target` on internal links.
- **Links to other sites:** use `ExternalLink` from `@/lib/kit/ExternalLink` (opens in a new tab with `rel="noopener noreferrer"`). Write `tel:`, `mailto:` and `sms:` links as plain `<a>`; they work normally. Phone numbers stay fictional (`555-01xx`) and emails use `.example` domains.
- **No popups of any kind:** no cookie banners, newsletter modals, chat widgets, analytics, third-party scripts or embeds, and no redirects. Dialogs are fine when the visitor opens them (use `Modal` or `Gallery`). Carousels must not auto-advance.
- **Mobile menu:** use `useMobileMenu()` from `@/lib/kit/useMobileMenu`. Spread `menu.toggleProps` on the toggle button, put `ref={menu.navRef}` on the nav, and hide the closed menu with `display: none`.
- **Forms never send anything.** Build them with `useDemoForm`. The success screen needs `role="status"` and `ref={f.successRef}`, and must end with `<DemoNote />` ("Demo, nothing was sent."). Only buttons may follow it. See `templates/contractor-portfolio/components/EstimateForm.tsx` for a complete example.
- **Scrolling from script:** use `focusInFrame(el)` from `@/lib/kit/focusInFrame`, never `scrollIntoView()`. That can scroll the main site's page too.
- **Images:** import photos from `images/` and render them with `Image` from `@/lib/kit/Image` (same props as `next/image`). Give the largest first-screen image on each page `preload`, which also makes it high priority, and leave the rest lazy. Always set `sizes`. Use `placeholder="blur"` sparingly: each blurred preview adds about 1 KB to the page, and a page whose HTML stays under about 14 KB compressed arrives in one network round trip. A CSS `background` colour on the image does the same job for free. For a photo that CSS hides on phones, use `DesktopImage` from `@/lib/kit/DesktopImage` so phones never download it. Every image needs `alt` (`alt=""` if decorative).
- **Fonts:** load them with `next/font/google` in `layout.tsx`. That self-hosts and preloads them; set `display: "swap"`. Keep to two families and only the weights you use; each extra weight or variable axis costs download time. Variable axes like `opsz` roughly double a font's size.
- **Layout:** test at 1440, 768 and 390 px on `/preview/<slug>`. Use `dvh`/`svh`, never `vh` (`npm run check` fails on `vh`). Grid and flex children that hold long text or inputs usually need `min-width: 0`. A fixed bottom bar needs matching `padding-bottom` on `body` and `scroll-padding-bottom` on `html` (see Workhorse).
- **Accessibility:** skip link to `#main`, visible `:focus-visible` styles, and AA contrast: small text needs 4.5:1, so a light accent colour usually needs a darker "ink" shade for text. Link names must contain their visible text.
- **Content:** realistic fictional copy for the business in `template.ts`, never lorem ipsum. Photos must be royalty-free (Unsplash and Pexels licences both work). Record each photo's source in `images/CREDITS.md`.

### Kit components

All live in `lib/kit/` and are optional unless noted. They come unstyled: pass your own class names.

| Component | What it does |
|---|---|
| `TemplateDocument` | Root `<html>`/`<body>` and iframe bridge. Required in `layout.tsx`. |
| `Link` | `next/link` with prefetching deferred until after load. |
| `Image` | `next/image` that only sends the blur preview when `placeholder="blur"` is set, and makes `preload` images high priority. `withoutBlur(img)` strips the preview from image data you pass to a client component. |
| `ExternalLink` | Opens another site in a new tab. |
| `DesktopImage` | A `next/image` that is only downloaded from a given width up (default 960 px). |
| `Tabs` | Accessible tabs with arrow-key support. Panels are the children, in order. |
| `Slider` | Scroll-snap carousel with previous/next buttons and dots. Never auto-advances. |
| `Modal` | Native `<dialog>` with focus handling and Escape to close. |
| `Gallery` | Image grid with a lightbox (arrow keys, Escape). |
| `useMobileMenu` | Mobile menu state: focus trap, Escape, close on link click, page change or resize to desktop. |
| `useDemoForm` | Form state, validation rules (`required`, `email`, `phone`, `zip`, `minLength`, `futureDate`, `checked`), per-step `validate()`, a fake submit and `successRef` for the success screen. |
| `DemoNote` | The "Demo, nothing was sent." line that ends every success message. |
| `focusInFrame` | Focus an element and scroll it into view inside the template only. |

## Embedding in the main site

Load a template in the viewer with:

```html
<iframe
  src="https://template-business-website.vercel.app/t/restaurant-classic"
  title="Restaurant template preview"
></iframe>
```

If the viewer adds `sandbox`, include `allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox`. Without the popup flags, external links inside templates can't open their new tab. `allow-same-origin` is safe here because the templates run on a different origin from the main site.

Only the main site may frame these pages. Every response sends `Content-Security-Policy: frame-ancestors 'self' https://www.studiovertix.com https://studiovertix.com`, and no `X-Frame-Options`.

### Messages

Templates post these to the parent window. They're addressed to the parent's actual origin, and only when that origin is `https://www.studiovertix.com` or `https://studiovertix.com`. Never `"*"`.

| Message | When |
|---|---|
| `{ type: "template-ready", slug, path }` | Once per page load, after the page, its fonts and its first-screen images have loaded. |
| `{ type: "template-navigate", slug, path }` | On every page change inside the template, including back and forward. |

The viewer may send `{ type: "viewer-hello" }` to the iframe at any time. The template answers with `template-ready` (with the current `path`) once it is ready. Use this when the viewer's listener may attach after the iframe loaded.

The viewer also sends `{ type: "viewer-device", device: "mobile" | "tablet" | "desktop" }` when the template loads and every time the visitor switches device. The template sets `data-viewer-device` on `<html>`. On `mobile` and `tablet` it hides its scrollbars (scrolling still works) and shows a soft round "fingertip" cursor, as on a real phone or tablet. `desktop` brings the normal scrollbars and cursor back. The message is accepted only from the parent window and only from `https://www.studiovertix.com` or `https://studiovertix.com`. Local check builds also accept their test origin from `NEXT_PUBLIC_EXTRA_PARENT_ORIGINS`. Send it again after every `template-ready`, because a full reload inside the frame forgets it.

`path` is relative to the template, e.g. `"/"` or `"/menu"`. In the viewer, always check where a message came from:

```js
const TEMPLATE_HOST = "https://template-business-website.vercel.app";

window.addEventListener("message", (event) => {
  if (event.origin !== TEMPLATE_HOST) return;
  const { type, slug, path } = event.data ?? {};
  if (type === "template-ready") hideSpinner(slug);
  if (type === "template-navigate") updateAddressBar(slug, path);
});

iframe.addEventListener("load", () => {
  iframe.contentWindow.postMessage({ type: "viewer-hello" }, TEMPLATE_HOST);
});
```

### The manifest

`GET /templates.json` answers with `Access-Control-Allow-Origin` set to the caller's origin when it is one of the two main-site origins. It is cached on the CDN for 5 minutes (`s-maxage=300, stale-while-revalidate`).

```json
{
  "version": 1,
  "baseUrl": "https://template-business-website.vercel.app",
  "allowedOrigin": "https://www.studiovertix.com",
  "allowedOrigins": ["https://www.studiovertix.com", "https://studiovertix.com"],
  "events": {
    "ready": "{ type: \"template-ready\", slug, path }",
    "navigate": "{ type: \"template-navigate\", slug, path }",
    "hello": "{ type: \"viewer-hello\" }"
  },
  "templates": [
    {
      "slug": "restaurant-classic",
      "name": "Trattoria",
      "business": "Trattoria Verdella",
      "industry": "Restaurant",
      "category": "Restaurant & café",
      "description": "…",
      "tags": ["multi-page", "menu", "reservations", "booking", "food & drink"],
      "themeColor": "#22392C",
      "previewUrl": "https://template-business-website.vercel.app/t/restaurant-classic",
      "thumbnailUrl": "https://template-business-website.vercel.app/thumbnails/restaurant-classic.webp",
      "thumbnail": { "width": 1280, "height": 800 },
      "pages": [
        { "title": "Home", "path": "/", "url": "https://template-business-website.vercel.app/t/restaurant-classic" },
        { "title": "Menu", "path": "/menu", "url": "https://template-business-website.vercel.app/t/restaurant-classic/menu" }
      ]
    }
  ]
}
```

Version 1 rules: never rename or remove a field, and never change a field's type. New fields must be optional. `allowedOrigins` and `events.hello` were added this way.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Generates routes and starts the dev server. |
| `npm run build` | Generates routes and builds for production. |
| `npm start` | Serves the production build. |
| `npm run thumbnails [-- slug …]` | Screenshots the production build into `public/thumbnails/`. All templates if no slug is given. Run `npm run build` first. |
| `npm run site-shots -- --out <dir> [slug …]` | Full-page JPEG screenshots for the main site's template cards: `<dir>/template-shots/<slug>.jpg` (1280 wide) and `<dir>/template-shots-mobile/<slug>.jpg` (390 wide at 2×). Run `npm run build` first. For StudioVertix, `<dir>` is the portfolio's `public` folder. |
| `npm run check` | The full QA run. See [Checks](#checks). Add `-- --no-build` to reuse a build that `check` made. |
| `npm run typecheck` | TypeScript check. |
| `npm run generate` | Regenerates routes only (runs automatically before `dev` and `build`). |

`thumbnails`, `site-shots` and `check` use Playwright's Chromium (`npx playwright install chromium`). To use another Chrome build, set `CHROME=/path/to/chrome`.

### Checks

`npm run check` builds with a local stand-in for the main site allowed, then loads every page of every template inside an iframe at 1440, 768 and 390 px. It checks:

- **Headers:** `frame-ancestors` (self, www, non-www) on every page and no `X-Frame-Options`. Also `X-Robots-Tag` and the robots meta tag, and that `robots.txt` disallows everything.
- **Manifest:** every v1 field, with its type. CORS answers each allowed origin and no other. Caching is `s-maxage=300` with `stale-while-revalidate`, and every URL in the manifest returns 200.
- **Events:**
  - Exactly one `template-ready` per load, never before load, fonts and first-screen images.
  - `viewer-hello` is answered.
  - `template-navigate` fires on link clicks, back and forward.
  - The parent page never navigates.
- **Links:** external links open a new tab with `noopener noreferrer`. No `_top`/`_parent` targets, and no internal link leaves its template.
- **Layout:** no sideways scroll on any page at any width, and fixed bars never cover the footer or form buttons. No `vh` units.
- **Mobile menu (390 px):** opens, traps Tab, Escape closes it and refocuses the toggle, and a link click closes it.
- **Widgets:**
  - Tabs (click and arrow keys), carousels, the lightbox and the project dialog.
  - Project filters, the fee estimator and the ZIP checker.
- **Forms (1440 and 390 px):**
  - An empty submit shows errors.
  - A filled submit reaches a focused, visible success message ending with "Demo, nothing was sent."
  - Only GET requests are ever made.
- **Clean:** no console errors or warnings, and no third-party requests, scripts, analytics or chat widgets.
- **Speed and isolation:**
  - Fonts are preloaded, the first-screen hero isn't lazy, and below-the-fold images are lazy and optimized.
  - No stylesheet is shared between templates or with the internal pages.
- **Accessibility:** axe-core WCAG 2.1 A/AA at 1440 and 390 px (contrast, alt text, labels, ARIA).

Lighthouse isn't part of `check`. To measure a page, run `npm run build && npm start`, then `npx lighthouse http://localhost:3000/t/<slug> --only-categories=performance`. Expect 95+ on the mobile preset.

### How routes are generated

`scripts/generate-routes.mjs` reads every folder in `templates/`, validates it, and writes thin route files into `app/t/<slug>/` plus a registry in `lib/generated/`. Both outputs are gitignored and rebuilt on every run, so never edit them.

## Configuration

Set these in Vercel's project settings. They're read at build time, so redeploy after changing one.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_MAIN_SITE_ORIGIN` | `https://www.studiovertix.com` | The main site. It and its www/non-www twin are the only origins that may frame templates, read the manifest and receive messages. If the main site's domain changes, change only this. |
| `SITE_URL` | The Vercel production domain, else `https://template-business-website.vercel.app` | Used for the absolute URLs in `/templates.json`. |
| `NEXT_PUBLIC_EXTRA_PARENT_ORIGINS` | none | Comma-separated extra origins allowed to frame templates, for testing a local copy of the viewer (e.g. `http://localhost:3000`). Leave unset in production. |

## Deploying

1. Import the repository into Vercel. It detects Next.js; `vercel.json` sets the build command.
2. Optionally add a custom domain under **Settings → Domains** and set `SITE_URL` to it. Without it, the manifest uses Vercel's production domain.
3. After each deploy, check that `/templates.json` lists every template and that a template loads inside the viewer on www.studiovertix.com.

## Project layout

```
templates/<slug>/     one folder per template (the only place you edit to add one)
lib/kit/              shared, unstyled building blocks for templates
lib/site.ts           allowed origins and site URL
lib/manifest.ts       builds /templates.json
app/(internal)/       the team index and the 3-width preview page
app/api/              the manifest route
scripts/              route generator, thumbnail maker, end-to-end checks
public/thumbnails/    generated thumbnails (committed)
legacy/               the earlier static HTML templates, kept for reference; not deployed
```
