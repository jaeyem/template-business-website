import NextImage, { type ImageProps, type StaticImageData } from "next/image";

type StaticSrc = StaticImageData | { default: StaticImageData };

/**
 * Drop-in replacement for next/image. Use it for every photo in a template.
 *
 * - Next.js attaches a small blurred preview to every imported image and, because next/image
 *   is a client component, sends it to the browser with the page even when the image doesn't
 *   use placeholder="blur". This version leaves the preview out unless the image asks for it,
 *   which keeps each page's HTML small enough to arrive in the first network round trip.
 * - An image marked `preload` (the hero, the page's largest first-screen image) is also fetched
 *   with high priority. next/image's `preload` alone adds the <link rel="preload"> but leaves the
 *   request at low priority, behind scripts.
 */
export default function Image(props: ImageProps) {
  const { src, placeholder, preload, fetchPriority } = props;
  const priority = preload && !fetchPriority ? { fetchPriority: "high" as const } : {};
  if (placeholder === "blur" || typeof src === "string") return <NextImage {...props} {...priority} />;
  return <NextImage {...props} {...priority} src={withoutBlur(src)} />;
}

/** The same image without its blur preview: for image data passed to client components. */
export function withoutBlur(src: StaticSrc): StaticImageData {
  const s = "default" in src ? src.default : src;
  return { src: s.src, width: s.width, height: s.height };
}
