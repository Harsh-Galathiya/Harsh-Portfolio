"use client";
import { labels } from "@/content/site";


import { about, cases, pages, profile, ui } from "@/content/site";
import { Highlight } from "@/components/Copy";
import SiteShell from "@/components/SiteShell";
import ClosingCTABand from "@/components/home/HomeCTA";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/Reveal";
import styles from "./About.module.css";

const storyChapters = about.chapters;

const principles = about.principles;

const toolbox = about.toolbox;

export default function AboutPageContent() {
  return (
    <SiteShell>
      {/* Hero */}
      <section aria-labelledby="aboutpagecontent-section-1" className="pt-36 md:pt-48 pb-20 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <p className="mono-label mb-4">{labels.AboutPageContentLabel1}</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <h1 id="aboutpagecontent-section-1"
                className="font-medium tracking-tightest text-ink"
                style={{
                  fontSize: "clamp(42px, 6vw, 84px)",
                  lineHeight: "1.0",
                  letterSpacing: "-0.035em",
                }}
              >{<Highlight text={pages.about.heading} />}</h1>
              <p className="text-[19px] md:text-[21px] text-[#5E5E58] mt-8 max-w-2xl leading-relaxed font-normal">{pages.about.body}</p>
            </div>

            {/* Illustrated profile */}
            <div className="lg:col-span-4 flex justify-center">
              <div
                className="w-full max-w-[320px] aspect-[4/5] rounded-[28px] p-8 flex flex-col justify-between hairline-border"
                style={{ background: "#DDE0FF" }}
              >
                <span className="mono-label text-xs text-[#2B35FF]">React Native × UI/UX</span>
                <Image src="/mascot.png" alt={about.photoAlt} width={240} height={240} className="w-full aspect-square rounded-full my-6" />
                <p className="font-mono text-xs text-[#5E5E58] text-center">{about.photoLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title" className={styles.experience}>
        <div className={styles.inner}>
          <header className={styles.experienceHeader}>
            <div><p className="mono-label">The experience behind the work</p><h2 id="experience-title"><Highlight text="From the first wireframe to *the working app.*" /></h2></div>
            <p>UI/UX design is where I started. React Native development is my focus today. Here’s the company and client work that connects the two.</p>
          </header>
          <ol className={styles.timeline}>
            {about.experience.map((job) => <li key={job.company} className={styles.timelineItem}>
              <div className={styles.period}><span className={styles.jobType}>{job.type}</span><p><time dateTime={job.start}>{job.dates.split(" — ")[0]}</time><span aria-hidden="true"> — </span><span className="sr-only"> to </span>{job.end ? <time dateTime={job.end}>{job.dates.split(" — ")[1]}</time> : "Present"}</p><span>{job.location}</span></div>
              <FadeUp className={styles.job}><h3>{job.role}</h3><p className={styles.company}>{job.company}</p><p className={styles.summary}>{job.summary}</p><ul>{job.highlights.map(point => <li key={point}>{point}</li>)}</ul></FadeUp>
            </li>)}
          </ol>
          <div className={styles.workContext}>
            <div><p className="mono-label">Selected apps & games</p><h3>{cases.filter(project => project.published).length} projects. Different challenges.</h3><p>Vocabwise and Summit Smash are React Native projects; Gunfire Grid is an Android game. Each case study explains its stack, my role and what was delivered.</p><Link href="/work">Explore the projects <span aria-hidden="true">↗</span></Link></div>
            <div><p className="mono-label">Company & client work</p><h3>Built around real requirements.</h3><p>Alongside the selected projects, my experience includes React Native feature delivery with clients and teams, plus freelance website and dashboard design. The roles above explain that work separately.</p></div>
          </div>
          <div id="resume" className={styles.resume}>
            <div><p className="mono-label">Keep the details</p><h3>My experience, in one place.</h3><p>The full résumé, ready to view or download as a PDF.</p></div>
            <div className={styles.resumeActions}><a className={styles.download} href={profile.resume} download="Harsh_Galathiya_React_Native.pdf">Download my résumé <span aria-hidden="true">↓</span></a><a className={styles.view} href={profile.resume} target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span><span className="sr-only"> (PDF, opens in a new tab)</span></a></div>
          </div>
        </div>
      </section>

      {/* My Story in 3 Chapters on Ink */}
      <section aria-labelledby="aboutpagecontent-section-2" className="py-24 md:py-32 px-6 md:px-12 text-white" style={{ background: "#121212" }}>
        <div className="mx-auto max-w-[1296px]">
          <div className="mb-16">
            <p className="mono-label-dark mb-3">{labels.AboutPageContentLabel2}</p>
            <h2 id="aboutpagecontent-section-2"
              className="font-medium tracking-tightest text-white"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={ui.aboutStory} light />}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {storyChapters.map((chap) => (
              <div
                key={chap.num}
                className="rounded-[28px] p-8 md:p-9"
                style={{ background: "#1A1A1A", border: "1px solid #3A3A37" }}
              >
                <span className="font-mono text-xs text-[#9AA0FF] block mb-4">{chap.num}</span>
                <h3 className="text-2xl font-medium tracking-tight text-white mb-4">{chap.title}</h3>
                <p className="text-[16px] text-[#A5A59E] leading-relaxed">{chap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Principles */}
      <section aria-labelledby="aboutpagecontent-section-3" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#F5F5F1" }}>
        <div className="mx-auto max-w-[1296px]">
          <div className="mb-16">
            <p className="mono-label mb-3">{labels.AboutPageContentLabel3}</p>
            <h2 id="aboutpagecontent-section-3"
              className="font-medium tracking-tightest text-ink"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={ui.aboutPrinciples} />}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((pr, i) => (
              <div key={pr.title} className="p-8 md:p-9 rounded-[28px] bg-white hairline-border">
                <span className="mono-label block text-xs mb-4">{labels.AboutPageContentLabel4}{i + 1}</span>
                <h3 className="text-2xl font-medium text-ink tracking-tight mb-4">{pr.title}</h3>
                <p className="text-[16px] text-[#5E5E58] leading-relaxed">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbox List */}
      <section aria-labelledby="aboutpagecontent-section-4" className="py-24 md:py-32 px-6 md:px-12 hairline-divider" style={{ background: "#FFFFFF" }}>
        <div className="mx-auto max-w-[1296px]">
          <div className="mb-16">
            <p className="mono-label mb-3">{labels.AboutPageContentLabel5}</p>
            <h2 id="aboutpagecontent-section-4"
              className="font-medium tracking-tightest text-ink"
              style={{
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
              }}
            >{<Highlight text={ui.toolbox} />}</h2>
          </div>

          <div className="space-y-8">
            {toolbox.map((grp) => (
              <div key={grp.category} className="hairline-divider pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4">
                  <h3 className="text-xl font-medium text-ink">{grp.category}</h3>
                </div>
                <div className="md:col-span-8 flex flex-wrap gap-2.5">
                  {grp.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full px-4 py-2 font-mono text-xs hairline-border bg-[#F5F5F1] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="aboutpagecontent-section-5" className="px-6 md:px-12 py-20 max-w-[1392px] mx-auto" data-mindset={about.working.mindset}><p className="mono-label mb-4">{about.working.eyebrow}</p><h2 id="aboutpagecontent-section-5" className="text-3xl md:text-5xl mb-6"><Highlight text={about.working.heading} /></h2><p className="max-w-2xl text-muted">{about.working.body}</p></section>
      {/* CTA Band */}
      <ClosingCTABand />
    </SiteShell>
  );
}

