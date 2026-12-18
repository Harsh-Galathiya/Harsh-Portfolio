# SEO and production checklist

Generated from content/site.ts. Regenerate with node scripts/write-seo-docs.cjs after editing central copy.

## Implemented

- 15 indexed content routes: seven main pages, two game privacy policies and six full articles.
- Unique titles, descriptions, self canonicals and social metadata. Person, WebSite, ProfilePage, service/project lists, article and breadcrumb structured data reflect the visible content.
- Complete case-study bodies and local gallery assets. Six published articles have full bodies, related links and article navigation.
- About includes company and client experience from the supplied résumé, plus PDF view and download links. General highlights use current work rather than years of experience.
- robots.txt permits public crawlers; sitemap.xml includes every indexed route. /llms.txt is generated from the same profile and project data, using the configured domain.
- /app-dev permanently redirects to /app-icon-studio; /privacy-policy permanently redirects to /gunfire-grid/privacy-policy. Missing pages use the custom 404.
- The contact form prepares a visitor-reviewed email draft. The website does not send mail; a direct email fallback is visible.
- App Icon Studio runs locally in the browser and exports PNG assets, Expo config and instructions in a real ZIP. Source decoding, invalid input, export and clipboard failures have visible feedback.
- npm run check:seo checks source metadata, asset completeness, article bodies, PDF availability and alt attributes. npm run build also checks built headings, links, anchors, canonicals, social tags, structured data, sitemap and removed/unfinished copy.

## Route metadata

| Route | Title | Title characters | Description characters |
| --- | --- | ---: | ---: |
| / | Harsh Galathiya | React Native Developer & UI/UX Designer | 57 | 148 |
| /work | Mobile App Case Studies | Harsh Galathiya | 41 | 156 |
| /about | React Native Developer | About Harsh Galathiya | 46 | 160 |
| /thoughts | UI/UX & React Native Journal | Harsh Galathiya | 46 | 153 |
| /contact | Contact a React Native Developer | Harsh Galathiya | 50 | 156 |
| /services | React Native & UI/UX Services | Harsh Galathiya | 47 | 154 |
| /app-icon-studio | App Icon Generator for iOS, Android & Expo | 42 | 158 |
| /gunfire-grid/privacy-policy | Gunfire Grid Privacy Policy | Harsh Galathiya | 45 | 133 |
| /summit-smash/privacy-policy | Summit Smash Privacy Policy | Harsh Galathiya | 45 | 146 |
| /thoughts/figma-to-react-native | Figma to React Native without losing the details | 48 | 142 |
| /thoughts/designing-for-thumbs | Designing for thumbs: a guide to mobile reach | 45 | 145 |
| /thoughts/react-native-animation | React Native animation with a clear purpose | 43 | 145 |
| /thoughts/tiny-mobile-design-system | Build a tiny mobile design system before screen one | 51 | 145 |
| /thoughts/design-experience-and-code | What UI/UX design brings to React Native | 40 | 148 |
| /thoughts/portfolio-case-study-story | Tell a mobile app story in a portfolio case study | 49 | 150 |

These character ranges are editorial checks, not a ranking formula. Search engines may choose a different snippet.

## Deployment checks

- Confirmed production origin: https://app.harshgalathiya.workers.dev. NEXT_PUBLIC_SITE_URL can override it at build time when moving to a custom domain. The website résumé Portfolio link points to this origin.
- Build using npm run build for Next.js, or npm run build:cloudflare for the configured Cloudflare Workers target. Run hosting preview checks before publishing.
- Confirm the live homepage, experience anchors, résumé PDF, images, contact email draft, redirects, custom 404, robots.txt and sitemap.xml.
- Submit the sitemap in Google Search Console, inspect important URLs, and measure deployed performance. Local checks cannot establish field Core Web Vitals or indexing.
- Preserve honest project status: Vocabwise remains in development. No store download counts, client project counts or business outcomes are invented.

## Search guidance

Follow [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), and [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Avoid hidden keyword blocks, link spam and unsupported claims. An llms.txt file is an optional summary, not a ranking guarantee.
