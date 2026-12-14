import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Рынок вакансий по городу обновляется раз в 12 часов (вместо каждого часа)
    market: {
      stale: 300,
      revalidate: 60 * 60 * 12,
      expire: 60 * 60 * 24 * 3,
    },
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
