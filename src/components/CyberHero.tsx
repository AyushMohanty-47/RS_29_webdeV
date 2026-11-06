"use client";

import { motion } from "framer-motion";
import GlitchImage from "./GlitchImage";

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

      {/* Hero banner — ROBOTICS SOCIETY (the only hero element) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="relative z-20 mx-auto flex w-full max-w-xl items-center justify-center px-6 sm:max-w-2xl"
      >
        <GlitchImage
          src="/hero-banner.png"
          alt="Robotics Society — The Official Robotics Club of VSSUT, Burla"
          className="mx-auto h-auto w-full"
        />
      </motion.div>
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
      {/* Brand strip — hoodie blue/red graphic (replaces text logo) */}
      <img
        src="/navbar-logo.png"
        alt="Robotics Society"
        className="h-6 w-auto object-contain sm:h-8"
      />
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
        v16.0
      </div>
    </motion.nav>
  );
}
