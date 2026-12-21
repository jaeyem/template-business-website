import Image from "@/lib/kit/Image";
import { faqs, team } from "../content";
import plans from "../images/plans.jpg";
import carpenter from "../images/carpenter.jpg";

export default function AboutPage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">A builder that answers the phone</h1>
          <p className="phead__lead">
            Tom Ridgeway started framing houses in 1998 and opened Ridgeway Build Co. in 2006 with two carpenters and a borrowed truck. Today we’re a
            crew of 28, and we still take on only eight projects at a time.
          </p>
        </div>
      </header>
      <section className="wrap sec about">
        <div className="about__img">
          <Image src={plans} alt="Builder marking up construction drawings with a pencil" preload sizes="(min-width: 1000px) 50vw, 100vw" />
        </div>
        <div className="about__text">
          <h2 className="h3">Why only eight at a time</h2>
          <p>
            Every project gets a lead carpenter who is there from demolition to handover. Capping our workload means that person is never split
            between three sites, and you always know who to call.
          </p>
          <p>
            We also keep framing, finish carpentry and cabinetry in-house. It costs us more, but it means the people who build your walls are the
            same people who will fix a sticky door five years from now.
          </p>
        </div>
      </section>
      <section className="sec sec--chalk" aria-labelledby="team-h">
        <div className="wrap team">
          <div>
            <h2 id="team-h" className="h2">
              The people you’ll meet
            </h2>
            <div className="team__img">
              <Image src={carpenter} alt="Carpenter in safety gear measuring a timber beam on site" sizes="(min-width: 1000px) 40vw, 100vw" placeholder="blur" quality={60} />
            </div>
          </div>
          <ul className="team__list">
            {team.map((t) => (
              <li key={t.name}>
                <h3>{t.name}</h3>
                <p className="team__role">{t.role}</p>
                <p>{t.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap sec faqwrap" aria-labelledby="faq-h">
        <h2 id="faq-h" className="h2">
          Questions we hear at every site visit
        </h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q} name="rw-faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
