"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { MAIN_SITE_ORIGIN, PARENT_ORIGINS } from "@/lib/site";
import { pathInTemplate } from "./paths";

/**
 * Talks to the StudioVertix live-preview viewer and keeps the template safely inside its frame.
 *
 * - Posts { type: "template-ready", slug, path } once the page has fully loaded.
 * - Posts { type: "template-navigate", slug, path } on every navigation inside the template.
 *   Messages go only to an allowed parent origin, never "*".
 * - Guards every click: links that would leave the template are blocked, external links open
 *   in a new tab, and tel:/mailto:/sms: links do nothing (there is no real business to call).
 * - Blocks native form submission, so no demo form can send data or navigate.
 * - Prefetches the template's other pages shortly after load.
 */
export function FrameBridge({ slug }: { slug: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const lastPath = useRef<string | null>(null);

  // Handshake + navigation events.
  useEffect(() => {
    const path = pathInTemplate(slug, pathname);
    if (lastPath.current === null) {
      lastPath.current = path;
      const ready = () => post({ type: "template-ready", slug, path });
      if (document.readyState === "complete") ready();
      else {
        window.addEventListener("load", ready, { once: true });
        return () => window.removeEventListener("load", ready);
      }
      return;
    }
    if (lastPath.current !== path) {
      lastPath.current = path;
      post({ type: "template-navigate", slug, path });
    }
  }, [slug, pathname]);

  // Prefetch the template's other pages once the first screen is done (see kit/Link).
  useEffect(() => {
    const base = `/t/${slug}`;
    let timer: number | undefined;
    let idle: number | undefined;
    const prefetchAll = () => {
      const seen = new Set<string>([window.location.pathname]);
      for (const a of document.querySelectorAll<HTMLAnchorElement>(`a[href^="${base}"]`)) {
        const path = new URL(a.href).pathname;
        if (seen.has(path)) continue;
        seen.add(path);
        router.prefetch(path);
      }
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(prefetchAll, { timeout: 2000 });
        else prefetchAll();
      }, 1500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [slug, router]);

  // Link and form guards.
  useEffect(() => {
    const base = `/t/${slug}`;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const raw = anchor.getAttribute("href") || "";
      if (raw.startsWith("#")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        event.preventDefault();
        return;
      }

      if (url.protocol === "tel:" || url.protocol === "mailto:" || url.protocol === "sms:") {
        event.preventDefault();
        return;
      }
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        event.preventDefault();
        return;
      }
      if (url.origin !== window.location.origin) {
        event.preventDefault();
        window.open(url.href, "_blank", "noopener,noreferrer");
        return;
      }
      const inside = url.pathname === base || url.pathname.startsWith(`${base}/`);
      if (!inside) event.preventDefault();
    };

    const onSubmit = (event: Event) => event.preventDefault();

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, [slug]);

  return null;
}

type BridgeMessage =
  | { type: "template-ready"; slug: string; path: string }
  | { type: "template-navigate"; slug: string; path: string };

function post(message: BridgeMessage) {
  if (typeof window === "undefined" || window.parent === window) return;
  const origin = parentOrigin();
  if (!origin) return;
  try {
    window.parent.postMessage(message, origin);
  } catch {
    /* parent went away */
  }
}

/** The embedding page's origin if it is on the allow-list; undefined otherwise. */
function parentOrigin(): string | undefined {
  let detected: string | undefined;
  const ancestors = window.location.ancestorOrigins;
  if (ancestors && ancestors.length > 0) detected = ancestors[0];
  else if (document.referrer) {
    try {
      detected = new URL(document.referrer).origin;
    } catch {
      detected = undefined;
    }
  }
  if (detected) return PARENT_ORIGINS.includes(detected) ? detected : undefined;
  // Browser hid the parent origin (e.g. strict referrer policy): fall back to the main site.
  // postMessage silently drops the message if the parent is anyone else.
  return MAIN_SITE_ORIGIN;
}
