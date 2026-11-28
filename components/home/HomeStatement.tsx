"use client";


import { chapters, home, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpecPhoneMockup } from "@/components/Hero";

export default function FourChapters() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeChapter = chapters[activeIdx];

  return (
    <section aria-labelledby="homestatement-section-1" className="py-24 md:py-32 px-6 md:px-12 text-white" style={{ background: "#121212" }}>
      <div className="mx-auto max-w-[1296px]">
        {/* Section Header */}
        <div className="mb-16">
          <p className="mono-label-dark mb-3">{home.workflow.eyebrow}</p>
          <h2 id="homestatement-section-1"
            className="font-medium tracking-tightest text-white"
            style={{
              fontSize: "clamp(34px, 5vw, 68px)",
              lineHeight: "1.02",
              letterSpacing: "-0.03em",
            }}
          >{<Highlight text={home.workflow.heading} light />}</h2>
          <p className="text-[17px] text-[#A5A59E] mt-4 max-w-lg">{home.workflow.body}</p>
        </div>

        {/* Interactive Layout: Chapter Switcher on Left, Phone screen on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Chapter Buttons / Descriptions */}
          <div className="lg:col-span-7 space-y-4">
            {chapters.map((chap, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={chap.num}
                  role="button" tabIndex={0} aria-expanded={isActive} aria-controls={`chapter-${idx}`} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveIdx(idx); } }} onClick={() => setActiveIdx(idx)}
                  className="rounded-[24px] p-6 md:p-8 cursor-pointer transition-all duration-300"
                  style={{
                    background: isActive ? "#1A1A1A" : "transparent",
                    border: isActive ? "1px solid #3A3A37" : "1px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="font-mono text-sm font-medium"
                      style={{ color: isActive ? "#9AA0FF" : "#5E5E58" }}
                    >
                      {chap.num}
                    </span>
                    <h3
                      className="text-xl md:text-2xl font-medium tracking-tight"
                      style={{ color: isActive ? "#FFFFFF" : "#A5A59E" }}
                    >
                      {chap.title}
                    </h3>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        id={`chapter-${idx}`} className="overflow-hidden"
                      >
                        <p className="text-[15px] text-[#D4D4CE] leading-relaxed mt-4 pl-9">
                          <span className="block font-mono text-xs mb-3">{chap.subtitle}</span>{chap.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Interactive Phone Mockup on Right */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="rounded-[36px] p-8 md:p-10 flex items-center justify-center w-full max-w-[380px]"
              style={{
                background: "#1A1A1A",
                border: "1px solid #3A3A37",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.screen}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpecPhoneMockup screen={activeChapter.screen} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

