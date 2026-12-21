"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * State and behaviour for a template's mobile menu (the "Menu" button and the nav it opens).
 *
 *   const menu = useMobileMenu();
 *   <button {...menu.toggleProps} aria-controls="nav-id">…</button>
 *   <nav ref={menu.navRef} id="nav-id" data-open={menu.open}>…</nav>
 *
 * While open (and only while the toggle is visible, i.e. on small screens):
 * - Tab and Shift+Tab cycle between the toggle and the menu's links (focus trap).
 * - Escape closes it and puts focus back on the toggle.
 * - Clicking any link in the menu closes it, including a link to the page you're on.
 * It also closes after every page change, and when the window grows past the mobile layout.
 */
export function useMobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const close = useCallback(() => setOpen(false), []);

  // Close after navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const nav = navRef.current;
    if (!toggle || !nav) return;
    const shown = (el: HTMLElement) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
    const toggleShown = () => shown(toggle);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggle.focus();
        return;
      }
      if (e.key !== "Tab" || !toggleShown()) return;
      const items = [toggle, ...Array.from(nav.querySelectorAll<HTMLElement>(FOCUSABLE))].filter(shown);
      if (items.length < 2) return;
      // Move through [toggle, ...links] in that order whatever the DOM order, wrapping at the ends.
      e.preventDefault();
      const i = items.indexOf(document.activeElement as HTMLElement);
      const n = items.length;
      const next = i === -1 ? (e.shiftKey ? n - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + n) % n;
      items[next].focus();
    };

    const onNavClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href]")) setOpen(false);
    };

    // The toggle disappears at the desktop breakpoint: a menu left open there would stay
    // "open" invisibly and trap focus, so close it.
    const onResize = () => {
      if (!toggleShown()) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    nav.addEventListener("click", onNavClick);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      nav.removeEventListener("click", onNavClick);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const toggleProps = {
    ref: toggleRef,
    type: "button" as const,
    "aria-expanded": open,
    onClick: () => setOpen((o) => !o),
  };

  return { open, setOpen, close, toggleRef, navRef, toggleProps };
}
