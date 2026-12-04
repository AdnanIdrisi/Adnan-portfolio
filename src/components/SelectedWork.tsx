import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkProps {
  onSelectProject: (slug: string, triggerEl?: HTMLElement | null) => void;
  reducedMotion: boolean;
}

export function SelectedWork({ onSelectProject, reducedMotion }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from('.work-row', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (previewRef.current) {
        quickX.current = gsap.quickTo(previewRef.current, 'x', {
          duration: 0.35,
          ease: 'power3.out',
        });
        quickY.current = gsap.quickTo(previewRef.current, 'y', {
          duration: 0.35,
          ease: 'power3.out',
        });
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    quickX.current?.(e.clientX + 24);
    quickY.current?.(e.clientY - 90);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      onPointerMove={handlePointerMove}
      className="relative border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-meta text-[var(--ink-tertiary)]">Selected Work</p>
            <h2
              id="work-heading"
              className="font-display mt-2 text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              Four systems built from scratch.
            </h2>
          </div>
          <p className="font-mono-meta text-[var(--ink-secondary)]">01 — 04 / Case Studies</p>
        </div>

        <ul className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          {PROJECTS.map((project) => (
            <li key={project.slug} className="work-row">
              <a
                href={`/work/${project.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onSelectProject(project.slug, e.currentTarget);
                }}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group grid grid-cols-1 items-baseline gap-4 py-8 no-underline transition-colors duration-200 hover:bg-[var(--bg-surface)]/55 sm:px-4 md:grid-cols-12 md:gap-8 lg:py-10"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono-meta text-[var(--accent)]">{project.index}</span>
                  <div>
                    <h3 className="font-display text-[length:var(--text-h3)] leading-tight text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-1">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-tertiary)]">{project.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-4">
                  {project.summary}
                </p>

                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="font-mono-meta text-[var(--ink-tertiary)]">
                    {project.status}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-primary)] transition-all duration-200 group-hover:border-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-paper)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop cursor-following preview */}
      {!reducedMotion && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 hidden w-72 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-paper)] p-3 shadow-sm transition-opacity duration-200 lg:block ${
            hoveredProject ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredProject && (
            <div>
              <div className="flex aspect-[4/3] flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[var(--accent)]">
                    {hoveredProject.index} / 04
                  </span>
                  <span className="font-mono-meta text-[var(--ink-tertiary)]">
                    {hoveredProject.year}
                  </span>
                </div>
                <div>
                  <p className="font-display text-2xl leading-none text-[var(--ink-primary)]">
                    {hoveredProject.title}
                  </p>
                  <p className="mt-2 font-mono-meta text-[11px] text-[var(--ink-secondary)]">
                    {hoveredProject.stack.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
