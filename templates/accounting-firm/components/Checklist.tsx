"use client";

import { useState } from "react";
import { checklist } from "../content";

export function Checklist() {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (item: string) => setDone((d) => (d.includes(item) ? d.filter((x) => x !== item) : [...d, item]));
  const pct = Math.round((done.length / checklist.length) * 100);

  return (
    <div className="chk">
      <div className="chk__bar" role="progressbar" aria-valuenow={done.length} aria-valuemin={0} aria-valuemax={checklist.length} aria-label="Documents gathered">
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="chk__count" aria-live="polite">
        {done.length === checklist.length ? "All set. Bring these to your appointment." : `${done.length} of ${checklist.length} gathered`}
      </p>
      <ul>
        {checklist.map((item) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={done.includes(item)} onChange={() => toggle(item)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
