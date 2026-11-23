import { NextResponse, type NextRequest } from "next/server";

// Keep this route allowlist in sync with validated, active catalogue records.
// The Phase 3 catalogue intentionally has no publishable products yet.
const publishedProductSlugs = new Set<string>();

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice("/products/".length);
  if (!publishedProductSlugs.has(slug)) {
    return new NextResponse("Product not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex" },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: "/products/:slug" };
