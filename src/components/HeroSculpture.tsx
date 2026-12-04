import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSculptureProps {
  onFallback?: () => void;
}

/**
 * Interconnected architectural geometry representing software systems:
 * concentric orbital rings, a central matte polyhedron, and a subtle wireframe cage
 * rendered in warm editorial tones.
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
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 0.35, 6.2);

    // Warm studio lighting
    const ambient = new THREE.AmbientLight('#FBF9F5', 1.5);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.85);
    keyLight.position.set(4, 5, 5);
    const rimLight = new THREE.DirectionalLight('#C24D2C', 0.95);
    rimLight.position.set(-4, -2, 3);
    scene.add(ambient, keyLight, rimLight);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // Central faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#EFEAE0',
      roughness: 0.68,
      metalness: 0.08,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(core);

    // Crisp architectural wireframe cage around core
    const cageGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: '#1A241E',
      transparent: true,
      opacity: 0.28,
    });
    const cage = new THREE.LineSegments(cageEdges, cageMat);
    assembly.add(cage);

    // Interconnected orbital system rings
    const ring1Geo = new THREE.TorusGeometry(1.85, 0.018, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#1A241E',
      roughness: 0.45,
      metalness: 0.22,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    assembly.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.58, 0.022, 16, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#C24D2C',
      roughness: 0.42,
      metalness: 0.16,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 4, Math.PI / 3, 0);
    assembly.add(ring2);

    // Orbiting satellite nodes
    const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#C24D2C',
      roughness: 0.4,
    });
    const nodeA = new THREE.Mesh(nodeGeo, nodeMat);
    nodeA.position.set(1.85, 0, 0);
    ring1.add(nodeA);

    const nodeB = new THREE.Mesh(nodeGeo, ring1Mat);
    nodeB.position.set(-1.58, 0, 0);
    ring2.add(nodeB);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = true;
    let rafId = 0;
    const start = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetX = nx * 0.28;
      targetY = ny * 0.22;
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

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (now - start) * 0.00045;
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      assembly.rotation.y = t * 0.65 + currentX;
      assembly.rotation.x = Math.sin(t * 0.5) * 0.12 + currentY;

      core.rotation.y = -t * 0.4;
      cage.rotation.z = t * 0.25;
      ring1.rotation.z = t * 0.45;
      ring2.rotation.z = -t * 0.35;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
