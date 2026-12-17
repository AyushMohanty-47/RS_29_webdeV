"use client";

import { useCallback, useEffect, useState, type TransitionEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const EVENTS = [
  { title: "Death Race", image: "/event-conducted-death-race.jpg", description: "A fast-paced test of speed, steering, and machine control." },
  { title: "Robo Sumo", image: "/event-conducted-robo-sumo.jpg", description: "Build and drive a robot designed to hold its ground in the ring." },
  { title: "Robo Soccer", image: "/event-conducted-robo-soccer.jpg", description: "Put movement and coordination to work in a robot-versus-robot match." },
  { title: "Line Following Bot", image: "/event-conducted-line-follower.jpg", description: "Tune sensors and motion to trace a course with precision." },
];

export default function EventsConductedSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const moveEvent = useCallback((offset: number) => {
    if (isAnimating) return;
    const next = (activeIndex + offset + EVENTS.length) % EVENTS.length;
    setActiveIndex(next);
    if (prefersReducedMotion) {
      setTrackIndex(next + 1);
      return;
    }
    setTrackIndex(next === 0 && offset > 0 ? EVENTS.length + 1 : next === EVENTS.length - 1 && offset < 0 ? 0 : next + 1);
    setIsAnimating(true);
  }, [activeIndex, isAnimating, prefersReducedMotion]);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = window.setInterval(() => moveEvent(1), 4200);
    return () => window.clearInterval(timer);
  }, [moveEvent, paused, prefersReducedMotion]);

  const handleTrackTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || !isAnimating) return;
    if (trackIndex === 0 || trackIndex === EVENTS.length + 1) {
      setTransitionEnabled(false);
      setTrackIndex(trackIndex === 0 ? EVENTS.length : 1);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setIsAnimating(false);
        });
      });
      return;
    }
    setIsAnimating(false);
  };

  const showEvent = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setActiveIndex(index);
    setTrackIndex(index + 1);
    setIsAnimating(!prefersReducedMotion);
  };

  const slides = [
    { ...EVENTS[EVENTS.length - 1], key: "clone-last", eventIndex: EVENTS.length - 1 },
    ...EVENTS.map((event, index) => ({ ...event, key: event.title, eventIndex: index })),
    { ...EVENTS[0], key: "clone-first", eventIndex: 0 },
  ];

  return (
    <div
      className="event-conducted-carousel"
      aria-roledescription="carousel"
      aria-label="Events conducted"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="event-conducted-feature">
        <div className="event-conducted-side event-conducted-intro">
          <span>// FOUR COMPETITIONS</span>
          <h3>Built for the arena.</h3>
          <p>Speed, precision, and strategy put engineering to the test.</p>
        </div>
        <div className="event-conducted-stage">
        <div
          className="event-conducted-track"
          onTransitionEnd={handleTrackTransitionEnd}
          style={{ transform: `translateX(-${trackIndex * 100}%)`, transition: transitionEnabled ? undefined : "none" }}
        >
          {slides.map((event, index) => (
            <div className="event-conducted-slide" key={event.key} aria-hidden={index !== trackIndex}>
                <article className="event-conducted-card">
                <img src={event.image} alt={index === trackIndex ? event.title : ""} loading={event.eventIndex === 0 ? "eager" : "lazy"} decoding="async" />
                  <div className="event-conducted-glass">
                  <span>EVENT 0{event.eventIndex + 1}</span>
                    <h3>{event.title}</h3>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="event-conducted-side event-conducted-description">
          <span>// EVENT 0{activeIndex + 1}</span>
          <h3>The challenge</h3>
          <p>{EVENTS[activeIndex].description}</p>
        </div>
      </div>
      <div className="event-conducted-navigation">
        <button type="button" className="event-conducted-control" aria-label="Previous event" disabled={isAnimating} onClick={() => moveEvent(-1)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className="event-conducted-pagination" aria-label={`Event ${activeIndex + 1} of ${EVENTS.length}`}>
          {EVENTS.map((event, index) => (
            <button
              type="button"
              key={event.title}
              aria-label={`Show ${event.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={activeIndex === index ? "is-active" : ""}
            disabled={isAnimating}
            onClick={() => showEvent(index)}
            />
          ))}
        </div>
        <button type="button" className="event-conducted-control" aria-label="Next event" disabled={isAnimating} onClick={() => moveEvent(1)}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
