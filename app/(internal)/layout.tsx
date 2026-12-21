import type { ReactNode } from "react";
import { internalMetadata } from "@/lib/kit/metadata";

// Root layout for the team-only pages (/ and /preview/*). Deliberately plain, and separate
// from every template's root layout so no styles are shared. The inline icon stops browsers
// from requesting a /favicon.ico that doesn't exist (a 404 in the console).
const icon = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1b1d21"/><text x="16" y="22" font-family="system-ui,sans-serif" font-size="17" text-anchor="middle" fill="#fff">SV</text></svg>',
)}`;

export const metadata = { ...internalMetadata, title: "StudioVertix templates (internal)", icons: { icon } };

export default function InternalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", color: "#1b1d21", background: "#f4f5f7" }}>
        {children}
      </body>
    </html>
  );
}
