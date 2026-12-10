# Pondavo website

Marketing landing page for **Pondavo**, a personal finance app for iOS and Android
(free during beta). Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4,
exported as a fully static site and served by Cloudflare Workers.

- Design source: Figma file "Pondavo", frames `1455:3271` (desktop, 1440px) and
  `1456:4140` (mobile, 390px). Icons come from the Figma "Logo Kit" page.
- Contact: hello@pondavo.com

## Requirements

- Node.js 20.9 or newer (Node 22 recommended)
- npm

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script            | What it does                                                   |
| ----------------- | -------------------------------------------------------------- |
| `npm run dev`     | Start the Next.js dev server                                   |
| `npm run build`   | Build the static site into `out/`                              |
| `npm run lint`    | Run ESLint                                                     |
| `npm run preview` | Build, then serve `out/` on the local Workers runtime (:8787)  |
| `npm run deploy`  | Build, then deploy to Cloudflare with Wrangler                 |
| `npm run cf-typegen` | Generate Worker binding types with Wrangler                 |

## Project structure

```
app/
  (marketing)/page.tsx          Landing route; only composes sections
  layout.tsx                    Root layout: font, metadata, viewport, AOS init
  globals.css                   Tailwind entry; imports styles/tokens.css
  icon.svg, favicon.ico,        Favicon and Apple touch icon
  apple-icon.png
  opengraph-image.png (+ .alt)  Social share image (1200x630)
  manifest.ts, robots.ts,       Web manifest, robots.txt, sitemap.xml (static)
  sitemap.ts
components/
  ui/                           Primitives: Button, Badge, Container, IconCircle,
                                SegmentedControl, AccordionItem
  mockups/                      PhoneMockup
  layout/                       Navbar, Footer, Logo
  sections/landing/             Hero, Waitlist, Features, Security, Pricing, Faq, FinalCta
  providers/                    AosInit (client-only scroll animations)
lib/
  content/landing.ts            All page copy and data (nav, features, FAQ, footer...)
  site.ts                       Site name, description and URL used by all metadata
  assets.ts                     Public asset paths
  utils.ts                      cn() class-name helper
styles/
  tokens.css                    Design tokens (colors, radii, type scale) via @theme
public/
  assets/                       Assets exported from Figma (brand, categories, icons,
                                mockups, images)
  icons/                        PWA icons (192, 512, maskable 512)
  _headers                      Cloudflare cache and security headers
wrangler.jsonc                  Cloudflare Worker config (static assets only)
```

### Conventions

- **Styling:** Tailwind utilities only. Design tokens live in `styles/tokens.css` and are
  exposed as utilities (`bg-brand`, `text-ink`, `rounded-card`, ...). Arbitrary values are
  reserved for one-off Figma measurements.
- **Copy:** all text and lists live in `lib/content/landing.ts`, not in JSX.
- **Desktop reuse:** `components/ui`, `components/mockups`, `lib` and `styles` do not import
  Next.js APIs, so they can be reused by a future desktop app. Keep `next/image`,
  `next/font` and other `next/*` imports in `app/`, `components/layout` and
  `components/sections`.
- **Responsive:** mobile first; the desktop layout starts at the `lg` breakpoint (1024px).

## Animations

Scroll animations use [AOS](https://github.com/michalsnik/aos) (animate on scroll).
`components/providers/AosInit.tsx` initialises it once on the client
(`duration: 700`, `easing: ease-out-cubic`, `once: true`) and disables it when the user
prefers reduced motion.

To animate an element, add data attributes:

```tsx
<div data-aos="fade-up" data-aos-delay="100">...</div>
```

AOS only ships delay classes in steps of 50ms (0 to 3000). Components that should accept
these attributes must forward extra props to their root element (see `IconCircle`).

## Deployment (Cloudflare Workers)

`next.config.ts` sets `output: "export"`, so `npm run build` writes a static site to
`out/`. `wrangler.jsonc` serves that folder as an assets-only Worker: no server code runs,
unknown paths return `404.html`.

### From the Cloudflare dashboard (recommended)

Workers & Pages > Create > Import a repository, then:

| Setting            | Value                                                    |
| ------------------ | -------------------------------------------------------- |
| Project name       | `pondavo-website` (must match `name` in `wrangler.jsonc`) |
| Production branch  | `main`                                                   |
| Build command      | `npm run build`                                          |
| Deploy command     | `npx wrangler deploy`                                    |
| Build variables    | `NODE_VERSION=22`, `NEXT_PUBLIC_SITE_URL=https://pondavo.com` |

Every push to `main` deploys to production. Preview builds can be enabled for other
branches.

### From your machine

```bash
npx wrangler login   # once
npm run deploy
```

### Environment variables

| Variable               | Used for                                                              |
| ---------------------- | --------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URLs for the Open Graph image, canonical link, `robots.txt` and `sitemap.xml`. Read at build time. Falls back to `http://localhost:3000`. |

### Static export limits

A static export has no server, so it cannot use Server Actions, request-based Route
Handlers, rewrites, redirects, `headers` in `next.config`, the default image optimizer or
Cache Components. If any of these are needed later, switch to a server adapter such as
`@opennextjs/cloudflare`.

## Known gaps

- FAQ answers other than "What is Pondavo?" are placeholders; the design only has copy for
  the first question.
- Phone screens are PNG exports from Figma, not React components. Swap the `src` passed to
  `PhoneMockup` for live screens when they exist.
- The waitlist form has no backend yet; submit does nothing.
- The mobile menu button links to the waitlist section; the design has no menu drawer.
