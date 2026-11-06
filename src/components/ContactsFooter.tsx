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

/**
 * Contacts / footer section — dark cyberpunk style with red + blue neon glow.
 * Big "CONTACT THE CREW" header, contact details, social links, newsletter signup.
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
      className="relative overflow-hidden bg-cyber-darker text-white"
    >
      {/* Background glow + grid */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(255,0,64,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(0,128,255,0.18) 0%, transparent 60%), linear-gradient(180deg, #02040a 0%, #050810 50%, #02040a 100%)",
        }}
      />
      <div aria-hidden className="cyber-grid absolute inset-0 z-0 opacity-50" />
      <NeonDecorations />

      {/* Top: huge "CONTACT" header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 border-b border-neon-cyan/20 pb-12"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 rotate-45 border-2 border-neon-red pulse-glow-red" />
            <span className="font-mono-cyber text-xs uppercase tracking-[0.4em] text-neon-cyan">
              {"section_03 // uplink_established"}
            </span>
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="accent-underline">CONTACT</span>
            <br />
            <span className="neon-red">THE CREW</span>
          </h2>
          <p className="mt-4 max-w-2xl font-rajdhani text-xl font-light leading-snug text-zinc-300">
            Recruiters, collaborators, aspiring builders — drop us a line. We
            meet every Friday at the workshop, and the coffee is always on.
          </p>
        </motion.div>

        {/* Middle: contact grid + newsletter */}
        <div className="relative z-10 grid grid-cols-1 gap-12 py-16 lg:grid-cols-12">
          {/* Left: contact details */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-display text-2xl font-black uppercase neon-cyan">
              Reach us directly
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ContactCard
                icon={<MapPin className="h-5 w-5" />}
                label="Location"
                lines={["Block 7, Innovation Lab", "Tech University Campus", "Bengaluru 560001, IN"]}
                accent="red"
              />
              <ContactCard
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                lines={["hello@robotics-society.io", "recruit@robotics-society.io"]}
                accent="blue"
              />
              <ContactCard
                icon={<Phone className="h-5 w-5" />}
                label="Phone"
                lines={["+91 80 4567 8901", "Mon–Fri, 10:00–18:00 IST"]}
                accent="red"
              />
              <ContactCard
                icon={<Clock className="h-5 w-5" />}
                label="Workshop hours"
                lines={["Fri: 17:00 → late", "Sat: 10:00 → 22:00", "Open build nights weekly"]}
                accent="blue"
              />
            </div>

            {/* Social row */}
            <div className="mt-8">
              <div className="mb-3 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                — Follow the signal
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Youtube, label: "YouTube" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter / X" },
                  { icon: Facebook, label: "Facebook" },
                  { icon: Github, label: "GitHub" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      className="group flex items-center gap-2 border-2 border-neon-cyan/40 bg-black/40 px-3 py-2 font-mono-cyber text-[10px] uppercase tracking-widest text-neon-cyan transition-all hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_20px_rgba(0,212,255,0.6)]"
                    >
                      <Icon className="h-4 w-4" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: newsletter signup */}
          <div className="lg:col-span-5">
            <div className="clip-cyber relative border-2 border-neon-red bg-black p-6 sm:p-8">
              {/* Glow accents */}
              <div className="absolute -left-3 -top-3 h-6 w-16 bg-neon-red shadow-[0_0_16px_rgba(255,0,64,0.8)]" />
              <div className="absolute -right-3 -top-3 h-6 w-16 bg-neon-cyan shadow-[0_0_16px_rgba(0,212,255,0.8)]" />

              <div className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-neon-cyan">
                {"// encrypted channel"}
              </div>
              <h3 className="mb-3 font-display text-3xl font-black uppercase leading-tight text-white">
                Patch into the{" "}
                <span className="neon-red">uplink</span>
              </h3>
              <p className="mb-6 font-rajdhani text-sm font-light text-zinc-300">
                Monthly drop: build logs, firmware releases, recruit calls, and
                swarm experiments. No spam, ever.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label
                  htmlFor="newsletter-email"
                  className="font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-neon-cyan"
                >
                  Enter your email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.io"
                    className="flex-1 border-2 border-neon-cyan bg-black px-4 py-3 font-mono-cyber text-sm text-neon-cyan placeholder:text-neon-cyan/40 focus:outline-none focus:ring-2 focus:ring-neon-red focus:border-neon-red"
                  />
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-2 border-2 border-neon-red bg-neon-red px-5 py-3 font-display text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-neon-red hover:shadow-[0_0_20px_rgba(255,0,64,0.6)]"
                  >
                    Submit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-2 border-neon-cyan bg-neon-cyan/10 px-4 py-3 font-mono-cyber text-xs uppercase tracking-wider text-neon-cyan"
                  >
                    ✓ Uplink established. Welcome to Robotics Society.
                  </motion.div>
                )}

                <label className="mt-2 flex items-start gap-3 font-mono-cyber text-[10px] uppercase tracking-wider text-zinc-400">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 accent-neon-red"
                  />
                  <span>
                    I consent to receive transmissions from Robotics Society
                    and confirm I am 16+ years of age. See our privacy protocol.
                  </span>
                </label>
              </form>

              {/* Partner logos strip */}
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  Backed by
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <span>NVIDIA</span>
                  <span className="text-zinc-700">·</span>
                  <span>ARDUINO</span>
                  <span className="text-zinc-700">·</span>
                  <span>BCILABS</span>
                  <span className="text-zinc-700">·</span>
                  <span>OPENAI</span>
                  <span className="text-zinc-700">·</span>
                  <span>TEXAS INSTRUMENTS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-neon-cyan/20 bg-black px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 font-mono-cyber text-[10px] uppercase tracking-[0.25em] md:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rotate-45 border-2 border-neon-cyan pulse-glow-blue" />
            <span className="neon-cyan">ROBOTICS</span>
            <span className="text-white">{"//"}</span>
            <span className="text-zinc-400">SOCIETY · EST. 2025</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-zinc-500">
            <a href="#" className="transition-colors hover:text-neon-cyan">Privacy</a>
            <a href="#" className="transition-colors hover:text-neon-cyan">Code of Conduct</a>
            <a href="#" className="transition-colors hover:text-neon-cyan">Press Kit</a>
            <span className="neon-red">{"v2.077 // build_20771106"}</span>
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
  const color = accent === "red" ? "#ff0040" : "#00d4ff";
  return (
    <div
      className="group clip-cyber relative border-2 bg-black/60 p-4 backdrop-blur-sm transition-all hover:bg-black/80"
      style={{
        borderColor: `${color}40`,
        boxShadow: `0 0 0 0 ${color}00`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.boxShadow = `0 0 20px ${color}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${color}40`;
        e.currentTarget.style.boxShadow = `0 0 0 0 ${color}00`;
      }}
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className="flex h-8 w-8 items-center justify-center border-2 text-white transition-colors"
          style={{ borderColor: color, background: color, boxShadow: `0 0 12px ${color}80` }}
        >
          {icon}
        </span>
        <span
          className="font-display text-xs font-bold uppercase tracking-widest"
          style={{ color }}
        >
          {label}
        </span>
      </div>
      <div className="space-y-0.5 font-rajdhani text-sm font-medium text-zinc-200">
        {lines.map((l, i) => (
          <p key={i} className="leading-snug">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Neon decorative SVG overlays layered behind the dark footer. */
function NeonDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {/* Top-left neon circuit */}
      <svg
        className="absolute -left-10 -top-10 h-48 w-48 opacity-60"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M10 10 L60 10 L60 60 L120 60 L120 10 L190 10"
          stroke="#ff0040"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="60" cy="60" r="6" fill="#ff0040" />
        <circle cx="120" cy="60" r="4" fill="#00d4ff" />
        <path
          d="M10 100 L40 100 L40 140 L80 140"
          stroke="#00d4ff"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="80" cy="140" r="5" fill="#00d4ff" />
      </svg>

      {/* Bottom-right neon hex */}
      <svg
        className="absolute -bottom-10 -right-10 h-56 w-56 opacity-50"
        viewBox="0 0 200 200"
        fill="none"
      >
        <polygon
          points="100,20 170,60 170,140 100,180 30,140 30,60"
          stroke="#0080ff"
          strokeWidth="2"
          fill="none"
        />
        <polygon
          points="100,50 145,75 145,125 100,150 55,125 55,75"
          stroke="#ff0040"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="100" cy="100" r="8" fill="#00d4ff" />
      </svg>

      {/* Mid-right neon data stream */}
      <svg
        className="absolute right-1/4 top-1/3 h-32 w-32 opacity-50"
        viewBox="0 0 100 100"
        fill="none"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1={10 + i * 10}
            y1={10}
            x2={10 + i * 10}
            y2={90}
            stroke={i % 2 === 0 ? "#ff0040" : "#00d4ff"}
            strokeWidth="1"
            opacity={0.4 + (i % 3) * 0.2}
          />
        ))}
      </svg>

      {/* Spray dots — deterministic neon */}
      <svg className="absolute left-1/3 top-10 h-40 w-40 opacity-40" viewBox="0 0 100 100">
        {Array.from({ length: 40 }).map((_, i) => {
          const cx = (i * 37 + 13) % 100;
          const cy = (i * 71 + 29) % 100;
          const r = ((i * 17) % 20) / 10 + 0.5;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={i % 2 === 0 ? "#ff0040" : "#00d4ff"}
            />
          );
        })}
      </svg>

      {/* Bottom caution stripe accent */}
      <div
        className="absolute bottom-1/3 left-0 h-1 w-1/2 opacity-50"
        style={{
          background:
            "repeating-linear-gradient(90deg, transparent 0 14px, #ff0040 14px 18px, #00d4ff 18px 22px, transparent 22px 28px)",
        }}
      />
    </div>
  );
}
