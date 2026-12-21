"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { templateHref } from "@/lib/kit/paths";
import { business } from "../content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const slug = "plumber-modern";
const nav = [
  { path: "/services", label: "Services & prices" },
  { path: "/service-area", label: "Service area" },
  { path: "/quote", label: "Get a quote" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="alert">
        <div className="wrap alert__in">
          <span className="alert__dot" aria-hidden="true" />
          <span>
            <strong>Burst pipe or no hot water?</strong> <span className="alert__more">Dispatch answers 24/7, including holidays.</span>
          </span>
          <a href={business.phoneHref} className="alert__phone">
            {business.phone}
          </a>
        </div>
      </div>
      <header className="hdr">
        <div className="wrap hdr__in">
          <Link href={templateHref(slug)} aria-label="Tidewell Plumbing & Drain, home">
            <Logo />
          </Link>
          <button type="button" className="hdr__toggle" aria-expanded={open} aria-controls="pm-nav" onClick={() => setOpen((o) => !o)}>
            <span className="sr">Navigation</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </svg>
          </button>
          <nav id="pm-nav" className="hdr__nav" data-open={open} aria-label="Main">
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
            <a href={business.phoneHref} className="btn btn--yellow hdr__call">
              <Icon name="phone" size={20} />
              {business.phone}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
