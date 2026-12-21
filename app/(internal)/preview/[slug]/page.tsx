import { notFound } from "next/navigation";
import { templates } from "@/lib/generated/registry";
import { templateHref } from "@/lib/kit/paths";
import { PreviewFrames } from "./PreviewFrames";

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
  return (
    <main style={{ padding: 20 }}>
      <p style={{ margin: "0 0 12px" }}>
        <a href="/">All templates</a> / <strong>{t.name}</strong> ({t.business})
      </p>
      <PreviewFrames src={templateHref(t.slug)} name={t.name} frames={frames} scale={0.5} />
    </main>
  );
}
