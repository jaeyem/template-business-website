"use client";

import { useState } from "react";
import { Tabs } from "@/lib/kit/Tabs";
import { menus, type Diet } from "../content";
import { MenuList } from "./MenuList";

/** Full menu with category tabs and dietary filters. */
export function MenuBoard() {
  const [filters, setFilters] = useState<Diet[]>([]);
  const toggle = (d: Diet) => setFilters((f) => (f.includes(d) ? f.filter((x) => x !== d) : [...f, d]));

  const filtered = menus.map((m) => ({
    ...m,
    sections: m.sections
      .map((s) => ({ ...s, items: s.items.filter((i) => filters.every((f) => i.diet?.includes(f))) }))
      .filter((s) => s.items.length > 0),
  }));

  return (
    <div className="board">
      <div className="board__filters" role="group" aria-label="Dietary filters">
        <span className="board__filters-label">Show only</span>
        {(["V", "GF"] as Diet[]).map((d) => (
          <button key={d} type="button" className="chip" aria-pressed={filters.includes(d)} onClick={() => toggle(d)}>
            {d === "V" ? "Vegetarian" : "Gluten-free"}
          </button>
        ))}
      </div>
      <Tabs
        ariaLabel="Menus"
        labels={filtered.map((m) => m.label)}
        classNames={{ list: "tabs", tab: "tabs__tab", panel: "board__panel" }}
      >
        {filtered.map((m) => (
          <div key={m.id}>
            <p className="board__served">{m.served}</p>
            {m.sections.length ? (
              <MenuList sections={m.sections} />
            ) : (
              <p className="board__empty">Nothing on this menu matches both filters. Ask your server: the kitchen can adapt most dishes.</p>
            )}
          </div>
        ))}
      </Tabs>
      <p className="board__legend">
        <abbr className="diet__mark diet__mark--v">V</abbr> Vegetarian
        <abbr className="diet__mark diet__mark--gf">GF</abbr> Gluten-free. Tell us about allergies when you book.
      </p>
    </div>
  );
}
