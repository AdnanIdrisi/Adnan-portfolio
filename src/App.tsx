import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProjectDetail } from './components/ProjectDetail';
import { SelectedProjects } from './components/SelectedProjects';
import { Skills } from './components/Skills';
import { PROJECTS } from './data/projects';
import { useLenisGsap } from './hooks/useLenisGsap';
import { useReducedMotion } from './hooks/useReducedMotion';

const AmbientBackground = lazy(() => import('./components/AmbientBackground'));

function getSlugFromLocation(): string | null {
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromLocation());
  const [showAmbientBg, setShowAmbientBg] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const { scrollToSection } = useLenisGsap(!reducedMotion);

  useGSAP(
    () => {
      if (reducedMotion || !mainRef.current) return;
      gsap.fromTo(
        mainRef.current,
        { opacity: 0.2, y: 10 },
        { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform' },
      );
    },
    { dependencies: [activeSlug, reducedMotion] },
  );

  useEffect(() => {
    if (reducedMotion) {
      setShowAmbientBg(false);
      return;
    }
    setShowAmbientBg(window.matchMedia('(min-width: 768px)').matches);
  }, [reducedMotion]);

  const activeProject = activeSlug ? PROJECTS.find((p) => p.slug === activeSlug) ?? null : null;

  // Dynamic per-route SEO title & description
  useEffect(() => {
    const descEl = document.querySelector('meta[name="description"]');
    if (activeProject) {
      document.title = `${activeProject.title} — Adnan Idrisi`;
      descEl?.setAttribute('content', activeProject.summary);
    } else {
      document.title = 'Adnan Idrisi — Full Stack Developer & Software Engineer';
      descEl?.setAttribute(
        'content',
        'Personal portfolio of Mohammad Adnan Idrisi — Full Stack Developer building AI coding agents, AST-powered code intelligence, and scalable backend systems.',
      );
    }
  }, [activeProject]);

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(getSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProject = useCallback((slug: string, triggerEl?: HTMLElement | null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    window.history.pushState({ slug }, '', `/projects/${slug}`);
    setActiveSlug(slug);
  }, []);

  const navigateProject = useCallback((slug: string) => {
    window.history.pushState({ slug }, '', `/projects/${slug}`);
    setActiveSlug(slug);
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const targetUrl = sectionId ? `/#${sectionId}` : '/';
      window.history.pushState({}, '', targetUrl);
      setActiveSlug(null);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (sectionId) {
            scrollToSection(sectionId);
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
            lastTriggerRef.current?.focus({ preventScroll: true });
          }
        });
      });
    },
    [scrollToSection],
  );

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {showAmbientBg && (
        <Suspense fallback={null}>
          <AmbientBackground />
        </Suspense>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--text-primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg-primary)]"
      >
        Skip to content
      </a>

      <div className="relative z-10">
        <Nav
          isDetailView={Boolean(activeProject)}
          onNavigateHome={navigateHome}
          onScrollToSection={scrollToSection}
        />

        <main id="main-content" ref={mainRef}>
          {activeProject ? (
            <ProjectDetail
              project={activeProject}
              onReturnToProjects={() => navigateHome('projects')}
              onNavigateProject={navigateProject}
              reducedMotion={reducedMotion}
            />
          ) : (
            <>
              <Hero
                reducedMotion={reducedMotion}
                onSelectProject={openProject}
                onScrollToProjects={() => scrollToSection('projects')}
              />
              <About reducedMotion={reducedMotion} />
              <SelectedProjects onSelectProject={openProject} reducedMotion={reducedMotion} />
              <Skills />
              <Experience reducedMotion={reducedMotion} />
              <Contact />
            </>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
