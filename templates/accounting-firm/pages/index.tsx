import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { Tabs } from "@/lib/kit/Tabs";
import { templateHref } from "@/lib/kit/paths";
import { audiences, deadlines, faqs, people, reasons, testimonials } from "../content";
import { portraits, type PortraitId } from "../components/portraits";
import hero from "../images/hero.jpg";

const slug = "accounting-firm";

export default function Home() {
  return (
    <>
      <section className="hero ledger">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 className="hero__h">Clear books and calm tax seasons, for people who’d rather be doing their real work.</h1>
            <p className="hero__lead">
              Halden &amp; Marsh is a CPA firm of eleven in downtown Lakemont. We prepare taxes, keep books and answer questions for 600 families,
              small businesses and nonprofits.
            </p>
            <div className="hero__actions">
              <Link href={templateHref(slug, "/contact")} className="btn btn--ink">
                Book a free consultation
              </Link>
              <Link href={templateHref(slug, "/services")} className="btn btn--line">
                Services and fees
              </Link>
            </div>
          </div>
          <aside className="dl" aria-labelledby="dl-h">
            <h2 id="dl-h" className="dl__h">
              Upcoming deadlines
            </h2>
            <ol className="dl__list">
              {deadlines.map((d) => (
                <li key={d.date}>
                  <time className="dl__date">
                    {d.date}
                    <span>{d.year}</span>
                  </time>
                  <div>
                    <p className="dl__what">{d.what}</p>
                    <p className="dl__who">{d.who}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="dl__foot">Clients get a reminder two weeks before each date that applies to them.</p>
          </aside>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="who-h">
        <div className="sec__head">
          <h2 id="who-h" className="h2">
            Who we work with
          </h2>
          <Link href={templateHref(slug, "/services")} className="link">
            Full fee guide
          </Link>
        </div>
        <Tabs ariaLabel="Client types" labels={audiences.map((a) => a.label)} classNames={{ list: "tabs", tab: "tabs__tab", panel: "tabs__panel" }}>
          {audiences.map((a) => (
            <div key={a.id} className="aud">
              <p className="aud__intro">{a.intro}</p>
              <table className="fees">
                <caption className="sr">Services and starting fees for {a.label}</caption>
                <tbody>
                  {a.services.map((s) => (
                    <tr key={s.name}>
                      <th scope="row">
                        <span className="fees__name">{s.name}</span>
                        <span className="fees__text">{s.text}</span>
                      </th>
                      <td>{s.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </Tabs>
      </section>

      <section className="why" aria-labelledby="why-h">
        <div className="wrap why__grid">
          <div className="why__img">
            <Image src={hero} alt="Two accountants reviewing documents together at a desk" sizes="(min-width: 1000px) 42vw, 100vw" placeholder="blur" quality={60} />
          </div>
          <div>
            <h2 id="why-h" className="h2">
              How we’re different from a tax shop
            </h2>
            <ul className="why__list">
              {reasons.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="team-h">
        <div className="sec__head">
          <h2 id="team-h" className="h2">
            The people who’ll know your file
          </h2>
          <Link href={templateHref(slug, "/about")} className="link">
            Meet the whole team
          </Link>
        </div>
        <ul className="people">
          {people.map((p) => (
            <li key={p.id}>
              <Image src={portraits[p.id as PortraitId]} alt={`Portrait of ${p.name}`} sizes="(min-width: 1000px) 22vw, (min-width: 640px) 45vw, 50vw" placeholder="blur" quality={60} />
              <h3>{p.name}</h3>
              <p className="people__role">{p.role}</p>
              <p className="people__creds">{p.creds}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="quotes ledger" aria-labelledby="q-h">
        <div className="wrap">
          <h2 id="q-h" className="h2">
            In our clients’ words
          </h2>
          <div className="quotes__grid">
            {testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.org}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap faqwrap" aria-labelledby="faq-h">
        <h2 id="faq-h" className="h2">
          Common questions
        </h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q} name="hm-faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta__in">
          <h2 className="cta__h">Start with a free 30-minute call.</h2>
          <p>Bring your questions and last year’s return. You’ll leave with a fixed fee and a plan.</p>
          <Link href={templateHref(slug, "/contact")} className="btn btn--paper">
            Book a consultation
          </Link>
        </div>
      </section>
    </>
  );
}
