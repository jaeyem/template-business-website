import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { Tabs } from "@/lib/kit/Tabs";
import { templateHref } from "@/lib/kit/paths";
import { groups, money, services } from "../content";
import { Icon } from "../components/Icon";
import pipes from "../images/pipes.jpg";
import faucet from "../images/faucet.jpg";
import vanity from "../images/vanity.jpg";
import bath from "../images/bath-modern.jpg";

const pics = { repairs: faucet, drains: pipes, heaters: vanity, remodels: bath };
const alts = {
  repairs: "Water splashing from a kitchen faucet into a glass",
  drains: "Exposed water pipes and valves on a brick wall",
  heaters: "Bathroom vanity with stone basins and wall-mounted taps",
  remodels: "Newly remodeled bathroom with a soaking tub",
};

export default function ServicesPage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">Services and flat-rate prices</h1>
          <p className="phead__lead">
            Starting prices for the jobs we do every day. You’ll get an exact, fixed price on site before any work begins, and it won’t change.
          </p>
        </div>
      </header>
      <div className="wrap svcpage">
        <Tabs ariaLabel="Service categories" labels={groups.map((g) => g.label)} classNames={{ list: "stabs", tab: "stabs__tab", panel: "stabs__panel" }}>
          {groups.map((g, i) => (
            <div key={g.id} className="gpanel">
              <div className="gpanel__intro">
                <p>{g.intro}</p>
                <Image src={pics[g.id]} alt={alts[g.id]} sizes="(min-width: 1000px) 30vw, 100vw" quality={60} loading={i === 0 ? "eager" : undefined} />
              </div>
              <ul className="plist">
                {services
                  .filter((s) => s.group === g.id)
                  .map((s) => (
                    <li key={s.name} className="prow">
                      <Icon name={s.icon} size={28} className="prow__icon" />
                      <div className="prow__main">
                        <h2 className="prow__t">{s.name}</h2>
                        <p>{s.includes}</p>
                        <p className="prow__time">
                          <Icon name="clock" size={16} /> {s.time}
                        </p>
                      </div>
                      <p className="prow__price">
                        <span>from</span>
                        {money(s.from)}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Tabs>

        <aside className="plan">
          <div>
            <h2 className="plan__h">Tidewell Care plan</h2>
            <p>An annual inspection, water heater flush, priority dispatch and 15% off every repair.</p>
          </div>
          <p className="plan__price">
            $14<span>/month</span>
          </p>
          <Link href={templateHref("plumber-modern", "/quote")} className="btn btn--dark">
            Ask about the plan
          </Link>
        </aside>
      </div>
    </>
  );
}
