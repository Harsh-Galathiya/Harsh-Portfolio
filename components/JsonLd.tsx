import { about, cases, profile, services, siteUrl } from "@/content/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ProfilePageJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${siteUrl}/about#page`, url: `${siteUrl}/about`, name: `About ${profile.name}`, mainEntity: { "@id": `${siteUrl}/#person` }, isPartOf: { "@id": `${siteUrl}/#website` }, inLanguage: "en-IN" }} />;
}

export function ServicesJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "React Native development and UI/UX design services", url: `${siteUrl}/services`, itemListElement: services.map((service,index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Service", name: service.title, description: service.description, provider: { "@id": `${siteUrl}/#person` }, url: `${siteUrl}/services` } })) }} />;
}

export function ProjectsJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Mobile app and game case studies", url: `${siteUrl}/work`, itemListElement: cases.filter(project => project.published).map((project,index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "CreativeWork", name: project.title, description: project.summary, url: `${siteUrl}/work#${project.id}`, creator: { "@id": `${siteUrl}/#person` }, ...(project.banner ? { image: `${siteUrl}${project.banner.src}` } : {}) } })) }} />;
}
export function BreadcrumbsJsonLd({ name, path }: { name: string; path: string }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
  ] }} />;
}
export function IdentityJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      worksFor: { "@type": "Organization", name: profile.currentCompany },
      alumniOf: about.experience.filter(job => job.type === "Employment").map(job => ({ "@type": "Organization", name: job.company })),
      description: profile.statement,
      url: siteUrl,
      email: profile.email,
      homeLocation: {
        "@type": "Place",
        name: profile.location,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
      },
      sameAs: profile.socials.map(s => s.href),
      knowsAbout: [
        "UI/UX design",
        "Figma",
        "React Native",
        "Expo",
        "TypeScript",
        "Android",
        "Mobile app design",
        "Game UI/UX",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: profile.name,
      url: siteUrl,
      description: profile.tagline,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ] }} />;
}
