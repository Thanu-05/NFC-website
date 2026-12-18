"use client";

import { useState } from "react";
import { validate, type FormKind } from "@/lib/forms";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "not_configured"; message: string }
  | { status: "error"; message: string };

export function useFormSubmit(kind: FormKind) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      if (typeof v === "string") values[k] = v;
    });
    try {
      values.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {}

    const local = validate(kind, values);
    setErrors(local.errors);
    if (!local.ok) {
      setState({ status: "error", message: "Please check the highlighted fields." });
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setState({ status: "submitting" });
    try {
      const res = await fetch(`/api/forms/${kind}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; message?: string; errors?: Record<string, string> };
      if (res.ok && data.ok) {
        setState({ status: "success" });
        form.reset();
      } else if (data.code === "not_configured") {
        setState({ status: "not_configured", message: data.message ?? "This form is not yet connected." });
      } else {
        if (data.errors) setErrors(data.errors);
        setState({ status: "error", message: data.message ?? "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  }

  return { state, errors, onSubmit };
}
