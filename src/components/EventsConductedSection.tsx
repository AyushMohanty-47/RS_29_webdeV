"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import EventsConductedSlider from "@/components/EventsConductedSlider";

export default function EventsConductedSection() {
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
              <motion.h1 className="projects-title events-participated-title" aria-label="Events Conducted" initial={{ x: "-115vw", opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 100, damping: 18, mass: 0.75, delay: 0.1 }}>
                EVENTS CONDUCTED
              </motion.h1>
            </div>
            <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
              <p className="max-w-xl font-body text-sm font-light leading-relaxed text-zinc-400 sm:text-base">Workshops, competitions, and community events brought to life by our team.</p>
              <a href="#events-conducted-archive" className="projects-scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight aria-hidden="true" className="h-4 w-4" /></a>
            </div>
            <div className="scroll-motor" aria-hidden="true">
              <div className="scroll-motor-assembly"><motion.img className="scroll-motor-fan" src="/scroll-motor-fan.png" alt="" style={{ rotate: rotorRotation }} /></div>
              <span>SCROLL DRIVE</span>
            </div>
          </div>
          <div id="events-conducted-archive" className="projects-archive events-participated-archive scroll-mt-8">
            <div className="mb-0 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div><p className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-cyan-300">// event log</p><h2 className="font-display text-2xl font-light uppercase tracking-wide text-white sm:text-4xl">Events Conducted</h2></div>
              <span className="font-mono-cyber text-[9px] uppercase tracking-[0.2em] text-zinc-600">EVENT ARCHIVE</span>
            </div>
            <EventsConductedSlider />
          </div>
        </div>
      </section>
    </main>
  );
}
