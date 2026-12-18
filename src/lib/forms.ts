/**
 * Shared form definitions and validation, used by both the client (for
 * instant feedback) and the API route (authoritative).
 */
export type FormKind = "contact" | "quote" | "newsletter";

type FieldRule = { required?: boolean; max: number; type?: "email" | "text" | "choice"; choices?: readonly string[] };

export const topics = ["General enquiry", "Order support", "Business solutions", "Custom design", "Press"] as const;
export const teamSizes = ["1–10", "11–50", "51–200", "200+"] as const;
export const regionChoices = ["CA", "LK", "Other"] as const;

export const formSchemas: Record<FormKind, Record<string, FieldRule>> = {
  contact: {
    name: { required: true, max: 120 },
    email: { required: true, max: 200, type: "email" },
    region: { required: true, max: 10, type: "choice", choices: regionChoices },
    topic: { required: true, max: 60, type: "choice", choices: topics },
    message: { required: true, max: 4000 },
    timeZone: { max: 60 },
    consent: { required: true, max: 5, type: "choice", choices: ["yes"] },
  },
  quote: {
    name: { required: true, max: 120 },
    email: { required: true, max: 200, type: "email" },
    company: { required: true, max: 160 },
    region: { required: true, max: 10, type: "choice", choices: regionChoices },
    teamSize: { required: true, max: 10, type: "choice", choices: teamSizes },
    interest: { max: 60 },
    message: { max: 4000 },
    timeZone: { max: 60 },
    consent: { required: true, max: 5, type: "choice", choices: ["yes"] },
  },
  newsletter: {
    email: { required: true, max: 200, type: "email" },
    region: { max: 10 },
    consent: { required: true, max: 5, type: "choice", choices: ["yes"] },
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isFormKind(v: string): v is FormKind {
  return v in formSchemas;
}

export function validate(kind: FormKind, input: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const data: Record<string, string> = {};
  for (const [field, rule] of Object.entries(formSchemas[kind])) {
    const raw = input[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (rule.required) errors[field] = field === "consent" ? "Please confirm to continue." : "This field is required.";
      continue;
    }
    if (value.length > rule.max) errors[field] = `Please keep this under ${rule.max} characters.`;
    else if (rule.type === "email" && !EMAIL.test(value)) errors[field] = "Please enter a valid email address.";
    else if (rule.type === "choice" && !rule.choices?.includes(value)) errors[field] = "Please choose an option.";
    data[field] = value;
  }
  return { ok: Object.keys(errors).length === 0, errors, data };
}
