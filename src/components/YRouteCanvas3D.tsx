import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface YRouteCanvas3DProps {
  paused: boolean;
}

export const YRouteCanvas3D: React.FC<YRouteCanvas3DProps> = ({ paused }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const [webglError, setWebglError] = useState(false);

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
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 500, container.clientHeight || 420);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 500) / (container.clientHeight || 420),
      0.1,
      100
    );
    camera.position.set(0, 0.45, 7.6);

    // Subtle studio lighting
    const ambientLight = new THREE.AmbientLight(0xf4f2ef, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const redRimLight = new THREE.PointLight(0xf23b45, 3.2, 14);
    redRimLight.position.set(2.4, 2.2, 2.5);
    scene.add(redRimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // 1. Subtle mathematical reference rings (orbital plane)
    const ringMat = new THREE.LineBasicMaterial({
      color: 0xf4f2ef,
      transparent: true,
      opacity: 0.12,
    });
    materialsToDispose.push(ringMat);

    const createOrbitRing = (radius: number, rotX: number, rotY: number) => {
      const pts: THREE.Vector3[] = [];
      const segments = 96;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      geometriesToDispose.push(geo);
      const line = new THREE.Line(geo, ringMat);
      line.rotation.x = rotX;
      line.rotation.y = rotY;
      return line;
    };

    const ring1 = createOrbitRing(2.55, Math.PI * 0.36, -0.2);
    const ring2 = createOrbitRing(3.15, Math.PI * 0.44, 0.35);
    rootGroup.add(ring1, ring2);

    // 2. Geodesic lattice dots in background
    const dotPositions: number[] = [];
    for (let x = -4; x <= 4; x += 0.8) {
      for (let y = -3; y <= 3; y += 0.8) {
        const z = -1.6 + Math.sin(x * 0.65) * 0.25 + Math.cos(y * 0.65) * 0.25;
        dotPositions.push(x, y, z);
      }
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));
    geometriesToDispose.push(dotGeo);
    const dotMat = new THREE.PointsMaterial({
      color: 0xf4f2ef,
      size: 0.032,
      transparent: true,
      opacity: 0.22,
    });
    materialsToDispose.push(dotMat);
    const dotField = new THREE.Points(dotGeo, dotMat);
    rootGroup.add(dotField);

    // 3. The 3D 'Y' Bifurcation Sculpture
    // Main trunk (bottom to center bifurcation)
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -2.15, 0),
      new THREE.Vector3(0, -1.1, 0.08),
      new THREE.Vector3(0, -0.05, 0),
    ]);
    // Conventional left branch
    const leftBranchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.05, 0),
      new THREE.Vector3(-0.32, 0.65, -0.15),
      new THREE.Vector3(-1.15, 1.35, -0.25),
      new THREE.Vector3(-1.75, 1.85, -0.2),
    ]);
    // Optimized mathematical red right branch
    const rightBranchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.05, 0),
      new THREE.Vector3(0.32, 0.68, 0.22),
      new THREE.Vector3(1.15, 1.38, 0.35),
      new THREE.Vector3(1.8, 1.92, 0.28),
    ]);

    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xf4f2ef,
      roughness: 0.28,
      metalness: 0.15,
    });
    const mutedBranchMat = new THREE.MeshStandardMaterial({
      color: 0x8b8a94,
      roughness: 0.45,
      metalness: 0.1,
    });
    const redBranchMat = new THREE.MeshStandardMaterial({
      color: 0xf23b45,
      emissive: 0x6b0b12,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.12,
    });
    materialsToDispose.push(paperMat, mutedBranchMat, redBranchMat);

    const trunkGeo = new THREE.TubeGeometry(trunkCurve, 32, 0.13, 18, false);
    const leftGeo = new THREE.TubeGeometry(leftBranchCurve, 36, 0.11, 18, false);
    const rightGeo = new THREE.TubeGeometry(rightBranchCurve, 40, 0.135, 20, false);
    geometriesToDispose.push(trunkGeo, leftGeo, rightGeo);

    const trunkMesh = new THREE.Mesh(trunkGeo, paperMat);
    const leftMesh = new THREE.Mesh(leftGeo, mutedBranchMat);
    const rightMesh = new THREE.Mesh(rightGeo, redBranchMat);
    rootGroup.add(trunkMesh, leftMesh, rightMesh);

    // Vertices: Origin, Bifurcation, Left End, Optimal Red Target
    const sphereSmall = new THREE.SphereGeometry(0.16, 24, 24);
    const sphereNode = new THREE.SphereGeometry(0.24, 28, 28);
    const sphereTarget = new THREE.SphereGeometry(0.28, 32, 32);
    const pulseGeo = new THREE.SphereGeometry(0.11, 18, 18);
    geometriesToDispose.push(sphereSmall, sphereNode, sphereTarget, pulseGeo);

    const originNode = new THREE.Mesh(sphereSmall, paperMat);
    originNode.position.set(0, -2.15, 0);

    const splitNode = new THREE.Mesh(sphereNode, paperMat);
    splitNode.position.set(0, -0.05, 0);

    const leftEndNode = new THREE.Mesh(sphereSmall, mutedBranchMat);
    leftEndNode.position.set(-1.75, 1.85, -0.2);

    const targetNode = new THREE.Mesh(sphereTarget, redBranchMat);
    targetNode.position.set(1.8, 1.92, 0.28);

    // Subtle red halo ring around target node
    const haloGeo = new THREE.RingGeometry(0.38, 0.43, 40);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf23b45,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    geometriesToDispose.push(haloGeo);
    materialsToDispose.push(haloMat);
    const targetHalo = new THREE.Mesh(haloGeo, haloMat);
    targetHalo.position.copy(targetNode.position);

    // Traveling optimization pulse along trunk -> rightBranch
    const fullOptimalCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -2.15, 0),
      new THREE.Vector3(0, -1.1, 0.08),
      new THREE.Vector3(0, -0.05, 0),
      new THREE.Vector3(0.32, 0.68, 0.22),
      new THREE.Vector3(1.15, 1.38, 0.35),
      new THREE.Vector3(1.8, 1.92, 0.28),
    ]);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    materialsToDispose.push(pulseMat);
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);

    rootGroup.add(originNode, splitNode, leftEndNode, targetNode, targetHalo, pulseMesh);

    // Pointer parallax state
    let targetRotX = 0.08;
    let targetRotY = -0.22;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 0.42;
      targetRotX = ny * 0.24;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !reducedMotion) {
        elapsed += dt;
        const idleY = Math.sin(elapsed * 0.55) * 0.16;
        const idleX = Math.cos(elapsed * 0.4) * 0.06;

        rootGroup.rotation.y += (targetRotY + idleY - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += (targetRotX + idleX - rootGroup.rotation.x) * 0.06;

        ring1.rotation.z = elapsed * 0.14;
        ring2.rotation.z = -elapsed * 0.1;

        const t = (elapsed * 0.36) % 1;
        fullOptimalCurve.getPointAt(t, pulseMesh.position);

        const haloScale = 1 + Math.sin(elapsed * 2.8) * 0.14;
        targetHalo.scale.set(haloScale, haloScale, 1);
        targetHalo.lookAt(camera.position);
      } else {
        fullOptimalCurve.getPointAt(0.72, pulseMesh.position);
        targetHalo.lookAt(camera.position);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 240 240" className="h-56 w-56" aria-hidden="true">
          <circle cx="120" cy="120" r="95" stroke="#F4F2EF" strokeOpacity="0.15" fill="none" />
          <path
            d="M120 198V122C120 88 92 66 64 48"
            stroke="#F4F2EF"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M120 122C120 88 148 66 176 48"
            stroke="#F23B45"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="178" cy="46" r="10" fill="#F23B45" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />;
};
