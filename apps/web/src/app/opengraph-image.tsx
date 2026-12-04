import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Oculon Studio — Vision in Motion. Intelligence at Work. Websites with 3D & motion, and AI agents that work 24/7. Based in Calgary.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(path.join(process.cwd(), "public/brand/oculon-mark-512.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 75% 35%, rgba(47,188,208,0.2), #0B1117 62%)", color: "#F4F4F6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={132} height={132} alt="" />
          <div style={{ display: "flex", fontSize: 64, letterSpacing: -1.5 }}>
            <span style={{ fontWeight: 700 }}>Oculon</span>
            <span style={{ marginLeft: 18, color: "#18BFD5" }}>Studio</span>
          </div>
        </div>
        <div style={{ marginTop: 56, fontSize: 74, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Vision in Motion.</div>
        <div style={{ fontSize: 74, fontWeight: 700, letterSpacing: -2, color: "#18BFD5" }}>Intelligence at Work.</div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#A1A1AA" }}>Based in Calgary · Websites with 3D & motion · AI agents that work 24/7</div>
      </div>
    ),
    size,
  );
}
