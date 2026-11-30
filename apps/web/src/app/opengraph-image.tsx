import { ImageResponse } from "next/og";

export const alt = "Axion Assist — 3D websites, platforms & AI agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 70% 40%, rgba(0,229,209,0.22), #070709 60%)", color: "#F4F4F6" }}>
        <svg width="260" height="125" viewBox="0 0 216 104" fill="none">
          <path d="M22 84 L56 36 Q66 21 76 36 L114 90" stroke="#ffffff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M100 90 L140 36 Q150 21 160 36 L194 84" stroke="#00E5D1" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ marginTop: 48, fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Websites that move.</div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, color: "#00E5D1" }}>Agents that work.</div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#A1A1AA" }}>axionassist · Web · 3D · AI Agents · Marketing</div>
      </div>
    ),
    size,
  );
}
