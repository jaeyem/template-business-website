"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { templateHref } from "@/lib/kit/paths";

const slug = "accounting-firm";
const nav = [
  { path: "/services", label: "Services & fees" },
  { path: "/about", label: "About us" },
  { path: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link href={templateHref(slug)} className="mark" aria-label="Halden & Marsh, CPAs, home">
          <span className="mark__name">Halden &amp; Marsh</span>
          <span className="mark__sub">Certified Public Accountants</span>
        </Link>
        <button type="button" className="hdr__toggle" aria-expanded={open} aria-controls="hm-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="hm-nav" className="hdr__nav" data-open={open} aria-label="Main">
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
          <Link href={templateHref(slug, "/contact")} className="btn btn--ink btn--sm">
            Book a consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
