"use client";

import { useEffect, useRef } from "react";

interface SnowParticle {
  x: number;
  y: number;
  z: number; // Depth layer 0.25 (far) -> 1.0 (near)
  size: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftAmp: number;
  opacity: number;
  isPixel: boolean; // Occasional Minecraft-style square frost particle
}

export function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let pointerX = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 768;
    const count = isMobile ? 65 : 135;

    const particles: SnowParticle[] = Array.from({ length: count }, () => {
      const z = 0.25 + Math.random() * 0.75;
      const isPixel = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: isPixel ? 1.8 + z * 2.8 : 0.9 + z * 2.2,
        speedY: 0.35 + z * 1.15,
        speedX: (Math.random() - 0.5) * 0.25 * z,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.22 + z * 0.45,
        opacity: 0.22 + z * 0.58,
        isPixel,
      };
    });

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time + p.driftPhase) * p.driftAmp + pointerX * p.z * 0.42;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        if (p.isPixel) {
          ctx.fillStyle = `rgba(186, 230, 253, ${p.opacity})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 242, 254, ${p.opacity})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
