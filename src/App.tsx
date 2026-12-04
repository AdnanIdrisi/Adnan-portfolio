import { useCallback, useEffect, useRef, useState } from 'react';
import { FooterContact } from './components/FooterContact';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProjectDetail } from './components/ProjectDetail';
import { SelectedWork } from './components/SelectedWork';
import { PROJECTS } from './data/projects';
import { useLenisGsap } from './hooks/useLenisGsap';
import { useReducedMotion } from './hooks/useReducedMotion';

function getSlugFromLocation(): string | null {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromLocation());
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useLenisGsap(!reducedMotion);

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(getSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProject = useCallback((slug: string, triggerEl?: HTMLElement | null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    window.history.pushState({ slug }, '', `/work/${slug}`);
    setActiveSlug(slug);
  }, []);

  const navigateProject = useCallback((slug: string) => {
    window.history.pushState({ slug }, '', `/work/${slug}`);
    setActiveSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    window.history.pushState({}, '', '/');
    setActiveSlug(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const activeProject = activeSlug ? PROJECTS.find((p) => p.slug === activeSlug) ?? null : null;

  return (
    <div className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg-paper)]"
      >
        Skip to content
      </a>

      <Nav onNavigateHome={closeProject} isDetailView={Boolean(activeProject)} />

      <main id="main-content">
        {activeProject ? (
          <ProjectDetail
            project={activeProject}
            onClose={closeProject}
            onNavigateProject={navigateProject}
            reducedMotion={reducedMotion}
          />
        ) : (
          <>
            <Hero reducedMotion={reducedMotion} />
            <SelectedWork onSelectProject={openProject} reducedMotion={reducedMotion} />
          </>
        )}
      </main>

      <FooterContact />
    </div>
  );
}

export default App;
