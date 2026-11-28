import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { Highlight } from "@/components/Copy";
import { ui } from "@/content/site";
export default function NotFound() {
  return <SiteShell><section className="pt-40 pb-28 px-6 md:px-12 max-w-[1296px] mx-auto"><p className="mono-label mb-6">{ui.notFound.eyebrow}</p><h1 className="text-5xl md:text-7xl max-w-3xl"><Highlight text={ui.notFound.heading} /></h1><p className="text-muted my-8 max-w-xl">{ui.notFound.body}</p><div className="flex gap-6 flex-wrap"><Link className="text-accent underline" href="/">{ui.notFound.home}</Link><Link className="text-accent underline" href="/work">{ui.notFound.work}</Link></div></section></SiteShell>;
}
