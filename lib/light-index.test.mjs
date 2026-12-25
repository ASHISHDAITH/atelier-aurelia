import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const homeSource = readFileSync(new URL("../components/home/editorial-home.tsx", import.meta.url), "utf8");
const componentSource = readFileSync(new URL("../components/home/light-index.tsx", import.meta.url), "utf8");
const styleSource = readFileSync(new URL("../components/home/light-index.module.css", import.meta.url), "utf8");
const mediaSource = readFileSync(new URL("./free-editorial-media.ts", import.meta.url), "utf8");

const studies = [
  { id: "OEI-0143", destination: "/collections/diamond" },
  { id: "OEI-0147", destination: "/collections/precious-metals" },
  { id: "OEI-0157", destination: "/discover/expression/sculptural-architectural" },
  { id: "OEI-0146", destination: "/collections/maison" },
];

test("Light Index uses four distinct approved local editorial studies and relevant routes", () => {
  assert.ok(homeSource.includes("<LightIndex studies={lightIndexStudies} />"));
  for (const study of studies) {
    const recordStart = mediaSource.indexOf(`id: "${study.id}"`);
    assert.notEqual(recordStart, -1, `Expected a media record for ${study.id}`);
    const record = mediaSource.slice(recordStart, recordStart + 600);
    assert.match(record, /publicationStatus: "approved-editorial-use"/, `${study.id} must be approved for editorial use`);
    assert.ok(homeSource.includes(study.id), `Expected ${study.id} to be curated for the Light Index`);
    assert.ok(homeSource.includes(study.destination), `Expected a valid editorial destination for ${study.id}`);
  }
});

test("Light Index controls expose selected state and an accessible group name", () => {
  assert.ok(componentSource.includes('aria-label="Choose a light study"'));
  assert.ok(componentSource.includes('role="group"'));
  assert.ok(componentSource.includes('aria-pressed={selected}'));
  assert.ok(componentSource.includes('aria-live="polite"'));
  assert.ok(componentSource.includes("key={study.id}"));
});

test("Light Index respects reduced-motion preferences and labels imagery as editorial reference", () => {
  assert.ok(styleSource.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(componentSource.includes("Images are editorial references"));
  assert.ok(componentSource.includes('alt={active.alt}'));
});
