"use client";

import { useEffect, useMemo, useState } from "react";
import { DemoNote } from "@/lib/kit/DemoNote";
import { rules, useDemoForm } from "@/lib/kit/useDemoForm";
import { allServices, categories, duration, levels, money, stylists } from "../content";
import { BOOK_EVENT } from "./BookButton";

const stepNames = ["Service", "Stylist", "Date & time", "Your details"];

const schema = {
  name: [rules.required("Enter your name.")],
  phone: [rules.required("Enter a mobile number for reminders."), rules.phone()],
  email: [rules.required("Enter your email."), rules.email()],
  notes: [],
};

function nextDays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 1; out.length < n; i++) {
    const day = new Date(d);
    day.setDate(d.getDate() + i);
    out.push(day);
  }
  return out;
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function timesFor(date: Date) {
  const day = date.getDay();
  const [open, close] = day === 0 ? [11, 15] : day === 5 ? [9, 17] : day === 6 ? [9, 16] : day === 4 ? [10, 19] : [10, 18];
  const out: string[] = [];
  for (let h = open; h <= close; h += 1.5) out.push(`${Math.floor(h)}:${h % 1 ? "30" : "00"}`);
  return out;
}

const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
};

const taken = (key: string) => [...key].reduce((a, c) => a + c.charCodeAt(0), 0) % 4 === 0;

export function Booking() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState("");
  const [stylistId, setStylistId] = useState("any");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const f = useDemoForm(schema);

  useEffect(() => {
    const onBook = (e: Event) => {
      setServiceId((e as CustomEvent<string>).detail);
      setStep(1);
      setError("");
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const service = allServices.find((s) => s.id === serviceId);
  const stylist = stylists.find((s) => s.id === stylistId);
  const days = useMemo(() => (step >= 2 ? nextDays(14) : []), [step]);
  const works = (d: Date) => d.getDay() !== 1 && (!stylist || stylist.days.includes(d.getDay()));
  const chosenDay = days.find((d) => iso(d) === date);

  const price = service ? (stylist ? money(service.prices[stylist.level]) : `from ${money(Math.min(...service.prices))}`) : "";

  const go = (to: number) => {
    if (to > step) {
      if (step === 0 && !service) return setError("Choose a service to continue.");
      if (step === 2 && (!date || !time)) return setError("Choose a day and a time.");
    }
    setError("");
    setStep(to);
  };

  if (f.status === "success" && service && chosenDay) {
    return (
      <div className="bk bk--done" role="status" ref={f.successRef}>
        <p className="bk__done-h">See you soon, {f.values.name.split(" ")[0]}.</p>
        <dl className="bk__summary">
          <div>
            <dt>Service</dt>
            <dd>
              {service.name}, {duration(service.minutes)}
            </dd>
          </div>
          <div>
            <dt>With</dt>
            <dd>{stylist ? stylist.name : "First available stylist"}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>
              {chosenDay.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {fmtTime(time)}
            </dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{price}</dd>
          </div>
        </dl>
        <DemoNote className="demo-note" />
        <button
          type="button"
          className="btn btn--line"
          onClick={() => {
            f.reset();
            setStep(0);
            setServiceId("");
            setStylistId("any");
            setDate("");
            setTime("");
          }}
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bk">
      <ol className="bk__steps">
        {stepNames.map((n, i) => (
          <li key={n} data-state={i < step ? "done" : i === step ? "current" : "todo"} aria-current={i === step ? "step" : undefined}>
            {i < step ? (
              <button type="button" onClick={() => go(i)}>
                {n}
              </button>
            ) : (
              <span>{n}</span>
            )}
          </li>
        ))}
      </ol>

      {service && step > 0 && (
        <ul className="bk__picked" aria-label="Your choices so far">
          <li>
            <strong>{service.name}</strong>
          </li>
          <li>{duration(service.minutes)}</li>
          {step > 1 && <li>{stylist ? stylist.name : "First available"}</li>}
          <li>{price}</li>
        </ul>
      )}

      {step === 0 && (
        <fieldset className="bk__fs">
          <legend className="bk__q">What would you like done?</legend>
          <div className="bk__services">
            {categories.map((c) => (
              <div key={c.id} className="bk__cat">
                <p className="bk__cat-h">{c.label}</p>
                {c.services.map((s) => (
                  <label key={s.id} className="opt">
                    <input type="radio" name="service" checked={serviceId === s.id} onChange={() => setServiceId(s.id)} />
                    <span className="opt__box">
                      <span className="opt__name">{s.name}</span>
                      <span className="opt__meta">
                        {duration(s.minutes)}, from {money(s.prices[0])}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && service && (
        <fieldset className="bk__fs">
          <legend className="bk__q">Who would you like to see?</legend>
          <div className="bk__stylists">
            <label className="opt">
              <input type="radio" name="stylist" checked={stylistId === "any"} onChange={() => setStylistId("any")} />
              <span className="opt__box">
                <span className="opt__name">First available</span>
                <span className="opt__meta">Earliest opening, from {money(Math.min(...service.prices))}</span>
              </span>
            </label>
            {stylists.map((s) => (
              <label key={s.id} className="opt">
                <input type="radio" name="stylist" checked={stylistId === s.id} onChange={() => setStylistId(s.id)} />
                <span className="opt__box">
                  <span className="opt__name">{s.name}</span>
                  <span className="opt__meta">
                    {levels[s.level]}, {money(service.prices[s.level])}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <div className="bk__fs">
          <p className="bk__q" id="day-label">
            Pick a day
          </p>
          <div className="days" role="radiogroup" aria-labelledby="day-label">
            {days.map((d) => {
              const open = works(d);
              const key = iso(d);
              return (
                <label key={key} className="day" data-closed={!open || undefined}>
                  <input
                    type="radio"
                    name="day"
                    disabled={!open}
                    checked={date === key}
                    onChange={() => {
                      setDate(key);
                      setTime("");
                    }}
                  />
                  <span>
                    <span className="day__w">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="day__n">{d.getDate()}</span>
                    <span className="day__m">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {chosenDay && (
            <>
              <p className="bk__q" id="time-label">
                Available times
              </p>
              <div className="times" role="radiogroup" aria-labelledby="time-label">
                {timesFor(chosenDay).map((t) => {
                  const busy = taken(date + t + stylistId);
                  return (
                    <label key={t} className="time" data-busy={busy || undefined}>
                      <input type="radio" name="time" disabled={busy} checked={time === t} onChange={() => setTime(t)} />
                      <span>{fmtTime(t)}</span>
                    </label>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {step === 3 && (
        <form id="bk-form" className="bk__fs bk__form" noValidate onSubmit={f.handleSubmit()}>
          <p className="bk__q">Your details</p>
          <div className="fld">
            <label htmlFor={f.id("name")}>Full name</label>
            <input autoComplete="name" {...f.field("name")} />
            {f.errors.name && (
              <p className="fld__err" id={f.errorId("name")}>
                {f.errors.name}
              </p>
            )}
          </div>
          <div className="fld-pair">
            <div className="fld">
              <label htmlFor={f.id("phone")}>Mobile</label>
              <input type="tel" inputMode="tel" autoComplete="tel" {...f.field("phone")} />
              {f.errors.phone && (
                <p className="fld__err" id={f.errorId("phone")}>
                  {f.errors.phone}
                </p>
              )}
            </div>
            <div className="fld">
              <label htmlFor={f.id("email")}>Email</label>
              <input type="email" autoComplete="email" {...f.field("email")} />
              {f.errors.email && (
                <p className="fld__err" id={f.errorId("email")}>
                  {f.errors.email}
                </p>
              )}
            </div>
          </div>
          <div className="fld">
            <label htmlFor={f.id("notes")}>Anything we should know? (optional)</label>
            <textarea rows={3} placeholder="Inspiration photos, sensitivities, last time you colored…" {...f.field("notes")} />
          </div>
        </form>
      )}

      {error && (
        <p className="fld__err bk__err" role="alert">
          {error}
        </p>
      )}

      <div className="bk__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--line" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button type="button" className="btn btn--plum" onClick={() => go(step + 1)}>
            Continue
          </button>
        ) : (
          <button type="submit" form="bk-form" className="btn btn--plum" disabled={f.status === "submitting"}>
            {f.status === "submitting" ? "Booking…" : "Confirm booking"}
          </button>
        )}
      </div>
    </div>
  );
}
