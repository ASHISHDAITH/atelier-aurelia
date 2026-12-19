import type { MetadataRoute } from "next";
import { evaluateIndexingGate } from "@/lib/indexing-policy";

/**
 * Keep pre-release staging and prelaunch builds non-indexable until canonical domain,
 * HTTPS, media rights clearance, and Phase 28 commercial launch gates pass.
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
