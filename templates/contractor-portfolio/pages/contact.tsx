import { ExternalLink } from "@/lib/kit/ExternalLink";
import { company } from "../content";
import { EstimateForm } from "../components/EstimateForm";

export default function ContactPage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">Request an estimate</h1>
          <p className="phead__lead">Tell us about your project. We’ll set up a free site visit, usually within two weeks.</p>
        </div>
      </header>
      <div className="wrap sec sec--tight contact">
        <EstimateForm />
        <aside className="contact__aside">
          <div className="contact__card">
            <h2 className="h3">What happens next</h2>
            <ol className="contact__steps">
              <li>We email you within two business days.</li>
              <li>A site visit with our estimator and designer.</li>
              <li>A fixed, line-item estimate within three weeks.</li>
            </ol>
          </div>
          <div className="contact__card contact__card--plain">
            <h2 className="h3">Office</h2>
            <p>
              {company.office}
              <br />
              {company.city}
            </p>
            <p>
              <a href={company.phoneHref}>{company.phone}</a>
              <br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <ExternalLink href={company.mapsUrl} className="arrow-link">
              Directions
            </ExternalLink>
          </div>
        </aside>
      </div>
    </>
  );
}
