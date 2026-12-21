import { business } from "../content";
import { ReserveForm } from "../components/ReserveForm";

const faqs = [
  {
    q: "Do you take walk-ins?",
    a: "Yes. We keep the eight counter seats and the patio for walk-ins every night. Fridays fill up by 6:30, so come early or join the waitlist at the host stand.",
  },
  {
    q: "Can you cook for allergies?",
    a: "Most dishes can be made without nuts, dairy or gluten. Note it in your booking and your server will walk you through the menu with the kitchen.",
  },
  {
    q: "Are children welcome?",
    a: "Very. We have high chairs, crayons, and a small plate of buttered pasta that isn’t on the menu.",
  },
  {
    q: "What is your corkage fee?",
    a: "$25 a bottle, waived for every bottle you buy from our list. Two bottles maximum per table.",
  },
  {
    q: "What if I need to cancel?",
    a: "Cancel any time before 2 pm on the day. For parties of six or more we ask for 24 hours’ notice.",
  },
];

export default function ReservePage() {
  return (
    <>
      <header className="page-head page-head--plain">
        <div className="wrap">
          <h1 className="page-head__h">Reserve a table</h1>
          <p className="page-head__lead">
            Book up to 30 days ahead for parties of one to six. For seven or more, see private dining below or call {business.phone}.
          </p>
        </div>
      </header>
      <div className="wrap reserve">
        <ReserveForm />
        <aside className="reserve__aside">
          <section id="private-dining" className="pd">
            <h2 className="h3">Private dining</h2>
            <p>The back room seats 12 to 24 at one long table, with its own sound system and a window onto the wood oven.</p>
            <dl className="pd__list">
              <div>
                <dt>Family-style menu</dt>
                <dd>$55 a guest</dd>
              </div>
              <div>
                <dt>Chef’s tasting menu</dt>
                <dd>$85 a guest</dd>
              </div>
              <div>
                <dt>Wine pairing</dt>
                <dd>$40 a guest</dd>
              </div>
            </dl>
            <p className="pd__note">
              Call {business.phone} or email {business.email} with your date and party size.
            </p>
          </section>
          <section>
            <h2 className="h3">Good to know</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q} name="reserve-faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
