import type { Metadata } from "next";

export const metadata: Metadata = { title: "Not found", robots: { index: false, follow: false } };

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
