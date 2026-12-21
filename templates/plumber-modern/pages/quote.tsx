import { business } from "../content";
import { Icon } from "../components/Icon";
import { QuoteForm } from "../components/QuoteForm";

export default function QuotePage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">Get a quote</h1>
          <p className="phead__lead">Three quick steps. A dispatcher calls you back with a flat-rate price and an arrival window.</p>
        </div>
      </header>
      <div className="wrap quote-page">
        <QuoteForm />
        <aside className="quote-aside">
          <div className="quote-aside__urgent">
            <p className="quote-aside__h">Water leaking right now?</p>
            <p>Don’t fill in a form. Turn off the main valve and call dispatch.</p>
            <a href={business.phoneHref} className="btn btn--yellow">
              <Icon name="phone" size={20} />
              {business.phone}
            </a>
          </div>
          <ul className="quote-aside__list">
            <li>
              <Icon name="check" size={20} /> Free quotes, no obligation
            </li>
            <li>
              <Icon name="check" size={20} /> Fixed price before work starts
            </li>
            <li>
              <Icon name="check" size={20} /> 12 months interest-free on jobs over $1,000
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
