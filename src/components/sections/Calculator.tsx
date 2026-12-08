import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ButtonLink } from '../ui/Button';
import { EASE } from '@/lib/motion';
import { ChapterMark } from '../ui/ChapterMark';

/**
 * "Quanto vi costa oggi?" Calcolatore onesto: moltiplica solo i numeri che inserisce il visitatore
 * (pagine, versioni, minuti per pagina, costo orario). Non promette risparmi percentuali inventati:
 * mostra il tempo che oggi va in aggiornamenti manuali e lo confronta con un fatto verificato (ASWO).
 */
type Key = 'pages' | 'versions' | 'minutes' | 'rate';
const FIELDS: { k: Key; label: string; hint: string; min: number; max: number; step: number; unit: string }[] = [
  { k: 'pages', label: 'Pagine per catalogo o listino', hint: 'Somma di cataloghi, listini e schede tecniche', min: 20, max: 2000, step: 10, unit: 'pagine' },
  { k: 'versions', label: 'Versioni all’anno', hint: 'Lingue × mercati × aggiornamenti di prezzo', min: 1, max: 40, step: 1, unit: 'versioni' },
  { k: 'minutes', label: 'Minuti di lavoro per pagina', hint: 'Copia dei dati, impaginazione, controllo', min: 2, max: 60, step: 1, unit: 'minuti' },
  { k: 'rate', label: 'Costo orario di chi lo fa', hint: 'Interno o agenzia grafica', min: 20, max: 120, step: 5, unit: '€/ora' },
];

const nf = new Intl.NumberFormat('it-IT');
const eur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export function Calculator() {
  const id = useId();
  const reduce = useReducedMotion();
  const [v, setV] = useState<Record<Key, number>>({ pages: 300, versions: 6, minutes: 15, rate: 40 });
  const hours = Math.round((v.pages * v.versions * v.minutes) / 60);
  const cost = hours * v.rate;
  const days = Math.round(hours / 8);

  return (
    <section aria-labelledby={`${id}-t`} className="bg-canvas">
      <div className="container-site section-y">
        <ChapterMark n="03" label="Fate due conti" className="mb-10" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id={`${id}-t`} className="text-h2 text-fg">
            Quanto vi costano oggi i vostri cataloghi?
          </h2>
          <p className="mt-6 max-w-prose text-body-lg text-secondary">
            Spostate i cursori con i vostri numeri. Il calcolo moltiplica solo quello che inserite: nessuna percentuale di
            risparmio inventata.
          </p>
          <form className="mt-10 flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            {FIELDS.map((f) => (
              <div key={f.k}>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={`${id}-${f.k}`} className="font-medium text-fg">
                    {f.label}
                  </label>
                  <output htmlFor={`${id}-${f.k}`} className="font-display text-h4 tabular-nums text-fg">
                    {nf.format(v[f.k])} <span className="font-sans text-caption text-fg-muted">{f.unit}</span>
                  </output>
                </div>
                <input
                  id={`${id}-${f.k}`}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={v[f.k]}
                  aria-describedby={`${id}-${f.k}-h`}
                  onChange={(e) => setV((s) => ({ ...s, [f.k]: Number(e.target.value) }))}
                  className="range mt-3 w-full cursor-pointer"
                />
                <p id={`${id}-${f.k}-h`} className="mt-1 text-caption text-fg-muted">
                  {f.hint}
                </p>
              </div>
            ))}
          </form>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="overflow-hidden rounded-xl border border-ink bg-surface lg:sticky lg:top-28" aria-live="polite">
            <div className="border-b border-ink p-6 md:p-8">
              <p className="eyebrow text-fg-muted">Ogni anno, in aggiornamenti manuali</p>
              <p className="mt-4 font-display text-display tabular-nums text-fg">
                <Ticker value={hours} reduce={!!reduce} /> <span className="text-h3">ore</span>
              </p>
              <p className="mt-2 text-body-lg text-secondary">
                circa {nf.format(days)} giornate lavorative, pari a <strong className="font-semibold text-accent">{eur.format(cost)}</strong>
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
                <p className="text-caption font-semibold uppercase tracking-widest text-fg">Un fatto, non una promessa</p>
                <p className="mt-2 text-body text-secondary">
                  ASWO rigenera un catalogo di 1.000 pagine e 30.000 articoli in 30 minuti, con una sola persona.
                </p>
              </div>
              <div className="flex flex-col justify-between gap-4 p-6 md:p-8">
                <p className="text-body text-secondary">In 30 minuti vi diciamo quanto di questo tempo si può automatizzare nel vostro caso.</p>
                <ButtonLink to="/contatti?richiesta=demo&settore=arredo">Prenota 30 minuti</ButtonLink>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

/** Number ticker: le cifre cambiano con una breve corsa verticale (21st.dev / magicui number-ticker, versione leggera). */
function Ticker({ value, reduce }: { value: number; reduce: boolean }) {
  const s = nf.format(value);
  if (reduce) return <>{s}</>;
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={s}
          initial={{ y: '40%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-40%', opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          {s}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
