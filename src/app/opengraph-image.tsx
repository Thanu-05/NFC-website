import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ONXCARD — Your Identity. Beyond the Card.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const mark = await readFile(join(process.cwd(), "public/brand/onx-mark-white.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#101010", color: "#f3f1ec" }}>
        <img src={`data:image/png;base64,${mark}`} width={227} height={90} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 1 }}>Your Identity.</div>
          <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 1, color: "#d9ccb2" }}>Beyond the Card.</div>
        </div>
        <div style={{ fontSize: 26, color: "#a5a29b" }}>One tap. A lasting impression.</div>
      </div>
    ),
    size,
  );
}
