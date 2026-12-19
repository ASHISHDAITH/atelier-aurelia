import Image from "next/image";
import Link from "next/link";
import type { Collection, EditorialAsset, VerifiedProduct } from "@/lib/catalogue";
import { discoveryLabels, discoveryTaxonomy } from "@/lib/catalogue";
import { filterProducts, getApprovedProductImages, parseDiscoveryFilters } from "@/lib/discovery";
import { getFreeEditorialAsset, getFreeEditorialAssetsForCollection } from "@/lib/free-editorial-media";
import { ProductCard } from "./product-card";

type Query = Record<string, string | string[] | undefined>;

function inCollection(product: VerifiedProduct, collection: Collection): boolean {
  if (collection.slug === "jewellery") return true;
  if (collection.audiences?.length) return collection.audiences.includes(product.audience);
  if (collection.slug === "silver" || collection.slug === "platinum") return product.metal?.material.toLowerCase().endsWith(collection.slug) ?? false;
  if (["diamond", "emerald", "ruby", "sapphire", "pearls"].includes(collection.slug)) {
    const wanted = collection.slug === "pearls" ? "pearl" : collection.slug;
    return product.gemstones.some(({ species }) => species.toLowerCase().endsWith(wanted));
  }
  if (collection.slug === "gifts") return product.occasions?.includes("gift") ?? false;
  return product.collectionSlugs.includes(collection.slug);
}

export function ProductDiscovery({ collection, products, assets, query = {}, actionPath }: { collection: Collection; products: VerifiedProduct[]; assets: EditorialAsset[]; query?: Query; actionPath?: string }) {
  const filters = parseDiscoveryFilters(query);
  const scoped = products.filter((product) => inCollection(product, collection));
  const result = filterProducts(scoped, filters).flatMap((product) => {
    const images = getApprovedProductImages(product, assets);
    return images[0] ? [{ product, image: images[0] }] : [];
  });
  const destination = actionPath ?? "/collections/" + collection.slug;
  const resetHref = destination;
  const hasActiveFilters = Boolean(filters.audience || filters.metal || filters.gemstone || filters.type || filters.occasion || filters.q || filters.sort !== "relevance");
  const active = [
    ["audience", filters.audience], ["metal", filters.metal], ["gemstone", filters.gemstone],
    ["type", filters.type], ["occasion", filters.occasion],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
  const removeFilterHref = (remove: string) => {
    const search = new URLSearchParams();
    const values: Record<string, string> = { q: filters.q, audience: filters.audience, metal: filters.metal, gemstone: filters.gemstone, type: filters.type, occasion: filters.occasion, sort: filters.sort === "relevance" ? "" : filters.sort };
    Object.entries(values).forEach(([key, value]) => { if (key !== remove && value) search.set(key, value); });
    const query = search.toString();
    return query ? destination + "?" + query : destination;
  };

  return (
    <section aria-labelledby="product-discovery-title" className="product-discovery section-wrap" id="product-discovery">
      <div className="product-discovery-heading">
        <div><p className="eyebrow">The catalogue</p><h2 className="section-title" id="product-discovery-title">Pieces of <em>distinction.</em></h2></div>
        <p>Only verified catalogue pieces appear here. Editorial imagery remains in its separate visual study below.</p>
      </div>
      <form action={destination} className="discovery-form" method="get">
        {filters.q ? <input name="q" type="hidden" value={filters.q} /> : null}
        <label><span>Audience</span><select defaultValue={filters.audience} name="audience"><option value="">All audiences</option>{discoveryTaxonomy.audiences.map((value) => <option key={value} value={value}>{discoveryLabels[value]}</option>)}</select></label>
        <label><span>Precious metal</span><select defaultValue={filters.metal} name="metal"><option value="">All materials</option>{discoveryTaxonomy.metals.map((value) => <option key={value} value={value}>{discoveryLabels[value]}</option>)}</select></label>
        <label><span>Gemstone</span><select defaultValue={filters.gemstone} name="gemstone"><option value="">All gemstones</option>{discoveryTaxonomy.gemstones.map((value) => <option key={value} value={value}>{discoveryLabels[value]}</option>)}</select></label>
        <label><span>Jewellery type</span><select defaultValue={filters.type} name="type"><option value="">All types</option>{discoveryTaxonomy.types.map((value) => <option key={value} value={value}>{discoveryLabels[value]}</option>)}</select></label>
        <label><span>Occasion</span><select defaultValue={filters.occasion} name="occasion"><option value="">All occasions</option>{discoveryTaxonomy.occasions.map((value) => <option key={value} value={value}>{discoveryLabels[value]}</option>)}</select></label>
        <label><span>Sort by</span><select defaultValue={filters.sort} name="sort"><option value="relevance">Relevance</option><option value="name">Name</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
        <div className="discovery-form-actions"><button className="button button--dark" type="submit">Apply filters</button>{hasActiveFilters ? <Link className="clear-filters-link" href={resetHref}>Clear all</Link> : null}</div>
      </form>
      {active.length ? <div aria-label="Active filters" className="active-filters">{active.map(([key, value]) => <Link href={removeFilterHref(key)} key={key}>{discoveryLabels[value] ?? value}<span aria-hidden="true"> ×</span></Link>)}</div> : null}
      <p aria-live="polite" className="discovery-count">{result.length} verified {result.length === 1 ? "piece" : "pieces"}</p>
      {result.length ? <div className="product-grid">{result.map(({ product, image }) => <ProductCard image={image} key={product.productId} product={product} />)}</div> : (() => {
        const editorialPreview = getFreeEditorialAssetsForCollection(collection.slug)[0] ?? getFreeEditorialAsset("FEI-0014");
        return (
          <div className={`product-empty-state${editorialPreview ? " product-empty-state--with-media" : ""}`}>
            {editorialPreview ? (
              <div className="empty-state-media">
                <div className="empty-state-frame">
                  <Image
                    alt={editorialPreview.alt}
                    fill
                    sizes="(max-width: 767px) 84vw, 24rem"
                    src={editorialPreview.image}
                    style={{ objectPosition: editorialPreview.focalPoint.desktop }}
                  />
                </div>
                <p className="empty-state-caption">Editorial visual study · Verified catalogue record pending</p>
              </div>
            ) : null}
            <div className="empty-state-body">
              <p className="eyebrow">A considered beginning</p>
              <h3>{hasActiveFilters ? "No verified pieces match these filters." : "The catalogue is being prepared."}</h3>
              <p>Product imagery and editorial references are kept distinct. No pieces in this view have verified specifications and approved product-media mappings yet.</p>
              <Link className="text-link text-link--dark" href="/collections">Explore the collection index <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
