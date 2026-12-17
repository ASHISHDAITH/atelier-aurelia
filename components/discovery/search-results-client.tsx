"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";
import { allCollectionJourneys, getJourneyPath } from "@/lib/collection-discovery";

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

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const query = Object.fromEntries(searchParams.entries());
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
