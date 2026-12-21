import type { Metadata, Viewport } from "next";
import type { TemplateMeta } from "./types";

const ROBOTS: Metadata["robots"] = { index: false, follow: false };

function favicon(meta: TemplateMeta): string {
  const letter = meta.business.trim().charAt(0).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${meta.themeColor}"/><text x="16" y="22" font-family="Georgia,serif" font-size="18" text-anchor="middle" fill="#fff">${letter}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function templateMetadata(meta: TemplateMeta): Metadata {
  return {
    title: { default: meta.business, template: `%s | ${meta.business}` },
    description: meta.description,
    robots: ROBOTS,
    icons: { icon: favicon(meta) },
  };
}

export function templateViewport(meta: TemplateMeta): Viewport {
  return { themeColor: meta.themeColor, width: "device-width", initialScale: 1 };
}

export function pageMetadata(meta: TemplateMeta, path: string): Metadata {
  const page = meta.pages.find((p) => p.path === path);
  if (!page || path === "/") return { robots: ROBOTS };
  return { title: page.title, robots: ROBOTS };
}

export const internalMetadata: Metadata = { robots: ROBOTS };
