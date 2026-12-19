"use client";
import { services } from "@/content/site";
import { Highlight } from "@/components/Copy";
import SiteShell from "@/components/SiteShell";
import ClosingCTABand from "@/components/home/HomeCTA";
import { FadeUp } from "@/components/Reveal";
import Link from "next/link";
import styles from "./Services.module.css";
import { Questions } from "@/components/DiscoveryContent";

const serviceDetails = [
  { for: "You have an idea or an experience that needs improving.", outcome: "A clear, reviewable Figma design ready for development.", input: "Your audience, the problem, and any existing screens.", mark: "✳" },
  { for: "You need an app built for iOS and Android.", outcome: "A working React Native app with reusable components.", input: "The agreed scope, designs, and required integrations.", mark: "⌘" },
  { for: "You already have Figma and need a developer who understands design.", outcome: "Your design translated into connected, working screens.", input: "Your Figma file, assets, and interaction notes.", mark: "↗" },
];
const process = [
  ["01", "Define the right problem", "Agree on the audience, main journey, and useful first version."],
  ["02", "Design or review the flow", "Create the UI, or review your Figma for states, hierarchy, and behaviour."],
  ["03", "Build and review together", "Turn the design into components, connect data, and test on devices."],
  ["04", "Launch and learn", "Check the app, prepare release assets, and plan feedback, ASO, and web SEO where agreed."],
];
export default function ServicesPageContent() {
  return <SiteShell>
    <section aria-labelledby="services-title" className={styles.hero}><div className={styles.inner}><p className="mono-label">Services / Design & development</p><h1 id="services-title"><Highlight text="From your first idea to a *working app.*" /></h1><p className={styles.lead}>UI/UX design, React Native development, or the bridge between them. Start with the support your product or team needs.</p><div className={styles.heroLinks}><Link href="/contact" className={styles.primary}>Discuss your project ↗</Link><a href="#services-list">Find the right service ↓</a></div></div></section>
    <section id="services-list" aria-labelledby="services-list-title" className={styles.services}><div className={styles.inner}><header className={styles.sectionHeader}><p className="mono-label">01 / How I can help</p><h2 id="services-list-title"><Highlight text="Start where *you are.*" /></h2></header>
      <div className={styles.serviceList}>{services.map((service,index) => <FadeUp key={service.num} delay={0} className={styles.service}><div className={styles.serviceIntro}><span className={styles.number}>{service.num}</span><h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3><p>{serviceDetails[index].for}</p><span className={styles.mark} aria-hidden="true">{serviceDetails[index].mark}</span></div><div className={styles.serviceBody}><p>{service.description}</p><ul>{service.highlights.map(item => <li key={item}><span aria-hidden="true">↳</span>{item}</li>)}</ul><div className={styles.outcome}><span>WHAT YOU LEAVE WITH</span><p>{serviceDetails[index].outcome}</p></div><p className={styles.input}><strong>A useful starting point:</strong> {serviceDetails[index].input}</p><Link href="/contact" className={styles.textLink}>Discuss {service.title.toLowerCase()} ↗</Link></div></FadeUp>)}</div>
    </div></section>
    <section aria-labelledby="services-process-title" className={styles.process}><div className={styles.inner}><header className={styles.sectionHeader}><p className="mono-label-dark">02 / Working together</p><h2 id="services-process-title"><Highlight text="Clear steps. *Shared decisions.*" light /></h2><p>For clients: visible progress. For teams: clear ownership. For hiring managers: a view of how I connect design and development.</p></header><div className={styles.processGrid}>{process.map(([num,title,body]) => <div key={num}><span>{num}</span><h3>{title}</h3><p>{body}</p></div>)}</div><div className={styles.agreement}><p>Before we begin, we agree on deliverables, review points, responsibilities, and timing. Testing, store submission, and integrations are scoped around your app.</p><Link href="/#how-i-work">Explore the full process ↗</Link></div></div></section>
    <section className={styles.team} aria-labelledby="services-team-title"><div className={styles.inner}><p className="mono-label">For hiring teams</p><h2 id="services-team-title"><Highlight text="A developer with *design in mind.*" /></h2><p>I work in React Native development with a background in UI/UX design for mobile apps, websites and dashboards. Explore the projects and company experience to see my roles and decisions, then share the responsibilities your team needs covered.</p><div className={styles.heroLinks}><Link href="/work" className={styles.primary}>Review the work ↗</Link><Link href="/about#experience">See my experience →</Link></div></div></section>
    <Questions /><ClosingCTABand />
  </SiteShell>;
}
