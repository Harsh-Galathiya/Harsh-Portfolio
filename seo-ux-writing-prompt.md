# IDE Prompt: Full UX Writing + SEO Content for Harsh Galathiya's Portfolio

Copy everything below the line into your IDE assistant (Cursor, Claude Code, Copilot Chat, etc.), with the project open.

---

## ROLE

You are a senior UX writer, SEO strategist and Next.js engineer. Rewrite and implement **all** copy and SEO metadata for my portfolio website. The copy must be creative and human, and also search-friendly.

## PROJECT CONTEXT

- **Owner:** Harsh Galathiya, UI/UX designer (2 years of experience) and React Native developer.
- **Stack:** Next.js (App Router) + NativeWind/Tailwind. Use the Next.js Metadata API.
- **Pages:** Home, Work, About, Journal (blog), Contact, plus a shared Footer. Also add a custom 404 page.
- **Design personality:** minimalist, editorial, storytelling in chapters, "branding designer" feel with an app-developer identity. Big headlines with one italic serif highlight word.
- **Brand slogan:** "Make something *different.*"
- **Mascot:** an illustrated face with glasses, mole, moustache and goatee. It "talks" in the footer speech bubble.

## AUDIENCES (write for all three, in this order of priority)

1. **Clients and startup founders:** want an app built end to end. They care about outcomes, speed and trust.
2. **Company owners and decision makers:** want someone who owns the result. They care about reliability and communication.
3. **HR and hiring managers:** scan fast. They want role, experience, toolkit and availability within 10 seconds.

## VOICE AND TONE

- Warm, confident, plain English. Short sentences. No jargon without a reason.
- A little playful (the mascot, the footer), never silly. Never arrogant.
- Active voice. Say "I design and build", not "solutions are delivered".
- Every sentence should earn its place. Cut filler like "passionate", "cutting-edge", "world-class", "synergy".
- **Never invent facts.** No fake clients, numbers, awards, testimonials or years beyond what I've told you. Anything unknown stays as a clear placeholder like `[App name]` or `[Metric]`. Only these facts are true: UI/UX designer with 2 years of experience, React Native developer, uses Figma, React Native and Expo.

## THE TWO MINDSETS

The site speaks in two complementary voices. Label each content block in code (comment or field `mindset: "developer" | "designer"`) so I can see the balance.

**Designer mindset** (empathy, story, craft):
- Starts from people and context: who is using this, where, and what is in their way.
- Talks about feel, clarity, hierarchy, motion, accessibility, storytelling.
- Verbs: observe, sketch, shape, simplify, polish, tell.
- Used in: hero, "Which story are you in?", About story chapters, case-study problem and design sections, Journal UX posts, footer slogan.

**Developer mindset** (precision, reliability, shipping):
- Talks about architecture, performance, maintainability, testing, release.
- Concrete and verifiable: "60fps animations", "one codebase for iOS and Android", "typed components", but only claim what is true for a given project, otherwise leave a `[metric]` placeholder.
- Verbs: build, ship, profile, refactor, test, release.
- Used in: "How I work" chapters 03 and 04, services (React Native development, design-to-code handoff), case-study stack and result sections, Journal engineering posts, the fine print.

Rule of thumb: every major section should contain **both**: a designer sentence that explains why, and a developer sentence that proves how. The hero leads designer; the proof sections lead developer.

## SEO STRATEGY

**Primary keywords** (use naturally, never stuff):
- React Native developer
- UI/UX designer
- mobile app designer and developer
- design to React Native

**Secondary / long-tail** (use in Work, About, Journal):
- Figma to React Native
- cross-platform mobile app development (iOS and Android)
- mobile app UI design
- freelance React Native developer `[only if true]`
- `[City/Country]` + React Native developer `[fill in my location]`

**Rules:**
- Exactly **one `<h1>` per page**, containing the page's main keyword in natural language.
- Logical heading order (h1 → h2 → h3), no skipped levels.
- Put the primary keyword in the first 100 words of each page.
- Meaningful link text ("See my React Native case studies", never "click here").
- Keep paragraphs short and scannable.
- Write for humans first. If a keyword makes a sentence worse, drop the keyword.

## METADATA TO IMPLEMENT (Next.js Metadata API)

For **every page**, create `generateMetadata` / `metadata` with:
- `title` (aim ≤ 60 characters)
- `description` (aim 140 to 160 characters, includes a soft call to action)
- `alternates.canonical`
- `openGraph`: title, description, url, siteName, type (`website`, `article` for posts), locale, and an image (1200×630)
- `twitter`: `summary_large_image`, title, description, image
- `robots` (index, follow for public pages)

Draft starting points (verify lengths with a script, then improve):

| Page | Title | Description |
| --- | --- | --- |
| Home | Harsh Galathiya \| UI/UX Designer & React Native Developer | I'm Harsh Galathiya, a UI/UX designer and React Native developer. I design apps people remember, then build them for iOS and Android. |
| Work | Mobile App Case Studies \| Harsh Galathiya | Case studies of mobile apps designed in Figma and built in React Native: the problem, my role, the stack and the result. |
| About | About Harsh Galathiya \| A Designer Who Builds Apps | Two years in UI/UX design, then React Native. Read the story of how I work between design and engineering so nothing gets lost in translation. |
| Journal | Journal: Notes on UI/UX & React Native \| Harsh Galathiya | Short writing on mobile app design, Figma to React Native handoff, animation and building a design system. |
| Contact | Contact \| Hire a UI/UX Designer & React Native Developer | Have an app idea or an open role? Tell me what you're building. I read every message and reply within `[24 hours]`. |

Also create:
- `app/sitemap.ts` (all pages and blog posts) and `app/robots.ts` (allow all, link the sitemap).
- A reusable `<JsonLd>` component and these structured-data blocks:
  - **Person** (name, jobTitle "UI/UX Designer and React Native Developer", url, sameAs `[LinkedIn, GitHub, Behance]`, knowsAbout)
  - **WebSite** (name, url)
  - **BreadcrumbList** on inner pages
  - **CreativeWork** for each case study
  - **BlogPosting** for each journal post (headline, datePublished, author, description, image)
- `app/icon.svg` + `app/apple-icon.png` + `favicon.ico` wired to my mascot logo, and a dynamic `opengraph-image` per page.
- All images through `next/image` with meaningful `alt` text (describe the content, don't stuff keywords). Decorative images get `alt=""`.
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<article>`, `<footer>`.

## CONTENT TO WRITE, PAGE BY PAGE

Put all copy in one typed content file (`content/site.ts`) that components import, so I can edit copy in one place. Keep the existing section structure from the design. For each section output: `eyebrow`, `heading` (with the italic highlight word marked, e.g. `*different*`), `body`, `cta` label and href, and `mindset`.

### Home
1. **Hero:** H1 with the main keywords woven into a human line. Keep the idea "I design apps people *remember*, then build them to feel right." Add a one-sentence intro naming my two roles and 2 years of UI/UX. CTAs: "See selected work" and "Hiring? Quick facts".
2. **"Which story are you in?":** three cards for client, hiring, company owner. Each: a label, a one-line headline, two lines of support text, a link. Keep them outcome-focused.
3. **"One app. Four chapters.":** the idea, the design, the build, the release. Two sentences per chapter, alternating designer and developer mindset (designer, designer, developer, developer). Add a mono tag line per chapter (e.g. "Research · Flows").
4. **Selected work preview:** 3 case teasers with `[placeholders]`.
5. **What I do:** 3 services, each with a one-line benefit and one-line proof.
6. **For hiring teams:** quick-facts table (roles, experience, toolkit, availability, location) with placeholders where unknown. Make it HR-scannable.
7. **Journal teaser:** 3 post titles.
8. **Closing CTA:** playful, invites a first chapter.

### Work
- H1 + intro (designer voice).
- A **case-study template** used for every project, with these fields: title, one-line summary, role, timeline `[placeholder]`, stack, **Problem** (designer), **Process and decisions** (designer), **Build notes** (developer: architecture, performance, tricky parts), **Result** `[metric]`, **What I'd do differently** (honest, builds trust), links (store, demo, repo).
- Write 3 sample case studies with placeholders only. Do not invent apps or numbers.

### About
- H1 and intro. A 3-chapter origin story (Design first → Then the code → Now, both) in first person.
- Three principles (designer) and a toolbox section (developer). Add a short "How I work with clients" block (communication, check-ins, handoff) in developer-meets-designer voice.
- Photo `alt` text template.

### Journal (blog)
- Intro paragraph and a featured-post slot.
- Write **SEO briefs** for these 6 posts: slug, SEO title (≤ 60 chars), meta description (≤ 160), target keyword, search intent, H2 outline (5 to 7 headings), and a strong opening paragraph (80 to 100 words) for each:
  1. From Figma to React Native without losing the details (developer + designer)
  2. Designing for thumbs: a small guide to mobile reach (designer)
  3. Animations in React Native that feel native, not tacked on (developer)
  4. Building a tiny design system before the first screen (both)
  5. What two years of interface work taught me about code (designer to developer)
  6. How I tell an app's story in a portfolio case study (designer)
- Add `reading time`, `category`, `datePublished` fields and an internal-link plan (each post links to 2 other posts and 1 service or case study).

### Contact
- H1, a warm intro, and form labels, placeholders and helper text.
- **Microcopy:** field-level validation errors (specific and kind), a success message, a failure message with a fallback email, and a loading state on the button.
- Topic dropdown options (Starting a project, Hiring for a role, Collaboration, Just saying hi).

### Footer
- Keep the slogan "Make something *different.*" and the sub-line.
- Mascot speech-bubble lines (4 to 6 short, charming, never rude), tap-to-cycle.
- Sitemap rows with a short hint each (e.g. Work: "Apps I've designed and built").
- Status chip, "Back to chapter one ↑", and the closing line "You made it to the end. That deserves a hello."

### Global microcopy
- Navigation labels and the "Hire me" button.
- 404 page (playful, with a way home) and a generic error page.
- Loading and empty states. `aria-label`s for icon-only buttons.
- Skip-to-content link and focus-visible styles.
- Cookie or analytics note **only if** analytics are added (keep it short and honest).

## UX WRITING RULES

- Buttons say what happens: "Start a project", "See the work", not "Submit" or "Click here".
- Error messages say what went wrong and how to fix it. No blame.
- Headlines promise a benefit; body copy gives the proof.
- Front-load the important word in every heading and link.
- Reading level around grade 8. Avoid idioms that don't translate.
- Numbers, dates and units are consistent. Sentence case for UI text.

## ACCESSIBILITY AND PERFORMANCE (affects SEO)

- Text contrast at least 4.5:1, visible focus states, labels tied to inputs, `lang="en"` on `<html>`.
- Core Web Vitals: fonts via `next/font` (Bricolage Grotesque, Instrument Serif, DM Mono) with `display: swap`, images sized and lazy-loaded except the hero, no layout shift, minimal client JS (only the chapter switcher, footer bubble and form need `"use client"`).

## DELIVERABLES

1. `content/site.ts`: all page copy, typed, with `mindset` tags.
2. Updated page components reading from that file (no hard-coded copy left).
3. `metadata` for every page, the JSON-LD component, `sitemap.ts`, `robots.ts`, icons and OG images.
4. `content/posts/`: 6 SEO briefs as MDX with frontmatter (slug, title, description, keyword, date, category).
5. `docs/seo-checklist.md`: a short checklist (title and description lengths table, keyword map per page, internal-link map, what I still have to fill in).
6. A script `scripts/check-seo.ts` that fails the build if any title is > 60 chars, any description is outside 120 to 160, a page has no or multiple `<h1>`, or an image lacks `alt`.

## WORKING RULES

- Work page by page. After each page, show the final copy and the metadata, then continue.
- List every placeholder you left in `[brackets]` at the end so I can fill them in.
- Do not add dependencies unless necessary. Match the existing code style.
- If anything is ambiguous, make the most sensible choice, say what you assumed, and continue.

## PLACEHOLDERS I WILL FILL IN LATER

`uiharshgalathiya@gmail.com`, `https://www.linkedin.com/in/harshgalathiya/`, `https://github.com/Harsh-Galathiya`, `https://www.behance.net/harshsager`, `Gujrat,india`, `monday to friday`, `9:00 AM to 6:00PM`, app names, case-study results, my photo, post read times, production domain for canonical URLs.
