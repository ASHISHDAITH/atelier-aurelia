import { isHstsEnabled } from "./env-contract.ts";

export const ENFORCED_CONTENT_SECURITY_POLICY =
  "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self'";

export function buildSecurityHeaders(options: { enableHsts?: boolean } = {}) {
  const headers: { key: string; value: string }[] = [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
    { key: "Content-Security-Policy", value: ENFORCED_CONTENT_SECURITY_POLICY },
  ];
  if (options.enableHsts) {
    // Enable max-age only for verified production HTTPS traffic; omit includeSubDomains/preload until subdomain architecture is verified.
    headers.push({ key: "Strict-Transport-Security", value: "max-age=31536000" });
  }
  return headers;
}

export const securityHeaders = buildSecurityHeaders({ enableHsts: isHstsEnabled() });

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
