"use client";

import { useEffect, useRef } from "react";

/**
 * Live cyberpunk cityscape video that plays continuously behind the entire page.
 * Fixed-position so it stays visible while scrolling.
 * Darkened + color-graded overlay tints the video toward dark blue + dark red.
 *
 * The video loops continuously — both via the `loop` attribute AND a JS
 * `ended` event listener that restarts it, ensuring reliable looping
 * across all browsers.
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

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {/* The video itself — loops continuously */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Color-grade + darken overlay so content stays readable on top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,16,0.78) 0%, rgba(10,14,39,0.72) 50%, rgba(5,8,16,0.85) 100%), radial-gradient(ellipse 60% 50% at 20% 30%, rgba(185,28,28,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(37,99,235,0.22) 0%, transparent 60%)",
        }}
      />

      {/* Subtle scanlines for cohesion */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(77,127,245,0.025) 3px, transparent 4px)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
