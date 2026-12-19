"use client";

import { useMemo, useState } from "react";
import { cases, pages, ui, siteUrl, type CaseAsset } from "@/content/site";
import { Highlight } from "@/components/Copy";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { CaseAssetGallery, CaseAssetLightbox, CaseIconBadge, CaseVisualPanel, collectCaseAssets } from "@/components/CaseMedia";
import ClosingCTABand from "@/components/home/HomeCTA";

export default function WorkPageContent({ projectId, children }: { projectId?: string; children?: React.ReactNode }) {
  const selectedCases = cases.filter(project => project.published && (!projectId || project.id === projectId));
  const project = projectId ? selectedCases[0] : undefined;
  const [activeAsset, setActiveAsset] = useState<CaseAsset | null>(null);
  const allAssets = useMemo(() => selectedCases.flatMap(collectCaseAssets), [projectId]);

  return (
    <SiteShell>
      {/* Hero */}
      <section aria-labelledby="workpagecontent-section-1" className="pt-36 md:pt-48 pb-20 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <p className="mono-label mb-4">{pages.work.eyebrow}</p>
          <h1 id="workpagecontent-section-1"
            className="font-medium tracking-tightest text-ink max-w-4xl"
            style={{
              fontSize: "clamp(44px, 6.5vw, 88px)",
              lineHeight: "0.98",
              letterSpacing: "-0.035em",
            }}
          >{<Highlight text={project?.title || pages.work.heading} />}</h1>
          <p className="text-[19px] md:text-[21px] text-[#5E5E58] mt-6 max-w-xl font-normal leading-relaxed">{project?.summary || pages.work.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {selectedCases.map((c, idx) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-ink hairline-border transition-colors hover:border-[#2B35FF] hover:text-[#2B35FF]"
              >
                <span className="font-mono text-xs text-[#5E5E58]">0{idx + 1}</span>
                <span>{c.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Case Rows */}
      <section aria-label={ui.workCases} className="py-24 md:py-32 px-6 md:px-12" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px] space-y-16">
          {selectedCases.map((c, i) => (
            <div
              id={c.id} key={c.num}
              className="rounded-[32px] p-8 md:p-12 bg-white hairline-border grid grid-cols-1 lg:grid-cols-12 gap-10 items-start transition-all duration-300 hover:border-[#2B35FF]"
            >
              {/* Visual Panel */}
              <div
                className={`lg:col-span-5 rounded-[28px] p-6 sm:p-8 flex items-center justify-center ${i % 2 === 1 ? "lg:order-2" : ""}`}
                style={{ background: c.panelBg }}
              >
                <CaseVisualPanel
                  caseItem={c}
                  showSwitcher={false}
                  onSelectAsset={c.gallery?.length || c.icon || c.banner ? setActiveAsset : undefined}
                />
              </div>

              {/* Case Metadata */}
              <div className={`lg:col-span-7 flex flex-col justify-between ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="mono-label text-[12px]">{c.num}</span>
                    <span className="text-[#D9D9D2]">·</span>
                    <span className="mono-label text-[12px] text-[#2B35FF]">{c.category}</span>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    {c.icon && <CaseIconBadge icon={c.icon} sizeClass="w-14 h-14 rounded-[16px]" />}
                    <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-ink">
                      <Link href={`/work/${c.slug}`}>{c.title}</Link>
                    </h2>
                  </div>

                  <p className="text-[17px] text-[#5E5E58] leading-relaxed mb-8">
                    {c.summary}
                  </p>
                </div>

                {c.published && <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: c.title, description: c.summary, url: `${siteUrl}/work/${c.slug}`, ...(c.banner ? { image: `${siteUrl}${c.banner.src}` } : {}), creator: { "@id": `${siteUrl}/#person` } }} />}
                {!c.published && <p className="text-sm text-muted mb-6">{ui.draftNotice}</p>}
                <p className="text-sm mb-4">{ui.timeline}: {c.timeline}</p>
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

                <div className="mt-8 space-y-5">{c.sections.map(section => <section key={section.title} data-mindset={section.mindset}><h3 className="text-lg font-medium">{section.title}</h3><p className="text-sm text-muted mt-2">{section.body}</p></section>)}<div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink hover:text-[#2B35FF] transition-colors"
                  >
                    {ui.discussCase}
                  </Link>
                  {c.links.filter(link => link.href).map(link => (
                    <Link
                      key={link.label}
                      href={link.href!}
                      className="inline-flex min-h-[44px] items-center text-sm font-mono text-[#5E5E58] underline underline-offset-4 hover:text-[#2B35FF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                </div>
              </div>

              {/* Brand & Screen Assets Showcase */}
              <CaseAssetGallery caseItem={c} onSelectAsset={setActiveAsset} />
            </div>
          ))}
        </div>
      </section>

      {children}
      {/* CTA Band */}
      <ClosingCTABand />

      <CaseAssetLightbox
        assets={allAssets}
        activeAsset={activeAsset}
        onClose={() => setActiveAsset(null)}
        onChange={setActiveAsset}
      />
    </SiteShell>
  );
}
