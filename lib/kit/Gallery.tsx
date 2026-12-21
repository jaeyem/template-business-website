"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { Modal } from "./Modal";

export type GalleryItem = { src: StaticImageData; alt: string; caption?: string };

/**
 * Thumbnail grid that opens a lightbox. Style the grid with classNames.grid (CSS grid) and
 * the lightbox with classNames.dialog. Arrow keys move between photos.
 */
export function Gallery({
  items,
  sizes,
  classNames = {},
  closeLabel = "Close",
  prevLabel = "Previous",
  nextLabel = "Next",
}: {
  items: GalleryItem[];
  sizes: string;
  classNames?: {
    grid?: string;
    item?: string;
    dialog?: string;
    figure?: string;
    caption?: string;
    close?: string;
    nav?: string;
    count?: string;
  };
  closeLabel?: ReactNode;
  prevLabel?: ReactNode;
  nextLabel?: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className={classNames.grid}>
        {items.map((item, i) => (
          <li key={i} className={classNames.item}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open photo: ${item.alt}`}>
              <Image src={item.src} alt={item.alt} sizes={sizes} quality={60} />
            </button>
          </li>
        ))}
      </ul>
      <Modal open={open} onClose={() => setIndex(null)} label="Photo viewer" className={classNames.dialog}>
        {current && (
          <>
            <figure className={classNames.figure}>
              <Image src={current.src} alt={current.alt} sizes="(min-width: 1200px) 1100px, 92vw" />
              {current.caption && <figcaption className={classNames.caption}>{current.caption}</figcaption>}
            </figure>
            <div className={classNames.nav}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
                {prevLabel}
              </button>
              <span className={classNames.count}>
                {index! + 1} / {items.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">
                {nextLabel}
              </button>
            </div>
            <button type="button" className={classNames.close} onClick={() => setIndex(null)} aria-label="Close photo viewer" autoFocus>
              {closeLabel}
            </button>
          </>
        )}
      </Modal>
    </>
  );
}
