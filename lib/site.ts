/**
 * Site-wide constants for metadata, manifest, robots and sitemap.
 *
 * `NEXT_PUBLIC_SITE_URL` must be the production origin (e.g. https://pondavo.com) at build
 * time so Open Graph images and canonical URLs are absolute. Set it in the Cloudflare
 * build environment; locally it falls back to localhost.
 */
export const site = {
  name: "Pondavo",
  title: "Pondavo — Personal finance, made easier",
  description:
    "Track your spending, stay on budget and save for your goals. One simple app for iOS and Android, free during beta.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  themeColor: "#ffffff",
  brandColor: "#0033fe",
} as const;
