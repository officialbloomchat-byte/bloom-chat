import { ImageResponse } from "next/og";

export const alt = "Bloom Chat — random chat, dating and creator connections for adults 18+";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg, #1A0710, #8E1F42)", color: "#FFF8F8", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", fontSize: 32, letterSpacing: 5, color: "#E3B6A0" }}>BLOOM CHAT</div>
      <div style={{ display: "flex", fontSize: 88, fontWeight: 700, marginTop: 30 }}>Meet. Chat. Connect.</div>
      <div style={{ display: "flex", fontSize: 32, marginTop: 30 }}>Random chat · Dating · Creator community</div>
      <div style={{ display: "flex", fontSize: 24, marginTop: 50, color: "#E3B6A0" }}>An adult community for ages 18+</div>
    </div>, size,
  );
}
