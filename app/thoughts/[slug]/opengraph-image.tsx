import { journal } from "@/content/site";
import { socialImage } from "@/lib/og";
export const alt = "Harsh Galathiya's journal: mobile design and React Native";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return socialImage(journal.find(post => post.slug === slug) || journal[0]);
}

