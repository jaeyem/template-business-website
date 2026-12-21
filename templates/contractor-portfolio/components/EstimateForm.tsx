"use client";

import { DemoNote } from "@/lib/kit/DemoNote";
import { rules, useDemoForm } from "@/lib/kit/useDemoForm";

const budgets = ["Under $50K", "$50K – $150K", "$150K – $400K", "$400K +", "Not sure yet"];

const schema = {
  type: [rules.required("Choose a project type.")],
  budget: [rules.required("Choose a budget range, or “Not sure yet”.")],
  timeline: [rules.required("Choose when you’d like to start.")],
  zip: [rules.required("Enter the project ZIP code."), rules.zip()],
  description: [rules.required("Tell us a little about the project."), rules.minLength(20, "A couple of sentences helps us prepare (20 characters or more).")],
  name: [rules.required("Enter your name.")],
  email: [rules.required("Enter your email."), rules.email()],
  phone: [rules.phone()],
};

type K = keyof typeof schema;

export function EstimateForm() {
  const f = useDemoForm(schema);
  const err = (k: K) =>
    f.errors[k] ? (
      <p className="fld__err" id={f.errorId(k)}>
        {f.errors[k]}
      </p>
    ) : null;

  if (f.status === "success") {
    return (
      <div className="est est--done" role="status" ref={f.successRef}>
        <p className="est__done-h">Thanks, {f.values.name.split(" ")[0]}. Your project is in our queue.</p>
        <p>Jen, our estimator, will email you within two business days to set up a free site visit.</p>
        <DemoNote className="demo-note" />
        <button type="button" className="btn btn--ghost" onClick={f.reset}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="est" noValidate onSubmit={f.handleSubmit()}>
      <fieldset className="est__fs">
        <legend>The project</legend>
        <div className="fld-2">
          <div className="fld">
            <label htmlFor={f.id("type")}>Project type</label>
            <select {...f.field("type")}>
              <option value="">Choose one</option>
              <option>New home</option>
              <option>Addition</option>
              <option>Kitchen</option>
              <option>Bathroom</option>
              <option>Whole-home renovation</option>
              <option>Outdoor living</option>
            </select>
            {err("type")}
          </div>
          <div className="fld">
            <label htmlFor={f.id("timeline")}>Ideal start</label>
            <select {...f.field("timeline")}>
              <option value="">Choose one</option>
              <option>Within 3 months</option>
              <option>3 to 6 months</option>
              <option>6 to 12 months</option>
              <option>Just exploring</option>
            </select>
            {err("timeline")}
          </div>
        </div>
        <div className="fld">
          <span className="fld__label" id="budget-label">
            Budget range
          </span>
          <div className="radios" role="radiogroup" aria-labelledby="budget-label" aria-describedby={f.errors.budget ? f.errorId("budget") : undefined}>
            {budgets.map((b, i) => (
              <label key={b}>
                <input type="radio" name="budget" id={i === 0 ? f.id("budget") : undefined} checked={f.values.budget === b} onChange={() => f.setValue("budget", b)} />
                <span>{b}</span>
              </label>
            ))}
          </div>
          {err("budget")}
        </div>
        <div className="fld fld--short">
          <label htmlFor={f.id("zip")}>Project ZIP code</label>
          <input inputMode="numeric" maxLength={5} autoComplete="postal-code" {...f.field("zip")} />
          {err("zip")}
        </div>
        <div className="fld">
          <label htmlFor={f.id("description")}>Tell us about it</label>
          <textarea rows={5} placeholder="What you’d like to build or change, rough size, and anything you already know about the house." {...f.field("description")} />
          {err("description")}
        </div>
      </fieldset>
      <fieldset className="est__fs">
        <legend>About you</legend>
        <div className="fld">
          <label htmlFor={f.id("name")}>Name</label>
          <input autoComplete="name" {...f.field("name")} />
          {err("name")}
        </div>
        <div className="fld-2">
          <div className="fld">
            <label htmlFor={f.id("email")}>Email</label>
            <input type="email" autoComplete="email" {...f.field("email")} />
            {err("email")}
          </div>
          <div className="fld">
            <label htmlFor={f.id("phone")}>Phone (optional)</label>
            <input type="tel" inputMode="tel" autoComplete="tel" {...f.field("phone")} />
            {err("phone")}
          </div>
        </div>
      </fieldset>
      <button type="submit" className="btn btn--blue btn--lg" disabled={f.status === "submitting"}>
        {f.status === "submitting" ? "Sending…" : "Request my estimate"}
      </button>
    </form>
  );
}
