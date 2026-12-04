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

function ProjectPreviewFrame({ project }: { project: ProjectItem }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-all duration-300 group-hover:border-[var(--text-primary)]/40 group-hover:bg-[var(--bg-elevated)]">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono-meta text-[var(--accent)]">{project.index} / 04</span>
        <span className="font-mono-meta text-[var(--text-secondary)]">{project.year}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
        <ImageIcon
          className="mb-3 h-6 w-6 text-[var(--text-secondary)]/80 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        />
        <p className="font-display text-3xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
          {project.title}
        </p>
        <p className="font-mono-meta mt-2 text-[11px] text-[var(--text-secondary)]">
          Screenshot / Video Placeholder · 16:10
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
        <span className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
          {project.tagline}
        </span>
        <span className="font-mono-meta text-[11px] text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-0.5">
          View Case Study →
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

        <h3 className="font-display mt-3 text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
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

        <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-6 border-l-2 border-[var(--accent)] pl-4">
          <p className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
            Technical Highlight
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
            {project.technicalHighlight}
          </p>
        </div>

        <p className="mt-5 font-mono-meta text-[11px] leading-relaxed text-[var(--text-secondary)]">
          {project.stack.slice(0, 4).join(' · ')}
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

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.utils.toArray<HTMLElement>('.project-row').forEach((row) => {
        gsap.from(row, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true,
          },
        });

        const preview = row.querySelector<HTMLElement>('.project-preview-parallax');
        if (preview) {
          gsap.fromTo(
            preview,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        }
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

        <div className="divide-y divide-[var(--border-subtle)]">
          {PROJECTS.map((project, idx) => {
            const previewRight = idx % 2 === 1;

            return (
              <article
                key={project.slug}
                className="project-row group grid grid-cols-1 items-center gap-8 py-12 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-14 lg:py-16"
              >
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    onSelectProject(project.slug, e.currentTarget);
                  }}
                  className={`project-preview-parallax order-1 block no-underline lg:col-span-7 ${
                    previewRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectPreviewFrame project={project} />
                </a>

                <div
                  className={`order-2 lg:col-span-5 ${
                    previewRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ProjectMetaBlock project={project} onSelectProject={onSelectProject} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
