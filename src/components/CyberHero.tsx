"use client";

import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import GlitchImage from "./GlitchImage";

/**
 * Hero section — minimal, dark blue + dark red.
 * The cyberpunk cityscape video plays behind via VideoBackground (page-level).
 */
export default function CyberHero() {
  return (
    <section
      id="hero"
      className="scanlines relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden"
    >
      {/* Top nav */}
      <HeroNav />

      {/* Bottom edge blend — fades hero video into near-black at the bottom
          so it blends seamlessly into the domains glassmorphism below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-56"
        style={{
          background:
            "linear-gradient(0deg, rgba(5,8,16,0.95) 0%, rgba(5,8,16,0.7) 40%, rgba(15,21,53,0.3) 75%, transparent 100%)",
        }}
      />

      {/* EST. 2025 badge — header, just below the nav bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-20 mt-20 flex items-center gap-3 px-6"
      >
        <span
          className="h-px w-8"
          style={{ background: "#00d4ff", boxShadow: "0 0 6px rgba(0,212,255,0.8)" }}
        />
        <span
          className="font-mono-cyber text-[10px] uppercase tracking-[0.4em]"
          style={{
            color: "#00d4ff",
            textShadow: "0 0 6px #00d4ff, 0 0 12px rgba(0,212,255,0.7), 0 0 24px rgba(0,212,255,0.4)",
          }}
        >
          {"est. 2025"}
        </span>
        <span
          className="h-px w-8"
          style={{ background: "#00d4ff", boxShadow: "0 0 6px rgba(0,212,255,0.8)" }}
        />
      </motion.div>

      {/* Hero banner — ROBOTICS SOCIETY (centered, middle of section) */}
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

      {/* Footer of the first section — anthem, CTAs, status */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="relative z-20 mb-16 flex flex-col items-center gap-10 px-6 text-center"
      >
        {/* Anthem — minimal two-line */}
        <p className="font-display text-xs font-light uppercase tracking-[0.4em] sm:text-sm">
          <span className="tone-blue">Where Imagination</span>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="tone-red">Meets Innovation</span>
        </p>

        {/* CTAs — minimal */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="#domains" className="btn-neon">
            Domains
          </a>
          <a href="#contact" className="btn-neon btn-neon-red">
            Contact
          </a>
        </div>

        {/* Status — minimal one line */}
        <div className="flex items-center gap-4 font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 pulse-glow-blue" />
            <span className="tone-blue">online</span>
          </span>
          <span className="text-zinc-700">·</span>
          <span>uplink 4.2 Gb/s</span>
          <span className="text-zinc-700">·</span>
          <span className="tone-red">47 nodes</span>
        </div>
      </motion.div>
    </section>
  );
}

function HeroNav() {
  const menuItems = [
    "Event Participated",
    "Event Conducted",
    "Achievements",
    "Projects",
    "Team",
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Site header"
      className="absolute left-0 right-0 top-0 z-30 flex items-center border-b border-white/5 bg-black/40 px-6 py-3 backdrop-blur-md sm:px-10"
    >
      {/* Brand strip — hoodie blue/red graphic (replaces text logo) */}
      <img
        src="/navbar-logo.png"
        alt="Robotics Society"
        className="h-6 w-auto object-contain sm:h-8"
      />
      <details className="cyber-menu relative ml-auto">
        <summary
          aria-label="Toggle site menu"
          className="cyber-menu-toggle flex h-11 w-11 cursor-pointer list-none items-center justify-center text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 [&::-webkit-details-marker]:hidden"
        >
          <Menu aria-hidden="true" className="cyber-menu-icon h-5 w-5" />
        </summary>
        <div className="cyber-menu-console absolute right-0 top-full mt-3">
          <img
            src="/cyberpunk-handheld-terminal.png"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          <div className="cyber-console-screen">
            <div className="cyber-console-heading">
              <span className="cyber-menu-live" />
              <span>SELECT // CHANNEL</span>
            </div>
            <ul className="cyber-console-options">
              {menuItems.map((item, index) => (
                <li key={item} className="cyber-console-option">
                  {item === "Projects" || item === "Achievements" || item === "Event Participated" || item === "Event Conducted" || item === "Team" ? (
                    <a
                      href={item === "Projects" ? "/projects" : item === "Achievements" ? "/achievements" : item === "Event Participated" ? "/events-participated" : item === "Event Conducted" ? "/events-conducted" : "/team"}
                      className="cyber-console-option-link"
                      onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                    >
                      <span className="cyber-console-option-index">0{index + 1}</span>
                      <span className="cyber-console-option-name">{item}</span>
                      <span className="cyber-console-option-mark" aria-hidden="true">›</span>
                    </a>
                  ) : (
                    <>
                      <span className="cyber-console-option-index">0{index + 1}</span>
                      <span className="cyber-console-option-name">{item}</span>
                      <span className="cyber-console-option-mark" aria-hidden="true">›</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <div className="cyber-console-footer">UPLINK ACTIVE</div>
          </div>
        </div>
      </details>
    </motion.nav>
  );
}
