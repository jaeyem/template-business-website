"use client";

import type { ReactNode } from "react";
import { focusInFrame } from "@/lib/kit/focusInFrame";

export const BOOK_EVENT = "halo:book";

/** Pre-selects a service in the booking widget, then scrolls to it and moves focus there. */
export function BookButton({ serviceId, children, className }: { serviceId: string; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: serviceId }));
        const book = document.getElementById("book");
        if (book && !book.hasAttribute("tabindex")) book.setAttribute("tabindex", "-1");
        focusInFrame(book);
      }}
    >
      {children}
    </button>
  );
}
