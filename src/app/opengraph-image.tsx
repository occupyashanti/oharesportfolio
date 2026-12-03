import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} – ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          padding: "84px",
          background: "#111111",
          color: "#F2EFE9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#F25C2A",
            marginBottom: "24px",
            fontWeight: 600,
          }}
        >
          {`${SITE_CONFIG.name} · ${SITE_CONFIG.role}`}
        </div>
        <div
          style={{
            fontSize: "76px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            textTransform: "uppercase",
          }}
        >
          RESILIENT SYSTEMS.
        </div>
        <div
          style={{
            fontSize: "76px",
            fontWeight: 600,
            fontStyle: "italic",
            fontFamily: "serif",
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            textTransform: "uppercase",
            color: "#F25C2A",
            marginBottom: "28px",
          }}
        >
          OFFENSIVE PRECISION.
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "#9A958C",
            maxWidth: "820px",
            lineHeight: 1.5,
          }}
        >
          {SITE_CONFIG.lead}
        </div>
      </div>
    ),
    { ...size }
  );
}
