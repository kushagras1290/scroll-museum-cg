"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
};

export default function CursorAura() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touchDevice = navigator.maxTouchPoints > 0;
    if (reducedMotion || touchDevice) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = 0;
    let running = true;
    const particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    const maxParticles = 72;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const move = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      for (let i = 0; i < 2; i += 1) {
        particles.push({
          x: mouse.x,
          y: mouse.y,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1,
          life: 1,
          ttl: 44 + Math.random() * 24,
        });
      }
      if (particles.length > maxParticles) particles.splice(0, particles.length - maxParticles);
    };

    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      const core = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 32);
      core.addColorStop(0, "rgba(247,240,223,0.92)");
      core.addColorStop(0.25, "rgba(217,185,129,0.38)");
      core.addColorStop(1, "rgba(217,185,129,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 32, 0, Math.PI * 2);
      ctx.fill();

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.004;
        p.life -= 1 / p.ttl;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.life * 0.75;
        ctx.fillStyle = "#d9b981";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4 * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    const visibility = () => {
      running = !document.hidden;
      if (running) draw();
      else cancelAnimationFrame(animId);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);

    return () => {
      running = false;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50 mix-blend-screen" aria-hidden />;
}
