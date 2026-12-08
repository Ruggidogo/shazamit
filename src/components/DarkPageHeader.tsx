import type { ReactNode } from 'react';
import { AnimatedGridPattern } from './ui/AnimatedGridPattern';
import { Reveal } from './ui/Reveal';
import { TextScramble } from './ui/text-scramble';

/**
 * Testata di tutte le pagine interne (v5 high tech): blu notte con alone dei colori del logo,
 * griglia animata, occhiello che si decifra e cursore che lampeggia dopo il titolo.
 * Il testo vero è sempre nell'HTML statico (SEO); un solo h1 per pagina.
 */
export function DarkPageHeader({ eyebrow, title, intro, children, aside }: { eyebrow: ReactNode; title: ReactNode; intro?: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0" />
      <AnimatedGridPattern />
      <div className="container-site relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <Reveal className={aside ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <div className="eyebrow flex items-center gap-3 text-accent-on-ink">
            <span className="chip-pulse h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {typeof eyebrow === 'string' ? <TextScramble>{eyebrow}</TextScramble> : eyebrow}
          </div>
          <h1 className="caret mt-4 text-h1 text-on-ink">{title}</h1>
          {intro && <p className="mt-6 max-w-prose text-lead text-on-ink-subtle">{intro}</p>}
          {children}
        </Reveal>
        {aside && <Reveal className="lg:col-span-5 lg:col-start-8">{aside}</Reveal>}
      </div>
    </section>
  );
}
