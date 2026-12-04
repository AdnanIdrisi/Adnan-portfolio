import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="container-editorial grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-meta text-[var(--accent)]">05 · Contact</p>
          <h2
            id="contact-heading"
            className="font-display mt-3 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
          >
            Available for full-stack roles and engineering collaborations.
          </h2>
          <p className="mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
            If you are hiring for a full-stack or backend-leaning product role—or want to talk about
            developer tooling and AI systems—reach out directly by email.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] no-underline transition-colors duration-200 hover:bg-[var(--accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </a>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-mono-meta text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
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
              href={PROFILE.resumePath}
              download="Adnan_Idrisi_Resume.pdf"
              className="link-underline font-mono-meta text-[var(--text-primary)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
