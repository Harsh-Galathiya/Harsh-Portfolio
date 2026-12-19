import type { Metadata } from "next";
import { profile, siteUrl } from "@/content/site";
import { publishedPages } from "@/content/discovery";

export type SeoPage = { path: string; title: string; description: string; keyword?: string };
export function pageMetadata(page: SeoPage, published = true): Metadata {
  const url = `${siteUrl}${page.path === "/" ? "" : page.path}`;
  const image = `${siteUrl}${page.path === "/" || page.path.endsWith("/privacy-policy") ? "" : page.path}/opengraph-image`;
  return {
    title: { absolute: page.title }, description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, siteName: profile.name, locale: "en_IN", type: "website", images: [{ url: image, width: 1200, height: 630, alt: page.title }] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
    robots: { index: published, follow: true },
  };
}
export const publicPages = publishedPages;
