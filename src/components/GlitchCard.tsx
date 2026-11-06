"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GlitchCard — renders an image card with a CONTINUOUS white glitch effect
 * that fires only while the cursor is hovering over the card.
 *
 * While hovered: two thin white offset copies fade in/out with sliced
 * clip-paths at regular intervals (~130ms), plus a subtle horizontal
 * jitter on the main image. No red/cyan — pure white only.
 * When the cursor leaves: glitch stops immediately, card returns to clean.
 */
export default function GlitchCard({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [hovering, setHovering] = useState(false);
  const [slice, setSlice] = useState({ a1: 0, a2: 0, b1: 0, b2: 0, jitter: 0 });
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const hoveringRef = useRef(false);

  // Glitch loop — runs continuously via setInterval, but only sets glitch
  // state when hovering is true. Increased intensity: 80ms interval (faster).
  useEffect(() => {
    const tick = () => {
      if (!hoveringRef.current) return;
      setSlice({
        // Thicker slices (wider range) for more visible glitching
        a1: Math.floor(Math.random() * 70) + 3,
        a2: 50 - Math.floor(Math.random() * 25),
        b1: Math.floor(Math.random() * 70) + 3,
        b2: 50 - Math.floor(Math.random() * 25),
        // Bigger jitter (±4px)
        jitter: Math.floor(Math.random() * 8) - 4,
      });
    };
    const interval = setInterval(tick, 80);
    return () => clearInterval(interval);
  }, []);

  // Update hoveringRef when hovering state changes
  useEffect(() => {
    hoveringRef.current = hovering;
  }, [hovering]);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  // Increased offset for more visible glitch separation
  const offset = hovering ? 10 : 0;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* White ghost copy — offset left, thin slice */}
      <img
        src={src}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-contain"
        style={{
          zIndex: 1,
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: hovering ? 0.8 : 0,
          transform: `translate(${-offset}px, 0)`,
          clipPath: hovering
            ? `inset(${slice.a1}% 0 ${slice.a2}% 0)`
            : "inset(0 0 0 0)",
          transition: "opacity 60ms linear",
        }}
      />
      {/* White ghost copy — offset right, different thin slice */}
      <img
        src={src}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-contain"
        style={{
          zIndex: 1,
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: hovering ? 0.8 : 0,
          transform: `translate(${offset}px, 0)`,
          clipPath: hovering
            ? `inset(${slice.b1}% 0 ${slice.b2}% 0)`
            : "inset(0 0 0 0)",
          transition: "opacity 60ms linear",
        }}
      />
      {/* Main image — clean, with subtle horizontal jitter during glitch */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 h-auto w-full object-contain"
        style={{
          transform: hovering
            ? `translate(${slice.jitter}px, 0)`
            : "translate(0, 0)",
          transition: "transform 60ms linear",
        }}
      />
    </div>
  );
}
