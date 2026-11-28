import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/Marquee";
import WhichStory from "@/components/home/HomeAbout";
import FourChapters from "@/components/home/HomeStatement";
import SelectedWork from "@/components/home/HomeWork";
import WhatIDoAndHiring from "@/components/home/HomeServices";
import JournalTeaser from "@/components/home/HomeThoughts";
import ClosingCTABand from "@/components/home/HomeCTA";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/content/site";
export const metadata = pageMetadata(seo.home);
export default function Home() { return <SiteShell><Hero /><MarqueeBanner /><WhichStory /><FourChapters /><SelectedWork /><WhatIDoAndHiring /><JournalTeaser /><ClosingCTABand /></SiteShell>; }
