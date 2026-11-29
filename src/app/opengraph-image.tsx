import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const grid =
  "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)";

/** Social card. Rendered once at build time. */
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
          padding: 72,
          backgroundColor: "#080a0d",
          backgroundImage: `radial-gradient(60% 80% at 92% 100%, rgba(184,243,107,0.18) 0%, rgba(8,10,13,0) 70%), ${grid}`,
          backgroundSize: "100% 100%, 60px 60px, 60px 60px",
          color: "#f3f5f7",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: -1 }}>
          <span style={{ fontWeight: 600 }}>Vantiq</span>
          <span style={{ color: "#a0a9b4", marginLeft: 10 }}>Lab</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 20, letterSpacing: 3, color: "#a0a9b4" }}>
            <div style={{ width: 10, height: 10, backgroundColor: "#b8f36b", marginRight: 16 }} />
            {site.positioning.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: 88,
              lineHeight: 1,
              letterSpacing: -3.5,
            }}
          >
            <span>We build what moves</span>
            <span>technology forward.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
