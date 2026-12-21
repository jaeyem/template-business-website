import type { AnchorHTMLAttributes } from "react";

/** A link that leaves the template. Always opens in a new tab. */
export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
