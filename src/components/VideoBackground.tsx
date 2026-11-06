"use client";

import { useEffect, useRef } from "react";

/**
 * Live cyberpunk cityscape video that plays continuously behind the entire page.
 * Fixed-position so it stays visible while scrolling.
 * Bright + vibrant — light overlay only, with saturation/contrast/brightness
 * boost on the video itself.
 */
export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    };
    video.addEventListener("ended", handleEnded);
    video.play().catch(() => {});
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {/* The video itself — bright + vibrant via saturation/contrast/brightness boost */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter: "saturate(1.6) contrast(1.15) brightness(1.15)",
        }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Light tint overlay — keeps video bright and vibrant while adding
          subtle blue/red neon color grade. Much lighter than before. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,16,0.25) 0%, rgba(10,14,39,0.15) 50%, rgba(5,8,16,0.35) 100%), radial-gradient(ellipse 60% 50% at 20% 30%, rgba(185,28,28,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(37,99,235,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Subtle scanlines for cohesion */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(77,127,245,0.025) 3px, transparent 4px)",
        }}
      />

      {/* Lighter vignette — keeps edges readable without darkening center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 60%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
}
