import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { ExternalLink } from "@/lib/kit/ExternalLink";
import { Slider } from "@/lib/kit/Slider";
import { Tabs } from "@/lib/kit/Tabs";
import { DesktopImage } from "@/lib/kit/DesktopImage";
import { templateHref } from "@/lib/kit/paths";
import { business, hours, menus, reviews, specials } from "../content";
import { MenuList } from "../components/MenuList";
import hero from "../images/hero.jpg";
import chef from "../images/chef.jpg";
import tagliatelle from "../images/tagliatelle.jpg";
import margherita from "../images/margherita.jpg";
import vongole from "../images/vongole.jpg";
import pastaBench from "../images/pasta-bench.jpg";
import fire from "../images/fire.jpg";
import diavola from "../images/diavola.jpg";
import wine from "../images/wine.jpg";
import bar from "../images/bar.jpg";

const slug = "restaurant-classic";
const dinner = menus[0];
const preview = ["Antipasti", "Pasta", "Pizze dal forno"].map((t) => {
  const s = dinner.sections.find((x) => x.title === t)!;
  return { ...s, items: s.items.slice(0, 3) };
});

const kitchen = [
  { src: tagliatelle, alt: "Tagliatelle tossed with ragù in a pan", caption: "Tagliatelle al ragù" },
  { src: margherita, alt: "Margherita pizza with basil on a marble table", caption: "Margherita" },
  { src: vongole, alt: "Spaghetti with clams and chili in a speckled bowl", caption: "Spaghetti alle vongole" },
  { src: pastaBench, alt: "Fresh pasta nests beside cherry tomatoes", caption: "This morning’s pasta" },
  { src: diavola, alt: "Wood-fired pizza with rosemary on a board", caption: "From the oven" },
  { src: fire, alt: "Cook flaming a pan over the stove", caption: "The line on a Friday" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__photo">
          <Image src={hero} alt="Candlelit dinner table with plates of pasta and glasses of wine" preload sizes="(min-width: 960px) 58vw, 100vw" />
        </div>
        <div className="hero__text">
          <h1 className="hero__h">Handmade pasta and a wood-fired oven on Alder Street.</h1>
          <p className="hero__lead">A neighborhood trattoria since 2014. Pasta rolled each morning, pizza baked at 900°, and a long Italian wine list.</p>
          <div className="hero__actions">
            <Link href={templateHref(slug, "/reserve")} className="btn btn--saffron">
              Book a table
            </Link>
            <Link href={templateHref(slug, "/menu")} className="btn btn--line">
              See the menu
            </Link>
          </div>
        </div>
        <aside className="specials" aria-labelledby="specials-h">
          <h2 id="specials-h" className="specials__h">
            This week’s specials
          </h2>
          <ul>
            {specials.map((s) => (
              <li key={s.name}>
                <span className="specials__name">{s.name}</span>
                <span className="specials__price">{s.price}</span>
                <span className="specials__detail">{s.detail}</span>
              </li>
            ))}
          </ul>
          <p className="specials__foot">Until they run out. Tuesday to Sunday.</p>
        </aside>
      </section>

      <section className="story wrap">
        <div className="story__img">
          <Image src={chef} alt="Chef plating a dish under copper pendant lights" sizes="(min-width: 960px) 34vw, 100vw" quality={60} />
        </div>
        <div className="story__text">
          <h2 className="h2">Cooked the way Nonna Rosa taught us</h2>
          <p>
            Chef Giulia Ferraro grew up rolling pasta in her grandmother’s kitchen outside Bologna. At Verdella she cooks the same way: a few good
            ingredients, a lot of patience, and dishes made to be passed around the table.
          </p>
          <p>
            Our flour is milled in Oregon, our tomatoes come from San Marzano, and the oven burns local oak. Everything else changes with what the
            farmers bring on Tuesday.
          </p>
          <p className="story__sig">Giulia Ferraro, chef and owner</p>
        </div>
      </section>

      <section className="menu-peek" aria-labelledby="peek-h">
        <div className="wrap">
          <div className="menu-peek__head">
            <h2 id="peek-h" className="h2">
              From tonight’s menu
            </h2>
            <Link href={templateHref(slug, "/menu")} className="link-u">
              Full menu, drinks and dolci
            </Link>
          </div>
          <div className="menu-peek__grid">
            <Tabs ariaLabel="Menu sections" labels={preview.map((s) => s.title)} classNames={{ list: "tabs", tab: "tabs__tab", panel: "menu-peek__panel" }}>
              {preview.map((s) => (
                <MenuList key={s.title} sections={[s]} compact />
              ))}
            </Tabs>
            <div className="menu-peek__img">
              <DesktopImage src={pastaBench} alt="Nests of fresh pasta beside vine tomatoes" sizes="30vw" quality={60} />
            </div>
          </div>
        </div>
      </section>

      <section className="kitchen" aria-labelledby="kitchen-h">
        <div className="wrap">
          <h2 id="kitchen-h" className="h2">
            From the kitchen
          </h2>
          <Slider
            ariaLabel="Photos from the kitchen"
            prevLabel={<Arrow dir="left" />}
            nextLabel={<Arrow dir="right" />}
            classNames={{ root: "reel", track: "reel__track", slide: "reel__slide", controls: "reel__controls", button: "round-btn", dots: "reel__dots", dot: "reel__dot" }}
          >
            {kitchen.map((k) => (
              <figure key={k.caption}>
                <Image src={k.src} alt={k.alt} sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 80vw" quality={50} />
                <figcaption>{k.caption}</figcaption>
              </figure>
            ))}
          </Slider>
        </div>
      </section>

      <section className="voices" aria-labelledby="voices-h">
        <div className="wrap voices__in">
          <h2 id="voices-h" className="h2 voices__h">
            What guests write in our book
          </h2>
          <Slider
            ariaLabel="Guest reviews"
            showCount
            prevLabel={<Arrow dir="left" />}
            nextLabel={<Arrow dir="right" />}
            classNames={{ root: "quotes", track: "quotes__track", slide: "quotes__slide", controls: "quotes__controls", button: "round-btn round-btn--light", count: "quotes__count" }}
          >
            {reviews.map((r) => (
              <blockquote key={r.name}>
                <p>“{r.quote}”</p>
                <footer>
                  {r.name}, <span>{r.context}</span>
                </footer>
              </blockquote>
            ))}
          </Slider>
        </div>
      </section>

      <section className="visit wrap" aria-labelledby="visit-h">
        <div className="visit__info">
          <h2 id="visit-h" className="h2">
            Find us
          </h2>
          <p className="visit__addr">
            {business.street}
            <br />
            {business.city}
          </p>
          <p>Street parking on Alder and a free lot behind the bakery after 5 pm. Two blocks from the Line 6 stop.</p>
          <table className="hours">
            <caption className="sr">Opening hours</caption>
            <tbody>
              {hours.map((h) => (
                <tr key={h.days}>
                  <th scope="row">{h.days}</th>
                  <td>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="visit__actions">
            <ExternalLink href={business.mapsUrl} className="btn btn--line-dark">
              Get directions
            </ExternalLink>
            <a href={business.phoneHref} className="link-u">
              {business.phone}
            </a>
          </div>
        </div>
        <div className="visit__map" aria-hidden="true">
          <MapSketch />
        </div>
      </section>

      <section className="private">
        <Image src={bar} alt="" fill sizes="100vw" className="private__bg" quality={60} />
        <div className="private__card">
          <h2 className="h2">The back room seats 24</h2>
          <p>Birthdays, rehearsal dinners and team nights, with a family-style menu from $55 a guest.</p>
          <Link href={templateHref(slug, "/reserve#private-dining")} className="btn btn--saffron">
            Plan a private dinner
          </Link>
        </div>
        <DesktopImage src={wine} alt="" className="private__wine" sizes="22vw" quality={60} />
      </section>
    </>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={dir === "left" ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MapSketch() {
  return (
    <svg viewBox="0 0 480 360" className="mapsk">
      <rect width="480" height="360" fill="#E9E4D8" />
      <path d="M-10 250 L490 190" stroke="#fff" strokeWidth="26" />
      <path d="M150 -10 L190 370" stroke="#fff" strokeWidth="20" />
      <path d="M330 -10 L360 370" stroke="#fff" strokeWidth="14" />
      <path d="M-10 90 L490 70" stroke="#fff" strokeWidth="12" />
      <rect x="215" y="95" width="100" height="70" fill="#C9D3BF" rx="4" />
      <text x="265" y="135" textAnchor="middle" fontSize="12" fill="#4C5E45" fontFamily="var(--font-text)">
        Alder Park
      </text>
      <text x="40" y="238" fontSize="13" fill="#7A7464" fontFamily="var(--font-text)" transform="rotate(-6 40 238)">
        Alder Street
      </text>
      <text x="178" y="330" fontSize="12" fill="#7A7464" fontFamily="var(--font-text)" transform="rotate(84 178 330)">
        9th Ave
      </text>
      <g transform="translate(250 212)">
        <circle r="26" fill="#22392C" />
        <circle r="9" fill="#E8A33D" />
      </g>
      <text x="282" y="260" fontSize="15" fill="#22392C" fontFamily="var(--font-display)">
        Verdella
      </text>
    </svg>
  );
}
