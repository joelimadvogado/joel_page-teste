import { ImageResponse } from "next/og";
import { SITE_DATA } from "@/content/siteData";

export const alt = `${SITE_DATA.office.fullName} — Direito Previdenciário e Civil`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: "20px",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "#6ee7b7",
          fontWeight: 700,
        }}
      >
        <span>{SITE_DATA.office.lawyerName}</span>
        <span>•</span>
        <span>{SITE_DATA.office.oab}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div
          style={{
            fontSize: "68px",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            lineHeight: 1.1,
          }}
        >
          {SITE_DATA.office.fullName}
        </div>
        <div
          style={{
            width: "120px",
            height: "6px",
            background: "#047857",
          }}
        />
        <div
          style={{
            fontSize: "28px",
            color: "#e2e8f0",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Direito Previdenciário • Direito Civil
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "20px",
          color: "#94a3b8",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingTop: "28px",
        }}
      >
        <span>
          {SITE_DATA.office.address.city} - {SITE_DATA.office.address.state} • Atendimento
          Consultivo
        </span>
        <span>{SITE_DATA.url.replace(/^https?:\/\//, "")}</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
