import { ImageResponse } from "next/og";
import { brand } from "@/lib/data";

export const alt = `${brand.name} | ${brand.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "linear-gradient(135deg, #2a2114 0%, #14110d 60%, #0d0b08 100%)",
          color: "#e9cf85",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -2, display: "flex" }}>
          {brand.name}
        </div>
        <div style={{ width: 160, height: 4, background: "#c9a24b", margin: "28px 0", display: "flex" }} />
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#f1ead9", display: "flex" }}>
          {brand.descriptor.toUpperCase()}
        </div>
      </div>
    ),
    size
  );
}
