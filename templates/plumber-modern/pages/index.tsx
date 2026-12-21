import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { templateHref } from "@/lib/kit/paths";
import { business, featured, money, services, steps } from "../content";
import { Icon } from "../components/Icon";
import { Reviews } from "../components/Reviews";
import { Faq } from "../components/Faq";
import { ZipCheck } from "../components/ZipCheck";
import hero from "../images/hero.jpg";
import tools from "../images/tools.jpg";

const slug = "plumber-modern";
const cards = featured.map((n) => services.find((s) => s.name === n)!);

const badges = [
  { icon: "badge" as const, title: "Licensed master plumbers", text: business.license },
  { icon: "shield" as const, title: "Insured to $2 million", text: "General liability and workers’ comp" },
  { icon: "star" as const, title: "4.9 average rating", text: "From 1,240 Google reviews" },
  { icon: "check" as const, title: "2-year guarantee", text: "On every repair we make" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="hero__kicker">
              <Icon name="clock" size={18} /> Plumbers on the road in Ashford right now
            </p>
            <h1 className="hero__h">Leaks, clogs and cold showers, fixed today.</h1>
            <p className="hero__lead">Flat prices before we start, plumbers who text before they arrive, and a two-year guarantee on the work.</p>
            <div className="hero__actions">
              <Link href={templateHref(slug, "/quote")} className="btn btn--yellow btn--lg">
                Get a free quote
              </Link>
              <a href={business.phoneHref} className="btn btn--outline btn--lg">
                <Icon name="phone" size={20} />
                {business.phone}
              </a>
            </div>
          </div>
          <div className="hero__media">
            <Image src={hero} alt="Plumber fitting a drain trap under a kitchen sink" preload sizes="(min-width: 1000px) 44vw, 100vw" />
            <p className="hero__tag">
              <strong>$69</strong> diagnostic visit, waived when we do the repair
            </p>
          </div>
        </div>
        <div className="wrap">
          <ZipCheck />
        </div>
      </section>

      <section className="badges" aria-label="Why homeowners trust us">
        <ul className="wrap badges__grid">
          {badges.map((b) => (
            <li key={b.title} className="badge">
              <Icon name={b.icon} size={30} className="badge__icon" />
              <div>
                <p className="badge__t">{b.title}</p>
                <p className="badge__s">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-labelledby="svc-h">
        <div className="sec__head">
          <h2 id="svc-h" className="h2">
            What we fix most
          </h2>
          <Link href={templateHref(slug, "/services")} className="txt-link">
            All services and prices
          </Link>
        </div>
        <ul className="svc-grid">
          {cards.map((s) => (
            <li key={s.name} className="svc">
              <Icon name={s.icon} size={32} className="svc__icon" />
              <h3 className="svc__t">{s.name}</h3>
              <p className="svc__d">{s.includes}</p>
              <p className="svc__price">
                <span>From</span> {money(s.from)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="how" aria-labelledby="how-h">
        <div className="wrap how__grid">
          <div className="how__media">
            <Image src={tools} alt="Rows of pipe wrenches and pliers in a toolbox" sizes="(min-width: 1000px) 40vw, 100vw" quality={60} />
          </div>
          <div>
            <h2 id="how-h" className="h2 h2--light">
              How a visit works
            </h2>
            <ol className="how__steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="how__n">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="rev-h">
        <div className="sec__head">
          <h2 id="rev-h" className="h2">
            4.9 stars from your neighbors
          </h2>
          <p className="sec__note">1,240 reviews on Google</p>
        </div>
        <Reviews />
      </section>

      <section className="sec sec--fog" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div>
            <h2 id="faq-h" className="h2">
              Straight answers
            </h2>
            <p className="sec__lead">The questions dispatch hears most. Anything else, just call.</p>
          </div>
          <Faq />
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta__in">
          <h2 className="cta__h">Water where it shouldn’t be?</h2>
          <p>Shut off the main valve, then call. We’ll talk you through the next ten minutes.</p>
          <div className="hero__actions">
            <a href={business.phoneHref} className="btn btn--dark btn--lg">
              <Icon name="phone" size={20} />
              Call {business.phone}
            </a>
            <Link href={templateHref(slug, "/quote")} className="btn btn--outline-dark btn--lg">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
