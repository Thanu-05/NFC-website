"use client";

import Link from "next/link";
import { regionList } from "@/config/regions";
import { topics } from "@/lib/forms";
import { useRegion } from "@/lib/region-context";
import { ConsentField, Honeypot, SelectField, TextArea, TextField } from "./Fields";
import { FormStatus, SubmitButton } from "./FormStatus";
import { useFormSubmit } from "./useFormSubmit";

const regionOptions = [...regionList.map((r) => ({ value: r.code, label: r.country })), { value: "Other", label: "Elsewhere" }];

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const { state, errors, onSubmit } = useFormSubmit("contact");
  const { region } = useRegion();
  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Contact form">
      <div className="form__row form__row--2">
        <TextField name="name" label="Full name" autoComplete="name" maxLength={120} error={errors.name} />
        <TextField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
      </div>
      <div className="form__row form__row--2">
        <SelectField key={region.code} name="region" label="Where are you based?" options={regionOptions} defaultValue={region.code} error={errors.region} />
        <SelectField name="topic" label="Topic" options={topics.map((t) => ({ value: t, label: t }))} defaultValue={defaultTopic} error={errors.topic} />
      </div>
      <TextArea name="message" label="Message" error={errors.message} />
      <ConsentField error={errors.consent}>
        I agree that Onxcard may use these details to respond to my enquiry, as described in the <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.
      </ConsentField>
      <Honeypot />
      <div><SubmitButton state={state}>Send message</SubmitButton></div>
      <FormStatus state={state} success="Thank you. Your message has been received and we'll reply during business hours in your region." />
    </form>
  );
}
