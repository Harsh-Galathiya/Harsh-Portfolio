import { journal } from "@/content/site";
import { Highlight } from "@/components/Copy";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import ClosingCTABand from "@/components/home/HomeCTA";
import styles from "./Journal.module.css";
const posts = journal.filter(post => post.published);
export default function ThoughtsPageContent() {
  const featured = posts[0];
  return <SiteShell>
    <section className={styles.journalHero} aria-labelledby="journal-title"><div className={styles.inner}><p className="mono-label">Journal / Notes from the craft</p><h1 id="journal-title"><Highlight text="Thinking through *the details.*" /></h1><p>Practical articles on mobile UX, Figma to React Native, and the choices that make an app clearer to use and easier to build.</p></div></section>
    <section className={styles.featuredSection} aria-labelledby="featured-title"><div className={styles.inner}><Link className={styles.featured} href={`/thoughts/${featured.slug}`}><div><span className={styles.lightLabel}>FEATURED / {featured.readingTime}</span><h2 id="featured-title">{featured.title}</h2><p>{featured.description}</p><span className={styles.featuredCta}>Read the article ↗</span></div><div className={styles.featuredArt} aria-hidden="true"><div className={styles.artDesign}><span>THE DESIGN</span><p>A clear<br /><em>next step.</em></p><i /><i /><b>Continue →</b></div><span className={styles.artArrow}>↗</span><div className={styles.artCode}><span>THE IMPLEMENTATION</span><code>&lt;Screen&gt;<br />&nbsp; &lt;Header /&gt;<br />&nbsp; &lt;Button /&gt;<br />&lt;/Screen&gt;</code></div></div></Link></div></section>
    <section aria-labelledby="all-articles-title" className={styles.allArticles}><div className={styles.inner}><header className={styles.listHeader}><h2 id="all-articles-title">All articles</h2><p>{posts.length} perspectives on design & code</p></header><div>{posts.map((post,index) => <Link className={styles.postRow} key={post.slug} href={`/thoughts/${post.slug}`}><span className={styles.postNum}>0{index+1}</span><div><span className={styles.category}>{post.category}</span><h3>{post.title}</h3><p>{post.description}</p></div><span className={styles.postTime}>{post.readingTime}<b aria-hidden="true">↗</b></span></Link>)}</div></div></section>
    <ClosingCTABand />
  </SiteShell>;
}
