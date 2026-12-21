/**
 * Focus an element and scroll it into view inside this document only. A plain .focus() or
 * scrollIntoView() can also scroll the page that embeds the template; this never touches the
 * parent window.
 */
export function focusInFrame(el: HTMLElement | null, margin = 96) {
  if (!el) return;
  el.focus({ preventScroll: true });
  const r = el.getBoundingClientRect();
  const h = window.innerHeight;
  if (r.top < margin || r.bottom > h - margin) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = window.scrollY + r.top - Math.max(margin, (h - Math.min(r.height, h)) / 3);
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }
}
