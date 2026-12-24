"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  canOfferHeroVideo,
  shouldMountHeroVideo,
  shouldPlayHeroVideo,
} from "@/lib/hero-media-policy";

const poster = "/media/atelier-aurelia-premium-homepage-cover.webp";
const film = "/media/phase1/model-wearing-diamond-necklace-editorial.mp4";

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

export function CinematicHeroMedia() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackAllowed, setPlaybackAllowed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as NavigatorWithConnection).connection;
    const updatePreference = () => {
      setPlaybackAllowed(
        canOfferHeroVideo({
          prefersReducedMotion: preference.matches,
          saveData: connection?.saveData === true,
        }),
      );
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    connection?.addEventListener("change", updatePreference);
    return () => {
      preference.removeEventListener("change", updatePreference);
      connection?.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => {
        setIsInView(true);
        setHasEnteredView(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const shouldPlay = shouldPlayHeroVideo({
      allowed: playbackAllowed,
      inView: isInView,
      failed: playbackFailed,
    });

    if (!shouldPlay) {
      video.pause();
      return;
    }

    let cancelled = false;
    void video.play().catch((error: unknown) => {
      if (cancelled) return;
      if (error instanceof Error && error.name === "AbortError") return;
      setPlaybackFailed(true);
    });

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isInView, playbackAllowed, playbackFailed, hasEnteredView]);

  const mountFilm = shouldMountHeroVideo({
    allowed: playbackAllowed,
    hasEnteredView,
    failed: playbackFailed,
  });

  return (
    <div className="hero-media" ref={frameRef}>
      <Image alt="" fill preload fetchPriority="high" sizes="100vw" src={poster} />
      {mountFilm ? (
        <video
          aria-hidden="true"
          autoPlay
          className={isPlaying ? "hero-video hero-video--playing" : "hero-video"}
          loop
          muted
          onError={() => setPlaybackFailed(true)}
          onPause={() => setIsPlaying(false)}
          onPlaying={() => setIsPlaying(true)}
          playsInline
          poster={poster}
          preload="none"
          ref={videoRef}
        >
          <source src={film} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
