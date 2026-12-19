"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { FreeEditorialAsset } from "@/lib/free-editorial-media";

const INITIAL_DISPLAY_LIMIT = 18;

export function EditorialGallery({
  assets,
  titleId = "collection-editorial-references-title",
  eyebrow = "Curated visual archive",
  heading = "Selected jewellery studies",
  intro = "These licensed photographs and open-access museum plates are illustrative editorial studies. Depicted jewellery is not represented as verified Atelier Aurelia stock, and no unverified SKU, purity or availability claim is made.",
}: {
  assets: readonly FreeEditorialAsset[];
  titleId?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!assets.length) return null;

  const canExpand = assets.length > INITIAL_DISPLAY_LIMIT;
  const visibleAssets = expanded || !canExpand ? assets : assets.slice(0, INITIAL_DISPLAY_LIMIT);

  return (
    <section aria-labelledby={titleId} className="collection-editorial-references section-wrap">
      <div className="catalogue-section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title" id={titleId}>{heading}</h2>
        </div>
        <p className="catalogue-section-intro">{intro}</p>
      </div>

      <p className="catalogue-result-count" aria-live="polite">
        Showing {visibleAssets.length} of {assets.length} cleared visual {assets.length === 1 ? "study" : "studies"}
      </p>

      <div className="collection-editorial-reference-grid">
        {visibleAssets.map((asset, index) => (
          <figure className="collection-editorial-reference" key={asset.id}>
            <div
              className={`collection-editorial-reference-image${
                assets.length === 1 && asset.orientation === "landscape"
                  ? " collection-editorial-reference-image--landscape"
                  : ""
              }`}
            >
              <Image
                alt={asset.alt}
                fill
                sizes="(max-width: 639px) 92vw, (max-width: 1099px) 44vw, 30vw"
                src={asset.image}
                style={
                  {
                    "--collection-reference-position-desktop": asset.focalPoint.desktop,
                    "--collection-reference-position-mobile": asset.focalPoint.mobile,
                  } as CSSProperties
                }
              />
              <span aria-hidden="true" className="collection-editorial-plate-index">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <figcaption>
              <span className="catalogue-card-id">
                {asset.id} · {asset.id.startsWith("OEI-") ? `CC0 Public Domain · ${asset.contributor}` : "Editorial Study"}
              </span>
              <p>{asset.alt}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {canExpand ? (
        <div className="collection-editorial-expand">
          <button
            className="button button--champagne-outline"
            onClick={() => setExpanded((state) => !state)}
            type="button"
          >
            {expanded ? "Show focused curation (18)" : `Reveal full archive (${assets.length} studies)`}
          </button>
        </div>
      ) : null}
    </section>
  );
}
