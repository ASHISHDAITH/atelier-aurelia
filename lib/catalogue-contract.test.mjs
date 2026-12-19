import assert from "node:assert/strict";
import test from "node:test";
import { verifiedProducts } from "./catalogue.ts";
import {
  buildVerifiedProductJsonLd,
  evaluatePublicationGate,
  sanitizePublicProduct,
  validateCatalogueBatch,
} from "./catalogue-contract.ts";
import { getAllowlistedPublishedProducts } from "./discovery.ts";
import { publishedProductSlugs } from "./security-config.ts";

function fixtureRecord(overrides = {}) {
  return {
    recordId: "REC-TEST-0001",
    sku: "AA-WOM-RIN-00001",
    slug: "test-verified-solitaire-ring",
    name: "Test Verified Solitaire Ring",
    category: "rings",
    audience: "women",
    itemType: "ring",
    collectionSlugs: ["women", "diamond"],
    occasions: ["bridal"],
    description: "Isolated test fixture record demonstrating strict schema and gate checks.",
    metal: { material: "yellow-gold", purity: "18k", hallmark: "750", evidenceId: "EV-METAL-1" },
    gemstones: [{ species: "Natural Diamond", treatment: "none-disclosed", grade: "VS1", caratWeight: 0.75, certificationBody: "GIA", certificationId: "GIA-0001", evidenceId: "EV-GEM-1" }],
    measurements: [{ label: "Band width", value: 2.2, unit: "mm", evidenceId: "EV-SPEC-1" }],
    weightGrams: { value: 3.4, evidenceId: "EV-SPEC-1" },
    provenance: { originNote: "Verified fixture only", evidenceId: "EV-ID-1" },
    warranty: { summary: "Standard workshop inspection record", durationMonths: 24, evidenceId: "EV-ID-1" },
    price: { minorUnits: 425000, currency: "USD", priceApprovalEvidenceId: "EV-PRICE-1" },
    availability: "available",
    media: [
      {
        assetId: "PROD-TEST-001",
        role: "primary",
        rightsStatus: "cleared",
        rightsHolder: "Atelier Fixture Studio",
        licenceRef: "LIC-2026-TEST",
        licenceUrl: "https://atelier-aurelia.example/licenses/test",
        rightsEvidenceId: "EV-MEDIA-1",
      },
    ],
    evidence: [
      { fieldGroup: "product-identity", sourceRecordId: "EV-ID-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
      { fieldGroup: "specifications", sourceRecordId: "EV-SPEC-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
      { fieldGroup: "availability", sourceRecordId: "EV-AVAIL-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
      { fieldGroup: "metal-purity", sourceRecordId: "EV-METAL-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
      { fieldGroup: "gemstone-certification", sourceRecordId: "EV-GEM-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
      { fieldGroup: "pricing", sourceRecordId: "EV-PRICE-1", reviewerId: "REV-1", verifiedAt: "2026-12-14" },
    ],
    seo: { title: "Test Verified Solitaire Ring", description: "Isolated test fixture SEO description." },
    ownerApproval: {
      approvedBy: "Owner Signatory",
      authorityRole: "Managing Owner",
      approvalRef: "SIGN-OFF-2026-001",
      approvalDate: "2026-12-14",
      lastVerifiedAt: "2026-12-14",
    },
    publicationStatus: "ELIGIBLE FOR PUBLICATION",
    ...overrides,
  };
}

const allowlist = new Set(["test-verified-solitaire-ring"]);

test("production verifiedProducts and publishedProductSlugs remain strictly empty", () => {
  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual(publishedProductSlugs, []);
  assert.deepEqual(getAllowlistedPublishedProducts(verifiedProducts, new Set(publishedProductSlugs)), []);
});

test("approves properly verified and allowlisted test fixture and sanitizes private owner fields", () => {
  const decision = evaluatePublicationGate(fixtureRecord(), { allowlistedSlugs: allowlist });
  assert.equal(decision.eligible, true);
  assert.equal(decision.publicationDecision, "ELIGIBLE FOR PUBLICATION");
  const sanitized = sanitizePublicProduct(fixtureRecord(), allowlist);
  assert.ok(sanitized);
  assert.equal("ownerApproval" in sanitized, false);
  assert.equal(sanitized.evidence.every((e) => e.reviewerId === "verified-editorial-record"), true);
});

test("rejects missing owner approval metadata and keeps NOT VERIFIED default", () => {
  const decision = evaluatePublicationGate(fixtureRecord({ ownerApproval: null }), { allowlistedSlugs: allowlist });
  assert.equal(decision.eligible, false);
  assert.equal(decision.publicationDecision, "NOT VERIFIED");
  assert.ok(decision.missingEvidence.some((m) => m.includes("ownerApproval")));
});

test("rejects invalid SKU format", () => {
  const decision = evaluatePublicationGate(fixtureRecord({ sku: "FAKE-SKU-123" }), { allowlistedSlugs: allowlist });
  assert.equal(decision.eligible, false);
  assert.equal(decision.publicationDecision, "REJECTED");
  assert.ok(decision.issues.some((i) => i.includes("SKU")));
});

test("rejects missing price approval evidence when price is specified", () => {
  const rec = fixtureRecord();
  rec.evidence = rec.evidence.filter((e) => e.sourceRecordId !== "EV-PRICE-1");
  const decision = evaluatePublicationGate(rec, { allowlistedSlugs: allowlist });
  assert.equal(decision.eligible, false);
  assert.ok(decision.missingEvidence.some((m) => m.includes("EV-PRICE-1")));
});

test("rejects unsupported purity and contradictory metal-purity pairings", () => {
  const platinumWithKarat = evaluatePublicationGate(
    fixtureRecord({ metal: { material: "platinum", purity: "18k", evidenceId: "EV-METAL-1" } }),
    { allowlistedSlugs: allowlist }
  );
  assert.equal(platinumWithKarat.eligible, false);
  assert.equal(platinumWithKarat.publicationDecision, "REJECTED");
  assert.ok(platinumWithKarat.conflictingEvidence.some((c) => c.includes("contradicts material 'platinum'")));
});

test("rejects unsupported gemstone identity or missing treatment/certificate authority", () => {
  const noBody = evaluatePublicationGate(
    fixtureRecord({
      gemstones: [{ species: "Sapphire", treatment: "unknown", certificationId: "CERT-99", evidenceId: "EV-GEM-1" }],
    }),
    { allowlistedSlugs: allowlist }
  );
  assert.equal(noBody.eligible, false);
  assert.ok(noBody.issues.some((i) => i.includes("certificationBody")));
});

test("rejects held editorial/stock IDs and missing image rights evidence", () => {
  const heldEditorial = evaluatePublicationGate(
    fixtureRecord({
      media: [{ assetId: "AA-0031", role: "primary", rightsStatus: "cleared", licenceRef: "L1", licenceUrl: "https://atelier-aurelia.example/l", rightsEvidenceId: "R1" }],
    }),
    { allowlistedSlugs: allowlist }
  );
  assert.equal(heldEditorial.eligible, false);
  assert.equal(heldEditorial.publicationDecision, "REJECTED");
  assert.ok(heldEditorial.conflictingEvidence.some((c) => c.includes("UNKNOWN or HOLD")));

  const missingRights = evaluatePublicationGate(
    fixtureRecord({ media: [{ assetId: "PROD-1", role: "primary", rightsStatus: "pending" }] }),
    { allowlistedSlugs: allowlist }
  );
  assert.equal(missingRights.eligible, false);
});

test("detects duplicate SKUs, slugs, and recordIds across a batch", () => {
  const batch = validateCatalogueBatch(
    [fixtureRecord(), fixtureRecord({ slug: "second-slug", recordId: "REC-TEST-0002" })],
    new Set(["test-verified-solitaire-ring", "second-slug"])
  );
  assert.equal(batch.recordsRejected, 1);
  assert.equal(batch.conflictingEvidenceCount, 1);
});

test("rejects contradictory availability and malformed or unsafe markup input", () => {
  const noAvailEvidence = fixtureRecord();
  noAvailEvidence.evidence = noAvailEvidence.evidence.filter((e) => e.fieldGroup !== "availability");
  const availCheck = evaluatePublicationGate(noAvailEvidence, { allowlistedSlugs: allowlist });
  assert.equal(availCheck.eligible, false);
  assert.equal(availCheck.publicationDecision, "REJECTED");

  const xssAttempt = evaluatePublicationGate(fixtureRecord({ name: "<script>alert(1)</script>" }), { allowlistedSlugs: allowlist });
  assert.equal(xssAttempt.eligible, false);
  assert.equal(xssAttempt.publicationDecision, "REJECTED");

  const malformed = evaluatePublicationGate(null, { allowlistedSlugs: allowlist });
  assert.equal(malformed.eligible, false);
  assert.equal(malformed.publicationDecision, "REJECTED");
});

test("blocks valid records that are not set ELIGIBLE FOR PUBLICATION or not allowlisted", () => {
  const draftStatus = evaluatePublicationGate(fixtureRecord({ publicationStatus: "READY" }), { allowlistedSlugs: allowlist });
  assert.equal(draftStatus.eligible, false);
  assert.equal(draftStatus.publicationDecision, "AWAITING OWNER APPROVAL");

  const notAllowlisted = evaluatePublicationGate(fixtureRecord(), { allowlistedSlugs: new Set() });
  assert.equal(notAllowlisted.eligible, false);
  assert.equal(notAllowlisted.publicationDecision, "AWAITING OWNER APPROVAL");
});

test("emits Product JSON-LD only for verified allowlisted products and null when catalogue is empty", () => {
  assert.equal(buildVerifiedProductJsonLd(undefined, [], "https://atelier-aurelia.example"), null);
  const sanitized = sanitizePublicProduct(fixtureRecord(), allowlist);
  const ld = buildVerifiedProductJsonLd(sanitized, [{ src: "/media/verified/p1.webp" }], "https://atelier-aurelia.example");
  assert.ok(ld);
  assert.equal(ld["@type"], "Product");
  assert.equal(ld.sku, "AA-WOM-RIN-00001");
  assert.equal("aggregateRating" in ld, false);
  assert.equal("review" in ld, false);
});
