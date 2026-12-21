import { templates } from "@/lib/generated/registry";
import { MAIN_SITE_ORIGIN, MAIN_SITE_ORIGINS, SITE_URL } from "@/lib/site";
import { templateHref } from "@/lib/kit/paths";

/**
 * The JSON served at /templates.json (and /api/templates.json) for the main site's viewer.
 *
 * Manifest version 1. Never rename or remove a field, and never change a field's type: the main
 * site reads these. New fields must be optional extras (marked "added" below).
 */
export function buildManifest() {
  return {
    version: 1,
    baseUrl: SITE_URL,
    // Kept as a single string (the www origin) for existing readers.
    allowedOrigin: MAIN_SITE_ORIGIN,
    // Added: every main-site origin that may frame templates and receive messages.
    allowedOrigins: MAIN_SITE_ORIGINS,
    events: {
      ready: '{ type: "template-ready", slug, path }',
      navigate: '{ type: "template-navigate", slug, path }',
      // Added: the viewer may send this to the iframe; the template answers with template-ready.
      hello: '{ type: "viewer-hello" }',
      // Added: the viewer may send this; on mobile and tablet the template hides its scrollbars.
      device: '{ type: "viewer-device", device: "mobile" | "tablet" | "desktop" }',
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
