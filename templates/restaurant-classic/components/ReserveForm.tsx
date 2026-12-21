"use client";

import { useMemo } from "react";
import { DemoNote } from "@/lib/kit/DemoNote";
import { rules, useDemoForm, type Rule } from "@/lib/kit/useDemoForm";

const notMonday: Rule = (v) => (v && new Date(`${v}T00:00:00`).getDay() === 1 ? "We’re closed on Mondays. Choose another day." : null);

const schema = {
  date: [rules.required("Choose a date."), rules.futureDate(), notMonday],
  time: [rules.required("Choose a time.")],
  party: [rules.required()],
  name: [rules.required("Enter the name for the booking.")],
  phone: [rules.required("Enter a phone number so we can reach you."), rules.phone()],
  email: [rules.required("Enter an email address."), rules.email()],
  occasion: [],
  notes: [],
};

/** Evening slots by weekday (0 = Sunday). */
function slotsFor(dateStr: string): string[] {
  if (!dateStr) return [];
  const day = new Date(`${dateStr}T00:00:00`).getDay();
  if (day === 1) return [];
  const [start, end] = day === 0 ? [16, 20.5] : day === 5 || day === 6 ? [17, 22] : [17, 21];
  const out: string[] = [];
  for (let t = start; t <= end; t += 0.5) out.push(`${Math.floor(t)}:${t % 1 ? "30" : "00"}`);
  return out;
}

/** A few slots show as fully booked so the demo feels like a real book. */
function isTaken(dateStr: string, slot: string) {
  const seed = [...(dateStr + slot)].reduce((a, c) => a + c.charCodeAt(0), 0);
  return seed % 5 === 0;
}

const label12 = (slot: string) => {
  const [h, m] = slot.split(":").map(Number);
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} pm`;
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function ReserveForm() {
  const f = useDemoForm(schema, { party: "2" });
  const slots = useMemo(() => slotsFor(f.values.date), [f.values.date]);
  const party = Number(f.values.party);

  if (f.status === "success") {
    const when = new Date(`${f.values.date}T00:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    return (
      <div className="rsv rsv--done" role="status" ref={f.successRef}>
        <p className="rsv__done-h">Your table is held, {f.values.name.split(" ")[0]}.</p>
        <p>
          Table for {party} on {when} at {label12(f.values.time)}. We hold tables for 15 minutes, so call us if you’re running late.
        </p>
        <DemoNote className="demo-note" />
        <button type="button" className="btn btn--ghost" onClick={f.reset}>
          Make another reservation
        </button>
      </div>
    );
  }

  const err = (k: keyof typeof schema) =>
    f.errors[k] ? (
      <p className="field__err" id={f.errorId(k)}>
        {f.errors[k]}
      </p>
    ) : null;

  return (
    <form className="rsv" noValidate onSubmit={f.handleSubmit()}>
      <fieldset className="rsv__group">
        <legend className="rsv__legend">When</legend>
        <div className="field">
          <label htmlFor={f.id("party")}>Guests</label>
          <div className="stepper">
            <button type="button" aria-label="Fewer guests" disabled={party <= 1} onClick={() => f.setValue("party", String(party - 1))}>
              −
            </button>
            <output id={f.id("party")} aria-live="polite">
              {party} {party === 1 ? "guest" : "guests"}
            </output>
            <button type="button" aria-label="More guests" disabled={party >= 6} onClick={() => f.setValue("party", String(party + 1))}>
              +
            </button>
          </div>
          {party >= 6 && <p className="field__hint">Seven or more? Book the private room below or call us.</p>}
        </div>
        <div className="field">
          <label htmlFor={f.id("date")}>Date</label>
          <input
            type="date"
            min={today()}
            {...f.field("date")}
            onChange={(e) => {
              f.setValue("date", e.target.value);
              f.setValue("time", "");
            }}
          />
          {err("date")}
        </div>
        <div className="field">
          <span className="field__label" id="time-label">
            Time
          </span>
          {!f.values.date ? (
            <p className="field__hint">Pick a date to see open tables.</p>
          ) : slots.length === 0 ? (
            <p className="field__hint">We’re closed that day.</p>
          ) : (
            <div className="slots" role="radiogroup" aria-labelledby="time-label" aria-describedby={f.errors.time ? f.errorId("time") : undefined}>
              {slots.map((s) => {
                const taken = isTaken(f.values.date, s);
                return (
                  <label key={s} className="slot" data-taken={taken || undefined}>
                    <input
                      type="radio"
                      name="time"
                      value={s}
                      id={s === slots[0] ? f.id("time") : undefined}
                      checked={f.values.time === s}
                      disabled={taken}
                      onChange={() => f.setValue("time", s)}
                    />
                    <span>{label12(s)}</span>
                  </label>
                );
              })}
            </div>
          )}
          {err("time")}
        </div>
      </fieldset>

      <fieldset className="rsv__group">
        <legend className="rsv__legend">Who</legend>
        <div className="field">
          <label htmlFor={f.id("name")}>Name</label>
          <input type="text" autoComplete="name" {...f.field("name")} />
          {err("name")}
        </div>
        <div className="rsv__pair">
          <div className="field">
            <label htmlFor={f.id("phone")}>Phone</label>
            <input type="tel" autoComplete="tel" inputMode="tel" {...f.field("phone")} />
            {err("phone")}
          </div>
          <div className="field">
            <label htmlFor={f.id("email")}>Email</label>
            <input type="email" autoComplete="email" {...f.field("email")} />
            {err("email")}
          </div>
        </div>
        <div className="field">
          <label htmlFor={f.id("occasion")}>Occasion (optional)</label>
          <select {...f.field("occasion")}>
            <option value="">None</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Date night</option>
            <option>Business dinner</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor={f.id("notes")}>Allergies or requests (optional)</label>
          <textarea rows={3} {...f.field("notes")} placeholder="High chair, a quiet table, a nut allergy…" />
        </div>
      </fieldset>

      <button type="submit" className="btn btn--saffron btn--wide" disabled={f.status === "submitting"}>
        {f.status === "submitting" ? "Holding your table…" : "Reserve table"}
      </button>
    </form>
  );
}
