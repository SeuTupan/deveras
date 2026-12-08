import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type FieldMode = 'bifurcation' | 'montecarlo' | 'network';

interface MathFieldCanvas3DProps {
  mode: FieldMode;
  paused: boolean;
}

/**
 * Interactive Three.js WebGL Particle & Y-Bifurcation Vector Field (V2+ Upgraded)
 * - Prominent, front-and-center glowing Y Bifurcation positioned cleanly on the right focal zone
 * - 2,600 luminous particles flowing along 3 real regimes (Y-Bifurcation, Monte Carlo, Network Flow)
 * - Zero console errors (safe clamped spline interpolation & clean disposal)
 */
export const MathFieldCanvas3D: React.FC<MathFieldCanvas3DProps> = ({ mode, paused }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<FieldMode>(mode);
  const pausedRef = useRef<boolean>(paused);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.8);

    const worldGroup = new THREE.Group();
    // Shift slightly right so the Y Bifurcation is heroically framed next to the headline
    worldGroup.position.set(1.85, -0.1, 0);
    scene.add(worldGroup);

    const disposablesGeo: THREE.BufferGeometry[] = [];
    const disposablesMat: THREE.Material[] = [];

    // 1. Sculptural Glowing Y-Bifurcation Core Tubes (crisp, sleek thin light-ribbons, NOT bulky tubes)
    const trunkPts = [
      new THREE.Vector3(0, -3.5, 0),
      new THREE.Vector3(0, -1.6, 0.12),
      new THREE.Vector3(0, -0.15, 0.15),
    ];
    const leftPts = [
      new THREE.Vector3(0, -0.15, 0.15),
      new THREE.Vector3(-0.75, 0.95, -0.25),
      new THREE.Vector3(-2.15, 2.45, -0.55),
    ];
    const rightPts = [
      new THREE.Vector3(0, -0.15, 0.15),
      new THREE.Vector3(0.85, 0.95, 0.45),
      new THREE.Vector3(2.45, 2.55, 0.65),
    ];

    const fullLeftCurve = new THREE.CatmullRomCurve3([...trunkPts, ...leftPts.slice(1)]);
    const fullOptimalCurve = new THREE.CatmullRomCurve3([...trunkPts, ...rightPts.slice(1)]);

    const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
    const leftCurve = new THREE.CatmullRomCurve3(leftPts);
    const rightCurve = new THREE.CatmullRomCurve3(rightPts);

    const trunkGeo = new THREE.TubeGeometry(trunkCurve, 32, 0.042, 12, false);
    const leftGeo = new THREE.TubeGeometry(leftCurve, 36, 0.032, 12, false);
    const rightGeo = new THREE.TubeGeometry(rightCurve, 44, 0.058, 16, false);
    const rightAuraGeo = new THREE.TubeGeometry(rightCurve, 44, 0.14, 16, false);
    disposablesGeo.push(trunkGeo, leftGeo, rightGeo, rightAuraGeo);

    const trunkMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 });
    const leftMat = new THREE.MeshBasicMaterial({ color: 0x6f6e7c, transparent: true, opacity: 0.42 });
    const rightMat = new THREE.MeshBasicMaterial({ color: 0xff263a, transparent: true, opacity: 0.98 });
    const rightAuraMat = new THREE.MeshBasicMaterial({
      color: 0xe5192b,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposablesMat.push(trunkMat, leftMat, rightMat, rightAuraMat);

    const yGroup = new THREE.Group();
    const trunkMesh = new THREE.Mesh(trunkGeo, trunkMat);
    const leftMesh = new THREE.Mesh(leftGeo, leftMat);
    const rightMesh = new THREE.Mesh(rightGeo, rightMat);
    const rightAuraMesh = new THREE.Mesh(rightAuraGeo, rightAuraMat);

    // Crisp Bifurcation Node & Optimal Target Node
    const nodeGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const targetGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const ringGeo = new THREE.RingGeometry(0.28, 0.34, 40);
    disposablesGeo.push(nodeGeo, targetGeo, ringGeo);

    const splitNode = new THREE.Mesh(nodeGeo, trunkMat);
    splitNode.position.set(0, -0.15, 0.15);

    const targetNode = new THREE.Mesh(targetGeo, rightMat);
    targetNode.position.set(2.45, 2.55, 0.65);

    const targetRingMat = new THREE.MeshBasicMaterial({
      color: 0xff263a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    });
    disposablesMat.push(targetRingMat);
    const targetRing = new THREE.Mesh(ringGeo, targetRingMat);
    targetRing.position.copy(targetNode.position);

    yGroup.add(trunkMesh, leftMesh, rightMesh, rightAuraMesh, splitNode, targetNode, targetRing);
    worldGroup.add(yGroup);

    // 2. 2,600 Luminous Flowing Particles
    const COUNT = 2600;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const progress = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    const branches = new Uint8Array(COUNT);
    const offsets = new Float32Array(COUNT * 3);

    const colCrimson = new THREE.Color(0xff263a);
    const colHotWhite = new THREE.Color(0xffffff);
    const colMuted = new THREE.Color(0x6b6a78);

    for (let i = 0; i < COUNT; i++) {
      progress[i] = Math.random();
      speeds[i] = 0.09 + Math.random() * 0.16;
      const isOptimal = Math.random() < 0.72 ? 1 : 0;
      branches[i] = isOptimal;

      const spread = isOptimal ? 0.42 : 0.68;
      offsets[i * 3] = (Math.random() - 0.5) * spread;
      offsets[i * 3 + 1] = (Math.random() - 0.5) * spread;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * spread;

      const c = isOptimal
        ? Math.random() < 0.24
          ? colHotWhite
          : colCrimson
        : colMuted;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    disposablesGeo.push(pGeo);

    const pMat = new THREE.PointsMaterial({
      size: 0.058,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposablesMat.push(pMat);

    const particleCloud = new THREE.Points(pGeo, pMat);
    worldGroup.add(particleCloud);

    // Interactive pointer state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        // Center on narrow mobile screens, offset right on wide desktop
        worldGroup.position.x = w < 900 ? 0 : 1.85;
      }
    });
    resizeObserver.observe(container);

    const tempVec = new THREE.Vector3();
    let rafId = 0;
    let time = 0;
    let last = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      if (!pausedRef.current && !reducedMotion) {
        time += dt;
      }

      const activeMode = modeRef.current;
      yGroup.visible = activeMode === 'bifurcation';

      worldGroup.rotation.y = pointer.x * 0.22 + Math.sin(time * 0.35) * 0.07;
      worldGroup.rotation.x = -pointer.y * 0.14 + Math.cos(time * 0.25) * 0.04;

      const haloPulse = 1 + Math.sin(time * 3.0) * 0.18;
      targetRing.scale.set(haloPulse, haloPulse, 1);
      targetRing.lookAt(camera.position);

      const pAttr = pGeo.attributes.position as THREE.BufferAttribute;
      const mouseWorldX = pointer.x * 4.5 - worldGroup.position.x;
      const mouseWorldY = pointer.y * 3.0;

      for (let i = 0; i < COUNT; i++) {
        if (!pausedRef.current && !reducedMotion) {
          progress[i] = (progress[i] + speeds[i] * dt) % 1;
        }
        // Clamp t safely to [0.001, 0.999] to prevent any spline edge undefined
        const t = Math.min(Math.max(progress[i], 0.001), 0.999);
        const ox = offsets[i * 3];
        const oy = offsets[i * 3 + 1];
        const oz = offsets[i * 3 + 2];

        let px = 0;
        let py = 0;
        let pz = 0;

        if (activeMode === 'bifurcation') {
          const curve = branches[i] === 1 ? fullOptimalCurve : fullLeftCurve;
          curve.getPointAt(t, tempVec);
          const ribbon = branches[i] === 1 ? 0.22 + Math.sin(t * Math.PI) * 0.45 : 0.45 + t * 0.65;
          px = tempVec.x + ox * ribbon;
          py = tempVec.y + oy * ribbon;
          pz = tempVec.z + oz * ribbon;
        } else if (activeMode === 'montecarlo') {
          const angle = t * Math.PI * 6 + i * 0.37;
          const radius = (1 - t) * 3.1 + (branches[i] === 1 ? 0.28 : 1.25);
          const cx = branches[i] === 1 ? 0.6 : -1.8;
          const cy = branches[i] === 1 ? 0.35 : -0.45;
          px = cx + Math.cos(angle + time * 0.55) * radius + ox * 0.9;
          py = cy + Math.sin(angle * 0.85 + time * 0.45) * radius * 0.65 + oy * 0.9;
          pz = Math.sin(angle) * 0.9 + oz;
        } else {
          const lane = (i % 5) - 2;
          px = -4.5 + t * 9.0;
          const pinch = Math.exp(-Math.pow((px - 0.2) * 0.6, 2));
          const targetLaneY = branches[i] === 1 ? lane * 0.48 * (1 - pinch * 0.45) : lane * 1.05;
          py = targetLaneY + Math.sin(px * 0.7 + time * 1.6 + lane) * 0.18 + oy * 0.3;
          pz = Math.cos(px * 0.45 + lane) * 0.55 + oz * 0.4;
        }

        const dx = px - mouseWorldX;
        const dy = py - mouseWorldY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 2.6 && distSq > 0.001) {
          const dist = Math.sqrt(distSq);
          const force = (1 - distSq / 2.6) * 0.5;
          px += (dx / dist) * force;
          py += (dy / dist) * force;
        }

        pAttr.setXYZ(i, px, py, pz);
      }

      pAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      disposablesGeo.forEach((g) => g.dispose());
      disposablesMat.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
};
