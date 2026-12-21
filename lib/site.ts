/**
 * The only place that knows which sites may embed these templates.
 *
 * MAIN_SITE_ORIGIN: the StudioVertix site that hosts the live-preview viewer (www).
 * MAIN_SITE_ORIGINS: MAIN_SITE_ORIGIN plus its www/non-www twin (https://studiovertix.com).
 *   Both may frame templates, read /templates.json and receive postMessage events.
 * EXTRA_PARENT_ORIGINS: optional, comma-separated, for local testing of the viewer
 *   (e.g. "http://localhost:3000"). Leave unset in production.
 * SITE_URL: the public URL of this template host, used for absolute URLs in the manifest.
 *
 * If the main site's domain changes, change NEXT_PUBLIC_MAIN_SITE_ORIGIN and redeploy: the
 * frame-ancestors header, CORS headers, manifest allowedOrigin(s) and postMessage targets all
 * follow from here.
 */
const clean = (v: string) => v.trim().replace(/\/+$/, "");

export const MAIN_SITE_ORIGIN = clean(
  process.env.NEXT_PUBLIC_MAIN_SITE_ORIGIN || "https://www.studiovertix.com",
);

/** "https://www.x.com" -> "https://x.com" and back. */
function twin(origin: string): string {
  const u = new URL(origin);
  u.hostname = u.hostname.startsWith("www.") ? u.hostname.slice(4) : `www.${u.hostname}`;
  return clean(u.origin);
}

/** The main site's origins, www first. */
export const MAIN_SITE_ORIGINS = [MAIN_SITE_ORIGIN, twin(MAIN_SITE_ORIGIN)];

export const EXTRA_PARENT_ORIGINS = (process.env.NEXT_PUBLIC_EXTRA_PARENT_ORIGINS || "")
  .split(",")
  .map(clean)
  .filter(Boolean);

/** Every origin allowed to frame templates and receive their postMessage events. */
export const PARENT_ORIGINS = [...MAIN_SITE_ORIGINS, ...EXTRA_PARENT_ORIGINS];

export const SITE_URL = clean(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://template-business-website.vercel.app"),
);
