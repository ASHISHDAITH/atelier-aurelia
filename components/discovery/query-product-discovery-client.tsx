"use client";

import { useSearchParams } from "next/navigation";
import type { Collection } from "@/lib/catalogue";
import { ProductDiscovery } from "@/components/discovery/product-discovery";
import { collections, editorialAssets, verifiedProducts } from "@/lib/catalogue";

export function QueryProductDiscoveryClient({ collection }: { collection: Collection }) {
  const searchParams = useSearchParams();
  const query = Object.fromEntries(searchParams.entries());
  return (
    <ProductDiscovery
      assets={editorialAssets}
      collection={collection}
      products={verifiedProducts}
      query={query}
    />
  );
}
