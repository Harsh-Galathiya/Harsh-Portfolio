# Portfolio (redesigned)

Next.js 14 + Tailwind + Framer Motion + Lenis. Layout follows the Framer "Majd" reference.

    npm install
    npm run dev     # http://localhost:3000
    npm run build

## Customise
- Text, projects, services, testimonials, posts: `data/content.ts`
- Your photo: put a transparent PNG in `/public` and change `profile.portrait`
- Accent / base colours: `tailwind.config.ts` (`volt`, `ink`, `bone`) and `app/globals.css`
- Section ids: hero-section, bio-section, services, work, testimonials, thoughts, contact
- Items marked DEMO in `content.ts` are placeholders
