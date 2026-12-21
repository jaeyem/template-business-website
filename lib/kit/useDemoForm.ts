"use client";

import { useCallback, useId, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { focusInFrame } from "./focusInFrame";

/**
 * Validation + success state for demo forms. Nothing is ever sent anywhere: on a valid
 * submit the form waits briefly (so it feels real) and then reports success.
 *
 * Success screen: put ref={f.successRef} on its container (with role="status") and end it with
 * <DemoNote />, so the message ends with "Demo, nothing was sent." The container gets focus and is
 * scrolled into view when it appears, because it replaces the form the visitor was looking at.
 */
export type Rule = (value: string, values: Record<string, string>) => string | null;

export const rules = {
  required: (message = "This field is required."): Rule => (v) => (v.trim() ? null : message),
  email: (message = "Enter an email address like name@example.com."): Rule => (v) =>
    !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : message,
  phone: (message = "Enter a 10-digit phone number."): Rule => (v) =>
    !v.trim() || v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length === 10 ? null : message,
  minLength: (n: number, message?: string): Rule => (v) =>
    !v.trim() || v.trim().length >= n ? null : message ?? `Use at least ${n} characters.`,
  zip: (message = "Enter a 5-digit ZIP code."): Rule => (v) => (!v.trim() || /^\d{5}$/.test(v.trim()) ? null : message),
  futureDate: (message = "Choose today or a later date."): Rule => (v) => {
    if (!v) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(`${v}T00:00:00`) >= today ? null : message;
  },
  checked: (message = "Please confirm to continue."): Rule => (v) => (v === "true" ? null : message),
};

type Status = "idle" | "submitting" | "success";

export function useDemoForm<K extends string>(schema: Record<K, Rule[]>, initial?: Partial<Record<K, string>>) {
  const formId = useId().replace(/:/g, "");
  const keys = useMemo(() => Object.keys(schema) as K[], [schema]);
  const empty = useMemo(() => {
    const v = {} as Record<K, string>;
    for (const k of keys) v[k] = initial?.[k] ?? "";
    return v;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys]);

  const [values, setValues] = useState<Record<K, string>>(empty);
  const [errors, setErrors] = useState<Partial<Record<K, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const check = useCallback(
    (name: K, all: Record<K, string>) => {
      for (const rule of schema[name]) {
        const msg = rule(all[name] ?? "", all as Record<string, string>);
        if (msg) return msg;
      }
      return null;
    },
    [schema],
  );

  const setValue = useCallback(
    (name: K, value: string) => {
      setValues((prev) => {
        const next = { ...prev, [name]: value };
        if (touched[name] || errors[name]) {
          setErrors((e) => ({ ...e, [name]: check(name, next) ?? undefined }));
        }
        return next;
      });
    },
    [check, touched, errors],
  );

  const id = (name: K) => `${formId}-${name}`;
  const errorId = (name: K) => `${formId}-${name}-error`;

  /** Spread onto <input>, <select> or <textarea>. */
  const field = (name: K) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const t = e.target as HTMLInputElement;
      setValue(name, t.type === "checkbox" ? String(t.checked) : t.value);
    },
    onBlur: () => {
      setTouched((t) => ({ ...t, [name]: true }));
      setErrors((e) => ({ ...e, [name]: check(name, values) ?? undefined }));
    },
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? errorId(name) : undefined,
  });

  /** Validate a subset (for multi-step forms). Returns true when every listed field passes. */
  const validate = (names: K[] = keys) => {
    const next: Partial<Record<K, string>> = { ...errors };
    let firstBad: K | null = null;
    for (const n of names) {
      const msg = check(n, values);
      next[n] = msg ?? undefined;
      if (msg && !firstBad) firstBad = n;
    }
    setErrors(next);
    setTouched((t) => ({ ...t, ...Object.fromEntries(names.map((n) => [n, true])) }));
    if (firstBad) {
      requestAnimationFrame(() => focusInFrame(document.getElementById(id(firstBad as K))));
      return false;
    }
    return true;
  };

  const handleSubmit = (onSuccess?: (values: Record<K, string>) => void) => (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      onSuccess?.(values);
    }, 700);
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  /** Ref for the success message: focuses it (and scrolls it into view) when it mounts. */
  const successRef = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    requestAnimationFrame(() => focusInFrame(el));
  }, []);

  return { values, setValue, errors, field, id, errorId, validate, handleSubmit, status, reset, successRef };
}
