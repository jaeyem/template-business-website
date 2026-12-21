import type { NextConfig } from "next";
import { MAIN_SITE_ORIGIN, PARENT_ORIGINS } from "./lib/site";

const frameAncestors = ["'self'", ...PARENT_ORIGINS].join(" ");
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * CORS for a cross-origin resource: answers with the caller's origin when it is on the
 * allow-list. The first rule is the default (the www main site); the conditional rules after it
 * override it for each other allowed origin (Next.js applies the last matching value).
 */
function cors(source: string, extra: { key: string; value: string }[]) {
  return [
    {
      source,
      headers: [
        { key: "Access-Control-Allow-Origin", value: MAIN_SITE_ORIGIN },
        { key: "Access-Control-Allow-Methods", value: "GET, HEAD, OPTIONS" },
        { key: "Vary", value: "Origin" },
        ...extra,
      ],
    },
    ...PARENT_ORIGINS.filter((o) => o !== MAIN_SITE_ORIGIN).map((origin) => ({
      source,
      has: [{ type: "header" as const, key: "origin", value: escapeRegex(origin) }],
      headers: [{ key: "Access-Control-Allow-Origin", value: origin }],
    })),
  ];
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 60, 75],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    globalNotFound: true,
  },
  async rewrites() {
    return [{ source: "/templates.json", destination: "/api/templates.json" }];
  },
  async headers() {
    return [
      {
        // Every page, including templates added later. Framing is allowed only from this site
        // and the StudioVertix main site (www and non-www). No X-Frame-Options header is sent:
        // it would block the viewer.
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: `frame-ancestors ${frameAncestors}` },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // The manifest: short CDN cache so new templates show up within ~5 minutes.
      ...cors("/:manifest(templates.json|api/templates.json)", [
        { key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" },
      ]),
      // Thumbnails keep their file name when regenerated, so they can't be immutable.
      ...cors("/thumbnails/:file*", [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
      ]),
      // JS, CSS, fonts and imported photos live under /_next/static with fingerprinted names,
      // which Next.js already serves as "public, max-age=31536000, immutable". Optimized image
      // variants (/_next/image) are cached for a year via images.minimumCacheTTL above.
    ];
  },
};

export default nextConfig;
