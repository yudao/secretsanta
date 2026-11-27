import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // one static page, no server: `npm run build` writes the whole site to out/, ready to drop on any static host
  output: "export",
  // GitHub Pages project page: the site lives under /nom-du-repo (set at build time, empty otherwise)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  /* config options here */
  // lets a phone on the same Wi-Fi load the dev server (http://<mac-ip>:3000) without cross-origin blocks
  allowedDevOrigins: ["192.168.0.94", "192.168.0.*", "*.local"],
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
