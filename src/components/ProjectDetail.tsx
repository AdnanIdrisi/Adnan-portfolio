import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Image as ImageIcon } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectDetailProps {
  project: ProjectItem;
  onClose: () => void;
  onNavigateProject: (slug: string) => void;
  reducedMotion: boolean;
}

export function ProjectDetail({
  project,
  onClose,
  onNavigateProject,
  reducedMotion,
}: ProjectDetailProps) {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  // Focus heading on view change & scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus({ preventScroll: true });
  }, [project.slug]);

  // Keyboard support: Esc to close, Left/Right arrows for prev/next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigateProject(prevProject.slug);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigateProject(nextProject.slug);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onNavigateProject, prevProject.slug, nextProject.slug]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.detail-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: containerRef, dependencies: [project.slug, reducedMotion] },
  );

  return (
    <article
      ref={containerRef}
      aria-labelledby="detail-heading"
      className="container-editorial py-10 sm:py-16"
    >
      {/* 1. Header bar */}
      <div className="detail-reveal flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <button
          type="button"
          onClick={onClose}
          className="link-underline inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-[var(--ink-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All work</span>
        </button>

        <span className="font-mono-meta text-[var(--ink-secondary)]">
          {project.index} / 0{PROJECTS.length}
        </span>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.slug)}
            aria-label={`Previous project: ${prevProject.title}`}
            className="link-underline inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-mono-meta text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateProject(nextProject.slug)}
            aria-label={`Next project: ${nextProject.title}`}
            className="link-underline inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-mono-meta text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 2. Title block */}
      <header className="detail-reveal py-10 sm:py-14">
        <p className="font-mono-meta text-[var(--accent)]">{project.subtitle}</p>
        <h1
          id="detail-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-display mt-3 text-[length:var(--text-display)] leading-[1.0] tracking-[-0.025em] text-[var(--ink-primary)] focus:outline-none"
        >
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-xl">
          {project.summary}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-4">
          <div>
            <dt className="font-mono-meta text-[var(--ink-tertiary)]">Role</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono-meta text-[var(--ink-tertiary)]">Year</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">{project.year}</dd>
          </div>
          <div>
            <dt className="font-mono-meta text-[var(--ink-tertiary)]">Status</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">{project.status}</dd>
          </div>
          <div>
            <dt className="font-mono-meta text-[var(--ink-tertiary)]">Primary Stack</dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
              {project.stack.slice(0, 3).join(', ')}
            </dd>
          </div>
        </dl>
      </header>

      {/* 3. Hero media placeholder */}
      <figure className="detail-reveal mb-14">
        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center">
          <ImageIcon className="mb-3 h-7 w-7 text-[var(--ink-tertiary)]" aria-hidden="true" />
          <p className="font-mono-meta text-[var(--accent)]">
            {project.mediaPlaceholder.aspectLabel}
          </p>
          <p className="mt-2 max-w-md text-sm font-medium text-[var(--ink-primary)]">
            {project.mediaPlaceholder.caption}
          </p>
          <p className="mt-1 max-w-lg text-xs text-[var(--ink-secondary)]">
            {project.mediaPlaceholder.suggestedAsset}
          </p>
        </div>
      </figure>

      {/* 4. Two-column body */}
      <div className="detail-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky left metadata & links */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-8 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 p-6">
            <div>
              <h2 className="font-mono-meta text-[var(--ink-tertiary)]">Stack</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-[var(--radius-sm)] bg-[var(--ink-primary)] px-4 py-3 text-sm font-medium text-[var(--bg-paper)] no-underline transition-colors duration-200 hover:bg-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>View source</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] no-underline transition-colors duration-200 hover:border-[var(--ink-primary)]"
                >
                  <span>Live demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <p className="font-mono-meta text-[11px] text-[var(--ink-tertiary)]">
              Keys: Esc to close · ← / → switch project
            </p>
          </div>
        </aside>

        {/* Right story column */}
        <div className="space-y-10 lg:col-span-8">
          <section aria-labelledby="story-problem">
            <h2 id="story-problem" className="font-mono-meta text-[var(--ink-tertiary)]">
              01 · The Problem
            </h2>
            <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--ink-primary)]">
              {project.story.problem}
            </p>
          </section>

          <section aria-labelledby="story-how">
            <h2 id="story-how" className="font-mono-meta text-[var(--ink-tertiary)]">
              02 · How It Works
            </h2>
            <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--ink-primary)]">
              {project.story.howItWorks}
            </p>
          </section>

          <section aria-labelledby="story-decisions">
            <h2 id="story-decisions" className="font-mono-meta text-[var(--ink-tertiary)]">
              03 · Key Engineering Decisions
            </h2>
            <ul className="mt-4 space-y-3 border-l border-[var(--border-strong)] pl-5">
              {project.story.decisions.map((decision) => (
                <li
                  key={decision}
                  className="text-[length:var(--text-body)] leading-relaxed text-[var(--ink-secondary)]"
                >
                  {decision}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="story-next">
            <h2 id="story-next" className="font-mono-meta text-[var(--ink-tertiary)]">
              04 · What I&apos;d Do Next
            </h2>
            <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--ink-primary)]">
              {project.story.nextSteps}
            </p>
          </section>
        </div>
      </div>

      {/* 5. Architecture SVG block */}
      <section className="detail-reveal mt-16">
        <ArchitectureDiagram title={project.diagram.title} nodes={project.diagram.nodes} />
      </section>

      {/* 6. Next-project teaser footer */}
      <footer className="detail-reveal mt-16 border-t border-[var(--border-hairline)] pt-10">
        <p className="font-mono-meta text-[var(--ink-tertiary)]">Next Project</p>
        <button
          type="button"
          onClick={() => onNavigateProject(nextProject.slug)}
          className="group mt-3 flex w-full cursor-pointer items-center justify-between border-0 bg-transparent p-0 text-left"
        >
          <div>
            <span className="font-display text-3xl text-[var(--ink-primary)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-5xl">
              {nextProject.title}
            </span>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">{nextProject.subtitle}</p>
          </div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] transition-all duration-200 group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-paper)]">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
      </footer>
    </article>
  );
}
