import { ImageResponse } from "next/og";

export const alt = "ONXCARD — Your Identity. Beyond the Card.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#101010", color: "#f3f1ec" }}>
        <div style={{ fontSize: 34, letterSpacing: 18, fontWeight: 600 }}>ONXCARD</div>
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
