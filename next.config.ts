import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-config";

const nextConfig: NextConfig = {
  // Enable standalone output only for the Docker build; keep standard Next.js behaviour for local dev/CI.
  output: process.env.ATELIER_STANDALONE === "true" ? "standalone" : undefined,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    localPatterns: [{ pathname: "/media/**", search: "" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders.map(({ key, value }) => ({ key, value })) }];
  },
};

export default nextConfig;
