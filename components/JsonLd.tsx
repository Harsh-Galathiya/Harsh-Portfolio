import { profile, siteUrl } from "@/content/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export function BreadcrumbsJsonLd({ name, path }: { name: string; path: string }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
  ] }} />;
}
export function IdentityJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [
    { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, jobTitle: "UI/UX Designer and React Native Developer", url: siteUrl, sameAs: profile.socials.map(s => s.href), knowsAbout: ["UI/UX design", "Figma", "React Native", "Expo", "Mobile app design"] },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: profile.name, url: siteUrl, inLanguage: "en", publisher: { "@id": `${siteUrl}/#person` } },
  ] }} />;
}
