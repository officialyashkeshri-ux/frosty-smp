"use client";

import { useEffect, useRef } from "react";

interface SnowParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftAmp: number;
  opacity: number;
  isPixel: boolean;
}

/**
 * Lightweight 60 FPS perspective snowfall canvas.
 * - Uses DPR 1 for crisp soft snow at a fraction of the GPU fillrate.
 * - Auto-pauses when the browser tab is hidden.
 */
interface SnowfallCanvasProps {
  blizzardMode?: boolean;
}

export function SnowfallCanvas({ blizzardMode = false }: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const blizzardRef = useRef(blizzardMode);

  useEffect(() => {
    blizzardRef.current = blizzardMode;
  }, [blizzardMode]);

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
    let pointerX = 0;
    let isTabVisible = !document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();

    const isMobile = width < 768;
    const count = isMobile ? 44 : 85;

    const particles: SnowParticle[] = Array.from({ length: count }, () => {
      const z = 0.28 + Math.random() * 0.72;
      const isPixel = Math.random() < 0.3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: isPixel ? 2 + z * 2.4 : 1.1 + z * 2.0,
        speedY: 0.4 + z * 1.1,
        speedX: (Math.random() - 0.5) * 0.22 * z,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.2 + z * 0.4,
        opacity: 0.25 + z * 0.52,
        isPixel,
      };
    });

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
    };

    const onVisibility = () => {
      isTabVisible = !document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let time = 0;
    const render = () => {
      animId = window.requestAnimationFrame(render);
      if (!isTabVisible) return;

      const storm = blizzardRef.current;
      const speedMult = storm ? 3.2 : 1;
      const windPush = storm ? 3.6 : 0;

      time += storm ? 0.032 : 0.014;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY * speedMult;
        p.x +=
          (p.speedX + windPush * p.z) +
          Math.sin(time + p.driftPhase) * p.driftAmp +
          pointerX * p.z * (storm ? 0.9 : 0.35);

        if (p.y > height + 8) {
          p.y = -8;
          p.x = Math.random() * width;
        }
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;

        const alpha = storm ? Math.min(1, p.opacity * 1.25) : p.opacity;
        if (p.isPixel) {
          ctx.fillStyle = `rgba(186, 230, 253, ${alpha})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        } else {
          ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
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
