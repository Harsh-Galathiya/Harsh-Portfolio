"use client";


import { journal, home, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";

const journalPosts = journal.map((p, i) => ({ ...p, num: `0${i + 1}`, desc: p.description, readTime: p.readingTime, href: `/thoughts/${p.slug}` })).slice(0, 3);

export default function JournalTeaser() {
  return (
    <section aria-labelledby="homethoughts-section-1" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
      <div className="mx-auto max-w-[1296px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="mono-label mb-3">{home.journal.eyebrow}</p>
            <h2 id="homethoughts-section-1"
              className="font-medium tracking-tightest text-ink"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={home.journal.heading} />}</h2>
          </div>
          <Link
            href="/thoughts"
            className="text-sm font-mono font-medium text-[#2B35FF] hover:underline"
          >
            {home.journal.cta?.label}
          </Link>
        </div>

        <p className="text-muted max-w-2xl mb-10">{home.journal.body}</p>
        <div className="space-y-0 hairline-divider">
          {journalPosts.map((post) => (
            <Link
              key={post.num}
              href={post.href}
              className="group py-8 md:py-10 hairline-divider grid grid-cols-1 md:grid-cols-12 gap-4 items-center block transition-colors hover:bg-white/60 px-4 rounded-xl -mx-4"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-xs text-[#5E5E58]">{post.num}</span>
              </div>
              <div className="md:col-span-7">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight text-ink group-hover:text-[#2B35FF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#5E5E58] mt-2 hidden sm:block">
                  {post.desc}
                </p>
              </div>
              <div className="md:col-span-4 flex md:justify-end items-center gap-4">
                <span className="mono-label text-xs bg-white hairline-border px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="font-mono text-xs text-[#5E5E58]">
                  {post.readTime}
                </span>
                <span className="text-[#2B35FF] font-medium transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
