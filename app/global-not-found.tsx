import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: false },
  // Inline icon, so browsers do not request a /favicon.ico that does not exist.
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Crect width=%2232%22 height=%2232%22 rx=%227%22 fill=%22%231b1d21%22/%3E%3C/svg%3E" },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100dvh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", color: "#1b1d21" }}>
        <main style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ margin: "0 0 8px", fontSize: 24 }}>This preview page doesn’t exist</h1>
          <p style={{ margin: 0, color: "#5b6170" }}>Choose a template from the StudioVertix site.</p>
        </main>
      </body>
    </html>
  );
}
