# Portfolio (redesigned)

Next.js 15 + Tailwind + Framer Motion + Lenis. Layout follows the Framer "Majd" reference.

    npm install
    npm run dev     # http://localhost:3000
    npm run build

## Cloudflare Workers

The site uses the OpenNext Cloudflare adapter. `npm run build` remains the standard
Next.js build and continues to run the SEO checks before and after the build.

```sh
npm run build:cloudflare   # OpenNext Worker build (also runs the SEO hooks)
npm run preview            # Build and preview in the Workers runtime
npm run deploy             # Build and deploy when you explicitly choose to deploy
```

In Cloudflare Workers Builds, set the build command to `npm run build:cloudflare`
and the deploy command to `npm run deploy:cloudflare`. The Worker name is
`harsh-portfolio`; no R2 bucket or Cloudflare Images service is required for the
current static content. Do not configure production secrets in the repository.

## Customise
- Text, projects, services, testimonials, posts: `data/content.ts`
- Your photo: put a transparent PNG in `/public` and change `profile.portrait`
- Accent / base colours: `tailwind.config.ts` (`volt`, `ink`, `bone`) and `app/globals.css`
- Section ids: hero-section, bio-section, services, work, testimonials, thoughts, contact
- Items marked DEMO in `content.ts` are placeholders
