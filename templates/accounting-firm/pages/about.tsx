import Image from "@/lib/kit/Image";
import { people } from "../content";
import { portraits, type PortraitId } from "../components/portraits";
import office from "../images/office.jpg";

const milestones = [
  { year: "2005", text: "Robert Halden opens a two-person practice above a bakery on Pike Street." },
  { year: "2011", text: "Elena Marsh joins as partner and starts our nonprofit practice." },
  { year: "2016", text: "We add monthly bookkeeping and payroll for small businesses." },
  { year: "2020", text: "Every client moves to a secure portal. Half never need to visit again." },
  { year: "2025", text: "Eleven people, 600 clients, and still the same phone number." },
];

export default function AboutPage() {
  return (
    <>
      <header className="phead ledger">
        <div className="wrap">
          <h1 className="phead__h">A small firm on purpose</h1>
          <p className="phead__lead">
            We could grow faster. We’d rather know every client by name, answer the phone ourselves, and keep the same accountant on your file for
            decades.
          </p>
        </div>
      </header>

      <section className="wrap sec story">
        <div className="story__img">
          <Image src={office} alt="Bright meeting room with a long table and tall windows" preload sizes="(min-width: 1000px) 50vw, 100vw" />
        </div>
        <ol className="timeline" aria-label="Our history">
          {milestones.map((m) => (
            <li key={m.year}>
              <span className="timeline__y">{m.year}</span>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec band" aria-labelledby="team-h">
        <div className="wrap">
          <h2 id="team-h" className="h2">
            Our team
          </h2>
          <ul className="bios">
            {people.map((p) => (
              <li key={p.id} className="bio">
                <Image src={portraits[p.id as PortraitId]} alt={`Portrait of ${p.name}`} sizes="(min-width: 1000px) 14vw, 30vw" placeholder="blur" quality={60} />
                <div>
                  <h3>{p.name}</h3>
                  <p className="bio__role">
                    {p.role}, {p.creds}
                  </p>
                  <p className="bio__focus">Focus: {p.focus}</p>
                  <details>
                    <summary>Read bio</summary>
                    <p>{p.bio}</p>
                  </details>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap sec creds" aria-labelledby="cred-h">
        <h2 id="cred-h" className="h2">
          Credentials
        </h2>
        <ul className="creds__list">
          <li>Licensed by the Washington State Board of Accountancy</li>
          <li>Two partners authorized to represent clients before the IRS</li>
          <li>Peer reviewed every three years, most recently in 2024</li>
          <li>All staff complete 40 hours of continuing education a year</li>
        </ul>
      </section>
    </>
  );
}
