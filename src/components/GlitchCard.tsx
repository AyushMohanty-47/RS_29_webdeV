"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GlitchCard — glitches on pointer contact and flips to its matching artwork.
 *
 * While hovered: two thin white offset copies fade in/out with sliced
 * clip-paths at regular intervals (~130ms), plus a subtle horizontal
 * jitter on the main image. No red/cyan — pure white only.
 * When the cursor leaves: glitch stops immediately, card returns to clean.
 */
export default function GlitchCard({
  src,
  backSrc,
  alt,
  title,
  className = "",
}: {
  src: string;
  backSrc: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [hovering, setHovering] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [slice, setSlice] = useState({ a1: 0, a2: 0, b1: 0, b2: 0, jitter: 0 });
  const hoveringRef = useRef(false);
  const pointerTypeRef = useRef<string | null>(null);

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

  // Increased offset for more visible glitch separation
  const offset = hovering ? 10 : 0;

  return (
    <button
      type="button"
      aria-label={flipped ? `Show the front of the ${title} card` : `Flip the ${title} card to see its artwork`}
      aria-pressed={flipped}
      className={`domain-card-trigger ${className}`}
      onPointerDown={(event) => {
        pointerTypeRef.current = event.pointerType;
        setHovering(true);
      }}
      onPointerEnter={(event) => {
        setHovering(true);
        if (event.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(event) => {
        setHovering(false);
        if (event.pointerType === "mouse") setFlipped(false);
      }}
      onClick={(event) => {
        if (event.detail === 0 || pointerTypeRef.current === "touch" || pointerTypeRef.current === "pen") {
          setFlipped((current) => !current);
        }
        pointerTypeRef.current = null;
      }}
    >
      <span className={`domain-card-scene${flipped ? " is-flipped" : ""}`}>
        <span className="domain-card-face domain-card-front" aria-hidden={flipped}>
          {/* White ghost copy — offset left, sliced during the glitch */}
          <img
            src={src}
            alt=""
            aria-hidden
            draggable={false}
            className="domain-card-art domain-card-ghost"
            style={{
              opacity: hovering ? 0.8 : 0,
              transform: `translate(${-offset}px, 0)`,
              clipPath: hovering
                ? `inset(${slice.a1}% 0 ${slice.a2}% 0)`
                : "inset(0 0 0 0)",
            }}
          />
          {/* White ghost copy — offset right with a different slice */}
          <img
            src={src}
            alt=""
            aria-hidden
            draggable={false}
            className="domain-card-art domain-card-ghost"
            style={{
              opacity: hovering ? 0.8 : 0,
              transform: `translate(${offset}px, 0)`,
              clipPath: hovering
                ? `inset(${slice.b1}% 0 ${slice.b2}% 0)`
                : "inset(0 0 0 0)",
            }}
          />
          {/* Main image jitters while the existing glitch effect is active */}
          <img
            src={src}
            alt={alt}
            draggable={false}
            className="domain-card-art domain-card-main"
            style={{
              transform: hovering
                ? `translate(${slice.jitter}px, 0)`
                : "translate(0, 0)",
            }}
          />
        </span>
        <span className="domain-card-face domain-card-back" aria-hidden={!flipped}>
          <img src={backSrc} alt="" aria-hidden draggable={false} />
        </span>
      </span>
    </button>
  );
}
