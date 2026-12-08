import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { clients } from '@/data/site';
import { cn } from '@/lib/cn';

/**
 * Nastro di loghi a scorrimento continuo. Pattern "marquee" (21st.dev / magicui) rifatto in CSS puro:
 * si ferma al passaggio del mouse o al focus, ha un pulsante pausa (WCAG 2.2.2) e con movimento ridotto
 * diventa una griglia statica.
 */
export function Marquee() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-stretch" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name} className="flex w-48 shrink-0 items-center justify-center border-r border-border bg-surface px-6 py-6">
          <img src={c.src} alt={hidden ? '' : c.name} loading="lazy" className="h-10 w-auto max-w-full object-contain grayscale transition hover:grayscale-0" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="referenze-title" className="border-b border-border bg-surface">
      <div className="container-site flex items-center justify-between gap-4 py-4">
        <h2 id="referenze-title" className="font-sans text-caption font-semibold uppercase tracking-widest text-brand-blue">
          {clients.length} marchi italiani che ci autorizzano a citarli
        </h2>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 px-3 text-caption text-fg-muted transition-colors hover:text-fg"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            <span className="sr-only md:not-sr-only">{paused ? 'Riprendi' : 'Metti in pausa'}</span>
          </button>
        )}
      </div>
      {reduce ? (
        <ul className="grid grid-cols-2 border-t border-border md:grid-cols-4 lg:grid-cols-8">
          {clients.map((c) => (
            <li key={c.name} className="flex items-center justify-center border-b border-r border-border p-6">
              <img src={c.src} alt={c.name} loading="lazy" className="h-10 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      ) : (
        <div className={cn('marquee group flex overflow-hidden border-t border-border', paused && 'is-paused')}>
          <div className="marquee-track flex">
            {row(false)}
            {row(true)}
          </div>
        </div>
      )}
    </section>
  );
}
