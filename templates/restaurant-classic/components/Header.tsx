"use client";

import Link from "@/lib/kit/Link";
import { usePathname } from "next/navigation";
import { useMobileMenu } from "@/lib/kit/useMobileMenu";
import { templateHref } from "@/lib/kit/paths";

const slug = "restaurant-classic";
const nav = [
  { path: "/", label: "Home" },
  { path: "/menu", label: "Menu" },
  { path: "/reserve", label: "Reservations" },
];

export function Header() {
  const pathname = usePathname();
  const menu = useMobileMenu();
  const open = menu.open;

  return (
    <header className="hdr">
      <div className="hdr__in">
        <Link href={templateHref(slug)} className="hdr__mark">
          Verdella
          <span className="hdr__sub">Trattoria &amp; wood oven</span>
        </Link>
        <button {...menu.toggleProps} className="hdr__toggle" aria-controls="site-nav">
          <span className="hdr__bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav ref={menu.navRef} id="site-nav" className="hdr__nav" data-open={open} aria-label="Main">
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
