import Link from "@/lib/kit/Link";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { templateHref } from "@/lib/kit/paths";
import { company } from "../content";

const slug = "contractor-portfolio";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__top">
        <p className="ftr__big">Planning something? Let’s walk the site together.</p>
        <Link href={templateHref(slug, "/contact")} className="btn btn--timber">
          Request an estimate
        </Link>
      </div>
      <div className="wrap ftr__grid">
        <div>
          <p className="ftr__h">Office</p>
          <p>
            {company.office}
            <br />
            {company.city}
          </p>
          <p>Monday to Friday, 7 am to 5 pm</p>
        </div>
        <div>
          <p className="ftr__h">Contact</p>
          <p>
            <a href={company.phoneHref}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div>
          <p className="ftr__h">Follow the work</p>
          <p>
            <ExternalLink href={company.instagram}>Instagram</ExternalLink>
            <br />
            <ExternalLink href={company.houzz}>Houzz</ExternalLink>
          </p>
        </div>
        <div>
          <p className="ftr__h">Credentials</p>
          <p>
            {company.license}
            <br />
            Bonded and insured
          </p>
        </div>
      </div>
      <div className="wrap">
        <p className="ftr__fine">© 2026 Ridgeway Build Co. Fictional business created for a website template preview.</p>
      </div>
    </footer>
  );
}
