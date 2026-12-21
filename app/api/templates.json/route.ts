import { buildManifest } from "@/lib/manifest";

// Built once at deploy time and served from the CDN.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildManifest());
}
