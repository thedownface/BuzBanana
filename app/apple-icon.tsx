import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#111" }}>
        <svg width="130" height="130" viewBox="0 0 32 32">
          <g transform="rotate(-12 16 16)">
            <path d="M6 13c1.5 9 11 14 20 7" fill="none" stroke="#FFD43B" strokeWidth="6" strokeLinecap="round" />
            <path d="M26 20l2.2-3.6" stroke="#FFD43B" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
