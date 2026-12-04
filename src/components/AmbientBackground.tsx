import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Subtle fixed Three.js topographic wireframe plane behind page content.
 * Ultra-low opacity (#1A241E at 0.055) with bone-white fog so typography stays sharp.
 */
export default function AmbientBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#FBF9F5', 0.085);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, -3.2, 6.2);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(22, 18, 36, 30);
    const material = new THREE.MeshBasicMaterial({
      color: '#1A241E',
      wireframe: true,
      transparent: true,
      opacity: 0.055,
    });

    const plane = new THREE.Mesh(geometry, material);
    plane.rotation.x = -Math.PI / 2.6;
    scene.add(plane);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const baseZ = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      baseZ[i] = posAttr.getZ(i);
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollOffset = 0;
    let rafId = 0;
    const start = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    };

    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0018;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = (now - start) * 0.0005;
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX * 1.2;
      camera.position.y = -3.2 - targetY * 0.9;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < posAttr.count; i++) {
        const ox = posAttr.getX(i);
        const oy = posAttr.getY(i);
        const z =
          Math.sin(ox * 0.45 + t + scrollOffset) *
          Math.cos(oy * 0.45 + t * 0.8) *
          0.42;
        posAttr.setZ(i, baseZ[i] + z);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
