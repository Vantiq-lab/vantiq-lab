# Vantiq Lab website

Marketing site for Vantiq Lab, the independent technology product company behind
[Potlly](https://potlly.com) and [Potlly for Business](https://business.potlly.com).
One landing page, statically exported.

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4.
Package manager is **bun**. No animation library: motion is CSS plus one small
viewport observer.

## Commands

```bash
bun install
bun run dev        # http://localhost:3000
bun run lint
bun run typecheck
bun run build      # writes the static site to ./out
bun run start      # serves ./out locally
```

The contents of `out/` can be deployed to any static host. `public/_headers`
(read by Netlify and Cloudflare Pages) sets the content type for the social card.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/app/globals.css` | Design tokens (colour, type, radii, easing), type scale, motion system |
| `src/data/site.ts` | Site name, positioning, metadata copy, navigation, contact email, production URL |
| `src/data/products.ts` | Product portfolio. Add an entry to add a product |
| `src/data/approach.ts` | The four approach stages |
| `src/components/sections/` | One component per page section |
| `src/components/ui/` | Button, Eyebrow, SectionHeading, ProductCard, Wordmark |
| `src/components/motion/` | Reveal, hero graphic, software + hardware diagram |
| `src/components/layout/` | Header, Footer, Container |

## Owner checklist

The production URL (`https://vantiqlab.com`) and contact address
(`hello@vantiqlab.com`) are set in `src/data/site.ts` and can be overridden with the
variables in `.env.example`.

The items below are not confirmed yet. Nothing has been invented in their place.

- [ ] **Vantiq Lab logo.** The wordmark is set in type and the favicon
      (`src/app/icon.svg`) is a simple placeholder "V".
- [ ] **Potlly product image.** The card uses Potlly's own logo mark on a branded
      panel. To use an approved screenshot, change the product's `visual` in
      `src/data/products.ts` to `kind: "image"`.
- [ ] **Social links.** None are shown. Add them to the footer once verified.
- [ ] **"More products in development" line.** Left out until the wording is confirmed.

## Adding a product

Append to `products` in `src/data/products.ts`. The Products section and the footer
both read from that list, and every product uses the same card component.

## Motion and accessibility notes

- Scroll reveals never hide content unless the observer has mounted, so the page is
  complete without JavaScript.
- All looping animation is declared inside `prefers-reduced-motion: no-preference`.
  With reduced motion the page is static and the hero graphic shows its resting state.
- The hero headline moves on entry but never fades from invisible, so it counts as the
  Largest Contentful Paint element.
- `--color-muted` is `#7d8996`, slightly lighter than the brief's `#687482`, so that
  small labels meet WCAG AA contrast (5.6:1 instead of 4.2:1).
