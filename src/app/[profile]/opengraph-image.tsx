import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { fullName, getProfile, profiles } from "@/data/profiles";

export const alt = "Digital business card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return profiles.map((p) => ({ profile: p.slug }));
}

export default async function ProfileOgImage({ params }: { params: Promise<{ profile: string }> }) {
  const p = getProfile((await params).profile);
  if (!p) return new Response("Not found", { status: 404 });
  const logo = await readFile(join(process.cwd(), "public", p.logo.src), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: p.theme.background, color: p.theme.text, borderTop: `24px solid ${p.theme.strong}` }}>
        <img src={`data:image/png;base64,${logo}`} width={p.logo.width * 1.2} height={p.logo.height * 1.2} alt="" />
        <div style={{ fontSize: 72, marginTop: 56 }}>{fullName(p)}</div>
        <div style={{ fontSize: 34, marginTop: 12, color: p.theme.strong }}>{`${p.person.title} · ${p.company}`}</div>
      </div>
    ),
    size,
  );
}
