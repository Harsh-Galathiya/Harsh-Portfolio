# Harsh Galathiya Portfolio: Design Spec

A minimalist, creative portfolio for a UI/UX designer and React Native developer. It reads like a branding designer's portfolio, tells its story in chapters, and borrows its visual language from mobile apps.

## 1. Design style

- **Minimalist and editorial.** Large type, generous whitespace, hairline dividers, almost no decoration.
- **Branding-designer feel.** One accent colour, big confident headlines, mono labels, and an italic serif word in every headline for personality.
- **App-developer identity.** Phone mockups carry the visuals: simple CSS-built device frames with abstract app screens instead of stock imagery.
- **Storytelling.** Content is framed as chapters ("One app. Four chapters.", "Case 01", "My story: Chapter 01 to 03"). Each page has a clear narrative beat.
- **Calm, not noisy.** Motion is limited to hover states and the interactive chapter switcher. Nothing competes with the content.
- **Placeholders are honest.** Missing facts appear as `[bracketed]` text. There are no invented stats, clients or testimonials.

## 2. Audience and homepage goals

The homepage must hook three audiences within seconds:

| Audience | Hook | Destination |
| --- | --- | --- |
| Clients | "One person for the design and the app." | Work |
| Hiring teams / HR | "A designer-developer for your team." plus quick-facts box | `#hiring` section |
| Company owners | "Someone who owns the outcome." | Contact |

Everything else lives on its own page: Work, About, Journal (blog), Contact.

## 3. Colour

| Token | Hex | Use |
| --- | --- | --- |
| Paper | `#F5F5F1` | Page background |
| Ink | `#121212` | Text, primary buttons, dark sections |
| Muted | `#5E5E58` | Body copy, labels |
| Hairline | `#D9D9D2` | Dividers, card borders |
| White | `#FFFFFF` | Cards |
| Accent | `#2B35FF` | Links on hover, highlight words, CTA band, active states |
| Accent tint | `#DDE0FF` | Phone-screen fills, photo placeholder |
| Accent light (on dark) | `#9AA0FF` | Numbers and highlights on ink backgrounds |
| Dark hairline | `#3A3A37` | Dividers on ink backgrounds |
| Dark muted | `#A5A59E` / `#D4D4CE` | Secondary text on ink |

Rules: one accent only. Backgrounds alternate paper, ink and accent to give the scroll a rhythm. All text meets 4.5:1 contrast.

## 4. Typography

| Role | Font | Notes |
| --- | --- | --- |
| Headlines and body | Bricolage Grotesque (400, 500, 700) | Headlines at weight 500, tight tracking (-0.03em to -0.035em), line-height about 0.96 to 1.05 |
| Highlight word | Instrument Serif, italic | One word or phrase per headline, often in the accent colour |
| Labels and metadata | DM Mono | 13px, section numbers like "01 · How I work" |

Scale (fluid with `clamp`):
- Hero H1: 44px to 108px
- Section H2: 34px to 72px
- Body: 17px to 21px
- Mono labels: 13px

## 5. Layout and spacing

- Container: max width 1296px, centred, side padding `clamp(20px, 5vw, 72px)`.
- Section padding: `clamp(64px, 8vw, 112px)` vertically.
- Cards: radius 28px, 1px hairline border, 32px padding. Large panels use radius 32px to 36px.
- Buttons: pill shape (radius 999px), minimum height 44px. Primary is ink with accent on hover. Outline and light variants exist for dark and accent sections.
- Rows and lists: flex-wrap rows separated by hairlines. Number and title on the left, description on the right.
- Responsive: everything wraps with `flex-wrap`, with no fixed widths except phone frames. Works down to phone width.

## 6. Pages

### Home
1. **Header**: logo mark (accent square) plus name, nav (Work, About, Journal, Contact), "Hire me" pill.
2. **Hero**: availability pill ("Open to new projects and roles"), H1 "I design apps people *remember*, then build them to feel right.", short intro, CTAs "See selected work" and "Hiring? Quick facts". An accent panel on the right holds a phone mockup.
3. **Which story are you in?**: three cards, one each for clients, hiring and company owners.
4. **One app. Four chapters.** (ink section): interactive. Clicking a chapter changes the text and the phone screen.
   - 01 The messy idea: dashed wireframe screen
   - 02 The design: finished UI screen in accent and paper
   - 03 The build: React Native code screen
   - 04 The release: "Live on the stores" screen
5. **Selected work**: three case previews with phone-on-panel thumbnails.
6. **What I do**: Product and UI/UX design, React Native development, Design-to-code handoff.
7. **For hiring teams**: quick facts card (roles, experience: 2 years UI/UX, toolkit, availability, location) with "Request résumé" and "Read my story".
8. **Journal teaser**: three post titles.
9. **Closing CTA** (accent band): "Got an app idea? Let's write its *first chapter.*"
10. **Footer**.

### Work
Hero "Apps, told as *stories.*", then three alternating case rows. Each has a phone-on-panel visual, case number, title, summary, and a Role / Stack / Result table, plus a CTA band.

### About
Hero "A designer who learned to build, so nothing gets *lost in translation.*" with a photo placeholder. "My story" in three chapters on ink (Design first, Then the code, Now both). Three principles (Design is how it works, Ship small and learn fast, Details are the product), a toolbox list, and a CTA band.

### Journal (blog)
Hero "Notes on *design and code.*", a featured post card (accent panel with phone), and a list of posts with category and read-time placeholders.

### Contact
Hero "Let's write the *first chapter.*", contact details (email, LinkedIn, GitHub, Behance or Dribbble, status) and a message form (name, email, topic select, message).

## 7. Components

- **Nav**: logo, four links, pill CTA. The active page link is accent-coloured with an underline.
- **Phone mockup**: rounded frame (radius 42px to 48px), inner screen with abstract bars, circles and a primary pill button. Built from plain divs, with no images.
- **Path card** (home): mono label, large title, short text, arrow link. Border turns accent on hover.
- **Case row / case card**: phone panel plus metadata.
- **List row**: number, large title, short description, hairline separators.
- **Quick-facts table**: label column in mono, value column in body text.
- **CTA band**: full-width accent background with a large centred headline.
- **Form fields**: 48px minimum height, radius 14px, accent focus ring, mono labels.

## 8. Interaction

- Page links navigate between artboards.
- The chapter switcher on Home is the only stateful element.
- Hover: links turn accent, pills turn accent, path cards get an accent border.
- Forms are static mockups (the Send button is not wired up).

## 9. Placeholders to replace

- App names, one-line descriptions, results and case-study links
- Your photo
- Email, LinkedIn, GitHub, Behance or Dribbble URLs
- Location, availability, "Outside work" line
- Journal read times and post content
- Résumé file (currently "Request résumé" goes to Contact)

## 10. Build notes (Next.js and NativeWind)

- Map colours to Tailwind theme tokens: `paper`, `ink`, `muted`, `hairline`, `accent`, `accent-tint`.
- Load Bricolage Grotesque, Instrument Serif (italic) and DM Mono with `next/font`.
- Routes: `/`, `/work`, `/about`, `/journal`, `/contact`. Share one header and footer layout.
- Chapter switcher: a small client component with `useState`.
- Phone mockups: reusable `PhoneFrame` component with a `screen` prop.
- Accessibility: real links and buttons, visible focus states, labelled form fields, decorative mockups marked `aria-hidden`.
