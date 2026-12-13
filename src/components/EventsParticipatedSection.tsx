"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function EventsParticipatedSection() {
  const { scrollYProgress } = useScroll();
  const rotorRotation = useTransform(scrollYProgress, [0, 1], [0, 1440]);

  return (
    <main className="projects-page events-participated-page min-h-screen">
      <header className="projects-page-header">
        <a href="/" aria-label="Return to Robotics Society home"><img src="/navbar-logo.png" alt="Robotics Society" /></a>
        <a className="projects-home-link" href="/"><span aria-hidden="true">←</span> RETURN TO BASE</a>
      </header>
      <section className="projects-section relative overflow-hidden">
        <div aria-hidden="true" className="projects-grid absolute inset-0" />
        <div className="relative z-10 mx-auto w-full px-4 sm:px-5 lg:px-5">
          <div className="projects-hero relative flex min-h-[min(88svh,900px)] flex-col justify-center">
            <div className="mb-6 flex items-center gap-3 font-mono-cyber text-[10px] uppercase tracking-[0.38em] text-blue-300 sm:mb-8">
              <span className="projects-diamond" /><span>section_01 // field log</span>
            </div>
            <div className="projects-title-wrap relative">
              <motion.h1 className="projects-title events-participated-title" aria-label="Events Participated" initial={{ x: "-115vw", opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 100, damping: 18, mass: 0.75, delay: 0.1 }}>
                EVENTS PARTICIPATED
              </motion.h1>
            </div>
            <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
              <p className="max-w-xl font-body text-sm font-light leading-relaxed text-zinc-400 sm:text-base">From competition floors to collaborative builds, explore the events our team has taken part in.</p>
              <a href="#events-participated-archive" className="projects-scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight aria-hidden="true" className="h-4 w-4" /></a>
            </div>
            <div className="scroll-motor" aria-hidden="true">
              <div className="scroll-motor-assembly"><motion.img className="scroll-motor-fan" src="/scroll-motor-fan.png" alt="" style={{ rotate: rotorRotation }} /></div>
              <span>SCROLL DRIVE</span>
            </div>
          </div>
          <div id="events-participated-archive" className="projects-archive events-participated-archive scroll-mt-8">
            <div className="mb-0 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div><p className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-cyan-300">// event log</p><h2 className="font-display text-2xl font-light uppercase tracking-wide text-white sm:text-4xl">Events Participated</h2></div>
              <span className="font-mono-cyber text-[9px] uppercase tracking-[0.2em] text-zinc-600">EVENT ARCHIVE</span>
            </div>
            <figure aria-label="Cybernetic arm artwork" className="events-participated-artwork -mx-4 mt-0 sm:-mx-5 lg:-mx-5">
              <img src="/cybernetic-arm-extended-blade.png" alt="Cybernetic arm with an extended blade" className="block h-auto w-full" />
            </figure>
          </div>
          <section aria-label="Event participation photos" className="events-participated-gallery">
            <div className="achievement-card-grid">
              {[
                { image: "/achievement-best-club.png", title: "Best Club Award", number: "01" },
                { image: "/achievement-eyantra-2025.png", title: "E-Yantra 2025", number: "02" },
                { image: "/achievement-roscon-2025.jpg", title: "ROSCon 2025", number: "03" },
                { image: "/achievement-eyantra-air4.png", title: "E-Yantra AIR 4", number: "04" },
                { image: "/achievement-team.png", title: "ROSCon 2024", number: "05" },
              ].map((event) => (
                <article className="achievement-flip-card" key={event.number} tabIndex={0} aria-label={`${event.title}, hover or focus to reveal`}>
                  <div className="achievement-flip-inner">
                    <div className="achievement-card-face achievement-card-front">
                      <img src={event.image} alt="" loading="lazy" decoding="async" />
                    </div>
                    <div className="achievement-card-face achievement-card-back">
                      <span>ROBOTICS SOCIETY</span>
                      <h3>{event.title}</h3>
                      <span className="achievement-card-accent">EVENT PARTICIPATION</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
