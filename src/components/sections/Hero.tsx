import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { company } from '@/data/site';
import { cn } from '@/lib/cn';
import { ButtonLink } from '../ui/Button';
import { Chair, Flash, type Finish } from './LiveDocument';

/**
 * Prima schermata: promessa chiara a sinistra, a destra il meccanismo reale in piccolo
 * (riga del gestionale → pagina di catalogo). Nessun effetto decorativo: il movimento
 * mostra solo il dato che cambia e la pagina che si aggiorna.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-border bg-surface">
      <div className="container-site grid grid-cols-1 gap-12 pb-16 pt-12 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-caption font-semibold uppercase tracking-widest text-brand-blue">
            <span className="flex" aria-hidden="true">
              <span className="h-3 w-3 bg-accent" />
              <span className="h-3 w-3 bg-brand-blue" />
            </span>
            Automazione documentale · Forlì, dal {company.since}
          </p>
          <h1 id="hero-title" className="mt-8 text-h1 text-fg">
            Il dato cambia, il documento si aggiorna da solo.
          </h1>
          <p className="mt-6 max-w-prose text-lead text-secondary">
            Cataloghi e listini per l’arredo, estratti conto e comunicazioni per banche e assicurazioni: li generiamo dai dati del vostro gestionale. Il software resta nei vostri server e risponde sempre la stessa persona, in italiano.
          </p>
          <div className="mt-10 flex flex-col gap-4 md:flex-row">
            <ButtonLink to="/contatti?richiesta=demo">Prenota 30 minuti</ButtonLink>
            <ButtonLink to="#prova" variant="secondary">
              Provatelo qui sotto
            </ButtonLink>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-3 border-t border-border pt-6 text-body text-secondary md:grid-cols-3">
            {['Installato nei vostri server', 'Clienti con noi dal 1999', 'Assistenza diretta, in italiano'].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-blue" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

const ROWS: { code: string; name: string; finish: Finish; finishLabel: string; price: number }[] = [
  { code: 'ARC-01', name: 'Sedia Arco', finish: 'rovere', finishLabel: 'Rovere naturale', price: 420 },
  { code: 'ARC-01', name: 'Sedia Arco', finish: 'noce', finishLabel: 'Noce canaletto', price: 465 },
  { code: 'ARC-01', name: 'Sedia Arco', finish: 'antracite', finishLabel: 'Antracite', price: 440 },
];
const eur = (v: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

/** Riga del gestionale che cambia ogni 3,5 secondi; la pagina di catalogo si aggiorna di conseguenza. Decorativo. */
function HeroVisual() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % ROWS.length), 3500);
    return () => clearInterval(t);
  }, [reduce]);
  const r = ROWS[i];

  return (
    <div aria-hidden="true" className="flex flex-col">
      {/* gestionale */}
      <div className="border border-ink bg-surface">
        <div className="flex items-center justify-between bg-ink px-4 py-2 text-caption text-on-ink">
          <span>Gestionale · Anagrafica articoli</span>
          <span className="text-on-ink-muted">AS/400</span>
        </div>
        <table className="w-full text-left text-caption">
          <thead className="text-fg-muted">
            <tr className="border-b border-border">
              <th className="px-4 py-2 font-medium">Codice</th>
              <th className="px-4 py-2 font-medium">Articolo</th>
              <th className="px-4 py-2 font-medium">Finitura</th>
              <th className="px-4 py-2 text-right font-medium">Listino</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-canvas text-fg">
              <td className="px-4 py-3 tabular-nums">{r.code}</td>
              <td className="px-4 py-3">{r.name}</td>
              <td className="px-4 py-3">
                <Flash k={`f${i}`} as="span" className="inline-block">{r.finishLabel}</Flash>
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums">
                <Flash k={`p${i}`} as="span" className="inline-block">{eur(r.price)}</Flash>
              </td>
            </tr>
            <tr className="text-fg-muted">
              <td className="px-4 py-3 tabular-nums">TAV-12</td>
              <td className="px-4 py-3">Tavolo Piano</td>
              <td className="px-4 py-3">Rovere naturale</td>
              <td className="px-4 py-3 text-right tabular-nums">{eur(1280)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* collegamento */}
      <div className="flex items-center gap-3 py-4 pl-8 text-caption text-brand-blue">
        <span className="block h-8 border-l border-dashed border-brand-blue" />
        Leaflet aggiorna la pagina, nessuno la reimpagina
      </div>

      {/* pagina di catalogo */}
      <div className="grid grid-cols-5 border border-ink bg-surface">
        <div className={cn('col-span-2 flex items-center justify-center bg-canvas p-4')}>
          <Chair finish={r.finish} />
        </div>
        <div className="col-span-3 flex flex-col p-6">
          <p className="text-caption text-fg-muted">Collezione 2027 · pag. 42</p>
          <p className="mt-2 font-display text-h3 text-fg">{r.name}</p>
          <Flash k={`pf${i}`} className="mt-1 text-body italic text-secondary">{r.finishLabel}</Flash>
          <div className="mt-auto flex items-end justify-between border-t border-border pt-4">
            <span className="text-caption text-fg-muted">Prezzo al pubblico</span>
            <Flash k={`pp${i}`} as="span" className="font-display text-h3 tabular-nums text-accent">{eur(r.price)}</Flash>
          </div>
        </div>
      </div>
    </div>
  );
}
