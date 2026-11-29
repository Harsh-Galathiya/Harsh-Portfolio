import type { MetadataRoute } from "next";
import { seo, siteUrl, journal } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(seo).map(page => ({ url: `${siteUrl}${page.path === "/" ? "" : page.path}` })),
    { url: `${siteUrl}/gunfire-grid/privacy-policy` },
    { url: `${siteUrl}/summit-smash/privacy-policy` },
    ...journal.filter(post => post.published && post.datePublished).map(post => ({ url: `${siteUrl}/thoughts/${post.slug}`, lastModified: post.datePublished! })),
  ];
}
