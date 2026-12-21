import { templates } from "@/lib/generated/registry";
import { templateHref } from "@/lib/kit/paths";
import { MAIN_SITE_ORIGIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const s = {
  wrap: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px 64px" },
  table: { width: "100%", borderCollapse: "collapse" as const, background: "#fff", fontSize: 14 },
  th: { textAlign: "left" as const, padding: "10px 12px", borderBottom: "2px solid #d5d8de", background: "#eceef1" },
  td: { padding: "10px 12px", borderBottom: "1px solid #e3e5e9", verticalAlign: "top" as const },
  code: { fontFamily: "ui-monospace, monospace", fontSize: 13 },
};

export default function Index() {
  return (
    <main style={s.wrap}>
      <h1 style={{ margin: "0 0 4px" }}>StudioVertix template host</h1>
      <p style={{ margin: "0 0 24px", color: "#5b6170" }}>
        Internal index for the team. Templates are embedded by {MAIN_SITE_ORIGIN}. Manifest:{" "}
        <a href="/templates.json">/templates.json</a>. Public URL: {SITE_URL}.
      </p>
      <table style={s.table}>
        <thead>
          <tr>
            <th style={s.th}>Thumbnail</th>
            <th style={s.th}>Template</th>
            <th style={s.th}>Pages</th>
            <th style={s.th}>Tags</th>
            <th style={s.th}>QA</th>
          </tr>
        </thead>
        <tbody>
          {templates.map((t) => (
            <tr key={t.slug}>
              <td style={s.td}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/thumbnails/${t.slug}.webp`} alt="" width={160} height={100} style={{ display: "block", background: "#e3e5e9" }} />
              </td>
              <td style={s.td}>
                <strong>{t.name}</strong>
                <div>{t.business}</div>
                <div style={{ color: "#5b6170" }}>{t.category}</div>
                <div style={s.code}>{t.slug}</div>
              </td>
              <td style={s.td}>
                {t.pages.map((p) => (
                  <div key={p.path}>
                    <a href={templateHref(t.slug, p.path)}>{p.title}</a> <span style={s.code}>{p.path}</span>
                  </div>
                ))}
              </td>
              <td style={s.td}>{t.tags.join(", ")}</td>
              <td style={s.td}>
                <a href={`/preview/${t.slug}`}>3-width preview</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
