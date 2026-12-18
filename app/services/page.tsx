import ServicesPageContent from "./ServicesPageContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd, ServicesJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.services);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.services.title.split(" | ")[0]} path={seo.services.path} /><ServicesJsonLd /><ServicesPageContent /></>; }
