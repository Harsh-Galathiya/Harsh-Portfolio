const fs = require('node:fs');
const ts = require('typescript');
const compiled = ts.transpileModule(fs.readFileSync('content/site.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const mod = { exports: {} };
new Function('exports', 'module', 'require', compiled)(mod.exports, mod, require);
const { seo, legalSeo, profile, pages, about, journal, cases, siteUrl } = mod.exports;
fs.mkdirSync('docs', { recursive: true });
const routes = [...Object.values(seo), ...legalSeo, ...journal.filter(post => post.published).map(post => ({ path: `/thoughts/${post.slug}`, title: post.title, description: post.description }))];
fs.writeFileSync('docs/seo-checklist.md', `# SEO and production checklist

Generated from content/site.ts. Regenerate with node scripts/write-seo-docs.cjs after editing central copy.

## Implemented

- ${routes.length} indexed content routes: seven main pages, two game privacy policies and six full articles.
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
${routes.map(page => `| ${page.path} | ${page.title} | ${page.title.length} | ${page.description.length} |`).join('\n')}

These character ranges are editorial checks, not a ranking formula. Search engines may choose a different snippet.

## Deployment checks

- Confirmed production origin: ${siteUrl}. NEXT_PUBLIC_SITE_URL can override it at build time when moving to a custom domain. The website résumé Portfolio link points to this origin.
- Build using npm run build for Next.js, or npm run build:cloudflare for the configured Cloudflare Workers target. Run hosting preview checks before publishing.
- Confirm the live homepage, experience anchors, résumé PDF, images, contact email draft, redirects, custom 404, robots.txt and sitemap.xml.
- Submit the sitemap in Google Search Console, inspect important URLs, and measure deployed performance. Local checks cannot establish field Core Web Vitals or indexing.
- Preserve honest project status: Vocabwise remains in development. No store download counts, client project counts or business outcomes are invented.

## Search guidance

Follow [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), and [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Avoid hidden keyword blocks, link spam and unsupported claims. An llms.txt file is an optional summary, not a ranking guarantee.
`);
fs.writeFileSync('docs/content-review.md', `# Published content review

Generated from the current central copy. Full article bodies are in content/posts/*.mdx; component-specific presentation copy also lives in app/ and components/.

## Profile

${profile.name} — ${profile.role}

${profile.about}

## Main pages

${Object.entries(seo).map(([key, page]) => `### ${page.path}\n\n${page.title}\n\n${page.description}\n\n${pages[key] ? `${pages[key].heading}\n\n${pages[key].body}` : ''}`).join('\n\n')}

## Experience

${about.experience.map(job => `### ${job.company}\n\n${job.role} · ${job.dates} · ${job.location}\n\n${job.summary}\n\n${job.highlights.map(point => '- ' + point).join('\n')}`).join('\n\n')}

Résumé: ${profile.resume}

## Selected projects

${cases.filter(project => project.published).map(project => `### ${project.title}\n\n${project.summary}\n\nStack: ${project.stack}\n\nStatus: ${project.timeline}\n\n${project.sections.map(section => `#### ${section.title}\n\n${section.body}`).join('\n\n')}`).join('\n\n')}

## Published journal

${journal.filter(post => post.published).map(post => `### ${post.title}\n\n${post.description}\n\nSource: content/posts/${post.slug}.mdx`).join('\n\n')}
`);
console.log('Current content review and SEO checklist written.');
