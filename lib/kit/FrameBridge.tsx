"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { MAIN_SITE_ORIGIN, PARENT_ORIGINS } from "@/lib/site";
import { pathInTemplate } from "./paths";

/**
 * Talks to the StudioVertix live-preview viewer and keeps the template safely inside its frame.
 *
 * - Posts { type: "template-ready", slug, path } once per page load, after the load event, the
 *   page's fonts and every image in the first screen have finished (capped at a few seconds so a
 *   slow photo never leaves the viewer waiting).
 * - Posts { type: "template-navigate", slug, path } on every page change inside the template,
 *   including the browser's back and forward buttons.
 * - Answers { type: "viewer-hello" } from the parent with template-ready, for a viewer whose
 *   message listener was attached after the template loaded.
 * - Messages go only to the parent's actual origin, and only if it is on the allow-list. Never "*".
 * - Guards every click: links that would leave the template are blocked, links to other sites open
 *   in a new tab, and nothing can target or navigate the parent window. tel:, mailto: and sms:
 *   links keep their normal behaviour.
 * - Accepts { type: "viewer-device", device: "mobile" | "tablet" | "desktop" } from the main site only
 *   (www.studiovertix.com and studiovertix.com, plus test origins in local check builds). On mobile and
 *   tablet the template hides its scrollbars (scrolling still works) and shows a fingertip cursor, so it
 *   feels like the device in the viewer's frame.
 * - Blocks native form submission, so no demo form can send data or navigate.
 * - Prefetches the template's other pages shortly after load.
 */
export function FrameBridge({ slug }: { slug: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const path = pathInTemplate(slug, pathname);
  const currentPath = useRef(path);
  const lastNavPath = useRef<string | null>(null);

  // template-ready, once per document.
  useEffect(() => {
    let active = true;
    whenReady().then(() => {
      if (!active || state.readySent) return;
      state.readySent = true;
      post({ type: "template-ready", slug, path: currentPath.current });
    });
    return () => {
      active = false;
    };
  }, [slug]);

  // template-navigate on every client-side page change (links, back, forward).
  useEffect(() => {
    currentPath.current = path;
    if (lastNavPath.current === null) {
      lastNavPath.current = path;
      return;
    }
    if (lastNavPath.current !== path) {
      lastNavPath.current = path;
      post({ type: "template-navigate", slug, path });
    }
  }, [slug, path]);

  // viewer-hello -> template-ready.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (window.parent === window || event.source !== window.parent) return;
      if (!isAllowedParent(event.origin)) return;
      if ((event.data as { type?: unknown } | null)?.type !== "viewer-hello") return;
      state.helloOrigin = event.origin;
      // Before the first template-ready has gone out there's nothing to repeat: it will be sent
      // (to this origin) as soon as the page is ready.
      if (state.readySent) post({ type: "template-ready", slug, path: currentPath.current }, event.origin);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [slug]);

  // viewer-device -> data-viewer-device on <html>, styled by the sheet in applyViewerDevice.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (window.parent === window || event.source !== window.parent) return;
      if (!PARENT_ORIGINS.includes(event.origin)) return;
      const data = event.data as { type?: unknown; device?: unknown } | null;
      if (data?.type !== "viewer-device") return;
      if (data.device === "mobile" || data.device === "tablet" || data.device === "desktop") {
        applyViewerDevice(data.device);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Prefetch the template's other pages once the first screen is done (see kit/Link).
  useEffect(() => {
    const base = `/t/${slug}`;
    let timer: number | undefined;
    let idle: number | undefined;
    let active = true;
    const prefetchAll = () => {
      const seen = new Set<string>([window.location.pathname]);
      for (const a of document.querySelectorAll<HTMLAnchorElement>(`a[href^="${base}"]`)) {
        const p = new URL(a.href).pathname;
        if (seen.has(p)) continue;
        seen.add(p);
        router.prefetch(p);
      }
    };
    whenReady().then(() => {
      if (!active) return;
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(prefetchAll, { timeout: 2000 });
        else prefetchAll();
      }, 1000);
    });
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [slug, router]);

  // Link and form guards.
  useEffect(() => {
    const base = `/t/${slug}`;
    const inside = (p: string) => p === base || p.startsWith(`${base}/`);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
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

      // Phone, email and text links behave as on a real site (they never navigate the page).
      if (url.protocol === "tel:" || url.protocol === "mailto:" || url.protocol === "sms:") return;
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        event.preventDefault();
        return;
      }
      if (url.origin !== window.location.origin) {
        event.preventDefault();
        window.open(url.href, "_blank", "noopener,noreferrer");
        return;
      }
      if (!inside(url.pathname)) {
        event.preventDefault();
        return;
      }
      // An internal link aimed at the parent (_top, _parent) or another window would take the
      // viewer away: keep it in this frame instead.
      const t = (anchor.getAttribute("target") || "").toLowerCase();
      if (t && t !== "_self") {
        event.preventDefault();
        router.push(url.pathname + url.search + url.hash);
      }
    };

    const onSubmit = (event: Event) => event.preventDefault();

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, [slug, router]);

  return null;
}

type BridgeMessage =
  | { type: "template-ready"; slug: string; path: string }
  | { type: "template-navigate"; slug: string; path: string };

/** Per-document state. Module scope, so React Strict Mode's double effects can't send twice. */
const state: { readySent: boolean; helloOrigin?: string; ready?: Promise<void> } = { readySent: false };

/** How long template-ready waits, after the load event, for fonts and first-screen images. */
const READY_CAP_MS = 4000;

/** Resolves once the page has loaded, its fonts are in and the first screen's images are decoded. */
function whenReady(): Promise<void> {
  state.ready ??= new Promise<void>((resolve) => {
    const afterLoad = () => {
      const cap = window.setTimeout(resolve, READY_CAP_MS);
      Promise.all([document.fonts?.ready, firstScreenImages()]).then(() =>
        requestAnimationFrame(() => {
          window.clearTimeout(cap);
          resolve();
        }),
      );
    };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
  });
  return state.ready;
}

function firstScreenImages(): Promise<unknown> {
  const h = window.innerHeight;
  const visible = Array.from(document.images).filter((img) => {
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < h;
  });
  return Promise.all(
    visible.map((img) =>
      img.complete
        ? img.naturalWidth > 0
          ? img.decode().catch(() => undefined)
          : undefined
        : new Promise((done) => {
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          }),
    ),
  );
}

type ViewerDevice = "mobile" | "tablet" | "desktop";

/** A fingertip: a soft grey disc, the hotspot in its centre. */
const TOUCH_CURSOR =
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ccircle cx='16' cy='16' r='12' fill='rgba(130,130,140,0.38)' stroke='rgba(255,255,255,0.9)' stroke-width='1.5'/%3E%3C/svg%3E") 16 16, pointer`;

const TOUCH = `html[data-viewer-device="mobile"], html[data-viewer-device="tablet"]`;

const VIEWER_DEVICE_CSS = `
${TOUCH} { scrollbar-width: none; }
:is(${TOUCH}) * { scrollbar-width: none; cursor: ${TOUCH_CURSOR} !important; }
:is(${TOUCH}) ::-webkit-scrollbar { display: none; }
`;

/** Marks the document with the viewer's device, and adds the one stylesheet that acts on it. */
function applyViewerDevice(device: ViewerDevice) {
  if (!document.getElementById("viewer-device-css")) {
    const style = document.createElement("style");
    style.id = "viewer-device-css";
    style.textContent = VIEWER_DEVICE_CSS;
    document.head.appendChild(style);
  }
  document.documentElement.dataset.viewerDevice = device;
}

/** The main site, a local test viewer, or this host's own QA page (/preview/<slug>). */
function isAllowedParent(origin: string): boolean {
  return PARENT_ORIGINS.includes(origin) || origin === window.location.origin;
}

function post(message: BridgeMessage, to?: string) {
  if (typeof window === "undefined" || window.parent === window) return;
  const origin = to ?? parentOrigin();
  if (!origin) return;
  try {
    window.parent.postMessage(message, origin);
  } catch {
    /* parent went away */
  }
}

/** The embedding page's actual origin if it is on the allow-list; undefined otherwise. */
function parentOrigin(): string | undefined {
  let detected: string | undefined = window.location.ancestorOrigins?.[0] || state.helloOrigin;
  if (!detected && document.referrer) {
    try {
      detected = new URL(document.referrer).origin;
    } catch {
      detected = undefined;
    }
  }
  if (detected) return isAllowedParent(detected) ? detected : undefined;
  // The browser hid the parent's origin (no ancestorOrigins, no referrer, no hello yet): address
  // the main site. postMessage drops the message unless the parent really is that origin.
  return MAIN_SITE_ORIGIN;
}
