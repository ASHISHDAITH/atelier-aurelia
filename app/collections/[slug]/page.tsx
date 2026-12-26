import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CollectionCover } from "@/components/catalogue/collection-cover";
import { EditorialCollection } from "@/components/catalogue/editorial-collection";
import { EditorialFilms } from "@/components/catalogue/editorial-films";
import { CollectionStory } from "@/components/catalogue/collection-story";
import { MetHeritageArchive } from "@/components/catalogue/met-heritage-archive";
import { RelatedCollections } from "@/components/catalogue/related-collections";
import { QueryProductDiscovery } from "@/components/discovery/query-product-discovery";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";
import {
  getCanonicalCollectionCoverAsset,
  getFreeEditorialAssetsForCollection,
} from "@/lib/free-editorial-media";

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

type CollectionPageProps = { params: Promise<{ slug: string }> };

function ProductDiscoveryFallback() {
  return <section aria-live="polite" className="product-discovery section-wrap"><p className="eyebrow">The catalogue</p><p>Preparing verified collection details…</p></section>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) return {};
  return { title: collection.seoTitle, description: collection.seoDescription, openGraph: { title: collection.seoTitle, description: collection.seoDescription } };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();

  const editorialReferences = getFreeEditorialAssetsForCollection(slug);
  const coverAsset = getCanonicalCollectionCoverAsset(slug);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Collections", href: "/collections" },
            { label: collection.label },
          ]}
        />
        <CollectionCover collection={collection} coverAsset={coverAsset} studyCount={editorialReferences.length} />
        <p className="catalogue-top-note section-wrap">Editorial imagery only. No verified product listings, stock, prices or specifications are shown.</p>
        <CollectionStory collection={collection} assets={editorialReferences} coverAssetId={coverAsset?.id} />
        <Suspense fallback={<ProductDiscoveryFallback />}>
          <QueryProductDiscovery assets={editorialAssets} collection={collection} products={verifiedProducts} />
        </Suspense>
        <EditorialCollection slug={slug} />
        {slug === "maison" ? <MetHeritageArchive /> : null}
        <EditorialFilms collectionSlug={slug} ids={collection.videoIds} />
        <RelatedCollections collections={collections} currentSlug={slug} />
      </main>
      <SiteFooter />
    </>
  );
}
