import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { publishedPages } from "@/content/discovery";

export default function sitemap(): MetadataRoute.Sitemap {
  return publishedPages.map(page => ({ url: `${siteUrl}${page.path === "/" ? "" : page.path}`, ...(page.lastModified ? { lastModified: page.lastModified } : {}) }));
}
