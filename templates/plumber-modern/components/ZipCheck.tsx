"use client";

import Link from "@/lib/kit/Link";
import { useId, useState, type FormEvent } from "react";
import { templateHref } from "@/lib/kit/paths";
import { towns } from "../content";

type Result = { kind: "ok"; town: string; eta: string; zone: string } | { kind: "outside" } | { kind: "invalid" } | null;

/** "Are you in our area?" checker. Purely local lookup. */
export function ZipCheck({ tone = "yellow" }: { tone?: "yellow" | "light" }) {
  const id = useId();
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<Result>(null);

  const check = (e: FormEvent) => {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) return setResult({ kind: "invalid" });
    const town = towns.find((t) => t.zips.includes(z));
    setResult(town ? { kind: "ok", town: town.name, eta: town.eta, zone: town.zone } : { kind: "outside" });
  };

  return (
    <form className={`zip zip--${tone}`} onSubmit={check} noValidate>
      <label htmlFor={id} className="zip__label">
        Check if a plumber is free near you
      </label>
      <div className="zip__row">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="ZIP code, e.g. 43210"
          value={zip}
          onChange={(e) => {
            setZip(e.target.value.replace(/\D/g, ""));
            setResult(null);
          }}
          aria-describedby={`${id}-result`}
          aria-invalid={result?.kind === "invalid" || undefined}
        />
        <button type="submit" className="btn btn--dark">
          Check
        </button>
      </div>
      <div id={`${id}-result`} className="zip__result" aria-live="polite">
        {result?.kind === "ok" && (
          <p>
            <strong>Yes, we cover {result.town}.</strong> A plumber can be there {result.eta}
            {result.zone === "extended" ? ", with a $39 travel fee." : ", no travel fee."}{" "}
            <Link href={templateHref("plumber-modern", "/quote")}>Book a visit</Link>
          </p>
        )}
        {result?.kind === "outside" && (
          <p>
            <strong>That ZIP is outside our regular area.</strong> Call us anyway: for larger jobs we often travel further.
          </p>
        )}
        {result?.kind === "invalid" && <p>Enter a 5-digit ZIP code.</p>}
        {!result && <p className="zip__hint">Try 43201 (Ashford) or 43220 (Pine Hollow).</p>}
      </div>
    </form>
  );
}
