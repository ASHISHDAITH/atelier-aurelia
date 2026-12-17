import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { evaluateIndexingGate } from "@/lib/indexing-policy";

/**
 * Keep the client-facing concept demo closed to crawling and indexing.
 * Any future SEO/indexing release requires a separate, explicit owner approval.
 */
export default function robots(): MetadataRoute.Robots {
  const gate = evaluateIndexingGate();
  if (gate.robotsDisallowAll) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/search", "/selection", "/selection/compare"],
    },
    sitemap: `${gate.canonicalOrigin}/sitemap.xml`,
  };
}
