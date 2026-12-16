import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repo-name>/, so the deploy workflow
// sets PAGES_BASE_PATH. Locally it is empty and the site runs from "/".
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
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
