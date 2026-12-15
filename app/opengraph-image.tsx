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
          background: "#080c0f",
          color: "#ffffff",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#008a91", marginBottom: 48, display: "flex" }} />
        <div style={{ fontSize: 96, fontWeight: 700, display: "flex" }}>Rafael Mesquita</div>
        <div style={{ fontSize: 48, marginTop: 16, color: "#008a91", display: "flex" }}>Software Engineer</div>
        <div style={{ fontSize: 32, marginTop: 40, color: "#c7d0d6", display: "flex" }}>
          React, React Native, Next.js and AI products
        </div>
      </div>
    ),
    { ...size },
  );
}
