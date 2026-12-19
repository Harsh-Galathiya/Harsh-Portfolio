import { cases, profile, services, siteUrl, type CaseStudy } from "@/content/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ProfilePageJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${siteUrl}/about#page`, url: `${siteUrl}/about`, name: `About ${profile.name}`, mainEntity: { "@id": `${siteUrl}/#person` }, isPartOf: { "@id": `${siteUrl}/#website` }, inLanguage: "en-IN" }} />;
}

export function ServicesJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "React Native development and UI/UX design services", url: `${siteUrl}/services`, itemListElement: services.map((service,index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Service", name: service.title, description: service.description, provider: { "@id": `${siteUrl}/#person` }, url: `${siteUrl}/services/${service.slug}` } })) }} />;
}

export function ProjectsJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Mobile app and game case studies", url: `${siteUrl}/work`, itemListElement: cases.filter(project => project.published).map((project,index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "CreativeWork", name: project.title, description: project.summary, url: `${siteUrl}/work/${project.slug}`, creator: { "@id": `${siteUrl}/#person` }, ...(project.banner ? { image: `${siteUrl}${project.banner.src}` } : {}) } })) }} />;
}
export function SoftwareApplicationJsonLd({ project }: { project: CaseStudy }) {
  const store = project.links.find(link => link.href?.startsWith("https://play.google.com/"));
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", "@id": `${siteUrl}/work/${project.slug}#app`, name: project.title, description: project.summary, url: `${siteUrl}/work/${project.slug}`, applicationCategory: project.slug === "vocabwise" ? "EducationalApplication" : "GameApplication", ...(project.stack.includes("Android") ? { operatingSystem: "Android" } : {}), creator: { "@id": `${siteUrl}/#person` }, ...(project.icon ? { image: `${siteUrl}${project.icon.src}` } : {}), ...(project.gallery?.length ? { screenshot: project.gallery.map(asset => `${siteUrl}${asset.src}`) } : {}), ...(store ? { installUrl: store.href, sameAs: store.href } : {}) }} />;
}

export function BreadcrumbsJsonLd({ name, path, parent }: { name: string; path: string; parent?: { name: string; path: string } }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.name, item: `${siteUrl}${parent.path}` }] : []),
    { "@type": "ListItem", position: parent ? 3 : 2, name, item: `${siteUrl}${path}` },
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
      mainEntityOfPage: { "@id": `${siteUrl}/about#page` },
      subjectOf: { "@id": `${siteUrl}/about#page` },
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
