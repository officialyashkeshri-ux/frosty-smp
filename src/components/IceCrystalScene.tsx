"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Optimized ambient Three.js WebGL scene rendering 3D rotating faceted ice crystals.
 * - Uses MeshStandardMaterial instead of costly transmission passes for silky 60 FPS.
 * - Auto-pauses when scrolled out of view or tab is hidden.
 */
export function IceCrystalScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "default",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 80);
    camera.position.set(0, 0, 12);

    const ambient = new THREE.AmbientLight(0x88ccff, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.0);
    keyLight.position.set(6, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.6);
    rimLight.position.set(-7, 2, 4);
    scene.add(rimLight);

    // Lightweight faceted ice material (no expensive transmission pass)
    const crystalGeo = new THREE.OctahedronGeometry(1, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.72,
      metalness: 0.28,
      roughness: 0.14,
      transparent: true,
      opacity: 0.76,
      flatShading: true,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });

    const group = new THREE.Group();
    scene.add(group);

    const crystalConfigs = isMobile
      ? [
          { pos: [-4.2, 2.2, -1.6], scale: [0.55, 1.25, 0.55], rotSpeed: 0.32, floatPhase: 0.2 },
          { pos: [4.2, 1.9, -1.4], scale: [0.55, 1.3, 0.55], rotSpeed: -0.35, floatPhase: 1.1 },
        ]
      : [
          { pos: [-6.4, 2.2, -1.2], scale: [0.68, 1.55, 0.68], rotSpeed: 0.32, floatPhase: 0.2 },
          { pos: [-5.1, -2.5, -0.5], scale: [0.46, 1.08, 0.46], rotSpeed: -0.42, floatPhase: 1.8 },
          { pos: [-7.5, -0.2, -3.2], scale: [0.85, 1.9, 0.85], rotSpeed: 0.22, floatPhase: 3.1 },
          { pos: [6.4, 1.9, -1.0], scale: [0.72, 1.65, 0.72], rotSpeed: -0.35, floatPhase: 1.1 },
          { pos: [5.0, -2.6, -0.3], scale: [0.42, 0.96, 0.42], rotSpeed: 0.48, floatPhase: 2.6 },
          { pos: [7.6, -0.5, -3.0], scale: [0.88, 2.0, 0.88], rotSpeed: -0.24, floatPhase: 4.0 },
        ];

    const crystals: { mesh: THREE.Group; baseY: number; rotSpeed: number; phase: number }[] = [];
    crystalConfigs.forEach((cfg) => {
      const wrap = new THREE.Group();
      const solid = new THREE.Mesh(crystalGeo, crystalMat);
      solid.scale.set(cfg.scale[0], cfg.scale[1], cfg.scale[2]);
      const wire = new THREE.Mesh(crystalGeo, wireMat);
      wire.scale.set(cfg.scale[0] * 1.04, cfg.scale[1] * 1.04, cfg.scale[2] * 1.04);
      wrap.add(solid, wire);
      wrap.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      wrap.rotation.z = (cfg.pos[0] > 0 ? -1 : 1) * 0.22;
      group.add(wrap);
      crystals.push({ mesh: wrap, baseY: cfg.pos[1], rotSpeed: cfg.rotSpeed, phase: cfg.floatPhase });
    });

    const dustCount = isMobile ? 28 : 55;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 18;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Pause animation when hero is scrolled out of view or tab is hidden
    let inView = true;
    let isTabVisible = !document.hidden;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!inView || !isTabVisible) return;

      const elapsed = clock.getElapsedTime();
      crystals.forEach((c) => {
        c.mesh.rotation.y = elapsed * c.rotSpeed + c.phase;
        c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.9 + c.phase) * 0.26;
      });
      dust.rotation.y = elapsed * 0.03;

      camera.position.x += (mouseX * 0.85 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      crystalGeo.dispose();
      crystalMat.dispose();
      wireMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    />
  );
}
