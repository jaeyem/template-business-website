import type { MenuSection } from "../content";
import { DietMarks } from "./Diet";

export function MenuList({ sections, compact }: { sections: MenuSection[]; compact?: boolean }) {
  return (
    <div className={compact ? "mlist mlist--compact" : "mlist"}>
      {sections.map((section) => (
        <section key={section.title} className="mlist__sec" aria-label={section.title}>
          <h3 className="mlist__h">{section.title}</h3>
          {section.note && <p className="mlist__note">{section.note}</p>}
          <ul>
            {section.items.map((item) => (
              <li key={item.name} className="mitem" data-diet={(item.diet ?? []).join(" ")}>
                <div className="mitem__row">
                  <span className="mitem__name">
                    {item.name}
                    <DietMarks diet={item.diet} />
                  </span>
                  <span className="mitem__dots" aria-hidden="true" />
                  <span className="mitem__price">{item.price}</span>
                </div>
                <p className="mitem__detail">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
