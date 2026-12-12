"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

const projects = [
  { name: "TIRV", color: "#20a66b" },
  { name: "photogrammetry", color: "#009eb2" },
  { name: "UAV", color: "#ffbd59" },
  { name: "ROUV", color: "#b52424" },
  { name: "quadruped", color: "#8056c8" },
];

const desktopThreadPaths = [
  "M 500 150 C 420 150 390 370 250 370",
  "M 500 150 C 590 150 620 295 740 295",
  "M 500 150 C 400 300 350 500 400 600",
  "M 500 150 C 650 280 710 430 640 509",
  "M 500 150 C 510 320 510 520 520 654",
];

const mobileThreadPaths = [
  "M 500 45 C 390 80 250 220 60 301",
  "M 500 45 C 390 100 250 300 60 400",
  "M 500 45 C 390 140 250 390 60 498",
  "M 500 45 C 390 180 250 500 60 597",
  "M 500 45 C 390 220 250 600 60 696",
];

const nodeTops = [43, 36, 75, 64, 86];
const nodeLefts = [4, 74, 18, 63, 39];
const nodeWidths = [21, 23, 22, 24, 20];
const mobileNodeTops = [36, 49, 62, 75, 88];

export default function ProjectsSection() {
  const { scrollYProgress } = useScroll();
  const rotorRotation = useTransform(scrollYProgress, [0, 1], [0, 1440]);

  return (
    <main className="projects-page min-h-screen">
      <header className="projects-page-header">
        <a href="/" aria-label="Return to Robotics Society home">
          <img src="/navbar-logo.png" alt="Robotics Society" />
        </a>
        <a className="projects-home-link" href="/">
          <span aria-hidden="true">←</span> RETURN TO BASE
        </a>
      </header>

      <section className="projects-section relative overflow-hidden">
        <div aria-hidden="true" className="projects-grid absolute inset-0" />

        <div className="relative z-10 mx-auto w-full px-4 sm:px-5 lg:px-5">
          <div className="projects-hero relative flex min-h-[min(88svh,900px)] flex-col justify-center">
            <div className="mb-6 flex items-center gap-3 font-mono-cyber text-[10px] uppercase tracking-[0.38em] text-blue-300 sm:mb-8">
              <span className="projects-diamond" />
              <span>section_03 // build archive</span>
            </div>

            <div className="projects-title-wrap relative">
              <motion.h1
                className="projects-title"
                aria-label="Projects"
                initial={{ x: "-115vw", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 18, mass: 0.75, delay: 0.1 }}
              >
                PROJECTS
              </motion.h1>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
              <p className="max-w-xl font-body text-sm font-light leading-relaxed text-zinc-400 sm:text-base">
                Ideas engineered into machines, systems, and software. Scroll to explore the build archive.
              </p>
              <a href="#project-archive" className="projects-scroll-cue">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div className="scroll-motor" aria-hidden="true">
              <div className="scroll-motor-assembly">
                <motion.img className="scroll-motor-fan" src="/scroll-motor-fan.png" alt="" style={{ rotate: rotorRotation }} />
              </div>
              <span>SCROLL DRIVE</span>
            </div>
          </div>

          <div id="project-archive" className="projects-archive scroll-mt-8 pb-24 sm:pb-32">
            <div className="mb-0 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="mb-2 font-mono-cyber text-[10px] uppercase tracking-[0.3em] text-cyan-300">// project archive</p>
                <h2 className="font-display text-2xl font-light uppercase tracking-wide text-white sm:text-4xl">Build network</h2>
              </div>
              <span className="font-mono-cyber text-[9px] uppercase tracking-[0.2em] text-zinc-600">05 project nodes</span>
            </div>

            <div className="project-thread-map">
              <svg className="project-thread-wires project-thread-wires-desktop" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
                {projects.map((project, index) => (
                  <g key={project.name}>
                    <path d={desktopThreadPaths[index]} stroke="#dce3e8" strokeOpacity=".12" strokeWidth="10" fill="none" strokeLinejoin="round" />
                    <motion.path
                      d={desktopThreadPaths[index]}
                      stroke="#e9eef2"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 1.2, delay: index * 0.14, ease: "easeOut" }}
                    />
                  </g>
                ))}
                <circle cx="500" cy="150" r="7" fill="#a855f7" fillOpacity=".9" />
                <circle cx="500" cy="150" r="13" fill="none" stroke="#a855f7" strokeOpacity=".55" strokeWidth="2" />
              </svg>

              <svg className="project-thread-wires project-thread-wires-mobile" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
                {projects.map((project, index) => (
                  <g key={project.name}>
                    <path d={mobileThreadPaths[index]} stroke="#dce3e8" strokeOpacity=".12" strokeWidth="11" fill="none" strokeLinejoin="round" />
                    <motion.path
                      d={mobileThreadPaths[index]}
                      stroke="#e9eef2"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 1.15, delay: index * 0.14, ease: "easeOut" }}
                    />
                  </g>
                ))}
                <circle cx="500" cy="45" r="7" fill="#a855f7" fillOpacity=".9" />
                <circle cx="500" cy="45" r="13" fill="none" stroke="#a855f7" strokeOpacity=".55" strokeWidth="2" />
              </svg>

              <img className="project-hand" src="/project-hand.png" alt="Red cybernetic hand reaching toward the project nodes" />

              <div className="project-node-list">
                {projects.map((project, index) => (
                  <motion.article
                    key={project.name}
                    className="project-node"
                    style={{
                      "--node-color": project.color,
                      "--node-top": `${nodeTops[index]}%`,
                      "--node-left": `${nodeLefts[index]}%`,
                      "--node-width": `${nodeWidths[index]}%`,
                      "--mobile-node-top": `${mobileNodeTops[index]}%`,
                    } as CSSProperties}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                  >
                    <div className="project-node-meta">
                      <span>NODE 0{index + 1}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <h3>{project.name}</h3>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          <section className="project-detail project-detail-tirv" aria-labelledby="tirv-title">
            <motion.div
              className="project-detail-image-wrap"
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <img src="/project-tirv.png" alt="Terrain inspection rover vehicle displayed in a retro-futuristic computer" />
            </motion.div>
            <motion.div
              className="project-detail-copy"
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            >
              <p className="project-detail-kicker">// project 01 · autonomous systems</p>
              <h2 id="tirv-title">TIRV</h2>
              <p className="project-detail-subtitle">Terrain Inspection Rover Vehicle</p>
              <p className="project-detail-description">
                The Terrain Inspection Rover Vehicle (TIRV) is an autonomous robotic platform designed for intelligent road inspection and monitoring. It is developed to reduce the time, effort, and risk involved in manually identifying road defects such as potholes and cracks. Using AI-based computer vision, sensors, and GPS, the rover detects surface irregularities and records their exact locations. Its all-terrain chassis and adaptive suspension allow it to operate across varied road conditions. The collected data can support predictive maintenance and smarter infrastructure management, with future integration of IRI and PCI road-health indices.
              </p>
              <div className="project-detail-tags"><span>AI VISION</span><span>GPS MAPPING</span><span>FIELD ROBOTICS</span></div>
            </motion.div>
          </section>

          <section className="project-detail project-detail-photogrammetry" aria-labelledby="photogrammetry-title">
            <motion.div
              className="project-detail-image-wrap"
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <img src="/project-photogrammetry.png" alt="Photogrammetry camera rig displayed in a retro computer" />
            </motion.div>
            <motion.div
              className="project-detail-copy"
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            >
              <p className="project-detail-kicker">// project 02 · 3d reconstruction</p>
              <h2 id="photogrammetry-title">Photogrammetry</h2>
              <p className="project-detail-subtitle">Accessible 3D capture system</p>
              <p className="project-detail-description">
                The Photogrammetry Tool is a low-cost system designed to create accurate 3D digital models from photographs. It is developed to make 3D reconstruction more accessible without relying on expensive dedicated 3D scanners. A standard camera captures multiple images of an object from different angles using a mechanically assisted setup. These images are processed through photogrammetry software to reconstruct the object as a detailed 3D model. The system provides a simple and affordable solution for education, research, product visualization, and reverse-engineering applications.
              </p>
              <div className="project-detail-tags"><span>3D RECONSTRUCTION</span><span>COMPUTER VISION</span><span>LOW-COST SYSTEMS</span></div>
            </motion.div>
          </section>
        </div>
      </section>
    </main>
  );
}
