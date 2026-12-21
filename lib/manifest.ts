import { templates } from "@/lib/generated/registry";
import { MAIN_SITE_ORIGIN, SITE_URL } from "@/lib/site";
import { templateHref } from "@/lib/kit/paths";

/** The JSON served at /templates.json (and /api/templates.json) for the main site's viewer. */
export function buildManifest() {
  return {
    version: 1,
    baseUrl: SITE_URL,
    allowedOrigin: MAIN_SITE_ORIGIN,
    events: {
      ready: '{ type: "template-ready", slug, path }',
      navigate: '{ type: "template-navigate", slug, path }',
    },
    templates: templates.map((t) => ({
      slug: t.slug,
      name: t.name,
      business: t.business,
      industry: t.industry,
      category: t.category,
      description: t.description,
      tags: t.tags,
      themeColor: t.themeColor,
      previewUrl: `${SITE_URL}${templateHref(t.slug)}`,
      thumbnailUrl: `${SITE_URL}/thumbnails/${t.slug}.webp`,
      thumbnail: { width: 1280, height: 800 },
      pages: t.pages.map((p) => ({ title: p.title, path: p.path, url: `${SITE_URL}${templateHref(t.slug, p.path)}` })),
    })),
  };
}
