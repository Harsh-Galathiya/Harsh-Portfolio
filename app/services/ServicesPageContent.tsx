"use client";
import { labels } from "@/content/site";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services, chapters as processSteps, pages, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import SiteShell from "@/components/SiteShell";
import ClosingCTABand from "@/components/home/HomeCTA";
import Link from "next/link";

export default function ServicesPageContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SiteShell>
      {/* Hero */}
      <section aria-labelledby="servicespagecontent-section-1" className="min-h-[50vh] flex items-end px-6 pt-40 pb-20" style={{ background: "#fff" }}>
        <div className="mx-auto max-w-7xl w-full">
          <p className="section-label mb-6">{labels.ServicesPageContentLabel1}</p>
          <motion.h1 id="servicespagecontent-section-1"
            className="font-display font-extrabold tracking-tight leading-[1.02]"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", color: "#0a0a0a" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >{<Highlight text={pages.services.heading} />}</motion.h1><p className="text-muted mt-8 max-w-2xl">{pages.services.body}</p>
        </div>
      </section>

      {/* Services List */}
      <section aria-label={pages.services.eyebrow} className="py-20 px-6" style={{ background: "#f9f9f9" }}>
        <div className="mx-auto max-w-7xl">
          <div className="space-y-4">
            {services.map((s, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={s.title}
                  className="rounded-3xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "#fff",
                    border: isOpen ? "1.5px solid #5B5AFF" : "1px solid #e5e7eb",
                    boxShadow: isOpen ? "0 10px 30px rgba(91,90,255,0.08)" : "none",
                  }}
                >
                  <button
                    aria-expanded={isOpen} aria-controls={`service-${idx}`} onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-8 sm:p-10 text-left flex items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-sm font-mono font-bold" style={{ color: "#5B5AFF" }}>
                        0{idx + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                        {s.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="hidden md:flex gap-2">
                        {s.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold px-3 py-1 rounded-full"
                            style={{ background: "#f3f4f6", color: "#4b5563" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300"
                        style={{
                          background: isOpen ? "#5B5AFF" : "#f3f4f6",
                          color: isOpen ? "#fff" : "#0a0a0a",
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        id={`service-${idx}`} className="overflow-hidden"
                      >
                        <div className="px-8 pb-10 sm:px-10 border-t border-gray-100 pt-6">
                          <p className="text-base text-gray-600 leading-relaxed mb-6 max-w-2xl">
                            {s.description}
                          </p>

                          <div className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                              {ui.included}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {s.highlights.map((h) => (
                                <div key={h} className="flex items-center gap-2.5">
                                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#5B5AFF" }} />
                                  <span className="text-sm font-medium text-gray-700">{h}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white"
                            style={{ background: "#5B5AFF" }}
                          >
                            {ui.serviceCta}
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section aria-labelledby="servicespagecontent-section-3" className="py-24 px-6" style={{ background: "#0a0a0a", color: "#fff" }}>
        <div className="mx-auto max-w-7xl">
          <p className="section-label mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>{labels.ServicesPageContentLabel2}</p>
          <h2 id="servicespagecontent-section-3"
            className="font-display font-extrabold tracking-tight mb-16"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", color: "#fff" }}
          >{<Highlight text={ui.workflow} light />}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div
                key={step.title}
                className="p-8 rounded-3xl"
                style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <span className="text-xs font-mono font-bold" style={{ color: "#5B5AFF" }}>
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-white mt-4 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{step.body}</p>
                <div
                  className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(91,90,255,0.15)", color: "#5B5AFF" }}
                >
                  {step.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <ClosingCTABand />
    </SiteShell>
  );
}

