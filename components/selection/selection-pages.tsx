"use client";

import Image from "next/image";
import Link from "next/link";
import { getFreeEditorialAsset } from "@/lib/free-editorial-media";
import { formatAvailability, formatComparisonPrice, formatGemstones, formatProductMaterial, formatSpecifications, MAX_SELECTION_SIZE } from "@/lib/selection";
import { useSelection } from "./selection-provider";

export function SelectionPageContent() {
  const { selectedProducts, count, remove, clear, canCompare } = useSelection();
  return <section className="selection-page section-wrap">
    <p className="eyebrow">A private edit · {count}/{MAX_SELECTION_SIZE}</p>
    <h1 className="section-title">Your <em>selection.</em></h1>
    <p className="selection-intro">Keep a considered edit of verified Atelier Aurelia creations on this browser. Your selection is saved on this browser only. It is not sent to Atelier Aurelia.</p>
    {selectedProducts.length ? <>
      <div className="selection-page-actions">{canCompare ? <Link className="button button--dark" href="/selection/compare">Compare selection</Link> : <button className="button button--dark is-disabled" disabled type="button">Compare selection</button>}<button className="selection-clear" onClick={clear} type="button">Clear selection</button></div>
      <ul className="selection-grid" id="selection-items">{selectedProducts.map(({ product, image }) => <li className="selection-card" key={product.productId}>
        <Link className="selection-card-image" href={`/products/${product.slug}`}><Image alt={image.alt} fill sizes="(max-width: 767px) 80vw, (max-width: 1199px) 40vw, 25vw" src={image.src} /></Link>
        <p className="product-sku">{product.sku}</p><h2><Link href={`/products/${product.slug}`}>{product.name}</Link></h2>
        <p>{product.seo.description}</p><button aria-label={`Remove ${product.name} from selection`} className="selection-remove" onClick={() => remove(product.productId)} type="button">Remove from selection</button>
      </li>)}</ul>
    </> : (() => {
      const showcase = getFreeEditorialAsset("OEI-0143");
      return (
        <div className={`selection-empty-state${showcase ? " selection-empty-state--with-media" : ""}`}>
          {showcase ? (
            <div className="empty-state-media">
              <div className="empty-state-frame">
                <Image
                  alt={showcase.alt}
                  fill
                  sizes="(max-width: 767px) 80vw, 24rem"
                  loading="eager"
                  src={showcase.image}
                  style={{ objectPosition: showcase.focalPoint.desktop }}
                />
              </div>
              <p className="empty-state-caption">Editorial visual study · Not saved as a product record</p>
            </div>
          ) : null}
          <div className="empty-state-body">
            <p className="eyebrow">A considered beginning</p>
            <h2>No pieces in your selection yet.</h2>
            <p>Pieces can be added here when verified products are available. Editorial references remain separate and cannot be saved as products.</p>
            <Link className="text-link text-link--dark" href="/collections">Explore the collections <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      );
    })()}
  </section>;
}

export function SelectionComparisonContent() {
  const { selectedProducts, count, remove } = useSelection();
  if (selectedProducts.length < 2) {
    const compareShowcase = getFreeEditorialAsset("OEI-0152");
    return <section className="selection-page section-wrap">
      <p className="eyebrow">A closer consideration</p><h1 className="section-title">Compare <em>pieces.</em></h1>
      <div className={`selection-empty-state${compareShowcase ? " selection-empty-state--with-media" : ""}`}>
        {compareShowcase ? (
          <div className="empty-state-media">
            <div className="empty-state-frame">
              <Image
                alt={compareShowcase.alt}
                fill
                sizes="(max-width: 767px) 80vw, 24rem"
                loading="eager"
                src={compareShowcase.image}
                style={{ objectPosition: compareShowcase.focalPoint.desktop }}
              />
            </div>
            <p className="empty-state-caption">Editorial visual study · Comparison requires verified pieces</p>
          </div>
        ) : null}
        <div className="empty-state-body">
          <p className="eyebrow">Private comparison</p>
          <h2>{selectedProducts.length ? "Select one more verified piece." : "Your selection is not ready to compare."}</h2>
          <p>Comparison becomes available when two or more verified creations are in your selection. No editorial imagery is used as product data.</p>
          <Link className="text-link text-link--dark" href="/selection">Return to your selection <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>;
  }

  const rows: { label: string; value: (product: (typeof selectedProducts)[number]["product"]) => string }[] = [
    { label: "SKU", value: (product) => product.sku || "Not provided" },
    { label: "Audience", value: (product) => product.audience || "Not provided" },
    { label: "Jewellery type", value: (product) => product.itemType || "Not provided" },
    { label: "Material and purity", value: formatProductMaterial },
    { label: "Gemstone, grade, weight and certificate", value: formatGemstones },
    { label: "Verified specifications", value: formatSpecifications },
    { label: "Occasions", value: (product) => product.occasions?.length ? product.occasions.join(", ") : "Not provided" },
    { label: "Public price", value: (product) => formatComparisonPrice(product.price) },
    { label: "Availability", value: (product) => formatAvailability(product.availability) },
  ];

  return <section className="selection-page section-wrap">
    <p className="eyebrow">Side by side · {count} verified pieces</p><h1 className="section-title">A closer <em>consideration.</em></h1>
    <p className="selection-intro">Documented details appear as recorded. Missing values are marked “Not provided”; no details are inferred from imagery.</p>
    <p className="selection-comparison-actions"><Link className="text-link text-link--dark" href="/selection">← Return to selection</Link></p>
    <div aria-label="Scrollable product comparison" className="comparison-scroll" role="region" tabIndex={0}>
      <table className="comparison-table">
        <thead><tr><th className="comparison-row-heading" scope="col">Verified details</th>{selectedProducts.map(({ product, image }) => <th className="comparison-product-heading" key={product.productId} scope="col">
          <Link className="comparison-image" href={`/products/${product.slug}`}><Image alt={image.alt} fill sizes="(max-width: 767px) 38vw, 18rem" src={image.src} /></Link>
          <span className="product-sku">{product.sku}</span><Link className="comparison-product-name" href={`/products/${product.slug}`}>{product.name}</Link>
          <button aria-label={`Remove ${product.name} from selection`} className="selection-remove" onClick={() => remove(product.productId)} type="button">Remove</button>
        </th>)}</tr></thead>
        <tbody>{rows.map(({ label, value }) => <tr key={label}><th className="comparison-row-heading" scope="row">{label}</th>{selectedProducts.map(({ product }) => <td key={product.productId}>{value(product)}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="selection-privacy-note">Your selection is saved on this browser only. It is not sent to Atelier Aurelia.</p>
  </section>;
}
