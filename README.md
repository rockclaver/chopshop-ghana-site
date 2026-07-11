# ChopShop Ghana

A premium, motion-rich marketing site for **ChopShop**, a Ghanaian restaurant in Accra —
built to replace the old WordPress "Foodking" theme with something dramatically more
modern: cinematic imagery, an editorial menu, and site-wide smooth-scroll animation.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) — every animation on the site (reveals, hover
  micro-interactions, parallax, the photo marquee, tab transitions, the animated stat
  counters)
- [Lenis](https://lenis.darkroom.engineering) — smooth momentum scrolling
- [`next/font`](https://nextjs.org/docs/app/api-reference/components/font) with
  **Fraunces** (display serif) and **Inter** (body/UI)

All motion respects `prefers-reduced-motion`: Lenis is skipped entirely, Framer Motion's
`MotionConfig` neutralizes transform-based animation, and the food-photo marquee swaps to
a static grid.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site is fully responsive from a
375px phone up through wide desktop.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Structure

```
app/
  layout.tsx        # fonts, smooth scroll, nav/footer shell, grain overlay
  page.tsx           # home: hero, signature dishes, about, trending, process, marquee, CTA
  menu/page.tsx       # full categorized menu
components/           # Nav, Footer, Hero, Section, DishCard, MenuRow, Marquee, …
lib/
  dishes.ts           # menu data — every dish, price (₵), category, and photo
  motion.ts           # shared easing curves and Framer Motion variants
```

Menu content and pricing live in `lib/dishes.ts`; dish photography is served remotely
from `chopshopgh.com` via `next/image` (see `images.remotePatterns` in
`next.config.ts`), with a warm gradient fallback if a remote photo ever fails to load.
