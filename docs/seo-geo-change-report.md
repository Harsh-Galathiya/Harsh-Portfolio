# SEO and GEO implementation report

Production origin remains **https://app.harshgalathiya.workers.dev**. Changes are implemented locally and have not been deployed. No custom domain, paid service, new package dependency, or design-system change was introduced.

## Inspection and scope

Before editing, inspected the central content records, homepage, work/service/article templates, actual app assets, metadata helper, root layout, JSON-LD components, robots, sitemap, llms.txt, existing checks and Cloudflare configuration. Presented the proposed changes in chat before implementation.

Preserved the existing canonical convention, robots policy, sitemap endpoint, Person, WebSite, ProfilePage, BreadcrumbList and BlogPosting implementations. Extended their existing helpers rather than installing another SEO system. Existing work anchors and both privacy-policy URLs remain valid. Existing project timelines and results were retained; no new release, achievement, rating, download, testimonial or price claims were added.

The live homepage responded HTTP 200 in a direct HTTPS check. The web reader could not access it. All validation of the new routes below refers to the local production build and Cloudflare Worker preview; the new routes are not yet live.

## Published routes

| Route | Content |
| --- | --- |
| `/work/vocabwise` | VocabWise learning flow, role, build notes, existing screenshots and reflections |
| `/work/gun-fire-grid` | Gun Fire Grid: Shooting Puzzle, existing Android case study and assets, supplied Google Play link |
| `/work/summit-smash` | Summit Smash: Leader Fight, offline game case study and existing key art |
| `/services/mobile-ui-ux-design` | User flows, Figma states, prototypes, review and developer handoff |
| `/services/react-native-development` | Scope, Expo/React Native components, platform constraints and handoff responsibilities |
| `/services/figma-to-react-native` | Design review, component mapping, real-content states and device UI review |

All six routes use static generation, unique metadata, self-referencing canonicals, indexing enabled, breadcrumbs and branded social images. Unknown project/service slugs return 404. The existing work page retains all three complete cases and its anchors.

## File-level changes

Paths below are relative to the repository root. Bracketed route segments denote real Next.js dynamic route folders.

| File | Change |
| --- | --- |
| `content/site.ts` | Stable service/project slugs, requested app display names, professional homepage heading, verified Gun Fire Grid store URL, references to lossless copies of existing artwork |
| `content/discovery.ts` | Publication/metadata registry; three distinct service guides; client/recruiter questions; project/service/article relationships |
| `app/work/[slug]/page.tsx` | Three statically generated app pages; existing case-study component and content reused; SoftwareApplication and breadcrumbs |
| `app/work/[slug]/opengraph-image.tsx` | Project social images using the existing branded image helper |
| `app/work/WorkPageContent.tsx` | Reusable single-project mode, detail links and contextual-content slot; existing gallery/lightbox retained |
| `app/services/[slug]/page.tsx` | Three service landing pages using existing Services CSS, shell and CTA; scoped guidance, Q&A, links and Service schema |
| `app/services/[slug]/opengraph-image.tsx` | Service social images using the existing helper |
| `app/services/ServicesPageContent.tsx` | Service titles link to dedicated routes; visible client/recruiter Q&A |
| `components/DiscoveryContent.tsx` | Semantic Q&A (`dl`), related project/service/article links and personal attribution using existing styles |
| `components/Hero.tsx` | H1 becomes “React Native developer. UI/UX designer.”; existing hero layout and styles retained |
| `components/home/HomeWork.tsx` | Project cards link directly to individual pages; removed accessible-name override that excluded visible card text |
| `components/home/HomeServices.tsx` | Capability titles link to individual service pages |
| `components/CaseMedia.tsx` | Removed accessible-name overrides from gallery buttons that already have visible names; interaction and visual treatment retained |
| `components/JsonLd.tsx` | Added SoftwareApplication helper; project/service list items reference detail URLs; optional parent breadcrumb; linked Person to About and removed incorrect employer-as-alumni relationships |
| `components/Reveal.tsx` | Added a data attribute for the no-JavaScript visibility fallback; animation settings retained |
| `app/layout.tsx` | Search Console verification from environment; author profile URL; noscript fallback for reveal content |
| `app/thoughts/[slug]/page.tsx` | Linked author attribution and contextual links to a relevant service/project; existing BlogPosting schema retained |
| `app/sitemap.ts` | Uses the shared publication registry; existing real article dates retained; no fabricated modification dates |
| `app/llms.txt/route.ts` | Dedicated project URLs and service descriptions/URLs from actual site records |
| `lib/seo.ts` | Public-page export now uses the shared registry; existing canonical/social metadata helper retained |
| `.env.example` | Documents optional `GOOGLE_SITE_VERIFICATION` token and build-time setup |
| `public/google5cb43e9e1fc8e2ee.html` | Follow-up: unchanged downloaded ownership file exposed at the website root after deployment |
| `wrangler.jsonc` | Follow-up: preserve exact static `.html` asset URLs for Google verification; Next.js retains application routing |
| `docs/search-console-setup.md` | Follow-up: preferred HTML-file verification, deployment, sitemap and indexing steps |
| `scripts/check-seo.ts` | Extended existing source/rendered checks to all 21 pages, route relationships, app/service/identity schema, supported claims and sitemap equality |
| `scripts/check-production.cjs` | Extended existing HTTP checks to all 21 pages, new social images, sitemap membership and unknown project/service slugs |
| `scripts/optimize-project-images.cjs` | Reproducible lossless conversion of three PNG assets; asserts decoded pixel equality and smaller output |
| `public/apps/vocabwise/icon.webp` | Lossless copy: 56,640 → 11,056 bytes |
| `public/apps/gunfire-grid/icon.webp` | Lossless copy: 47,595 → 28,114 bytes |
| `public/apps/gunfire-grid/feature-banner.webp` | Lossless copy: 99,632 → 33,840 bytes |
| `docs/seo-browser-audit.json` | Browser layout/interaction checks and automated accessibility/SEO results |
| `docs/seo-performance-audit.json` | Throttled local Worker performance observations and resource measurements |
| `docs/seo-mobile-home.png` | Mobile homepage capture |
| `docs/seo-mobile-gun-fire-grid.png` | Mobile project-page capture |
| `docs/seo-mobile-react-native-development.png` | Mobile service-page capture |
| `docs/seo-geo-change-report.md` | This report, limitations and manual setup |

Follow-up: the existing downloaded `google5cb43e9e1fc8e2ee.html` file is now copied byte-for-byte into `public/google5cb43e9e1fc8e2ee.html` for HTML-file verification. The original is preserved. The live URL returned 404 before deployment; see `search-console-setup.md` for the preferred verification steps. The HTTP checker now validates public Google verification files as well.

## Publication and sitemap behavior

`content/discovery.ts` derives published URLs from the existing SEO records, legal records, published projects, services and dated published articles. The same records feed static route generation and validation. Adding a project with `published: true` and a unique slug, adding a service with its guide, or publishing a dated article includes its route in the sitemap on the next build. Draft projects/articles are excluded. This deployment is static: changes require a rebuild/deploy.

For a completely new page type, add its public metadata to the central `seo` records (or extend the publication registry). Arbitrary filesystem pages are not assumed to be publishable: redirects, tools' internal endpoints, drafts, OG images and error pages must stay out of the sitemap. New guide relationships are checked for missing/unpublished targets.

## Schema and factual limits

SoftwareApplication includes the visible app name/description, app URL, category, creator identity, actual icon/screenshots and Android platform where the existing project record states it. Gun Fire Grid includes the exact supplied Google Play install URL. VocabWise has no invented app-store URL or shipping platform. There are no fabricated ratings, reviews, prices, install counts or release dates.

JSON parsing and property/identity/publication assertions pass locally. External Schema.org validation and Google's Rich Results Test remain post-deployment steps. SoftwareApplication markup alone does not establish rich-result eligibility; Google's software-app requirements include additional evidence such as reviews/ratings and offers. Those are intentionally omitted when unsupported. See [Google's software-app documentation](https://developers.google.com/search/docs/appearance/structured-data/software-app) and [Schema.org SoftwareApplication](https://schema.org/SoftwareApplication).

Q&A is visible page content, not a promise of FAQ rich results. llms.txt remains a supplemental factual summary; it does not guarantee inclusion or attribution in AI answers.

## Validation

- `npx tsc --noEmit`: passed.
- `npm run build:cloudflare`: passed, including the Next.js production build, TypeScript, static generation, rendered SEO checks and Worker packaging.
- `node scripts/run-seo.cjs --rendered`: passed for **21 published content pages**. Checks exact titles/descriptions/canonicals, H1 count and heading order, alt attributes, social metadata, valid JSON-LD, existing entity/article schema, new app/service schema, crawlable case-study content, internal links/anchors and sitemap membership.
- `npm run check:production`: passed against a local Next.js production server.
- `npm run check:production -- http://127.0.0.1:3002`: passed against the Cloudflare Worker preview. Covers all published HTML, actual project assets, résumé byte equality, robots/sitemap/llms.txt, all social images, image endpoint, existing 308 redirects and 404s.
- Search Console layout metadata evaluated with the variable absent and with a fixture token: both passed. No fixture token was added to a deployment artifact.
- Browser: 27 layout checks across nine routes at 320px, 390px and 1440px; no horizontal overflow, missing alt attributes or duplicate main landmarks. Gallery Enter/Escape/focus restoration, mobile menu Escape, reduced-motion marquee and service-content visibility with JavaScript disabled passed. No uncaught browser exceptions.
- Final mobile Lighthouse checks on home, Gun Fire Grid, React Native services and Contact: SEO 100 and best practices 100 on each; accessibility 96, 96, 97 and 100 respectively. The only remaining automated finding is the existing closing-CTA contrast issue described below.
- Image conversion: three smaller WebP files with identical decoded RGBA pixels; **130,857 bytes saved**, originals retained.
- The OpenNext tool emitted its existing Windows compatibility warning. Packaging and actual local Worker smoke checks nevertheless passed; a Linux/WSL build remains an option if platform-specific failures occur later.

## Mobile performance and image delivery

See the JSON performance artifact for exact measurements and conditions. Measurements are local lab observations, one cold navigation each, with a 390 × 844 viewport, 4× CPU slowdown, 150 ms latency, 1.6 Mbps download and 750 Kbps upload. They are not production field data or an INP measurement.

| Route | Observed LCP | CLS | Blocking time from observed long tasks |
| --- | ---: | ---: | ---: |
| Home | 1.99 s | 0 | 1.12 s |
| Gun Fire Grid project | 1.52 s | 0 | 0.66 s |
| React Native service | 1.53 s | 0 | 0.63 s |

Homepage LCP and main-thread work merit a production follow-up. An earlier local run observed 2.84 s homepage LCP, illustrating sample variability; this is not evidence of a measured production improvement. Shared animation and process-scene behavior was preserved as requested. The long-task total is an observation over the sample window, not Lighthouse TBT or field INP.

The cached DevTools Lighthouse integration does not collect meaningful FCP/LCP performance audits; its apparent performance score is discarded in the browser artifact. Separate PerformanceObserver measurements above are the performance evidence.

The current free Worker image endpoint returns source bytes rather than resizing (a 640px request for the original 1024px Gun Fire Grid PNG returned the same original PNG). The new lossless assets reduce transferred source bytes without relying on paid image transformations. Existing lazy loading, dimensions, responsive `sizes` hints and on-demand full-screen originals are retained. Responsive markup does not establish actual edge resizing in this setup. Build-time resized derivatives would be a possible later improvement; no paid service is needed.

## Accessibility audit — web, WCAG 2.1 AA target

### Critical

No critical barriers observed in the checked states. This is a scoped review, not certification of every interaction or assistive technology.

### Major

- **Existing closing-CTA eyebrow contrast:** `text-white/70` on `#2B35FF` produces approximately 4.04:1 for 12px text; normal text needs 4.5:1. Fix would be a higher text opacity or another approved existing palette value. Left unchanged to respect the explicit instruction to preserve visual styling. **WCAG 1.4.3 (AA).**
- **Fixed accessible-name mismatch:** homepage project cards and gallery buttons had `aria-label` overrides that excluded visible text. Native visible content now supplies their accessible names, with no visual change. **WCAG 2.5.3 (A).**

### Minor / follow-up

- Full-page captures can contain blank below-fold lazy-image/scroll-animation regions until those areas enter the viewport; inspect interactively when reviewing animation states. This is not evidence of missing HTML content.
- Perform an NVDA or VoiceOver read-through after deployment, including contact error messages and App Icon Studio's export flow. Automated scores do not establish complete screen-reader usability.

### Passed / reviewed

- Color/contrast: automated mobile checks; remaining CTA finding above.
- Typography/structure: semantic headings, one H1, no heading skips, existing type system and 320px reflow retained.
- Forms: existing external labels, autocomplete, adjacent errors, `aria-invalid`/`aria-describedby` and first-error focus retained; no new form introduced.
- Navigation: skip link, main landmark, visible focus styles, mobile-menu keyboard dismissal and gallery focus restoration reviewed/tested.
- Images/motion: alt attributes, source assets, lazy loading and dimensions checked; reduced-motion behavior retained and tested. No new audio/video/autoplay added.
- Lists/data: Q&A uses `dl`/`dt`/`dd`; related resources and service scope use lists; no new layout table added.

Overall WCAG AA status: **not fully conformant in the audited states because of the existing CTA contrast issue**; a small approved text-opacity adjustment would resolve the observed remaining automated failure. Manual assistive-technology testing remains necessary.

## Manual configuration and release

**Preferred method for your downloaded HTML file:** follow [Search Console setup](search-console-setup.md). Deploy the copied public file, open its live URL, and click Verify using the HTML-file method. No `GOOGLE_SITE_VERIFICATION` variable is needed for that method. The instructions below describe the optional HTML-tag alternative and the remaining release checks.

1. In Google Search Console, add a **URL-prefix property** for `https://app.harshgalathiya.workers.dev/`. A domain property is unnecessary for this free Cloudflare subdomain.
2. Select HTML-tag verification. Copy only the `content` token into `GOOGLE_SITE_VERIFICATION` in the local/build environment, using `.env.example` as the reference. Do not paste the entire meta tag or use the verification HTML filename as the token. Because the pages are statically generated, a Worker runtime variable added after the build does not update their HTML.
3. Rebuild with the token available: `npm run build:cloudflare`. Use `npx opennextjs-cloudflare preview --port 3002 --ip 127.0.0.1` and the production smoke command above to validate the resulting artifact. `node scripts/run-seo.cjs --rendered` also checks the tag when the same environment variable is available.
4. Deploy the reviewed artifact using the existing `npm run deploy:cloudflare` command. No deployment was performed in this task.
5. View the live page source and confirm `google-site-verification`, then click Verify in Search Console. Keep the token configured for future builds.
6. Submit `https://app.harshgalathiya.workers.dev/sitemap.xml`. Inspect the homepage and six new routes, confirm fetched HTML and request indexing. Search engines decide indexing independently.
7. Run `npm run check:production -- https://app.harshgalathiya.workers.dev`, Schema.org Validator, Google Rich Results Test and mobile PageSpeed Insights after deployment. Review actual Search Console indexing/Core Web Vitals as data becomes available.
8. If accepting a visual accessibility adjustment later, increase the closing-CTA eyebrow opacity and repeat the accessibility audit. Review homepage main-thread work with the existing animation constraints in mind.

Optional asset maintenance: `node scripts/optimize-project-images.cjs` regenerates the three lossless files after editing their PNG originals. The checked-in optimized files require no runtime image service.
