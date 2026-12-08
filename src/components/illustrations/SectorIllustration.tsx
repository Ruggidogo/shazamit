import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import type { SectorSlug } from '@/data/sectors';
import { AMBIENT, EASE } from '@/lib/motion';

/**
 * Illustrazioni dei settori: un "oggetto" del mondo del cliente che si aggiorna da solo.
 * Arredo: doppia pagina di catalogo, il listino cambia lingua e prezzo senza che nessuno lo tocchi.
 * Finanza: un estratto conto che si compone dentro il perimetro dei vostri server.
 * Decorative (aria-hidden); con reduced-motion si vede lo stato finale.
 */
export function SectorIllustration({ slug }: { slug: SectorSlug }) {
  return slug === 'arredo-design' ? <CatalogSpread /> : <StatementInHouse />;
}

const LANGS = [
  { code: 'IT', item: 'Sedia Linea', finish: 'Rovere naturale', price: '€ 420' },
  { code: 'EN', item: 'Linea chair', finish: 'Natural oak', price: '€ 440' },
  { code: 'DE', item: 'Stuhl Linea', finish: 'Eiche natur', price: '€ 445' },
  { code: 'FR', item: 'Chaise Linea', finish: 'Chêne naturel', price: '€ 445' },
];

function useCycle(length: number, play: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % length), AMBIENT * 1000);
    return () => window.clearInterval(id);
  }, [length, play]);
  return i;
}

function CatalogSpread() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const i = useCycle(LANGS.length, inView && !reduce);
  const l = LANGS[i];
  const swatches = ['fill-muted', 'fill-secondary', 'fill-ink-hover', 'fill-border-strong'];

  return (
    <div ref={ref} aria-hidden="true" className="relative w-full rounded-md border border-border-on-ink bg-ink-hover p-6 md:p-8">
      {/* linguette lingua */}
      <div className="mb-4 flex gap-2">
        {LANGS.map((x, k) => (
          <span
            key={x.code}
            className={
              k === i
                ? 'rounded-sm bg-accent-on-ink px-3 py-1 text-caption text-ink-on-accent transition-colors'
                : 'rounded-sm border border-border-on-ink px-3 py-1 text-caption text-on-ink-muted transition-colors'
            }
          >
            {x.code}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 400 260" className="h-auto w-full">
        {/* pagina sinistra: la foto del prodotto */}
        <rect x="0" y="0" width="198" height="260" className="fill-surface" />
        <rect x="16" y="16" width="166" height="170" className="fill-muted" />
        {/* sedia stilizzata */}
        <rect x="70" y="50" width="12" height="80" className="fill-ink" />
        <rect x="70" y="112" width="62" height="10" className="fill-ink" />
        <rect x="70" y="122" width="6" height="46" className="fill-ink" />
        <rect x="126" y="122" width="6" height="46" className="fill-ink" />
        <rect x="16" y="168" width="166" height="18" className="fill-border" />
        <rect x="16" y="202" width="96" height="10" className="fill-ink" />
        <rect x="16" y="220" width="140" height="5" className="fill-border" />
        <rect x="16" y="232" width="120" height="5" className="fill-border" />
        {/* piega */}
        <rect x="198" y="0" width="4" height="260" className="fill-border-strong" />
        {/* pagina destra: tabella finiture e prezzi */}
        <rect x="202" y="0" width="198" height="260" className="fill-surface" />
        <rect x="218" y="18" width="60" height="5" className="fill-accent" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r} transform={`translate(218 ${44 + r * 44})`}>
            <rect width="26" height="26" className={swatches[r]} />
            <rect x="36" y="4" width="70" height="6" className="fill-ink" />
            <rect x="36" y="16" width="50" height="4" className="fill-border" />
            <rect x="0" y="36" width="166" height="1" className="fill-border" />
          </g>
        ))}
        {/* cella prezzo che si aggiorna */}
        <motion.rect
          key={`hl-${i}`}
          x="322"
          y="40"
          width="66"
          height="34"
          className="fill-accent"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: reduce ? 0.15 : [0, 0.22, 0] }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.text
          key={`p-${i}`}
          x="382"
          y="64"
          textAnchor="end"
          className="fill-fg font-display"
          fontSize="18"
          fontWeight="600"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {l.price}
        </motion.text>
      </svg>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border-on-ink pt-4">
        <motion.p key={`n-${i}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: EASE }} className="text-caption text-on-ink-subtle">
          {l.item} · {l.finish}
        </motion.p>
        <p className="text-caption text-accent-on-ink">Generato dai dati, non impaginato a mano</p>
      </div>
    </div>
  );
}

const ROWS = [
  { d: '02/12', t: 'Bonifico in entrata', v: '+ 2.450,00' },
  { d: '05/12', t: 'Addebito utenze', v: '− 186,40' },
  { d: '11/12', t: 'Cedola obbligazioni', v: '+ 312,75' },
  { d: '18/12', t: 'Premio polizza vita', v: '− 1.200,00' },
];

function StatementInHouse() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const play = inView && !reduce;
  const channels = ['Stampa', 'PDF', 'Email', 'Archivio'];
  const active = useCycle(channels.length, play);

  return (
    <div ref={ref} aria-hidden="true" className="relative w-full rounded-md border border-border-on-ink bg-ink-hover p-6 md:p-8">
      {/* perimetro dei server del cliente */}
      <div className="rounded-md border border-dashed border-accent-on-ink p-4 md:p-6">
        <p className="eyebrow text-accent-on-ink">I vostri server</p>
        <div className="mt-4 rounded-sm bg-surface p-4 md:p-6">
          <div className="flex items-baseline justify-between gap-4 border-b pb-3">
            <p className="font-display text-body font-semibold text-fg">Estratto conto</p>
            <p className="text-caption text-fg-muted">Dicembre</p>
          </div>
          <ul className="mt-2">
            {ROWS.map((r, k) => (
              <motion.li
                key={r.d}
                className="flex items-baseline justify-between gap-4 border-b py-2 text-caption"
                initial={false}
                animate={{ opacity: play ? [0.25, 1, 1, 0.25] : 1 }}
                transition={{ duration: AMBIENT * 2, times: [0, 0.15, 0.9, 1], repeat: Infinity, delay: k * 0.25, ease: 'easeInOut' }}
              >
                <span className="text-fg-muted">{r.d}</span>
                <span className="flex-1 text-secondary">{r.t}</span>
                <span className="font-medium text-fg">{r.v}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {channels.map((c, k) => (
          <span
            key={c}
            className={
              k === active
                ? 'rounded-sm bg-accent-on-ink px-2 py-2 text-center text-caption text-ink-on-accent transition-colors'
                : 'rounded-sm border border-border-on-ink px-2 py-2 text-center text-caption text-on-ink-subtle transition-colors'
            }
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
