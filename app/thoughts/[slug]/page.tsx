import { notFound } from "next/navigation";
import Link from "next/link";
import { Fragment } from "react";
import { journal, profile, siteUrl } from "@/content/site";
import { getJournalContent } from "@/lib/journal-content";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, JsonLd } from "@/components/JsonLd";
import SiteShell from "@/components/SiteShell";
import styles from "../Journal.module.css";
import { cases, services } from "@/content/site";
import { serviceGuides } from "@/content/discovery";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return journal.filter(post => post.published).map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = journal.find(item => item.slug === slug && item.published);
  if (!post) return {};
  const meta = pageMetadata({ path: `/thoughts/${post.slug}`, title: post.title, description: post.description });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" as const, publishedTime: post.datePublished!, authors: [profile.name] } };
}
function InlineText({ text }: { text: string }) {
  const pieces = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return <>{pieces.map((part,index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    return link[2].startsWith("/") ? <Link key={index} href={link[2]}>{link[1]}</Link> : <a key={index} href={link[2]}>{link[1]}</a>;
  })}</>;
}
export default async function JournalArticle({ params }: Props) {
  const { slug } = await params;
  const post = journal.find(item => item.slug === slug && item.published);
  if (!post) notFound();
  const { blocks, headings, wordCount } = getJournalContent(slug);
  const related = post.related.map(slug => journal.find(item => item.slug === slug && item.published)).filter(item => item !== undefined);
  const relatedService = services.find(service => serviceGuides[service.slug].articles.includes(post.slug));
  const relatedProject = cases.find(project => project.published && (!relatedService || serviceGuides[relatedService.slug].projects.includes(project.slug)));
  return <><BreadcrumbsJsonLd name={post.title} path={`/thoughts/${post.slug}`} /><JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.datePublished, dateModified: post.datePublished, author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, url: `${siteUrl}/about` }, publisher: { "@id": `${siteUrl}/#person` }, mainEntityOfPage: `${siteUrl}/thoughts/${post.slug}`, image: `${siteUrl}/thoughts/${post.slug}/opengraph-image`, wordCount, inLanguage: "en-IN" }} /><SiteShell>
    <article className={styles.article}>
      <header className={styles.articleHeader}><Link href="/thoughts" className={styles.back}>← All articles</Link><p className="mono-label">{post.category} / {post.readingTime}</p><h1>{post.title}</h1><div className={styles.byline}><Link href="/about" rel="author">{profile.name}</Link><span>{profile.role}</span><time dateTime={post.datePublished!}>17 December 2026</time></div></header>
      <div className={styles.readingLayout}><aside className={styles.contents}><details open><summary>In this article</summary><nav aria-label="Article contents">{headings.map(heading => <a key={heading.id} href={`#${heading.id}`}>{heading.text}</a>)}</nav></details></aside><div className={styles.prose}>{blocks.map((block,index) => block.type === "heading" ? <h2 key={block.id} id={block.id}>{block.text}</h2> : block.type === "list" ? <ul key={index}>{block.items.map(item => <li key={item}><InlineText text={item} /></li>)}</ul> : <p key={index}><InlineText text={block.text} /></p>)}<div className={styles.authorNote}><span aria-hidden="true">✳</span><div><p>Written by Harsh Galathiya</p><p>Thoughts from the space between interface design and mobile development.</p><Link href={relatedService ? `/services/${relatedService.slug}` : post.service}>{post.service === "/work" ? "Explore the projects" : post.service === "/about" ? "More about my approach" : "Explore the related service"} ↗</Link>{relatedProject && <p><Link href={`/work/${relatedProject.slug}`}>Project notes: {relatedProject.title} ↗</Link></p>}</div></div></div></div>
    </article>
    <section className={styles.related} aria-labelledby="related-title"><div className={styles.inner}><p className="mono-label">Keep reading</p><h2 id="related-title">Another perspective.</h2><div className={styles.relatedGrid}>{related.map(item => <Link key={item.slug} href={`/thoughts/${item.slug}`}><span>{item.category} / {item.readingTime}</span><h3>{item.title}</h3><span className={styles.readLink}>Read article ↗</span></Link>)}</div></div></section>
  </SiteShell></>;
}
