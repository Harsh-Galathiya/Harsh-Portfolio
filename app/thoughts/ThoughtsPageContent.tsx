"use client";
import { labels } from "@/content/site";


import { journal, pages, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { SpecPhoneMockup } from "@/components/Hero";
import ClosingCTABand from "@/components/home/HomeCTA";

const posts = journal.map((p,i) => ({ ...p, num: `0${i+1}`, desc: p.description, readTime: ui.planned }));

export default function ThoughtsPageContent() {
  return (
    <SiteShell>
      {/* Hero */}
      <section aria-labelledby="thoughtspagecontent-section-1" className="pt-36 md:pt-48 pb-20 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <p className="mono-label mb-4">{labels.ThoughtsPageContentLabel1}</p>
          <h1 id="thoughtspagecontent-section-1"
            className="font-medium tracking-tightest text-ink max-w-4xl"
            style={{
              fontSize: "clamp(44px, 6.5vw, 88px)",
              lineHeight: "0.98",
              letterSpacing: "-0.035em",
            }}
          >{<Highlight text={pages.journal.heading} />}</h1>
          <p className="text-[19px] md:text-[21px] text-[#5E5E58] mt-6 max-w-xl font-normal leading-relaxed">{pages.journal.body}</p>
        </div>
      </section>

      {/* Featured Post Card matching spec: Accent panel with phone */}
      <section aria-labelledby="thoughtspagecontent-section-2" className="py-16 px-6 md:px-12" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <div
            className="rounded-[36px] p-8 md:p-14 text-white grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            style={{ background: "#2B35FF" }}
          >
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-white/70 block mb-4">
                {ui.featured}
              </span>
              <h2 id="thoughtspagecontent-section-2"
                className="font-medium tracking-tightest text-white mb-6"
                style={{ fontSize: "clamp(32px, 4.5vw, 52px)", lineHeight: "1.05" }}
              ><Link href={`/thoughts/${journal[0].slug}`} className="underline underline-offset-8">{journal[0].title}</Link></h2>
              <p className="text-white/80 text-[17px] leading-relaxed mb-8 max-w-lg">{journal[0].description}</p>
              <div className="flex items-center gap-4 text-xs font-mono text-white/70">
                <span>{ui.planned}</span>
                <span>·</span>
                <span>{ui.planned}</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="scale-90 sm:scale-100">
                <SpecPhoneMockup screen="design" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* List of Posts */}
      <section aria-labelledby="thoughtspagecontent-section-3" className="py-20 md:py-28 px-6 md:px-12 hairline-divider" style={{ background: "#FFFFFF" }}>
        <div className="mx-auto max-w-[1296px]">
          <h2 id="thoughtspagecontent-section-3" className="mono-label mb-10">{ui.allEntries}</h2>
          <div className="space-y-0 hairline-divider">
            {posts.map((post) => (
              <div
                key={post.num}
                className="py-10 hairline-divider grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-xs text-[#5E5E58]">{post.num}</span>
                </div>
                <div className="md:col-span-7">
                  <h3 className="text-2xl font-medium tracking-tight text-ink mb-2">
                    <Link href={`/thoughts/${post.slug}`} className="hover:text-accent underline underline-offset-4">{post.title}</Link>
                  </h3>
                  <p className="text-sm text-[#5E5E58] leading-relaxed">
                    {post.desc}
                  </p>
                </div>
                <div className="md:col-span-4 flex md:justify-end items-center gap-4">
                  <span className="mono-label text-xs bg-[#F5F5F1] hairline-border px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="font-mono text-xs text-[#5E5E58]">
                    {post.readTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <ClosingCTABand />
    </SiteShell>
  );
}
