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
 * Contacts / footer section — image-1 style: bright yellow background,
 * red graffiti decorations, big "CONTACT" header, contact details, social links,
 * and a newsletter signup (echoing image 2's signup form).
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
      className="relative overflow-hidden bg-cyber-yellow text-black"
    >
      {/* Graffiti scribbles — decorative SVG overlays */}
      <GraffitiDecorations />

      {/* Top: huge "CONTACT" header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 border-b-4 border-black pb-12"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 rotate-45 bg-neon-red" />
            <span className="font-mono-cyber text-xs uppercase tracking-[0.4em] text-black/70">
              {"section_03 // uplink_established"}
            </span>
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter text-black sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="graffiti-underline">CONTACT</span>
            <br />
            <span className="text-neon-red">THE CREW</span>
          </h2>
          <p className="mt-4 max-w-2xl font-rajdhani text-xl font-medium leading-snug text-black/80">
            Recruiters, collaborators, aspiring builders — drop us a line. We
            meet every Friday at the workshop, and the coffee is always on.
          </p>
        </motion.div>

        {/* Middle: contact grid + newsletter */}
        <div className="relative z-10 grid grid-cols-1 gap-12 py-16 lg:grid-cols-12">
          {/* Left: contact details */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-display text-2xl font-black uppercase text-black">
              Reach us directly
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ContactCard
                icon={<MapPin className="h-5 w-5" />}
                label="Location"
                lines={["Block 7, Innovation Lab", "Tech University Campus", "Bengaluru 560001, IN"]}
              />
              <ContactCard
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                lines={["hello@nexusrobotics.io", "recruit@nexusrobotics.io"]}
              />
              <ContactCard
                icon={<Phone className="h-5 w-5" />}
                label="Phone"
                lines={["+91 80 4567 8901", "Mon–Fri, 10:00–18:00 IST"]}
              />
              <ContactCard
                icon={<Clock className="h-5 w-5" />}
                label="Workshop hours"
                lines={["Fri: 17:00 → late", "Sat: 10:00 → 22:00", "Open build nights weekly"]}
              />
            </div>

            {/* Social row */}
            <div className="mt-8">
              <div className="mb-3 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-black/60">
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
                      className="group flex items-center gap-2 border-2 border-black bg-black/0 px-3 py-2 font-mono-cyber text-[10px] uppercase tracking-widest text-black transition-all hover:bg-black hover:text-neon-yellow"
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
            <div className="relative border-4 border-black bg-black p-6 text-neon-yellow sm:p-8">
              {/* Tape corners */}
              <div className="absolute -left-3 -top-3 h-6 w-16 -rotate-12 bg-neon-red" />
              <div className="absolute -right-3 -top-3 h-6 w-16 rotate-12 bg-neon-red" />

              <div className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-neon-green">
                {"// "}encrypted channel
              </div>
              <h3 className="mb-3 font-display text-3xl font-black uppercase leading-tight text-neon-yellow">
                Patch into the uplink
              </h3>
              <p className="mb-6 font-rajdhani text-sm font-light text-white/80">
                Monthly drop: build logs, firmware releases, recruit calls, and
                swarm experiments. No spam, ever.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label
                  htmlFor="newsletter-email"
                  className="font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-neon-green"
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
                    className="flex-1 border-2 border-neon-green bg-black px-4 py-3 font-mono-cyber text-sm text-neon-green placeholder:text-neon-green/40 focus:outline-none focus:ring-2 focus:ring-neon-pink"
                  />
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-2 border-2 border-neon-yellow bg-neon-yellow px-5 py-3 font-display text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-neon-yellow"
                  >
                    Submit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-2 border-neon-green bg-neon-green/10 px-4 py-3 font-mono-cyber text-xs uppercase tracking-wider text-neon-green"
                  >
                    ✓ Uplink established. Welcome to NEXUS.
                  </motion.div>
                )}

                <label className="mt-2 flex items-start gap-3 font-mono-cyber text-[10px] uppercase tracking-wider text-white/70">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 accent-neon-pink"
                  />
                  <span>
                    I consent to receive transmissions from NEXUS Robotics and
                    confirm I am 16+ years of age. See our privacy protocol.
                  </span>
                </label>
              </form>

              {/* Partner logos strip */}
              <div className="mt-6 border-t border-white/20 pt-4">
                <div className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Backed by
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-xs font-bold uppercase tracking-wider text-white/70">
                  <span>NVIDIA</span>
                  <span className="text-white/30">·</span>
                  <span>ARDUINO</span>
                  <span className="text-white/30">·</span>
                  <span>BCILABS</span>
                  <span className="text-white/30">·</span>
                  <span>OPENAI</span>
                  <span className="text-white/30">·</span>
                  <span>TEXAS INSTRUMENTS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t-4 border-black bg-black px-6 py-6 text-neon-yellow">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 font-mono-cyber text-[10px] uppercase tracking-[0.25em] md:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rotate-45 bg-neon-green pulse-glow" />
            <span className="text-neon-green">NEXUS</span>
            <span className="text-white">{"//"}</span>
            <span className="text-white">ROBOTICS SOCIETY · EST. 2025</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-white/60">
            <a href="#" className="transition-colors hover:text-neon-yellow">Privacy</a>
            <a href="#" className="transition-colors hover:text-neon-yellow">Code of Conduct</a>
            <a href="#" className="transition-colors hover:text-neon-yellow">Press Kit</a>
            <span className="text-neon-green">{"v2.077 // build_20771106"}</span>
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
}: {
  icon: React.ReactNode;
  label: string;
  lines: string[];
}) {
  return (
    <div className="group relative border-2 border-black bg-white/40 p-4 transition-all hover:bg-black hover:text-neon-yellow">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center border-2 border-black bg-neon-red text-white transition-colors group-hover:bg-neon-yellow group-hover:text-black">
          {icon}
        </span>
        <span className="font-display text-xs font-bold uppercase tracking-widest">
          {label}
        </span>
      </div>
      <div className="space-y-0.5 font-rajdhani text-sm font-medium">
        {lines.map((l, i) => (
          <p key={i} className="leading-snug">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Hand-drawn-looking graffiti scribbles layered behind the yellow footer. */
function GraffitiDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {/* Top-left spray burst */}
      <svg
        className="absolute -left-10 -top-10 h-48 w-48 opacity-70"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M20 100 Q40 20 100 30 T180 100 Q160 180 100 170 T20 100Z"
          fill="#ff003c"
          opacity="0.5"
        />
        <path
          d="M60 60 L140 60 L140 80 L80 80 L80 100 L130 100 L130 120 L80 120 L80 140 L140 140"
          stroke="#000"
          strokeWidth="6"
          fill="none"
          strokeLinecap="square"
        />
      </svg>

      {/* Bottom-right zig-zag */}
      <svg
        className="absolute -bottom-10 -right-10 h-56 w-56 opacity-60"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M10 180 L40 120 L70 160 L100 100 L130 150 L160 90 L190 140"
          stroke="#ff003c"
          strokeWidth="10"
          fill="none"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="170" cy="40" r="22" fill="#000" />
        <circle cx="170" cy="40" r="10" fill="#fcee0a" />
      </svg>

      {/* Mid-right star burst */}
      <svg
        className="absolute right-1/4 top-1/3 h-32 w-32 opacity-50"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 5 L58 38 L92 32 L66 55 L84 88 L50 70 L16 88 L34 55 L8 32 L42 38 Z"
          fill="#000"
        />
      </svg>

      {/* Spray dots — deterministic positions (no Math.random → no hydration mismatch) */}
      <svg className="absolute left-1/3 top-10 h-40 w-40 opacity-40" viewBox="0 0 100 100">
        {Array.from({ length: 40 }).map((_, i) => {
          // pseudo-random but stable across server & client renders
          const cx = ((i * 37 + 13) % 100);
          const cy = ((i * 71 + 29) % 100);
          const r = ((i * 17) % 20) / 10 + 0.5;
          return <circle key={i} cx={cx} cy={cy} r={r} fill="#ff003c" />;
        })}
      </svg>

      {/* Caution stripe accent */}
      <div
        className="absolute bottom-1/3 left-0 h-2 w-1/2 opacity-70"
        style={{
          background:
            "repeating-linear-gradient(90deg, #000 0 14px, #fcee0a 14px 28px)",
        }}
      />
    </div>
  );
}
