import test from "node:test";
import assert from "node:assert/strict";
import {
  canOfferHeroVideo,
  shouldMountHeroVideo,
  shouldPlayHeroVideo,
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

test("hero film plays only while explicitly requested and in view", () => {
  assert.equal(
    shouldPlayHeroVideo({
      allowed: true,
      requested: true,
      playbackWanted: true,
      inView: true,
      failed: false,
    }),
    true,
  );
  assert.equal(
    shouldPlayHeroVideo({
      allowed: true,
      requested: true,
      playbackWanted: false,
      inView: true,
      failed: false,
    }),
    false,
  );
  assert.equal(
    shouldPlayHeroVideo({
      allowed: true,
      requested: true,
      playbackWanted: true,
      inView: false,
      failed: false,
    }),
    false,
  );
});

test("failed playback never mounts or plays the video source", () => {
  assert.equal(
    shouldMountHeroVideo({ allowed: true, requested: true, failed: true }),
    false,
  );
  assert.equal(
    shouldPlayHeroVideo({
      allowed: true,
      requested: true,
      playbackWanted: true,
      inView: true,
      failed: true,
    }),
    false,
  );
});
