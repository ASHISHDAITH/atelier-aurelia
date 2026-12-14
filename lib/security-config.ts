export const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  {
    key: "Content-Security-Policy-Report-Only",
    value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self'",
  },
] as const;

// Keep this fast Proxy allowlist synchronized with lib/catalogue.ts.
export const collectionRouteSlugs = [
  "women",
  "men",
  "kids",
  "gifts",
  "diamond",
  "emerald",
  "ruby",
  "sapphire",
  "pearls",
  "precious-metals",
  "high-jewellery",
  "maison",
  "jewellery",
  "silver",
  "platinum",
] as const;

// Explicit static aliases are allowed separately from canonical catalogue slugs.
export const collectionRouteAliases = ["gifting"] as const;

// No product is publishable until its record and media evidence are verified.
export const publishedProductSlugs = [] as const;
