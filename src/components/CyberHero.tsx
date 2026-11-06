"use client";

import { motion } from "framer-motion";
import { ChevronDown, Cpu, Zap } from "lucide-react";

/**
 * Hero section — dark cyberpunk cityscape video background with red/blue neon overlay.
 * Branding: "Robotics Society" with anthem "Where Imagination Meets Innovation".
 */
export default function CyberHero() {
  return (
    <section
      id="hero"
      className="scanlines vignette relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Layer 1: Cyberpunk cityscape video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Layer 2: Dark tint + red/blue neon color grade over the video */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,4,10,0.55) 0%, rgba(2,4,10,0.35) 40%, rgba(2,4,10,0.85) 100%), radial-gradient(ellipse 70% 50% at 30% 50%, rgba(255,0,64,0.25) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 70% 50%, rgba(0,128,255,0.25) 0%, transparent 60%)",
        }}
      />

      {/* Layer 3: cyber grid floor overlay (subtle) */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 z-[1] h-1/3 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(400px) rotateX(70deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top, black 0%, transparent 90%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 90%)",
        }}
      />

      {/* Layer 4: top nav */}
      <HeroNav />

      {/* Layer 5: hero content */}
      <div
        className="relative z-20 flex max-w-5xl flex-col items-center px-6 text-center"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, transparent 80%)",
          padding: "3rem 2rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-neon-red/70" />
          <span className="font-mono-cyber text-xs uppercase tracking-[0.4em] text-neon-cyan">
            {"est. 2025 // sector 07"}
          </span>
          <span className="h-px w-12 bg-neon-red/70" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span
            className="glitch flicker block neon-white"
            data-text="ROBOTICS"
          >
            ROBOTICS
          </span>
          <span className="mt-2 block neon-red">SOCIETY</span>
        </motion.h1>

        {/* Anthem */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6"
        >
          <p
            className="font-display text-lg font-medium uppercase tracking-[0.35em] text-neon-cyan sm:text-2xl md:text-3xl"
            style={{ textShadow: "0 0 12px rgba(0, 212, 255, 0.6)" }}
          >
            Where Imagination
          </p>
          <p
            className="font-display text-lg font-medium uppercase tracking-[0.35em] neon-red sm:text-2xl md:text-3xl"
          >
            Meets Innovation
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 max-w-2xl font-rajdhani text-lg font-light tracking-wide text-zinc-100 sm:text-xl"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.85)" }}
        >
          We engineer autonomy. From neural nets to servo-driven limbs, our
          collective pushes the bleeding edge of{" "}
          <span className="neon-red font-semibold">machine cognition</span> and{" "}
          <span className="neon-cyan font-semibold">embodied intelligence</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#domains" className="btn-neon group">
            <Zap className="h-4 w-4" />
            Enter the Grid
          </a>
          <a href="#contact" className="btn-neon btn-neon-blue">
            <Cpu className="h-4 w-4" />
            Initiate Contact
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-400"
          style={{ textShadow: "0 0 8px rgba(0,0,0,0.9)" }}
        >
          <span className="neon-cyan">SYS.STATUS: ONLINE</span>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <span>UPLINK: 4.2 GB/s</span>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <span className="neon-red">█ ACTIVE NODES: 47</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#domains"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1.7 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-neon-cyan"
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
      className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-neon-cyan/20 bg-black/50 px-6 py-4 backdrop-blur-md sm:px-10"
    >
      <div className="flex items-center gap-2 font-display text-sm font-bold tracking-widest neon-cyan">
        <span className="inline-block h-3 w-3 rotate-45 border-2 border-neon-cyan pulse-glow-blue" />
        ROBOTICS<span className="text-white">{"//"}</span>SOCIETY
      </div>
      <ul className="hidden items-center gap-8 font-mono-cyber text-xs uppercase tracking-[0.25em] text-zinc-400 md:flex">
        {items.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:text-neon-red"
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
