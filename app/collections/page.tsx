import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections, isClearedEditorialAsset } from "@/lib/catalogue";
import {
  collectionDiscoveryTaxonomy,
  collectionDiscoveryLabels,
  currentEditEditionLabel,
  currentEditJourneys,
  filterEditorialAssets,
  hasEditorialDiscoveryFilters,
  occasionJourneys,
  parseEditorialDiscoveryFilters,
  wearerJourneys,
  expressionJourneys,
  getJourneyPath,
  type CollectionJourney,
} from "@/lib/collection-discovery";
import { getFreeEditorialAsset, getFreeEditorialAssetsForJourney } from "@/lib/free-editorial-media";

const collectionCardImageId: Partial<Record<string, string>> = {
  women: "FEI-0039",
  men: "OEI-0002",
  kids: "OEI-0013",
  gifts: "FEI-0035",
  diamond: "FEI-0026",
  emerald: "FEI-0040",
  ruby: "OEI-0005",
  sapphire: "OEI-0008",
  pearls: "FEI-0018",
  "precious-metals": "FEI-0031",
  heritage: "OEI-0006",
  "high-jewellery": "FEI-0014",
  silver: "FEI-0023",
  platinum: "OEI-0009",
};

export const metadata: Metadata = {
  title: "Collections & Discovery",
  description: "Explore Atelier Aurelia through wearer, occasion, personal expression and the current editorial edit.",
};

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function JourneyList({ title, note, journeys, id }: { title: string; note: string; journeys: typeof wearerJourneys; id: string }) {
  const tone = id === "discover-by-occasion" ? "discovery-index-section--light" : "discovery-index-section--dark";
  return (
    <section aria-labelledby={`${id}-title`} className={`discovery-index-section section-wrap ${tone}`} id={id}>
      <div className="discovery-index-heading">
        <div><p className="eyebrow">Curated paths</p><h2 id={`${id}-title`}>{title}</h2></div>
        <p>{note}</p>
      </div>
      <nav aria-label={title} className="discovery-feature-grid">
        {journeys.map((journey) => <JourneyFeatureCard journey={journey} key={journey.slug} />)}
      </nav>
    </section>
  );
}

function JourneyFeatureCard({ journey }: { journey: CollectionJourney }) {
  const freeAsset = getFreeEditorialAssetsForJourney(journey.dimension, journey.slug)[0];
  const displaySrc = freeAsset?.image;

  return (
    <Link className={`discovery-feature-card${displaySrc ? "" : " discovery-feature-card--unmapped"}`} href={getJourneyPath(journey)}>
      <span className="discovery-feature-image">
        {displaySrc ? (
          <Image
            alt=""
            fill
            sizes="(max-width: 767px) 88vw, (max-width: 1099px) 44vw, 30vw"
            src={displaySrc}
            style={freeAsset ? { objectPosition: freeAsset.focalPoint.desktop } : undefined}
          />
        ) : (
          <span aria-hidden="true" className="discovery-feature-placeholder"><i /><i /><i /><small>{journey.title}</small></span>
        )}
      </span>
      <span className="discovery-feature-copy"><strong>{journey.title}</strong><small>{journey.intro}</small><span aria-hidden="true">↗</span></span>
    </Link>
  );
}

async function EditorialCrossFilter({ searchParams }: PageProps) {
  const filters = parseEditorialDiscoveryFilters(await searchParams);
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

function EditorialCrossFilterFallback() {
  return <section aria-live="polite" className="editorial-cross-filter section-wrap"><p className="eyebrow">Editorial discovery</p><p>Preparing the cross-collection filter…</p></section>;
}

export default function CollectionsIndexPage({ searchParams }: PageProps) {
  const heroCoverAsset = getFreeEditorialAsset("OEI-0006");
  const feature = currentEditJourneys.find((journey) => journey.slug === "sculptural-forms");
  const featureAsset = getFreeEditorialAsset("OEI-0007");
  const heritageAsideAsset = getFreeEditorialAsset("OEI-0014");

  return (
    <>
      <SiteHeader />
      <main className="collections-discovery-page" id="main-content" tabIndex={-1}>
        <section className="collection-index-hero section-wrap">
          <div className="collection-index-hero-copy">
            <p className="eyebrow">The House of Light · Collections</p>
            <h1 className="section-title">A collection of <em>perspectives.</em></h1>
            <p>Enter through a person, a moment or a point of view. These editorial paths bring existing collection ideas together; product listings appear only when verified catalogue records are approved.</p>
            <a className="text-link text-link--light" href="#discover-by-wearer">Begin exploring <span aria-hidden="true">↓</span></a>
          </div>
          {heroCoverAsset ? (
            <div className="collection-index-hero-media">
              <Image
                alt={heroCoverAsset.alt}
                fill
                priority
                sizes="(max-width: 767px) 92vw, 44vw"
                src={heroCoverAsset.image}
                style={{ objectPosition: heroCoverAsset.focalPoint.desktop }}
              />
            </div>
          ) : null}
        </section>

        <JourneyList id="discover-by-wearer" title="By wearer" note="Editorial audience groupings are invitations to explore, not claims about fit, age suitability or product availability." journeys={wearerJourneys} />

        <section aria-labelledby="occasion-title" className="discovery-index-section discovery-index-section--light section-wrap" id="discover-by-occasion">
          <div className="discovery-index-heading"><div><p className="eyebrow">For the moments that matter</p><h2 id="occasion-title">By occasion</h2></div><p>Occasion routes are curated as editorial concepts. No service, delivery commitment or product suitability is implied.</p></div>
          {["Everyday & personal style", "Love & relationships", "Wedding, considered by role", "Celebrations", "Gifting"].map((group) => (
            <div className="occasion-index-group" key={group}>
              <h3>{group}</h3>
              {(() => {
                const featured = occasionJourneys.filter((journey) => journey.group === group).find((journey) => getFreeEditorialAssetsForJourney("occasion", journey.slug).length > 0);
                return featured ? <div className="occasion-feature"><JourneyFeatureCard journey={featured} /></div> : null;
              })()}
              <nav aria-label={group} className="discovery-index-list discovery-index-list--compact">
                {occasionJourneys.filter((journey) => journey.group === group).map((journey, index) => (
                  <Link className="discovery-index-link" href={getJourneyPath(journey)} key={journey.slug}>
                    <span className="discovery-index-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{journey.title}</strong><small>{journey.intro}</small></span><span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </section>

        <JourneyList id="discover-by-expression" title="By expression" note="Personal style is fluid. These visual studies can be explored across wearer and occasion without age-based rules." journeys={expressionJourneys} />

        <section aria-labelledby="current-edit-title" className="current-edit-feature section-wrap" id="the-current-edit">
          <div className="current-edit-feature-copy"><p className="eyebrow">{currentEditEditionLabel}</p><h2 id="current-edit-title">THE <em>CURRENT</em> EDIT</h2><p>A dated editorial notebook for design directions in the wider jewellery conversation. These themes are curated manually; they are not sales rankings or claims about Atelier Aurelia customers.</p><Link className="text-link" href={feature ? getJourneyPath(feature) : "/discover/current-edit/sculptural-forms"}>Explore this edition <span aria-hidden="true">→</span></Link></div>
          {featureAsset ? <Link className="current-edit-feature-image" href={feature ? getJourneyPath(feature) : "/discover/current-edit/sculptural-forms"}><span className="sr-only">Explore Sculptural Forms — </span><Image alt="" fill sizes="(max-width: 767px) 100vw, 48vw" src={featureAsset.image} style={{ objectPosition: featureAsset.focalPoint.desktop }} /></Link> : null}
          <nav aria-label="Current Edit themes" className="current-edit-theme-list">{currentEditJourneys.map((journey, index) => <Link href={getJourneyPath(journey)} key={journey.slug}><span>{String(index + 1).padStart(2, "0")}</span>{journey.title}<span aria-hidden="true">↗</span></Link>)}</nav>
        </section>

        <Suspense fallback={<EditorialCrossFilterFallback />}><EditorialCrossFilter searchParams={searchParams} /></Suspense>

        <section aria-labelledby="existing-collections-title" className="existing-collections section-wrap">
          <div className="discovery-index-heading"><div><p className="eyebrow">The established catalogue taxonomy</p><h2 id="existing-collections-title">Existing collections</h2></div><p>Explore the collection routes recorded in the editorial archive. Appearance-led gemstone and metal groupings remain unverified visual studies.</p></div>
          <nav aria-label="All existing collections" className="collection-index-grid">{collections.filter((item) => item.slug !== "jewellery").map((item) => {
            const mappedId = collectionCardImageId[item.slug];
            const asset = mappedId ? getFreeEditorialAsset(mappedId) : undefined;
            return <Link className="collection-index-card" href={`/collections/${item.slug}`} key={item.slug}>
              <span className="collection-index-card-image">{asset ? <Image alt="" fill sizes="(max-width: 767px) 44vw, (max-width: 1099px) 30vw, 22vw" src={asset.image} style={{ objectPosition: asset.focalPoint.desktop }} /> : <span aria-hidden="true" className={`collection-artwork-placeholder collection-artwork-placeholder--${item.slug}`}><i /><i /><small>{item.label}</small></span>}</span>
              <span className="collection-index-card-copy"><small>{item.eyebrow}</small><strong>{item.label}</strong></span><span className="collection-index-card-arrow" aria-hidden="true">↗</span>
            </Link>;
          })}</nav>
        </section>

        <section className="maison-editorial-note section-wrap">
          <div className="maison-editorial-note-copy">
            <p className="eyebrow">House Heritage</p>
            <h2>A slower way to <em>discover.</em></h2>
            <p>Atelier Aurelia is presented as a study in light, line and form. Every path begins with editorial reference; product detail, rights and publication remain subject to verification.</p>
            <Link className="text-link text-link--light" href="/collections/maison">Explore heritage &amp; form <span aria-hidden="true">→</span></Link>
          </div>
          {heritageAsideAsset ? (
            <div className="maison-editorial-note-media">
              <Image
                alt={heritageAsideAsset.alt}
                fill
                sizes="(max-width: 767px) 92vw, 38vw"
                src={heritageAsideAsset.image}
                style={{ objectPosition: heritageAsideAsset.focalPoint.desktop }}
              />
            </div>
          ) : null}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
