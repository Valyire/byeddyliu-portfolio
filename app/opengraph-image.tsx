import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          justifyContent: "space-between",
          backgroundColor: "#F5F3EE",
          color: "#161615",
          padding: "64px 76px",
          fontFamily: "serif",
          border: "1px solid rgba(22, 22, 21, 0.14)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(22, 22, 21, 0.14)",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: "18px",
              color: "#7C2D36",
              letterSpacing: "0.22em",
            }}
          >
            BYEDDYLIU.COM
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: "16px",
              color: "#6B6862",
            }}
          >
            APAC &amp; North America
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.0,
              color: "#161615",
            }}
          >
            By Eddy Liu
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "28px",
              color: "#161615",
              lineHeight: 1.35,
              maxWidth: "960px",
            }}
          >
            Policy Researcher, AI Builder &amp; Cross-Border Strategist
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "18px",
              color: "#7C2D36",
            }}
          >
            Brown University MPA · UC Davis BA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(22, 22, 21, 0.14)",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#6B6862",
          }}
        >
          <span>01 / Research</span>
          <span>02 / Ventures</span>
          <span>03 / Lab</span>
          <span>04 / Notes</span>
          <span>05 / About</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
