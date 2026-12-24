import test from "node:test";
import assert from "node:assert/strict";
import {
  canOfferHeroVideo,
  shouldMountHeroVideo,
} from "./hero-media-policy.ts";

test("hero film is unavailable when reduced motion is preferred", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: true, saveData: false }),
    false,
  );
});

test("hero film is unavailable when data saver is enabled", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: false, saveData: true }),
    false,
  );
});

test("hero film can be offered when motion and data settings allow it", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: false, saveData: false }),
    true,
  );
});

test("hero film source is not mounted until the visitor requests playback", () => {
  assert.equal(
    shouldMountHeroVideo({ allowed: true, requested: false, failed: false }),
    false,
  );
  assert.equal(
    shouldMountHeroVideo({ allowed: true, requested: true, failed: false }),
    true,
  );
});

test("failed playback never mounts the video source again", () => {
  assert.equal(
    shouldMountHeroVideo({ allowed: true, requested: true, failed: true }),
    false,
  );
});
