import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Portfolio BTS SIO option ${siteConfig.option}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0b1120 0%, #111827 55%, #1e3a5f 100%)",
          color: "#f1f5f9",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#60a5fa",
          }}
        >
          <span>Portfolio BTS SIO · Option {siteConfig.option}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#cbd5e1",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Développement applicatif (.NET / WPF, Next.js, PHP) &amp;
            cybersécurité — Lycée Le Castel, Dijon
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #334155",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>Projets · Stages · Compétences RNCP35340 · Veille</span>
          <span style={{ color: "#60a5fa", fontWeight: 600 }}>jejixx.fr</span>
        </div>
      </div>
    ),
    size,
  );
}
