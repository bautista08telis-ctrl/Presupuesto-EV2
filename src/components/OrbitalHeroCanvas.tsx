import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface OrbitalHeroCanvasProps {
  theme: 'light' | 'dark';
}

export const OrbitalHeroCanvas: React.FC<OrbitalHeroCanvasProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // Helper: create radial precision tick-mark ring (inspired by getartcraft.com CAD dial)
    const createTickRing = (
      radius: number,
      tickCount: number,
      tickLength: number,
      majorEvery: number,
      opacity: number,
      colorHex: number
    ) => {
      const positions: number[] = [];
      for (let i = 0; i < tickCount; i++) {
        const angle = (i / tickCount) * Math.PI * 2;
        const isMajor = i % majorEvery === 0;
        const len = isMajor ? tickLength * 2.1 : tickLength;
        const r0 = radius;
        const r1 = radius + len;
        positions.push(
          Math.cos(angle) * r0,
          Math.sin(angle) * r0,
          0,
          Math.cos(angle) * r1,
          Math.sin(angle) * r1,
          0
        );
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity,
      });
      disposables.push(geo, mat);
      return { lines: new THREE.LineSegments(geo, mat), mat };
    };

    // Helper: create partial glowing orbital arc
    const createArc = (
      radius: number,
      startAngle: number,
      endAngle: number,
      segments: number,
      colorHex: number,
      opacity: number,
      zOffset = 0
    ) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const angle = startAngle + (endAngle - startAngle) * t;
        points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, zOffset));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity,
      });
      disposables.push(geo, mat);
      return { line: new THREE.Line(geo, mat), mat };
    };

    const isDark = themeRef.current === 'dark';
    const baseInk = isDark ? 0xf2f1ee : 0x16181d;
    const turquoise = isDark ? 0x29d3c7 : 0x009c96;
    const cobalt = isDark ? 0x4d94ff : 0x1f6feb;

    // Ring layers
    const innerRing = createTickRing(3.15, 96, 0.08, 8, isDark ? 0.22 : 0.16, baseInk);
    const midRing = createTickRing(4.35, 144, 0.11, 12, isDark ? 0.26 : 0.18, baseInk);
    const outerRing = createTickRing(5.65, 180, 0.13, 15, isDark ? 0.18 : 0.13, baseInk);

    innerRing.lines.position.z = -0.2;
    midRing.lines.position.z = 0.1;
    outerRing.lines.position.z = -0.4;

    rootGroup.add(innerRing.lines, midRing.lines, outerRing.lines);

    // Fine continuous hairline guide circles
    const createCircle = (radius: number, opacity: number, z = 0) => {
      const pts: THREE.Vector3[] = [];
      const segs = 128;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, z));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: baseInk, transparent: true, opacity });
      disposables.push(geo, mat);
      return { line: new THREE.Line(geo, mat), mat };
    };

    const guideA = createCircle(3.75, isDark ? 0.1 : 0.08, -0.1);
    const guideB = createCircle(5.0, isDark ? 0.1 : 0.08, 0.0);
    rootGroup.add(guideA.line, guideB.line);

    // Colored electric orbital telemetry arcs
    const arcGroupA = new THREE.Group();
    const arcGroupB = new THREE.Group();

    const arc1 = createArc(4.36, 0.15, 1.35, 64, turquoise, isDark ? 0.85 : 0.72, 0.2);
    const arc2 = createArc(4.36, Math.PI + 0.4, Math.PI + 1.55, 64, cobalt, isDark ? 0.75 : 0.62, 0.2);
    const arc3 = createArc(5.66, -0.8, 0.35, 64, cobalt, isDark ? 0.55 : 0.45, -0.15);
    const arc4 = createArc(3.16, 2.2, 3.6, 56, turquoise, isDark ? 0.65 : 0.55, 0.15);

    arcGroupA.add(arc1.line, arc2.line);
    arcGroupB.add(arc3.line, arc4.line);
    rootGroup.add(arcGroupA, arcGroupB);

    // Subtle floating orbital calibration nodes
    const nodePositions = new Float32Array(28 * 3);
    for (let i = 0; i < 28; i++) {
      const r = i % 2 === 0 ? 4.36 : 5.66;
      const a = (i / 28) * Math.PI * 2;
      nodePositions[i * 3] = Math.cos(a) * r;
      nodePositions[i * 3 + 1] = Math.sin(a) * r;
      nodePositions[i * 3 + 2] = (i % 3 - 1) * 0.25;
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: turquoise,
      size: 0.09,
      transparent: true,
      opacity: isDark ? 0.85 : 0.7,
    });
    disposables.push(nodesGeo, nodesMat);
    const nodes = new THREE.Points(nodesGeo, nodesMat);
    rootGroup.add(nodes);

    // Pointer parallax state
    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointerX = nx;
      targetPointerY = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Pause WebGL when offscreen (UI/UX Pro Max performance rule)
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const dt = Math.min(clock.getDelta(), 0.05);

      // Keep colors synced if theme switches
      const darkNow = themeRef.current === 'dark';
      const inkHex = darkNow ? 0xf2f1ee : 0x16181d;
      const turqHex = darkNow ? 0x29d3c7 : 0x009c96;
      const cobHex = darkNow ? 0x4d94ff : 0x1f6feb;

      innerRing.mat.color.setHex(inkHex);
      midRing.mat.color.setHex(inkHex);
      outerRing.mat.color.setHex(inkHex);
      guideA.mat.color.setHex(inkHex);
      guideB.mat.color.setHex(inkHex);
      arc1.mat.color.setHex(turqHex);
      arc4.mat.color.setHex(turqHex);
      arc2.mat.color.setHex(cobHex);
      arc3.mat.color.setHex(cobHex);
      nodesMat.color.setHex(turqHex);

      if (!prefersReducedMotion) {
        innerRing.lines.rotation.z += dt * 0.045;
        midRing.lines.rotation.z -= dt * 0.028;
        outerRing.lines.rotation.z += dt * 0.016;
        arcGroupA.rotation.z += dt * 0.095;
        arcGroupB.rotation.z -= dt * 0.065;
        nodes.rotation.z += dt * 0.032;

        smoothX += (targetPointerX - smoothX) * 0.055;
        smoothY += (targetPointerY - smoothY) * 0.055;
        rootGroup.rotation.y = smoothX * 0.16;
        rootGroup.rotation.x = -smoothY * 0.11;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    />
  );
};
