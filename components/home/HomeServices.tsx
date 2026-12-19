"use client";
import { labels } from "@/content/site";


import { services, quickFacts, home, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";

const capabilities = services;

export default function WhatIDoAndHiring() {
  return (
    <>
      {/* What I Do Section */}
      <section aria-labelledby="homeservices-section-1" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <div className="mb-16">
            <p className="mono-label mb-3">{labels.HomeServicesLabel1}</p>
            <h2 id="homeservices-section-1"
              className="font-medium tracking-tightest text-ink"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={home.services.heading} />}</h2>
          </div>

          <div className="space-y-0 hairline-divider">
            {capabilities.map((cap) => (
              <div
                key={cap.num}
                className="py-10 hairline-divider grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-2">
                  <span className="font-mono text-sm text-[#5E5E58] font-medium">{cap.num}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">
                    <Link href={`/services/${cap.slug}`}>{cap.title}</Link>
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[17px] text-[#5E5E58] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-6 md:px-12 pb-12 max-w-[1392px] mx-auto"><Link href="/services" className="text-accent underline">{home.services.cta?.label}</Link></div>
      {/* For Hiring Teams / Quick Facts Section */}
      <section aria-labelledby="homeservices-section-2" id="hiring" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#FFFFFF" }}>
        <div className="mx-auto max-w-[1296px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Header */}
            <div className="lg:col-span-5">
              <p className="mono-label mb-3">{labels.HomeServicesLabel2}</p>
              <h2 id="homeservices-section-2"
                className="font-medium tracking-tightest text-ink mb-6"
                style={{
                  fontSize: "clamp(34px, 4.5vw, 56px)",
                  lineHeight: "1.05",
                  letterSpacing: "-0.03em",
                }}
              >{<Highlight text={home.hiring.heading} />}</h2>
              <p className="text-[17px] text-[#5E5E58] leading-relaxed mb-8 max-w-md">{home.hiring.body}</p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="rounded-full px-7 py-3 text-[14px] font-medium text-white transition-all hover:scale-[1.02]"
                  style={{ background: "#121212" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#2B35FF"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#121212"; }}
                >
                  {ui.resume}
                </Link>
                <Link
                  href="/about#experience"
                  className="rounded-full px-7 py-3 text-[14px] font-medium text-ink hairline-border bg-white hover:border-[#2B35FF] hover:text-[#2B35FF] transition-colors"
                >
                  See company experience
                </Link>
              </div>
            </div>

            {/* Right Quick-Facts Table */}
            <div className="lg:col-span-7 rounded-[28px] p-8 md:p-10 hairline-border" style={{ background: "#F5F5F1" }}>
              <div className="space-y-6">
                {quickFacts.map((q) => (
                  <div key={q.label} className="hairline-divider pt-4 first:border-none first:pt-0">
                    <span className="mono-label block text-xs text-[#5E5E58] mb-1.5">{q.label}</span>
                    <p className="text-[17px] text-ink font-medium leading-snug">{q.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
