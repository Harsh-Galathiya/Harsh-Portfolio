import { notFound } from "next/navigation";
import Link from "next/link";
import { profile, services, siteUrl } from "@/content/site";
import { serviceGuides, servicePages } from "@/content/discovery";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, JsonLd } from "@/components/JsonLd";
import { Questions, RelatedContent } from "@/components/DiscoveryContent";
import SiteShell from "@/components/SiteShell";
import ClosingCTABand from "@/components/home/HomeCTA";
import styles from "../Services.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return services.map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = servicePages.find(page => page.path === `/services/${slug}`);
  if (!page) notFound();
  return pageMetadata(page);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find(service => service.slug === slug);
  if (!service) notFound();
  const guide = serviceGuides[service.slug];
  return <><BreadcrumbsJsonLd name={service.title} path={`/services/${slug}`} parent={{ name: "Services", path: "/services" }} /><JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${siteUrl}/services/${slug}#service`, name: service.title, description: guide.description, url: `${siteUrl}/services/${slug}`, provider: { "@id": `${siteUrl}/#person` } }} /><SiteShell>
    <section className={styles.hero}><div className={styles.inner}><p className="mono-label">Services / {profile.name}</p><h1>{service.title}</h1><p className={styles.lead}>{guide.intro}</p><div className={styles.heroLinks}><Link href="/contact" className={styles.primary}>Discuss {service.title.toLowerCase()} ↗</Link><Link href="/services">All services →</Link></div></div></section>
    <section className={styles.services} aria-labelledby="scope-title"><div className={styles.inner}><header className={styles.sectionHeader}><h2 id="scope-title">What we can work on.</h2></header><p className="max-w-3xl text-muted leading-relaxed">{service.description}</p><ul className="list-disc pl-6 mt-6 space-y-3">{service.highlights.map(item => <li key={item}>{item}</li>)}</ul><div className="grid md:grid-cols-3 gap-10 mt-12">{guide.sections.map(section => <section key={section.title}><h3 className="text-2xl font-medium">{section.title}</h3><p className="mt-4 text-muted leading-relaxed">{section.body}</p></section>)}</div></div></section>
    <RelatedContent serviceSlug={service.slug} /><Questions items={[{ question: guide.question, answer: guide.answer }, { question: "How do we agree cost and timing?", answer: "We discuss the screens, integrations, review points and responsibilities before agreeing a scope. Send your timing and budget constraints with the project details. This page does not promise a fixed price or delivery date." }]} /><ClosingCTABand />
  </SiteShell></>;
}
