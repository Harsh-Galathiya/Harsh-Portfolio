import { home } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";
import styles from "./HomeIntro.module.css";

const paths = [
  { label: "01 / I have an idea", mark: "✳", title: "Let’s find its shape.", body: "You know the problem. I help define the flow, design the experience, and build the app.", cta: "Tell me your idea ↗", href: "/contact" },
  { label: "02 / I have a design", mark: "⌘", title: "Let’s bring it to life.", body: "Bring your Figma. I turn the screens and interactions into a working React Native app.", cta: "Explore design to code ↗", href: "/services" },
  { label: "03 / I’m building a team", mark: "↗", title: "Let’s see the fit.", body: "Need a designer who understands the build? Explore my experience, skills, and approach.", cta: "View hiring quick facts ↗", href: "#hiring" },
];
export default function WhichStory() {
  return <section id="choose-your-path" aria-labelledby="homeabout-section-1" className={styles.paths}>
    <div className={styles.inner}>
      <header className={styles.pathHeader}><div><p className="mono-label">{home.stories.eyebrow}</p><h2 id="homeabout-section-1"><Highlight text="Where do *we start?*" /></h2></div><p>An idea, a Figma file, or a place on your team. There’s a way to start from each.</p></header>
      <div className={styles.pathGrid}>{paths.map(path => <Link key={path.label} href={path.href} className={styles.path}><div className={styles.pathTop}><span>{path.label}</span><span aria-hidden="true">{path.mark}</span></div><h3>{path.title}</h3><p>{path.body}</p><span className={styles.pathCta}>{path.cta}</span></Link>)}</div>
    </div>
  </section>;
}
