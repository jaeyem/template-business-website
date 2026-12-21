import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { templateHref } from "@/lib/kit/paths";
import { MenuBoard } from "../components/MenuBoard";
import cacio from "../images/cacio.jpg";

export default function MenuPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap page-head__in">
          <div>
            <h1 className="page-head__h">The menu</h1>
            <p className="page-head__lead">
              Pasta made each morning, pizza from the wood oven, and a short list of things cooked over the fire. Menus change with the season: this
              is what we’re cooking in December.
            </p>
          </div>
          <div className="page-head__img">
            <Image src={cacio} alt="Plates of spaghetti with ricotta and glasses of red wine" preload sizes="(min-width: 960px) 30vw, 100vw" />
          </div>
        </div>
      </header>
      <div className="wrap">
        <MenuBoard />
        <aside className="menu-cta">
          <p>Hungry yet? Tables open every night but Monday.</p>
          <Link className="btn btn--saffron" href={templateHref("restaurant-classic", "/reserve")}>
            Book a table
          </Link>
        </aside>
      </div>
    </>
  );
}
