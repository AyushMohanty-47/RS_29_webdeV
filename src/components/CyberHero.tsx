"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

/**
 * Hero section — minimal, dark blue + dark red.
 * The cyberpunk cityscape video plays behind via VideoBackground (page-level).
 */
export default function CyberHero() {
  return (
    <section
      id="hero"
      className="scanlines relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* Top nav */}
      <HeroNav />

      {/* Hero content — minimal, centered */}
      <div className="relative z-20 flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-blue-500/60" />
          <span className="font-mono-cyber text-[10px] uppercase tracking-[0.4em] tone-blue">
            {"est. 2025"}
          </span>
          <span className="h-px w-8 bg-red-500/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display text-3xl font-light uppercase leading-[0.95] tracking-[0.05em] whitespace-nowrap sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="glitch flicker inline-block text-white" data-text="ROBOTICS">
            ROBOTICS
          </span>
          <span className="tone-red font-normal">&nbsp;SOCIETY</span>
        </motion.h1>

        {/* Anthem — minimal two-line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-6 font-display text-xs font-light uppercase tracking-[0.4em] sm:text-sm"
        >
          <span className="tone-blue">Where Imagination</span>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="tone-red">Meets Innovation</span>
        </motion.p>

        {/* CTAs — minimal */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#domains" className="btn-neon">
            Domains
          </a>
          <a href="#contact" className="btn-neon btn-neon-red">
            Contact
          </a>
        </motion.div>

        {/* Status — minimal one line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-10 flex items-center gap-4 font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-500"
        >
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 pulse-glow-blue" />
            <span className="tone-blue">online</span>
          </span>
          <span className="text-zinc-700">·</span>
          <span>uplink 4.2 Gb/s</span>
          <span className="text-zinc-700">·</span>
          <span className="tone-red">47 nodes</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#domains"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1.3 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-zinc-500 hover:tone-blue transition-colors"
        aria-label="Scroll to domains"
      >
        <span className="font-mono-cyber text-[9px] uppercase tracking-[0.4em]">
          scroll
        </span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}

function HeroNav() {
  const items = ["home", "domains", "builds", "crew", "contact"];
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-white/5 bg-black/40 px-6 py-3 backdrop-blur-md sm:px-10"
    >
      <div className="flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.3em]">
        <span className="inline-block h-2.5 w-2.5 rotate-45 border border-blue-400 pulse-glow-blue" />
        <span className="tone-blue">robotics</span>
        <span className="text-zinc-600">{"//"}</span>
        <span className="text-zinc-300">society</span>
      </div>
      <ul className="hidden items-center gap-7 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-500 md:flex">
        {items.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:tone-red"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-600">
        v2.077
      </div>
    </motion.nav>
  );
}
