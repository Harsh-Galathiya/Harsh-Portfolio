import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, DM_Mono } from "next/font/google";
import { IdentityJsonLd } from "@/components/JsonLd";
import { profile, siteUrl, ui } from "@/content/site";
import "./globals.css";
import NavigationLoader from "@/components/NavigationLoader";
const sans = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-serif" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-mono" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: profile.name, template: `%s | ${profile.name}` }, authors: [{ name: profile.name, url: `${siteUrl}/about` }], creator: profile.name,
  description: profile.statement,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: { siteName: profile.name, type: "website", locale: "en_IN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: profile.role }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  icons: { icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48" }, { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" }, { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" }] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}><body className="bg-paper font-sans text-ink antialiased"><noscript><style>{`[data-reveal] { opacity: 1 !important; transform: none !important; }`}</style></noscript><a href="#main-content" className="skip-link">{ui.skip}</a><IdentityJsonLd /><NavigationLoader>{children}</NavigationLoader></body></html>;
}
