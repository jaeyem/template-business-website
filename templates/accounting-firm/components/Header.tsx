"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useMobileMenu } from "@/lib/kit/useMobileMenu";
import { templateHref } from "@/lib/kit/paths";

const slug = "accounting-firm";
const nav = [
  { path: "/services", label: "Services & fees" },
  { path: "/about", label: "About us" },
  { path: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const menu = useMobileMenu();
  const open = menu.open;

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link href={templateHref(slug)} className="mark">
          <span className="mark__name">Halden &amp; Marsh</span>
          <span className="mark__sub">Certified Public Accountants</span>
          <span className="sr">, home</span>
        </Link>
        <button {...menu.toggleProps} className="hdr__toggle" aria-controls="hm-nav">
          {open ? "Close" : "Menu"}
        </button>
        <nav ref={menu.navRef} id="hm-nav" className="hdr__nav" data-open={open} aria-label="Main">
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
