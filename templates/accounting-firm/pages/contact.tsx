import { ExternalLink } from "@/lib/kit/ExternalLink";
import { firm, hours } from "../content";
import { AppointmentForm } from "../components/AppointmentForm";

export default function ContactPage() {
  return (
    <>
      <header className="phead ledger">
        <div className="wrap">
          <h1 className="phead__h">Book a consultation</h1>
          <p className="phead__lead">The first 30 minutes are free, whether you’re switching accountants or just have a question about a letter from the IRS.</p>
        </div>
      </header>
      <div className="wrap sec contact">
        <AppointmentForm />
        <aside className="contact__aside">
          <div className="contact__box">
            <h2 className="h3">Visit the office</h2>
            <p>
              {firm.street}
              <br />
              {firm.city}
            </p>
            <p>Validated parking in the Union Square garage, entrance on 6th Avenue.</p>
            <ExternalLink href={firm.mapsUrl} className="link">
              Get directions
            </ExternalLink>
          </div>
          <div className="contact__box">
            <h2 className="h3">Call or email</h2>
            <p>
              <a href={firm.phoneHref}>{firm.phone}</a>
              <br />
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
            <dl className="contact__hours">
              {hours.map((h) => (
                <div key={h.d}>
                  <dt>{h.d}</dt>
                  <dd>{h.t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
