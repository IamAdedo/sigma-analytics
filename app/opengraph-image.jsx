import { ImageResponse } from "next/og";

export const alt = "Sigma Analytics — Data that turns into decisions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          background: "#0b1526",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 20,
              background: "#0e3b4d",
              color: "#2dd4bf",
              fontSize: 52,
              fontFamily: "serif",
            }}
          >
            Σ
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 6 }}>
            SIGMA ANALYTICS
          </div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, marginTop: 44 }}>
          Data that turns into decisions.
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 52, height: 90 }}>
          {[40, 58, 50, 74, 88, 100].map((h, i) => (
            <div
              key={i}
              style={{
                width: 54,
                height: h,
                borderRadius: "8px 8px 3px 3px",
                background: i % 2 ? "#f59e0b" : "#14b8a6",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}
