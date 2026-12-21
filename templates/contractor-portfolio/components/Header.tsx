"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { templateHref } from "@/lib/kit/paths";

const slug = "contractor-portfolio";
const nav = [
  { path: "/projects", label: "Projects" },
  { path: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link href={templateHref(slug)} className="mark" aria-label="Ridgeway Build Co., home">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <path d="M2 26 15 5l13 21" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M9 26 15 16l6 10" fill="none" stroke="#C08A4D" strokeWidth="2.5" />
          </svg>
          <span>
            Ridgeway <span className="mark__light">Build Co.</span>
          </span>
        </Link>
        <button type="button" className="hdr__toggle" aria-expanded={open} aria-controls="rw-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="rw-nav" className="hdr__nav" data-open={open} aria-label="Main">
          <ul>
            {nav.map((n) => {
              const href = templateHref(slug, n.path);
              return (
                <li key={n.path}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={templateHref(slug, "/contact")} className="btn btn--timber" aria-current={pathname === templateHref(slug, "/contact") ? "page" : undefined}>
            Request an estimate
          </Link>
        </nav>
      </div>
    </header>
  );
}
