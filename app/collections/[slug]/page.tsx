import type { Metadata } from "next";
import { Suspense } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialCollection } from "@/components/catalogue/editorial-collection";
import { EditorialFilms } from "@/components/catalogue/editorial-films";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

type CollectionPageProps = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

async function QueryProductDiscovery({ collection, searchParams }: { collection: (typeof collections)[number]; searchParams: CollectionPageProps["searchParams"] }) {
  const query = await searchParams;
  return <ProductDiscovery assets={editorialAssets} collection={collection} products={verifiedProducts} query={query} />;
}

function ProductDiscoveryFallback() {
  return <section aria-live="polite" className="product-discovery section-wrap"><p className="eyebrow">The catalogue</p><p>Preparing verified collection details…</p></section>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) return {};
  return { title: collection.seoTitle, description: collection.seoDescription, openGraph: { title: collection.seoTitle, description: collection.seoDescription } };
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();

  const cover = editorialAssets.find((asset) => collection.featuredAssetIds.includes(asset.id));
  const isGiftCollection = slug === "gifts";
  const giftDesktopImage = cover && isGiftCollection ? getImageProps({ alt: "", fill: true, fetchPriority: "high", sizes: "100vw", src: cover.image }).props : null;
  const giftMobileImage = isGiftCollection ? getImageProps({ alt: "", fill: true, fetchPriority: "high", sizes: "100vw", src: "/media/phase2/aa-0001-mobile.jpg" }).props : null;
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className={`collection-hero${cover ? "" : " collection-hero--no-image"}${isGiftCollection ? " collection-hero--gifts" : ""}`} aria-labelledby="collection-title">
          {cover ? <div className="collection-hero-image">{isGiftCollection && giftDesktopImage && giftMobileImage ? <picture><source media="(max-width: 767px)" srcSet={giftMobileImage.srcSet} sizes={giftMobileImage.sizes} /><img {...giftDesktopImage} alt="" /></picture> : <Image alt="" fill loading="eager" fetchPriority="high" sizes="100vw" src={cover.image} />}</div> : null}
          <div className="collection-hero-shade" />
          <div className="collection-hero-copy">
            <p className="eyebrow">{collection.eyebrow}</p>
            <h1 id="collection-title">{collection.title}</h1>
            <p>{collection.introduction}</p>
            <Link className="text-link text-link--light" href="#product-discovery">Browse the collection <span aria-hidden="true">→</span></Link>
          </div>
          <p className="collection-hero-index">An editorial study · {collection.label}</p>
        </section>
        <p className="catalogue-top-note section-wrap">Editorial imagery only. No verified product listings, stock, prices or specifications are shown.</p>
        <Suspense fallback={<ProductDiscoveryFallback />}>
          <QueryProductDiscovery collection={collection} searchParams={searchParams} />
        </Suspense>
        <EditorialCollection slug={slug} />
        <EditorialFilms collectionSlug={slug} ids={collection.videoIds} />
        <nav aria-label="Explore other editorial collections" className="collection-neighbours section-wrap">
          <p className="eyebrow">Continue exploring</p>
          <div>{collections.filter((item) => item.slug !== slug).map((item) => <Link href={`/collections/${item.slug}`} key={item.slug}>{item.label}<span aria-hidden="true">→</span></Link>)}</div>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
