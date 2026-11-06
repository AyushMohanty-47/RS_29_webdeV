"use client";

import { motion } from "framer-motion";
import GlitchCard from "./GlitchCard";

const DOMAIN_CARDS = [
  {
    src: "/card-coding.png",
    alt: "Coding domain — Robotics Society VSSUT",
    title: "Coding",
  },
  {
    src: "/card-structural.png",
    alt: "Structural domain — Robotics Society VSSUT",
    title: "Structural",
  },
  {
    src: "/card-electronics.png",
    alt: "Electronics domain — Robotics Society VSSUT",
    title: "Electronics",
  },
];

export default function DomainsScroll() {
  return (
    <section
      id="domains"
      className="relative overflow-hidden py-20 sm:py-24"
    >
      {/* Glassmorphism background — frosted glass covering the entire section */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(15,21,53,0.55) 0%, rgba(10,14,31,0.5) 50%, rgba(42,10,20,0.5) 100%)",
          backdropFilter: "blur(24px) saturate(150%)",
          WebkitBackdropFilter: "blur(24px) saturate(150%)",
        }}
      />
      {/* Soft neon glow accents inside the glass */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/4 z-0 h-72 w-72 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-1/4 z-0 h-72 w-72 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,0,60,0.2) 0%, transparent 70%)",
        }}
      />

      {/* Top edge blend — fades from hero above into the glass */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-48"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,16,0.85) 0%, rgba(5,8,16,0.5) 50%, transparent 100%)",
        }}
      />
      {/* Bottom edge blend — fades glass into the contacts galaxy below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32"
        style={{
          background:
            "linear-gradient(0deg, rgba(2,3,10,0.8) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Minimal header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span
              className="h-px w-8"
              style={{ background: "#00d4ff", boxShadow: "0 0 6px rgba(0,212,255,0.8)" }}
            />
            <span className="font-mono-cyber text-[10px] uppercase tracking-[0.4em] tone-blue">
              {"section_02 // domains"}
            </span>
          </div>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-3xl font-light uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
              All the <span className="tone-red">domains</span>
            </h2>
            <p className="max-w-sm font-body text-sm font-light text-zinc-400">
              Eight verticals. One collective. From silicon to swarm intelligence.
            </p>
          </div>
        </motion.div>

        {/* Three domain cards sliding left → right in an infinite loop.
            Each card glitches continuously on hover. Cards are duplicated
            so the marquee loops seamlessly. Uses Framer Motion for smooth,
            reliable infinite animation. */}
        <div className="relative z-10 overflow-hidden py-8">
          {/* Edge fade masks for smooth blend at left/right edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24"
            style={{ background: "linear-gradient(90deg, rgba(10,14,31,0.9) 0%, transparent 100%)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24"
            style={{ background: "linear-gradient(270deg, rgba(10,14,31,0.9) 0%, transparent 100%)" }}
          />

          {/* Sliding track — duplicated cards for seamless loop.
              Animates from translateX(-33.33%) to translateX(0%) = left to right */}
          <motion.div
            className="flex w-max gap-8"
            animate={{ x: ["-33.333%", "0%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...DOMAIN_CARDS, ...DOMAIN_CARDS, ...DOMAIN_CARDS].map((card, i) => (
              <div key={`${card.title}-${i}`} className="w-72 shrink-0 sm:w-80">
                <GlitchCard
                  src={card.src}
                  alt={card.alt}
                  className="rounded-lg"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Minimal stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-white/5 pt-8 md:grid-cols-4"
        >
          {[
            { v: "8", l: "domains", c: "#00fff7" },
            { v: "47", l: "members", c: "#ff003c" },
            { v: "12", l: "patents", c: "#b026ff" },
            { v: "230+", l: "projects", c: "#39ff14" },
          ].map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <div
                className="font-display text-3xl font-light sm:text-4xl"
                style={{ color: s.c, textShadow: `0 0 12px ${s.c}80` }}
              >
                {s.v}
              </div>
              <div className="mt-0.5 font-mono-cyber text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

