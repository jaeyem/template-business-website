"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { templateHref } from "@/lib/kit/paths";

const slug = "restaurant-classic";
const nav = [
  { path: "/", label: "Home" },
  { path: "/menu", label: "Menu" },
  { path: "/reserve", label: "Reservations" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="hdr">
      <div className="hdr__in">
        <Link href={templateHref(slug)} className="hdr__mark">
          Verdella
          <span className="hdr__sub">Trattoria &amp; wood oven</span>
        </Link>
        <button
          type="button"
          className="hdr__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="hdr__bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className="hdr__nav" data-open={open} aria-label="Main">
          <ul>
            {nav.map((item) => {
              const href = templateHref(slug, item.path);
              const current = pathname === href;
              return (
                <li key={item.path}>
                  <Link href={href} aria-current={current ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={templateHref(slug, "/reserve")} className="btn btn--saffron hdr__cta">
            Book a table
          </Link>
        </nav>
      </div>
    </header>
  );
}
