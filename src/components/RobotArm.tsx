"use client";

import { useEffect, useRef, useState } from "react";

/**
 * RobotArm — an SVG robot arm that emerges from behind the nav bar.
 * The shoulder is anchored at the top-center (hidden behind the nav),
 * and the hand/gripper follows the cursor using 2-bone inverse kinematics.
 *
 * Cyberpunk-styled: electric blue neon segments with metallic joints.
 */
export default function RobotArm() {
  const [angles, setAngles] = useState({ theta1: 90, theta2: -60 });
  const [handPos, setHandPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 150 });
  const currentRef = useRef({ x: 0, y: 150 });
  const rafRef = useRef<number | null>(null);

  // Arm dimensions
  const UPPER_ARM = 110;
  const FOREARM = 100;
  // Shoulder position (top-center, behind nav bar)
  const SHOULDER_X = 0; // relative to center
  const SHOULDER_Y = 0;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      // Target = cursor position relative to shoulder (top-center of container)
      const cx = rect.left + rect.width / 2;
      const cy = rect.top; // shoulder at top of container
      targetRef.current = {
        x: e.clientX - cx,
        y: e.clientY - cy,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const container = containerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top;
        targetRef.current = {
          x: e.touches[0].clientX - cx,
          y: e.touches[0].clientY - cy,
        };
      }
    };
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Animation loop — smooth interpolation toward target + IK
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);

      // Smooth interpolation
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.12;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.12;

      // 2-bone IK: calculate shoulder + elbow angles to reach target
      const tx = currentRef.current.x;
      const ty = currentRef.current.y;
      const dist = Math.sqrt(tx * tx + ty * ty);
      // Clamp to reachable range
      const maxReach = UPPER_ARM + FOREARM - 2;
      const minReach = Math.abs(UPPER_ARM - FOREARM) + 2;
      const clampedDist = Math.max(minReach, Math.min(dist, maxReach));

      // Angle from shoulder to target
      const baseAngle = Math.atan2(ty, tx);

      // Using law of cosines to find elbow angle
      const cosElbow =
        (UPPER_ARM * UPPER_ARM + FOREARM * FOREARM - clampedDist * clampedDist) /
        (2 * UPPER_ARM * FOREARM);
      const elbowAngle = Math.acos(Math.max(-1, Math.min(1, cosElbow)));

      // Shoulder angle
      const cosShoulder =
        (UPPER_ARM * UPPER_ARM + clampedDist * clampedDist - FOREARM * FOREARM) /
        (2 * UPPER_ARM * clampedDist);
      const shoulderOffset = Math.acos(Math.max(-1, Math.min(1, cosShoulder)));

      // Elbow bends "down" (toward +y) — pick the solution where elbow is below
      const theta1 = baseAngle - shoulderOffset;
      // theta2 is the angle of the forearm relative to upper arm
      const theta2 = Math.PI - elbowAngle;

      setAngles({
        theta1: (theta1 * 180) / Math.PI,
        theta2: (theta2 * 180) / Math.PI,
      });

      // Hand position
      const elbowX = SHOULDER_X + UPPER_ARM * Math.cos(theta1);
      const elbowY = SHOULDER_Y + UPPER_ARM * Math.sin(theta1);
      const handAngle = theta1 + (Math.PI - elbowAngle) * -1 + Math.PI;
      const handX = elbowX + FOREARM * Math.cos(theta1 + (elbowAngle - Math.PI));
      const handY = elbowY + FOREARM * Math.sin(theta1 + (elbowAngle - Math.PI));
      setHandPos({ x: handX, y: handY });
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Calculate joint positions for SVG
  const t1 = (angles.theta1 * Math.PI) / 180;
  const elbowX = SHOULDER_X + UPPER_ARM * Math.cos(t1);
  const elbowY = SHOULDER_Y + UPPER_ARM * Math.sin(t1);
  // Forearm angle = theta1 + (180 - theta2) in degrees → but we computed theta2 as the interior angle
  // Hand position from IK
  const handX = handPos.x;
  const handY = handPos.y;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute left-1/2 top-0 z-[25] h-[280px] w-[600px] -translate-x-1/2"
      aria-hidden
    >
      <svg
        width="600"
        height="280"
        viewBox="-300 0 600 280"
        className="absolute inset-0 h-full w-full"
        style={{ overflow: "visible" }}
      >
        {/* Drop shadow filter */}
        <defs>
          <filter id="armGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="armMetal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2a4a" />
            <stop offset="50%" stopColor="#0f1535" />
            <stop offset="100%" stopColor="#1a2a4a" />
          </linearGradient>
          <linearGradient id="armHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#0080ff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Upper arm segment — from shoulder (0,0) to elbow */}
        <g filter="url(#armGlow)">
          {/* Outer metallic shape */}
          <line
            x1={SHOULDER_X}
            y1={SHOULDER_Y}
            x2={elbowX}
            y2={elbowY}
            stroke="url(#armMetal)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* Neon edge highlight */}
          <line
            x1={SHOULDER_X}
            y1={SHOULDER_Y}
            x2={elbowX}
            y2={elbowY}
            stroke="#00d4ff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Inner core line */}
          <line
            x1={SHOULDER_X}
            y1={SHOULDER_Y}
            x2={elbowX}
            y2={elbowY}
            stroke="#00d4ff"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>

        {/* Forearm segment — from elbow to hand */}
        <g filter="url(#armGlow)">
          <line
            x1={elbowX}
            y1={elbowY}
            x2={handX}
            y2={handY}
            stroke="url(#armMetal)"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <line
            x1={elbowX}
            y1={elbowY}
            x2={handX}
            y2={handY}
            stroke="#00d4ff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          <line
            x1={elbowX}
            y1={elbowY}
            x2={handX}
            y2={handY}
            stroke="#00d4ff"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>

        {/* Shoulder joint (hidden behind nav, but show a bit) */}
        <circle
          cx={SHOULDER_X}
          cy={SHOULDER_Y}
          r="16"
          fill="#0f1535"
          stroke="#00d4ff"
          strokeWidth="2"
          filter="url(#armGlow)"
        />
        <circle cx={SHOULDER_X} cy={SHOULDER_Y} r="6" fill="#00d4ff" opacity="0.6" />

        {/* Elbow joint */}
        <circle
          cx={elbowX}
          cy={elbowY}
          r="13"
          fill="#0f1535"
          stroke="#00d4ff"
          strokeWidth="2"
          filter="url(#armGlow)"
        />
        <circle cx={elbowX} cy={elbowY} r="5" fill="#00d4ff" opacity="0.7" />

        {/* Wrist joint */}
        <circle
          cx={handX}
          cy={handY}
          r="10"
          fill="#0f1535"
          stroke="#00d4ff"
          strokeWidth="2"
          filter="url(#armGlow)"
        />

        {/* Hand / Gripper — two claws that open/close slightly */}
        {(() => {
          // Angle of forearm direction
          const fa = Math.atan2(handY - elbowY, handX - elbowX);
          // Perpendicular for claw spread
          const perpX = Math.cos(fa + Math.PI / 2);
          const perpY = Math.sin(fa + Math.PI / 2);
          // Forward direction
          const fwdX = Math.cos(fa);
          const fwdY = Math.sin(fa);
          const clawLen = 22;
          const clawSpread = 10;

          return (
            <g filter="url(#armGlow)">
              {/* Upper claw */}
              <path
                d={`M ${handX + perpX * clawSpread} ${handY + perpY * clawSpread} 
                    L ${handX + perpX * clawSpread + fwdX * clawLen} ${handY + perpY * clawSpread + fwdY * clawLen}
                    L ${handX + perpX * (clawSpread - 4) + fwdX * (clawLen - 6)} ${handY + perpY * (clawSpread - 4) + fwdY * (clawLen - 6)}
                    Z`}
                fill="#0f1535"
                stroke="#00d4ff"
                strokeWidth="2"
              />
              {/* Lower claw */}
              <path
                d={`M ${handX - perpX * clawSpread} ${handY - perpY * clawSpread} 
                    L ${handX - perpX * clawSpread + fwdX * clawLen} ${handY - perpY * clawSpread + fwdY * clawLen}
                    L ${handX - perpX * (clawSpread - 4) + fwdX * (clawLen - 6)} ${handY - perpY * (clawSpread - 4) + fwdY * (clawLen - 6)}
                    Z`}
                fill="#0f1535"
                stroke="#00d4ff"
                strokeWidth="2"
              />
              {/* Glow dot at hand center */}
              <circle cx={handX} cy={handY} r="4" fill="#00d4ff" opacity="0.8" />
            </g>
          );
        })()}
      </svg>
    </div>
  );
}
