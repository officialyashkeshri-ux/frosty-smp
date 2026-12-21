"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Ambient Three.js WebGL scene placing 3D rotating faceted ice crystals
 * and orbiting frost dust across the hero atmosphere.
 */
export function IceCrystalScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Cinematic lighting
    const ambient = new THREE.AmbientLight(0x88ccff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(6, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 6, 30);
    rimLight.position.set(-7, 2, 4);
    scene.add(rimLight);

    const backLight = new THREE.PointLight(0x0ea5e9, 5, 28);
    backLight.position.set(7, -3, 3);
    scene.add(backLight);

    // Shared faceted ice material
    const crystalGeo = new THREE.OctahedronGeometry(1, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.65,
      metalness: 0.15,
      roughness: 0.08,
      transparent: true,
      opacity: 0.72,
      transmission: 0.35,
      flatShading: true,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    const group = new THREE.Group();
    scene.add(group);

    // Build flanking floating ice crystal clusters so the center headline stays crisp
    const crystalConfigs = [
      { pos: [-6.4, 2.2, -1.2], scale: [0.68, 1.55, 0.68], rotSpeed: 0.32, floatPhase: 0.2 },
      { pos: [-5.1, -2.5, -0.5], scale: [0.46, 1.08, 0.46], rotSpeed: -0.42, floatPhase: 1.8 },
      { pos: [-7.5, -0.2, -3.2], scale: [0.85, 1.9, 0.85], rotSpeed: 0.22, floatPhase: 3.1 },
      { pos: [6.4, 1.9, -1.0], scale: [0.72, 1.65, 0.72], rotSpeed: -0.35, floatPhase: 1.1 },
      { pos: [5.0, -2.6, -0.3], scale: [0.42, 0.96, 0.42], rotSpeed: 0.48, floatPhase: 2.6 },
      { pos: [7.6, -0.5, -3.0], scale: [0.88, 2.0, 0.88], rotSpeed: -0.24, floatPhase: 4.0 },
    ];

    const crystals: { mesh: THREE.Group; baseY: number; rotSpeed: number; phase: number }[] = [];

    crystalConfigs.forEach((cfg) => {
      const crystalWrap = new THREE.Group();
      const solid = new THREE.Mesh(crystalGeo, crystalMat);
      solid.scale.set(cfg.scale[0], cfg.scale[1], cfg.scale[2]);
      const wire = new THREE.Mesh(crystalGeo, wireMat);
      wire.scale.set(cfg.scale[0] * 1.04, cfg.scale[1] * 1.04, cfg.scale[2] * 1.04);

      crystalWrap.add(solid);
      crystalWrap.add(wire);
      crystalWrap.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      crystalWrap.rotation.z = (cfg.pos[0] > 0 ? -1 : 1) * 0.22;

      group.add(crystalWrap);
      crystals.push({
        mesh: crystalWrap,
        baseY: cfg.pos[1],
        rotSpeed: cfg.rotSpeed,
        phase: cfg.floatPhase,
      });
    });

    // Floating crystalline voxel dust points
    const dustCount = 90;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 20;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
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

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        crystals.forEach((c) => {
          c.mesh.rotation.y = elapsed * c.rotSpeed + c.phase;
          c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.9 + c.phase) * 0.28;
        });

        dust.rotation.y = elapsed * 0.03;
        dust.rotation.x = Math.sin(elapsed * 0.15) * 0.04;

        camera.position.x += (mouseX * 0.95 - camera.position.x) * 0.035;
        camera.position.y += (-mouseY * 0.55 - camera.position.y) * 0.035;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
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
