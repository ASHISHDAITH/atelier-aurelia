export type HeroVideoPreference = {
  prefersReducedMotion: boolean;
  saveData: boolean;
};

export type HeroVideoMountState = {
  allowed: boolean;
  hasEnteredView: boolean;
  failed: boolean;
};

export type HeroVideoPlaybackState = {
  allowed: boolean;
  inView: boolean;
  failed: boolean;
};

export function canOfferHeroVideo({
  prefersReducedMotion,
  saveData,
}: HeroVideoPreference): boolean {
  return !prefersReducedMotion && !saveData;
}

export function shouldMountHeroVideo({
  allowed,
  hasEnteredView,
  failed,
}: HeroVideoMountState): boolean {
  return allowed && hasEnteredView && !failed;
}

export function shouldPlayHeroVideo({
  allowed,
  inView,
  failed,
}: HeroVideoPlaybackState): boolean {
  return allowed && inView && !failed;
}
