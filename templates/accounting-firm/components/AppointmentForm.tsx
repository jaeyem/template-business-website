"use client";

import { DemoNote } from "@/lib/kit/DemoNote";
import { rules, useDemoForm } from "@/lib/kit/useDemoForm";
import { audiences } from "../content";

const schema = {
  name: [rules.required("Enter your name.")],
  email: [rules.required("Enter your email address."), rules.email()],
  phone: [rules.phone()],
  clientType: [rules.required("Tell us who the work is for.")],
  service: [rules.required("Choose the service you need.")],
  meeting: [],
  date: [rules.futureDate("Choose a date from today onward.")],
  message: [],
  consent: [rules.checked("Please confirm so we can contact you.")],
};
type K = keyof typeof schema;

export function AppointmentForm() {
  const f = useDemoForm(schema, { meeting: "video", consent: "false" });
  const audience = audiences.find((a) => a.id === f.values.clientType);
  const err = (k: K) =>
    f.errors[k] ? (
      <p className="fld__err" id={f.errorId(k)}>
        {f.errors[k]}
      </p>
    ) : null;

  if (f.status === "success") {
    return (
      <div className="appt appt--done" role="status" ref={f.successRef}>
        <p className="appt__done-h">Thank you, {f.values.name.split(" ")[0]}.</p>
        <p>
          We’ve noted your request for {f.values.service.toLowerCase()} by {f.values.meeting === "office" ? "an office visit" : f.values.meeting === "phone" ? "phone" : "video call"}. Our
          office manager will reply within one business day to confirm a time.
        </p>
        <DemoNote className="demo-note" />
        <button type="button" className="btn btn--line" onClick={f.reset}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="appt" noValidate onSubmit={f.handleSubmit()}>
      <div className="fld-2">
        <div className="fld">
          <label htmlFor={f.id("name")}>Full name</label>
          <input autoComplete="name" {...f.field("name")} />
          {err("name")}
        </div>
        <div className="fld">
          <label htmlFor={f.id("email")}>Email</label>
          <input type="email" autoComplete="email" {...f.field("email")} />
          {err("email")}
        </div>
      </div>
      <div className="fld-2">
        <div className="fld">
          <label htmlFor={f.id("phone")}>Phone (optional)</label>
          <input type="tel" inputMode="tel" autoComplete="tel" {...f.field("phone")} />
          {err("phone")}
        </div>
        <div className="fld">
          <label htmlFor={f.id("clientType")}>This is for</label>
          <select
            {...f.field("clientType")}
            onChange={(e) => {
              f.setValue("clientType", e.target.value);
              f.setValue("service", "");
            }}
          >
            <option value="">Choose one</option>
            {audiences.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
          {err("clientType")}
        </div>
      </div>
      <div className="fld">
        <label htmlFor={f.id("service")}>Service</label>
        <select {...f.field("service")} disabled={!audience}>
          <option value="">{audience ? "Choose a service" : "Choose who this is for first"}</option>
          {audience?.services.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
          {audience && <option value="Something else">Something else</option>}
        </select>
        {err("service")}
      </div>
      <fieldset className="fld fs">
        <legend>How would you like to meet?</legend>
        <div className="seg">
          {[
            ["video", "Video call"],
            ["office", "At the office"],
            ["phone", "Phone"],
          ].map(([v, l]) => (
            <label key={v}>
              <input type="radio" name="meeting" checked={f.values.meeting === v} onChange={() => f.setValue("meeting", v)} />
              <span>{l}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="fld fld--short">
        <label htmlFor={f.id("date")}>Preferred date (optional)</label>
        <input type="date" {...f.field("date")} />
        {err("date")}
      </div>
      <div className="fld">
        <label htmlFor={f.id("message")}>Anything we should know? (optional)</label>
        <textarea rows={4} placeholder="For example: first year with rental income, or behind on two years of returns." {...f.field("message")} />
      </div>
      <div className="fld">
        <label className="consent">
          <input type="checkbox" {...f.field("consent")} checked={f.values.consent === "true"} value="true" />
          <span>I agree to be contacted about this request. We never share your details.</span>
        </label>
        {err("consent")}
      </div>
      <button type="submit" className="btn btn--ink" disabled={f.status === "submitting"}>
        {f.status === "submitting" ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}
