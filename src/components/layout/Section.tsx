import { useRef, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

interface SectionProps {
  /** Anchor target and the id the nav rail observes. */
  id: string;
  /** Accessible name for the section landmark. */
  label: string;
  /** Optional editorial index shown in the section's top-right corner, e.g. "01". */
  number?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, label, number, children, className = '' }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);

  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      tabIndex={-1}
      className={`reveal scroll-mt-24 outline-none lg:scroll-mt-4 ${visible ? 'is-visible' : ''}`}
    >
      <div className={`relative px-1 py-16 sm:py-20 lg:py-24 ${className}`}>
        {number && (
          <span
            aria-hidden="true"
            className="absolute right-2 top-16 text-xs tabular-nums tracking-[0.18em] text-muted/70 lg:top-24"
          >
            ({number})
          </span>
        )}
        {children}
      </div>
    </section>
  );
}
