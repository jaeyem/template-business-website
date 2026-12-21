/** Absolute in-site href for a page of a template: href("plumber-modern", "/quote") -> "/t/plumber-modern/quote". */
export function templateHref(slug: string, path = "/"): string {
  const base = `/t/${slug}`;
  if (!path || path === "/") return base;
  if (path.startsWith("#")) return `${base}${path}`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Path inside the template ("/", "/menu") from a full pathname. */
export function pathInTemplate(slug: string, pathname: string): string {
  const base = `/t/${slug}`;
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return rest === "" ? "/" : rest;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
