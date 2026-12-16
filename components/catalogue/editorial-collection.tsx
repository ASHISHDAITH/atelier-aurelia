"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { editorialAssets, isClearedEditorialAsset, labelFor, type EditorialAsset } from "@/lib/catalogue";

const facets = [
  ["audiences", "Audience"], ["types", "Form"], ["metals", "Metal appearance"],
  ["gemstones", "Stone appearance"], ["occasions", "Occasion"],
] as const;
type FacetKey = (typeof facets)[number][0];
type SelectedFacets = Partial<Record<FacetKey, string>>;

export function EditorialCollection({ slug }: { slug: string }) {
  const [selected, setSelected] = useState<SelectedFacets>({});
  const assets = useMemo(
    () => editorialAssets.filter((asset) => isClearedEditorialAsset(asset) && asset.collectionSlugs.includes(slug)),
    [slug]
  );
  if (!assets.length) return null;
  const options = (key: FacetKey) => [...new Set(assets.flatMap((asset) => asset[key]))].filter((value) => value !== "unassigned");
  const visible = assets.filter((asset) => facets.every(([key]) => {
    const value = selected[key];
    return !value || asset[key].includes(value as never);
  }));

  return (
    <section aria-labelledby="visual-references-title" className="catalogue-section section-wrap">
      <div className="catalogue-section-heading">
        <div>
          <p className="eyebrow">Visual references</p>
          <h2 className="section-title" id="visual-references-title">A closer <em>look.</em></h2>
        </div>
        <p className="catalogue-section-intro">These are editorial concepts, not live products. Labels and filters describe visual impressions only.</p>
      </div>

      <div aria-label="Filter visual references by suggested theme" className="catalogue-filters">
        {facets.map(([key, title]) => {
          const values = options(key);
          return values.length ? (
            <label className="catalogue-filter" key={key}>
              <span>{title}</span>
              <select aria-label={`Filter by ${title.toLowerCase()}`} onChange={(event) => setSelected((state) => ({ ...state, [key]: event.target.value || undefined }))} value={selected[key] ?? ""}>
                <option value="">All</option>
                {values.map((value) => <option key={value} value={value}>{labelFor(value)}</option>)}
              </select>
            </label>
          ) : null;
        })}
        {Object.values(selected).some(Boolean) ? <button className="catalogue-reset" onClick={() => setSelected({})} type="button">Clear filters</button> : null}
      </div>

      <p className="catalogue-result-count" aria-live="polite">{visible.length} visual {visible.length === 1 ? "reference" : "references"}</p>
      {visible.length ? <div className="catalogue-grid">
        {visible.map((asset: EditorialAsset) => (
          <article className="catalogue-card" key={asset.id}>
            <div className="catalogue-image"><Image alt={asset.alt} fill sizes="(max-width: 767px) 46vw, (max-width: 1023px) 43vw, 30vw" src={asset.image} /></div>
            <div className="catalogue-card-copy">
              <p className="catalogue-card-id">{asset.id} · Editorial study</p>
              <h3>{asset.title}</h3>
              <p>{asset.visualNote}</p>
              <div aria-label="Suggested visual themes" className="catalogue-tags">
                {[...asset.types, ...asset.metals.filter((item) => item !== "unassigned"), ...asset.gemstones.filter((item) => item !== "unassigned")].map((tag) => <span key={tag}>{labelFor(tag)}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div> : <p className="catalogue-empty">No visual references match those themes. Clear one or more filters to see the wider edit.</p>}
      <p className="catalogue-disclaimer">Stone, metal, audience, item identity, specifications, price, availability, certification and usage rights are not verified. Nothing shown here is offered for sale.</p>
    </section>
  );
}
