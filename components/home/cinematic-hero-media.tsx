import Image from "next/image";

const HERO_COVER_SRC = "/media/atelier-aurelia-premium-homepage-cover.webp";

export function CinematicHeroMedia() {
  return (
    <div className="hero-media">
      <Image
        alt=""
        fetchPriority="high"
        fill
        preload
        sizes="100vw"
        src={HERO_COVER_SRC}
      />
    </div>
  );
}
