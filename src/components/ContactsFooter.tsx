"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Youtube,
  Facebook,
  Twitter,
  Instagram,
  Github,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import StarfieldBackground from "./StarfieldBackground";

/**
 * Contacts / footer — minimal, dark blue + dark red.
 * Cyberpunk video plays behind via VideoBackground (page-level).
 */
export default function ContactsFooter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#02030a] text-white"
    >
      {/* Galaxy background — minimal small interactive stars + nebula glow */}
      <StarfieldBackground starCount={150} backgroundColor="#02030a" />

      {/* Top edge blend — fades from the domains glass above into the galaxy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,14,31,0.7) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-none px-4 pt-20 sm:px-8 sm:pt-24 lg:px-12">
        {/* Minimal header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3 border-b border-white/5 pb-8"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rotate-45 border border-red-400 pulse-glow-red" />
            <span className="font-mono-cyber text-[10px] uppercase tracking-[0.4em] tone-blue">
              {"section_03 // uplink"}
            </span>
          </div>
          <h2 className="font-display text-4xl font-light uppercase leading-[0.9] tracking-tight text-white sm:text-6xl md:text-7xl">
            <span className="accent-underline">contact</span>{" "}
            <span className="tone-red">the crew</span>
          </h2>
          <p className="mt-2 max-w-md font-body text-sm font-light text-zinc-400">
            Recruiters, collaborators, builders — drop us a line. Open build
            nights every Friday.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="relative z-10 grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
          {/* Left: contact details */}
          <div className="lg:col-span-7">
            <h3 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.3em] tone-blue">
              reach us directly
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ContactCard
                icon={<MapPin className="h-4 w-4" />}
                label="location"
                lines={["Block 7, Innovation Lab", "Tech University Campus", "Bengaluru 560001"]}
                accent="red"
              />
              <ContactCard
                icon={<Mail className="h-4 w-4" />}
                label="email"
                lines={["hello@robotics-society.io", "recruit@robotics-society.io"]}
                accent="blue"
              />
              <ContactCard
                icon={<Phone className="h-4 w-4" />}
                label="phone"
                lines={["+91 80 4567 8901", "Mon–Fri · 10:00–18:00 IST"]}
                accent="red"
              />
              <ContactCard
                icon={<Clock className="h-4 w-4" />}
                label="workshop"
                lines={["Fri: 17:00 → late", "Sat: 10:00 → 22:00"]}
                accent="blue"
              />
            </div>

            {/* Social row */}
            <div className="mt-6">
              <div className="mb-2 font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                — follow the signal
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Youtube, label: "YT" },
                  { icon: Instagram, label: "IG" },
                  { icon: Twitter, label: "X" },
                  { icon: Facebook, label: "FB" },
                  { icon: Github, label: "GH" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      className="group flex h-9 w-9 items-center justify-center border border-blue-500/30 bg-black/40 text-blue-400 transition-all hover:border-blue-400 hover:bg-blue-400 hover:text-black hover:shadow-[0_0_12px_rgba(77,127,245,0.6)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: newsletter signup */}
          <div className="lg:col-span-5">
            <div className="clip-cyber relative border border-red-500/30 bg-black/70 p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] tone-blue">
                {"// newsletter"}
              </div>
              <h3 className="mb-2 font-display text-xl font-medium uppercase leading-tight text-white">
                patch into the <span className="tone-red">uplink</span>
              </h3>
              <p className="mb-4 font-body text-xs font-light text-zinc-400">
                Monthly drop: build logs, recruit calls, swarm experiments.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                <label
                  htmlFor="newsletter-email"
                  className="font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-500"
                >
                  email address
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.io"
                    className="flex-1 border border-blue-500/40 bg-black px-3 py-2 font-mono-cyber text-xs text-blue-300 placeholder:text-blue-500/40 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-red-400"
                  />
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-1.5 border border-red-400 bg-red-400/10 px-4 py-2 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-red-300 transition-all hover:bg-red-400 hover:text-black hover:shadow-[0_0_14px_rgba(232,74,74,0.6)]"
                  >
                    submit
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border border-blue-400 bg-blue-400/10 px-3 py-2 font-mono-cyber text-[10px] uppercase tracking-wider text-blue-300"
                  >
                    ✓ uplink established · welcome
                  </motion.div>
                )}

                <label className="mt-1 flex items-start gap-2 font-mono-cyber text-[9px] uppercase tracking-wider text-zinc-500">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-3 w-3 accent-red-400"
                  />
                  <span>
                    I consent to receive transmissions from Robotics Society
                    and confirm I am 16+.
                  </span>
                </label>
              </form>

              {/* Partner strip */}
              <div className="mt-4 border-t border-white/5 pt-3">
                <div className="mb-1.5 font-mono-cyber text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                  backed by
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                  <span>NVIDIA</span>
                  <span className="text-zinc-700">·</span>
                  <span>Arduino</span>
                  <span className="text-zinc-700">·</span>
                  <span>BCI</span>
                  <span className="text-zinc-700">·</span>
                  <span>OpenAI</span>
                  <span className="text-zinc-700">·</span>
                  <span>TI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/5 bg-black/70 px-4 py-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-none flex-col items-center justify-between gap-2 font-mono-cyber text-[9px] uppercase tracking-[0.25em] md:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rotate-45 border border-blue-400 pulse-glow-blue" />
            <span className="tone-blue">robotics</span>
            <span className="text-zinc-700">{"//"}</span>
            <span className="text-zinc-500">society · est. 2025</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-zinc-600">
            <a href="#" className="transition-colors hover:tone-blue">privacy</a>
            <a href="#" className="transition-colors hover:tone-blue">conduct</a>
            <a href="#" className="transition-colors hover:tone-blue">press</a>
            <span className="tone-red">{"v16.0"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactCard({
  icon,
  label,
  lines,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  lines: string[];
  accent: "red" | "blue";
}) {
  const color = accent === "red" ? "#e84a4a" : "#4d7ff5";
  return (
    <div
      className="clip-cyber group relative border bg-black/50 p-3 backdrop-blur-sm transition-all hover:bg-black/70"
      style={{ borderColor: `${color}25` }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${color}80`;
        e.currentTarget.style.boxShadow = `0 0 14px ${color}30`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${color}25`;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className="flex h-6 w-6 items-center justify-center border text-white"
          style={{ borderColor: color, background: `${color}20`, color }}
        >
          {icon}
        </span>
        <span
          className="font-display text-[10px] font-medium uppercase tracking-[0.25em]"
          style={{ color }}
        >
          {label}
        </span>
      </div>
      <div className="space-y-0.5 font-body text-xs font-light text-zinc-300">
        {lines.map((l, i) => (
          <p key={i} className="leading-snug">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}
