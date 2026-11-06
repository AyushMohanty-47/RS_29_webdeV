"use client";

import { useEffect, useRef } from "react";

interface RainCanvasProps {
  /** Density of rain (drop spawn rate) */
  density?: number;
  /** Color of the rain. Defaults to neon-green Matrix style. */
  color?: string;
  /** Character set for matrix-style rain */
  characters?: string;
  /** Font size in px */
  fontSize?: number;
  /** Opacity of the canvas overlay */
  opacity?: number;
  className?: string;
}

/**
 * Matrix-style raining code canvas used as the hero background.
 * Falls back gracefully on reduced-motion preferences.
 */
export default function RainCanvas({
  density = 1,
  color = "#39ff14",
  characters = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ<>/\\|=+*-#@$%&ABCDEF0123456789",
  fontSize = 14,
  opacity = 0.85,
  className = "",
}: RainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    const charArr = characters.split("");

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(0).map(() => Math.random() * -height);
      speeds = new Array(columns)
        .fill(0)
        .map(() => 0.5 + Math.random() * 1.5 * density);
    };

    setup();

    let lastFrame = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const draw = (now: number) => {
      animationRef.current = requestAnimationFrame(draw);
      if (now - lastFrame < frameInterval) return;
      lastFrame = now;

      // Translucent black for trail effect — lower alpha = longer trails
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px var(--font-jetbrains-mono), monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < columns; i++) {
        const x = i * fontSize;
        const y = drops[i];

        // Bright leading character (white-hot head)
        const headChar = charArr[Math.floor(Math.random() * charArr.length)];
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.fillText(headChar, x, y);

        // Trail of fading neon characters behind the head
        const trailLen = 6;
        for (let t = 1; t <= trailLen; t++) {
          const trailY = y - t * fontSize;
          if (trailY < -fontSize) break;
          const trailChar = charArr[Math.floor(Math.random() * charArr.length)];
          ctx.globalAlpha = (1 - t / (trailLen + 1)) * 0.85;
          ctx.fillStyle = color;
          ctx.fillText(trailChar, x, trailY);
        }
        ctx.globalAlpha = 1;

        drops[i] += speeds[i] * fontSize * 0.4;

        if (drops[i] > height + trailLen * fontSize && Math.random() > 0.975) {
          drops[i] = Math.random() * -100;
          speeds[i] = 0.5 + Math.random() * 1.5 * density;
        }
      }
    };

    const drawStatic = () => {
      // Single static frame for reduced motion
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px var(--font-jetbrains-mono), monospace`;
      ctx.fillStyle = color;
      for (let i = 0; i < columns; i++) {
        const x = i * fontSize;
        for (let j = 0; j < 8; j++) {
          const char = charArr[Math.floor(Math.random() * charArr.length)];
          ctx.globalAlpha = 0.3 - j * 0.03;
          ctx.fillText(char, x, (j * fontSize * 2) % height);
        }
      }
      ctx.globalAlpha = 1;
    };

    if (!prefersReducedMotion) {
      animationRef.current = requestAnimationFrame(draw);
    } else {
      drawStatic();
    }

    const handleResize = () => {
      setup();
      if (prefersReducedMotion) drawStatic();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [color, characters, fontSize, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}
