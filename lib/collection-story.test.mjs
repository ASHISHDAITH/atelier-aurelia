import test from "node:test";
import assert from "node:assert/strict";
import { collections } from "./catalogue.ts";
import { collectionStoryProfiles } from "./collection-story.ts";

test("every published collection route has its own editorial story profile", () => {
  const slugs = collections.map(({ slug }) => slug);
  assert.equal(new Set(slugs).size, slugs.length, "collection route slugs stay unique");
  for (const slug of slugs) {
    assert.ok(collectionStoryProfiles[slug], `missing story profile for ${slug}`);
    assert.ok(collectionStoryProfiles[slug].heading.length > 8, `${slug} needs a meaningful story heading`);
    assert.ok(collectionStoryProfiles[slug].introduction.length > 50, `${slug} needs editorial context`);
  }
});

test("collection stories use multiple compositions, not one repeated template", () => {
  const layouts = new Set(Object.values(collectionStoryProfiles).map(({ layout }) => layout));
  assert.ok(layouts.size >= 6, `expected at least six compositions, received ${layouts.size}`);
  for (const profile of Object.values(collectionStoryProfiles)) {
    assert.ok(["portrait", "sequence", "diptych", "monumental", "archive", "material", "cabinet"].includes(profile.layout));
    assert.ok(profile.theme);
    assert.ok(profile.chapter);
    assert.ok(profile.note);
  }
});

test("individual collection routes render the new story instead of the repeated gallery", async () => {
  const { readFile } = await import("node:fs/promises");
  const route = await readFile(new URL("../app/collections/[slug]/page.tsx", import.meta.url), "utf8");
  const cover = await readFile(new URL("../components/catalogue/collection-cover.tsx", import.meta.url), "utf8");
  assert.match(route, /<CollectionStory collection=\{collection\} assets=\{editorialReferences\}/);
  assert.doesNotMatch(route, /<EditorialGallery/);
  assert.match(cover, /href="#collection-story-heading"/);
});

test("editorial story component keeps image attribution and source records visible", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../components/catalogue/collection-story.tsx", import.meta.url), "utf8");
  assert.match(source, /asset\.sourcePage/);
  assert.match(source, /asset\.licenseUrl/);
  assert.match(source, /asset\.contributor/);
  assert.match(source, /<Credit asset=\{asset\} \/>/);
  assert.match(source, /Image/);
});
