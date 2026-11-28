import AppIconStudioContent from "./AppIconStudioContent";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
export const metadata = pageMetadata(seo.studio);
export default function Page() { return <><BreadcrumbsJsonLd name={seo.studio.title.split(" | ")[0]} path={seo.studio.path} /><AppIconStudioContent /></>; }
