import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/projects';

export function FooterContact() {
  const socials = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
    { label: 'X', href: PROFILE.links.x },
  ];

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta text-[var(--ink-tertiary)]">Contact</p>
            <h2 className="font-display mt-2 text-[length:var(--text-h2)] leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
              Open to full-stack engineering roles &amp; collaborations.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline text-base font-medium text-[var(--ink-primary)]"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Adnan_Idrisi_Resume.pdf"
              className="link-underline font-mono-meta text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--ink-tertiary)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <ul className="flex flex-wrap items-center gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
