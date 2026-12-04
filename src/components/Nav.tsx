import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/projects';

interface NavProps {
  onNavigateHome: () => void;
  isDetailView: boolean;
}

export function Nav({ onNavigateHome, isDetailView }: NavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)]/90 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="container-editorial flex h-16 items-center justify-between"
      >
        <a
          href="/"
          onClick={(e) => {
            if (isDetailView) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="font-display text-xl tracking-tight text-[var(--ink-primary)] no-underline"
        >
          {PROFILE.shortName}
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <a
            href="#work"
            onClick={(e) => {
              if (isDetailView) {
                e.preventDefault();
                onNavigateHome();
                requestAnimationFrame(() => {
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                });
              }
            }}
            className="link-underline text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              if (isDetailView) {
                e.preventDefault();
                onNavigateHome();
                requestAnimationFrame(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                });
              }
            }}
            className="link-underline text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Contact
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-mono-meta inline-flex items-center gap-1 text-[var(--ink-primary)]"
          >
            <span>CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
