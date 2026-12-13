import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = path.join(process.cwd(), "assets/og");
  const [serif, serifItalic, sans] = await Promise.all([
    fs.readFile(path.join(dir, "Zodiak-Regular.ttf")),
    fs.readFile(path.join(dir, "Zodiak-Italic.ttf")),
    fs.readFile(path.join(dir, "Switzer-Medium.ttf")),
  ]);
  return [
    { name: "Zodiak", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Zodiak", data: serifItalic, weight: 400 as const, style: "italic" as const },
    { name: "Switzer", data: sans, weight: 500 as const, style: "normal" as const },
  ];
}

/** Shared OG card: paper background, huge black headline, banana bar. */
export async function ogImage({ title, kicker }: { title: string; kicker: string }) {
  const size = title.length > 60 ? 76 : title.length > 36 ? 92 : 118;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(125deg, #FFFDF6 0%, #FFFDF6 45%, #FAF14C 85%, #F8D146 100%)",
          color: "#111",
          padding: "64px 72px",
          fontFamily: "Switzer",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="54" height="54" viewBox="0 0 32 32">
              <g transform="rotate(-12 16 16)">
                <path d="M6 13c1.5 9 11 14 20 7" fill="none" stroke="#111" strokeWidth="9" strokeLinecap="round" />
                <path d="M6 13c1.5 9 11 14 20 7" fill="none" stroke="#FFD43B" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M26 20l2.5-4" stroke="#111" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
            <span style={{ fontFamily: "Zodiak", fontSize: 42, letterSpacing: -1.5 }}>BuzBanana</span>
          </div>
          <span style={{ textTransform: "uppercase", letterSpacing: 2, fontSize: 22, color: "#5d5a53" }}>{kicker}</span>
        </div>
        <div
          style={{
            fontFamily: "Zodiak",
            fontSize: size,
            color: "#0c0c0e",
            lineHeight: 0.95,
            letterSpacing: -2.5,
            maxWidth: 1040,
            display: "flex",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 26 }}>
          <div style={{ height: 10, width: 120, background: "#0F4C3A", borderRadius: 999 }} />
          <span>True profit for Indian D2C brands · buzbanana.com</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
