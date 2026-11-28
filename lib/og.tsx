import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export function socialImage(page: { title: string; description: string }) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F5F5F1", color: "#121212", padding: 64, borderBottom: "20px solid #2B35FF", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", color: "#2B35FF", fontSize: 26 }}>UI/UX DESIGN · REACT NATIVE · EXPO</div>
      <div style={{ display: "flex", fontSize: 60, lineHeight: 1.1, letterSpacing: "-2px", maxWidth: 1050 }}>{page.title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 25 }}><span>{profile.name}</span><span>{profile.location}</span></div>
    </div>, { width: 1200, height: 630 },
  );
}
