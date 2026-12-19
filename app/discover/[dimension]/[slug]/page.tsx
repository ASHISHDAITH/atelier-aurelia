import type { Metadata } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isClearedEditorialAsset } from "@/lib/catalogue";
import { allCollectionJourneys, getCollectionJourney, getJourneyAssets, getJourneyCollections, getJourneyHref, getJourneyPath } from "@/lib/collection-discovery";
import { getFreeEditorialAssetsForJourney } from "@/lib/free-editorial-media";

type RouteParams = { dimension: string; slug: string };
type PageProps = { params: Promise<RouteParams> };

export function generateStaticParams() {
  return allCollectionJourneys.map((journey) => ({
    dimension: journey.dimension === "currentEdit" ? "current-edit" : journey.dimension,
    slug: journey.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { dimension, slug } = await params;
  const journey = getCollectionJourney(dimension, slug);
  if (!journey) return {};
  const title = journey.dimension === "currentEdit" ? `${journey.title} · The Current Edit` : journey.title;
  return { title, description: journey.intro, alternates: { canonical: getJourneyPath(journey) } };
}

export default async function DiscoveryJourneyPage({ params }: PageProps) {
  const { dimension, slug } = await params;
  const journey = getCollectionJourney(dimension, slug);
  if (!journey) notFound();

  const assets = getJourneyAssets(journey).filter(isClearedEditorialAsset);
  const featureAsset = assets[0];
  const supportingAssets = assets.slice(1);
  const editorialReferences = getFreeEditorialAssetsForJourney(journey.dimension, journey.slug);
  const leadFreeAsset = !featureAsset ? editorialReferences[0] : undefined;
  const relatedCollections = getJourneyCollections(journey);
  const relatedJourneyKeys = journey.continueWith ?? [];
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <nav aria-label="Breadcrumb" className="breadcrumbs section-wrap"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/collections">Collections</Link><span aria-hidden="true">/</span><span aria-current="page">{journey.title}</span></nav>
        <header className={`journey-hero section-wrap${featureAsset || leadFreeAsset ? " journey-hero--image" : ""}`}>
          <div className="journey-hero-copy">
            <p className="eyebrow">{journey.group}{journey.editionDate ? ` · Edition ${journey.editionDate}` : ""}</p>
            <h1>{journey.title}</h1>
            <p>{journey.intro}</p>
            <p className="journey-editorial-caveat">Editorial references only. Product identity, material, availability, suitability and media rights are not established by these images.</p>
          </div>
          {featureAsset ? (
            <figure className="journey-hero-image">
              <span className="journey-hero-frame">
                <Image alt={featureAsset.alt} fill priority sizes="(max-width: 767px) 100vw, 48vw" src={featureAsset.image} />
              </span>
              <figcaption>Editorial visual study · {featureAsset.id} · rights review pending</figcaption>
            </figure>
          ) : leadFreeAsset ? (
            <figure className="journey-hero-image">
              <span className="journey-hero-frame">
                <Image
                  alt={leadFreeAsset.alt}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 48vw"
                  src={leadFreeAsset.image}
                  style={{ objectPosition: leadFreeAsset.focalPoint.desktop }}
                />
              </span>
              <figcaption>Approved editorial study · {leadFreeAsset.id} · illustrative only</figcaption>
            </figure>
          ) : (
            <div aria-hidden="true" className="journey-hero-study"><span>{journey.group.toUpperCase()} / VISUAL STUDY</span><i /><i /><i /></div>
          )}
        </header>

        {supportingAssets.length || (!featureAsset && editorialReferences.length === 0) ? <section aria-labelledby="journey-visuals-title" className="journey-visuals section-wrap">
          <div className="discovery-index-heading"><div><p className="eyebrow">A visual study</p><h2 id="journey-visuals-title">{supportingAssets.length ? "Selected references" : "The editorial selection is taking shape"}</h2></div><p>{supportingAssets.length ? "Each reference is included through its existing editorial tags or a documented manual visual edit." : "There is no existing editorial reference mapped to this path yet. We have left the space open rather than implying product availability."}</p></div>
          {supportingAssets.length ? <div className="journey-asset-grid">{supportingAssets.map((asset) => <figure key={asset.id}><div><Image alt={asset.alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1099px) 44vw, 30vw" src={asset.image} /></div><figcaption><strong>{asset.title}</strong><span>{asset.visualNote}</span><small>{asset.id} · internal visual reference · rights review pending</small></figcaption></figure>)}</div> : <div className="journey-empty-state"><span className="eyebrow">No mapped references</span><p>As reviewed editorial material becomes available, this route can be curated with appropriate context. No products, prices or availability are represented here.</p></div>}
        </section> : null}

        {editorialReferences.length ? <section aria-labelledby="occasion-editorial-references-title" className="collection-editorial-references section-wrap">
          <div className="catalogue-section-heading">
            <div><p className="eyebrow">Approved editorial references</p><h2 className="section-title" id="occasion-editorial-references-title">Curated visual studies</h2></div>
            <p className="catalogue-section-intro">These independently licensed photographs illustrate mood and styling only. Depicted pieces are not Atelier Aurelia inventory, and no material, gemstone, suitability or product claim is made.</p>
          </div>
          <div className="collection-editorial-reference-grid">{editorialReferences.map((asset) => <figure className="collection-editorial-reference" key={asset.id}>
            <div className={`collection-editorial-reference-image${asset.orientation === "landscape" ? " collection-editorial-reference-image--landscape" : ""}`}><Image alt={asset.alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1099px) 44vw, 30vw" src={asset.image} style={{
              "--collection-reference-position-desktop": asset.focalPoint.desktop,
              "--collection-reference-position-mobile": asset.focalPoint.mobile,
            } as CSSProperties} /></div>
            <figcaption><span className="catalogue-card-id">{asset.id} · independent editorial photograph</span><p>{asset.alt}</p></figcaption>
          </figure>)}</div>
        </section> : null}

        {relatedCollections.length ? <section aria-labelledby="journey-collections-title" className="journey-related section-wrap"><div className="discovery-index-heading"><div><p className="eyebrow">From the current archive</p><h2 id="journey-collections-title">Related collections</h2></div><p>These links follow existing collection membership recorded in the editorial catalogue.</p></div><nav aria-label="Related existing collections" className="journey-related-links">{relatedCollections.map((collection) => <Link href={`/collections/${collection.slug}`} key={collection.slug}><strong>{collection.label}</strong><span>{collection.eyebrow}</span><span aria-hidden="true">↗</span></Link>)}</nav></section> : null}

        {relatedJourneyKeys.length ? <section aria-labelledby="journey-next-title" className="journey-next section-wrap"><div className="discovery-index-heading"><div><p className="eyebrow">A connected point of view</p><h2 id="journey-next-title">Continue exploring</h2></div><p>Move between wearer, occasion, expression and the current edit without restarting your discovery.</p></div><nav aria-label="Continue exploring discovery paths" className="journey-next-links">{relatedJourneyKeys.map((key) => { const [relatedDimension, relatedSlug] = key.split(":"); const related = getCollectionJourney(relatedDimension, relatedSlug); return related ? <Link href={getJourneyHref(key)} key={key}>{related.title}<span aria-hidden="true">→</span></Link> : null; })}</nav></section> : null}
        <p className="catalogue-top-note section-wrap">The verified product catalogue is currently empty. Editorial imagery is not a purchasable product listing.</p>
      </main>
      <SiteFooter />
    </>
  );
}
