import { notFound } from "next/navigation";
import { cases } from "@/content/site";
import { projectPages } from "@/content/discovery";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, SoftwareApplicationJsonLd } from "@/components/JsonLd";
import { RelatedContent } from "@/components/DiscoveryContent";
import WorkPageContent from "../WorkPageContent";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return cases.filter(project => project.published).map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = projectPages.find(page => page.path === `/work/${slug}`);
  if (!page) notFound();
  return pageMetadata(page);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = cases.find(project => project.published && project.slug === slug);
  if (!project) notFound();
  return <><BreadcrumbsJsonLd name={project.title} path={`/work/${slug}`} parent={{ name: "Work", path: "/work" }} /><SoftwareApplicationJsonLd project={project} /><WorkPageContent projectId={project.id}><RelatedContent projectSlug={slug} /></WorkPageContent></>;
}
