"use client";

import Link from "next/link";
import { useId } from "react";
import { useRegion } from "@/lib/region-context";
import { FormStatus, SubmitButton } from "./FormStatus";
import { Honeypot } from "./Fields";
import { useFormSubmit } from "./useFormSubmit";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const { state, errors, onSubmit } = useFormSubmit("newsletter");
  const { region } = useRegion();
  const id = useId();
  return (
    <form onSubmit={onSubmit} noValidate className="form" style={{ gap: "0.75rem" }}>
      <div className={`inline-form${dark ? " inline-form--dark" : ""}`}>
        <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
        <input id={`${id}-email`} type="email" name="email" className="input" placeholder="Email address" autoComplete="email" maxLength={200} required aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-err` : undefined} />
        <input type="hidden" name="region" value={region.code} />
        <SubmitButton state={state} light={dark}>Subscribe</SubmitButton>
        <label className="check">
          <input type="checkbox" name="consent" value="yes" required aria-invalid={!!errors.consent} />
          <span>I agree to receive emails from Onxcard and can unsubscribe at any time. See our <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.</span>
        </label>
      </div>
      {(errors.email || errors.consent) && <span className="field__error" id={`${id}-err`}>{errors.email ?? errors.consent}</span>}
      <Honeypot />
      <FormStatus state={state} success="Thank you. You're on the list." />
    </form>
  );
}
