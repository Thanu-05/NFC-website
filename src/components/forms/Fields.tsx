"use client";

import { useId } from "react";

type Common = { name: string; label: string; error?: string; optional?: boolean; hint?: string };

function useIds(error?: string, hint?: string) {
  const id = useId();
  const describedBy = [error ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return { id, describedBy };
}

function Meta({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  return (
    <>
      {hint && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </>
  );
}

export function TextField({ name, label, error, optional, hint, type = "text", autoComplete, maxLength = 200 }: Common & { type?: string; autoComplete?: string; maxLength?: number }) {
  const { id, describedBy } = useIds(error, hint);
  return (
    <div className="field" data-invalid={!!error}>
      <label htmlFor={id}>{label} {optional && <span className="optional">(optional)</span>}</label>
      <input id={id} name={name} type={type} className="input" autoComplete={autoComplete} maxLength={maxLength} required={!optional} aria-invalid={!!error} aria-describedby={describedBy} />
      <Meta id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({ name, label, error, optional, hint, maxLength = 4000 }: Common & { maxLength?: number }) {
  const { id, describedBy } = useIds(error, hint);
  return (
    <div className="field" data-invalid={!!error}>
      <label htmlFor={id}>{label} {optional && <span className="optional">(optional)</span>}</label>
      <textarea id={id} name={name} className="textarea" maxLength={maxLength} required={!optional} aria-invalid={!!error} aria-describedby={describedBy} />
      <Meta id={id} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({ name, label, error, optional, hint, options, defaultValue }: Common & { options: readonly { value: string; label: string }[]; defaultValue?: string }) {
  const { id, describedBy } = useIds(error, hint);
  return (
    <div className="field" data-invalid={!!error}>
      <label htmlFor={id}>{label} {optional && <span className="optional">(optional)</span>}</label>
      <select id={id} name={name} className="select" defaultValue={defaultValue ?? ""} required={!optional} aria-invalid={!!error} aria-describedby={describedBy}>
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <Meta id={id} error={error} hint={hint} />
    </div>
  );
}

export function ConsentField({ error, children }: { error?: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div className="field" data-invalid={!!error}>
      <label className="check">
        <input type="checkbox" name="consent" value="yes" required aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
        <span>{children}</span>
      </label>
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** Hidden honeypot field. Bots fill it; people never see it. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>Company website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
