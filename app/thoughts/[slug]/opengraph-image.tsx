export const runtime = "edge";
import { journal } from "@/content/site";
import { socialImage } from "@/lib/og";
export const alt = "Harsh Galathiya's journal: mobile design and React Native";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image({ params }: { params: { slug: string } }) {
  return socialImage(journal.find(post => post.slug === params.slug) || journal[0]);
}

