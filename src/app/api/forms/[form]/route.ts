import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { isFormKind, validate } from "@/lib/forms";

const MAX_BODY = 16_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Best-effort, per-instance limiter. Use a shared store (e.g. Redis) in multi-instance deployments.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

function originHost(origin: string) {
  try {
    return new URL(origin).host;
  } catch {
    return null;
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (!isFormKind(form)) return NextResponse.json({ ok: false, message: "Unknown form." }, { status: 404 });

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && originHost(origin) !== host) {
    return NextResponse.json({ ok: false, message: "Invalid origin." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, message: "Unsupported content type." }, { status: 415 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(`${form}:${ip}`)) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again shortly." }, { status: 429 });
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return NextResponse.json({ ok: false, message: "Submission too large." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid submission." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (typeof body.company_website === "string" && body.company_website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const result = validate(form, body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors: result.errors }, { status: 422 });
  }

  const webhook = process.env.FORM_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      { ok: false, code: "not_configured", message: "This form is not yet connected. Please try again soon." },
      { status: 503 },
    );
  }

  const payload = JSON.stringify({ form, submittedAt: new Date().toISOString(), data: result.data });
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (process.env.FORM_WEBHOOK_SECRET) {
    headers["x-wzcard-signature"] = createHmac("sha256", process.env.FORM_WEBHOOK_SECRET).update(payload).digest("hex");
  }

  try {
    const res = await fetch(webhook, { method: "POST", headers, body: payload, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error(`[forms:${form}] delivery failed`, error);
    return NextResponse.json({ ok: false, message: "We couldn't send that just now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
