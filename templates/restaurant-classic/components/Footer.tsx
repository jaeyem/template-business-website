import Link from "@/lib/kit/Link";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { templateHref } from "@/lib/kit/paths";
import { business, hours } from "../content";

const slug = "restaurant-classic";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__grid">
        <div>
          <p className="ftr__mark">Verdella</p>
          <p className="ftr__line">
            {business.street}
            <br />
            {business.city}
          </p>
          <p className="ftr__line">
            <a href={business.phoneHref}>{business.phone}</a>
            <br />
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
        </div>
        <div>
          <h2 className="ftr__h">Hours</h2>
          <dl className="ftr__hours">
            {hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="ftr__h">Around the table</h2>
          <ul className="ftr__links">
            <li>
              <Link href={templateHref(slug, "/menu")}>Full menu</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/reserve")}>Reservations</Link>
            </li>
            <li>
              <Link href={templateHref(slug, "/reserve#private-dining")}>Private dining</Link>
            </li>
            <li>
              <ExternalLink href={business.instagram}>Instagram</ExternalLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="ftr__fine">© 2026 Trattoria Verdella. Fictional business created for a website template preview.</p>
      </div>
    </footer>
  );
}
