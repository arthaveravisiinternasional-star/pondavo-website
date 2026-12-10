import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static build into `out/`: served by Cloudflare Workers static assets
  // (see wrangler.jsonc) and reusable as the web bundle for a future desktop shell.
  // Static export does not support cacheComponents / partialPrefetching yet,
  // so both stay off. Re-enable them only if moving to a server runtime.
  output: "export",
  images: {
    // No Next.js image server in a static export.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
