"use client";

import { useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#stylists", label: "Stylists" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr">
      <div className="hdr__in">
        <a href="#top" className="hdr__mark" aria-label="Halo & Hue, back to top">
          Halo <em>&amp;</em> Hue
        </a>
        <nav className="hdr__nav" data-open={open} id="hh-nav" aria-label="Sections">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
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
          <button type="button" className="hdr__toggle" aria-expanded={open} aria-controls="hh-nav" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
