"use client";


import { home, ui } from "@/content/site";
import { motion } from "framer-motion";
import Link from "next/link";

// Abstract Phone Mockup matching the spec:
// "Phone mockup: rounded frame (radius 42px to 48px), inner screen with abstract bars, circles and a primary pill button. Built from plain divs, with no images."
export function SpecPhoneMockup({ screen = "default" }: { screen?: "default" | "wireframe" | "design" | "code" | "release" }) {
  return (
    <div
      className="relative mx-auto w-[260px] sm:w-[280px] h-[520px] rounded-[44px] p-3 shadow-2xl transition-all duration-500"
      style={{
        background: "#FFFFFF",
        border: "1px solid #D9D9D2",
        boxShadow: "0 24px 60px rgba(18, 18, 18, 0.08)",
      }}
      aria-hidden="true"
    >
      {/* Notch / Speaker */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-[#121212] z-20 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#2B35FF]/30 ml-auto mr-3" />
      </div>

      {/* Screen container */}
      <div
        className="w-full h-full rounded-[34px] overflow-hidden flex flex-col justify-between p-5 pt-10"
        style={{
          background: screen === "wireframe" ? "#F5F5F1" : screen === "code" ? "#121212" : "#DDE0FF",
        }}
      >
        {screen === "wireframe" && (
          <div className="flex-1 flex flex-col justify-between py-2 border-2 border-dashed border-[#5E5E58]/30 rounded-2xl p-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full border border-dashed border-[#5E5E58]" />
              <div className="w-3/4 h-3 bg-[#5E5E58]/20 rounded-md" />
              <div className="w-1/2 h-2.5 bg-[#5E5E58]/15 rounded-md" />
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 border border-dashed border-[#5E5E58]/40 rounded-xl" />
              <div className="w-full h-10 border border-dashed border-[#5E5E58]/40 rounded-full flex items-center justify-center text-[11px] font-mono text-[#5E5E58]">
                {ui.mockup.wireframe}
              </div>
            </div>
          </div>
        )}

        {screen === "code" && (
          <div className="flex-1 font-mono text-[11px] text-[#A5A59E] leading-relaxed py-2">
            <span className="text-[#9AA0FF]">import</span> Reanimated from <span className="text-[#9AA0FF]">&apos;react-native&apos;</span>;
            <br /><br />
            <span className="text-[#2B35FF]">export function</span> App() &#123;
            <br />
            &nbsp;&nbsp;<span className="text-[#9AA0FF]">const</span> anim = useSharedValue(0);
            <br />
            &nbsp;&nbsp;<span className="text-white">return</span> (
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-[#9AA0FF]">GestureDetector</span>&gt;
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;Animated.View /&gt;
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-[#9AA0FF]">GestureDetector</span>&gt;
            <br />
            &nbsp;&nbsp;);
            <br />
            &#125;
          </div>
        )}

        {screen === "release" && (
          <div className="flex-1 flex flex-col justify-between items-center text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-[#2B35FF] flex items-center justify-center text-white text-2xl font-bold">
              ✓
            </div>
            <div>
              <p className="font-semibold text-ink text-base">{ui.mockup.store}</p>
              <p className="text-xs text-muted font-mono mt-1">{ui.mockup.release}</p>
            </div>
            <div className="w-full py-3 rounded-full bg-[#121212] text-white text-xs font-mono">
              {ui.mockup.status}
            </div>
          </div>
        )}

        {(screen === "default" || screen === "design") && (
          <>
            {/* Top abstract header */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-xs font-bold text-[#2B35FF]">
                  ✦
                </div>
                <div className="w-12 h-4 rounded-full bg-white/70" />
              </div>
              <div className="w-4/5 h-4 rounded-md bg-[#121212]" />
              <div className="w-1/2 h-2.5 rounded-md bg-[#5E5E58]/40" />
            </div>

            {/* Middle abstract cards */}
            <div className="space-y-2.5 my-auto">
              <div className="rounded-2xl p-4 bg-white shadow-sm space-y-2 border border-white/60">
                <div className="flex justify-between items-center">
                  <div className="w-16 h-2 rounded-full bg-[#2B35FF]" />
                  <div className="w-6 h-6 rounded-full bg-[#DDE0FF]" />
                </div>
                <div className="w-full h-2 rounded-full bg-[#F5F5F1]" />
                <div className="w-3/4 h-2 rounded-full bg-[#F5F5F1]" />
              </div>

              <div className="rounded-2xl p-4 bg-white/80 shadow-sm space-y-2">
                <div className="w-20 h-2 rounded-full bg-[#121212]" />
                <div className="w-2/3 h-2 rounded-full bg-[#F5F5F1]" />
              </div>
            </div>

            {/* Bottom primary pill button */}
            <div className="w-full">
              <div
                className="w-full py-3 rounded-full text-center text-xs font-medium text-white shadow-md transition-transform"
                style={{ background: "#2B35FF" }}
              >
                {ui.mockup.cta}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section aria-label={home.hero.heading} data-mindset={home.hero.mindset} className="pt-36 md:pt-44 pb-20 md:pb-28 px-6 md:px-12" style={{ background: "#F5F5F1" }}>
      <div className="mx-auto max-w-[1296px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 hairline-border bg-white">
              <span className="w-2 h-2 rounded-full bg-[#2B35FF] availability-dot" />
              <span className="mono-label text-[12px] text-ink lowercase">
                {home.hero.eyebrow}
              </span>
            </div>

            {/* Headline with Bricolage Grotesque and Instrument Serif italic */}
            <h1
              className="font-medium tracking-tightest text-ink mb-8"
              style={{
                fontSize: "clamp(44px, 6.8vw, 96px)",
                lineHeight: "0.98",
                letterSpacing: "-0.035em",
              }}
            ><span className="block text-base md:text-lg tracking-normal leading-relaxed mb-5">{home.hero.heading}</span>{home.heroLead} <span className="font-serif italic text-[#2B35FF] font-normal">{home.heroHighlight}</span><br />{home.heroEnd}</h1>

            {/* Short intro */}
            <p className="text-[19px] md:text-[21px] text-[#5E5E58] leading-relaxed mb-10 max-w-xl font-normal">{home.hero.body}</p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="rounded-full px-8 py-3.5 text-[15px] font-medium text-white transition-all hover:scale-[1.02]"
                style={{ background: "#121212" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#2B35FF"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#121212"; }}
              >
                {home.hero.cta?.label}
              </Link>
              <Link
                href="#hiring"
                className="rounded-full px-8 py-3.5 text-[15px] font-medium text-ink hairline-border bg-white transition-all hover:border-[#2B35FF] hover:text-[#2B35FF]"
              >
                {home.hiringCta}
              </Link>
            </div>
          </div>

          {/* Right Accent Panel holding Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[420px] rounded-[36px] p-8 md:p-10 flex items-center justify-center"
              style={{
                background: "#2B35FF",
                boxShadow: "0 20px 50px rgba(43, 53, 255, 0.18)",
              }}
            >
              <SpecPhoneMockup screen="default" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
