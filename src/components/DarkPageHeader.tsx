import type { ReactNode } from 'react';
import { Reveal } from './ui/Reveal';

/**
 * Testata di tutte le pagine interne: fascia blu notte arrotondata, come le fasce della home.
 * Il testo vero è sempre nell'HTML statico (SEO); un solo h1 per pagina.
 */
export function DarkPageHeader({ eyebrow, title, intro, children, aside }: { eyebrow: ReactNode; title: ReactNode; intro?: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="page-hero relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
      <div className="container-site relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <Reveal className={aside ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <div className="eyebrow text-accent-on-ink">{eyebrow}</div>
          <h1 className="mt-4 text-h1 text-on-ink">{title}</h1>
          {intro && <p className="mt-6 max-w-prose text-lead text-on-ink-subtle">{intro}</p>}
          {children}
        </Reveal>
        {aside && <Reveal className="page-stage on-ink lg:col-span-5 lg:col-start-8">{aside}</Reveal>}
      </div>
    </section>
  );
}
