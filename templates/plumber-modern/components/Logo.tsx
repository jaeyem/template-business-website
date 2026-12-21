export function Logo() {
  return (
    <span className="logo">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="4" fill="#FFC72C" />
        <path d="M17 6s7.5 8 7.5 13.2a7.5 7.5 0 0 1-15 0C9.5 14 17 6 17 6Z" fill="#1F242B" />
        <path d="M13.5 20.5a3.5 3.5 0 0 0 3.5 3.5" stroke="#FFC72C" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Tidewell</span>{" "}
        <span className="logo__sub">Plumbing &amp; Drain</span>
      </span>
    </span>
  );
}
