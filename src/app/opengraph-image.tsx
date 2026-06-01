import { ImageResponse } from "next/og";

// Default social-share image for every route (Open Graph + Twitter).
export const alt = "Sainik Disc Store — CD & DVD Store and Inventory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "linear-gradient(135deg, #15151c 0%, #341a6b 100%)",
        color: "white",
        padding: "80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "16px",
            background: "#6d3bef",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "9999px",
              border: "5px solid white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                background: "white",
              }}
            />
          </div>
        </div>
        <div style={{ fontSize: "34px", fontWeight: 700 }}>
          Sainik Disc Store
        </div>
      </div>

      <div
        style={{
          marginTop: "44px",
          fontSize: "70px",
          fontWeight: 800,
          lineHeight: 1.1,
          maxWidth: "920px",
          display: "flex",
        }}
      >
        The modern way to run your CD &amp; DVD store
      </div>

      <div
        style={{
          marginTop: "28px",
          fontSize: "30px",
          color: "#bdb6dd",
          display: "flex",
        }}
      >
        Catalog · Online orders · Dashboard — in light &amp; dark mode
      </div>
    </div>,
    { ...size },
  );
}
