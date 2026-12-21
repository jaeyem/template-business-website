"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type SliderProps = {
  children: ReactNode;
  ariaLabel: string;
  prevLabel?: ReactNode;
  nextLabel?: ReactNode;
  classNames?: {
    root?: string;
    track?: string;
    slide?: string;
    controls?: string;
    button?: string;
    dots?: string;
    dot?: string;
    count?: string;
  };
  /** Show "2 / 5" instead of dots. */
  showCount?: boolean;
};

/**
 * Scroll-snap carousel with previous/next buttons and dots. Works with touch swipes, trackpads
 * and keyboard. Slide widths come from your CSS (.slide { flex: 0 0 100% } etc.).
 * The track needs: display:flex; overflow-x:auto; scroll-snap-type:x mandatory.
 */
export function Slider({ children, ariaLabel, prevLabel = "Previous", nextLabel = "Next", classNames = {}, showCount }: SliderProps) {
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let best = 0;
    let bestDist = Infinity;
    items.forEach((item, i) => {
      const d = Math.abs(item.offsetLeft - el.offsetLeft - left);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setIndex(best);
    setAtEnd(left + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const clamped = Math.max(0, Math.min(items.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: items[clamped].offsetLeft - el.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={classNames.root} role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div ref={track} className={classNames.track} tabIndex={0}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className={classNames.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className={classNames.controls}>
        <button type="button" className={classNames.button} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
          {prevLabel}
        </button>
        {showCount ? (
          <span className={classNames.count} aria-live="polite">
            {index + 1} / {slides.length}
          </span>
        ) : (
          <div className={classNames.dots}>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={classNames.dot}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        )}
        <button type="button" className={classNames.button} onClick={() => go(index + 1)} disabled={atEnd} aria-label="Next slide">
          {nextLabel}
        </button>
      </div>
    </div>
  );
}
