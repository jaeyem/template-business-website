"use client";

import { useState } from "react";
import { towns } from "../content";

/** Interactive service-area map: pick a town on the map or in the list to see arrival times. */
export function AreaMap() {
  const [active, setActive] = useState(towns[0].name);
  const town = towns.find((t) => t.name === active)!;

  return (
    <div className="area">
      <div className="area__map">
        <svg viewBox="0 0 500 380" role="img" aria-label="Map of the Tidewell service area around Ashford">
          <rect width="500" height="380" fill="#E7EBEF" />
          <path d="M-10 300 C 90 260, 140 330, 230 300 S 380 200, 510 230" fill="none" stroke="#B9D3E4" strokeWidth="18" />
          <path d="M20 40 L480 360 M10 220 L490 150 M250 -10 L250 390" stroke="#fff" strokeWidth="7" />
          <circle cx="250" cy="190" r="128" fill="#FFC72C" fillOpacity=".22" stroke="#C99400" strokeDasharray="6 6" strokeWidth="1.5" />
          <circle cx="250" cy="190" r="210" fill="none" stroke="#5B6673" strokeDasharray="3 7" strokeWidth="1.5" />
          {towns.map((t) => {
            const on = t.name === active;
            return (
              <g
                key={t.name}
                transform={`translate(${t.x} ${t.y})`}
                className="area__pin"
                onClick={() => setActive(t.name)}
                data-active={on || undefined}
                data-zone={t.zone}
              >
                <circle r={on ? 11 : 7} />
                <text y={on ? -18 : -13} textAnchor="middle">
                  {t.name}
                </text>
              </g>
            );
          })}
          <g transform="translate(250 190)">
            <rect x="-13" y="-13" width="26" height="26" rx="3" fill="#1F242B" />
            <path d="M0 -7s5 5.3 5 8.8a5 5 0 0 1-10 0C-5 -1.7 0 -7 0 -7Z" fill="#FFC72C" />
          </g>
        </svg>
        <ul className="area__legend">
          <li>
            <span className="area__key area__key--core" /> Core area, no travel fee
          </li>
          <li>
            <span className="area__key area__key--ext" /> Extended area, $39 travel fee
          </li>
        </ul>
      </div>
      <div className="area__side">
        <div className="area__detail" aria-live="polite">
          <p className="area__town">{town.name}</p>
          <p>
            Typical arrival: <strong>{town.eta}</strong>
          </p>
          <p>ZIP codes: {town.zips.join(", ")}</p>
          <p>{town.zone === "core" ? "No travel fee." : "$39 travel fee, waived on jobs over $500."}</p>
        </div>
        <ul className="area__list" aria-label="Towns we serve">
          {towns.map((t) => (
            <li key={t.name}>
              <button type="button" aria-pressed={t.name === active} onClick={() => setActive(t.name)}>
                <span>{t.name}</span>
                <span className="area__eta">{t.zone === "core" ? "Core" : "Extended"}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
