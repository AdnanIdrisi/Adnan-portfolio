import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PROJECTS } from '../data/projects';

interface HeroSculptureProps {
  onSelectProject?: (slug: string, triggerEl?: HTMLElement | null) => void;
  onFallback?: () => void;
}

interface GraphNodeMeta {
  id: string;
  label: string;
  sublabel: string;
  slug?: string;
  position: [number, number, number];
  isProject?: boolean;
  isHub?: boolean;
}

const GRAPH_NODES: GraphNodeMeta[] = [
  {
    id: 'core',
    label: 'Full-Stack Core',
    sublabel: 'TS · MERN · AI',
    position: [0, 0, 0],
    isHub: true,
  },
  {
    id: 'kodr',
    label: '01 · Kodr Loveable',
    sublabel: 'LangGraph · K8s',
    slug: PROJECTS[0].slug,
    position: [-1.75, 1.05, 0.55],
    isProject: true,
  },
  {
    id: 'repolens',
    label: '02 · RepoLens',
    sublabel: 'AST · Okapi BM25',
    slug: PROJECTS[1].slug,
    position: [1.7, 0.9, -0.45],
    isProject: true,
  },
  {
    id: 'aether',
    label: '03 · Aether',
    sublabel: 'SSE · Excalidraw',
    slug: PROJECTS[2].slug,
    position: [-1.55, -1.05, -0.5],
    isProject: true,
  },
  {
    id: 'creator',
    label: '04 · Creator Support',
    sublabel: 'Razorpay · Redis',
    slug: PROJECTS[3].slug,
    position: [1.65, -0.95, 0.6],
    isProject: true,
  },
  {
    id: 'ai',
    label: 'LangGraph / Gemini',
    sublabel: 'Agents',
    position: [0.05, 1.65, -0.35],
  },
  {
    id: 'infra',
    label: 'Docker / K8s',
    sublabel: 'Runtime',
    position: [-0.1, -1.6, 0.25],
  },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['core', 'kodr'],
  ['core', 'repolens'],
  ['core', 'aether'],
  ['core', 'creator'],
  ['core', 'ai'],
  ['core', 'infra'],
  ['kodr', 'ai'],
  ['kodr', 'infra'],
  ['repolens', 'ai'],
  ['aether', 'ai'],
  ['creator', 'infra'],
];

/**
 * Interactive 3D System & Project Dependency Graph.
 * Renders nodes/edges in Three.js with crisp projected HTML labels that users
 * can drag to rotate, hover to highlight connections, or click to open a case study.
 */
export default function HeroSculpture({ onSelectProject, onFallback }: HeroSculptureProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | HTMLSpanElement | null>>({});
  const hoveredIdRef = useRef<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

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
    camera.position.set(0, 0.15, 7.2);

    const ambient = new THREE.AmbientLight('#FBF9F5', 1.6);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.6);
    keyLight.position.set(4, 5, 5);
    scene.add(ambient, keyLight);

    const graphGroup = new THREE.Group();
    scene.add(graphGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const nodeMeshes: Record<string, { mesh: THREE.Mesh; ring?: THREE.Mesh; meta: GraphNodeMeta }> = {};

    // Build nodes
    GRAPH_NODES.forEach((meta) => {
      const radius = meta.isHub ? 0.22 : meta.isProject ? 0.14 : 0.085;
      const geo = meta.isHub
        ? new THREE.OctahedronGeometry(radius, 0)
        : new THREE.IcosahedronGeometry(radius, 1);
      const mat = new THREE.MeshStandardMaterial({
        color: meta.isHub ? '#1A241E' : meta.isProject ? '#C24D2C' : '#5A635D',
        roughness: 0.45,
        metalness: 0.1,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...meta.position);
      graphGroup.add(mesh);
      disposables.push(geo, mat);

      let ring: THREE.Mesh | undefined;
      if (meta.isProject || meta.isHub) {
        const ringGeo = new THREE.RingGeometry(radius + 0.055, radius + 0.075, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: meta.isHub ? '#C24D2C' : '#1A241E',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: meta.isHub ? 0.55 : 0.25,
        });
        ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(mesh.position);
        graphGroup.add(ring);
        disposables.push(ringGeo, ringMat);
      }

      nodeMeshes[meta.id] = { mesh, ring, meta };
    });

    // Build edges + subtle traveling pulse dots
    const edgeObjects: Array<{
      a: string;
      b: string;
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
      pulse?: THREE.Mesh;
      speed: number;
      offset: number;
    }> = [];

    const pulseGeo = new THREE.SphereGeometry(0.032, 8, 8);
    disposables.push(pulseGeo);

    GRAPH_EDGES.forEach(([a, b], idx) => {
      const posA = new THREE.Vector3(...nodeMeshes[a].meta.position);
      const posB = new THREE.Vector3(...nodeMeshes[b].meta.position);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([posA, posB]);
      const lineMat = new THREE.LineBasicMaterial({
        color: '#1A241E',
        transparent: true,
        opacity: 0.2,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      graphGroup.add(line);
      disposables.push(lineGeo, lineMat);

      let pulse: THREE.Mesh | undefined;
      if (idx < 6) {
        const pulseMat = new THREE.MeshBasicMaterial({
          color: '#C24D2C',
          transparent: true,
          opacity: 0.75,
        });
        pulse = new THREE.Mesh(pulseGeo, pulseMat);
        graphGroup.add(pulse);
        disposables.push(pulseMat);
      }

      edgeObjects.push({
        a,
        b,
        line,
        mat: lineMat,
        pulse,
        speed: 0.22 + (idx % 3) * 0.06,
        offset: idx * 0.19,
      });
    });

    let dragRotX = 0.14;
    let dragRotY = -0.22;
    let dragVelX = 0;
    let dragVelY = 0;
    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let isVisible = true;
    let rafId = 0;
    const start = performance.now();
    const projVec = new THREE.Vector3();
    const worldPos = new THREE.Vector3();

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('[data-graph-node]')) return;
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastClientX;
      const dy = e.clientY - lastClientY;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      dragVelY = dx * 0.007;
      dragVelX = dy * 0.007;
      dragRotY += dragVelY;
      dragRotX += dragVelX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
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

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (now - start) * 0.001;
      const activeId = hoveredIdRef.current;

      if (!isDragging) {
        dragRotX += dragVelX;
        dragRotY += dragVelY;
        dragVelX *= 0.93;
        dragVelY *= 0.93;
        if (!activeId) {
          dragRotY += 0.0016;
        }
      }

      graphGroup.rotation.y = dragRotY;
      graphGroup.rotation.x = Math.max(-0.65, Math.min(0.65, dragRotX));

      // Update rings & highlights
      Object.entries(nodeMeshes).forEach(([id, obj]) => {
        if (obj.ring) {
          obj.ring.lookAt(camera.position);
          const isHighlighted = activeId === id;
          const ringMat = obj.ring.material as THREE.MeshBasicMaterial;
          ringMat.opacity = isHighlighted ? 0.95 : obj.meta.isHub ? 0.55 : 0.25;
          obj.ring.scale.setScalar(isHighlighted ? 1.28 : 1);
        }
        obj.mesh.rotation.y = t * 0.6;
      });

      // Update edges + traveling pulses
      edgeObjects.forEach((edge) => {
        const connected = activeId && (edge.a === activeId || edge.b === activeId);
        edge.mat.color.set(connected ? '#C24D2C' : '#1A241E');
        edge.mat.opacity = activeId ? (connected ? 0.78 : 0.09) : 0.22;

        if (edge.pulse) {
          const pA = nodeMeshes[edge.a].mesh.position;
          const pB = nodeMeshes[edge.b].mesh.position;
          const progress = (t * edge.speed + edge.offset) % 1;
          edge.pulse.position.lerpVectors(pA, pB, progress);
        }
      });

      renderer.render(scene, camera);

      // Project 3D node positions to 2D DOM labels
      const width = container.clientWidth;
      const height = container.clientHeight;
      graphGroup.updateMatrixWorld();

      GRAPH_NODES.forEach((meta) => {
        const el = labelRefs.current[meta.id];
        if (!el) return;
        worldPos.copy(nodeMeshes[meta.id].mesh.position);
        worldPos.applyMatrix4(graphGroup.matrixWorld);
        projVec.copy(worldPos).project(camera);

        const x = (projVec.x * 0.5 + 0.5) * width;
        const y = (-projVec.y * 0.5 + 0.5) * height;
        const depthFade = projVec.z > 0.92 ? 0.55 : 1;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -140%)`;
        el.style.opacity = String(depthFade);
      });
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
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
      className="relative h-full w-full cursor-grab active:cursor-grabbing touch-none overflow-hidden"
    >
      {/* Projected interactive node labels */}
      {GRAPH_NODES.map((node) => {
        const isHovered = hoveredId === node.id;

        if (node.isProject && node.slug) {
          return (
            <button
              key={node.id}
              type="button"
              data-graph-node={node.id}
              ref={(el) => {
                labelRefs.current[node.id] = el;
              }}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(node.id)}
              onBlur={() => setHoveredId(null)}
              onClick={(e) => onSelectProject?.(node.slug!, e.currentTarget)}
              className={`absolute left-0 top-0 z-10 cursor-pointer rounded-[var(--radius-sm)] border px-2 py-1 text-left transition-colors duration-150 ${
                isHovered
                  ? 'border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              <span className="block font-mono text-[10px] font-medium leading-tight whitespace-nowrap">
                {node.label}
              </span>
              {isHovered && (
                <span className="mt-0.5 block font-mono text-[9px] text-[var(--text-secondary)] whitespace-nowrap">
                  {node.sublabel} · Open →
                </span>
              )}
            </button>
          );
        }

        return (
          <span
            key={node.id}
            ref={(el) => {
              labelRefs.current[node.id] = el;
            }}
            className={`pointer-events-none absolute left-0 top-0 z-0 rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[9.5px] whitespace-nowrap ${
              node.isHub
                ? 'border-[var(--text-primary)]/25 bg-[var(--text-primary)] text-[var(--bg-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 text-[var(--text-secondary)]'
            }`}
          >
            {node.label}
          </span>
        );
      })}
    </div>
  );
}
