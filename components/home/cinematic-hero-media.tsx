import Image from "next/image";

const poster = "/media/open-editorial/optimized/oei-0004.webp";

export function CinematicHeroMedia() {
  return (
    <div className="hero-media">
      <Image
        alt="Low-key studio still life of a wire-framed dark iridescent stone pendant on black velvet"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        src={poster}
        style={{ objectPosition: "44% 50%" }}
      />
    </div>
  );
}
