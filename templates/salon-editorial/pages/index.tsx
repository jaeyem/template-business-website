import Image, { withoutBlur } from "@/lib/kit/Image";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { Gallery } from "@/lib/kit/Gallery";
import { Slider } from "@/lib/kit/Slider";
import { Tabs } from "@/lib/kit/Tabs";
import { categories, duration, hours, levels, money, policies, reviews, studio, stylists } from "../content";
import { Header } from "../components/Header";
import { BookButton } from "../components/BookButton";
import { Booking } from "../components/Booking";
import heroA from "../images/hero-a.jpg";
import heroB from "../images/hero-b.jpg";
import noorImg from "../images/stylist-noor.jpg";
import jessImg from "../images/stylist-jess.jpg";
import marenImg from "../images/stylist-maren.jpg";

const portraits = { noor: noorImg, jess: jessImg, maren: marenImg } as const;
import lavender from "../images/lavender.jpg";
import blowout from "../images/blowout.jpg";
import styling from "../images/styling.jpg";
import color from "../images/color.jpg";
import wash from "../images/wash.jpg";
import studioImg from "../images/studio.jpg";
import chairs from "../images/chairs.jpg";
import tools from "../images/tools.jpg";

const gallery = [
  { src: lavender, alt: "Long lavender waves", caption: "Lavender melt by Jess" },
  { src: blowout, alt: "Stylist blow-drying a client’s bob", caption: "Smooth blowout" },
  { src: color, alt: "Stylist applying color at the basin", caption: "Gloss and tone at the basin" },
  { src: heroB, alt: "Voluminous natural curls against a pink wall", caption: "Curl cut, diffused" },
  { src: styling, alt: "Round-brush styling in progress", caption: "Soft layers, finished with a round brush" },
  { src: wash, alt: "Client relaxing at the wash basin", caption: "The scalp ritual" },
  { src: studioImg, alt: "Bright salon floor with styling chairs and tall windows", caption: "The studio on Linden Row" },
  { src: chairs, alt: "Pink styling chairs facing a long mirror", caption: "Our color bar" },
  { src: tools, alt: "Brushes, combs and a dryer laid out on white", caption: "Tools of the trade" },
];

export default function SalonHome() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="hero__text">
            <h1 className="hero__h">
              Color that grows out beautifully.
            </h1>
            <p className="hero__lead">
              A small, light-filled studio in Old Town for balayage, curl cuts and vivid color. Three stylists, one chair each, never double-booked.
            </p>
            <div className="hero__cta">
              <a href="#book" className="btn btn--plum btn--lg">
                Book an appointment
              </a>
              <a href="#services" className="link">
                See prices
              </a>
            </div>
            <p className="hero__next">
              <span className="pulse" aria-hidden="true" />
              Next opening: tomorrow at 10:30 am with Maren
            </p>
          </div>
          <div className="hero__art">
            <div className="hero__a">
              <Image src={heroA} alt="Woman with long caramel balayage, seen from behind against a pink wall" preload sizes="(min-width: 1000px) 40vw, 80vw" />
            </div>
            <div className="hero__b">
              <Image src={heroB} alt="Close portrait with full natural curls" sizes="(min-width: 1000px) 18vw, 40vw" quality={60} />
            </div>
            <p className="hero__caption">Lived-in caramel balayage, 7 months after her last visit.</p>
          </div>
        </section>

        <section id="services" className="sec services" aria-labelledby="svc-h">
          <div className="wrap">
            <div className="sec__head">
              <h2 id="svc-h" className="h2">
                Services &amp; prices
              </h2>
              <p className="sec__lead">Prices depend on your stylist’s experience. Every price includes wash, finish and a take-home care plan.</p>
            </div>
            <Tabs ariaLabel="Service categories" labels={categories.map((c) => c.label)} classNames={{ list: "tabs", tab: "tabs__tab", panel: "tabs__panel" }}>
              {categories.map((c) => (
                <div key={c.id}>
                  <p className="services__note">{c.note}</p>
                  <table className="prices">
                    <thead>
                      <tr>
                        <th scope="col">Service</th>
                        {levels.map((l) => (
                          <th key={l} scope="col" className="num">
                            {l}
                          </th>
                        ))}
                        <th scope="col">
                          <span className="sr">Book</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.services.map((s) => (
                        <tr key={s.id}>
                          <th scope="row">
                            <span className="prices__name">{s.name}</span>
                            <span className="prices__detail">
                              {s.detail}. {duration(s.minutes)}
                            </span>
                          </th>
                          {s.prices.map((p, i) => (
                            <td key={i} className="num" data-level={levels[i]}>
                              {money(p)}
                            </td>
                          ))}
                          <td className="prices__book">
                            <BookButton serviceId={s.id} className="btn btn--line btn--sm">
                              Book<span className="sr"> {s.name}</span>
                            </BookButton>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </Tabs>
          </div>
        </section>

        <section id="stylists" className="sec stylists" aria-labelledby="sty-h">
          <div className="wrap">
            <h2 id="sty-h" className="h2">
              Meet your stylist
            </h2>
            <ul className="sty">
              {stylists.map((s) => (
                <li key={s.id} className="sty__card">
                  <div className="sty__img">
                    <Image src={portraits[s.id as keyof typeof portraits]} alt={`Portrait of ${s.name}`} sizes="(min-width: 1000px) 28vw, (min-width: 640px) 45vw, 90vw" quality={60} />
                  </div>
                  <p className="sty__level">{levels[s.level]}</p>
                  <h3 className="sty__name">{s.name}</h3>
                  <p className="sty__focus">{s.focus}</p>
                  <p className="sty__bio">{s.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="book" className="sec book" aria-labelledby="book-h">
          <div className="wrap book__grid">
            <div className="book__intro">
              <h2 id="book-h" className="h2 h2--light">
                Book your chair
              </h2>
              <p>Choose a service, a stylist and a time. You’ll get a text reminder the day before.</p>
              <p className="book__call">
                Prefer to talk? Call <a href={studio.phoneHref}>{studio.phone}</a>
              </p>
            </div>
            <Booking />
          </div>
        </section>

        <section id="gallery" className="sec" aria-labelledby="gal-h">
          <div className="wrap">
            <div className="sec__head">
              <h2 id="gal-h" className="h2">
                Recent work
              </h2>
              <ExternalLink href={studio.instagram} className="link">
                More on Instagram
              </ExternalLink>
            </div>
            <Gallery
              items={gallery.map((g) => ({ ...g, src: withoutBlur(g.src) }))}
              sizes="(min-width: 1000px) 30vw, (min-width: 640px) 45vw, 50vw"
              classNames={{ grid: "gal", item: "gal__item", dialog: "lb", figure: "lb__fig", caption: "lb__cap", close: "lb__close", nav: "lb__nav", count: "lb__count" }}
              closeLabel="Close"
              prevLabel="Previous"
              nextLabel="Next"
            />
          </div>
        </section>

        <section className="sec voices" aria-labelledby="rev-h">
          <div className="wrap">
            <h2 id="rev-h" className="h2 voices__h">
              Kind words
            </h2>
            <Slider
              ariaLabel="Client reviews"
              showCount
              prevLabel="Previous"
              nextLabel="Next"
              classNames={{ root: "q", track: "q__track", slide: "q__slide", controls: "q__controls", button: "btn btn--line btn--sm", count: "q__count" }}
            >
              {reviews.map((r) => (
                <figure key={r.name}>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    {r.name}, <span>{r.service}</span>
                  </figcaption>
                </figure>
              ))}
            </Slider>
          </div>
        </section>

        <section id="visit" className="sec visit" aria-labelledby="visit-h">
          <div className="wrap visit__grid">
            <div>
              <h2 id="visit-h" className="h2">
                Visit the studio
              </h2>
              <address className="visit__addr">
                {studio.street}
                <br />
                {studio.city}
              </address>
              <p className="visit__contact">
                <a href={studio.phoneHref}>{studio.phone}</a>
                <br />
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
              </p>
              <ExternalLink href={studio.mapsUrl} className="btn btn--line">
                Open in Maps
              </ExternalLink>
            </div>
            <dl className="visit__hours">
              {hours.map((h) => (
                <div key={h.d}>
                  <dt>{h.d}</dt>
                  <dd>{h.t}</dd>
                </div>
              ))}
            </dl>
            <div className="visit__faq">
              <h3 className="h3">Before you come in</h3>
              {policies.map((p) => (
                <details key={p.q} name="hh-policy">
                  <summary>{p.q}</summary>
                  <p>{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="ftr">
        <div className="wrap ftr__in">
          <p className="ftr__mark">
            Halo <em>&amp;</em> Hue
          </p>
          <ul className="ftr__links">
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#book">Book</a>
            </li>
            <li>
              <ExternalLink href={studio.instagram}>Instagram</ExternalLink>
            </li>
          </ul>
          <p className="ftr__fine">© 2026 Halo &amp; Hue Hair Studio. Fictional business created for a website template preview.</p>
        </div>
      </footer>
    </div>
  );
}
