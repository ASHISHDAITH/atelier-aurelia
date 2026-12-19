import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-config";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js 16 cacheComponents / partialPrefetching hang in Cloudflare workerd (opennextjs-cloudflare#1318);
  // keep standard static + dynamic SSR rendering so Node and Cloudflare Workers behave identically.
  images: {
    localPatterns: [{ pathname: "/media/**", search: "" }],
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }],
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
