"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; z: number; bx: number; by: number; bz: number; hue: number; size: number; phase: number };

export default function RainbowPrism() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const particles = useRef<Particle[]>([]);
  const pointer = useRef({ x: -1000, y: -1000, active: false });
  const rotation = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = sectionRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    let width = 0, height = 0, frame = 0, last = performance.now(), lastDraw = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const points: Particle[] = [];
      // Fibonacci lattice gives an even 3D spherical particle shell.
      const count = 900, radius = 132, goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const unitY = 1 - (i / (count - 1)) * 2;
        const ring = Math.sqrt(1 - unitY * unitY), angle = goldenAngle * i;
        const x = Math.cos(angle) * ring * radius;
        const y = unitY * radius;
        const z = Math.sin(angle) * ring * radius;
        const hue = (Math.atan2(z, x) * 180 / Math.PI + 360 + (y + radius) * .65) % 360;
        points.push({ x, y, z, bx: x, by: y, bz: z, hue, size: 1.2 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2 });
      }
      particles.current = points;
    };
    resize();
    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.current = { x: event.clientX - rect.left - width / 2, y: event.clientY - rect.top - height / 2, active: true };
    };
    const onLeave = () => { pointer.current.active = false; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    const animate = (now: number) => {
      if (now - lastDraw < 32) { frame = requestAnimationFrame(animate); return; }
      lastDraw = now;
      const dt = Math.min((now - last) / 16.67, 2); last = now;
      rotation.current += .009 * dt;
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2, cy = height / 2;
      for (const p of particles.current) {
        let dx = 0, dy = 0, dz = 0;
        const nx=p.bx/132, ny=p.by/132, nz=p.bz/132;
        const lobe=1+.2*Math.sin(nx*4.1+ny*2.7+Math.sin(nz*3.2+now*.0011))*Math.cos(nz*3.8-ny*2.1-now*.0014);
        const pulse=.94+.2*Math.sin(now*.00125)+.07*Math.sin(now*.0021+1.8);
        const targetX=p.bx*lobe*pulse, targetY=p.by*lobe*pulse, targetZ=p.bz*lobe*pulse;
        const px = p.x * Math.cos(rotation.current) - p.z * Math.sin(rotation.current);
        const pz = p.x * Math.sin(rotation.current) + p.z * Math.cos(rotation.current);
        if (pointer.current.active) {
          const ox = px - pointer.current.x, oy = p.y - pointer.current.y;
          const d = Math.hypot(ox, oy);
          if (d < 120) { const force = (1 - d / 120) * 95; dx = (ox / (d || 1)) * force; dy = (oy / (d || 1)) * force; dz = Math.sin(p.phase + now * .004) * force; }
        }
        p.x += (targetX + dx - p.x) * .12 * dt;
        p.y += (targetY + dy - p.y) * .12 * dt;
        p.z += (targetZ + dz - p.z) * .12 * dt;
        const perspective = 500 / (500 + pz + p.z);
        const x = cx + px * perspective, y = cy + p.y * perspective;
        const alpha = Math.min(1, perspective * 1.4);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 66%, ${alpha})`;
        ctx.beginPath(); ctx.arc(x, y, p.size * perspective, 0, Math.PI * 2); ctx.fill();
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    const observer = new ResizeObserver(resize); observer.observe(host);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerleave", onLeave); };
  }, []);

  return <div className="achievement-prism" ref={sectionRef}><canvas ref={canvasRef} aria-label="Continuously pulsing, spinning rainbow particle form; cursor proximity scatters the particles" /></div>;
}
