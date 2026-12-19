"use client";

import { useSearchParams } from "next/navigation";
import type { Collection, EditorialAsset, VerifiedProduct } from "@/lib/catalogue";
import { ProductDiscovery } from "./product-discovery";

export function QueryProductDiscovery({
  collection,
  products,
  assets,
}: {
  collection: Collection;
  products: VerifiedProduct[];
  assets: EditorialAsset[];
}) {
  const searchParams = useSearchParams();
  const query: Record<string, string | string[] | undefined> = {};
  for (const [key, value] of searchParams.entries()) {
    if (query[key] === undefined) {
      query[key] = value;
    } else if (Array.isArray(query[key])) {
      query[key].push(value);
    } else {
      query[key] = [query[key], value];
    }
  }

  return <ProductDiscovery assets={assets} collection={collection} products={products} query={query} />;
}
