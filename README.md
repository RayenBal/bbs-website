# Business Bridge Services — Website

The corporate site for **Business Bridge Services (BBS)**: one long, choreographed flagship page — hero, value proposition, how it works, industries, trust signals, and contact — built with [Astro](https://astro.build), TypeScript, and GSAP ScrollTrigger. Fully bilingual (English / Italian) via Astro's built-in i18n routing.

## Stack

- **Astro** (static output) — near-zero shipped JS, native i18n routing
- **GSAP + ScrollTrigger** — scroll-linked reveals, parallax, and the "how it works" line-draw sequence
- **@fontsource/inter** + **@fontsource/ibm-plex-mono** — self-hosted brand type
- Plain CSS custom properties for brand tokens — no CSS framework

## Project structure

```
brand-package/        Canonical brand source of truth (logo, colour, type spec) — never edit
public/brand/          Copies of brand-package assets served by the site
src/
  layouts/Base.astro   <head>, fonts, meta/OG, favicons
  components/          One component per section (Hero, ValueProp, HowItWorks, Industries,
                        TrustSignals, Contact, Footer, Nav, LangToggle)
  i18n/                en.ts / it.ts copy dictionaries + config.ts locale helpers
  scripts/reveal.ts    Scroll-reveal + GSAP ScrollTrigger setup (respects prefers-reduced-motion)
  styles/              tokens.css (brand variables) + global.css (reset/base)
  pages/
    index.astro         English — served at /
    it/index.astro       Italian — served at /it/
    404.astro
```

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output to dist/
npm run preview   # serve the built output locally
```

## Editing copy

All English/Italian copy lives in `src/i18n/en.ts` and `src/i18n/it.ts`, typed against the shared `Dictionary` interface in `src/i18n/config.ts`. Edit the strings there — the section components read from the dictionary and never hardcode copy.

## Brand assets

`brand-package/` is the single source of truth for the logo, colour palette, and type spec — do not alter its contents. Site-facing copies live in `public/brand/`; if `brand-package/` changes, re-copy the relevant files into `public/brand/`.

## Contact form

The contact form is UI-only (client-side validation + a static success state) — there is no backend wired up. Before launch, connect it to a form backend (e.g. [Formspree](https://formspree.io) or Netlify Forms) in `src/components/Contact.astro`.

## Deployment

Deploys to Vercel with zero config (Astro is auto-detected). `vercel.json` sets security headers and long-lived caching for `/brand/` and `/_astro/` assets.
