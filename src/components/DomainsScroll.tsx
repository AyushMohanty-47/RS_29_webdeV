"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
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
  description: string;
  icon: LucideIcon;
  stack: string[];
  stat: string;
  statLabel: string;
  accent: string;
}

// Accent colors alternate between RED and BLUE/CYAN for that signature cyberpunk feel
const RED = "#ff0040";
const CYAN = "#00d4ff";
const BLUE = "#0080ff";
const MAGENTA = "#d600ff";

const DOMAINS: Domain[] = [
  {
    id: "autonomy",
    index: "01",
    title: "Autonomous Systems",
    tagline: "Self-driving perception → planning → control loop",
    description:
      "Full-stack autonomy stacks for ground vehicles and rovers. We fuse LiDAR, IMU and stereo vision into real-time SLAM pipelines that run on edge hardware under 50ms latency budgets.",
    icon: Radar,
    stack: ["ROS2", "LiDAR", "Kalman", "MPC"],
    stat: "47ms",
    statLabel: "Perception latency",
    accent: CYAN,
  },
  {
    id: "vision",
    index: "02",
    title: "Computer Vision",
    tagline: "Real-time neural perception pipelines",
    description:
      "From YOLO-based object detection to NeRF scene reconstruction, our vision crew ships models that see — under low light, motion blur, and adversarial conditions.",
    icon: Eye,
    stack: ["PyTorch", "TensorRT", "OpenCV", "CUDA"],
    stat: "142 FPS",
    statLabel: "Inference throughput",
    accent: RED,
  },
  {
    id: "ai",
    index: "03",
    title: "AI & Machine Learning",
    tagline: "Reinforcement learning for embodied agents",
    description:
      "Sim-to-real transfer, imitation learning, and foundation-model fine-tuning for manipulation and locomotion. We train policies in Isaac Gym that survive contact with the real world.",
    icon: Brain,
    stack: ["JAX", "Isaac Gym", "RLlib", "LoRA"],
    stat: "1.2M",
    statLabel: "Sim steps / sec",
    accent: BLUE,
  },
  {
    id: "drones",
    index: "04",
    title: "Drone & Aerial Tech",
    tagline: "Swarm coordination and FPV autonomy",
    description:
      "Crazyflie swarms, PX4 flight stacks, and custom FPV racers. We build drones that race, swarm, and explore GPS-denied environments using onboard VIO.",
    icon: Plane,
    stack: ["PX4", "VIO", "MAVLink", "ESCs"],
    stat: "32 units",
    statLabel: "Synchronized swarm",
    accent: MAGENTA,
  },
  {
    id: "manipulation",
    index: "05",
    title: "Robotic Manipulation",
    tagline: "Dexterous arms and end-effectors",
    description:
      "Six-DOF arms with custom grippers and force-controlled insertion tasks. We design end-effectors in CAD, print them in carbon-fiber nylon, and drive them with BLDC servos.",
    icon: Armchair,
    stack: ["MoveIt2", "F/T Sensing", "URDF", "BLDC"],
    stat: "0.05mm",
    statLabel: "Repeatability",
    accent: RED,
  },
  {
    id: "swarm",
    index: "06",
    title: "Swarm Robotics",
    tagline: "Decentralized collective behavior",
    description:
      "Bio-inspired algorithms for hundreds of low-cost agents. We study flocking, foraging, and self-assembly using Kilombots and custom ESP32-S3 mesh nodes.",
    icon: Network,
    stack: ["ESP-NOW", "Gazebo", "Boids", "Consensus"],
    stat: "256 nodes",
    statLabel: "Mesh network",
    accent: CYAN,
  },
  {
    id: "humanoid",
    index: "07",
    title: "Humanoid Robotics",
    tagline: "Bipedal locomotion & balance",
    description:
      "Whole-body control for bipeds using QP-based inverse dynamics and ZMP stabilization. Our flagship humanoid prototype walks, squats, and recovers from shoves.",
    icon: Bot,
    stack: ["Pinocchio", "QP", "ZMP", "Mujoco"],
    stat: "1.6 m/s",
    statLabel: "Walk speed",
    accent: BLUE,
  },
  {
    id: "iot",
    index: "08",
    title: "IoT & Embedded Systems",
    tagline: "Firmware, FPGAs, and edge inference",
    description:
      "Bare-metal C, RTOS multitasking, and custom PCB design. We fabricate in-house and ship field-deployable sensor nodes that sip milliamps and last for months.",
    icon: CircuitBoard,
    stack: ["FreeRTOS", "Zephyr", "KiCad", "VHDL"],
    stat: "3.4 mA",
    statLabel: "Sleep current",
    accent: MAGENTA,
  },
];

export default function DomainsScroll() {
  return (
    <section
      id="domains"
      className="gradient-dark-redblue noise cyber-grid relative overflow-hidden py-24 sm:py-32"
    >
      {/* Caution-tape top divider */}
      <div className="caution-stripes absolute left-0 right-0 top-0 z-10 h-4" />

      {/* Big background watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]"
      >
        <span className="font-display text-[28vw] font-black uppercase leading-none text-white">
          DOMAINS
        </span>
      </div>

      {/* Section header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-neon-red/70" />
            <span className="font-mono-cyber text-xs uppercase tracking-[0.4em] text-neon-cyan">
              {"section_02 // research_domains"}
            </span>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-5xl font-black uppercase leading-none text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl">
              All the <span className="neon-red">Domains</span>
              <br />
              we operate in
            </h2>
            <p className="max-w-md font-rajdhani text-lg font-light text-zinc-300">
              Eight research verticals. One collective. Scroll through the
              entire stack — from silicon to swarm intelligence.
            </p>
          </div>
        </motion.div>

        {/* Scrollable domain cards */}
        <div className="cyber-scroll relative z-10 max-h-[80vh] overflow-y-auto pr-3">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {DOMAINS.map((d, i) => (
              <DomainCard key={d.id} domain={d} delay={i * 0.08} />
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4"
        >
          {[
            { v: "8", l: "Research domains", c: RED },
            { v: "47", l: "Active members", c: CYAN },
            { v: "12", l: "Patents filed", c: RED },
            { v: "230+", l: "Projects shipped", c: CYAN },
          ].map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <div
                className="font-display text-4xl font-black sm:text-5xl"
                style={{ color: s.c, textShadow: `0 0 16px ${s.c}80` }}
              >
                {s.v}
              </div>
              <div className="mt-1 font-mono-cyber text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Caution-tape bottom divider */}
      <div className="caution-stripes absolute bottom-0 left-0 right-0 z-10 h-4" />
    </section>
  );
}

function DomainCard({ domain, delay }: { domain: Domain; delay: number }) {
  const Icon = domain.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="domain-card clip-cyber group relative flex flex-col gap-4 border-2 border-white/15 bg-black/80 p-6 backdrop-blur-sm"
    >
      {/* Index + icon */}
      <div className="flex items-start justify-between">
        <span
          className="font-display text-5xl font-black opacity-40"
          style={{ color: domain.accent }}
        >
          {domain.index}
        </span>
        <div
          className="flex h-12 w-12 items-center justify-center border-2 transition-transform group-hover:scale-110"
          style={{
            borderColor: domain.accent,
            color: domain.accent,
            boxShadow: `0 0 16px ${domain.accent}50`,
          }}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
          {domain.title}
        </h3>
        <p
          className="mt-1 font-mono-cyber text-[11px] uppercase tracking-[0.2em]"
          style={{ color: domain.accent }}
        >
          {domain.tagline}
        </p>
      </div>

      {/* Description */}
      <p className="font-rajdhani text-sm font-light leading-relaxed text-zinc-300">
        {domain.description}
      </p>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-2">
        {domain.stack.map((s) => (
          <span
            key={s}
            className="border border-white/20 bg-white/5 px-2 py-1 font-mono-cyber text-[10px] uppercase tracking-wider text-zinc-300"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Stat */}
      <div className="mt-auto flex items-baseline gap-2 border-t border-white/10 pt-4">
        <span
          className="font-display text-3xl font-black"
          style={{ color: domain.accent, textShadow: `0 0 12px ${domain.accent}90` }}
        >
          {domain.stat}
        </span>
        <span className="font-mono-cyber text-[10px] uppercase tracking-wider text-zinc-400">
          {domain.statLabel}
        </span>
      </div>
    </motion.article>
  );
}
