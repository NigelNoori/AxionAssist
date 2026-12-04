import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Axion Assist — websites with 3D & motion, and AI agents that work 24/7. Based in Calgary.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/axion-logo-dark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 70% 40%, rgba(0,229,209,0.22), #070709 60%)", color: "#F4F4F6" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={300} height={172} alt="" />
        <div style={{ marginTop: 48, fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Websites that move.</div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, color: "#00E5D1" }}>AI agents that work 24/7.</div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#A1A1AA" }}>Based in Calgary · Web engineering · AI chat, phone, reviews & follow-up</div>
      </div>
    ),
    size,
  );
}
