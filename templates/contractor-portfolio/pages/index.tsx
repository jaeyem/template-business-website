import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { templateHref } from "@/lib/kit/paths";
import { projects, services, steps } from "../content";
import { TitleBlock } from "../components/TitleBlock";
import { Testimonials } from "../components/Testimonials";
import hero from "../images/hero.jpg";
import crew from "../images/crew.jpg";

const slug = "contractor-portfolio";
const featured = ["cedar-lane", "courtyard", "maple-kitchen"].map((id) => projects.find((p) => p.id === id)!);
const alder = projects[0];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__img">
          <Image src={hero} alt={alder.images[0].alt} preload sizes="100vw" />
        </div>
        <div className="wrap hero__over">
          <div className="hero__copy">
            <h1 className="hero__h">Homes built to be lived in for decades.</h1>
            <p className="hero__lead">Design-build contractor for custom homes, additions and remodels across the Front Range since 2006.</p>
            <div className="hero__actions">
              <Link href={templateHref(slug, "/projects")} className="btn btn--timber btn--lg">
                See our projects
              </Link>
              <Link href={templateHref(slug, "/contact")} className="btn btn--ghost-light btn--lg">
                Request an estimate
              </Link>
            </div>
          </div>
          <TitleBlock project={alder} className="tb--hero" />
        </div>
      </section>

      <section className="creds" aria-label="Credentials">
        <ul className="wrap creds__list">
          <li>
            <strong>212</strong> homes built and remodeled since 2006
          </li>
          <li>
            <strong>Fixed-price</strong> estimates, line by line
          </li>
          <li>
            <strong>5-year</strong> written workmanship warranty
          </li>
          <li>
            <strong>Our own crews,</strong> no subcontracted framing
          </li>
        </ul>
      </section>

      <section className="sec wrap" aria-labelledby="feat-h">
        <div className="sec__head">
          <h2 id="feat-h" className="h2">
            Recent work
          </h2>
          <Link href={templateHref(slug, "/projects")} className="arrow-link">
            All {projects.length} projects
          </Link>
        </div>
        <div className="feat">
          {featured.map((p, i) => (
            <article key={p.id} className="feat__row" data-flip={i % 2 === 1 || undefined}>
              <div className="feat__img">
                <Image src={p.images[0].src} alt={p.images[0].alt} sizes="(min-width: 1000px) 60vw, 100vw" placeholder="blur" quality={60} />
              </div>
              <div className="feat__text">
                <h3 className="h3">{p.title}</h3>
                <p>{p.summary}</p>
                <p className="feat__story">{p.story}</p>
                <TitleBlock project={p} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="blue" aria-labelledby="svc-h">
        <div className="wrap blue__grid">
          <div>
            <h2 id="svc-h" className="h2 h2--light">
              What we build
            </h2>
            <div className="blue__img">
              <Image src={crew} alt="Two carpenters cutting trim at a miter saw inside a house" sizes="(min-width: 1000px) 36vw, 100vw" placeholder="blur" quality={60} />
            </div>
          </div>
          <ul className="svc">
            {services.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="proc-h">
        <h2 id="proc-h" className="h2">
          How a project runs
        </h2>
        <ol className="proc">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="proc__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="proc__time">{s.time}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec sec--chalk" aria-labelledby="tst-h">
        <div className="wrap">
          <h2 id="tst-h" className="h2">
            From the people we built for
          </h2>
          <Testimonials />
        </div>
      </section>
    </>
  );
}
