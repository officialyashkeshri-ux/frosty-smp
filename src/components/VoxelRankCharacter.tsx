"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Variant = "mvp" | "mvp-plus" | "frost-king";

interface VoxelRankCharacterProps {
  variant: Variant;
  interactive?: boolean;
  className?: string;
}

const PALETTES: Record<
  Variant,
  {
    armor: number;
    trim: number;
    skin: number;
    eyes: number;
    cape: number;
    weapon: number;
    crystal: number;
    lightA: number;
    lightB: number;
    pedestal: number;
    pedestalGlow: number;
  }
> = {
  mvp: {
    armor: 0xd9a021,
    trim: 0xfef08a,
    skin: 0xe6be9e,
    eyes: 0xfff7ed,
    cape: 0x78350f,
    weapon: 0xfbbf24,
    crystal: 0xfde047,
    lightA: 0xfcd34d,
    lightB: 0x38bdf8,
    pedestal: 0x1e293b,
    pedestalGlow: 0xf59e0b,
  },
  "mvp-plus": {
    armor: 0x261219,
    trim: 0xef4444,
    skin: 0xd9b39a,
    eyes: 0xff4d4d,
    cape: 0x991b1b,
    weapon: 0xf87171,
    crystal: 0xef4444,
    lightA: 0xf87171,
    lightB: 0x38bdf8,
    pedestal: 0x1f1218,
    pedestalGlow: 0xef4444,
  },
  "frost-king": {
    armor: 0x0b2548,
    trim: 0x7dd3fc,
    skin: 0xd8eefc,
    eyes: 0xe0f2fe,
    cape: 0x0f3b6d,
    weapon: 0x38bdf8,
    crystal: 0xbae6fd,
    lightA: 0x7dd3fc,
    lightB: 0x0ea5e9,
    pedestal: 0x071a33,
    pedestalGlow: 0x38bdf8,
  },
};

function makeBox(
  w: number,
  h: number,
  d: number,
  color: number,
  opts?: { emissive?: number; emissiveIntensity?: number; metalness?: number; roughness?: number }
) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: opts?.emissive ?? 0x000000,
    emissiveIntensity: opts?.emissiveIntensity ?? 0,
    metalness: opts?.metalness ?? 0.35,
    roughness: opts?.roughness ?? 0.32,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * Interactive real-time 3D Minecraft-style voxel character rendered with Three.js.
 * Powers the MVP (Gold Paladin), MVP+ (Crimson Warlord), and FROST KING centerpiece.
 */
export function VoxelRankCharacter({
  variant,
  interactive = true,
  className = "",
}: VoxelRankCharacterProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const palette = PALETTES[variant];
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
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
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(
      0,
      variant === "frost-king" ? 2.15 : 1.95,
      variant === "frost-king" ? 8.1 : 7.6
    );
    camera.lookAt(0, variant === "frost-king" ? 1.6 : 1.4, 0);

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(3.5, 6, 5);
    scene.add(key);

    const rimA = new THREE.PointLight(palette.lightA, 14, 18);
    rimA.position.set(-2.8, 3.2, 2.5);
    scene.add(rimA);

    const rimB = new THREE.PointLight(palette.lightB, 10, 18);
    rimB.position.set(2.8, 1.8, -1.8);
    scene.add(rimB);

    const root = new THREE.Group();
    scene.add(root);

    // Stepped voxel pedestal
    const pedBase = makeBox(2.2, 0.28, 2.2, palette.pedestal, { metalness: 0.45, roughness: 0.42 });
    pedBase.position.y = -0.18;
    root.add(pedBase);

    const pedTop = makeBox(1.75, 0.16, 1.75, palette.pedestal, {
      emissive: palette.pedestalGlow,
      emissiveIntensity: 0.18,
      metalness: 0.5,
      roughness: 0.3,
    });
    pedTop.position.y = 0.04;
    root.add(pedTop);

    // Glowing rune edge ring on pedestal
    const pedGlow = makeBox(1.82, 0.05, 1.82, palette.crystal, {
      emissive: palette.pedestalGlow,
      emissiveIntensity: 1.5,
      roughness: 0.1,
    });
    pedGlow.position.y = -0.02;
    root.add(pedGlow);

    // Character rig
    const hero = new THREE.Group();
    hero.position.y = 0.12;
    root.add(hero);

    // Legs (Minecraft proportions)
    const legL = makeBox(0.46, 0.96, 0.46, palette.armor, { metalness: 0.55, roughness: 0.28 });
    legL.position.set(-0.25, 0.48, 0);
    const legR = makeBox(0.46, 0.96, 0.46, palette.armor, { metalness: 0.55, roughness: 0.28 });
    legR.position.set(0.25, 0.48, 0);
    hero.add(legL, legR);

    // Boot trims
    const bootL = makeBox(0.5, 0.26, 0.5, palette.trim, {
      emissive: palette.trim,
      emissiveIntensity: 0.22,
      metalness: 0.65,
      roughness: 0.2,
    });
    bootL.position.set(-0.25, 0.14, 0);
    const bootR = bootL.clone();
    bootR.position.x = 0.25;
    hero.add(bootL, bootR);

    // Torso
    const torso = makeBox(0.98, 1.12, 0.52, palette.armor, { metalness: 0.55, roughness: 0.26 });
    torso.position.set(0, 1.52, 0);
    hero.add(torso);

    // Chest emblem plate
    const chestPlate = makeBox(0.68, 0.62, 0.58, palette.trim, {
      emissive: palette.trim,
      emissiveIntensity: 0.26,
      metalness: 0.7,
      roughness: 0.2,
    });
    chestPlate.position.set(0, 1.62, 0.02);
    hero.add(chestPlate);

    // Glowing core gem in chest
    const core = makeBox(0.22, 0.22, 0.62, palette.crystal, {
      emissive: palette.crystal,
      emissiveIntensity: 1.8,
      roughness: 0.05,
    });
    core.position.set(0, 1.64, 0.03);
    core.rotation.z = Math.PI / 4;
    hero.add(core);

    // Flowing layered cape
    const cape = makeBox(0.96, 1.38, 0.1, palette.cape, { roughness: 0.72, metalness: 0.1 });
    cape.position.set(0, 1.32, -0.34);
    cape.rotation.x = 0.14;
    hero.add(cape);

    if (variant === "frost-king") {
      // White fur royal mantle collar
      const mantle = makeBox(1.42, 0.24, 0.74, 0xe0f2fe, {
        emissive: 0x7dd3fc,
        emissiveIntensity: 0.18,
        roughness: 0.65,
      });
      mantle.position.set(0, 2.08, -0.04);
      hero.add(mantle);
    }

    // Shoulders (pauldrons)
    const pauldronL = makeBox(0.58, 0.38, 0.64, palette.trim, {
      emissive: palette.trim,
      emissiveIntensity: 0.24,
      metalness: 0.7,
      roughness: 0.2,
    });
    pauldronL.position.set(-0.78, 1.98, 0);
    pauldronL.rotation.z = 0.18;

    const pauldronR = pauldronL.clone();
    pauldronR.position.x = 0.78;
    pauldronR.rotation.z = -0.18;
    hero.add(pauldronL, pauldronR);

    // Arms
    const armL = makeBox(0.42, 1.0, 0.44, palette.armor, { metalness: 0.5, roughness: 0.3 });
    armL.position.set(-0.76, 1.48, 0.04);
    armL.rotation.z = 0.08;
    hero.add(armL);

    const armRGroup = new THREE.Group();
    armRGroup.position.set(0.76, 1.9, 0);
    const armR = makeBox(0.42, 1.0, 0.44, palette.armor, { metalness: 0.5, roughness: 0.3 });
    armR.position.set(0, -0.44, 0.08);
    armRGroup.rotation.x = -0.35;
    armRGroup.rotation.z = -0.1;
    armRGroup.add(armR);
    hero.add(armRGroup);

    // Head
    const head = makeBox(0.88, 0.88, 0.88, palette.skin, { roughness: 0.48, metalness: 0.08 });
    head.position.set(0, 2.54, 0);
    hero.add(head);

    // Helmet wrap
    const helmTop = makeBox(0.96, 0.28, 0.96, palette.armor, { metalness: 0.65, roughness: 0.22 });
    helmTop.position.set(0, 2.9, 0);
    hero.add(helmTop);

    const helmSideL = makeBox(0.14, 0.72, 0.94, palette.armor, { metalness: 0.6, roughness: 0.24 });
    helmSideL.position.set(-0.44, 2.56, 0);
    const helmSideR = helmSideL.clone();
    helmSideR.position.x = 0.44;
    const helmBack = makeBox(0.94, 0.82, 0.14, palette.armor, { metalness: 0.6, roughness: 0.24 });
    helmBack.position.set(0, 2.56, -0.42);
    hero.add(helmSideL, helmSideR, helmBack);

    // Glowing eyes
    const eyeL = makeBox(0.18, 0.1, 0.08, palette.eyes, {
      emissive: palette.eyes,
      emissiveIntensity: 2.2,
    });
    eyeL.position.set(-0.2, 2.56, 0.44);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.2;
    hero.add(eyeL, eyeR);

    // Variant-specific headgear & weapons
    if (variant === "mvp") {
      // Gold Paladin crest & warhammer + ice shield
      const visor = makeBox(0.98, 0.12, 0.2, palette.trim, {
        emissive: palette.trim,
        emissiveIntensity: 0.6,
        metalness: 0.85,
      });
      visor.position.set(0, 2.86, 0.46);
      hero.add(visor);

      const handle = makeBox(0.12, 1.5, 0.12, 0x78350f, { roughness: 0.6 });
      handle.position.set(0.06, -0.7, 0.42);
      handle.rotation.x = 0.55;
      const hammerHead = makeBox(0.46, 0.34, 0.72, palette.weapon, {
        emissive: palette.trim,
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.18,
      });
      hammerHead.position.set(0.06, -0.1, 0.78);
      armRGroup.add(handle, hammerHead);

      // Ice Shield on left arm
      const shield = makeBox(0.16, 1.05, 0.74, 0x7dd3fc, {
        emissive: 0x38bdf8,
        emissiveIntensity: 0.38,
        metalness: 0.4,
        roughness: 0.14,
      });
      shield.position.set(-1.05, 1.44, 0.28);
      shield.rotation.y = 0.38;
      hero.add(shield);
    } else if (variant === "mvp-plus") {
      // Crimson Warlord horns & blazing greatsword
      const hornL = makeBox(0.16, 0.56, 0.16, palette.trim, {
        emissive: palette.crystal,
        emissiveIntensity: 1.1,
      });
      hornL.position.set(-0.46, 3.12, 0.08);
      hornL.rotation.z = 0.35;
      const hornR = hornL.clone();
      hornR.position.x = 0.46;
      hornR.rotation.z = -0.35;
      hero.add(hornL, hornR);

      const hilt = makeBox(0.1, 0.36, 0.1, 0x111827, { metalness: 0.8 });
      hilt.position.set(0.02, -0.82, 0.28);
      hilt.rotation.x = 0.65;
      const guard = makeBox(0.56, 0.1, 0.14, 0xf87171, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      guard.position.set(0.02, -0.62, 0.44);
      const blade = makeBox(0.18, 1.55, 0.08, palette.weapon, {
        emissive: 0xef4444,
        emissiveIntensity: 1.25,
        metalness: 0.7,
        roughness: 0.15,
      });
      blade.position.set(0.02, 0.05, 0.92);
      blade.rotation.x = 0.65;
      armRGroup.add(hilt, guard, blade);
    } else {
      // FROST KING — towering jagged ice crown + glowing glacial scepter + crystalline wing spires
      const crownBase = makeBox(1.02, 0.2, 1.02, palette.trim, {
        emissive: palette.weapon,
        emissiveIntensity: 0.7,
        metalness: 0.75,
        roughness: 0.14,
      });
      crownBase.position.set(0, 3.04, 0);
      hero.add(crownBase);

      const spikeCoords = [
        [-0.38, 3.32, 0.38, 0.46],
        [0.0, 3.48, 0.4, 0.72],
        [0.38, 3.32, 0.38, 0.46],
        [-0.38, 3.26, -0.36, 0.38],
        [0.38, 3.26, -0.36, 0.38],
      ];
      spikeCoords.forEach(([x, y, z, h]) => {
        const spike = makeBox(0.18, h, 0.18, palette.crystal, {
          emissive: palette.weapon,
          emissiveIntensity: 1.35,
          roughness: 0.08,
        });
        spike.position.set(x, y, z);
        hero.add(spike);
      });

      // Glacial Scepter
      const staff = makeBox(0.1, 2.35, 0.1, 0x0f3b6d, { metalness: 0.7 });
      staff.position.set(0.08, -0.15, 0.48);
      staff.rotation.x = 0.38;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({
          color: 0xe0f2fe,
          emissive: 0x38bdf8,
          emissiveIntensity: 2.0,
          flatShading: true,
        })
      );
      orb.position.set(0.08, 1.05, 0.92);
      armRGroup.add(staff, orb);

      // Shoulder ice spikes
      const wingL = makeBox(0.22, 0.95, 0.14, palette.crystal, {
        emissive: palette.weapon,
        emissiveIntensity: 0.9,
        roughness: 0.1,
      });
      wingL.position.set(-0.98, 2.48, -0.26);
      wingL.rotation.z = 0.52;
      const wingR = wingL.clone();
      wingR.position.x = 0.98;
      wingR.rotation.z = -0.52;
      hero.add(wingL, wingR);
    }

    // Orbiting elemental shards around each character
    const orbitGroup = new THREE.Group();
    orbitGroup.position.y = 1.65;
    const shardGeo = new THREE.OctahedronGeometry(variant === "frost-king" ? 0.14 : 0.11, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: palette.crystal,
      emissive: palette.pedestalGlow,
      emissiveIntensity: 1.5,
      flatShading: true,
    });
    const shardCount = variant === "frost-king" ? 8 : 5;
    for (let i = 0; i < shardCount; i++) {
      const angle = (i / shardCount) * Math.PI * 2;
      const r = variant === "frost-king" ? 1.85 : 1.55;
      const shard = new THREE.Mesh(shardGeo, shardMat);
      shard.position.set(Math.cos(angle) * r, Math.sin(angle * 2) * 0.45, Math.sin(angle) * r);
      orbitGroup.add(shard);
    }
    root.add(orbitGroup);

    // Interactive drag / hover yaw
    let targetRotY = -0.35;
    let isDragging = false;
    let lastX = 0;

    const onDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!interactive || !isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.012;
    };
    const onUp = () => {
      isDragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Pause animation when card is off-screen or browser tab is hidden
    let inView = false;
    let isTabVisible = !document.hidden;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Render one initial crisp frame immediately
    renderer.render(scene, camera);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!inView || !isTabVisible) return;

      const t = clock.getElapsedTime();
      if (!isDragging) {
        targetRotY += 0.0055;
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.08;
      hero.position.y = 0.12 + Math.sin(t * 1.9) * 0.06;
      orbitGroup.rotation.y = -t * 0.85;
      orbitGroup.children.forEach((child, idx) => {
        child.rotation.x = t * 1.8 + idx;
        child.rotation.y = t * 1.3 + idx;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, [variant, interactive]);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full ${interactive ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
    />
  );
}
