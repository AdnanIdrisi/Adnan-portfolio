import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './Magnetic';

const HeroSculpture = lazy(() => import('./HeroSculpture'));

interface HeroProps {
  reducedMotion: boolean;
  onSelectProject: (slug: string, triggerEl?: HTMLElement | null) => void;
  onScrollToProjects: () => void;
}

function StaticGeometricFallback() {
  return (
    <svg
      viewBox="0 0 420 420"
      role="img"
      aria-label="System dependency graph illustration"
      className="h-full w-full max-w-[340px]"
    >
      <line x1="210" y1="210" x2="105" y2="120" stroke="#1A241E" strokeOpacity="0.28" strokeWidth="1.3" />
      <line x1="210" y1="210" x2="315" y2="120" stroke="#1A241E" strokeOpacity="0.28" strokeWidth="1.3" />
      <line x1="210" y1="210" x2="105" y2="300" stroke="#1A241E" strokeOpacity="0.28" strokeWidth="1.3" />
      <line x1="210" y1="210" x2="315" y2="300" stroke="#1A241E" strokeOpacity="0.28" strokeWidth="1.3" />
      <line x1="105" y1="120" x2="315" y2="120" stroke="#C24D2C" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
      <line x1="105" y1="300" x2="315" y2="300" stroke="#C24D2C" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="210" cy="210" r="14" fill="#1A241E" />
      <circle cx="210" cy="210" r="22" fill="none" stroke="#C24D2C" strokeWidth="1.4" />
      <circle cx="105" cy="120" r="9" fill="#C24D2C" />
      <circle cx="315" cy="120" r="9" fill="#C24D2C" />
      <circle cx="105" cy="300" r="9" fill="#C24D2C" />
      <circle cx="315" cy="300" r="9" fill="#C24D2C" />
    </svg>
  );
}

export function Hero({ reducedMotion, onSelectProject, onScrollToProjects }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setUse3D(false);
      return;
    }
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    setUse3D(isDesktop);
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20 lg:py-24"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Identity, positioning, CTAs */}
        <div className="lg:col-span-7">
          <p className="hero-reveal font-mono-meta mb-5 flex items-center gap-2.5 text-[var(--text-secondary)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.positioning}</span>
          </p>

          <h1
            id="hero-heading"
            className="hero-reveal font-display text-[length:var(--text-display)] leading-[0.98] tracking-[-0.025em] text-[var(--text-primary)]"
          >
            {PROFILE.headline}
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.heroIntro}
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <Magnetic disabled={reducedMotion}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToProjects();
                }}
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--text-primary)] px-5 py-3 text-sm font-medium text-[var(--bg-primary)] no-underline transition-colors duration-200 hover:bg-[var(--accent)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic disabled={reducedMotion}>
              <a
                href={PROFILE.resumePath}
                download="Adnan_Idrisi_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors duration-200 hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </Magnetic>
          </div>

          <div className="hero-reveal mt-8 flex items-center gap-6 border-t border-[var(--border-subtle)] pt-5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Abstract 3D composition (no portrait, floating directly on canvas) */}
        <div className="hero-reveal lg:col-span-5">
          <div className="relative flex aspect-square max-h-[480px] w-full items-center justify-center">
            {use3D ? (
              <Suspense fallback={<StaticGeometricFallback />}>
                <HeroSculpture
                  onSelectProject={onSelectProject}
                  onFallback={() => setUse3D(false)}
                />
              </Suspense>
            ) : (
              <StaticGeometricFallback />
            )}

            <span className="font-mono-meta pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10.5px] text-[var(--text-secondary)]">
              {use3D ? 'Project Graph · Drag or click node' : 'Systems · Architecture'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
