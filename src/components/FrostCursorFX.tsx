"use client";

import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

/**
 * Ultra-lightweight desktop-only interactive frost cursor spotlight + pixel spark burst on click.
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 * - Uses DPR 1 canvas for silky 60 FPS with minimal GPU overhead.
 */
export function FrostCursorFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = -999;
    let mouseY = -999;
    let smoothX = -999;
    let smoothY = -999;
    let hasMoved = false;
    let animId = 0;

    const sparks: Spark[] = [];
    const palette = ["#e0f2fe", "#7dd3fc", "#38bdf8", "#a5f3fc", "#ffffff"];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        smoothX = mouseX;
        smoothY = mouseY;
        hasMoved = true;
      }
    };

    const onClick = (e: MouseEvent) => {
      // Spawn a crisp Minecraft-style square frost burst on every click
      const count = 14;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.6 + Math.random() * 3.8;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: 3 + Math.random() * 4,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    const render = () => {
      animId = window.requestAnimationFrame(render);
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      // Soft icy cursor glow following mouse smoothly
      if (hasMoved) {
        smoothX += (mouseX - smoothX) * 0.16;
        smoothY += (mouseY - smoothY) * 0.16;

        const grad = ctx.createRadialGradient(smoothX, smoothY, 0, smoothX, smoothY, 150);
        grad.addColorStop(0, "rgba(56, 189, 248, 0.14)");
        grad.addColorStop(0.45, "rgba(125, 211, 252, 0.05)");
        grad.addColorStop(1, "rgba(2, 6, 18, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 150, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render & update pixel click sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.09; // subtle gravity
        s.vx *= 0.96;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);

        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    render();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35]"
    />
  );
}
