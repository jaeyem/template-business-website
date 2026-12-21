import { faqs } from "../content";

export function Faq() {
  return (
    <div className="faq">
      {faqs.map((f) => (
        <details key={f.q} name="pm-faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
