import type { NextConfig } from "next";
import { MAIN_SITE_ORIGIN, PARENT_ORIGINS } from "./lib/site";

const frameAncestors = ["'self'", ...PARENT_ORIGINS].join(" ");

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
        // Framing is allowed only from this site and the StudioVertix main site.
        // No X-Frame-Options header is sent (it would block the viewer).
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: `frame-ancestors ${frameAncestors}` },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/:manifest(templates.json|api/templates.json)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: MAIN_SITE_ORIGIN },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
          { key: "Vary", value: "Origin" },
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/thumbnails/:file*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: MAIN_SITE_ORIGIN },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
