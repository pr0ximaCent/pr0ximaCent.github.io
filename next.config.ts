import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves files: write plain HTML to out/ and use images as they are.
  output: "export",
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
