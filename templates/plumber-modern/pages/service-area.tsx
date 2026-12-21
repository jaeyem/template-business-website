import { AreaMap } from "../components/AreaMap";
import { ZipCheck } from "../components/ZipCheck";

export default function ServiceAreaPage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">Where we work</h1>
          <p className="phead__lead">
            Ten towns across the Ashford valley, from Kessler down to Oak Ridge. Our trucks are stocked for most repairs, so we can usually fix it on the
            first visit.
          </p>
        </div>
      </header>
      <div className="wrap area-page">
        <AreaMap />
        <div className="area-page__zip">
          <ZipCheck tone="light" />
        </div>
      </div>
    </>
  );
}
