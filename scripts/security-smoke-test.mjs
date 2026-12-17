import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseUrl = process.env.SECURITY_BASE_URL ?? "http://127.0.0.1:3005";
const requiredHeaders = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "cross-origin-opener-policy": "same-origin",
  "cross-origin-resource-policy": "same-origin",
};

async function request(path, method = "GET") {
  return fetch(new URL(path, baseUrl), { method, redirect: "manual" });
}

function verifyHeaders(response, path, { isImageOptimizer = false } = {}) {
  for (const [name, expected] of Object.entries(requiredHeaders)) {
    assert.equal(response.headers.get(name), expected, `${path} should return ${name}`);
  }
  const csp = response.headers.get("content-security-policy");
  if (isImageOptimizer) {
    assert.ok(
      csp?.includes("script-src 'none'") || csp?.includes("default-src 'self'"),
      `${path} should return an enforced or sandbox CSP`
    );
  } else {
    assert.ok(csp?.includes("default-src 'self'"), `${path} should return enforced CSP`);
    assert.ok(csp?.includes("frame-ancestors 'none'"), `${path} should disallow framing in CSP`);
    assert.ok(csp?.includes("object-src 'none'"), `${path} should block objects in CSP`);
  }
  assert.equal(response.headers.has("strict-transport-security"), false, "HSTS stays disabled until verified HTTPS production");
  assert.equal(response.headers.has("x-powered-by"), false, "framework version header should be disabled");
}

const pagePaths = ["/", "/collections", "/collections/gifts", "/search", "/a-route-that-does-not-exist"];
for (const path of pagePaths) {
  const response = await request(path);
  assert.ok([200, 404].includes(response.status), `${path} returned ${response.status}`);
  verifyHeaders(response, path);
  await response.body?.cancel();
}

const giftingAlias = await request("/collections/gifting");
assert.equal(giftingAlias.status, 308, "the gifting alias should redirect permanently to the canonical collection");
assert.equal(giftingAlias.headers.get("location"), "/collections/gifts");
verifyHeaders(giftingAlias, "/collections/gifting");
await giftingAlias.body?.cancel();

for (const path of ["/collections/not-a-real-collection", "/collections/%2e%2e%2fREADME.md"]) {
  const response = await request(path);
  assert.equal(response.status, 404, `${path} should return a genuine 404`);
  await response.body?.cancel();
}

const productResponse = await request("/products/phase4b-security-test-product");
assert.equal(productResponse.status, 404, "unknown products should return a genuine 404");
assert.equal(productResponse.headers.get("x-robots-tag"), "noindex");
verifyHeaders(productResponse, "/products/unknown");
await productResponse.body?.cancel();

const redirectProbe = await request("/?next=https%3A%2F%2Fattacker.invalid");
assert.equal(redirectProbe.status, 200, "unrecognized redirect-like query input must not redirect");
assert.equal(redirectProbe.headers.has("location"), false);
await redirectProbe.body?.cancel();

const xssPayload = '"><script>AA_SECURITY_CANARY()</script>';
const xssResponse = await request(`/search?q=${encodeURIComponent(xssPayload)}`);
assert.equal(xssResponse.status, 200);
const xssHtml = await xssResponse.text();
assert.equal(xssHtml.includes("<script>AA_SECURITY_CANARY()"), false, "search text must not become executable markup");
assert.equal(xssHtml.includes("AA_SECURITY_CANARY()"), false, "query values must not be reflected into static server HTML");

const searchClientSource = await readFile(new URL("../components/discovery/search-results-client.tsx", import.meta.url), "utf8");
assert.ok(searchClientSource.includes("query.q.slice(0, 80)"), "client search must cap query length at 80 characters");
assert.ok(searchClientSource.includes("maxLength={80}"), "client search input must enforce the 80-character limit");
assert.equal(searchClientSource.includes("dangerouslySetInnerHTML"), false, "client search must not inject query text as HTML");

const longQuery = "a".repeat(120);
const longQueryResponse = await request(`/search?q=${longQuery}`);
assert.equal(longQueryResponse.status, 200);
const longQueryHtml = await longQueryResponse.text();
assert.equal(longQueryHtml.includes(`value="${"a".repeat(81)}"`), false, "long query must not be reflected into server HTML");

const imageResponse = await request("/_next/image?url=%2Fmedia%2Fphase1%2Fhero-editorial-portrait.jpg&w=640&q=75");
assert.equal(imageResponse.status, 200, "known local media should remain optimizable");
assert.ok(imageResponse.headers.get("content-type")?.startsWith("image/"));
verifyHeaders(imageResponse, "Next image optimizer", { isImageOptimizer: true });
await imageResponse.body?.cancel();

const blockedImageResponse = await request("/_next/image?url=%2FREADME.md&w=64&q=75");
assert.equal(blockedImageResponse.status, 400, "the optimizer must reject local paths outside /media");
verifyHeaders(blockedImageResponse, "blocked Next image optimizer path", { isImageOptimizer: true });
await blockedImageResponse.body?.cancel();

for (const [path, contentType] of [
  ["/media/phase1/hero-editorial-portrait.jpg", "image/"],
  ["/media/phase1/model-wearing-diamond-necklace-editorial.mp4", "video/mp4"],
]) {
  const response = await request(path, "HEAD");
  assert.equal(response.status, 200, `${path} should remain available`);
  assert.ok(response.headers.get("content-type")?.startsWith(contentType));
  verifyHeaders(response, path);
}

const robotsRes = await request("/robots.txt");
assert.equal(robotsRes.status, 200, "/robots.txt should resolve");
const robotsBody = await robotsRes.text();
assert.ok(robotsBody.includes("Disallow: /"), "prelaunch robots.txt must retain Disallow: /");

const sitemapRes = await request("/sitemap.xml");
assert.equal(sitemapRes.status, 200, "/sitemap.xml should resolve");
const sitemapBody = await sitemapRes.text();
assert.equal(sitemapBody.includes("/products/"), false, "sitemap.xml must never list unpublished product URLs");

console.log("Security smoke checks passed: route 404s, redirect handling, escaped search, image allowlist, local media, robots/sitemap gates, and enforced response headers.");
