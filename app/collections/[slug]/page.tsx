import type { Metadata } from "next";
import { Suspense, type CSSProperties } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialCollection } from "@/components/catalogue/editorial-collection";
import { EditorialFilms } from "@/components/catalogue/editorial-films";
import { MetHeritageArchive } from "@/components/catalogue/met-heritage-archive";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";
import { getFreeEditorialAsset, getFreeEditorialAssetsForCollection } from "@/lib/free-editorial-media";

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
  const freeCoverBySlug = {
    "high-jewellery": getFreeEditorialAsset("FEI-0014"),
    diamond: getFreeEditorialAsset("FEI-0015"),
    pearls: getFreeEditorialAsset("FEI-0018"),
    jewellery: getFreeEditorialAsset("FEI-0022"),
  } as const;
  const freeCover = freeCoverBySlug[slug as keyof typeof freeCoverBySlug];
  const editorialReferences = getFreeEditorialAssetsForCollection(slug);
  const coverImage = freeCover?.image ?? cover?.image;
  const freeCoverImageStyle = freeCover ? {
    "--collection-image-position-desktop": freeCover.focalPoint.desktop,
    "--collection-image-position-mobile": freeCover.focalPoint.mobile,
  } as CSSProperties : undefined;
  const isGiftCollection = slug === "gifts";
  const isHighJewelleryCollection = slug === "high-jewellery";
  const giftDesktopImage = cover && isGiftCollection ? getImageProps({ alt: "", fill: true, fetchPriority: "high", sizes: "100vw", src: cover.image }).props : null;
  const giftMobileImage = isGiftCollection ? getImageProps({ alt: "", fill: true, fetchPriority: "high", sizes: "100vw", src: "/media/phase2/aa-0001-mobile.jpg" }).props : null;
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className={`collection-hero${coverImage ? "" : " collection-hero--no-image"}${isGiftCollection ? " collection-hero--gifts" : ""}${isHighJewelleryCollection ? " collection-hero--high-jewellery" : ""}`} aria-labelledby="collection-title">
          {coverImage ? <div className="collection-hero-image">{isGiftCollection && giftDesktopImage && giftMobileImage ? <picture><source media="(max-width: 767px)" srcSet={giftMobileImage.srcSet} sizes={giftMobileImage.sizes} /><img {...giftDesktopImage} alt="" /></picture> : <Image alt="" fill loading="eager" fetchPriority="high" sizes="100vw" src={coverImage} style={freeCoverImageStyle} />}</div> : null}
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
        {editorialReferences.length ? <section aria-labelledby="collection-editorial-references-title" className="collection-editorial-references section-wrap">
          <div className="catalogue-section-heading">
            <div><p className="eyebrow">Editorial references</p><h2 className="section-title" id="collection-editorial-references-title">Selected visual studies</h2></div>
            <p className="catalogue-section-intro">These licensed photographs are illustrative references only. The depicted jewellery is not represented as Atelier Aurelia inventory, and no product, material, gemstone or availability claim is made.</p>
          </div>
          <div className="collection-editorial-reference-grid">{editorialReferences.map((asset) => <figure className="collection-editorial-reference" key={asset.id}>
            <div className={`collection-editorial-reference-image${asset.orientation === "landscape" ? " collection-editorial-reference-image--landscape" : ""}`}><Image alt={asset.alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1099px) 44vw, 30vw" src={asset.image} style={{
              "--collection-reference-position-desktop": asset.focalPoint.desktop,
              "--collection-reference-position-mobile": asset.focalPoint.mobile,
            } as CSSProperties} /></div>
            <figcaption><span className="catalogue-card-id">{asset.id} · {asset.id.startsWith("OEI-") ? `CC0 Public Domain · ${asset.contributor}` : "independent editorial photograph"}</span><p>{asset.alt}</p></figcaption>
          </figure>)}</div>
        </section> : null}
        <EditorialCollection slug={slug} />
        {slug === "maison" ? <MetHeritageArchive /> : null}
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
