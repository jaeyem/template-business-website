import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link with viewport prefetching turned off. Use it for every link inside a template.
 *
 * Next.js normally prefetches each visible link while the page is still painting, which
 * competes with the hero for bandwidth on slow phones. FrameBridge prefetches the
 * template's internal pages a moment after load instead, so navigation stays instant.
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
