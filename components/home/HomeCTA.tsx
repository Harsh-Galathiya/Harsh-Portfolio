"use client";


import { home } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";

export default function ClosingCTABand() {
  return (
    <section aria-labelledby="homecta-section-1" className="py-28 md:py-36 px-6 md:px-12 text-center text-white" style={{ background: "#2B35FF" }}>
      <div className="mx-auto max-w-[1296px]">
        <p className="font-mono text-xs uppercase tracking-widest text-white/70 mb-6">
          {home.closing.eyebrow}
        </p>

        <h2 id="homecta-section-1"
          className="font-medium tracking-tightest text-white mb-8"
          style={{
            fontSize: "clamp(40px, 7vw, 84px)",
            lineHeight: "1.0",
            letterSpacing: "-0.035em",
          }}
        >{<Highlight text={home.closing.heading} light />}</h2>

        <p className="text-[18px] md:text-[20px] text-white/80 max-w-xl mx-auto mb-10 leading-relaxed font-normal">{home.closing.body}</p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full px-9 py-4 text-[15px] font-medium transition-all hover:scale-105 shadow-xl"
          style={{ background: "#FFFFFF", color: "#121212" }}
        >
          {home.closing.cta?.label}
          <span>→</span>
        </Link>
      </div>
    </section>
  );
}
