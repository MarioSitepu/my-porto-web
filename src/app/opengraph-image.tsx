import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mario Fransiskus Sitepu - Full Stack Developer & AI Engineer";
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
          padding: "72px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#a3a3a3",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>Portfolio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Mario Fransiskus Sitepu
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#d4d4d4",
              fontWeight: 400,
            }}
          >
            Full Stack Developer &amp; AI Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#a3a3a3",
          }}
        >
          <span>Next.js · React · TypeScript · AI</span>
          <span>github.com/MarioSitepu</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
