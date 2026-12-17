"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const rosterTabs = [
  { id: "2027", label: "2027 // BATCH", title: "2027 Batch" },
  { id: "2028", label: "2028 // BATCH", title: "2028 Batch" },
  { id: "2029", label: "2029 // BATCH", title: "2029 Batch" },
  { id: "2030", label: "2030 // BATCH", title: "2030 Batch" },
  { id: "alumni", label: "ALUMNI", title: "Alumni" },
  { id: "faculty", label: "FACULTY", title: "Faculty" },
] as const;

const memberPhotos = [
  "/team/member-01.jpg",
  "/team/member-02.jpg",
  "/team/member-03.jpg",
  "/team/member-04.jpg",
  "/team/member-05.jpg",
  "/team/member-06.jpg",
  "/team/member-07.jpg",
  "/team/member-08.jpg",
  "/team/member-09.jpg",
];

type RosterTabId = (typeof rosterTabs)[number]["id"];

function memberRole(batch: RosterTabId, index: number) {
  if (batch === "2028" && index < 2) return "COORDINATOR";
  if (batch === "2029" && index < 2) return "ASSISTANT COORDINATOR";
  if (batch === "faculty") return "FACULTY";
  if (batch === "alumni") return "ALUMNI";
  return `${batch} BATCH`;
}

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState<RosterTabId>("2027");
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [sliderPosition, setSliderPosition] = useState(0);
  const [sliderTilt, setSliderTilt] = useState(0);
  const lastSliderMove = useRef({ value: 0, time: 0 });
  const tiltResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRoster = rosterTabs.find((tab) => tab.id === activeTab)!;
  const sliderProgress = (sliderPosition / (rosterTabs.length - 1)) * 100;

  useEffect(() => () => {
    if (tiltResetTimer.current) clearTimeout(tiltResetTimer.current);
  }, []);

  function moveSlider(position: number) {
    const now = performance.now();
    const previousMove = lastSliderMove.current;
    const elapsed = Math.max(now - previousMove.time, 20);
    const velocity = previousMove.time ? (position - previousMove.value) / elapsed : 0;
    setSliderTilt(Math.max(-18, Math.min(18, velocity * 420)));
    lastSliderMove.current = { value: position, time: now };
    setSliderPosition(position);

    if (tiltResetTimer.current) clearTimeout(tiltResetTimer.current);
    tiltResetTimer.current = setTimeout(() => setSliderTilt(0), 220);
  }

  function selectRoster(index: number) {
    const tab = rosterTabs[index];
    if (!tab) return;

    moveSlider(index);
    setActiveTab(tab.id);
    setFlippedCard(null);
  }

  function handleSliderChange(position: number) {
    moveSlider(position);
    const nearestTab = rosterTabs[Math.round(position)];
    if (nearestTab && nearestTab.id !== activeTab) {
      setActiveTab(nearestTab.id);
      setFlippedCard(null);
    }
  }

  return (
    <main className="team-page min-h-screen overflow-hidden bg-[#090b10] text-white">
      <header className="team-nav">
        <Link href="/" aria-label="Robotics Society home" className="team-brand">
          <img src="/navbar-logo.png" alt="Robotics Society" />
        </Link>
        <div className="team-nav-right">
          <span className="team-live-dot" />
          <span>ROSTER // ACTIVE</span>
          <Link href="/" className="team-return">← Return to base</Link>
        </div>
      </header>

      <section className="team-hero" aria-labelledby="team-title">
        <img className="team-hero-art" src="/team/valorant-racing.jpg" alt="Neon-lit riders racing through a futuristic city" />
        <div className="team-hero-shade" />
        <div className="team-hero-grid" aria-hidden="true" />
        <div className="team-hero-copy">
          <p className="team-eyebrow"><span>01</span> // THE PEOPLE BEHIND THE BUILDS</p>
          <motion.h1
            id="team-title"
            initial={{ x: "-115vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.55, delay: 0 }}
          >
            OUR<br /><em>TEAM</em>
          </motion.h1>
          <p className="team-hero-subtitle">One team. Many disciplines. Built to make ideas move.</p>
          <a className="team-cta" href="#roster">Meet the roster <span aria-hidden="true">↘</span></a>
        </div>
        <div className="team-hero-poster">
          <img src="/team/valorant-signal-runner.jpg" alt="Red-jacketed futuristic operative standing among synthesizers" />
          <div className="team-poster-caption"><span>FIELD FILE // 005</span><b>SIGNAL RUNNER</b></div>
        </div>
        <div className="team-hero-index"><span>VSSUT</span><span>ROBOTICS SOCIETY</span><span>21°29′N 83°52′E</span></div>
      </section>

      <section id="roster" className="team-roster" aria-labelledby="roster-title">
        <div className="team-section-heading">
          <div>
            <h2 id="roster-title">Meet the <em>Team</em></h2>
          </div>
          <p>Choose a group to view its members. Flip any card to find their social links.</p>
        </div>

        <div className="team-volume-control">
          <div className="team-volume-heading">
            <span>ROSTER // SELECTION</span>
            <strong>{activeRoster.title}</strong>
          </div>
          <input
            className="team-volume-slider"
            type="range"
            min={0}
            max={rosterTabs.length - 1}
            step="any"
            value={sliderPosition}
            aria-label="Select roster batch or faculty"
            aria-valuetext={activeRoster.title}
            onChange={(event) => handleSliderChange(Number(event.currentTarget.value))}
            style={{ "--slider-progress": `${sliderProgress}%`, "--slider-tilt": `${sliderTilt}deg` } as CSSProperties}
          />
          <div className="team-volume-markers" role="group" aria-label="Jump to a roster group">
            {rosterTabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                className={`team-volume-marker${activeTab === tab.id ? " is-active" : ""}`}
                aria-pressed={activeTab === tab.id}
                onClick={() => selectRoster(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="team-roster-heading">
          <h3>{activeRoster.title}</h3>
          <span>10 PLACEHOLDER PROFILES</span>
        </div>

        <div className="team-member-grid" key={activeTab}>
          {Array.from({ length: 10 }, (_, index) => {
            const cardNumber = index + 1;
            const isFlipped = flippedCard === index;
            const memberLabel = `Placeholder ${String(cardNumber).padStart(2, "0")}`;
            const role = memberRole(activeTab, index);
            const isLeadershipRole = role === "COORDINATOR" || role === "ASSISTANT COORDINATOR";
            const isWebsiteBuilderCard = activeTab === "2029" && index === 0;
            const photoPath = memberPhotos[index] ?? memberPhotos[0];

            return (
              <article
                className={`team-member-card${isFlipped ? " is-flipped" : ""}${isWebsiteBuilderCard ? " has-shatter is-orbiting" : ""}`}
                key={`${activeTab}-${cardNumber}`}
              >
                {isWebsiteBuilderCard && (
                  <svg className="team-card-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="1" y="1" width="98" height="98" pathLength="100" />
                  </svg>
                )}
                <div className="team-member-card-inner">
                  <button
                    type="button"
                    className="team-member-face team-member-front"
                    aria-label={`Flip ${memberLabel} profile`}
                    aria-pressed={isFlipped}
                    onClick={() => setFlippedCard(isFlipped ? null : index)}
                  >
                    <span className="team-member-photo-fallback" aria-hidden="true">RS</span>
                    <img
                      src={photoPath}
                      alt={`Placeholder image ${cardNumber}`}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = "none"; }}
                    />
                    {isWebsiteBuilderCard && (
                      <span className="team-member-shards" aria-hidden="true">
                        {["shard-one", "shard-two", "shard-three", "shard-four", "shard-five", "shard-six"].map((shard) => (
                          <span className={`team-card-shard ${shard}`} key={shard} style={{ backgroundImage: `url("${photoPath}")` } as CSSProperties} />
                        ))}
                      </span>
                    )}
                    <span className="team-member-index">OPERATIVE // {String(cardNumber).padStart(2, "0")}</span>
                    <span className="team-member-caption">
                      <small className={isLeadershipRole ? "is-leadership-role" : ""}>{role}</small>
                      <strong>{memberLabel}</strong>
                      <span>VIEW PROFILE ↗</span>
                    </span>
                  </button>

                  <div
                    className="team-member-face team-member-back"
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest("a, button")) return;
                      setFlippedCard(null);
                    }}
                  >
                    {isWebsiteBuilderCard ? (
                      <>
                        <span className="team-member-back-code">WEB // BUILDER</span>
                        <span className="team-member-back-role is-leadership-role">{role}</span>
                        <strong className="team-member-builder-copy">This guy built the website.</strong>
                        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                        <button type="button" className="team-member-return" onClick={() => setFlippedCard(null)}>RESET CARD</button>
                      </>
                    ) : (
                      <>
                        <span className="team-member-back-code">PROFILE // {String(cardNumber).padStart(2, "0")}</span>
                        <span className={`team-member-back-role${isLeadershipRole ? " is-leadership-role" : ""}`}>{role}</span>
                        <strong>{memberLabel}</strong>
                        <p>Connect with this member</p>
                        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                        <button type="button" className="team-member-return" onClick={() => setFlippedCard(null)}>BACK TO PHOTO</button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="team-footer"><Link href="/">← Robotics Society // VSSUT</Link><span>END OF TRANSMISSION</span></footer>
    </main>
  );
}
