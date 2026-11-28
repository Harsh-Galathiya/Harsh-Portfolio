import ContactPageContent from "./ContactPageContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.contact);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.contact.title.split(" | ")[0]} path={seo.contact.path} /><ContactPageContent /></>; }
