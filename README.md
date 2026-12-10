# Pondavo website

Landing page for Pondavo, built with Next.js 16 (App Router) and Tailwind CSS v4.
The site is a fully static export (`out/`) served by Cloudflare Workers static assets.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
```

## Project structure

```
app/(marketing)/page.tsx       route: composes landing sections only
components/ui/                 framework-agnostic primitives (no next/* imports)
components/mockups/            phone mockups (no next/* imports)
components/layout/             Navbar, Footer, Logo
components/sections/landing/   one file per landing section
lib/content/landing.ts         all copy and data
styles/tokens.css              design tokens (@theme)
public/assets/                 assets exported from Figma
app/icon.svg, favicon.ico,     favicon + app icons (Figma Logo Kit, white-on-primary)
  apple-icon.png, public/icons/
app/opengraph-image.png        social share image (1200x630)
app/manifest.ts, robots.ts,    web manifest, robots.txt, sitemap.xml (static)
  sitemap.ts
lib/site.ts                    site name, description, URL used by all metadata
```

`components/ui`, `components/mockups`, `lib` and `styles` are kept free of Next.js APIs
so they can be reused by a future desktop app.

## Deploy to Cloudflare

`npm run build` writes the static site to `out/`. `wrangler.jsonc` serves that folder as
an assets-only Worker (no server code). `public/_headers` sets cache and security headers.

Preview locally on the Workers runtime:

```bash
npm run preview    # next build && wrangler dev  ->  http://localhost:8787
```

Deploy from your machine (needs `npx wrangler login` once):

```bash
npm run deploy     # next build && wrangler deploy
```

Or connect the GitHub repository in the Cloudflare dashboard
(Workers & Pages > Create > Import a repository) with:

| Setting          | Value                 |
| ---------------- | --------------------- |
| Build command    | `npm run build`       |
| Deploy command   | `npx wrangler deploy` |
| Production branch| `main`                |
| Build variable   | `NEXT_PUBLIC_SITE_URL` = production origin, e.g. `https://pondavo.com` |

`NEXT_PUBLIC_SITE_URL` is baked in at build time and makes the Open Graph image, canonical
URL, `robots.txt` and `sitemap.xml` absolute. Without it they point at `http://localhost:3000`.

Static export limits: no server actions, route handlers, rewrites, redirects, headers in
`next.config`, image optimization, or Cache Components. Move to a server adapter
(for example `@opennextjs/cloudflare`) if those are ever needed.
