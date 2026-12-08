import { useRef, useState } from 'react';
import { motion, type MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ChapterMark } from '../ui/ChapterMark';

/**
 * Storia a scorrimento (pattern sticky-scroll + number-ticker, 21st.dev / aceternity e magicui):
 * mentre si scorre, a sinistra l'orologio va da 0 a 30 minuti e la pila di pagine sale a 1.000;
 * a destra i tre passaggi reali del caso ASWO. Con movimento ridotto mostra direttamente il risultato.
 */
const STEPS = [
  {
    k: '01',
    title: 'Prima: 1.000 pagine impaginate a mano',
    text: 'Oltre 30.000 articoli, mille immagini, riferimenti incrociati su più di 50 pagine. Ogni aggiornamento di assortimento voleva dire settimane in PageMaker.',
  },
  {
    k: '02',
    title: 'Il collegamento: i dati arrivano dal gestionale',
    text: 'Abbiamo collegato Leaflet al database alimentato dall’AS/400. Il marketing lavora sui contenuti, senza scrivere una riga di codice.',
  },
  {
    k: '03',
    title: 'Oggi: tutto il catalogo in mezz’ora',
    text: 'Una sola persona rigenera l’intero catalogo e produce i PDF per la tipografia e per il web.',
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] });
  const [pages, setPages] = useState(reduce ? 1000 : 0);
  const [minutes, setMinutes] = useState(reduce ? 30 : 0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce) return;
    const p = Math.min(1, Math.max(0, v));
    setPages(Math.round(p * 1000));
    setMinutes(Math.round(p * 30));
  });
  const sweep = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const stack = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const dash = useTransform(sweep, (d) => 360 - d * 2);

  return (
    <section aria-labelledby="storia-title" className="on-ink bg-ink">
      <div ref={ref} className="container-site section-y grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ChapterMark n="03" label="Un caso reale" onInk className="mb-10" />
            <p className="eyebrow text-accent-on-ink">ASWO, ricambi in tutta Europa</p>
            <h2 id="storia-title" className="mt-4 text-h1 text-on-ink">
              1.000 pagine in 30 minuti.
            </h2>
            <div className="mt-10 flex items-end gap-8" aria-hidden="true">
              {/* orologio */}
              <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0">
                <circle cx="60" cy="60" r="54" className="fill-none stroke-border-on-ink" strokeWidth="2" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  className="fill-none stroke-accent-on-ink"
                  strokeWidth="6"
                  pathLength={360}
                  strokeDasharray="360"
                  style={{ strokeDashoffset: dash, rotate: -90, transformOrigin: '60px 60px' }}
                />
                <text x="60" y="68" textAnchor="middle" className="fill-on-ink font-display text-h4">
                  {minutes}′
                </text>
              </svg>
              {/* pila di pagine */}
              <div className="relative h-28 w-24">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Sheet key={i} i={i} stack={stack} />
                ))}
              </div>
            </div>
            <p className="mt-6 font-display text-h2 tabular-nums text-on-ink" aria-hidden="true">
              {pages.toLocaleString('it-IT')} <span className="text-h4 text-on-ink-subtle">pagine</span>
            </p>
            <p className="sr-only">Risultato: 1.000 pagine generate in 30 minuti.</p>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {STEPS.map((s) => (
            <li key={s.k} className="flex min-h-0 flex-col justify-center border-t border-border-on-ink py-12 lg:min-h-screen-60">
              <span className="font-display text-h3 italic text-accent-on-ink">{s.k}</span>
              <h3 className="mt-4 text-h3 text-on-ink">{s.title}</h3>
              <p className="mt-4 max-w-prose text-body-lg text-on-ink-subtle">{s.text}</p>
            </li>
          ))}
          <li className="border-t border-border-on-ink pt-8">
            <Link
              to="/case-study/aswo"
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2 font-medium text-accent-on-ink underline-offset-4 hover:underline"
            >
              Leggi il caso completo
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Sheet({ i, stack }: { i: number; stack: MotionValue<number> }) {
  const opacity = useTransform(stack, [i / 8, (i + 1) / 8], [0, 1]);
  const bottom = i * 12;
  return <motion.div className="absolute inset-x-0 h-4 border border-ink bg-surface" style={{ bottom, opacity }} />;
}
