import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { allCollectionJourneys, getJourneyPath } from "@/lib/collection-discovery";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Search the Edit",
  description: "Search editorial collections and discovery paths in the Atelier Aurelia concept demo.",
  robots: { index: false, follow: true },
};

type SearchPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function matchingEditorialPaths(queryText: string) {
  const normalized = queryText.trim().toLowerCase();
  if (!normalized) return [];

  const matchedCollections = collections
    .filter((item) =>
      `${item.label} ${item.title} ${item.eyebrow} ${item.introduction}`.toLowerCase().includes(normalized)
    )
    .map((item) => ({
      href: `/collections/${item.slug}`,
      label: item.label,
      context: `Collection · ${item.title}`,
    }));

  const matchedJourneys = allCollectionJourneys
    .filter((journey) =>
      `${journey.title} ${journey.group} ${journey.intro}`.toLowerCase().includes(normalized)
    )
    .map((journey) => ({
      href: getJourneyPath(journey),
      label: journey.title,
      context: journey.group,
    }));

  return [...matchedCollections, ...matchedJourneys].slice(0, 8);
}

async function SearchResults({ searchParams }: SearchPageProps) {
  const query = await searchParams;
  const queryValue = typeof query.q === "string" ? query.q.slice(0, 80) : "";
  const jewellery = collections.find((collection) => collection.slug === "jewellery");
  if (!jewellery) return null;
  const editorialMatches = matchingEditorialPaths(queryValue);

  return (
    <>
      <section className="search-hero section-wrap" style={{ paddingTop: 0 }}>
        <form action="/search" className="search-form" method="get" role="search">
          <label htmlFor="catalogue-search">Search the concept edit</label>
          <div><input autoComplete="off" defaultValue={queryValue} id="catalogue-search" maxLength={80} name="q" placeholder="Try a collection, jewellery form or style" type="search" /><button className="button button--dark" type="submit">Search</button></div>
        </form>
        {queryValue ? <p className="search-query-note">Showing results for “{queryValue}”. Matches are based on editorial collection names and descriptions. No live product catalogue is available.</p> : null}
        {editorialMatches.length ? (
          <div aria-label="Matching editorial collections" className="search-editorial-matches">
            <p className="eyebrow">Editorial collections &amp; discovery paths (not live product listings)</p>
            <ul className="search-editorial-match-list">
              {editorialMatches.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <strong>{item.label}</strong>
                    <span>{item.context}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
      <ProductDiscovery actionPath="/search" assets={editorialAssets} collection={jewellery} products={verifiedProducts} query={query} />
    </>
  );
}

function SearchFallback() {
  return <section aria-live="polite" className="search-hero section-wrap" style={{ minHeight: "42rem" }}><p>Preparing catalogue search…</p></section>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="search-hero section-wrap" style={{ paddingBottom: "1.25rem" }}>
          <p className="eyebrow">A more personal search</p>
          <h1 className="section-title">Find what <em>speaks to you.</em></h1>
        </section>
        <Suspense fallback={<SearchFallback />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
        <p className="search-footnote section-wrap"><Link href="/collections">Browse all collections <span aria-hidden="true">→</span></Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
