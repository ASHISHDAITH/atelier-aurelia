import { validateVerifiedProduct, type VerifiedProduct } from "./catalogue.ts";
import type { EditorialAsset } from "./catalogue.ts";
import { getVideo } from "./media-manifest.ts";

export type DiscoveryFilters = {
  q: string;
  audience: string;
  metal: string;
  gemstone: string;
  type: string;
  occasion: string;
  sort: "relevance" | "name" | "price-asc" | "price-desc";
};

type QueryInput = Record<string, string | string[] | undefined>;

const allowed = {
  audience: new Set(["women", "men", "kids"]),
  metal: new Set(["yellow-gold", "rose-gold", "white-gold", "silver", "platinum"]),
  gemstone: new Set(["diamond", "emerald", "ruby", "sapphire", "pearl", "other"]),
  type: new Set(["ring", "necklace", "pendant", "earrings", "bracelet", "bangle", "set"]),
  occasion: new Set(["bridal", "anniversary", "celebration", "everyday", "gift"]),
  sort: new Set(["relevance", "name", "price-asc", "price-desc"]),
} as const;

const firstValue = (value: string | string[] | undefined) => typeof value === "string" ? value.trim() : "";
const validValue = (value: string, options: ReadonlySet<string>) => options.has(value) ? value : "";
const normalizedText = (value: string | undefined) => (value ?? "").normalize("NFKD").toLocaleLowerCase().trim().replace(/\s+/g, " ");
const normalize = (value: string | undefined) => normalizedText(value).replace(/[\s_]+/g, "-");
const matchesVerifiedAttribute = (value: string | undefined, facet: string) => {
  const key = normalize(value);
  return key === facet || key.endsWith("-" + facet);
};

export function parseDiscoveryFilters(input: QueryInput): DiscoveryFilters {
  const q = firstValue(input.q).slice(0, 80);
  const requestedSort = validValue(firstValue(input.sort), allowed.sort);
  return {
    q,
    audience: validValue(firstValue(input.audience), allowed.audience),
    metal: validValue(firstValue(input.metal), allowed.metal),
    gemstone: validValue(firstValue(input.gemstone), allowed.gemstone),
    type: validValue(firstValue(input.type), allowed.type),
    occasion: validValue(firstValue(input.occasion), allowed.occasion),
    sort: (requestedSort || "relevance") as DiscoveryFilters["sort"],
  };
}

export function getPublishedProducts(products: VerifiedProduct[]): VerifiedProduct[] {
  return products.filter((product) => product.status === "active" && validateVerifiedProduct(product as unknown as Record<string, unknown>).length === 0);
}

export function getAllowlistedPublishedProducts(products: VerifiedProduct[], allowlistedSlugs: ReadonlySet<string>): VerifiedProduct[] {
  return getPublishedProducts(products).filter((product) => allowlistedSlugs.has(product.slug));
}

export function productMatchesSearch(product: VerifiedProduct, query: string): boolean {
  const term = normalizedText(query);
  if (!term) return true;
  const haystack = [
    product.name,
    product.sku,
    product.audience,
    product.itemType,
    product.metal?.material,
    product.seo.description,
    ...product.collectionSlugs,
    ...product.gemstones.map(({ species }) => species),
    ...(product.occasions ?? []),
  ].map(normalizedText).join(" ");
  return term.split(/\s+/).every((token) => haystack.includes(token));
}

export function filterProducts(products: VerifiedProduct[], filters: DiscoveryFilters): VerifiedProduct[] {
  const matches = getPublishedProducts(products).filter((product) => {
    if (filters.audience && product.audience !== filters.audience) return false;
    if (filters.type && product.itemType !== filters.type) return false;
    if (filters.metal && !matchesVerifiedAttribute(product.metal?.material, filters.metal)) return false;
    if (filters.gemstone && !product.gemstones.some(({ species }) => matchesVerifiedAttribute(species, filters.gemstone))) return false;
    if (filters.occasion && !product.occasions?.includes(filters.occasion as NonNullable<VerifiedProduct["occasions"]>[number])) return false;
    return productMatchesSearch(product, filters.q);
  });

  return matches
    .map((product, index) => ({ product, index }))
    .sort(({ product: a, index: ai }, { product: b, index: bi }) => {
      if (filters.sort === "name") return a.name.localeCompare(b.name) || ai - bi;
      if (filters.sort === "price-asc" || filters.sort === "price-desc") {
        const aPrice = a.price?.minorUnits;
        const bPrice = b.price?.minorUnits;
        if (aPrice === undefined && bPrice !== undefined) return 1;
        if (bPrice === undefined && aPrice !== undefined) return -1;
        if (aPrice !== undefined && bPrice !== undefined && aPrice !== bPrice) {
          return (filters.sort === "price-asc" ? 1 : -1) * (aPrice - bPrice);
        }
      }
      return ai - bi;
    })
    .map(({ product }) => product);
}

export function findPublishedProduct(products: VerifiedProduct[], slug: string): VerifiedProduct | undefined {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  return getPublishedProducts(products).find((product) => product.slug === slug);
}

export function getApprovedProductImages(product: VerifiedProduct, assets: EditorialAsset[]) {
  return product.media
    .filter((relation) => relation.role !== "video" && relation.rightsStatus === "cleared" && relation.rightsEvidenceId)
    .flatMap((relation) => {
      const asset = assets.find((candidate) => candidate.id === relation.assetId && candidate.status !== "internal-reference-only");
      return asset ? [{ id: relation.assetId, src: asset.image, alt: `${product.name}, view of the piece` }] : [];
    });
}

export function getApprovedProductVideos(product: VerifiedProduct) {
  return product.media
    .filter((relation) => relation.role === "video" && relation.rightsStatus === "cleared" && relation.rightsEvidenceId)
    .flatMap((relation) => {
      const video = getVideo(relation.assetId);
      return video ? [video] : [];
    });
}

export function nextGalleryIndex(current: number, direction: -1 | 1, length: number): number {
  if (!Number.isInteger(length) || length < 1) return 0;
  return (Math.trunc(current) + direction + length) % length;
}

export function formatVerifiedPrice(product: VerifiedProduct): string | undefined {
  if (!product.price) return undefined;
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency: product.price.currency }).format(product.price.minorUnits / 100);
  } catch {
    return undefined;
  }
}
