/**
 * The only place that knows which sites may embed these templates.
 *
 * MAIN_SITE_ORIGIN: the StudioVertix site that hosts the live-preview viewer.
 *   Used for CSP frame-ancestors, the CORS header on /templates.json, and as the
 *   postMessage target origin. Never "*".
 * EXTRA_PARENT_ORIGINS: optional, comma-separated, for local testing of the viewer
 *   (e.g. "http://localhost:3000"). Leave unset in production.
 * SITE_URL: the public URL of this template host, used for absolute URLs in the manifest.
 */
const clean = (v: string) => v.trim().replace(/\/+$/, "");

export const MAIN_SITE_ORIGIN = clean(
  process.env.NEXT_PUBLIC_MAIN_SITE_ORIGIN || "https://www.studiovertix.com",
);

export const EXTRA_PARENT_ORIGINS = (process.env.NEXT_PUBLIC_EXTRA_PARENT_ORIGINS || "")
  .split(",")
  .map(clean)
  .filter(Boolean);

/** Every origin allowed to frame templates and receive their postMessage events. */
export const PARENT_ORIGINS = [MAIN_SITE_ORIGIN, ...EXTRA_PARENT_ORIGINS];

export const SITE_URL = clean(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://templates.studiovertix.com"),
);
