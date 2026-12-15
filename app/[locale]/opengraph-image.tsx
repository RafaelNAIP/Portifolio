import { ImageResponse } from "next/og";

export const alt = "Rafael Mesquita | Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#1D1440",
          color: "#F1ECFF",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#FFC93C", marginBottom: 48, display: "flex" }} />
        <div style={{ fontSize: 96, fontWeight: 700, display: "flex" }}>Rafael Mesquita</div>
        <div style={{ fontSize: 48, marginTop: 16, color: "#FFC93C", display: "flex" }}>Software Engineer</div>
        <div style={{ fontSize: 32, marginTop: 40, color: "#B5A9DC", display: "flex" }}>
          React, React Native, Next.js and AI products
        </div>
      </div>
    ),
    { ...size },
  );
}
