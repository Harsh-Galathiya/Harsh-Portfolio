"use client";


import { ui } from "@/content/site";
const items = ui.marquee;

export default function MarqueeBanner() {
  return (
    <div
      className="relative w-full overflow-hidden py-3.5 hairline-divider hairline-border"
      style={{ background: "#FFFFFF" }}
      aria-hidden="true"
    >
      <div className="marquee-track flex items-center">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center whitespace-nowrap">
            <span className="font-mono text-[13px] tracking-wider uppercase text-ink font-medium">
              {item}
            </span>
            <span className="mx-5 text-[10px]" style={{ color: "#2B35FF" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
