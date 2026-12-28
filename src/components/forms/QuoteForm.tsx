"use client";

import Link from "next/link";
import { regionList } from "@/config/regions";
import { teamSizes } from "@/lib/forms";
import { useRegion } from "@/lib/region-context";
import { ConsentField, Honeypot, SelectField, TextArea, TextField } from "./Fields";
import { FormStatus, SubmitButton } from "./FormStatus";
import { useFormSubmit } from "./useFormSubmit";

const interests = ["Onxcard Business", "Onxcard Custom", "Not sure yet"];
const regionOptions = [...regionList.map((r) => ({ value: r.code, label: r.country })), { value: "Other", label: "Elsewhere" }];

export function QuoteForm() {
  const { state, errors, onSubmit } = useFormSubmit("quote");
  const { region } = useRegion();
  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Request a custom quote">
      <div className="form__row form__row--2">
        <TextField name="name" label="Full name" autoComplete="name" maxLength={120} error={errors.name} />
        <TextField name="email" type="email" label="Work email" autoComplete="email" error={errors.email} />
      </div>
      <div className="form__row form__row--2">
        <TextField name="company" label="Company" autoComplete="organization" maxLength={160} error={errors.company} />
        <SelectField name="teamSize" label="Team size" options={teamSizes.map((t) => ({ value: t, label: t }))} error={errors.teamSize} />
      </div>
      <div className="form__row form__row--2">
        <SelectField key={region.code} name="region" label="Where is your team based?" options={regionOptions} defaultValue={region.code} error={errors.region} />
        <SelectField name="interest" label="Interested in" optional options={interests.map((i) => ({ value: i, label: i }))} error={errors.interest} />
      </div>
      <TextArea name="message" label="Tell us about your requirements" optional error={errors.message} />
      <ConsentField error={errors.consent}>
        I agree that Onxcard may use these details to prepare a quote, as described in the <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.
      </ConsentField>
      <Honeypot />
      <div><SubmitButton state={state}>Request a quote</SubmitButton></div>
      <FormStatus state={state} success="Thank you. We've received your request and will be in touch to discuss your requirements." />
    </form>
  );
}
