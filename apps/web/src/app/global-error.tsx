"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui", background: "#070709", color: "#F4F4F6", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center" }}>
          <h1>Oculon Studio is having trouble.</h1>
          <button onClick={reset} style={{ marginTop: 16, padding: "10px 20px", borderRadius: 999, background: "#00E5D1", border: 0, cursor: "pointer" }}>
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
