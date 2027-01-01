import { site } from "@/config/site";
import { fullName, getProfile, profiles } from "@/data/profiles";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return profiles.map((p) => ({ profile: p.slug }));
}

const escape = (value: string) => value.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");

/** The "Save contact" file, in vCard 3.0, which iPhone and Android both open. */
export async function GET(_request: Request, { params }: { params: Promise<{ profile: string }> }) {
  const p = getProfile((await params).profile);
  if (!p) return new Response("Not found", { status: 404 });
  const a = p.address;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escape(p.person.last)};${escape(p.person.first)};;;`,
    `FN:${escape(fullName(p))}`,
    `ORG:${escape(p.company)}`,
    `TITLE:${escape(p.person.title)}`,
    `TEL;TYPE=CELL,VOICE:${p.mobile.dial}`,
    `TEL;TYPE=WORK,VOICE:${p.office.dial}${p.office.ext ? `,${p.office.ext}` : ""}`,
    `EMAIL;TYPE=INTERNET,WORK:${p.email}`,
    `ADR;TYPE=WORK:;;${[a.street, a.city, a.region, a.postalCode, a.country].map(escape).join(";")}`,
    `URL:${p.website.url}`,
    `NOTE:${escape(`Digital card: ${site.url}/${p.slug}`)}`,
    "END:VCARD",
  ];
  return new Response(`${lines.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${p.slug}.vcf"`,
    },
  });
}
