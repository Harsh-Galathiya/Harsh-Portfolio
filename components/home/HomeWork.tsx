import Link from "next/link";
import Image from "next/image";
import { cases, home } from "@/content/site";
import { Highlight } from "@/components/Copy";
import styles from "./HomeWork.module.css";

const teasers = [
  { title: "A little practice. A bigger vocabulary.", summary: "Making English vocabulary feel approachable, one useful word at a time.", craft: "Product UX / UI design / React Native", shortName: "Vocabwise" },
  { title: "Read the grid. Find your move.", summary: "A tactical puzzle game built around clear choices and clever escapes.", craft: "Game UI/UX / Android development", shortName: "Gunfire Grid" },
  { title: "Small screen. Big fight energy.", summary: "An offline arcade fighter with a bold identity and a quick way into the action.", craft: "Visual identity / Game UI/UX / React Native", shortName: "Summit Smash" },
];
export default function SelectedWork() {
  return <section id="selected-work" aria-labelledby="homework-section-1" className={styles.section}>
    <div className={styles.inner}>
      <header className={styles.header}><div><p className="mono-label">{home.work.eyebrow}</p><h2 id="homework-section-1"><Highlight text="Less talk. *More making.*" /></h2></div><Link href="/work">Explore all projects <span aria-hidden="true">↗</span></Link></header>
      <div className={styles.grid}>{cases.map((project,index) => <article key={project.id} className={`${styles.project} ${index === 0 ? styles.featured : ''}`}>
        <Link href={`/work#${project.id}`} className={styles.projectLink} aria-label={`Explore ${project.title}: ${teasers[index].title}`}>
          <div className={styles.visual} style={{ background: project.panelBg }}>
            <div className={styles.visualMeta}><span>SELECTED / 0{index + 1}</span><span>{project.category}</span></div>
            {index === 0 ? <div className={styles.screenComposition}><span className={styles.wordmark}>Words worth<br /><em>remembering.</em></span><div className={styles.screenBack}><Image src={project.gallery![0].src} alt={project.gallery![0].alt} width={240} height={520} sizes="(max-width: 767px) 150px, 210px" /></div><div className={styles.screenFront}><Image src={project.gallery![2].src} alt={project.gallery![2].alt} width={240} height={520} sizes="(max-width: 767px) 160px, 220px" /></div><span className={styles.visualStar} aria-hidden="true">✳</span></div> : <div className={styles.bannerComposition}>{project.banner && <Image src={project.banner.src} alt={project.banner.alt} width={1024} height={500} sizes="(max-width: 767px) 90vw, 45vw" />}</div>}
            <span className={styles.viewCircle} aria-hidden="true">↗</span>
          </div>
          <div className={styles.info}>
            <div className={styles.projectName}>{project.icon && <Image src={project.icon.src} alt="" width={34} height={34} />}<span>{teasers[index].shortName}</span></div>
            <h3>{teasers[index].title}</h3><p>{teasers[index].summary}</p><div className={styles.projectFoot}><span>{teasers[index].craft}</span><span className={styles.caseCta}>View project ↗</span></div>
          </div>
        </Link>
      </article>)}</div>
      <p className={styles.footnote}>A few highlights here. The thinking, details, and full stories are inside each project.</p>
    </div>
  </section>;
}
