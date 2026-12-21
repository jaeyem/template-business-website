import Link from "@/lib/kit/Link";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { templateHref } from "@/lib/kit/paths";
import { firm, hours } from "../content";

const slug = "accounting-firm";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__grid">
        <div>
          <p className="ftr__name">Halden &amp; Marsh</p>
          <p className="ftr__note">Certified Public Accountants serving individuals, small businesses and nonprofits since 2005.</p>
        </div>
        <div>
          <h2 className="ftr__h">Office</h2>
          <p>
            {firm.street}
            <br />
            {firm.city}
          </p>
          <p>
            <a href={firm.phoneHref}>{firm.phone}</a>
            <br />
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </p>
        </div>
        <div>
          <h2 className="ftr__h">Hours</h2>
          <dl className="ftr__hours">
            {hours.map((h) => (
              <div key={h.d}>
                <dt>{h.d}</dt>
                <dd>{h.t}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="ftr__h">More</h2>
          <ul className="ftr__links">
            <li>
              <Link href={templateHref(slug, "/services")}>Services &amp; fees</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/about")}>Our team</Link>
            </li>
            <li>
              <ExternalLink href={firm.linkedin}>LinkedIn</ExternalLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="ftr__fine">
          © 2026 Halden &amp; Marsh, CPAs. Fictional business created for a website template preview. Nothing here is tax advice.
        </p>
      </div>
    </footer>
  );
}
