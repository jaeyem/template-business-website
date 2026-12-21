"use client";

import type { ReactNode } from "react";

export const BOOK_EVENT = "halo:book";

/** Pre-selects a service in the booking widget and scrolls to it. */
export function BookButton({ serviceId, children, className }: { serviceId: string; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: serviceId }));
        document.getElementById("book")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }}
    >
      {children}
    </button>
  );
}
