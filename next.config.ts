import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-config";

const responseSecurityHeaders =
  process.env.NODE_ENV === "development"
    ? securityHeaders.map(({ key, value }) =>
        key.toLowerCase() === "content-security-policy"
          ? {
              key,
              value: value.replace(
                "script-src 'self' 'unsafe-inline'",
                "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
              ),
            }
          : { key, value }
      )
    : securityHeaders;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js 16 cacheComponents / partialPrefetching hang in Cloudflare workerd (opennextjs-cloudflare#1318);
  // keep standard static + dynamic SSR rendering so Node and Cloudflare Workers behave identically.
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
    return [{ source: "/:path*", headers: responseSecurityHeaders.map(({ key, value }) => ({ key, value })) }];
  },
};

export default nextConfig;
