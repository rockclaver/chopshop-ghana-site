# ChopShop Ghana

A premium, animated marketing site for **ChopShop Ghana** — an Accra restaurant serving
authentic Ghanaian food with a modern twist. Built as a full replacement for the previous
generic WordPress theme.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme, see `src/app/globals.css`)
- **Framer Motion** for scroll reveals, hover micro-interactions, parallax and section transitions
- **Lenis** for smooth momentum scrolling
- Fonts: **Fraunces** (display serif) + **Inter** (sans), loaded via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site has two routes:

- `/` — full marketing homepage (hero, signature dishes, brand story, menu preview, process,
  gallery, order CTA)
- `/menu` — the full categorized menu (Rice, Yam, Banku, Seafood, Grills) with every dish,
  description and cedi price

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

> Note: on some machines the `@next/swc-*` native binary can arrive corrupted from a slow/
> interrupted `npm install`, which forces Next onto its (Turbopack-incompatible) WASM
> fallback. If `next dev`/`next build` complain about Turbopack native bindings, reinstall
> the platform package, e.g. `npm install @next/swc-darwin-x64 --no-save` on macOS.

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata, Nav/Footer, motion providers
    page.tsx           # home page — composes the section components
    icon.tsx            # generated favicon (brand flame glyph)
    menu/page.tsx        # full menu page
    globals.css           # Tailwind v4 theme tokens (palette, fonts, grain texture)
  components/
    layout/             # Nav, Footer, SmoothScroll (Lenis), MotionProvider
    motion/              # Reveal / RevealGroup — shared scroll-reveal primitives
    sections/             # Hero, SignatureDishes, AboutStory, MenuPreview,
                            # ProcessSteps, GalleryStrip, OrderCta
    ui/                    # Logo, Button, DishCard, MenuListItem, FoodImage,
                            # AnimatedCounter, Marquee, GrainOverlay
  data/
    menu.ts               # every dish, category, price (₵) and image URL
    site.ts                # brand copy, contact info, nav, stats
  lib/
    motion.ts               # shared Framer Motion variants/easing
    use-reduced-motion-safe.ts  # hydration-safe reduced-motion hook (see below)
```

## Content

All menu items, cedi prices, contact details and founding date (21 October 2019, Accra) come
straight from the brief — nothing is invented. Food photography is loaded remotely from
`chopshopgh.com` via `next/image` (`remotePatterns` in `next.config.ts`); `FoodImage` swaps in
a graceful gradient fallback with the dish name if a remote photo fails to load.

## Motion & accessibility

- `<MotionConfig reducedMotion="user">` (in `MotionProvider`) globally strips transform-based
  animation (parallax, rise-on-reveal, hover scale) for users with `prefers-reduced-motion`,
  while still allowing opacity fades.
- Lenis smooth scrolling is skipped entirely under reduced motion.
- A few effects Framer can't cover (the CSS gallery marquee, the animated stat counters) use
  `useReducedMotionSafe` — a `useSyncExternalStore`-based hook that always agrees with the
  server on first paint (avoiding React hydration mismatches) and corrects itself immediately
  after mount.
