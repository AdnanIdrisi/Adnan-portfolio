import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS, EXPERIENCE_TIMELINE } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceProps {
  reducedMotion: boolean;
}

export function Experience({ reducedMotion }: ExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.exp-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="mb-14 border-b border-[var(--border-subtle)] pb-6">
          <p className="font-mono-meta text-[var(--accent)]">04 · Experience &amp; Recognition</p>
          <h2
            id="experience-heading"
            className="font-display mt-2 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
          >
            Education, training &amp; milestones.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Timeline column */}
          <div className="lg:col-span-7">
            <h3 className="font-mono-meta mb-6 text-[var(--text-secondary)]">Timeline</h3>
            <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {EXPERIENCE_TIMELINE.map((entry) => (
                <li key={entry.title} className="exp-reveal py-6">
                  <p className="font-mono-meta text-[var(--accent)]">{entry.period}</p>
                  <h4 className="font-display mt-1.5 text-2xl text-[var(--text-primary)]">
                    {entry.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {entry.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Achievements column */}
          <div className="lg:col-span-5">
            <h3 className="font-mono-meta mb-6 text-[var(--text-secondary)]">Achievements</h3>
            <ul className="space-y-6">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item.title}
                  className="exp-reveal rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-6"
                >
                  <p className="font-mono-meta text-[var(--accent)]">{item.label}</p>
                  <h4 className="font-display mt-2 text-2xl text-[var(--text-primary)]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
