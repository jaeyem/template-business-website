import Image from "@/lib/kit/Image";
import { audiences } from "../content";
import { Checklist } from "../components/Checklist";
import { FeeEstimator } from "../components/FeeEstimator";
import forms from "../images/forms.jpg";

export default function ServicesPage() {
  return (
    <>
      <header className="phead ledger">
        <div className="wrap">
          <h1 className="phead__h">Services and fees</h1>
          <p className="phead__lead">Every fee is fixed and agreed before we start. These are starting points; your quote depends on how complex your situation is.</p>
          <nav className="jump" aria-label="On this page">
            {audiences.map((a) => (
              <a key={a.id} href={`#${a.id}`}>
                {a.label}
              </a>
            ))}
            <a href="#estimate">Fee estimator</a>
            <a href="#checklist">Tax checklist</a>
          </nav>
        </div>
      </header>

      <div className="wrap sec svc">
        {audiences.map((a) => (
          <section key={a.id} id={a.id} className="svc__group" aria-labelledby={`${a.id}-h`}>
            <div className="svc__head">
              <h2 id={`${a.id}-h`} className="h2">
                {a.label}
              </h2>
              <p>{a.intro}</p>
            </div>
            <table className="fees">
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
          </section>
        ))}
      </div>

      <section id="estimate" className="sec band" aria-labelledby="est-h">
        <div className="wrap">
          <h2 id="est-h" className="h2">
            Estimate a monthly business package
          </h2>
          <p className="band__lead">Bookkeeping, payroll and your year-end return in one predictable monthly payment.</p>
          <FeeEstimator />
        </div>
      </section>

      <section id="checklist" className="sec wrap checkwrap" aria-labelledby="chk-h">
        <div>
          <h2 id="chk-h" className="h2">
            What to bring to your tax appointment
          </h2>
          <p className="checkwrap__lead">Tick things off as you find them. Missing something? Bring what you have and we’ll tell you what else to request.</p>
          <div className="checkwrap__img">
            <Image src={forms} alt="Tax forms, a calculator and a cup of coffee on a desk" sizes="(min-width: 1000px) 36vw, 100vw" placeholder="blur" quality={60} />
          </div>
        </div>
        <Checklist />
      </section>
    </>
  );
}
