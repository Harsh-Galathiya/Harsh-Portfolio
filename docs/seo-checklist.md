# SEO and content checklist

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
| / | Harsh Galathiya | UI/UX Designer & React Native Developer | 57 | 153 | UI/UX designer and React Native developer |
| /work | Mobile App Case Studies | Harsh Galathiya | 41 | 151 | mobile app case studies |
| /about | UI/UX Designer in Gujarat | About Harsh Galathiya | 49 | 152 | UI/UX designer in Gujarat |
| /thoughts | UI/UX & React Native Journal | Harsh Galathiya | 46 | 152 | UI/UX and React Native |
| /contact | Contact a React Native Developer | Harsh Galathiya | 50 | 156 | React Native developer |
| /services | React Native & UI/UX Services | Harsh Galathiya | 47 | 154 | React Native development services |
| /app-icon-studio | App Icon Generator for iOS, Android & Expo | 42 | 158 | app icon generator |

| Editorial preview | Title chars | Description chars | Target phrase |
| --- | ---: | ---: | --- |
| /thoughts/figma-to-react-native | 48 | 158 | Figma to React Native |
| /thoughts/designing-for-thumbs | 45 | 150 | mobile thumb reach |
| /thoughts/react-native-animation | 43 | 157 | React Native animation |
| /thoughts/tiny-mobile-design-system | 51 | 149 | mobile design system |
| /thoughts/design-experience-and-code | 44 | 155 | UI/UX design and React Native |
| /thoughts/portfolio-case-study-story | 49 | 154 | mobile app case study |

These character ranges are editorial checks, not a Google ranking formula. Search engines may choose a different title or snippet.

## Internal-link map

- Global navigation and footer → Work, Services, About, Journal, App icons, Contact.
- Home → Work templates; hiring facts at /#hiring; Services; About; Contact; first three editorial previews.
- Work → anchored project templates and Contact.
- About → Contact. Services → Contact. Journal → all six previews and Contact.
- /thoughts/figma-to-react-native → /thoughts/tiny-mobile-design-system, /thoughts/react-native-animation; /services; /contact.
- /thoughts/designing-for-thumbs → /thoughts/tiny-mobile-design-system, /thoughts/portfolio-case-study-story; /services; /contact.
- /thoughts/react-native-animation → /thoughts/figma-to-react-native, /thoughts/tiny-mobile-design-system; /services; /contact.
- /thoughts/tiny-mobile-design-system → /thoughts/figma-to-react-native, /thoughts/design-experience-and-code; /services; /contact.
- /thoughts/design-experience-and-code → /thoughts/figma-to-react-native, /thoughts/portfolio-case-study-story; /about; /contact.
- /thoughts/portfolio-case-study-story → /thoughts/design-experience-and-code, /thoughts/designing-for-thumbs; /work; /contact.

## Confirm before deployment

- [ ] Set NEXT_PUBLIC_SITE_URL to the real production origin. The pre-existing https://harshgalathiya.dev is a fallback, not verified ownership. .env.example shows the setting.
- [ ] Confirm uiharshgalathiya@gmail.com, the supplied LinkedIn/GitHub/Behance profiles, Gujarat location and Monday–Friday, 9:00 AM–6:00 PM IST.
- [ ] Fill in availability and preferred start date. No immediate-availability or reply-time promises are published.
- [ ] Replace all three case-study templates with verified projects: name, problem, role, timeline, tools, process, build notes, results/evidence and reflection. Add only working store/demo/repository links. Keep published=false until the details are complete.
- [ ] Add an approved portrait and descriptive alt text. The About page currently labels the portrait gap honestly.
- [ ] Turn journal briefs into useful full articles, add examples and verify technical advice against current official documentation. The preview renderer currently renders a brief only; implement full article bodies before enabling published=true. Add real datePublished and measured reading time, then enable indexing and BlogPosting metadata.
- [ ] Keep MDX briefs in sync with the central journal records when editing the plan. The MDX files are authoring deliverables, not an installed MDX publishing engine.
- [ ] Deploy these changes, verify canonical URLs/social previews on the live domain, and submit /sitemap.xml to Google Search Console. Track qualified inquiries alongside impressions and organic clicks.
- [ ] Review at least one complete search reporting period before drawing conclusions about traffic changes. No analytics or cookie notice was added.

## Verification completed

- Production build and TypeScript validation passed. Automated source and rendered SEO checks passed for all 13 content pages, including unique IDs and heading order.
- Desktop hero reviewed in Chrome. Phone viewport at 390px checked for text reflow and document overflow. Empty contact submission displayed all three specific validation errors and focused the name field; no email was sent.
- Eight social image routes tested over HTTP returned 200 with PNG images at 1200 × 630. Missing-page response returned 404.
- Final redirect /app-dev returned 308 to /app-icon-studio. Sitemap returned 200 with seven public URLs. Journal previews returned noindex, follow.

## Remaining bracketed content

- [Availability and preferred start date]
- [App name 1]
- [One sentence explaining who the app helps and what it helps them do.]
- [Your role and responsibilities]
- [Project timeline]
- [Tools used on this project]
- [Verified result and evidence]
- [Who needed help, what got in their way, and the research or context behind the problem.]
- [The flows explored, design decisions made, and why they suited the people using the app.]
- [Architecture, components, platform constraints and testing actually used on this project.]
- [Verified outcome, measurement period and evidence. If unmeasured, describe only what was delivered.]
- [An honest trade-off, what you learned, and what you would change next time.]
- [App name 2]
- [App name 3]
- [Harsh Galathiya portrait: describe the approved photo]
- [Reading time after editing]

The project placeholders recur in each of the three templates. Editorial briefs also contain [Draft section to write and verify.]. No unverified testimonials, client names, downloads, app ratings or measured improvements are used as proof.

## UX copy and honesty review

Critical copy issues fixed: fake case-study proof and testimonials; a newsletter confirmation with no subscription service; an email action labelled as sending. The contact action is now “Open email draft” and explains that sending takes place in the visitor's email app. Email protocol handlers cannot be detected reliably, so the fallback remains visible.

Major issues fixed: unsupported experience arithmetic, guaranteed store approval, promised delivery windows and reply times; generic social profile links; unclear navigation naming. Use “Journal” consistently and keep its established /thoughts URL.

Trust review: the original intent behind sample claims is unknown; they are treated as misleading sample content, not proof of deliberate deception. There are no paid defaults, pressure tactics, invented urgency or opt-in data collection in the revised portfolio flow.

The existing interactive app-icon tool keeps its functional UI. Its metadata is updated; it processes user-supplied image previews in the browser. Decorative footer artwork uses next/image. Draft content remains clearly labelled.
