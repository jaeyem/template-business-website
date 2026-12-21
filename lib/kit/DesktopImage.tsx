import { getImageProps, type ImageProps } from "next/image";

const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * A next/image that only exists from `from` pixels wide and up. Use it for decorative photos
 * that CSS hides on small screens: phones never download them (a display:none <Image> still
 * can be fetched early because of the browser's lazy-load margin).
 */
export function DesktopImage({ from = 960, ...props }: ImageProps & { from?: number }) {
  const {
    props: { srcSet, sizes, ...img },
  } = getImageProps(props);
  return (
    <picture style={{ display: "contents" }}>
      <source media={`(min-width: ${from}px)`} srcSet={srcSet} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...img} src={BLANK} />
    </picture>
  );
}
