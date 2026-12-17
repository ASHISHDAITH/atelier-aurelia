"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { isClearedEditorialAsset } from "@/lib/catalogue";
import {
  collectionDiscoveryTaxonomy,
  collectionDiscoveryLabels,
  filterEditorialAssets,
  hasEditorialDiscoveryFilters,
  parseEditorialDiscoveryFilters,
} from "@/lib/collection-discovery";

export function EditorialCrossFilterClient() {
  const searchParams = useSearchParams();
  const filters = parseEditorialDiscoveryFilters(Object.fromEntries(searchParams.entries()));
  const filteredAssets = filterEditorialAssets(filters).filter(isClearedEditorialAsset);
  const filterActive = hasEditorialDiscoveryFilters(filters);

  return (
    <section aria-labelledby="editorial-filters-title" className="editorial-cross-filter section-wrap" id="editorial-cross-filter">
      <div className="discovery-index-heading"><div><p className="eyebrow">One editorial archive · several paths</p><h2 id="editorial-filters-title">Explore across perspectives</h2></div><p>Combine only the editorial tags already recorded for the available imagery. These filters do not search a verified product catalogue.</p></div>
      <form action="/collections" className="editorial-filter-form" method="get">
        <label>Wearer<select name="wearer" defaultValue={filters.wearer}><option value="">Any wearer</option>{collectionDiscoveryTaxonomy.wearer.map((value) => <option key={value} value={value}>{collectionDiscoveryLabels[value]}</option>)}</select></label>
        <label>Occasion<select name="occasion" defaultValue={filters.occasion}><option value="">Any occasion</option>{collectionDiscoveryTaxonomy.occasion.map((value) => <option key={value} value={value}>{collectionDiscoveryLabels[value]}</option>)}</select></label>
        <label>Expression<select name="expression" defaultValue={filters.expression}><option value="">Any expression</option>{collectionDiscoveryTaxonomy.expression.map((value) => <option key={value} value={value}>{collectionDiscoveryLabels[value]}</option>)}</select></label>
        <label>Current Edit<select name="currentEdit" defaultValue={filters.currentEdit}><option value="">Any Current Edit</option>{collectionDiscoveryTaxonomy.currentEdit.map((value) => <option key={value} value={value}>{collectionDiscoveryLabels[value]}</option>)}</select></label>
        <div className="editorial-filter-actions"><button className="button" type="submit">Apply editorial filters</button>{filterActive ? <Link className="text-link" href="/collections#editorial-cross-filter">Clear filters</Link> : null}</div>
      </form>
      {filterActive ? <div aria-live="polite" className="editorial-filter-results"><p className="eyebrow">Selected editorial references</p>{filteredAssets.length ? <div className="editorial-filter-result-list">{filteredAssets.map((asset) => <Link href={`/collections/${asset.collectionSlugs[0] ?? "jewellery"}`} key={asset.id}><span className="editorial-filter-result-image"><Image alt="" fill sizes="(max-width: 767px) 88vw, (max-width: 1099px) 44vw, 28vw" src={asset.image} /></span><span>{asset.title}</span><small>{asset.visualNote}</small></Link>)}</div> : <p>No existing editorial reference matches every selected tag. Broaden or clear the filters. This does not indicate product availability.</p>}</div> : null}
    </section>
  );
}
