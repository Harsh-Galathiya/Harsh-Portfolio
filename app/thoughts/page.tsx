import ThoughtsPageContent from "./ThoughtsPageContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.journal);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.journal.title.split(" | ")[0]} path={seo.journal.path} /><ThoughtsPageContent /></>; }
