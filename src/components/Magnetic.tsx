import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
  disabled?: boolean;
}

export function Magnetic({
  children,
  strength = 0.28,
  className = '',
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (disabled || !ref.current) return;
      quickX.current = gsap.quickTo(ref.current, 'x', { duration: 0.35, ease: 'power3.out' });
      quickY.current = gsap.quickTo(ref.current, 'y', { duration: 0.35, ease: 'power3.out' });
    },
    { scope: ref, dependencies: [disabled] },
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    quickX.current?.(dx);
    quickY.current?.(dy);
  };

  const onLeave = () => {
    if (disabled) return;
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
