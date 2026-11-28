export const runtime = "edge";
import { socialImage } from "@/lib/og";
import { seo } from "@/content/site";
export const alt = seo.contact.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() { return socialImage(seo.contact); }

