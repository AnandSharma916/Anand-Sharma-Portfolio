"use client";

import { useEffect, useRef } from "react";

/**
 * High-performance, crash-proof Starry Space Background.
 * Renders twinkling stars, 4-point diamond sparkles, soft nebula glow,
 * and shooting stars (meteors) across the deep cosmic backdrop.
 */
export default function StarryBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId;
    let w = window.innerWidth || 1200;
    let h = window.innerHeight || 800;
    let dpr = 1;

    // Mouse coordinates for gentle celestial parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // Stars list
    let stars = [];
    let shootingStars = [];
    let nextShootingStar = Date.now() + 2000;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth || 1200;
      h = window.innerHeight || 800;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Star count based on screen size
      const count = Math.max(90, Math.min(220, Math.floor((w * h) / 7500)));

      stars = [];
      for (let i = 0; i < count; i++) {
        const layer = Math.random() < 0.6 ? 1 : Math.random() < 0.88 ? 2 : 3;
        const isSparkle = layer === 3 && Math.random() < 0.35; // 4-point diamond star

        // Color palettes: pure diamond white, icy cyan, or soft blue
        const colorRand = Math.random();
        let rgb = "255, 255, 255";
        if (colorRand < 0.35) rgb = "150, 235, 255"; // Icy cyan/teal
        else if (colorRand < 0.55) rgb = "180, 215, 255"; // Celestial blue

        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.12 * layer,
          vy: (Math.random() - 0.5) * 0.12 * layer,
          r: layer === 1 ? Math.random() * 0.9 + 0.6 : layer === 2 ? Math.random() * 1.2 + 1.0 : Math.random() * 1.6 + 1.4,
          layer,
          rgb,
          isSparkle,
          sparkleAngle: Math.random() * Math.PI,
          sparkleSpeed: (Math.random() - 0.5) * 0.015,
          twinkleSpeed: Math.random() * 0.03 + 0.012,
          twinklePhase: Math.random() * Math.PI * 2,
          minAlpha: layer === 1 ? 0.3 : 0.5,
          maxAlpha: 1.0,
        });
      }
    };

    const spawnShootingStar = () => {
      const startX = Math.random() * w * 1.1 - w * 0.05;
      const startY = Math.random() * (h * 0.45);
      const angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.3; // ~45 deg
      const speed = Math.random() * 9 + 12;

      shootingStars.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        len: Math.random() * 110 + 80,
        life: 0,
        maxLife: Math.random() * 25 + 25,
        width: Math.random() * 1.5 + 1.2,
      });

      nextShootingStar = Date.now() + Math.random() * 4500 + 3500;
    };

    const render = () => {
      // Smooth lerp mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Safe check
      if (!Number.isFinite(mouseX)) mouseX = 0;
      if (!Number.isFinite(mouseY)) mouseY = 0;

      ctx.clearRect(0, 0, w, h);

      const now = Date.now();
      if (now > nextShootingStar && shootingStars.length < 2) {
        spawnShootingStar();
      }

      // Render Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Drift
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        else if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        else if (s.y > h) s.y = 0;

        // Twinkle factor
        s.twinklePhase += s.twinkleSpeed;
        const wave = (Math.sin(s.twinklePhase) + 1) * 0.5; // 0..1
        const alpha = s.minAlpha + wave * (s.maxAlpha - s.minAlpha);

        // Parallax coordinates
        const px = s.x + mouseX * s.layer * 9;
        const py = s.y + mouseY * s.layer * 9;

        // Draw star core
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Subtle soft halo for mid and foreground stars
        if (s.layer >= 2 && alpha > 0.65) {
          ctx.beginPath();
          ctx.arc(px, py, s.r * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.rgb}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.fill();
        }

        // 4-point diamond sparkle for special stars
        if (s.isSparkle && alpha > 0.5) {
          s.sparkleAngle += s.sparkleSpeed;
          const beam = s.r * (3.5 + wave * 3.0);
          const beamAlpha = (alpha * 0.7).toFixed(3);

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(s.sparkleAngle);

          ctx.strokeStyle = `rgba(${s.rgb}, ${beamAlpha})`;
          ctx.lineWidth = 1;

          // Horizontal spike
          ctx.beginPath();
          ctx.moveTo(-beam, 0);
          ctx.lineTo(beam, 0);
          ctx.stroke();

          // Vertical spike
          ctx.beginPath();
          ctx.moveTo(0, -beam);
          ctx.lineTo(0, beam);
          ctx.stroke();

          ctx.restore();
        }
      }

      // Render Shooting Stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        m.life++;
        m.x += m.dx;
        m.y += m.dy;

        const progress = m.life / m.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.9;

        const tailX = m.x - (m.dx / 15) * (m.len / 8);
        const tailY = m.y - (m.dy / 15) * (m.len / 8);

        ctx.strokeStyle = `rgba(220, 245, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = m.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        // Glow head
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (m.life >= m.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const onMouseMove = (e) => {
      const normX = e.clientX / (w || 1) - 0.5;
      const normY = e.clientY / (h || 1) - 0.5;
      if (Number.isFinite(normX) && Number.isFinite(normY)) {
        targetMouseX = Math.max(-0.5, Math.min(0.5, normX));
        targetMouseY = Math.max(-0.5, Math.min(0.5, normY));
      }
    };

    const onMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 95% 75% at 50% 25%, #07161e 0%, #050e14 45%, #03070b 80%, #020508 100%)",
      }}
    >
      {/* Soft teal/cyan nebula haze in the celestial background */}
      <div
        className="pointer-events-none absolute left-1/2 top-20 h-[38rem] w-[50rem] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, rgba(20, 184, 166, 0.25) 45%, transparent 75%)",
        }}
      />

      {/* High-speed starfield canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
