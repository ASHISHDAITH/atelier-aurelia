import { collectionDiscoveryTaxonomy } from "./collection-discovery.ts";
import { getCanonicalOrigin, isHstsEnabled, isVerifiedCanonicalOrigin } from "./env-contract.ts";
import { collectionRouteSlugs, publishedProductSlugs } from "./security-config.ts";

export type IndexingGateResult = {
  indexable: boolean;
  robotsDisallowAll: boolean;
  sitemapEnabled: boolean;
  canonicalOrigin: string;
  blockedReasons: string[];
};

export function evaluateIndexingGate(env: NodeJS.ProcessEnv = process.env): IndexingGateResult {
  const blockedReasons: string[] = [];
  const rawOrigin = env.ATELIER_CANONICAL_ORIGIN;

  if (!isVerifiedCanonicalOrigin(rawOrigin)) {
    blockedReasons.push("Verified HTTPS canonical domain (ATELIER_CANONICAL_ORIGIN) is not configured.");
  }
  if (!isHstsEnabled(env)) {
    blockedReasons.push("Confirmed HTTPS / HSTS state (ATELIER_ENABLE_HSTS=true) is not enabled.");
  }
  if (env.ATELIER_ALLOW_SEARCH_INDEXING !== "true") {
    blockedReasons.push("Search engine indexing flag (ATELIER_ALLOW_SEARCH_INDEXING=true) is disabled.");
  }
  if (env.ATELIER_PHASE28_LAUNCH_APPROVED !== "true") {
    blockedReasons.push("Phase 28 commercial launch sign-off (ATELIER_PHASE28_LAUNCH_APPROVED=true) is not complete.");
  }

  const indexable = blockedReasons.length === 0;
  return {
    indexable,
    robotsDisallowAll: !indexable,
    sitemapEnabled: indexable,
    canonicalOrigin: getCanonicalOrigin(env),
    blockedReasons,
  };
}

export type SitemapRouteEntry = {
  url: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

export function getPublicSitemapEntries(
  env: NodeJS.ProcessEnv = process.env,
  allowlistedProductSlugs: readonly string[] = publishedProductSlugs
): SitemapRouteEntry[] {
  const gate = evaluateIndexingGate(env);
  if (!gate.sitemapEnabled) return [];

  const base = gate.canonicalOrigin;
  const urls: SitemapRouteEntry[] = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/collections`, changeFrequency: "weekly", priority: 0.9 },
  ];

  for (const slug of collectionRouteSlugs) {
    urls.push({ url: `${base}/collections/${slug}`, changeFrequency: "weekly", priority: 0.8 });
  }

  for (const slug of collectionDiscoveryTaxonomy.wearer) {
    urls.push({ url: `${base}/discover/wearer/${slug}`, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const slug of collectionDiscoveryTaxonomy.occasion) {
    urls.push({ url: `${base}/discover/occasion/${slug}`, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const slug of collectionDiscoveryTaxonomy.expression) {
    urls.push({ url: `${base}/discover/expression/${slug}`, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const slug of collectionDiscoveryTaxonomy.currentEdit) {
    urls.push({ url: `${base}/discover/current-edit/${slug}`, changeFrequency: "monthly", priority: 0.6 });
  }

  // Only verified, explicitly allowlisted product slugs ever enter the sitemap
  for (const slug of allowlistedProductSlugs) {
    urls.push({ url: `${base}/products/${slug}`, changeFrequency: "weekly", priority: 0.8 });
  }

  return urls;
}
