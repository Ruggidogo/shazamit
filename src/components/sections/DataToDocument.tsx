import type { SectorSlug } from '@/data/sectors';
import { ImageCompare } from '../ui/image-compare';
import { Reveal } from '../ui/Reveal';

/**
 * Prima / dopo trascinabile (componente 21st.dev @kuratlielia/image-compare):
 * a sinistra il dato come esce dal gestionale, a destra la pagina che ne ricaviamo.
 * Dati di esempio, dichiarati come tali sotto il riquadro.
 */
export function DataToDocument({ slug }: { slug: SectorSlug }) {
  const isFurniture = slug === 'arredo-design';
  return (
    <section aria-labelledby="prima-dopo-title" className="section-y bg-surface">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-accent">Prima e dopo</p>
          <h2 id="prima-dopo-title" className="mt-4 text-h2 text-fg">
            Trascinate la linea.
          </h2>
          <p className="mt-6 text-body-lg text-fg-muted">
            {isFurniture
              ? 'A sinistra le righe come escono dal gestionale. A destra la pagina di listino che il software compone da sola, con le vostre regole grafiche.'
              : 'A sinistra il tracciato dati come lo produce il sistema centrale. A destra l’estratto conto che arriva al cliente, su carta, PDF o email.'}
          </p>
          <p className="mt-6 text-caption text-fg-muted">Dati di esempio. Usate il mouse, il dito o le frecce della tastiera.</p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <ImageCompare
            labels={['Il dato', 'Il documento']}
            label="Confronto tra dato grezzo e documento finito"
            className="aspect-doc-sm md:aspect-doc"
            defaultPosition={45}
            before={isFurniture ? <FurnitureData /> : <BankData />}
            after={isFurniture ? <FurniturePage /> : <BankStatement />}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Arredo: righe di gestionale → pagina di listino ---------- */

const ITEMS = [
  { code: 'LN-01-RO', name: 'Sedia Linea', finish: 'Rovere naturale', size: '46×52×80', price: '420,00', swatch: 'bg-finish-rovere' },
  { code: 'LN-01-NC', name: 'Sedia Linea', finish: 'Noce canaletto', size: '46×52×80', price: '465,00', swatch: 'bg-finish-noce' },
  { code: 'LN-01-BL', name: 'Sedia Linea', finish: 'Laccato bianco', size: '46×52×80', price: '398,00', swatch: 'bg-finish-bianco' },
  { code: 'LN-01-AN', name: 'Sedia Linea', finish: 'Laccato antracite', size: '46×52×80', price: '398,00', swatch: 'bg-finish-antracite' },
];

function FurnitureData() {
  return (
    <div className="flex h-full w-full flex-col bg-muted p-4 pt-12 font-mono text-caption text-secondary md:p-8 md:pt-14">
      <p className="text-fg-muted">export_articoli_2027.csv</p>
      <table className="mt-4 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border-strong text-fg">
            <th className="py-2 pr-4 font-medium">COD_ART</th>
            <th className="hidden py-2 pr-4 font-medium md:table-cell">DESCR</th>
            <th className="py-2 pr-4 font-medium">FINITURA</th>
            <th className="hidden py-2 pr-4 font-medium md:table-cell">DIM_CM</th>
            <th className="py-2 font-medium">PREZZO_IT</th>
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((i) => (
            <tr key={i.code} className="border-b border-border">
              <td className="py-2 pr-4">{i.code}</td>
              <td className="hidden py-2 pr-4 md:table-cell">{i.name.toUpperCase()}</td>
              <td className="py-2 pr-4">{i.finish.toUpperCase()}</td>
              <td className="hidden py-2 pr-4 md:table-cell">{i.size}</td>
              <td className="py-2">{i.price.replace(',', '.')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-auto text-fg-muted">4 righe · aggiornato da ERP</p>
    </div>
  );
}

function FurniturePage() {
  return (
    <div className="flex h-full w-full flex-col bg-surface p-4 pt-12 md:p-8 md:pt-14">
      <div className="flex items-baseline justify-between border-b border-ink pb-2">
        <p className="eyebrow text-brand-blue">Listino Italia 2027</p>
        <p className="text-caption text-fg-muted">pag. 42</p>
      </div>
      <div className="mt-4 grid flex-1 grid-cols-5 gap-4 md:gap-8">
        <div className="col-span-2 flex flex-col">
          <div className="flex flex-1 items-end justify-center bg-canvas p-4" aria-hidden="true">
            <ChairDrawing />
          </div>
          <p className="mt-2 font-display text-h4 text-fg">Sedia Linea</p>
          <p className="text-caption text-fg-muted">46 × 52 × 80 cm</p>
        </div>
        <ul className="col-span-3 flex flex-col">
          {ITEMS.map((i) => (
            <li key={i.code} className="flex items-center gap-3 border-b py-2 md:py-3">
              <span className={`h-6 w-6 shrink-0 border ${i.swatch}`} aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-caption text-fg">{i.finish}</span>
                <span className="hidden text-caption text-fg-muted md:block">{i.code}</span>
              </span>
              <span className="font-display text-body-lg tabular-nums text-fg">€ {i.price.replace(',00', '')}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChairDrawing() {
  return (
    <svg viewBox="0 0 60 90" className="h-full max-h-48 w-auto" aria-hidden="true">
      <rect x="14" y="4" width="6" height="50" className="fill-ink" />
      <rect x="14" y="46" width="34" height="6" className="fill-ink" />
      <rect x="14" y="52" width="5" height="34" className="fill-ink" />
      <rect x="43" y="52" width="5" height="34" className="fill-ink" />
    </svg>
  );
}

/* ---------- Banche: tracciato record → estratto conto ---------- */

const MOVES = [
  { d: '02/12', raw: '20261202', what: 'Bonifico in entrata', code: 'BON-IN', amount: '+ 2.450,00', rawAmt: '+000000245000' },
  { d: '05/12', raw: '20261205', what: 'Addebito utenze', code: 'ADD-UT', amount: '− 186,40', rawAmt: '-000000018640' },
  { d: '11/12', raw: '20261211', what: 'Cedola obbligazioni', code: 'CED-OB', amount: '+ 312,75', rawAmt: '+000000031275' },
  { d: '18/12', raw: '20261218', what: 'Premio polizza vita', code: 'PRM-VI', amount: '− 1.200,00', rawAmt: '-000000120000' },
];

function BankData() {
  return (
    <div className="flex h-full w-full flex-col bg-muted p-4 pt-12 font-mono text-caption text-secondary md:p-8 md:pt-14">
      <p className="text-fg-muted">EC_MENSILE.DAT · tracciato a lunghezza fissa</p>
      <div className="mt-4 flex flex-col gap-2 break-all">
        <p className="text-fg">H0100IT000123456789EUR202612</p>
        {MOVES.map((m) => (
          <p key={m.raw}>
            D02{m.raw}
            {m.code}
            {m.rawAmt}
          </p>
        ))}
        <p className="text-fg">T99000004+000000137635</p>
      </div>
      <p className="mt-auto text-fg-muted">6 record · un cliente</p>
    </div>
  );
}

function BankStatement() {
  return (
    <div className="flex h-full w-full flex-col bg-surface p-4 pt-12 md:p-8 md:pt-14">
      <div className="flex items-baseline justify-between border-b border-ink pb-2">
        <p className="font-display text-h4 text-fg">Estratto conto</p>
        <p className="text-caption text-fg-muted">Dicembre 2026</p>
      </div>
      <p className="mt-4 text-caption text-fg-muted">Conto n. 0001 2345 6789 · Sig.ra Maria Rossi</p>
      <table className="mt-4 w-full border-collapse text-left text-caption">
        <thead>
          <tr className="border-b border-border-strong text-fg-muted">
            <th className="py-2 pr-4 font-medium">Data</th>
            <th className="py-2 pr-4 font-medium">Descrizione</th>
            <th className="py-2 text-right font-medium">Importo €</th>
          </tr>
        </thead>
        <tbody className="text-fg">
          {MOVES.map((m) => (
            <tr key={m.raw} className="border-b">
              <td className="py-2 pr-4 tabular-nums">{m.d}</td>
              <td className="py-2 pr-4">{m.what}</td>
              <td className="py-2 text-right tabular-nums">{m.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto flex items-baseline justify-between border-t border-ink pt-2">
        <span className="text-caption text-fg-muted">Saldo movimenti del mese</span>
        <span className="font-display text-h4 tabular-nums text-fg">+ 1.376,35</span>
      </div>
    </div>
  );
}
