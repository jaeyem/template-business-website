# StudioVertix templates

The template host behind the live-preview viewer on [studiovertix.com](https://www.studiovertix.com). Each website template is a small, self-contained demo site that the viewer loads in an iframe. This is not the public marketing site: every page is `noindex, nofollow`, `robots.txt` blocks all crawlers, and nothing collects analytics.

Built with Next.js (App Router). Every page is prerendered at build time and served from Vercel's CDN; no server code runs per request.

| URL | What it is |
|---|---|
| `/` | Internal index of all templates, with thumbnails and page links. For the team only. |
| `/preview/<slug>` | Shows one template at 1440, 768 and 390 px side by side, in real iframes. |
| `/t/<slug>` | A template's home page. Other pages live under it, e.g. `/t/restaurant-classic/menu`. |
| `/templates.json` | The manifest the viewer reads (also at `/api/templates.json`). |
| `/thumbnails/<slug>.webp` | 1280 × 800 screenshot of each template's home page. |

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Requires Node 20.9 or newer.

## Adding a template

Everything for a template lives in one folder. You never edit `app/`, `next.config.ts` or any shared file.

1. **Create the folder** `templates/<slug>/`. The slug is lowercase-with-dashes and becomes the URL (`/t/<slug>`). The quickest start is to copy the existing template closest to what you want and rename it.

2. **Fill in `template.ts`.** This is the template's manifest entry:

   ```ts
   import type { TemplateMeta } from "../../lib/kit/types";

   export default {
     slug: "barber-classic",                // must match the folder name
     name: "Fade",                          // the design's name, shown in the viewer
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

3. **Add `layout.tsx`.** It loads the template's fonts and stylesheet and wraps every page in `TemplateDocument`, which renders `<html>`/`<body>`, the robots meta tags and the iframe bridge:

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
         {children}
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

6. **Make the thumbnail:** `npm run build`, then `npm run thumbnails -- <slug>`. This writes `public/thumbnails/<slug>.webp`. Commit it: Vercel doesn't generate thumbnails.

7. **Check it:** `npm run check` (see [Checks](#checks)). Then run `npm run build` again, because `check` builds with a test origin allowed.

8. **Commit and push.** Vercel deploys, and the new template appears in `/templates.json` automatically.

To remove a template, delete its folder and its thumbnail.

### Rules for templates

These keep templates fast and safe inside the viewer's iframe.

- **Stay self-contained.** Import from your own folder and from `lib/kit` only, never from another template. Each template is its own root layout, so no CSS or fonts leak between them.
- **Links between pages:** use `Link` from `@/lib/kit/Link` with `templateHref(slug, "/services")`. Don't import `next/link` directly; the kit version waits until the page has loaded before prefetching other pages.
- **Links to other sites:** use `ExternalLink` from `@/lib/kit/ExternalLink` (opens in a new tab with `rel="noopener noreferrer"`). `tel:`, `mailto:` and `sms:` links are allowed but do nothing in the demo.
- **No popups of any kind:** no cookie banners, newsletter modals, chat widgets, analytics, third-party scripts or embeds, and no redirects. Dialogs are fine when the visitor opens them (use `Modal` or `Gallery`).
- **Forms never send anything.** Build them with `useDemoForm` and show `DemoNote` ("Demo — form not submitted") near the submit button and on the success screen. See `templates/contractor-portfolio/components/EstimateForm.tsx` for a complete example.
- **Images:** import photos from `images/` and render them with `Image` from `@/lib/kit/Image` (same props as `next/image`). Give the first large image on each page `preload`; leave the rest lazy. Always set `sizes`. Use `placeholder="blur"` sparingly: each blurred preview adds about 1 KB to the page, and a page whose HTML stays under about 14 KB compressed arrives in one network round trip. A CSS `background` colour on the image does the same job for free. For a photo that CSS hides on phones, use `DesktopImage` from `@/lib/kit/DesktopImage` so phones never download it.
- **Fonts:** load them with `next/font/google` in `layout.tsx` (self-hosted, `display: "swap"`). Keep to two families and only the weights you use; each extra weight or variable axis costs download time. Variable axes like `opsz` roughly double a font's size.
- **Layout:** test at 1440, 768 and 390 px. Use `dvh`/`svh` rather than `vh` for full-height sections. Grid and flex children that hold long text or inputs usually need `min-width: 0`.
- **Content:** realistic fictional copy for the business in `template.ts`, never lorem ipsum. Photos must be royalty-free (Unsplash and Pexels licences both work). Record each photo's source in `images/CREDITS.md`.

### Kit components

All live in `lib/kit/` and are optional. They come unstyled: pass your own class names.

| Component | What it does |
|---|---|
| `TemplateDocument` | Root `<html>`/`<body>` and iframe bridge. Required in `layout.tsx`. |
| `Link` | `next/link` with prefetching deferred until after load. |
| `Image` | `next/image` that only sends the blur preview when `placeholder="blur"` is set. `withoutBlur(img)` strips it from image data you pass to a client component. |
| `ExternalLink` | Opens another site in a new tab. |
| `DesktopImage` | A `next/image` that is only downloaded from a given width up (default 960 px). |
| `Tabs` | Accessible tabs with arrow-key support. Panels are the children, in order. |
| `Slider` | Scroll-snap carousel with previous/next buttons and dots. |
| `Modal` | Native `<dialog>` with focus handling and Escape to close. |
| `Gallery` | Image grid with a lightbox (arrow keys, Escape). |
| `useDemoForm` | Form state, validation rules (`required`, `email`, `phone`, `zip`, `minLength`, `futureDate`, `checked`), per-step `validate()` and a fake submit with a success state. |
| `DemoNote` | The "Demo — form not submitted" note. |

## Embedding in the main site

Load a template in the viewer with:

```html
<iframe
  src="https://templates.studiovertix.com/t/restaurant-classic"
  title="Restaurant template preview"
  loading="lazy"
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
></iframe>
```

If the viewer uses `sandbox`, keep `allow-popups` and `allow-popups-to-escape-sandbox`, or external links inside templates can't open their new tab. `allow-same-origin` is safe here because the templates run on a different origin from the main site.

Only `https://www.studiovertix.com` may frame these pages: every response sends `Content-Security-Policy: frame-ancestors 'self' https://www.studiovertix.com` and no `X-Frame-Options`. The apex domain `studiovertix.com` redirects to `www`, so it isn't listed.

### Messages from the template

Templates post two messages to the parent window, addressed to the main site's origin only (never `"*"`):

| Message | When |
|---|---|
| `{ type: "template-ready", slug, path }` | The first page has fully loaded. |
| `{ type: "template-navigate", slug, path }` | The visitor moved to another page inside the template. |

`path` is relative to the template, e.g. `"/"` or `"/menu"`. In the viewer, always check where a message came from:

```js
window.addEventListener("message", (event) => {
  if (event.origin !== "https://templates.studiovertix.com") return;
  const { type, slug, path } = event.data ?? {};
  if (type === "template-ready") hideSpinner(slug);
  if (type === "template-navigate") updateAddressBar(slug, path);
});
```

### The manifest

`GET https://templates.studiovertix.com/templates.json` answers with `Access-Control-Allow-Origin: https://www.studiovertix.com`, so the main site can fetch it from the browser.

```json
{
  "version": 1,
  "baseUrl": "https://templates.studiovertix.com",
  "allowedOrigin": "https://www.studiovertix.com",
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
      "previewUrl": "https://templates.studiovertix.com/t/restaurant-classic",
      "thumbnailUrl": "https://templates.studiovertix.com/thumbnails/restaurant-classic.webp",
      "thumbnail": { "width": 1280, "height": 800 },
      "pages": [
        { "title": "Home", "path": "/", "url": "https://templates.studiovertix.com/t/restaurant-classic" },
        { "title": "Menu", "path": "/menu", "url": "https://templates.studiovertix.com/t/restaurant-classic/menu" }
      ]
    }
  ]
}
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Generates routes and starts the dev server. |
| `npm run build` | Generates routes and builds for production. |
| `npm start` | Serves the production build. |
| `npm run thumbnails [-- slug …]` | Screenshots the production build into `public/thumbnails/`. All templates if no slug is given. Run `npm run build` first. |
| `npm run check` | Builds with a local test parent allowed, loads every template in an iframe at 1440, 768 and 390 px, and checks headers, CORS, robots tags, both postMessage events, sideways overflow on every page, external-link attributes and console errors. Add `-- --no-build` to reuse the current build. |
| `npm run typecheck` | TypeScript check. |
| `npm run generate` | Regenerates routes only (runs automatically before `dev` and `build`). |

`thumbnails` and `check` use Playwright's Chromium (`npx playwright install chromium`). To use another Chrome build, set `CHROME=/path/to/chrome`.

### How routes are generated

`scripts/generate-routes.mjs` reads every folder in `templates/`, validates it, and writes thin route files into `app/t/<slug>/` plus a registry in `lib/generated/`. Both outputs are gitignored and rebuilt on every run, so never edit them.

## Configuration

Set these in Vercel's project settings. They're read at build time, so redeploy after changing one.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_MAIN_SITE_ORIGIN` | `https://www.studiovertix.com` | The only site allowed to frame templates, read the manifest and receive messages. |
| `SITE_URL` | The Vercel production domain, else `https://templates.studiovertix.com` | Used for the absolute URLs in `/templates.json`. |
| `NEXT_PUBLIC_EXTRA_PARENT_ORIGINS` | none | Comma-separated extra origins allowed to frame templates, for testing a local copy of the viewer (e.g. `http://localhost:3000`). Leave unset in production. |

## Deploying

1. Import the repository into Vercel. It detects Next.js; `vercel.json` sets the build command.
2. Add the domain (e.g. `templates.studiovertix.com`) under **Settings → Domains** and point a CNAME record at Vercel as instructed.
3. Optionally set `SITE_URL` to that domain. Without it, the manifest uses Vercel's production domain.
4. After the first deploy, check that `https://<domain>/templates.json` lists every template and that a template loads inside the viewer on www.studiovertix.com.

## Project layout

```
templates/<slug>/     one folder per template (the only place you edit to add one)
lib/kit/              shared, unstyled building blocks for templates
lib/site.ts           allowed origins and site URL
lib/manifest.ts       builds /templates.json
app/(internal)/       the team index and the 3-width preview page
app/api/              the manifest route
scripts/              route generator, thumbnail maker, embed checks
public/thumbnails/    generated thumbnails (committed)
legacy/               the earlier static HTML templates, kept for reference; not deployed
```
