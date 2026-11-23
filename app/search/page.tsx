import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Search the Catalogue",
  description: "Search verified Atelier Aurelia jewellery catalogue records.",
  robots: { index: false, follow: true },
};

type SearchPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function SearchResults({ searchParams }: SearchPageProps) {
  const query = await searchParams;
  const queryValue = typeof query.q === "string" ? query.q.slice(0, 80) : "";
  const jewellery = collections.find((collection) => collection.slug === "jewellery");
  if (!jewellery) return null;

  return (
    <>
      <section className="search-hero section-wrap">
        <p className="eyebrow">A more personal search</p>
        <h1 className="section-title">Find what <em>speaks to you.</em></h1>
        <form action="/search" className="search-form" method="get" role="search">
          <label htmlFor="catalogue-search">Search the verified catalogue</label>
          <div><input autoComplete="off" defaultValue={queryValue} id="catalogue-search" maxLength={80} name="q" placeholder="Try a jewellery form or gemstone" type="search" /><button className="button button--dark" type="submit">Search</button></div>
        </form>
        {queryValue ? <p className="search-query-note">Showing results for “{queryValue}”. Search terms are matched against approved catalogue details.</p> : null}
      </section>
      <ProductDiscovery actionPath="/search" assets={editorialAssets} collection={jewellery} products={verifiedProducts} query={query} />
    </>
  );
}

function SearchFallback() {
  return <section className="search-hero section-wrap"><p className="eyebrow">A more personal search</p><h1 className="section-title">Find what <em>speaks to you.</em></h1><p>Preparing catalogue search…</p></section>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<SearchFallback />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
        <p className="search-footnote section-wrap"><Link href="/collections">Browse all collections <span aria-hidden="true">→</span></Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
