import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-config";

const isStaticDemoExport = process.env.ATELIER_STATIC_EXPORT === "true";
const isStandalone = process.env.ATELIER_STANDALONE === "true";

const nextConfig: NextConfig = {
  // Static demo builds are served from Render's CDN; normal and container builds retain Next.js runtime behaviour.
  output: isStaticDemoExport ? "export" : isStandalone ? "standalone" : undefined,
  trailingSlash: isStaticDemoExport ? true : undefined,
  poweredByHeader: false,
  // This export experiment uses build-time static route params; Cache Components currently reject dynamicParams=false.
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    unoptimized: isStaticDemoExport,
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
  ...(!isStaticDemoExport
    ? {
        async redirects() {
          return [{ source: "/collections/gifting", destination: "/collections/gifts", permanent: true }];
        },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders.map(({ key, value }) => ({ key, value })) }];
        },
      }
    : {}),
};

export default nextConfig;
