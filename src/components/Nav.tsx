import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavProps {
  isDetailView: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export function Nav({ isDetailView, onNavigateHome, onScrollToSection }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [isDetailView]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isDetailView) {
      onNavigateHome(sectionId);
    } else {
      window.history.replaceState(null, '', `/#${sectionId}`);
      onScrollToSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/92 backdrop-blur-sm">
      <nav aria-label="Primary" className="container-editorial flex h-16 items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            setMobileOpen(false);
            if (isDetailView) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="font-display text-2xl tracking-tight text-[var(--text-primary)] no-underline"
        >
          {PROFILE.wordmark}
          <span className="text-[var(--accent)]">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="link-underline text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}

          <a
            href={PROFILE.resumePath}
            download="Adnan_Idrisi_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-secondary)]/60 px-3.5 py-1.5 font-mono-meta text-[var(--text-primary)] no-underline transition-colors duration-200 hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-transparent text-[var(--text-primary)] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive mobile navigation */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="block py-1 text-base font-medium text-[var(--text-primary)] no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-t border-[var(--border-subtle)] pt-4">
              <a
                href={PROFILE.resumePath}
                download="Adnan_Idrisi_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 font-mono-meta text-[var(--accent)] no-underline"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[var(--accent)] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
