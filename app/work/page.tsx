import WorkPageContent from "./WorkPageContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, ProjectsJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.work);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.work.title.split(" | ")[0]} path={seo.work.path} /><ProjectsJsonLd /><WorkPageContent /></>; }
