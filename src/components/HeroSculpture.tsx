import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSculptureProps {
  onFallback?: () => void;
}

/**
 * Isometric Modular Architectural Stack:
 * Five floating architectural strata with crisp edge hairlines and terracotta
 * vertical datum connectors that gently expand on hover and rotate on drag.
 */
export default function HeroSculpture({ onFallback }: HeroSculptureProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 0.25, 7.6);

    // Warm studio lighting
    const ambient = new THREE.AmbientLight('#FBF9F5', 1.55);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.75);
    keyLight.position.set(4, 6, 5);
    const fillLight = new THREE.DirectionalLight('#C24D2C', 0.65);
    fillLight.position.set(-4, -2, 3);
    scene.add(ambient, keyLight, fillLight);

    const assembly = new THREE.Group();
    // Classic architectural isometric angle
    const baseTiltX = 0.48;
    const baseTiltY = -0.62;
    assembly.rotation.set(baseTiltX, baseTiltY, 0);
    scene.add(assembly);

    const layerConfigs = [
      { w: 2.35, h: 0.08, d: 2.35, baseY: -0.9, color: '#EFEAE0', edgeOpacity: 0.35 },
      { w: 2.1, h: 0.08, d: 2.1, baseY: -0.45, color: '#FBF9F5', edgeOpacity: 0.32 },
      { w: 1.85, h: 0.09, d: 1.85, baseY: 0.0, color: '#1A241E', edgeOpacity: 0.55 },
      { w: 1.6, h: 0.08, d: 1.6, baseY: 0.45, color: '#FBF9F5', edgeOpacity: 0.32 },
      { w: 1.32, h: 0.08, d: 1.32, baseY: 0.9, color: '#EFEAE0', edgeOpacity: 0.4 },
    ];

    const disposables: Array<{ dispose: () => void }> = [];
    const layers: Array<{ group: THREE.Group; baseY: number; index: number }> = [];

    layerConfigs.forEach((cfg, index) => {
      const layerGroup = new THREE.Group();
      layerGroup.position.y = cfg.baseY;

      const geo = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.72,
        metalness: 0.06,
      });
      const mesh = new THREE.Mesh(geo, mat);
      layerGroup.add(mesh);

      const edgesGeo = new THREE.EdgesGeometry(geo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: cfg.color === '#1A241E' ? '#FBF9F5' : '#1A241E',
        transparent: true,
        opacity: cfg.edgeOpacity,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgesMat);
      layerGroup.add(edges);

      // Small terracotta accent marker on the corner of each slab
      const pinGeo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
      const pinMat = new THREE.MeshStandardMaterial({
        color: '#C24D2C',
        roughness: 0.45,
      });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.set(cfg.w / 2 - 0.14, cfg.h / 2 + 0.045, cfg.d / 2 - 0.14);
      layerGroup.add(pin);

      disposables.push(geo, mat, edgesGeo, edgesMat, pinGeo, pinMat);
      assembly.add(layerGroup);
      layers.push({ group: layerGroup, baseY: cfg.baseY, index });
    });

    // Vertical terracotta architectural datum lines connecting the stack
    const datumPositions = [
      [-0.55, -0.55],
      [0.55, 0.55],
    ];
    datumPositions.forEach(([x, z]) => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -1.25, z),
        new THREE.Vector3(x, 1.25, z),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: '#C24D2C',
        transparent: true,
        opacity: 0.65,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      assembly.add(line);
      disposables.push(lineGeo, lineMat);
    });

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let isDragging = false;
    let isHovered = false;
    let explodeFactor = 0;
    let lastClientX = 0;
    let lastClientY = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let rafId = 0;
    const start = performance.now();

    const onPointerEnter = () => {
      isHovered = true;
    };
    const onPointerLeave = () => {
      isHovered = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        dragVelY = dx * 0.008;
        dragVelX = dy * 0.008;
        dragRotY += dragVelY;
        dragRotX += dragVelX;
        return;
      }
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetX = nx * 0.18;
      targetY = ny * 0.12;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / 500, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (now - start) * 0.00055;
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      const targetExplode = isHovered ? 1 : 0;
      explodeFactor += (targetExplode - explodeFactor) * 0.08;

      if (!isDragging) {
        dragRotX += dragVelX;
        dragRotY += dragVelY;
        dragVelX *= 0.94;
        dragVelY *= 0.94;
      }

      assembly.rotation.y = baseTiltY + Math.sin(t * 0.6) * 0.18 + currentX + dragRotY;
      assembly.rotation.x = baseTiltX + Math.cos(t * 0.5) * 0.06 + currentY + dragRotX;
      assembly.position.y = scrollFactor * 0.28;

      // Gentle breathing + exploded separation on hover
      layers.forEach(({ group, baseY, index }) => {
        const offsetFromCenter = index - 2;
        const breathe = Math.sin(t * 1.4 + index * 0.65) * 0.03;
        group.position.y = baseY + offsetFromCenter * explodeFactor * 0.14 + breathe;
        group.rotation.y = Math.sin(t * 0.7 + index * 0.3) * 0.04;
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback]);

  return (
    <div
      ref={mountRef}
      className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
      aria-hidden="true"
    />
  );
}
