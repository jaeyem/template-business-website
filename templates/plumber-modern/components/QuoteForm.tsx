"use client";

import { useState } from "react";
import { DemoNote } from "@/lib/kit/DemoNote";
import { rules, useDemoForm } from "@/lib/kit/useDemoForm";
import type { IconName } from "../content";
import { Icon } from "./Icon";

const problems: { value: string; label: string; icon: IconName }[] = [
  { value: "leak", label: "Leak or burst pipe", icon: "drop" },
  { value: "drain", label: "Clogged drain", icon: "drain" },
  { value: "heater", label: "Water heater", icon: "flame" },
  { value: "toilet", label: "Toilet", icon: "toilet" },
  { value: "remodel", label: "Remodel or install", icon: "shower" },
  { value: "other", label: "Something else", icon: "wrench" },
];

const urgencies = [
  { value: "now", label: "Emergency", hint: "Water is leaking now" },
  { value: "week", label: "This week", hint: "It’s a problem, not a flood" },
  { value: "flexible", label: "Flexible", hint: "Planning ahead" },
];

const schema = {
  problem: [rules.required("Choose what you need help with.")],
  urgency: [rules.required("Choose how soon you need us.")],
  details: [rules.required("Describe the problem in a sentence or two."), rules.minLength(10, "Add a little more detail (10 characters or more).")],
  property: [rules.required("Choose a property type.")],
  zip: [rules.required("Enter the ZIP code of the job."), rules.zip()],
  name: [rules.required("Enter your name.")],
  phone: [rules.required("Enter a phone number."), rules.phone()],
  email: [rules.email()],
  contact: [],
};

type Key = keyof typeof schema;
const stepFields: Key[][] = [["problem", "urgency"], ["details", "property", "zip"], ["name", "phone", "email"]];
const stepTitles = ["The problem", "The details", "Your contact info"];

export function QuoteForm() {
  const f = useDemoForm(schema, { property: "", contact: "call" });
  const [step, setStep] = useState(0);
  const [ref] = useState(() => `TW-${Math.floor(10000 + Math.random() * 89999)}`);

  const err = (k: Key) =>
    f.errors[k] ? (
      <p className="field__err" id={f.errorId(k)}>
        {f.errors[k]}
      </p>
    ) : null;

  if (f.status === "success") {
    const urgent = f.values.urgency === "now";
    return (
      <div className="quote quote--done" role="status" ref={f.successRef}>
        <span className="quote__check">
          <Icon name="check" size={32} />
        </span>
        <h2 className="quote__done-h">Request received, {f.values.name.split(" ")[0]}.</h2>
        <p>
          Reference <strong>{ref}</strong>.{" "}
          {urgent
            ? "Because this is an emergency, dispatch calls you back within 10 minutes. Turn off the main water valve if you can."
            : "A dispatcher will call you within one business hour with a flat-rate price and an arrival window."}
        </p>
        <DemoNote className="demo-note" />
        <button
          type="button"
          className="btn btn--outline"
          onClick={() => {
            f.reset();
            setStep(0);
          }}
        >
          Start a new request
        </button>
      </div>
    );
  }

  const next = () => {
    if (f.validate(stepFields[step])) setStep((s) => s + 1);
  };

  return (
    <form className="quote" noValidate onSubmit={step < 2 ? (e) => (e.preventDefault(), next()) : f.handleSubmit()}>
      <ol className="quote__steps" aria-label="Progress">
        {stepTitles.map((t, i) => (
          <li key={t} data-state={i < step ? "done" : i === step ? "current" : "todo"} aria-current={i === step ? "step" : undefined}>
            <span className="quote__num">{i < step ? <Icon name="check" size={16} /> : i + 1}</span>
            <span className="quote__step-t">{t}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="quote__body">
          <fieldset className="fs" aria-describedby={f.errors.problem ? f.errorId("problem") : undefined}>
            <legend>What do you need help with?</legend>
            <div className="cards">
              {problems.map((p, i) => (
                <label key={p.value} className="pick">
                  <input
                    type="radio"
                    name="problem"
                    value={p.value}
                    id={i === 0 ? f.id("problem") : undefined}
                    checked={f.values.problem === p.value}
                    onChange={() => f.setValue("problem", p.value)}
                  />
                  <span className="pick__box">
                    <Icon name={p.icon} size={28} />
                    {p.label}
                  </span>
                </label>
              ))}
            </div>
            {err("problem")}
          </fieldset>
          <fieldset className="fs" aria-describedby={f.errors.urgency ? f.errorId("urgency") : undefined}>
            <legend>How soon do you need us?</legend>
            <div className="cards cards--3">
              {urgencies.map((u, i) => (
                <label key={u.value} className="pick">
                  <input
                    type="radio"
                    name="urgency"
                    value={u.value}
                    id={i === 0 ? f.id("urgency") : undefined}
                    checked={f.values.urgency === u.value}
                    onChange={() => f.setValue("urgency", u.value)}
                  />
                  <span className="pick__box pick__box--text">
                    <strong>{u.label}</strong>
                    <span>{u.hint}</span>
                  </span>
                </label>
              ))}
            </div>
            {err("urgency")}
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div className="quote__body">
          <div className="field">
            <label htmlFor={f.id("details")}>What’s going on?</label>
            <textarea rows={4} placeholder="The kitchen sink drains slowly and gurgles when the dishwasher runs." {...f.field("details")} />
            {err("details")}
          </div>
          <div className="pair">
            <div className="field">
              <label htmlFor={f.id("property")}>Property type</label>
              <select {...f.field("property")}>
                <option value="">Choose one</option>
                <option value="house">House</option>
                <option value="condo">Condo or apartment</option>
                <option value="rental">Rental I own</option>
                <option value="business">Business</option>
              </select>
              {err("property")}
            </div>
            <div className="field">
              <label htmlFor={f.id("zip")}>ZIP code</label>
              <input inputMode="numeric" maxLength={5} autoComplete="postal-code" {...f.field("zip")} />
              {err("zip")}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="quote__body">
          <div className="field">
            <label htmlFor={f.id("name")}>Full name</label>
            <input autoComplete="name" {...f.field("name")} />
            {err("name")}
          </div>
          <div className="pair">
            <div className="field">
              <label htmlFor={f.id("phone")}>Mobile phone</label>
              <input type="tel" inputMode="tel" autoComplete="tel" {...f.field("phone")} />
              {err("phone")}
            </div>
            <div className="field">
              <label htmlFor={f.id("email")}>Email (optional)</label>
              <input type="email" autoComplete="email" {...f.field("email")} />
              {err("email")}
            </div>
          </div>
          <fieldset className="fs">
            <legend>Best way to reach you</legend>
            <div className="seg">
              {["call", "text", "email"].map((c) => (
                <label key={c}>
                  <input type="radio" name="contact" value={c} checked={f.values.contact === c} onChange={() => f.setValue("contact", c)} />
                  <span>{c === "call" ? "Phone call" : c === "text" ? "Text message" : "Email"}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      <div className="quote__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--outline" onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn btn--yellow" disabled={f.status === "submitting"}>
          {step < 2 ? "Continue" : f.status === "submitting" ? "Sending request…" : "Send request"}
        </button>
      </div>
    </form>
  );
}
