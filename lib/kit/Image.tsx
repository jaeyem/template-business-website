import NextImage, { type ImageProps, type StaticImageData } from "next/image";

type StaticSrc = StaticImageData | { default: StaticImageData };

/**
 * Drop-in replacement for next/image. Use it for every photo in a template.
 *
 * - Next.js attaches a small blurred preview to every imported image and, because next/image
 *   is a client component, sends it to the browser with the page even when the image doesn't
 *   use placeholder="blur". This version leaves the preview out unless the image asks for it,
 *   which keeps each page's HTML small enough to arrive in the first network round trip.
 * - An image marked `preload` (the hero, the page's largest first-screen image) is fetched early
 *   and with high priority. next/image's `preload` alone adds the <link rel="preload"> but leaves
 *   the request at low priority, behind scripts.
 * - A responsive `preload` image (one with `sizes`) gets no <link rel="preload">: it loads eagerly
 *   at high priority instead. In the viewer the template is a cross-site iframe, and Chrome picks
 *   a preload's srcset candidate before such a frame knows its width: it fetched a wrong, small
 *   copy, then the right one, and warned that the preload went unused. The <img> is in the page's
 *   first HTML, so the browser still finds it at once, and picks its size once the width is known.
 *   React's server renderer adds its own preload for every eager <img> except those inside a
 *   <picture>, so the image is wrapped in one (display: contents, so layout doesn't change). The same
 *   goes for any responsive image marked loading="eager".
 */
export default function Image(props: ImageProps) {
  const { src, placeholder, preload, fetchPriority, sizes, loading } = props;
  const early = preload
    ? {
        fetchPriority: fetchPriority ?? ("high" as const),
        ...(sizes ? { preload: false, loading: "eager" as const } : {}),
      }
    : {};
  const image =
    placeholder === "blur" || typeof src === "string" ? (
      <NextImage {...props} {...early} />
    ) : (
      <NextImage {...props} {...early} src={withoutBlur(src)} />
    );
  // Eager responsive images (preload ones, and those marked loading="eager") stay out of React's preloads.
  return (preload || loading === "eager") && sizes ? <picture style={{ display: "contents" }}>{image}</picture> : image;
}

/** The same image without its blur preview: for image data passed to client components. */
export function withoutBlur(src: StaticSrc): StaticImageData {
  const s = "default" in src ? src.default : src;
  return { src: s.src, width: s.width, height: s.height };
}
