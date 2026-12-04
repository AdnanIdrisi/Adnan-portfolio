import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';

const HeroField = lazy(() => import('./HeroField'));

interface HeroProps {
  reducedMotion: boolean;
}

export function Hero({ reducedMotion }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnable3D(false);
      return;
    }
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    setEnable3D(isDesktop);
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform',
      }).from(
        '.hero-portrait-frame',
        {
          y: 20,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform',
        },
        '-=0.48',
      );
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle hairline architectural grid fallback (always present, behind 3D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 65% 40%, black 20%, transparent 80%)',
        }}
      />

      {enable3D && (
        <Suspense fallback={null}>
          <HeroField />
        </Suspense>
      )}

      <div className="container-editorial relative z-10 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <div className="lg:col-span-7 xl:col-span-8">
          <p className="hero-stagger font-mono-meta mb-6 flex items-center gap-2.5 text-[var(--ink-secondary)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{PROFILE.role} · {PROFILE.locationNote}</span>
          </p>

          <h1
            id="hero-heading"
            className="hero-stagger font-display text-[length:var(--text-display)] leading-[0.98] tracking-[-0.025em] text-[var(--ink-primary)]"
          >
            {PROFILE.headline}
          </h1>

          <p className="hero-stagger mt-7 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.bio}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--ink-primary)] px-5 py-3 text-sm font-medium text-[var(--bg-paper)] no-underline transition-colors duration-200 hover:bg-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email me</span>
            </a>

            <a
              href={PROFILE.resumePath}
              download="Adnan_Idrisi_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] no-underline transition-colors duration-200 hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <a
              href="#work"
              className="link-underline ml-1 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <span>Selected work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Compact stack strip inside hero */}
          <div className="hero-stagger mt-12 border-t border-[var(--border-hairline)] pt-5">
            <p className="font-mono-meta mb-2.5 text-[var(--ink-tertiary)]">Core Stack</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[var(--ink-secondary)]">
              {PROFILE.compactStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right portrait column */}
        <div className="lg:col-span-5 xl:col-span-4">
          <figure className="hero-portrait-frame relative mx-auto max-w-[360px] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.photoAlt}
                width={360}
                height={450}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top contrast-[1.03] grayscale-[10%]"
              />
              <div className="paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />
            </div>
            <figcaption className="font-mono-meta mt-3 flex items-center justify-between text-[var(--ink-tertiary)]">
              <span>{PROFILE.name}</span>
              <span>400+ LeetCode</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
