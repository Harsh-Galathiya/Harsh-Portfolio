const fs = require('fs');
const ts = require('typescript');
const compiled = ts.transpileModule(fs.readFileSync('content/site.ts','utf8'), { compilerOptions:{ module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020 } }).outputText;
const mod = {exports:{}}; new Function('exports','module','require',compiled)(mod.exports,mod,require);
const { seo, profile, home, pages, stories, chapters, services, cases, about, journal, contact, footer, ui } = mod.exports;
fs.mkdirSync('docs',{recursive:true});
const lengths = Object.values(seo).map(p=>`| ${p.path} | ${p.title} | ${p.title.length} | ${p.description.length} | ${p.keyword} |`).join('\n');
const journalLengths = journal.map(p=>`| /thoughts/${p.slug} | ${p.title.length} | ${p.description.length} | ${p.keyword} |`).join('\n');
function strings(value) { return typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []; }
const placeholders = [...new Set(strings(mod.exports).flatMap(value => [...value.matchAll(/\[[^\[\]]+\]/g)].map(m=>m[0])))];
fs.writeFileSync('docs/seo-checklist.md', `# SEO and content checklist

The current work follows the supplied brief and [Google's people-first SEO guidance](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Search visibility depends on indexing, useful original content, competition and links; copy changes alone do not establish a traffic forecast.

## Implemented

- Central typed copy: content/site.ts, including designer/developer mindset tags. data/content.ts retains compatibility exports.
- Unique titles and descriptions, self canonicals, Open Graph and Twitter metadata for all seven public pages and six editorial previews.
- Route-specific 1200 × 630 social images, existing mascot favicon and Apple touch icon.
- Person and WebSite JSON-LD; BreadcrumbList on inner pages. CreativeWork and BlogPosting are gated off for unverified templates and unfinished articles.
- sitemap.xml lists the seven public routes. Draft article previews are noindex, follow and excluded. /app-dev permanently redirects to /app-icon-studio.
- One rendered h1 per page, logical heading order, a skip link, focus states, labelled form fields, specific validation, honest email-draft feedback and direct-email fallback.
- Build checks validate metadata lengths, rendered headings, image alt attributes, canonical and social tags. Run npm run check:seo or npm run build.
- Six MDX editorial briefs in content/posts: keyword, intent, 80–100 word opening, six outline headings, two related topics and one relevant page link. No invented publication dates or reading times.

## Titles, lengths and keyword map

| Route | Title | Title chars | Description chars | Primary phrase |
| --- | --- | ---: | ---: | --- |
${lengths}

| Editorial preview | Title chars | Description chars | Target phrase |
| --- | ---: | ---: | --- |
${journalLengths}

These character ranges are editorial checks, not a Google ranking formula. Search engines may choose a different title or snippet.

## Internal-link map

- Global navigation and footer → Work, Services, About, Journal, App icons, Contact.
- Home → Work templates; hiring facts at /#hiring; Services; About; Contact; first three editorial previews.
- Work → anchored project templates and Contact.
- About → Contact. Services → Contact. Journal → all six previews and Contact.
${journal.map(p=>`- /thoughts/${p.slug} → ${p.related.map(s=>'/thoughts/'+s).join(', ')}; ${p.service}; /contact.`).join('\n')}

## Confirm before deployment

- [ ] Set NEXT_PUBLIC_SITE_URL to the real production origin. The pre-existing https://harshgalathiya.dev is a fallback, not verified ownership. .env.example shows the setting.
- [ ] Confirm ${profile.email}, the supplied LinkedIn/GitHub/Behance profiles, Gujarat location and ${profile.hours}.
- [ ] Fill in availability and preferred start date. No immediate-availability or reply-time promises are published.
- [ ] Replace all three case-study templates with verified projects: name, problem, role, timeline, tools, process, build notes, results/evidence and reflection. Add only working store/demo/repository links. Keep published=false until the details are complete.
- [ ] Add an approved portrait and descriptive alt text. The About page currently labels the portrait gap honestly.
- [ ] Turn journal briefs into useful full articles, add examples and verify technical advice against current official documentation. The preview renderer currently renders a brief only; implement full article bodies before enabling published=true. Add real datePublished and measured reading time, then enable indexing and BlogPosting metadata.
- [ ] Keep MDX briefs in sync with the central journal records when editing the plan. The MDX files are authoring deliverables, not an installed MDX publishing engine.
- [ ] Deploy these changes, verify canonical URLs/social previews on the live domain, and submit /sitemap.xml to Google Search Console. Track qualified inquiries alongside impressions and organic clicks.
- [ ] Review at least one complete search reporting period before drawing conclusions about traffic changes. No analytics or cookie notice was added.

## Remaining bracketed content

${placeholders.map(x=>'- '+x).join('\n')}

The project placeholders recur in each of the three templates. Editorial briefs also contain [Draft section to write and verify.]. No unverified testimonials, client names, downloads, app ratings or measured improvements are used as proof.

## UX copy and honesty review

Critical copy issues fixed: fake case-study proof and testimonials; a newsletter confirmation with no subscription service; an email action labelled as sending. The contact action is now “Open email draft” and explains that sending takes place in the visitor's email app. Email protocol handlers cannot be detected reliably, so the fallback remains visible.

Major issues fixed: unsupported experience arithmetic, guaranteed store approval, promised delivery windows and reply times; generic social profile links; unclear navigation naming. Use “Journal” consistently and keep its established /thoughts URL.

Trust review: the original intent behind sample claims is unknown; they are treated as misleading sample content, not proof of deliberate deception. There are no paid defaults, pressure tactics, invented urgency or opt-in data collection in the revised portfolio flow.

The existing interactive app-icon tool keeps its functional UI. Its metadata is updated; it processes user-supplied image previews in the browser. Decorative footer artwork uses next/image. Draft content remains clearly labelled.
`);
fs.writeFileSync('docs/content-review.md', `# Page copy and metadata review

Central source: content/site.ts. Asterisks mark the italic highlight. The existing page layout and section order are retained.

${Object.entries(seo).map(([key,p])=>`## ${key} — ${p.path}\n\nTitle: ${p.title}\n\nDescription: ${p.description}\n\n${key==='home' ? `${home.hero.heading}\n\n${home.heroLead} ${home.heroHighlight} ${home.heroEnd}\n\n${home.hero.body}` : pages[key] ? `${pages[key].heading}\n\n${pages[key].body}` : 'Browser app-icon tool: existing functional copy retained.'}`).join('\n\n')}

## Home sections

${Object.entries(home).filter(([,v])=>v&&typeof v==='object').map(([key,v])=>`### ${key}\n\n${v.eyebrow}\n\n${v.heading}\n\n${v.body}\n\n${v.cta ? `CTA: ${v.cta.label} → ${v.cta.href}` : ''}`).join('\n\n')}

## Audience paths

${stories.map(s=>`### ${s.mono}\n\n${s.headline}\n\n${s.desc}\n\n${s.linkText} → ${s.href}`).join('\n\n')}

## Workflow

${chapters.map(c=>`### ${c.num}: ${c.title}\n\n${c.subtitle}\n\n${c.body}`).join('\n\n')}

## Services

${services.map(s=>`### ${s.title}\n\n${s.desc}\n\n${s.description}\n\n${s.highlights.map(h=>'- '+h).join('\n')}`).join('\n\n')}

## About chapters and principles

${[...about.chapters,...about.principles].map(s=>`### ${s.title}\n\n${s.desc}`).join('\n\n')}

${about.working.heading}\n\n${about.working.body}

## Contact feedback

${contact.helper}\n\nAction: ${contact.button}\n\nDraft feedback: ${contact.success}\n\nFailure: ${contact.errors.failed}\n\nValidation: ${Object.values(contact.errors).slice(0,3).join(' ')}

## Footer

${footer.heading}\n\n${footer.body}\n\n${footer.lines.map(s=>'- '+s).join('\n')}\n\n${footer.closing}

## Journal editorial plan

${journal.map(p=>`### ${p.title}\n\n${p.description}\n\n${p.opening}\n\n${p.outline.map(h=>'- '+h).join('\n')}`).join('\n\n')}
`);
fs.writeFileSync('.env.example', '# Set this to the verified production origin before deploying.\nNEXT_PUBLIC_SITE_URL=https://harshgalathiya.dev\n');
console.log('Content review and SEO checklist written.');
