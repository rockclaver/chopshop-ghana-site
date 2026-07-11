# ChopShop Ghana

A premium, subtly-animated marketing site for ChopShop Ghana — a modern Ghanaian
kitchen in Accra. Built with Next.js (App Router), TypeScript, and Tailwind CSS,
with framer-motion for scroll reveals, hover micro-interactions, and hero
parallax, and Lenis for smooth momentum scrolling.

## Stack

- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **framer-motion** — scroll-reveal, staggered children, hover micro-interactions,
  hero parallax
- **lenis** — smooth momentum scroll (skipped entirely for
  `prefers-reduced-motion: reduce`)
- **next/font/google** — Fraunces (display serif) + Inter (body/UI)
- Real ChopShop Ghana menu content, prices in Ghana cedis (₵), and photography
  hot-linked from `chopshopgh.com` (see `src/data/menu.ts`)

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The site has two
routes:

- `/` — home page: hero, Today's Signature, brand story, Trending Now
  (category tabs), How We Serve You, photo marquee, ordering CTA, footer.
- `/menu` — the full menu, grouped by category (Rice, Yam, Banku, Seafood,
  Grills), every dish with a description and cedi price.

## Other scripts

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
src/
  app/
    layout.tsx       # fonts, metadata, smooth-scroll provider, nav, footer
    page.tsx          # home page composition
    menu/page.tsx      # full menu page
    globals.css        # palette, film-grain, marquee keyframes
  components/
    layout/            # Nav, Footer, NewsletterForm, SmoothScrollProvider
    sections/           # Hero, SignatureGrid, AboutSection, TrendingSection,
                         # ProcessSection, MarqueeSection, CTABand
    ui/                 # Logo, Button, DishCard, Marquee, AnimatedCounter,
                         # RemoteImage, Reveal/RevealItem, SectionHeading
  data/
    menu.ts             # every dish, category, price, and image URL
    site.ts             # nav links, contact info, stats, process steps
  lib/
    utils.ts            # cn() class helper
    use-mounted-reduced-motion.ts  # SSR-safe prefers-reduced-motion read
```

## Notes on content accuracy

- Menu items, categories, and prices come directly from ChopShop Ghana's real
  offerings. Where a dish's exact live price couldn't be verified, the menu
  shows **Market Price** rather than a fabricated number.
- Remote images are loaded straight from `chopshopgh.com` (allow-listed in
  `next.config.ts` via `images.remotePatterns`) and fall back to a warm
  amber/olive gradient panel if a request ever fails, instead of a broken
  image glyph — see `src/components/ui/RemoteImage.tsx`.
