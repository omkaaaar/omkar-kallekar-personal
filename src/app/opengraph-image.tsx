import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Omkar Kallekar — React.js, TypeScript & Full-Stack Software Engineer in Bengaluru, India";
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #121124 0%, #1c1936 60%, #26214a 100%)",
          color: "#fffffc",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            <span>omkar</span>
            <span style={{ color: "#bdb2ff" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#6ee7b7",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <span>Open to Frontend &amp; Full-Stack Roles</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Omkar Kallekar</span>
            <span style={{ color: "#bdb2ff", fontSize: 44, marginTop: 8 }}>
              React.js, TypeScript &amp; Full-Stack Engineer
            </span>
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#cbd5e1",
              lineHeight: 1.4,
              maxWidth: 920,
            }}
          >
            Associate Software Engineer with 2 years of experience building scalable web
            applications with React, TypeScript, Node.js, and Express.js in Bengaluru, India.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(189, 178, 255, 0.25)",
            paddingTop: 24,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ color: "#9bf6ff" }}>React.js</span>
            <span>•</span>
            <span style={{ color: "#bdb2ff" }}>TypeScript</span>
            <span>•</span>
            <span style={{ color: "#caffbf" }}>Node.js</span>
            <span>•</span>
            <span style={{ color: "#ffd6a5" }}>Express.js</span>
            <span>•</span>
            <span style={{ color: "#a0c4ff" }}>Tailwind CSS</span>
          </div>
          <div style={{ color: "#bdb2ff", fontWeight: 600 }}>Bengaluru, India</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

