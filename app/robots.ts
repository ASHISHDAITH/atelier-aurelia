import type { MetadataRoute } from "next";

/**
 * Keep pre-release staging builds non-indexable until media rights clearance
 * and commercial publication gates are formally signed off.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
