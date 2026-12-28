import { isCountryCode } from "@/config/countries";

/** Netlify sends base64-encoded JSON instead of a plain country code. */
function netlifyCountry(value: string | null): unknown {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, "base64").toString("utf8"))?.country?.code;
  } catch {
    return null;
  }
}

/**
 * The visitor's country, worked out from their IP address by the hosting
 * platform. Only a suggestion: the customer can change it. The IP address
 * itself is never read or stored. Returns null where no platform header exists.
 */
export async function GET(request: Request) {
  const { headers } = request;
  const candidates = [headers.get("x-vercel-ip-country"), headers.get("cf-ipcountry"), netlifyCountry(headers.get("x-nf-geo"))];
  return Response.json({ country: candidates.find(isCountryCode) ?? null }, { headers: { "Cache-Control": "private, no-store" } });
}
