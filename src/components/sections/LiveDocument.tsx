import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { EASE } from '@/lib/motion';

/**
 * Il cuore della home: il visitatore cambia un dato a sinistra e vede il documento a destra
 * ricomporsi all'istante, come fa Leaflet con un catalogo o Paris con un estratto conto.
 * Le tab sono un tablist accessibile; ogni modifica fa "lampeggiare" in rosso la parte aggiornata
 * e incrementa il contatore delle rigenerazioni (annunciato agli screen reader con aria-live).
 */

type Mode = 'catalogo' | 'estratto';
type Lang = 'it' | 'en' | 'de' | 'fr';
export type Finish = 'rovere' | 'noce' | 'bianco' | 'antracite';

const FINISHES: Record<Finish, { cls: string; label: Record<Lang, string> }> = {
  rovere: { cls: 'fill-finish-rovere', label: { it: 'Rovere naturale', en: 'Natural oak', de: 'Eiche natur', fr: 'Chêne naturel' } },
  noce: { cls: 'fill-finish-noce', label: { it: 'Noce canaletto', en: 'Canaletto walnut', de: 'Nussbaum Canaletto', fr: 'Noyer canaletto' } },
  bianco: { cls: 'fill-finish-bianco', label: { it: 'Laccato bianco', en: 'White lacquer', de: 'Weiß lackiert', fr: 'Laqué blanc' } },
  antracite: { cls: 'fill-finish-antracite', label: { it: 'Antracite', en: 'Anthracite', de: 'Anthrazit', fr: 'Anthracite' } },
};

const T: Record<Lang, { collection: string; finish: string; size: string; price: string; code: string; vat: string; page: string }> = {
  it: { collection: 'Collezione 2027', finish: 'Finitura', size: 'Misure', price: 'Prezzo al pubblico', code: 'Codice', vat: 'IVA esclusa', page: 'pag.' },
  en: { collection: '2027 Collection', finish: 'Finish', size: 'Dimensions', price: 'Retail price', code: 'Code', vat: 'excl. VAT', page: 'p.' },
  de: { collection: 'Kollektion 2027', finish: 'Ausführung', size: 'Maße', price: 'Verkaufspreis', code: 'Artikel', vat: 'zzgl. MwSt.', page: 'S.' },
  fr: { collection: 'Collection 2027', finish: 'Finition', size: 'Dimensions', price: 'Prix public', code: 'Réf.', vat: 'HT', page: 'p.' },
};

const LOCALE: Record<Lang, string> = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };
const money = (v: number, lang: Lang = 'it') =>
  new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(Number.isFinite(v) ? v : 0);

export function LiveDocument() {
  const [mode, setMode] = useState<Mode>('catalogo');
  const [runs, setRuns] = useState(0);
  const tabId = useId();
  const bump = () => setRuns((r) => r + 1);

  return (
    <div className="overflow-hidden rounded-lg border border-ink bg-surface">
      {/* barra superiore: modalità + contatore */}
      <div className="flex flex-col border-b border-ink md:flex-row md:items-stretch md:justify-between">
        <div role="tablist" aria-label="Tipo di documento" className="flex">
          {(
            [
              ['catalogo', 'Catalogo arredo'],
              ['estratto', 'Estratto conto'],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              role="tab"
              id={`${tabId}-${m}`}
              aria-selected={mode === m}
              aria-controls={`${tabId}-panel`}
              onClick={() => setMode(m)}
              className={cn(
                'flex-1 cursor-pointer border-r border-ink px-6 py-4 text-left font-medium transition-colors md:flex-none',
                mode === m ? 'bg-ink text-on-ink' : 'bg-surface text-secondary hover:bg-muted',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 border-t border-ink px-6 py-4 text-caption text-fg-muted md:border-t-0" aria-live="polite">
          <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
          <span>
            Documento rigenerato <strong className="font-semibold text-fg">{runs}</strong> {runs === 1 ? 'volta' : 'volte'} da quando sei qui
          </span>
        </p>
      </div>

      <div id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${mode}`}>
        {mode === 'catalogo' ? <Catalogo onChange={bump} /> : <Estratto onChange={bump} />}
      </div>
    </div>
  );
}

/* ——— Catalogo ——— */

function Catalogo({ onChange }: { onChange: () => void }) {
  const [name, setName] = useState('Sedia Arco');
  const [finish, setFinish] = useState<Finish>('rovere');
  const [price, setPrice] = useState(420);
  const [lang, setLang] = useState<Lang>('it');
  const t = T[lang];
  const ids = useId();

  const set =
    <V,>(fn: (v: V) => void) =>
    (v: V) => {
      fn(v);
      onChange();
    };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <form className="flex flex-col gap-6 border-b border-ink p-6 lg:col-span-5 lg:border-b-0 lg:border-r md:p-8" onSubmit={(e) => e.preventDefault()}>
        <p className="eyebrow text-fg-muted">I vostri dati · dal gestionale</p>
        <Field label="Nome articolo" htmlFor={`${ids}-n`}>
          <input
            id={`${ids}-n`}
            value={name}
            maxLength={28}
            onChange={(e) => set(setName)(e.target.value)}
            className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg"
          />
        </Field>
        <Field label="Prezzo di listino (€)" htmlFor={`${ids}-p`}>
          <input
            id={`${ids}-p`}
            type="number"
            inputMode="decimal"
            min={0}
            step={10}
            value={price}
            onChange={(e) => set(setPrice)(Number(e.target.value))}
            className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg"
          />
        </Field>
        <fieldset>
          <legend className="text-caption text-secondary">Finitura</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(Object.keys(FINISHES) as Finish[]).map((f) => (
              <label
                key={f}
                className={cn(
                  'flex min-h-12 cursor-pointer items-center gap-2 border px-3 text-caption transition-colors',
                  finish === f ? 'border-ink bg-ink text-on-ink' : 'border-border-strong text-secondary hover:bg-muted',
                )}
              >
                <input type="radio" name={`${ids}-f`} value={f} checked={finish === f} onChange={() => set(setFinish)(f)} className="sr-only" />
                <svg viewBox="0 0 12 12" className="h-4 w-4 shrink-0" aria-hidden="true">
                  <rect width="12" height="12" className={FINISHES[f].cls} />
                </svg>
                {FINISHES[f].label.it}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-caption text-secondary">Lingua del listino</legend>
          <div className="mt-2 grid grid-cols-4 border border-border-strong">
            {(['it', 'en', 'de', 'fr'] as Lang[]).map((l) => (
              <label
                key={l}
                className={cn(
                  'flex min-h-12 cursor-pointer items-center justify-center border-r border-border-strong text-caption uppercase transition-colors last:border-r-0',
                  lang === l ? 'bg-accent text-on-accent' : 'text-secondary hover:bg-muted',
                )}
              >
                <input type="radio" name={`${ids}-l`} value={l} checked={lang === l} onChange={() => set(setLang)(l)} className="sr-only" />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      {/* la pagina di catalogo */}
      <div className="bg-muted p-4 md:p-8 lg:col-span-7">
        <div className="relative mx-auto bg-surface p-6 md:p-8" aria-label="Anteprima della pagina di catalogo">
          <div className="flex items-baseline justify-between border-b border-ink pb-2 text-caption text-fg-muted">
            <Flash k={lang}>{t.collection}</Flash>
            <span>Shazam Design</span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex aspect-square items-end justify-center bg-canvas p-4">
              <Chair finish={finish} />
            </div>
            <div className="flex flex-col">
              <Flash k={name} as="h3" className="font-display text-h3 text-fg">
                {name || '—'}
              </Flash>
              <Flash k={`${finish}-${lang}`} className="mt-1 font-display text-body-lg italic text-secondary">
                {FINISHES[finish].label[lang]}
              </Flash>
              <dl className="mt-6 text-caption">
                <Row k={`c-${lang}`} label={t.code} value="ARC-01" />
                <Row k={`s-${lang}`} label={t.size} value="L 48 × P 52 × H 79 cm" />
                <Row k={`f-${finish}-${lang}`} label={t.finish} value={FINISHES[finish].label[lang]} />
              </dl>
              <div className="mt-auto pt-6">
                <p className="text-caption text-fg-muted">{t.price}</p>
                <Flash k={`${price}-${lang}`} className="font-display text-h2 text-fg">
                  {money(price, lang)}
                </Flash>
                <p className="text-caption text-fg-muted">{t.vat}</p>
              </div>
            </div>
          </div>
          <p className="mt-6 border-t border-border pt-2 text-right text-caption text-fg-muted">
            {t.page} 42
          </p>
        </div>
      </div>
    </div>
  );
}

export function Chair({ finish }: { finish: Finish }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 120 140" className="h-auto w-3/4" aria-hidden="true">
      <motion.g key={finish} initial={reduce ? false : { opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: EASE }}>
        <rect x="30" y="10" width="10" height="70" className={FINISHES[finish].cls} />
        <path d="M30 10 Q60 0 90 10 L90 22 Q60 12 30 22 Z" className={FINISHES[finish].cls} />
        <rect x="80" y="10" width="10" height="70" className={FINISHES[finish].cls} />
        <rect x="24" y="72" width="72" height="10" className={FINISHES[finish].cls} />
      </motion.g>
      <rect x="28" y="82" width="5" height="54" className="fill-ink" />
      <rect x="87" y="82" width="5" height="54" className="fill-ink" />
      <rect x="20" y="136" width="80" height="2" className="fill-border-strong" />
    </svg>
  );
}

/* ——— Estratto conto ——— */

function Estratto({ onChange }: { onChange: () => void }) {
  const [client, setClient] = useState('Maria Rossi');
  const [opening, setOpening] = useState(12500);
  const [desc, setDesc] = useState('Cedola obbligazioni');
  const [amount, setAmount] = useState(312.75);
  const [channel, setChannel] = useState<'Carta' | 'PDF' | 'Email'>('PDF');
  const ids = useId();
  const set =
    <V,>(fn: (v: V) => void) =>
    (v: V) => {
      fn(v);
      onChange();
    };
  const rows = [
    { d: '02/12', t: 'Bonifico in entrata', v: 2450 },
    { d: '05/12', t: 'Addebito utenze', v: -186.4 },
    { d: '18/12', t: desc || '—', v: amount },
  ];
  const closing = opening + rows.reduce((a, r) => a + (Number.isFinite(r.v) ? r.v : 0), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <form className="flex flex-col gap-6 border-b border-ink p-6 lg:col-span-5 lg:border-b-0 lg:border-r md:p-8" onSubmit={(e) => e.preventDefault()}>
        <p className="eyebrow text-fg-muted">I vostri dati · dal sistema centrale</p>
        <Field label="Intestatario" htmlFor={`${ids}-c`}>
          <input id={`${ids}-c`} value={client} maxLength={30} onChange={(e) => set(setClient)(e.target.value)} className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg" />
        </Field>
        <Field label="Saldo iniziale (€)" htmlFor={`${ids}-o`}>
          <input id={`${ids}-o`} type="number" inputMode="decimal" step={100} value={opening} onChange={(e) => set(setOpening)(Number(e.target.value))} className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg" />
        </Field>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Ultimo movimento" htmlFor={`${ids}-d`}>
            <input id={`${ids}-d`} value={desc} maxLength={26} onChange={(e) => set(setDesc)(e.target.value)} className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg" />
          </Field>
          <Field label="Importo (€)" htmlFor={`${ids}-a`}>
            <input id={`${ids}-a`} type="number" inputMode="decimal" step={10} value={amount} onChange={(e) => set(setAmount)(Number(e.target.value))} className="h-12 w-full rounded-md border border-border-strong bg-surface px-4 text-body text-fg" />
          </Field>
        </div>
        <fieldset>
          <legend className="text-caption text-secondary">Canale di invio</legend>
          <div className="mt-2 grid grid-cols-3 border border-border-strong">
            {(['Carta', 'PDF', 'Email'] as const).map((c) => (
              <label key={c} className={cn('flex min-h-12 cursor-pointer items-center justify-center border-r border-border-strong text-caption transition-colors last:border-r-0', channel === c ? 'bg-accent text-on-accent' : 'text-secondary hover:bg-muted')}>
                <input type="radio" name={`${ids}-ch`} value={c} checked={channel === c} onChange={() => set(setChannel)(c)} className="sr-only" />
                {c}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="text-caption text-fg-muted">I dati restano nei vostri server: il software gira da voi, non nel cloud.</p>
      </form>

      <div className="bg-muted p-4 md:p-8 lg:col-span-7">
        <div className="bg-surface p-6 md:p-8" aria-label="Anteprima dell'estratto conto">
          <div className="flex items-start justify-between gap-6 border-b border-ink pb-4">
            <div>
              <p className="font-display text-h4 text-fg">Banca di Romagna</p>
              <p className="text-caption text-fg-muted">Estratto conto · dicembre 2026</p>
            </div>
            <Flash k={channel} className="border border-ink px-3 py-1 text-caption text-fg">
              {channel}
            </Flash>
          </div>
          <Flash k={client} className="mt-6 font-display text-h4 text-fg">
            {client || '—'}
          </Flash>
          <table className="mt-6 w-full text-caption">
            <caption className="sr-only">Movimenti del mese</caption>
            <thead>
              <tr className="border-b border-ink text-left text-fg-muted">
                <th scope="col" className="py-2 font-medium">Data</th>
                <th scope="col" className="py-2 font-medium">Descrizione</th>
                <th scope="col" className="py-2 text-right font-medium">Importo</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2 text-fg-muted">01/12</td>
                <td className="py-2 text-secondary">Saldo iniziale</td>
                <td className="py-2 text-right tabular-nums text-fg"><Flash k={`o-${opening}`}>{money(opening)}</Flash></td>
              </tr>
              {rows.map((r) => (
                <tr key={r.d} className="border-b border-border">
                  <td className="py-2 text-fg-muted">{r.d}</td>
                  <td className="py-2 text-secondary"><Flash k={r.t}>{r.t}</Flash></td>
                  <td className="py-2 text-right tabular-nums text-fg"><Flash k={`${r.d}-${r.v}`}>{money(r.v)}</Flash></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex items-baseline justify-between">
            <p className="text-caption text-fg-muted">Saldo finale</p>
            <Flash k={closing.toFixed(2)} className="font-display text-h2 tabular-nums text-fg">
              {money(closing)}
            </Flash>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— pezzi comuni ——— */

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-caption text-secondary">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Row({ k, label, value }: { k: string; label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border py-2">
      <dt className="text-fg-muted">{label}</dt>
      <dd className="text-right text-fg">
        <Flash k={k}>{value}</Flash>
      </dd>
    </div>
  );
}

/**
 * Quando cambia `k`, il contenuto entra con una sottolineatura rossa che si ritira:
 * l'occhio vede esattamente cosa il software ha appena ricomposto.
 */
export function Flash({ k, children, className, as = 'p' }: { k: string; children: ReactNode; className?: string; as?: 'p' | 'h3' | 'span' }) {
  const reduce = useReducedMotion();
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);
  const Tag = motion[as];
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <Tag
        key={k}
        className={cn('relative', className)}
        initial={reduce || first.current ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.12 } }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        {children}
        {!reduce && !first.current && (
          <motion.span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-1 w-full origin-left bg-accent"
            initial={{ scaleX: 1, opacity: 1 }}
            animate={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          />
        )}
      </Tag>
    </AnimatePresence>
  );
}
