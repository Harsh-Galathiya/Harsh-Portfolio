import { notFound } from "next/navigation";
import { projectPages } from "@/content/discovery";
import { socialImage } from "@/lib/og";
export const alt = "Mobile app project by Harsh Galathiya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = projectPages.find(page => page.path === `/work/${slug}`);
  if (!page) notFound();
  return socialImage(page);
}
