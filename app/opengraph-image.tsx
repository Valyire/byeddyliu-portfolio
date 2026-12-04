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
        {/* Top Row */}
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
            BYEDDYLIU.COM · HONG KONG · GLOBAL
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: "16px",
              color: "#6B6862",
            }}
          >
            HK TTPS Visa Approved · Available in 1 Week
          </div>
        </div>

        {/* Center Editorial Display */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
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
            Haoyi (Eddy) Liu — Cross-Border Growth Strategy, Market & Spatial
            Intelligence
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "18px",
              color: "#7C2D36",
            }}
          >
            Brown University MPA · UC Davis BA (IR) · Ucircle Co-Founder &
            Equity Partner
          </div>
        </div>

        {/* Bottom Hairline Telemetry Strip */}
        <div
          style={{
            display: "flex",
            gap: "44px",
            borderTop: "1px solid rgba(22, 22, 21, 0.14)",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "36px", color: "#161615" }}>15,000+</span>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                color: "#6B6862",
              }}
            >
              Verified Cross-Border Users
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "36px", color: "#7C2D36" }}>97.41%</span>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                color: "#6B6862",
              }}
            >
              Organic Traffic Share
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "36px", color: "#161615" }}>+31%</span>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                color: "#6B6862",
              }}
            >
              Brand Engagement Lift
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "36px", color: "#161615" }}>100+</span>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                color: "#6B6862",
              }}
            >
              B2B Commercial Merchants
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
