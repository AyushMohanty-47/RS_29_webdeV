"use client";

import { motion } from "framer-motion";
import { ChevronDown, Cpu, Zap } from "lucide-react";
import RainCanvas from "./RainCanvas";

/**
 * Hero section — image-3 style: dark cyberpunk cityscape with neon green rain,
 * huge yellow display title, two CTA buttons.
 */
export default function CyberHero() {
  return (
    <section
      id="hero"
      className="scanlines vignette relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Layer 1: deep gradient sky */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(57,255,20,0.15) 0%, rgba(0,255,247,0.08) 30%, rgba(0,0,0,0) 60%), linear-gradient(180deg, #000 0%, #050810 40%, #0a0014 100%)",
        }}
      />

      {/* Layer 2: cyber grid floor */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 z-0 h-1/2"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,255,20,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(400px) rotateX(70deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top, black 0%, transparent 90%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 90%)",
        }}
      />

      {/* Layer 3: city skyline silhouette (CSS buildings) */}
      <CitySkyline />

      {/* Layer 4: raining code canvas */}
      <RainCanvas density={1.4} opacity={0.9} color="#39ff14" />

      {/* Layer 5: top nav */}
      <HeroNav />

      {/* Layer 6: hero content */}
      <div
        className="relative z-20 flex flex-col items-center px-6 text-center"
        style={{
          // Subtle radial vignette behind text for readability over the rain
          background:
            "radial-gradient(ellipse 60% 50% at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 50%, transparent 80%)",
          padding: "3rem 2rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-neon-green/60" />
          <span className="font-mono-cyber text-xs uppercase tracking-[0.4em] text-neon-green">
            {"est. 2025 // sector 07"}
          </span>
          <span className="h-px w-12 bg-neon-green/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-6xl font-black uppercase leading-[0.85] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span
            className="glitch flicker block text-neon-yellow"
            data-text="NEXUS"
          >
            NEXUS
          </span>
          <span className="mt-2 block text-white drop-shadow-[0_0_18px_rgba(57,255,20,0.5)]">
            ROBOTICS
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 max-w-2xl font-rajdhani text-lg font-light tracking-wide text-zinc-100 sm:text-xl"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.8)" }}
        >
          We engineer autonomy. From neural nets to servo-driven limbs, our
          collective pushes the bleeding edge of{" "}
          <span className="neon-green font-semibold">machine cognition</span>{" "}
          and{" "}
          <span className="neon-cyan font-semibold">embodied intelligence</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#domains" className="btn-neon group">
            <Zap className="h-4 w-4" />
            Enter the Grid
          </a>
          <a href="#contact" className="btn-neon btn-neon-pink">
            <Cpu className="h-4 w-4" />
            Initiate Contact
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-500"
        >
          <span>SYS.STATUS: ONLINE</span>
          <span className="hidden sm:inline">·</span>
          <span>UPLINK: 4.2 GB/s</span>
          <span className="hidden sm:inline">·</span>
          <span className="neon-green">█ ACTIVE NODES: 47</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#domains"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1.6 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-neon-green"
        aria-label="Scroll to domains"
      >
        <span className="font-mono-cyber text-[10px] uppercase tracking-[0.4em]">
          Scroll
        </span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

function HeroNav() {
  const items = ["Home", "Domains", "Builds", "Crew", "Contact"];
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-neon-green/20 bg-black/40 px-6 py-4 backdrop-blur-sm sm:px-10"
    >
      <div className="flex items-center gap-2 font-display text-sm font-bold tracking-widest text-neon-green">
        <span className="inline-block h-3 w-3 rotate-45 border-2 border-neon-green pulse-glow" />
        NEXUS<span className="text-white">{"//"}</span>RS
      </div>
      <ul className="hidden items-center gap-8 font-mono-cyber text-xs uppercase tracking-[0.25em] text-zinc-400 md:flex">
        {items.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:text-neon-green"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-500">
        v2.077
      </div>
    </motion.nav>
  );
}

/**
 * Pure-CSS cyberpunk skyline: rows of buildings with random lit windows.
 */
function CitySkyline() {
  // Pre-computed building layout (height %, width %, left %, windows pattern)
  const buildings = [
    { h: 32, w: 6, l: 4 },
    { h: 48, w: 8, l: 12 },
    { h: 26, w: 5, l: 22 },
    { h: 55, w: 7, l: 28 },
    { h: 38, w: 6, l: 38 },
    { h: 62, w: 9, l: 46 },
    { h: 30, w: 5, l: 57 },
    { h: 50, w: 7, l: 64 },
    { h: 42, w: 6, l: 73 },
    { h: 58, w: 8, l: 81 },
    { h: 34, w: 5, l: 91 },
  ];

  return (
    <div
      aria-hidden
      className="absolute bottom-0 left-0 right-0 z-0 h-[45%] overflow-hidden"
    >
      {/* Glow horizon */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/2"
        style={{
          background:
            "linear-gradient(to top, rgba(255,0,160,0.18), rgba(0,255,247,0.08) 50%, transparent)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between">
        {buildings.map((b, i) => (
          <div
            key={i}
            className="relative border-t border-neon-green/30 bg-black/80"
            style={{
              height: `${b.h}%`,
              width: `${b.w}%`,
              left: `${b.l}%`,
              boxShadow: `0 0 20px ${i % 2 === 0 ? "rgba(57,255,20,0.3)" : "rgba(0,255,247,0.25)"}`,
            }}
          >
            {/* Windows — deterministic lit pattern (no Math.random to avoid hydration mismatch) */}
            <div className="grid h-full w-full grid-cols-2 gap-[2px] p-1 opacity-70">
              {Array.from({ length: Math.floor(b.h / 4) * 2 }).map((_, j) => {
                // pseudo-random but stable across server & client
                const lit = ((i * 31 + j * 17 + i * j) % 10) > 4;
                return (
                  <div
                    key={j}
                    className="aspect-square"
                    style={{
                      background: lit
                        ? i % 2 === 0
                          ? "rgba(252,238,10,0.7)"
                          : "rgba(255,0,160,0.6)"
                        : "transparent",
                    }}
                  />
                );
              })}
            </div>
            {/* Antenna with blinking light */}
            {i % 3 === 0 && (
              <div className="absolute -top-3 left-1/2 h-3 w-px -translate-x-1/2 bg-neon-green/50">
                <div className="absolute -top-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-neon-red flicker" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
