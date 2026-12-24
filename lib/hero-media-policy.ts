export type HeroVideoPreference = {
  prefersReducedMotion: boolean;
  saveData: boolean;
};

export type HeroVideoMountState = {
  allowed: boolean;
  requested: boolean;
  failed: boolean;
};

export type HeroVideoPlaybackState = HeroVideoMountState & {
  playbackWanted: boolean;
  inView: boolean;
};

export function canOfferHeroVideo({
  prefersReducedMotion,
  saveData,
}: HeroVideoPreference): boolean {
  return !prefersReducedMotion && !saveData;
}

export function shouldMountHeroVideo({
  allowed,
  requested,
  failed,
}: HeroVideoMountState): boolean {
  return allowed && requested && !failed;
}

export function shouldPlayHeroVideo(state: HeroVideoPlaybackState): boolean {
  return shouldMountHeroVideo(state) && state.playbackWanted && state.inView;
}
