import { SKILL_GROUPS } from '../data/profile';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono-meta text-[var(--accent)]">03 · Capabilities</p>
          <h2
            id="skills-heading"
            className="font-display mt-3 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
          >
            Technical stack.
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
            Technologies used across production web apps, distributed APIs, and AI developer tools.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:col-span-8 lg:border-t-0">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-3 py-5 first:pt-0 sm:grid-cols-12 sm:items-baseline"
            >
              <h3 className="font-mono-meta text-[var(--text-primary)] sm:col-span-4">
                {group.category}
              </h3>
              <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)] sm:col-span-8">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
