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
          backgroundColor: "#0B0F19",
          color: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #1E293B",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              fontWeight: 700,
              color: "#E11D48",
              letterSpacing: "0.14em",
            }}
          >
            BYEDDYLIU.COM · EXECUTIVE BRIEF
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#34D399",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            HK TTPS Visa Approved · Available in 1 Week
          </div>
        </div>

        {/* Center Identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
            }}
          >
            By Eddy Liu · Haoyi Liu
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBD5E1",
              lineHeight: 1.35,
              maxWidth: "980px",
            }}
          >
            Cross-Border Growth Strategy, Market & Spatial Intelligence
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#F59E0B",
              fontWeight: 600,
            }}
          >
            Brown University MPA · UC Davis BA (IR) · Ucircle Co-Founder &
            Equity Partner
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: "flex",
            gap: "28px",
            borderTop: "1px solid #1E293B",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800, color: "#FFFFFF" }}>
              15,000+
            </span>
            <span style={{ fontSize: "16px", color: "#94A3B8" }}>
              Verified Cross-Border Users
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800, color: "#10B981" }}>
              97.41%
            </span>
            <span style={{ fontSize: "16px", color: "#94A3B8" }}>
              Organic Traffic Share
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800, color: "#F59E0B" }}>
              +31%
            </span>
            <span style={{ fontSize: "16px", color: "#94A3B8" }}>
              Brand Engagement Lift
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800, color: "#E11D48" }}>
              100+
            </span>
            <span style={{ fontSize: "16px", color: "#94A3B8" }}>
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
