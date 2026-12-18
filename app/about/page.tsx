import AboutPageContent from "./AboutPageContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, ProfilePageJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.about);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.about.title.split(" | ")[0]} path={seo.about.path} /><ProfilePageJsonLd /><AboutPageContent /></>; }
