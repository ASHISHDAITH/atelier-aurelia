import assert from "node:assert/strict";
import test from "node:test";
import { getCanonicalOrigin, isHstsEnabled, isVerifiedCanonicalOrigin } from "./env-contract.ts";
import { evaluateIndexingGate, getPublicSitemapEntries } from "./indexing-policy.ts";
import { buildSecurityHeaders } from "./security-config.ts";

test("rejects placeholder, local, and non-HTTPS canonical origins", () => {
  assert.equal(isVerifiedCanonicalOrigin(undefined), false);
  assert.equal(isVerifiedCanonicalOrigin("http://atelier-aurelia.com"), false);
  assert.equal(isVerifiedCanonicalOrigin("https://atelier-aurelia.example"), false);
  assert.equal(isVerifiedCanonicalOrigin("https://localhost:3000"), false);
  assert.equal(isVerifiedCanonicalOrigin("https://staging.atelier-aurelia.invalid"), false);
  assert.equal(isVerifiedCanonicalOrigin("https://atelier-aurelia.com"), true);
  assert.equal(getCanonicalOrigin({}), "https://atelier-aurelia.example");
});

test("HSTS remains disabled unless explicitly enabled with a verified HTTPS canonical domain", () => {
  assert.equal(isHstsEnabled({}), false);
  assert.equal(isHstsEnabled({ ATELIER_ENABLE_HSTS: "true" }), false);
  assert.equal(
    isHstsEnabled({ ATELIER_ENABLE_HSTS: "true", ATELIER_CANONICAL_ORIGIN: "https://atelier-aurelia.example" }),
    false
  );
  assert.equal(
    isHstsEnabled({ ATELIER_ENABLE_HSTS: "true", ATELIER_CANONICAL_ORIGIN: "https://atelier-aurelia.com" }),
    true
  );

  const localHeaders = buildSecurityHeaders({ enableHsts: false });
  assert.equal(localHeaders.some((h) => h.key === "Strict-Transport-Security"), false);
  assert.ok(localHeaders.some((h) => h.key === "Content-Security-Policy"));
  assert.equal(localHeaders.some((h) => h.key === "Cross-Origin-Opener-Policy" && h.value === "same-origin"), true);
  assert.equal(localHeaders.some((h) => h.key === "Cross-Origin-Resource-Policy" && h.value === "same-origin"), true);

  const hstsHeaders = buildSecurityHeaders({ enableHsts: true });
  const hsts = hstsHeaders.find((h) => h.key === "Strict-Transport-Security");
  assert.equal(hsts?.value, "max-age=31536000");
  assert.equal(hsts?.value.includes("includeSubDomains"), false);
  assert.equal(hsts?.value.includes("preload"), false);
});

test("prelaunch indexing gate keeps robots Disallow:/ and sitemap empty until all release gates pass", () => {
  const defaultGate = evaluateIndexingGate({});
  assert.equal(defaultGate.indexable, false);
  assert.equal(defaultGate.robotsDisallowAll, true);
  assert.equal(defaultGate.sitemapEnabled, false);
  assert.deepEqual(getPublicSitemapEntries({}), []);

  const missingPhase28 = evaluateIndexingGate({
    ATELIER_CANONICAL_ORIGIN: "https://atelier-aurelia.com",
    ATELIER_ENABLE_HSTS: "true",
    ATELIER_ALLOW_SEARCH_INDEXING: "true",
  });
  assert.equal(missingPhase28.indexable, false);
  assert.deepEqual(getPublicSitemapEntries({
    ATELIER_CANONICAL_ORIGIN: "https://atelier-aurelia.com",
    ATELIER_ENABLE_HSTS: "true",
    ATELIER_ALLOW_SEARCH_INDEXING: "true",
  }), []);
});

test("when launch gate is passed, sitemap excludes private routes, search, selection, aliases, and unverified products", () => {
  const approvedEnv = {
    ATELIER_CANONICAL_ORIGIN: "https://atelier-aurelia.com",
    ATELIER_ENABLE_HSTS: "true",
    ATELIER_ALLOW_SEARCH_INDEXING: "true",
    ATELIER_PHASE28_LAUNCH_APPROVED: "true",
  };
  const entries = getPublicSitemapEntries(approvedEnv, []);
  assert.ok(entries.length > 0);
  const urls = entries.map((e) => e.url);
  assert.ok(urls.includes("https://atelier-aurelia.com/"));
  assert.ok(urls.includes("https://atelier-aurelia.com/collections"));
  assert.equal(urls.some((u) => u.includes("/search")), false);
  assert.equal(urls.some((u) => u.includes("/selection")), false);
  assert.equal(urls.some((u) => u.includes("/collections/gifting")), false);
  assert.equal(urls.some((u) => u.includes("/products/")), false);
});
