"use client";

import { useMobileMenu } from "@/lib/kit/useMobileMenu";

const links = [
  { href: "#services", label: "Services" },
  { href: "#stylists", label: "Stylists" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const menu = useMobileMenu();
  const open = menu.open;
  return (
    <header className="hdr">
      <div className="hdr__in">
        <a href="#top" className="hdr__mark" aria-label="Halo & Hue, back to top">
          Halo <em>&amp;</em> Hue
        </a>
        <nav ref={menu.navRef} className="hdr__nav" data-open={open} id="hh-nav" aria-label="Sections">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hdr__end">
          <a href="#book" className="btn btn--plum hdr__book">
            Book
          </a>
          <button {...menu.toggleProps} className="hdr__toggle" aria-controls="hh-nav">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
