import { ImageResponse } from "next/og";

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
          padding: "64px",
          background:
            "linear-gradient(125deg, #07203A 0%, #0A3451 50%, #005C7A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "#9E1357",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>
              Dudik Bookkeeping
            </span>
            <span
              style={{
                fontSize: "14px",
                letterSpacing: "4px",
                opacity: 0.8,
              }}
            >
              SOLUTIONS LLC
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            Behind on your books? Get them clean, clear and tax ready.
          </div>
          <div style={{ fontSize: "24px", opacity: 0.85, maxWidth: "820px" }}>
            Personal flat-rate bookkeeping for small businesses in Tampa Bay and
            remote nationwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: "20px",
            opacity: 0.9,
          }}
        >
          <span>QuickBooks ProAdvisor</span>
          <span>•</span>
          <span>Fully Insured</span>
          <span>•</span>
          <span>Since 2016</span>
        </div>
      </div>
    ),
    size
  );
}
