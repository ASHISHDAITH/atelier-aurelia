import type { MetadataRoute } from "next";
import { getPublicSitemapEntries } from "@/lib/indexing-policy";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublicSitemapEntries();
}
