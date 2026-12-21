import type { ReactNode } from "react";
import { FrameBridge } from "./FrameBridge";
import type { TemplateMeta } from "./types";

/**
 * The <html>/<body> shell every template layout must render. Each template is its own
 * root layout, so nothing (CSS, fonts, scripts) is shared between templates.
 */
export function TemplateDocument({
  meta,
  className,
  bodyClassName,
  lang = "en",
  children,
}: {
  meta: TemplateMeta;
  className?: string;
  bodyClassName?: string;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <html lang={lang} className={className} data-template={meta.slug}>
      <body className={bodyClassName}>
        {children}
        <FrameBridge slug={meta.slug} />
      </body>
    </html>
  );
}
