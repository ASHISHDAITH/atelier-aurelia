import test from "node:test";
import assert from "node:assert/strict";
import {
  canOfferHeroVideo,
  shouldMountHeroVideo,
  shouldPlayHeroVideo,
} from "./hero-media-policy.ts";

test("hero film respects reduced-motion preferences", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: true, saveData: false }),
    false,
  );
});

test("hero film respects data-saver preferences", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: false, saveData: true }),
    false,
  );
});

test("hero film is allowed for standard motion and data settings", () => {
  assert.equal(
    canOfferHeroVideo({ prefersReducedMotion: false, saveData: false }),
    true,
  );
});

test("video source mounts only after the hero has entered the viewport", () => {
  assert.equal(
    shouldMountHeroVideo({
      allowed: true,
      hasEnteredView: false,
      failed: false,
    }),
    false,
  );
  assert.equal(
    shouldMountHeroVideo({
      allowed: true,
      hasEnteredView: true,
      failed: false,
    }),
    true,
  );
});

test("video autoplays only when the hero is visible and motion is allowed", () => {
  assert.equal(
    shouldPlayHeroVideo({ allowed: true, inView: true, failed: false }),
    true,
  );
  assert.equal(
    shouldPlayHeroVideo({ allowed: true, inView: false, failed: false }),
    false,
  );
  assert.equal(
    shouldPlayHeroVideo({ allowed: false, inView: true, failed: false }),
    false,
  );
});

test("failed playback never mounts or plays the video source", () => {
  assert.equal(
    shouldMountHeroVideo({
      allowed: true,
      hasEnteredView: true,
      failed: true,
    }),
    false,
  );
  assert.equal(
    shouldPlayHeroVideo({ allowed: true, inView: true, failed: true }),
    false,
  );
});
