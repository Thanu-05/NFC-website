"use client";

import Link from "next/link";
import type { SubmitState } from "./useFormSubmit";

export function FormStatus({ state, success }: { state: SubmitState; success: string }) {
  return (
    <div aria-live="polite" role="status">
      {state.status === "success" && <p className="form-status form-status--success">{success}</p>}
      {state.status === "error" && <p className="form-status form-status--error">{state.message}</p>}
      {state.status === "not_configured" && (
        <p className="form-status form-status--info">
          {state.message} <span className="sr-only">(Integration required.)</span>
          {" "}Online submissions require a backend integration. See <Link href="/contact">Contact</Link> for other ways to reach us.
        </p>
      )}
    </div>
  );
}

export function SubmitButton({ state, children, light = false }: { state: SubmitState; children: React.ReactNode; light?: boolean }) {
  const busy = state.status === "submitting";
  return (
    <button type="submit" className={`btn ${light ? "btn--light" : "btn--primary"}`} disabled={busy} aria-busy={busy}>
      {busy && <span className="spinner" aria-hidden="true" />}
      {busy ? "Sending…" : children}
    </button>
  );
}
