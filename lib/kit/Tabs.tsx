"use client";

import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type TabsProps = {
  labels: ReactNode[];
  children: ReactNode;
  ariaLabel: string;
  defaultIndex?: number;
  onChange?: (index: number) => void;
  classNames?: { root?: string; list?: string; tab?: string; panel?: string };
};

/**
 * Accessible tabs. Panels are server-rendered children; inactive panels are `hidden`.
 * Style the active tab with [aria-selected="true"].
 */
export function Tabs({ labels, children, ariaLabel, defaultIndex = 0, onChange, classNames = {} }: TabsProps) {
  const [active, setActive] = useState(defaultIndex);
  const base = useId().replace(/:/g, "");
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const panels = Children.toArray(children);

  const select = (i: number, focus = false) => {
    setActive(i);
    onChange?.(i);
    if (focus) refs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const n = labels.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") select((active + 1) % n, true);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") select((active - 1 + n) % n, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(n - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div className={classNames.root}>
      <div role="tablist" aria-label={ariaLabel} className={classNames.list} onKeyDown={onKey}>
        {labels.map((label, i) => (
          <button
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-controls={`${base}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={classNames.tab}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className={classNames.panel}
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
