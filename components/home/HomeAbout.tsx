"use client";


import { stories, home } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";
import { motion } from "framer-motion";

export default function WhichStory() {
  return (
    <section aria-labelledby="homeabout-section-1" className="py-20 md:py-28 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
      <div className="mx-auto max-w-[1296px]">
        {/* Section Header */}
        <div className="mb-14">
          <p className="mono-label mb-3">{home.stories.eyebrow}</p>
          <h2 id="homeabout-section-1"
            className="font-medium tracking-tightest text-ink"
            style={{
              fontSize: "clamp(34px, 5vw, 64px)",
              lineHeight: "1.02",
              letterSpacing: "-0.03em",
            }}
          >{<Highlight text={home.stories.heading} />}</h2>
        </div>

        <p className="text-muted max-w-2xl mb-10">{home.stories.body}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((s) => (
            <div
              key={s.mono}
              className="group rounded-[28px] p-8 md:p-9 bg-white hairline-border flex flex-col justify-between transition-all duration-300 hover:border-[#2B35FF] hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <span className="mono-label block mb-6">{s.mono}</span>
                <h3 className="text-[22px] md:text-[24px] font-medium text-ink tracking-tight leading-snug mb-4">
                  {s.headline}
                </h3>
                <p className="text-[16px] text-[#5E5E58] leading-relaxed mb-8">
                  {s.desc}
                </p>
              </div>

              <Link
                href={s.href}
                className="text-[14px] font-mono font-medium text-[#2B35FF] group-hover:underline inline-flex items-center gap-1"
              >
                {s.linkText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
