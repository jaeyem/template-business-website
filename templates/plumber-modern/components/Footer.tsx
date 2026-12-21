import Link from "@/lib/kit/Link";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { templateHref } from "@/lib/kit/paths";
import { business, towns } from "../content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const slug = "plumber-modern";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__grid">
        <div className="ftr__brand">
          <Logo />
          <p>Family-owned since 2009. Licensed, insured, and on call around the clock.</p>
          <p className="ftr__lic">{business.license}</p>
        </div>
        <div>
          <h2 className="ftr__h">Contact</h2>
          <ul className="ftr__list">
            <li>
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
            <li>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
            <li>{business.address}</li>
            <li>Office: Mon–Fri 7 am–6 pm. Dispatch: 24/7.</li>
          </ul>
        </div>
        <div>
          <h2 className="ftr__h">Services</h2>
          <ul className="ftr__list">
            <li>
              <Link href={templateHref(slug, "/services")}>Repairs</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/services")}>Drains &amp; sewer</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/services")}>Water heaters</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/quote")}>Get a quote</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="ftr__h">Where we work</h2>
          <p className="ftr__towns">{towns.map((t) => t.name).join(", ")}.</p>
          <div className="ftr__social">
            <ExternalLink href={business.google} aria-label="Google reviews">
              <Icon name="star" size={20} />
            </ExternalLink>
            <ExternalLink href={business.facebook} aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
              </svg>
            </ExternalLink>
          </div>
        </div>
      </div>
      <div className="wrap">
        <p className="ftr__fine">© 2026 Tidewell Plumbing &amp; Drain. Fictional business created for a website template preview.</p>
      </div>
    </footer>
  );
}

/** Thumb-reach call and quote buttons, mobile only. */
export function CallBar() {
  return (
    <div className="callbar">
      <a href={business.phoneHref} className="callbar__call">
        <Icon name="phone" size={20} />
        Call now
      </a>
      <Link href={templateHref(slug, "/quote")} className="callbar__quote">
        Get a quote
      </Link>
    </div>
  );
}
