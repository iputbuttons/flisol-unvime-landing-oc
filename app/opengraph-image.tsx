import { ImageResponse } from "next/og";

export const alt = "FLISoL UNViMe 2026 — Software Libre. Para todos.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #050507 0%, #0a0a0f 50%, #111118 100%)",
          color: "#EDEDEF",
          fontFamily: "Inter, sans-serif",
          padding: 48,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,92,255,0.18) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,92,255,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 20,
              color: "#7C5CFF",
              marginBottom: 24,
              letterSpacing: 2,
            }}
          >
            $ FLISoL · UNViMe 2026
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              textAlign: "center",
              maxWidth: 900,
              letterSpacing: -2,
            }}
          >
            <span>Software Libre.</span>
            <span style={{ background: "linear-gradient(135deg, #7C5CFF 0%, #A78BFA 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Para todos.</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 24,
              color: "#8A8F98",
              textAlign: "center",
            }}
          >
            Sábado 25 de abril de 2026 · Villa Mercedes, San Luis
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 18,
              color: "#7C5CFF",
              fontWeight: 600,
            }}
          >
            Entrada libre y gratuita · Stream en vivo
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
