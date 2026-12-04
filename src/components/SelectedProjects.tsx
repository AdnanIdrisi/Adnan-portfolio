import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Code2, Image as ImageIcon } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

interface SelectedProjectsProps {
  onSelectProject: (slug: string, triggerEl?: HTMLElement | null) => void;
  reducedMotion: boolean;
}

function ProjectPreviewFrame({ project, compact = false }: { project: ProjectItem; compact?: boolean }) {
  return (
    <div
      className={`group/img relative flex w-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 transition-colors duration-300 group-hover:border-[var(--border-strong)] ${
        compact ? 'aspect-[4/3]' : 'aspect-[16/10]'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono-meta text-[var(--accent)]">{project.index} / 04</span>
        <span className="font-mono-meta text-[var(--text-secondary)]">{project.year}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
        <ImageIcon className="mb-2.5 h-6 w-6 text-[var(--text-secondary)]" aria-hidden="true" />
        <p className="font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
          {project.title}
        </p>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
          {project.screenshotNote}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
        <span className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
          {project.tagline}
        </span>
        <span className="font-mono-meta text-[11px] text-[var(--text-primary)]">
          Case Study →
        </span>
      </div>
    </div>
  );
}

function ProjectMetaBlock({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (slug: string, triggerEl?: HTMLElement | null) => void;
}) {
  return (
    <div className="flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono-meta text-[var(--accent)]">{project.index}</span>
          <span className="font-mono-meta text-[var(--text-secondary)]">{project.tagline}</span>
        </div>

        <h3 className="font-display mt-3 text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
          <a
            href={`/projects/${project.slug}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onSelectProject(project.slug, e.currentTarget);
            }}
            className="no-underline transition-colors duration-200 hover:text-[var(--accent)]"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-5 border-l-2 border-[var(--accent)] pl-3.5">
          <p className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
            Technical Highlight
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            {project.technicalHighlight}
          </p>
        </div>

        <p className="mt-5 font-mono-meta text-[11px] leading-relaxed text-[var(--text-secondary)]">
          {project.stack.slice(0, 6).join(' · ')}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)] pt-4">
        <a
          href={`/projects/${project.slug}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onSelectProject(project.slug, e.currentTarget);
          }}
          className="link-underline text-sm font-medium text-[var(--text-primary)]"
        >
          <span>Read Case Study</span>
          <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        </a>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-mono-meta text-[var(--accent)]"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

export function SelectedProjects({ onSelectProject, reducedMotion }: SelectedProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [first, second, third, fourth] = PROJECTS;

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.project-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-meta text-[var(--accent)]">02 · Selected Projects</p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
            >
              Products &amp; engineering case studies.
            </h2>
          </div>
          <p className="font-mono-meta text-[var(--text-secondary)]">01 — 04</p>
        </div>

        <div className="space-y-20 sm:space-y-24">
          {/* 01: Wide Asymmetric Featured Spread */}
          <article className="project-reveal group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <a
              href={`/projects/${first.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onSelectProject(first.slug, e.currentTarget);
              }}
              className="block no-underline lg:col-span-7"
            >
              <ProjectPreviewFrame project={first} />
            </a>
            <div className="lg:col-span-5">
              <ProjectMetaBlock project={first} onSelectProject={onSelectProject} />
            </div>
          </article>

          {/* 02 & 03: Staggered Editorial Pair (7 / 5 split) */}
          <div className="grid grid-cols-1 gap-16 border-t border-[var(--border-subtle)] pt-16 lg:grid-cols-12 lg:gap-12">
            <article className="project-reveal group flex flex-col gap-6 lg:col-span-7">
              <a
                href={`/projects/${second.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onSelectProject(second.slug, e.currentTarget);
                }}
                className="block no-underline"
              >
                <ProjectPreviewFrame project={second} />
              </a>
              <ProjectMetaBlock project={second} onSelectProject={onSelectProject} />
            </article>

            <article className="project-reveal group flex flex-col gap-6 lg:col-span-5 lg:mt-16">
              <a
                href={`/projects/${third.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onSelectProject(third.slug, e.currentTarget);
                }}
                className="block no-underline"
              >
                <ProjectPreviewFrame project={third} compact />
              </a>
              <ProjectMetaBlock project={third} onSelectProject={onSelectProject} />
            </article>
          </div>

          {/* 04: Reversed Asymmetric Spread */}
          <article className="project-reveal group grid grid-cols-1 items-center gap-8 border-t border-[var(--border-subtle)] pt-16 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <ProjectMetaBlock project={fourth} onSelectProject={onSelectProject} />
            </div>
            <a
              href={`/projects/${fourth.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onSelectProject(fourth.slug, e.currentTarget);
              }}
              className="order-1 block no-underline lg:order-2 lg:col-span-7"
            >
              <ProjectPreviewFrame project={fourth} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
