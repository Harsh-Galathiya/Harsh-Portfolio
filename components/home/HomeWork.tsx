"use client";


import { cases, home, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";
import { SpecPhoneMockup } from "@/components/Hero";

export default function SelectedWork() {
  return (
    <section aria-labelledby="homework-section-1" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
      <div className="mx-auto max-w-[1296px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="mono-label mb-3">{home.work.eyebrow}</p>
            <h2 id="homework-section-1"
              className="font-medium tracking-tightest text-ink"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={home.work.heading} />}</h2>
          </div>
          <Link
            href="/work"
            className="text-sm font-mono font-medium text-[#2B35FF] hover:underline"
          >
            {home.work.cta?.label}
          </Link>
        </div>

        <p className="text-muted max-w-2xl mb-10">{home.work.body}</p>
        <div className="space-y-16">
          {cases.map((c, i) => (
            <div
              key={c.num}
              className="rounded-[32px] p-8 md:p-12 bg-white hairline-border grid grid-cols-1 lg:grid-cols-12 gap-10 items-center transition-all duration-300 hover:border-[#2B35FF]"
            >
              {/* Phone Thumbnail Panel */}
              <div
                className={`lg:col-span-5 rounded-[28px] p-8 flex items-center justify-center ${i % 2 === 1 ? "lg:order-2" : ""}`}
                style={{ background: c.panelBg }}
              >
                <div className="scale-90 sm:scale-100">
                  <SpecPhoneMockup screen="design" />
                </div>
              </div>

              {/* Case Metadata */}
              <div className={`lg:col-span-7 flex flex-col justify-between ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="mono-label text-[12px]">{c.num}</span>
                    <span className="text-[#D9D9D2]">·</span>
                    <span className="mono-label text-[12px] text-[#2B35FF]">{c.category}</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-ink mb-4">
                    {c.title}
                  </h3>

                  <p className="text-[17px] text-[#5E5E58] leading-relaxed mb-8">
                    {c.summary}
                  </p>
                </div>

                {/* Table Breakdown */}
                <div className="hairline-divider pt-6 space-y-3 font-mono text-[13px]">
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-[#5E5E58]">{ui.role}</span>
                    <span className="col-span-2 text-ink font-sans font-medium">{c.role}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-[#5E5E58]">{ui.stack}</span>
                    <span className="col-span-2 text-ink font-sans">{c.stack}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-[#5E5E58]">{ui.result}</span>
                    <span className="col-span-2 text-[#2B35FF] font-sans font-medium">{c.result}</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/work#${c.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-[#2B35FF] transition-colors"
                  >
                    {c.published ? `Explore ${c.title} →` : ui.readCase}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
