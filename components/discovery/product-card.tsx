import Image from "next/image";
import Link from "next/link";
import type { VerifiedProduct } from "@/lib/catalogue";
import { formatVerifiedPrice } from "@/lib/discovery";
import { QuickDossier } from "./quick-dossier";
import { AddToSelection } from "@/components/selection/selection-provider";
import type { ProductImage } from "./types";

export function ProductCard({ product, image }: { product: VerifiedProduct; image: ProductImage }) {
  return (
    <article className="product-card">
      <Link aria-label={"View " + product.name} className="product-card-image" href={"/products/" + product.slug}>
        <Image alt={image.alt} fill sizes="(max-width: 767px) 46vw, (max-width: 1199px) 31vw, 23vw" src={image.src} />
        <span className="product-card-open" aria-hidden="true">View details ↗</span>
      </Link>
      <div className="product-card-copy">
        <p className="product-sku">{product.sku}</p>
        <h3><Link href={"/products/" + product.slug}>{product.name}</Link></h3>
        {formatVerifiedPrice(product) ? <p className="product-card-price">{formatVerifiedPrice(product)}</p> : null}
        <p className="product-summary">{product.seo.description}</p>
        <div className="product-card-actions">
          <Link className="product-details-link" href={"/products/" + product.slug}>Discover the piece</Link>
          <AddToSelection product={product} />
          <QuickDossier image={image} product={product} />
        </div>
      </div>
    </article>
  );
}
