import type { ReactNode } from "react";
import { internalMetadata } from "@/lib/kit/metadata";

// Root layout for the team-only pages (/ and /preview/*). Deliberately plain, and separate
// from every template's root layout so no styles are shared.
export const metadata = { ...internalMetadata, title: "StudioVertix templates (internal)" };

export default function InternalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", color: "#1b1d21", background: "#f4f5f7" }}>
        {children}
      </body>
    </html>
  );
}
