import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { getPublicSitemapEntries } from "@/lib/indexing-policy";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublicSitemapEntries();
}
