import { notFound } from "next/navigation";
import { templates } from "@/lib/generated/registry";
import { templateHref } from "@/lib/kit/paths";

// QA page: the template in iframes at the three widths the main site's viewer uses.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

const frames = [
  { label: "Desktop 1440", width: 1440, height: 900 },
  { label: "Tablet 768", width: 768, height: 1024 },
  { label: "Mobile 390", width: 390, height: 844 },
];

export default async function Preview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = templates.find((x) => x.slug === slug);
  if (!t) notFound();
  const scale = 0.5;
  return (
    <main style={{ padding: 20 }}>
      <p style={{ margin: "0 0 16px" }}>
        <a href="/">All templates</a> / <strong>{t.name}</strong> ({t.business})
      </p>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
        {frames.map((f) => (
          <figure key={f.label} style={{ margin: 0 }}>
            <figcaption style={{ fontSize: 13, marginBottom: 6 }}>{f.label}</figcaption>
            <div style={{ width: f.width * scale, height: f.height * scale, overflow: "hidden", border: "1px solid #c9ccd2", background: "#fff" }}>
              <iframe
                src={templateHref(t.slug)}
                title={`${t.name} at ${f.label}`}
                width={f.width}
                height={f.height}
                style={{ border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }}
              />
            </div>
          </figure>
        ))}
      </div>
    </main>
  );
}
