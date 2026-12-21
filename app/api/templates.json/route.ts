import { buildManifest } from "@/lib/manifest";

// Built once at deploy time and served from the CDN. CORS and Cache-Control headers come from
// next.config.ts; the CORS answer depends on the caller's origin, hence "Vary: Origin".
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildManifest(), { headers: { Vary: "Origin" } });
}
