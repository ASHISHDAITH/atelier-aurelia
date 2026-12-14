"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const poster = "/media/phase1/hero-editorial-portrait.jpg";
const film = "/media/phase1/model-wearing-diamond-necklace-editorial.mp4";

export function CinematicHeroMedia() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [manualPlaybackRequested, setManualPlaybackRequested] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }
    ).connection;
    const updatePreference = () =>
      setMotionAllowed(!preference.matches && connection?.saveData !== true);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    connection?.addEventListener("change", updatePreference);
    return () => {
      preference.removeEventListener("change", updatePreference);
      connection?.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobileViewport(viewport.matches);
    updateViewport();
    viewport.addEventListener("change", updateViewport);
    return () => viewport.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setIsPlaying(false);
          setUserPaused(false);
          setManualPlaybackRequested(false);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !userPaused && (manualPlaybackRequested || (motionAllowed && !isMobileViewport)) && !playbackFailed) {
      void video.play().catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setPlaybackFailed(true);
      });
    } else {
      video.pause();
    }
  }, [isInView, isMobileViewport, manualPlaybackRequested, motionAllowed, playbackFailed, userPaused]);

  const requestPlayback = () => {
    setPlaybackFailed(false);
    setUserPaused(false);
    setManualPlaybackRequested(true);
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
      setUserPaused(true);
      return;
    }
    requestPlayback();
  };

  const showVideo = isInView && !playbackFailed && (manualPlaybackRequested || (motionAllowed && !isMobileViewport));

  return (
    <>
      <div className="hero-media" ref={frameRef}>
        <Image
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          src={poster}
        />
        {showVideo ? (
          <video
            aria-hidden="true"
            autoPlay
            className={`hero-video${isPlaying ? " hero-video--playing" : ""}`}
            loop
            muted
            onError={() => setPlaybackFailed(true)}
            onPause={() => setIsPlaying(false)}
            onPlaying={() => setIsPlaying(true)}
            playsInline
            preload="metadata"
            ref={videoRef}
          >
            <source src={film} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <button
        aria-label={isPlaying ? "Pause campaign film" : playbackFailed ? "Retry campaign film" : "Play campaign film"}
        aria-pressed={isPlaying}
        className="hero-video-toggle"
        onClick={togglePlayback}
        type="button"
      >
        <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
        {isPlaying ? "Pause film" : playbackFailed ? "Retry film" : "Play film"}
      </button>
    </>
  );
}
