import { NextResponse, type NextRequest } from "next/server";
import { collectionRouteAliases, collectionRouteSlugs, publishedProductSlugs, securityHeaders } from "./lib/security-config";

const allowedCollections = new Set<string>([...collectionRouteSlugs, ...collectionRouteAliases]);
const allowedProducts = new Set<string>(publishedProductSlugs);

function notFoundResponse(message: string) {
  const response = new NextResponse(message, { status: 404 });
  response.headers.set("X-Robots-Tag", "noindex");
  for (const { key, value } of securityHeaders) response.headers.set(key, value);
  return response;
}

export function proxy(request: NextRequest) {
  const [section, slug, extra] = request.nextUrl.pathname.split("/").filter(Boolean);

  if (section === "collections") {
    if (slug === undefined) return NextResponse.next();
    if (extra !== undefined || !allowedCollections.has(slug)) return notFoundResponse("Collection not found");
    return NextResponse.next();
  }

  if (section === "products") {
    if (slug === undefined || extra !== undefined || !allowedProducts.has(slug)) {
      return notFoundResponse("Product not found");
    }
  }

  return NextResponse.next();
}

export const config = { matcher: ["/collections/:path*", "/products/:path*"] };
