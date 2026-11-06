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
  // CSS color value + matching utility class name
  color: string;
  neonClass: string;
}

// Full cyberpunk neon rainbow — one accent per domain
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
    neonClass: "neon-cyan",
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
    neonClass: "neon-red",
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
    neonClass: "neon-purple",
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
    neonClass: "neon-orange",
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
    neonClass: "neon-green",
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
    neonClass: "neon-yellow",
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
    neonClass: "neon-blue",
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
    neonClass: "neon-magenta",
  },
];

export default function DomainsScroll() {
  return (
    <section
      id="domains"
      className="relative overflow-hidden py-20 sm:py-24"
    >
      {/* Subtle dark gradient over the global video bg, scoped to this section */}
      <div
        aria-hidden
        className="absolute inset-0 -z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,16,0.4) 0%, rgba(5,8,16,0.2) 50%, rgba(5,8,16,0.4) 100%)",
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
              Eight verticals. One collective. From silicon to swarm
              intelligence.
            </p>
          </div>
        </motion.div>

        {/* Domain cards grid — scrollable */}
        <div className="cyber-scroll relative z-10 max-h-[78vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {DOMAINS.map((d, i) => (
              <DomainCard key={d.id} domain={d} delay={i * 0.05} />
            ))}
          </div>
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

function DomainCard({ domain, delay }: { domain: Domain; delay: number }) {
  const Icon = domain.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay }}
      className="domain-card clip-cyber group relative flex flex-col gap-3 border bg-black/60 p-4 backdrop-blur-sm"
      style={{
        borderColor: `${domain.color}30`,
        color: domain.color,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = domain.color;
        e.currentTarget.style.boxShadow = `0 0 18px ${domain.color}40, inset 0 0 18px ${domain.color}08`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${domain.color}30`;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Index + icon */}
      <div className="flex items-start justify-between">
        <span
          className="font-display text-2xl font-light opacity-50"
          style={{ color: domain.color }}
        >
          {domain.index}
        </span>
        <div
          className="flex h-9 w-9 items-center justify-center border transition-transform group-hover:scale-110"
          style={{
            borderColor: domain.color,
            color: domain.color,
            boxShadow: `0 0 10px ${domain.color}50`,
          }}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="font-display text-base font-medium uppercase tracking-wide text-white">
          {domain.title}
        </h3>
        <p
          className="mt-0.5 font-mono-cyber text-[10px] uppercase tracking-[0.15em]"
          style={{ color: domain.color }}
        >
          {domain.tagline}
        </p>
      </div>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-1.5">
        {domain.stack.map((s) => (
          <span
            key={s}
            className="border px-1.5 py-0.5 font-mono-cyber text-[9px] uppercase tracking-wider"
            style={{
              borderColor: `${domain.color}40`,
              color: domain.color,
              background: `${domain.color}10`,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Stat */}
      <div className="mt-auto flex items-baseline gap-1.5 border-t border-white/5 pt-3">
        <span
          className="font-display text-xl font-medium"
          style={{ color: domain.color, textShadow: `0 0 10px ${domain.color}90` }}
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
