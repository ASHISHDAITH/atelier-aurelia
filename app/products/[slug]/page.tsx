import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/discovery/product-gallery";
import { AddToSelection } from "@/components/selection/selection-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { editorialAssets, verifiedProducts } from "@/lib/catalogue";
import { buildVerifiedProductJsonLd } from "@/lib/catalogue-contract";
import { findPublishedProduct, formatVerifiedPrice, getApprovedProductImages, getApprovedProductVideos } from "@/lib/discovery";
import { getCanonicalOrigin } from "@/lib/env-contract";
import { publishedProductSlugs } from "@/lib/security-config";

export const dynamicParams = false;

export function generateStaticParams() {
  const publishedSlugs = verifiedProducts
    .filter((product) => product.status === "active")
    .map(({ slug }) => ({ slug }));
  // A static export requires at least one path for a dynamic route. This sentinel is never allowlisted and resolves to notFound().
  return publishedSlugs.length ? publishedSlugs : [{ slug: "__no-published-products__" }];
}

type ProductPageProps = { params: Promise<{ slug: string }> };

const allowlistedSlugs = new Set<string>(publishedProductSlugs);

function publishedProduct(slug: string) {
  if (!allowlistedSlugs.has(slug)) return undefined;
  const product = findPublishedProduct(verifiedProducts, slug);
  if (!product) return undefined;
  const images = getApprovedProductImages(product, editorialAssets);
  return images.length ? { product, images } : undefined;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = publishedProduct(slug);
  if (!item) return { title: "Product unavailable", robots: { index: false, follow: false } };
  return {
    title: item.product.seo.title,
    description: item.product.seo.description,
    openGraph: { title: item.product.seo.title, description: item.product.seo.description, images: [{ url: item.images[0].src, alt: item.images[0].alt }] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = publishedProduct(slug);
  if (!item) notFound();
  const { product, images } = item;
  const films = getApprovedProductVideos(product);
  const productJsonLd = buildVerifiedProductJsonLd(product, images, getCanonicalOrigin());

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {productJsonLd ? <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script> : null}
        <nav aria-label="Breadcrumb" className="breadcrumbs section-wrap"><Link href="/collections">Collections</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
        <article className="product-detail section-wrap">
          <ProductGallery images={images} name={product.name} />
          <div className="product-detail-copy">
            <p className="eyebrow">A verified creation · {product.sku}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-intro">{product.seo.description}</p>
            {formatVerifiedPrice(product) ? <p className="product-detail-price">{formatVerifiedPrice(product)}</p> : null}
            <dl className="product-specifications">
              <div><dt>Form</dt><dd>{product.itemType}</dd></div>
              {product.metal ? <div><dt>Material</dt><dd>{product.metal.material}{product.metal.purity ? " · " + product.metal.purity : ""}</dd></div> : null}
              {product.gemstones.map((stone) => <div key={stone.species + "-" + stone.evidenceId}><dt>Gemstone</dt><dd>{stone.species}{stone.grade ? " · " + stone.grade : ""}{stone.caratWeight ? " · " + stone.caratWeight + " ct" : ""}</dd></div>)}
              {product.specifications.map((spec) => <div key={spec.name}><dt>{spec.name}</dt><dd>{spec.value}{spec.unit ? " " + spec.unit : ""}</dd></div>)}
            </dl>
            <p className="product-evidence-note">Specifications shown are drawn from approved product records and supporting evidence.</p>
            <div className="product-detail-actions"><AddToSelection product={product} /><Link className="button button--dark" href="/collections">Explore the collections</Link></div>
            <div className="product-collection-links">{product.collectionSlugs.map((collection) => <Link href={"/collections/" + collection} key={collection}>{collection.replaceAll("-", " ")}</Link>)}</div>
          </div>
        </article>
        {films.length ? <section className="product-story section-wrap"><p className="eyebrow">The story behind the piece</p><h2 className="section-title">Craft, <em>considered.</em></h2><div className="product-film-grid">{films.map((film) => <figure key={film.id}><div className="film-frame"><Image alt="" fill sizes="(max-width: 767px) 90vw, 70vw" src={film.poster} /><video aria-label={film.placement} controls playsInline preload="none"><source src={film.src} type="video/mp4" />This editorial film could not be played. Its image remains available above.</video></div><figcaption>{film.note}</figcaption></figure>)}</div></section> : null}
        <section className="related-creations section-wrap"><div><p className="eyebrow">Continue exploring</p><h2 className="section-title">A related <em>study.</em></h2></div><Link href="/collections">Return to the collections <span aria-hidden="true">→</span></Link></section>
      </main>
      <SiteFooter />
    </>
  );
}
