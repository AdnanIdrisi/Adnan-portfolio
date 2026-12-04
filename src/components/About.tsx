import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  reducedMotion: boolean;
}

export function About({ reducedMotion }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.about-reveal', {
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="container-editorial grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="about-reveal lg:col-span-4">
          <p className="font-mono-meta text-[var(--accent)]">01 · About</p>
          <h2
            id="about-heading"
            className="font-display mt-3 text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
          >
            Engineering with architectural clarity.
          </h2>
        </div>

        <div className="about-reveal space-y-6 lg:col-span-8 lg:pl-6">
          <p className="text-xl leading-relaxed text-[var(--text-primary)] sm:text-2xl sm:leading-snug">
            {PROFILE.aboutLead}
          </p>
          <p className="max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.aboutBody}
          </p>
        </div>
      </div>
    </section>
  );
}
