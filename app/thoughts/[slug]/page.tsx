import { notFound } from "next/navigation";
import Link from "next/link";
import { journal, profile, siteUrl, ui } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, JsonLd } from "@/components/JsonLd";
import SiteShell from "@/components/SiteShell";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return journal.map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = journal.find(item => item.slug === slug);
  if (!post) return {};
  const meta = pageMetadata({ path: `/thoughts/${post.slug}`, title: post.title, description: post.description }, post.published);
  return { ...meta, openGraph: { ...meta.openGraph, type: post.published ? "article" as const : "website" as const, ...(post.published && post.datePublished ? { publishedTime: post.datePublished, authors: [profile.name] } : {}) } };
}
export default async function JournalPreview({ params }: Props) {
  const { slug } = await params;
  const post = journal.find(item => item.slug === slug);
  if (!post) notFound();
  return <><BreadcrumbsJsonLd name={post.title} path={`/thoughts/${post.slug}`} />{post.published && post.datePublished && <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.datePublished, author: { "@type": "Person", name: profile.name, url: siteUrl }, image: `${siteUrl}/thoughts/${post.slug}/opengraph-image` }} />}<SiteShell><article data-mindset={post.mindset} className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
    <p className="mono-label mb-6">{post.category} · {ui.planned}</p><h1 className="text-4xl md:text-6xl tracking-tight leading-tight">{post.title}</h1><p className="my-8 text-muted">{ui.draftPost}</p><h2 className="text-2xl mb-4">{ui.openingLabel}</h2><p className="leading-relaxed">{post.opening}</p>
    <h2 className="text-2xl mt-12 mb-6">{ui.outlineLabel}</h2><ol className="list-decimal pl-6 space-y-3">{post.outline.map(item => <li key={item}>{item}</li>)}</ol>
    <h2 className="text-2xl mt-12 mb-6">{ui.relatedTopics}</h2><ul className="space-y-4">{post.related.map(slug => { const related = journal.find(item => item.slug === slug)!; return <li key={slug}><Link className="text-accent underline" href={`/thoughts/${slug}`}>{related.title}</Link></li>; })}</ul><div className="flex flex-wrap gap-6 mt-10"><Link className="text-accent underline" href={post.service}>{post.service === "/work" ? ui.notFound.work : post.service === "/about" ? ui.readStory : ui.servicesLink}</Link><Link className="text-accent underline" href="/contact">{ui.journalCta}</Link></div>
  </article></SiteShell></>;
}
