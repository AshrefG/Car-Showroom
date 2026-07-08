import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const runtime = "edge";
export const alt = `${SITE.shortName}: A Cinematic Showroom`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typographic OG card, generated at the edge; no static asset needed. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          backgroundColor: "#050708",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(28,105,212,0.35), transparent 65%)",
          color: "#F2F5F7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9AA4AE",
          }}
        >
          {SITE.shortName}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: -3,
          }}
        >
          Sheer driving pleasure.
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#9AA4AE" }}>
          A cinematic showroom experience
        </div>
      </div>
    ),
    size,
  );
}
