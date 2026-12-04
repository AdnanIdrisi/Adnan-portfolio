import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectMicroPreview } from './ProjectMicroPreview';

interface ProjectDetailProps {
  project: ProjectItem;
  onReturnToProjects: () => void;
  onNavigateProject: (slug: string) => void;
  reducedMotion: boolean;
}

export function ProjectDetail({
  project,
  onReturnToProjects,
  onNavigateProject,
  reducedMotion,
}: ProjectDetailProps) {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus({ preventScroll: true });
  }, [project.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onReturnToProjects();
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
  }, [onReturnToProjects, onNavigateProject, prevProject.slug, nextProject.slug]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.detail-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.055,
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
      {/* 12. Return to projects + index + 11. Prev/Next */}
      <div className="detail-reveal flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <button
          type="button"
          onClick={onReturnToProjects}
          className="link-underline inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to projects</span>
        </button>

        <span className="font-mono-meta text-[var(--text-secondary)]">
          {project.index} / 0{PROJECTS.length}
        </span>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.slug)}
            aria-label={`Previous project: ${prevProject.title}`}
            className="link-underline inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateProject(nextProject.slug)}
            aria-label={`Next project: ${nextProject.title}`}
            className="link-underline inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 1. Project title and introduction */}
      <header className="detail-reveal py-10 sm:py-14">
        <p className="font-mono-meta text-[var(--accent)]">{project.tagline}</p>
        <h1
          id="detail-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-display mt-3 text-[length:var(--text-display)] leading-[1.0] tracking-[-0.025em] text-[var(--text-primary)] focus:outline-none"
        >
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
          {project.summary}
        </p>

        {/* 3. GitHub and verified demo links + metadata */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-y border-[var(--border-subtle)] py-5">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="font-mono-meta text-[var(--text-secondary)]">Role</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[var(--text-secondary)]">Year</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">{project.year}</dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[var(--text-secondary)]">Repository</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {project.demoUrl ? 'Source & Live Demo' : 'GitHub Source'}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--text-primary)] px-4 py-2.5 text-sm font-medium text-[var(--bg-primary)] no-underline transition-colors duration-200 hover:bg-[var(--accent)]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors duration-200 hover:border-[var(--text-primary)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 2. Large project preview */}
      <figure className="detail-reveal mb-16">
        <div className="flex aspect-video w-full flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="font-mono-meta text-[var(--accent)]">
              System Preview · {project.title}
            </span>
            <span className="font-mono-meta text-[var(--text-secondary)]">{project.year}</span>
          </div>
          <div className="mx-auto w-full max-w-3xl flex-1 min-h-0">
            <ProjectMicroPreview project={project} reducedMotion={reducedMotion} />
          </div>
          <p className="text-center font-mono-meta text-[11px] text-[var(--text-secondary)]">
            {project.screenshotNote}
          </p>
        </div>
      </figure>

      {/* Editorial two-column case study */}
      <div className="detail-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky left column: 7. Technology stack */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-6 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-6">
            <div>
              <h2 className="font-mono-meta text-[var(--text-secondary)]">Technology Stack</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <p className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
                Technical Highlight
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.technicalHighlight}
              </p>
            </div>

            <p className="border-t border-[var(--border-subtle)] pt-4 font-mono-meta text-[11px] text-[var(--text-secondary)]">
              Esc to return · ← / → switch project
            </p>
          </div>
        </aside>

        {/* Right column: 4. Overview, 5. Problem & Solution, 6. Features, 8. Architecture, 10. Decisions */}
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="cs-overview">
            <h2 id="cs-overview" className="font-mono-meta text-[var(--accent)]">
              01 · Project Overview
            </h2>
            <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--text-primary)]">
              {project.overview}
            </p>
          </section>

          <section aria-labelledby="cs-problem-solution" className="grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-2">
            <div>
              <h2 id="cs-problem-solution" className="font-mono-meta text-[var(--text-secondary)]">
                02 · Problem
              </h2>
              <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--text-primary)]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-mono-meta text-[var(--text-secondary)]">03 · Solution</h3>
              <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--text-primary)]">
                {project.solution}
              </p>
            </div>
          </section>

          <section aria-labelledby="cs-features" className="border-t border-[var(--border-subtle)] pt-10">
            <h2 id="cs-features" className="font-mono-meta text-[var(--accent)]">
              04 · Key Features
            </h2>
            <ul className="mt-4 space-y-3 border-l-2 border-[var(--border-strong)] pl-5">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="text-[length:var(--text-body)] leading-relaxed text-[var(--text-primary)]"
                >
                  {feat}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cs-architecture" className="border-t border-[var(--border-subtle)] pt-10">
            <h2 id="cs-architecture" className="font-mono-meta text-[var(--accent)]">
              05 · Architecture &amp; Engineering Details
            </h2>
            <ul className="mt-4 space-y-3">
              {project.architectureDetails.map((detail) => (
                <li
                  key={detail}
                  className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  {detail}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cs-decisions" className="border-t border-[var(--border-subtle)] pt-10">
            <h2 id="cs-decisions" className="font-mono-meta text-[var(--accent)]">
              06 · Challenges &amp; Engineering Decisions
            </h2>
            <ul className="mt-4 space-y-3 border-l-2 border-[var(--accent)] pl-5">
              {project.engineeringDecisions.map((item) => (
                <li
                  key={item}
                  className="text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Application screenshots area */}
          <section aria-labelledby="cs-screenshots" className="border-t border-[var(--border-subtle)] pt-10">
            <h2 id="cs-screenshots" className="font-mono-meta text-[var(--text-secondary)]">
              07 · Application Screenshots
            </h2>
            <div className="mt-4 rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/30 p-6">
              <p className="text-sm text-[var(--text-secondary)]">
                No screenshots are currently stored in the repository. Add verified captures to{' '}
                <code className="font-mono text-xs text-[var(--text-primary)]">
                  public/media/{project.slug}/
                </code>{' '}
                to display them here.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* 11. Previous and next project navigation */}
      <footer className="detail-reveal mt-20 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigateProject(prevProject.slug)}
          className="group flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 p-6 text-left transition-colors duration-200 hover:border-[var(--border-strong)]"
        >
          <div>
            <span className="font-mono-meta text-[var(--text-secondary)]">Previous Project</span>
            <p className="font-display mt-1 text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              {prevProject.title}
            </p>
          </div>
          <ArrowLeft className="h-5 w-5 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigateProject(nextProject.slug)}
          className="group flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 p-6 text-left transition-colors duration-200 hover:border-[var(--border-strong)]"
        >
          <div>
            <span className="font-mono-meta text-[var(--text-secondary)]">Next Project</span>
            <p className="font-display mt-1 text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]" aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
