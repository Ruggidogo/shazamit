import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { solutions } from '@/data/solutions';
import { cn } from '@/lib/cn';
import { SectionHeading } from '../ui/SectionHeading';
import { Spotlight } from '../ui/spotlight';
import { TextLink } from '../ui/TextLink';
import { SolutionIllustration } from '../illustrations/SolutionIllustration';

/**
 * Soluzioni come schede che si allargano (21st.dev @vaib215/expanding-cards), sul blu notte.
 * Su desktop le colonne si allargano al passaggio del mouse o con il tab; su telefono le righe.
 * Al posto delle foto: le illustrazioni di ogni soluzione. Nessuna sfumatura sopra le immagini.
 */
export function SolutionsExpand() {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const check = () => setDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const tracks = solutions.map((_, i) => (i === active ? '6fr' : '1fr')).join(' ');
  const grid: CSSProperties = desktop
    ? { gridTemplateColumns: tracks, gridTemplateRows: '1fr', transition: 'grid-template-columns 500ms ease-out' }
    : { gridTemplateRows: tracks, gridTemplateColumns: '1fr', transition: 'grid-template-rows 500ms ease-out' };

  return (
    <section id="soluzioni" aria-labelledby="soluzioni-title" className="on-ink section-y bg-ink">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="soluzioni-title"
            index="03"
            onInk
            eyebrow="Come lo facciamo"
            title="Ogni documento, dal dato alla stampa."
            intro="Software internazionali selezionati e portati in Italia in esclusiva, poi adattati ai vostri processi. Passate sopra le schede per aprirle."
          />
          <TextLink to="/soluzioni" onInk>
            Tutte le soluzioni
          </TextLink>
        </div>

        <ul className="mt-12 grid h-screen-80 gap-2 lg:mt-16 lg:h-solutions" style={grid}>
          {solutions.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.slug}
                className={cn(
                  'group relative isolate min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-lg border transition-colors',
                  on ? 'shine-border border-transparent bg-ink-hover' : 'border-border-on-ink bg-ink hover:bg-ink-hover',
                )}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <Spotlight size={360} />
                {/* Etichetta verticale delle schede chiuse (desktop) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-6 left-1/2 hidden origin-center -translate-x-1/2 whitespace-nowrap transition-opacity lg:block',
                    on ? 'opacity-0' : 'opacity-100',
                  )}
                >
                  <span className="vertical-text eyebrow text-on-ink-subtle">
                    {s.number} · {s.short}
                  </span>
                </span>
                {/* Etichetta delle schede chiuse (telefono) */}
                <span aria-hidden="true" className={cn('absolute left-4 top-3 eyebrow text-on-ink-subtle lg:hidden', on && 'opacity-0')}>
                  {s.number} · {s.short}
                </span>

                <article
                  className={cn(
                    'absolute inset-0 grid grid-cols-1 gap-6 p-6 transition-opacity duration-200 lg:grid-cols-2 lg:gap-12 lg:p-12',
                    on ? 'opacity-100 delay-200' : 'pointer-events-none opacity-0',
                  )}
                  aria-hidden={!on}
                >
                  <div className="flex min-w-0 flex-col justify-end">
                    <p className="eyebrow text-accent-on-ink">
                      {s.number} · {s.short}
                    </p>
                    <h3 className="mt-4 text-h3 text-on-ink">{s.title}</h3>
                    <p className="mt-4 hidden text-body-lg text-on-ink-subtle md:block">{s.tagline}</p>
                    <Link
                      to={`/soluzioni/${s.slug}`}
                      tabIndex={on ? 0 : -1}
                      onFocus={() => setActive(i)}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-accent-on-ink underline-offset-4 hover:underline"
                    >
                      Scopri la soluzione <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="hidden min-w-0 items-center justify-center lg:flex">
                    <SolutionIllustration slug={s.slug} />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
