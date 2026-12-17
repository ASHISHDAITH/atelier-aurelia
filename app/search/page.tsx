import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SearchResultsClient } from "@/components/discovery/search-results-client";

export const metadata: Metadata = {
  title: "Search the Edit",
  description: "Search editorial collections and discovery paths in the Atelier Aurelia concept demo.",
  robots: { index: false, follow: false },
};

function SearchFallback() {
  return <section aria-live="polite" className="search-hero section-wrap" style={{ minHeight: "42rem" }}><p>Preparing editorial search…</p></section>;
}

export default function SearchPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="search-hero section-wrap" style={{ paddingBottom: "1.25rem" }}>
          <p className="eyebrow">A more personal search</p>
          <h1 className="section-title">Find what <em>speaks to you.</em></h1>
        </section>
        <Suspense fallback={<SearchFallback />}>
          <SearchResultsClient />
        </Suspense>
        <p className="search-footnote section-wrap"><Link href="/collections">Browse all collections <span aria-hidden="true">→</span></Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
