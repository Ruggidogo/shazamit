/**
 * Da 21st.dev: @ibrandify/scroll-timeline, adattato ai token Shazam.
 * Il filetto rosso si traccia mentre si scorre; ogni passo si accende quando la linea lo raggiunge.
 * Quadrati al posto dei pallini, niente pill, colori del logo. Con movimento ridotto è tutto acceso.
 */
import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { cn } from '@/lib/cn';

export type Step = { title: string; text: string };

export function ScrollTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const [p, setP] = useState(reduce ? 1 : 0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => !reduce && setP(v));

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-px bg-border-strong" />
      <motion.span
        aria-hidden="true"
        className="absolute left-3 top-0 h-full w-px origin-top bg-accent"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
      {steps.map((s, i) => {
        const on = p >= i / Math.max(1, steps.length - 1) - 0.04;
        return (
          <li key={s.title} className="relative grid grid-cols-1 gap-2 pb-12 pl-12 last:pb-0 md:grid-cols-12 md:gap-6">
            <span
              aria-hidden="true"
              className={cn(
                'absolute left-0 top-1 flex h-6 w-6 items-center justify-center border text-caption font-semibold tabular-nums transition-colors',
                on ? 'border-accent bg-accent text-on-accent' : 'border-border-strong bg-surface text-fg-muted',
              )}
            >
              {i + 1}
            </span>
            <h3 className={cn('text-h4 transition-colors md:col-span-5', on ? 'text-fg' : 'text-fg-muted')}>{s.title}</h3>
            <p className={cn('transition-colors md:col-span-7', on ? 'text-secondary' : 'text-fg-muted')}>{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
