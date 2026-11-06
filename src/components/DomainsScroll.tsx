"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Eye,
  Plane,
  Bot,
  Network,
  CircuitBoard,
  Radar,
  Armchair,
  type LucideIcon,
} from "lucide-react";

interface Domain {
  id: string;
  index: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  stack: string[];
  stat: string;
  statLabel: string;
  color: string;
  colorRgb: string; // "r, g, b" for rgba()
}

const DOMAINS: Domain[] = [
  {
    id: "autonomy",
    index: "01",
    title: "Autonomy",
    tagline: "Perception → planning → control",
    icon: Radar,
    stack: ["ROS2", "LiDAR", "MPC"],
    stat: "47ms",
    statLabel: "latency",
    color: "#00fff7",
    colorRgb: "0, 255, 247",
  },
  {
    id: "vision",
    index: "02",
    title: "Vision",
    tagline: "Real-time neural perception",
    icon: Eye,
    stack: ["PyTorch", "CUDA", "TensorRT"],
    stat: "142 FPS",
    statLabel: "throughput",
    color: "#ff003c",
    colorRgb: "255, 0, 60",
  },
  {
    id: "ai",
    index: "03",
    title: "AI / ML",
    tagline: "Reinforcement learning agents",
    icon: Brain,
    stack: ["JAX", "Isaac", "LoRA"],
    stat: "1.2M",
    statLabel: "sim steps/s",
    color: "#b026ff",
    colorRgb: "176, 38, 255",
  },
  {
    id: "drones",
    index: "04",
    title: "Drones",
    tagline: "Swarm + FPV autonomy",
    icon: Plane,
    stack: ["PX4", "VIO", "MAVLink"],
    stat: "32 units",
    statLabel: "swarm size",
    color: "#ff7b00",
    colorRgb: "255, 123, 0",
  },
  {
    id: "manipulation",
    index: "05",
    title: "Manipulation",
    tagline: "Dexterous arms + grippers",
    icon: Armchair,
    stack: ["MoveIt2", "URDF", "BLDC"],
    stat: "0.05mm",
    statLabel: "repeatability",
    color: "#39ff14",
    colorRgb: "57, 255, 20",
  },
  {
    id: "swarm",
    index: "06",
    title: "Swarm",
    tagline: "Decentralized collective behavior",
    icon: Network,
    stack: ["ESP-NOW", "Boids", "Gazebo"],
    stat: "256",
    statLabel: "mesh nodes",
    color: "#fcee0a",
    colorRgb: "252, 238, 10",
  },
  {
    id: "humanoid",
    index: "07",
    title: "Humanoid",
    tagline: "Bipedal locomotion & balance",
    icon: Bot,
    stack: ["Mujoco", "QP", "ZMP"],
    stat: "1.6 m/s",
    statLabel: "walk speed",
    color: "#1e90ff",
    colorRgb: "30, 144, 255",
  },
  {
    id: "iot",
    index: "08",
    title: "IoT",
    tagline: "Firmware, FPGAs, edge inference",
    icon: CircuitBoard,
    stack: ["FreeRTOS", "Zephyr", "KiCad"],
    stat: "3.4 mA",
    statLabel: "sleep current",
    color: "#ff00d4",
    colorRgb: "255, 0, 212",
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

        {/* Domains console image — replaces the card grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <img
            src="/domains-console.png"
            alt="Robotics Society domains — Coding, Structural, and Electronics modules"
            className="mx-auto h-auto w-full max-w-6xl rounded-lg"
            style={{
              filter: "drop-shadow(0 8px 32px rgba(0, 212, 255, 0.15))",
            }}
          />
        </motion.div>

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

function DomainCard({ domain, delay }: { domain: Domain; delay: number }) {
  const Icon = domain.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay }}
      className="group relative flex flex-col gap-3 overflow-hidden rounded-xl p-5"
      style={{
        // Bold colored gradient background per domain + glassmorphism
        background: `linear-gradient(135deg, rgba(${domain.colorRgb}, 0.22) 0%, rgba(${domain.colorRgb}, 0.08) 50%, rgba(10, 14, 31, 0.6) 100%)`,
        backdropFilter: "blur(12px) saturate(140%)",
        WebkitBackdropFilter: "blur(12px) saturate(140%)",
        border: `1px solid rgba(${domain.colorRgb}, 0.4)`,
        boxShadow: `0 4px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)`,
        transition: "all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = domain.color;
        e.currentTarget.style.boxShadow = `0 8px 30px rgba(${domain.colorRgb}, 0.3), 0 0 20px rgba(${domain.colorRgb}, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)`;
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `rgba(${domain.colorRgb}, 0.4)`;
        e.currentTarget.style.boxShadow = `0 4px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)`;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Giant watermark index in background */}
      <span
        className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-black leading-none opacity-10"
        style={{ color: domain.color }}
      >
        {domain.index}
      </span>

      {/* Index + icon row */}
      <div className="relative flex items-start justify-between">
        <span
          className="font-display text-sm font-bold tracking-widest"
          style={{ color: domain.color }}
        >
          {domain.index}
        </span>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110"
          style={{
            background: `rgba(${domain.colorRgb}, 0.15)`,
            border: `1px solid rgba(${domain.colorRgb}, 0.5)`,
            color: domain.color,
            boxShadow: `0 0 12px rgba(${domain.colorRgb}, 0.3)`,
          }}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* Title */}
      <div className="relative">
        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
          {domain.title}
        </h3>
        <p
          className="mt-1 font-mono-cyber text-[10px] uppercase tracking-[0.15em]"
          style={{ color: domain.color }}
        >
          {domain.tagline}
        </p>
      </div>

      {/* Stack chips */}
      <div className="relative flex flex-wrap gap-1.5">
        {domain.stack.map((s) => (
          <span
            key={s}
            className="rounded px-2 py-0.5 font-mono-cyber text-[9px] uppercase tracking-wider"
            style={{
              border: `1px solid rgba(${domain.colorRgb}, 0.4)`,
              color: domain.color,
              background: `rgba(${domain.colorRgb}, 0.1)`,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Stat */}
      <div
        className="relative mt-auto flex items-baseline gap-1.5 border-t pt-3"
        style={{ borderColor: `rgba(${domain.colorRgb}, 0.15)` }}
      >
        <span
          className="font-display text-2xl font-bold"
          style={{ color: domain.color, textShadow: `0 0 10px rgba(${domain.colorRgb}, 0.6)` }}
        >
          {domain.stat}
        </span>
        <span className="font-mono-cyber text-[9px] uppercase tracking-wider text-zinc-500">
          {domain.statLabel}
        </span>
      </div>
    </motion.article>
  );
}
