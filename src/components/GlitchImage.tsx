"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GlitchImage — renders an image with a MINIMAL CONTINUOUS white glitch.
 *
 * Two thin white offset copies fade in and out with sliced clip-paths at
 * regular intervals, plus a subtle horizontal jitter on the main image.
 * No red/cyan — pure white only. Continuous (fires every 2-3 seconds).
 */
export default function GlitchImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [glitching, setGlitching] = useState(false);
  const [slice, setSlice] = useState({ a1: 0, a2: 0, b1: 0, b2: 0, jitter: 0 });
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    let cancelled = false;

    const scheduleGlitch = () => {
      if (cancelled) return;
      const delay = 2000 + Math.random() * 1000;
      const t = setTimeout(() => {
        if (cancelled) return;
        triggerBurst();
      }, delay);
      timersRef.current.push(t);
    };

    const triggerBurst = () => {
      if (cancelled) return;
      let frame = 0;
      const totalFrames = 5;

      const runFrame = () => {
        if (cancelled || frame >= totalFrames) {
          setGlitching(false);
          scheduleGlitch();
          return;
        }
        setGlitching(true);
        setSlice({
          a1: Math.floor(Math.random() * 60) + 5,
          a2: 60 - Math.floor(Math.random() * 20),
          b1: Math.floor(Math.random() * 60) + 5,
          b2: 60 - Math.floor(Math.random() * 20),
          jitter: Math.floor(Math.random() * 4) - 2,
        });
        frame++;
        const t = setTimeout(runFrame, 70);
        timersRef.current.push(t);
      };
      runFrame();
    };

    scheduleGlitch();

    return () => {
      cancelled = true;
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  const offset = glitching ? 4 : 0;

  return (
    <div className={`relative ${className}`}>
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
          opacity: glitching ? 0.85 : 0,
          transform: `translate(${-offset}px, 0)`,
          clipPath: glitching
            ? `inset(${slice.a1}% 0 ${slice.a2}% 0)`
            : "inset(0 0 0 0)",
          transition: "opacity 70ms linear",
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
          opacity: glitching ? 0.85 : 0,
          transform: `translate(${offset}px, 0)`,
          clipPath: glitching
            ? `inset(${slice.b1}% 0 ${slice.b2}% 0)`
            : "inset(0 0 0 0)",
          transition: "opacity 70ms linear",
        }}
      />
      {/* Main image — clean, with subtle horizontal jitter */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 mx-auto h-auto w-full object-contain"
        style={{
          transform: glitching
            ? `translate(${slice.jitter}px, 0)`
            : "translate(0, 0)",
          transition: "transform 70ms linear",
        }}
      />
    </div>
  );
}
