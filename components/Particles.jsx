"use client";

import { useEffect, useRef } from "react";

/**
 * Premium Cosmic Particle Dots:
 * Continuously moving, glowing stardust particles drifting actively across the background at 60 FPS.
 * Features:
 * - Active, clearly visible omnidirectional continuous movement (35-90 px/s)
 * - Portfolio palette: Electric Purple (#a855f7), Radiant Violet (#c084fc), Electric Blue (#5b7cfa), Cyan (#38bdf8), Diamond White (#ffffff)
 * - Soft radiant glow + natural twinkle oscillation
 * - Fluid interactive cursor reaction
 * - Seamless edge wrapping for non-stop infinite motion
 */
export default function Particles({
  className = "pointer-events-none absolute inset-0 z-[1] h-full w-full select-none",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let particles = [];
    let frame = 0;

    const PALETTE = [
      { color: "rgba(255, 255, 255, ", glow: "rgba(255, 255, 255, 0.95)" },     // Diamond White
      { color: "rgba(168, 85, 247, ", glow: "rgba(168, 85, 247, 0.95)" },      // Electric Purple
      { color: "rgba(192, 132, 252, ", glow: "rgba(192, 132, 252, 0.9)" },     // Radiant Violet
      { color: "rgba(91, 124, 250, ", glow: "rgba(91, 124, 250, 0.9)" },       // Electric Blue
      { color: "rgba(124, 147, 255, ", glow: "rgba(124, 147, 255, 0.85)" },    // Soft Blue
      { color: "rgba(56, 189, 248, ", glow: "rgba(56, 189, 248, 0.9)" },       // Cyan Sparkle
    ];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = canvas.parentElement;
      w = parent && parent.clientWidth ? parent.clientWidth : window.innerWidth;
      h = parent && parent.clientHeight ? parent.clientHeight : window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Adaptive particle density (e.g. 140-170 on desktop, 70 on mobile)
      const count = Math.min(170, Math.max(70, Math.floor((w * h) / 8500)));

      particles = Array.from({ length: count }, () => {
        const pal = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        // Clearly visible, active continuous velocity (0.6 to 1.5 px per frame)
        const speed = Math.random() * 0.9 + 0.6;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.22, // gentle natural upward cosmic flow
          r: Math.random() * 2.2 + 0.9,       // radius between 0.9px and 3.1px
          baseAlpha: Math.random() * 0.5 + 0.45,
          twinkleSpeed: Math.random() * 0.04 + 0.02,
          twinklePhase: Math.random() * Math.PI * 2,
          colorBase: pal.color,
          glow: pal.glow,
        };
      });
    };

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Active continuous movement
        p.x += p.vx;
        p.y += p.vy;

        // Seamless wrap around borders
        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;

        if (p.y < -20) p.y = h + 20;
        else if (p.y > h + 20) p.y = -20;

        // Fluid cursor repulsion wave
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0) {
          const force = (1 - dist / 140) * 1.2;
          p.x -= (dx / dist) * force;
          p.y -= (dy / dist) * force;
        }

        // Natural glistening / twinkling animation
        const alpha = Math.max(
          0.2,
          Math.min(
            1,
            p.baseAlpha + Math.sin(frame * p.twinkleSpeed + p.twinklePhase) * 0.35
          )
        );

        // Draw particle dot with vibrant glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        if (p.r > 1.5) {
          ctx.shadowBlur = p.r * 5;
          ctx.shadowColor = p.glow;
        }

        ctx.fillStyle = `${p.colorBase}${alpha})`;
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    tick();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseout", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
    />
  );
}
