# Portfolio production audit — 18 December 2026

Production origin confirmed by the owner: https://app.harshgalathiya.workers.dev/

## Content and experience

- Removed the general “2 years in UI/UX” highlights from the hero, hiring facts, services, About introduction and journal title. The site explains the progression from UI/UX design to current React Native work.
- Added company experience on About, based on the supplied résumé: Globalia Soft LLP, MGPS LTD, freelance client work, QFONAPP LTD and the Felix-IT Systems internship, with dates and role descriptions.
- Kept selected projects separate from company/client experience. The showcase has three apps/games, including two React Native projects; it does not invent a client application count.
- Added résumé view and download links. Updated the website copy of the PDF's Portfolio hyperlink to the confirmed Cloudflare origin. Both pages render identically to the original; the original source file was not overwritten.
- All three published projects have case-study bodies and local visual assets. All six published articles have full bodies and related links.

## UI and behavior

- Kept shared fonts, palette, type hierarchy and layout grid across pages.
- The process section uses scroll-led illustrations for idea, design, build and release, with its redundant outer heading and footer removed.
- Fixed the footer's doubled horizontal padding and narrow-screen mascot layout. Its background reaches the viewport edges while content follows the shared grid.
- Removed the forced opening loader; navigation feedback only appears for slower transitions. Corrected route/hash jumps so an experience link lands below the fixed navigation, including direct mobile reloads.
- Improved image sizing, lazy loading, on-demand logo animation, reduced-motion behavior, mobile menu focus and gallery keyboard controls.
- Fixed App Icon Studio's incomplete export: it now creates an actual ZIP with the selected platform's PNGs, matching Expo config, README and manifest. Non-square artwork preserves its ratio for contain and cover. Invalid files, invalid background values and export/clipboard failures have visible feedback. Removed unsupported automatic validation and store-readiness claims.

## Production fixes

- Bundled journal article sources at build time. The first Worker smoke test exposed a 500 caused by runtime filesystem reads; that dependency is removed.
- Used the OpenNext preview command to populate the read-only static page cache before serving the production Worker.
- Set the confirmed origin in canonical URLs, sitemap, social images and identity data. The optional /llms.txt summary is generated from the same source data and domain.
- Included both game privacy policies in the SEO checks. Existing legal text was preserved.

## Verification

- Next.js production compilation, TypeScript and the Cloudflare Worker bundle completed successfully.
- Built-output SEO checks cover all 15 indexed content routes: metadata, H1/heading order, alt attributes, canonicals, social metadata, links/anchors, valid JSON-LD, complete content, sitemap and crawler policy.
- Local production HTTP smoke checks cover all 15 pages, every case-study image, the published résumé PDF, robots.txt, sitemap.xml, llms.txt, every social image route, the image endpoint, two permanent redirects and the custom 404.
- The downloaded résumé matched the published file. The updated PDF's Portfolio annotation points to the confirmed URL; both rendered page images match the original pixel for pixel.
- Downloaded the icon ZIP through the browser and verified its CRC integrity, filenames, Expo paths and all four PNG dimensions (1024 × 1024). Checked non-square contain/cover geometry and invalid-colour recovery.
- Visual checks include desktop and 320px/390px mobile About layouts, résumé controls, the experience anchor, landscape navigation and the wide footer. No horizontal overflow was found in checked layouts.

## Release commands

```powershell
npm run build:cloudflare
npx opennextjs-cloudflare preview --port 3001 --ip 127.0.0.1
# In another terminal, while preview is running:
npm run check:production
# Publish when ready:
npm run deploy:cloudflare
```

The preview and deploy commands populate the static cache; do not replace them with a bare Wrangler command. The configured domain is already the default. If setting NEXT_PUBLIC_SITE_URL in a hosting build environment, use the same confirmed origin.

## After publication

These changes are prepared locally; no deployment was performed. Recheck the live canonical, résumé, sitemap and crawler access after publishing, then submit the sitemap in Google Search Console. Field Core Web Vitals, indexing, rankings, backlinks and AI citations require observation on the deployed site.

[Google's SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), and [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) support useful, crawlable content and accurate claims. [OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots) distinguishes search crawling from model-training crawling. The application allows public search crawlers; live hosting/firewall behavior remains a deployment check. No ranking or AI citation guarantee is made.
