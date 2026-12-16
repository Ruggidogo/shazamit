/**
 * TEST DI LAYOUT (ramo test-layout-home, non in produzione).
 * Home alternativa: impianto chiaro con pillole, schede flottanti e finestre dimostrative.
 * Contenuti e numeri sono quelli già pubblicati sul sito (site.ts, sectors.ts, case study, FAQ).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { useInView, useReducedMotion, motion } from 'motion/react';
import {
  Armchair, ArrowLeft, ArrowRight, BedDouble, BookOpen, Building2, Check, ChevronsRight, Clock, Code2, Database, FileSpreadsheet,
  FileText, Globe, Landmark, Languages, LampFloor, Layers, Linkedin, Mail, MapPin, Megaphone, Menu, MousePointer2, Phone, Plus,
  Power, Printer, RefreshCw, Search, Server, Sofa, Table2, Wand2, X, Youtube, Euro, Hash, Palette, Send, FileOutput,
} from 'lucide-react';
import { caseStudies, clients, company, nav, products } from '@/data/site';
import { articles } from '@/data/articles';
import { sectors } from '@/data/sectors';
import { solutions } from '@/data/solutions';
import { FAQS } from '@/components/sections/Faq';
import { Seo } from '@/lib/seo';
import { Reveal } from '@/components/ui/Reveal';
import './test.css';

const LOGO = `${import.meta.env.BASE_URL}brand/logo-shazam.png`;
const DEMO = '/contatti?richiesta=demo';

function Btn({ to, children, kind = 'red', small }: { to: string; children: ReactNode; kind?: 'red' | 'line' | 'white'; small?: boolean }) {
  return (
    <Link to={to} className={`ol-btn ${kind}${small ? ' sm' : ''}`}>
      {children}
      {kind !== 'line' && !small && (
        <span className="ol-arrow" aria-hidden="true">
          <ArrowRight size={20} />
        </span>
      )}
    </Link>
  );
}

function More({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="ol-more">
      {children}
      <span className="ol-dot" aria-hidden="true">
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ Testata */
export function TestHeader() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  // Scompare scorrendo in giù, torna appena si risale
  const [hide, setHide] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHide(y > last && y > 240);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const main = nav.filter((n) => n.to !== '/contatti');
  return (
    <header className={`ol ol-head${hide && !open ? ' hide' : ''}`} style={{ background: 'none' }}>
      <div className="ol-head-in">
        <div className="ol-pill">
          <Link to="/" aria-label={`${company.name}, torna alla home`}>
            <img src={LOGO} alt={`${company.name}, ${company.tagline}`} width={303} height={59} />
          </Link>
          <nav aria-label="Principale" className="ol-nav">
            {main.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="ol-pill right">
          <a className="ol-link" href={company.phoneHref}>
            {company.phone}
          </a>
          <Link className="ol-link" to="/contatti">
            Contatti
          </Link>
          <Btn to={DEMO} small>
            Prenota 30 minuti
          </Btn>
          <button type="button" className="ol-menu-btn" aria-expanded={open} aria-label={open ? 'Chiudi il menu' : 'Apri il menu'} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu" className="ol-drawer">
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
          <Link to={DEMO}>Prenota 30 minuti</Link>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ Finestra della prima schermata */
const ITEMS = [
  { icon: Armchair, name: 'Poltrona Lido', code: 'LD-0412', fin: 'Rovere', prices: [459, 489] },
  { icon: Sofa, name: 'Divano Riva 3 posti', code: 'RV-2203', fin: 'Tessuto B', prices: [1890, 1940] },
  { icon: LampFloor, name: 'Lampada Stelo', code: 'ST-0098', fin: 'Ottone', prices: [312, 298] },
  { icon: BedDouble, name: 'Letto Brera', code: 'BR-1160', fin: 'Noce', prices: [1240, 1310] },
  { icon: Table2, name: 'Tavolo Asse 200', code: 'AS-2000', fin: 'Rovere', prices: [980, 1025] },
];
const eur = (n: number) => `€ ${n.toLocaleString('it-IT')},00`;

function HeroMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [flash, setFlash] = useState(-1);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  useEffect(() => {
    if (tick === 0) return;
    const i = (tick - 1) % ITEMS.length;
    setFlash(i);
    const id = window.setTimeout(() => setFlash(-1), 1500);
    return () => window.clearTimeout(id);
  }, [tick]);
  // Ogni giro cambia il prezzo di un articolo: la riga del listino lo segue
  const price = (i: number) => ITEMS[i].prices[Math.floor((tick + ITEMS.length - 1 - i) / ITEMS.length) % 2];

  return (
    <div ref={ref} className="ol-mock-wrap" role="img" aria-label="Dimostrazione: un prezzo cambia nei dati e il listino impaginato si aggiorna da solo">
      <div className="ol-float a" style={{ left: -120, top: 96, width: 216 }} aria-hidden="true">
        <div className="ol-tree">
          <span style={{ left: '38%', top: 8 }}><Database size={11} /> Dati</span>
          <span style={{ left: 8, top: 40 }}><FileSpreadsheet size={11} /> Excel</span>
          <span style={{ right: 8, top: 40 }}><Server size={11} /> ERP</span>
          <span style={{ left: '34%', bottom: 6 }}><Layers size={11} /> PIM</span>
        </div>
        <h4>Collegate ERP, PIM o un file Excel</h4>
      </div>
      <div className="ol-float b" style={{ right: -150, top: -26, width: 208 }} aria-hidden="true">
        <h4>Documenti generati</h4>
        <ul>
          <li><span className="ol-ico"><BookOpen size={14} /></span> Catalogo generale</li>
          <li><span className="ol-ico"><Euro size={14} /></span> Listino export</li>
          <li><span className="ol-ico"><FileText size={14} /></span> Schede tecniche</li>
        </ul>
        <MousePointer2 className="ol-cursor" size={30} fill="currentColor" style={{ right: 26, bottom: -20 }} />
      </div>
      <div className="ol-float c" style={{ right: -140, bottom: -64, width: 270 }} aria-hidden="true">
        <h4>Campi</h4>
        <label>Titolo</label>
        <div className="ol-field">Poltrona Lido, struttura in {price(0) === 459 ? 'rovere' : 'noce'}</div>
        <label>Descrizione</label>
        <div className="ol-field">Seduta imbottita, gambe in massello. Rivestimento sfoderabile, disponibile in 14 tessuti.</div>
      </div>

      <div className="ol-win" aria-hidden="true">
        <div className="ol-side">
          <small>Progetto</small>
          <div className="proj"><i>L</i> Listino 2027</div>
          <ul>
            <li className="on"><Database size={13} /> Articoli</li>
            <li><Palette size={13} /> Finiture</li>
            <li><Euro size={13} /> Prezzi</li>
            <li><Languages size={13} /> Traduzioni</li>
            <li><Layers size={13} /> Modelli</li>
            <li><Send size={13} /> Pubblicazioni</li>
          </ul>
        </div>
        <div className="ol-col">
          <div className="ol-col-h">I vostri dati <span>{ITEMS.length} articoli</span></div>
          <div className="ol-find"><Search size={12} /> Cerca negli articoli…</div>
          {ITEMS.map((it, i) => (
            <div key={it.code} className={`ol-row${flash === i ? ' flash' : ''}`}>
              <span className="th"><it.icon size={16} /></span>
              <span style={{ minWidth: 0 }}>
                <b>{it.name}</b>
                <em>{it.code} · {it.fin}</em>
              </span>
              <span className="pr">{eur(price(i))}</span>
            </div>
          ))}
        </div>
        <div className="ol-col">
          <div className="ol-page">
            <div className="ph"><b>Listino prezzi</b><span>Italia · 2027</span></div>
            <table>
              <thead><tr><th>Codice</th><th>Articolo</th><th>Prezzo</th></tr></thead>
              <tbody>
                {ITEMS.map((it, i) => (
                  <tr key={it.code} className={flash === i ? 'flash' : ''}>
                    <td>{it.code}</td>
                    <td>{it.name}</td>
                    <td>{eur(price(i))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pf"><span>Prezzi IVA esclusa</span><span>pag. 12</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Prima / Dopo */
type PD = { id: string; tab: string; before: [string, string]; after: [string, string]; docsBefore: string[]; docsAfter: string[] };
const PDS: PD[] = [
  {
    id: 'listini', tab: 'Listini',
    before: ['Il listino cambia, il lavoro ricomincia', 'Ogni aggiornamento di prezzi o di gamma costringe a rifare a mano decine di pagine, con il rischio di pubblicare un prezzo sbagliato.'],
    after: ['Il listino si rigenera dai dati', 'Prezzi e articoli arrivano dal gestionale e si impaginano da soli. Nessuno li ricopia, quindi nessuno li sbaglia.'],
    docsBefore: ['listino_v3.indd', 'listino_DEF.pdf', 'prezzi_new.xlsx', 'listino_DEF2.pdf', 'export_ok.indd'],
    docsAfter: ['Listino Italia', 'Listino export', 'Netto rivenditori', 'Catalogo', 'Schede tecniche'],
  },
  {
    id: 'lingue', tab: 'Lingue',
    before: ['Una versione per ogni mercato', 'Un nuovo paese significa un nuovo listino, una nuova valuta, nuove traduzioni. Le versioni si moltiplicano più in fretta di chi le cura.'],
    after: ['Un modello, tutte le lingue', 'Lingue, valute e listini per paese escono dagli stessi modelli. Le traduzioni stanno nel database e si riusano.'],
    docsBefore: ['cat_EN_old.pdf', 'cat_DE_bozza', 'cat_FR_v2.pdf', 'cat_ES_??.indd', 'cat_IT_def.pdf'],
    docsAfter: ['Italiano', 'English', 'Deutsch', 'Français', 'Español'],
  },
  {
    id: 'modifiche', tab: 'Modifiche',
    before: ['Una correzione, dieci file da riaprire', 'Cambia una finitura o un codice e va corretto in ogni catalogo, listino e scheda che lo contiene. Uno sfugge sempre.'],
    after: ['Si corregge una volta sola', 'Modificate il dato dove nasce. Tutti i documenti che lo usano si aggiornano alla generazione successiva.'],
    docsBefore: ['catalogo.indd', 'listino.indd', 'scheda_412.pdf', 'offerta.docx', 'export.indd'],
    docsAfter: ['Catalogo', 'Listino', 'Scheda tecnica', 'Offerta', 'Export'],
  },
  {
    id: 'grafici', tab: 'Grafici',
    before: ['Grafici usati come dattilografi', 'Chi dovrebbe curare l’immagine del marchio passa le giornate a ricopiare codici, misure e prezzi dal gestionale all’impaginato.'],
    after: ['Il grafico torna a fare il grafico', 'Disegna i modelli una volta. Le pagine si compongono da sole e, se serve, escono anche in InDesign per i ritocchi.'],
    docsBefore: ['pag_012.indd', 'pag_013.indd', 'pag_014.indd', 'pag_015.indd', 'pag_016.indd'],
    docsAfter: ['Modello A', 'Modello B', 'Tabelle', 'Copertine', 'Indici'],
  },
  {
    id: 'comunicazioni', tab: 'Comunicazioni',
    before: ['Mille comunicazioni controllate a mano', 'Estratti conto, lettere e polizze preparati con passaggi manuali e verificati uno a uno prima che partano.'],
    after: ['Ogni documento nasce dal dato', 'Ogni comunicazione si compone con i dati del destinatario e parte verso la stampa, il PDF o il web dallo stesso flusso.'],
    docsBefore: ['lettera_1.doc', 'ec_marzo.txt', 'polizza_bz.doc', 'avviso_v4.doc', 'ec_aprile.txt'],
    docsAfter: ['Estratti conto', 'Lettere', 'Polizze', 'Avvisi', 'Quietanze'],
  },
  {
    id: 'stampe', tab: 'Flussi di stampa',
    before: ['Stampe legate a sistemi di ieri', 'Flussi AFP e formati legacy che girano solo su certe stampanti e che nessuno vuole più toccare.'],
    after: ['AFP convertito, senza riscrivere', 'I flussi IBM AFP diventano PCL, PostScript e PDF. I documenti restano gli stessi, cambiano le strade che possono prendere.'],
    docsBefore: ['job_0412.afp', 'spool_A.afp', 'overlay.ovl', 'job_0413.afp', 'spool_B.afp'],
    docsAfter: ['PDF', 'PCL', 'PostScript', 'Archivio', 'Stampa'],
  },
];
const CHIPS = [
  { icon: Hash, label: 'LD-0412' },
  { icon: Palette, label: 'Finiture' },
  { icon: Euro, label: '€ 489,00' },
  { icon: Languages, label: 'Lingue' },
];
// posizioni (sinistra %, alto %, rotazione) nel caos e in ordine: 5 documenti poi 4 etichette
const CHAOS = [[30, 0, 14], [6, 34, -11], [38, 38, 7], [14, 68, -16], [64, 62, 19], [0, 8, -9], [58, 6, 8], [62, 36, 0], [36, 82, -5]];
const ORDER = [[40, 4, 0], [61, 4, 0], [82, 4, 0], [40, 52, 0], [61, 52, 0], [0, 8, 0], [0, 30, 0], [0, 52, 0], [0, 74, 0]];

function PrimaDopo() {
  const [tab, setTab] = useState(0);
  const [on, setOn] = useState(false);
  const touched = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  // Al primo ingresso e a ogni cambio scheda l'interruttore si accende da solo dopo un attimo
  useEffect(() => {
    if (!inView || touched.current) return;
    const id = window.setTimeout(() => setOn(true), 1500);
    return () => window.clearTimeout(id);
  }, [inView, tab]);
  const d = PDS[tab];
  const pos = on ? ORDER : CHAOS;
  return (
    <section className="ol-sec" aria-labelledby="pd-title">
      <div className="ol-wrap">
        <Reveal className="ol-center">
          <span className="ol-hand">Un solo punto di partenza</span>
          <h2 id="pd-title" className="ol-h2">Immaginate di non rifare più un documento a mano</h2>
        </Reveal>
        <div className="ol-tabs" role="tablist" aria-label="Situazioni tipiche">
          {PDS.map((p, i) => (
            <button key={p.id} type="button" role="tab" id={`pd-tab-${p.id}`} aria-selected={i === tab} aria-controls="pd-panel" className="ol-tab"
              onClick={() => { touched.current = false; setOn(false); setTab(i); }}>
              {p.tab}
            </button>
          ))}
        </div>
        <div ref={ref} id="pd-panel" role="tabpanel" aria-labelledby={`pd-tab-${d.id}`} className={`ol-pd${on ? ' on' : ''}`}>
          <div className="ol-pd-copy">
            <div className="ol-sw-row">
              <span className={on ? '' : 'on'}>Prima</span>
              <button type="button" role="switch" aria-checked={on} aria-label="Mostra la situazione prima o dopo l’automazione" className="ol-sw"
                onClick={() => { touched.current = true; setOn((v) => !v); }}>
                <i><Power size={20} strokeWidth={2.6} /></i>
              </button>
              <span className={on ? 'on' : ''}>Dopo</span>
            </div>
            <span className="ol-sw-hint">Accendete l’automazione</span>
            <motion.div key={`${d.id}-${on}`} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <h3>{(on ? d.after : d.before)[0]}</h3>
              <p>{(on ? d.after : d.before)[1]}</p>
            </motion.div>
            <Btn to={DEMO}>Vedetelo sui vostri dati</Btn>
          </div>
          <div className={`ol-stage${on ? ' on' : ''}`} aria-hidden="true">
            {pos.map(([l, t, r], i) => (
              <motion.div key={i} className={`ol-it${i < 5 ? ' ol-doc' : ''}`} initial={false}
                animate={{ left: `${l}%`, top: `${t}%`, rotate: r }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 13, delay: i * 0.04 }}>
                {i < 5 ? (
                  <>
                    <div className="pg"><u /><s /><s /><s /><s /></div>
                    {(on ? d.docsAfter : d.docsBefore)[i]}
                  </>
                ) : (
                  (() => {
                    const C = CHIPS[i - 5];
                    return <span className="ol-chip"><span className="ol-ico"><C.icon size={17} /></span>{C.label}</span>;
                  })()
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Collegamento campi + numeri */
const MAP = [
  ['ART_COD', 'Codice articolo'],
  ['DESCR_IT', 'Descrizione'],
  ['FIN_COD', 'Finitura'],
  ['PRZ_LIST', 'Prezzo di listino'],
  ['IMG_PATH', 'Immagine'],
  ['DIM_LxPxH', 'Misure'],
  ['LINGUA', 'Lingua'],
];

function Count({ to, prefix = '', suffix = '' }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    setV(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);
  return <span ref={ref}>{prefix}{v.toLocaleString('it-IT')}{suffix}</span>;
}

function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setN((x) => (x >= MAP.length ? x : x + 1)), 420);
    return () => window.clearInterval(id);
  }, [inView]);
  return (
    <section className="ol-sec" style={{ paddingTop: 24 }} aria-labelledby="metodo-title">
      <div className="ol-wrap">
        <div className="ol-split">
          <div ref={ref} className="ol-map-wrap" aria-hidden="true">
            <span className="ol-tag"><Database size={18} /> Collegamento dati</span>
            <span className="ol-tag tilt">Abbina da solo <Wand2 size={17} /></span>
            <div className="ol-map">
              <div className="ol-map-top"><span><FileSpreadsheet size={13} /> Importa nuovo file</span><span className="go">Salva modello</span></div>
              <table>
                <thead><tr><th>Campo del gestionale</th><th>Campo del modello</th><th>Stato</th></tr></thead>
                <tbody>
                  {MAP.map(([a, b], i) => (
                    <tr key={a} className={i < n ? 'ok' : ''}>
                      <td><code>{a}</code></td>
                      <td><span className="ol-sel">{i < n ? b : 'Seleziona campo'}<ChevronsRight size={12} /></span></td>
                      <td><span className="ol-ok">{i < n && <Check size={12} />}{i < n ? 'Collegato' : 'In attesa'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Reveal>
            <span className="ol-hand">Il metodo Shazam</span>
            <h2 id="metodo-title" className="ol-h2">Con <span className="ol-grad">Shazam</span> tutto parte dal dato</h2>
            <p className="ol-lead">
              Colleghiamo i dati che avete già, senza cambiare gestionale. Pochi modelli definiscono l’impaginazione una volta per tutte. Da lì ogni aggiornamento diventa una
              rigenerazione, non un rifacimento.
            </p>
            <Btn to="/soluzioni">Come funziona</Btn>
          </Reveal>
        </div>
        <div className="ol-stats">
          {[
            { icon: RefreshCw, n: <><Count to={95} /><small>%</small></>, t: 'di un catalogo da 550 pagine generato in automatico, per la stampa e per il web.', who: 'Facq', to: '/case-study/facq' },
            { icon: Clock, n: <><Count to={30} /><small>min</small></>, t: 'per generare 1.000 pagine con oltre 30.000 articoli. Se ne occupa una sola persona.', who: 'ASWO', to: '/case-study/aswo' },
            { icon: Globe, n: <><Count to={20} /><small>+ lingue</small></>, t: 'per i documenti di marketing, prodotti su richiesta dagli stessi modelli.', who: 'Massive (Philips)', to: '/case-study/philips-massive' },
          ].map((s) => (
            <Reveal key={s.who} className="ol-stat">
              <span className="knob" aria-hidden="true"><ChevronsRight size={16} /></span>
              <s.icon size={34} color="#2fa3c9" strokeWidth={1.6} aria-hidden="true" />
              <p className="big">{s.n}</p>
              <p>{s.t}</p>
              <Link to={s.to}>Caso {s.who} <ArrowRight size={15} aria-hidden="true" /></Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Un dato cambia */
function Typed({ children, glow }: { children: string; glow?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  return (
    <span ref={ref} style={{ display: 'inline-block' }}>
      <span className={`ol-typed${glow ? ' glow' : ''}${inView ? ' in' : ''}`}>{children}</span>
    </span>
  );
}

function ChairArt({ wood }: { wood: string }) {
  return (
    <svg viewBox="0 0 300 250" aria-hidden="true">
      <ellipse cx="150" cy="226" rx="92" ry="8" fill="#0b3b50" opacity="0.08" />
      <g style={{ transition: 'fill 0.8s' }} fill={wood}>
        <path d="M92 168l-10 58h9l14-56z" /><path d="M208 168l10 58h-9l-14-56z" /><path d="M128 176l-3 44h7l5-44z" /><path d="M172 176l3 44h-7l-5-44z" />
      </g>
      <path d="M62 112c0-48 34-78 88-78s88 30 88 78v34c0 18-14 30-34 30H96c-20 0-34-12-34-30z" fill="#efe3d0" />
      <path d="M84 118c0-36 26-58 66-58s66 22 66 58v10H84z" fill="#e3d3ba" />
      <path d="M78 124h144c10 0 16 8 16 18s-8 22-26 22H88c-18 0-26-12-26-22s6-18 16-18z" fill="#f6ecdc" />
      <path d="M62 112c0-10 8-16 16-12s10 14 10 26v32c-14-2-26-12-26-26zM238 112c0-10-8-16-16-12s-10 14-10 26v32c14-2 26-12 26-26z" fill="#e9dcc6" />
    </svg>
  );
}

function Change() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 5 : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setStep((s) => (s >= 7 ? 0 : s + 1)), 1100);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  const changed = step >= 2;
  return (
    <section className="ol-sec ol-dots ol-center" aria-labelledby="cambia-title">
      <div className="ol-wrap">
        <Reveal>
          <h2 id="cambia-title" className="ol-h2" style={{ maxWidth: '15em', margin: '0 auto' }}>
            Cambiate un dato una volta sola, <Typed>si aggiorna tutto</Typed>
          </h2>
          <p className="ol-lead" style={{ maxWidth: '36em', margin: '20px auto 0' }}>
            Una finitura, un prezzo, una traduzione: la modifica si fa dove il dato nasce e arriva in ogni catalogo, listino e scheda che lo usa.
          </p>
        </Reveal>
        <div ref={ref} className="ol-change" aria-hidden="true">
          <div className="ol-prod">
            <ChairArt wood={changed ? '#6b4a2f' : '#b8875a'} />
            <h3>Poltrona Lido</h3>
            <dl>
              <dt>Finitura</dt><dd><span className={`ol-val${step === 2 ? ' hot' : ''}`}>{changed ? 'Noce' : 'Rovere'}</span></dd>
              <dt>Prezzo</dt><dd><span className={`ol-val${step === 2 ? ' hot' : ''}`}>{changed ? '€ 489,00' : '€ 459,00'}</span></dd>
            </dl>
          </div>
          <div className="ol-bubbles">
            <div className={`ol-bub${step >= 1 ? ' show' : ''}`}>
              <span className="av">UP</span>
              <div className="tx">Ufficio prodotto: la Lido passa da rovere a noce, il prezzo sale a 489 euro.</div>
            </div>
            <div className={`ol-bub${step >= 3 ? ' show' : ''}`}>
              <span className="av sys"><RefreshCw size={18} /></span>
              <div className="tx">
                <b className="t">Rigenerazione</b><br />
                Aggiorno i documenti che contengono questo articolo.
                <ul>
                  <li className={step >= 4 ? 'done' : ''}><Check size={16} /> Catalogo generale, in tutte le lingue</li>
                  <li className={step >= 5 ? 'done' : ''}><Check size={16} /> Listino Italia e listino export</li>
                  <li className={step >= 6 ? 'done' : ''}><Check size={16} /> Scheda tecnica LD-0412</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 48 }}>
          <Btn to="/settori/arredo-design" kind="line">Come lavoriamo per l’arredo</Btn>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Pannello blu notte (banche e assicurazioni) */
const CLIENTI = [
  { n: 'Cliente 004512', d: 'Conto corrente · 38 movimenti' },
  { n: 'Cliente 004513', d: 'Conto corrente · 12 movimenti' },
  { n: 'Cliente 004514', d: 'Deposito titoli · 7 movimenti' },
  { n: 'Cliente 004515', d: 'Polizza vita · quietanza' },
  { n: 'Cliente 004516', d: 'Conto corrente · 54 movimenti' },
];

function DarkPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? 5 : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setN((x) => (x >= 7 ? 0 : x + 1)), 900);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  const cur = Math.min(Math.max(n - 1, 0), CLIENTI.length - 1);
  return (
    <section className="ol-sec" style={{ paddingBottom: 150 }} aria-labelledby="server-title">
      <div className="ol-dark ol-center">
        <div className="ol-wrap">
          <Reveal>
            <h2 id="server-title"><Typed glow>Installato</Typed> nei vostri server</h2>
            <p className="ol-lead">Il software gira da voi e i dati restano dove sono oggi. Anche quando i documenti sono migliaia a notte.</p>
          </Reveal>
        </div>
        <div ref={ref} className="ol-mock-wrap" style={{ maxWidth: 860, padding: '0 16px' }} aria-hidden="true">
          <div className="ol-float a" style={{ left: -60, top: -40, width: 196 }}>
            <div className="ol-tree" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Landmark size={40} color="#136c8d" strokeWidth={1.4} /></div>
            <h4>Estratto conto trimestrale</h4>
            <div className="ol-field" style={{ textAlign: 'center', fontWeight: 600 }}>Mostra il modello</div>
          </div>
          <div className="ol-float b" style={{ right: -50, top: -30, width: 190, padding: '8px 14px' }}>
            <ul style={{ marginTop: 0, gap: 0 }}>
              {[['PDF', FileText], ['Stampa di produzione', Printer], ['Archivio', Database], ['Portale clienti', Globe]].map(([l, I]: any) => (
                <li key={l} style={{ padding: '9px 0', fontSize: 12.5, justifyContent: 'space-between' }}>{l} <I size={14} color="#136c8d" /></li>
              ))}
            </ul>
          </div>
          <div className="ol-float c" style={{ right: -40, bottom: 110, padding: '10px 16px' }}>
            <span style={{ fontSize: 12, color: '#4f6470' }}>Composti stanotte</span>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>{Math.min(n, 5)} di 5</div>
          </div>
          <div className="ol-win dark-edge" style={{ gridTemplateColumns: undefined }}>
            <div className="ol-side">
              <small>Flusso</small>
              <div className="proj"><i>E</i> Estratti conto</div>
              <ul>
                <li className="on"><Database size={13} /> Destinatari</li>
                <li><Layers size={13} /> Modelli</li>
                <li><FileOutput size={13} /> Conversioni AFP</li>
                <li><Printer size={13} /> Stampa</li>
                <li><Send size={13} /> Canali</li>
              </ul>
            </div>
            <div className="ol-col">
              <div className="ol-col-h">Dati del gestionale <span>lotto notturno</span></div>
              {CLIENTI.map((c, i) => (
                <div key={c.n} className={`ol-row${i === n - 1 ? ' flash' : ''}`}>
                  <span className="th"><Building2 size={15} /></span>
                  <span style={{ minWidth: 0 }}><b>{c.n}</b><em>{c.d}</em></span>
                  <span className={`ol-st${i < n ? ' ok' : ''}`}>{i < n ? 'Composto' : 'In coda'}</span>
                </div>
              ))}
            </div>
            <div className="ol-col">
              <div className="ol-page">
                <div className="ph"><b>Estratto conto</b><span>3° trimestre</span></div>
                <p style={{ fontSize: 10.5, color: '#4f6470', marginBottom: 6 }}>Gentile <b style={{ color: '#10222b' }}>{CLIENTI[cur].n}</b>, di seguito i movimenti del periodo.</p>
                <table>
                  <thead><tr><th>Data</th><th>Descrizione</th><th>Importo</th></tr></thead>
                  <tbody>
                    <tr><td>02/07</td><td>Bonifico a vostro favore</td><td>+ {1200 + cur * 150},00</td></tr>
                    <tr><td>11/07</td><td>Pagamento utenze</td><td>- {84 + cur * 7},20</td></tr>
                    <tr><td>28/08</td><td>Addebito carta</td><td>- {312 + cur * 21},45</td></tr>
                    <tr><td>15/09</td><td>Stipendio</td><td>+ {1950 + cur * 90},00</td></tr>
                  </tbody>
                </table>
                <div className="ol-sum"><span>Saldo finale</span><span>€ {(12480 + cur * 1375).toLocaleString('it-IT')},35</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Per chi */
const ROLES = [
  { icon: Megaphone, t: 'Marketing e ufficio prodotto', p: 'Cataloghi, listini e schede sempre allineati ai dati, in ogni lingua. I grafici smettono di ricopiare codici e prezzi.', to: '/settori/arredo-design', cta: 'Arredo e design' },
  { icon: Code2, t: 'Team IT', p: 'Software installato nei vostri server, collegato a ERP, PIM, database e host che avete già. Nessun gestionale da cambiare.', to: '/soluzioni', cta: 'Le soluzioni' },
  { icon: Landmark, t: 'Banche e assicurazioni', p: 'Estratti conto, lettere e polizze composti dai dati di ogni cliente. I flussi AFP esistenti si convertono in PDF, PCL e PostScript.', to: '/settori/banche-assicurazioni', cta: 'Banche e assicurazioni' },
  { icon: Building2, t: 'Direzione', p: `Meno ore perse a rifare documenti, meno errori pubblicati e un solo interlocutore che risponde in italiano, dal ${company.since}.`, to: '/azienda', cta: 'Chi siamo' },
];

function RoleArt({ i }: { i: number }) {
  const paper = { fill: '#fff', stroke: '#0b3b50', strokeWidth: 0 };
  if (i === 0)
    return (
      <svg viewBox="0 0 400 400">
        <g transform="rotate(-8 200 200)"><rect x="70" y="80" width="170" height="230" rx="10" {...paper} opacity="0.7" /></g>
        <g transform="rotate(5 200 200)">
          <rect x="130" y="70" width="190" height="260" rx="12" {...paper} />
          <rect x="150" y="92" width="150" height="92" rx="8" fill="#dceef5" />
          <path d="M190 162c0-22 14-36 35-36s35 14 35 36z" fill="#136c8d" /><rect x="186" y="160" width="78" height="12" rx="6" fill="#0b3b50" />
          <rect x="150" y="200" width="96" height="10" rx="5" fill="#0b3b50" /><rect x="150" y="222" width="150" height="6" rx="3" fill="#c9d3d8" /><rect x="150" y="238" width="130" height="6" rx="3" fill="#c9d3d8" />
          <rect x="150" y="266" width="70" height="26" rx="13" fill="#c92e27" /><text x="185" y="284" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">€ 489</text>
        </g>
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 400 400">
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(0 ${k * 82})`}>
            <rect x="80" y="78" width="240" height="66" rx="14" fill={k === 1 ? '#0b3b50' : '#fff'} />
            <circle cx="112" cy="111" r="7" fill="#2fa3c9"><animate attributeName="opacity" values="1;0.3;1" dur={`${1.6 + k * 0.5}s`} repeatCount="indefinite" /></circle>
            <circle cx="136" cy="111" r="7" fill={k === 1 ? '#c92e27' : '#c9d3d8'} />
            <rect x="170" y="104" width="120" height="6" rx="3" fill={k === 1 ? '#23566c' : '#dde4e8'} /><rect x="170" y="116" width="80" height="6" rx="3" fill={k === 1 ? '#23566c' : '#dde4e8'} />
          </g>
        ))}
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 400 400">
        <g transform="rotate(-6 200 200)"><rect x="96" y="70" width="190" height="250" rx="12" fill="#fff" opacity="0.7" /></g>
        <rect x="120" y="76" width="190" height="250" rx="12" fill="#fff" />
        <rect x="140" y="98" width="90" height="12" rx="6" fill="#0b3b50" /><rect x="140" y="118" width="150" height="3" fill="#0b3b50" />
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}><rect x="140" y={138 + k * 24} width={70 + (k % 3) * 14} height="6" rx="3" fill="#c9d3d8" /><rect x={250 + (k % 2) * 8} y={138 + k * 24} width={40 - (k % 2) * 8} height="6" rx="3" fill={k % 2 ? '#c92e27' : '#136c8d'} /></g>
        ))}
        <rect x="140" y="268" width="150" height="3" fill="#0b3b50" /><rect x="140" y="284" width="60" height="10" rx="5" fill="#0b3b50" /><rect x="236" y="282" width="54" height="14" rx="7" fill="#136c8d" />
        <g transform="translate(236 40)"><rect width="110" height="76" rx="12" fill="#0b3b50" /><path d="M10 14l45 30 45-30" stroke="#7fc4e0" strokeWidth="4" fill="none" strokeLinecap="round" /></g>
      </svg>
    );
  return (
    <svg viewBox="0 0 400 400">
      <rect x="70" y="90" width="260" height="220" rx="18" fill="#fff" />
      <text x="96" y="140" fontSize="20" fontWeight="700" fill="#0b3b50">Dal {company.since}</text>
      <rect x="96" y="156" width="120" height="6" rx="3" fill="#c9d3d8" />
      <path d="M100 270c30-8 44-44 74-44s34 18 58 10 34-44 66-52" fill="none" stroke="#136c8d" strokeWidth="6" strokeLinecap="round" />
      <circle cx="298" cy="184" r="10" fill="#c92e27" />
      <g transform="translate(250 60)"><circle cx="40" cy="40" r="40" fill="#0b3b50" /><path d="M40 18v24l16 10" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
    </svg>
  );
}

function Roles() {
  const [on, setOn] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setTimeout(() => setOn((v) => (v + 1) % ROLES.length), 6500);
    return () => window.clearTimeout(id);
  }, [on, inView, reduce]);
  return (
    <section className="ol-sec" style={{ paddingTop: 0 }} aria-labelledby="chi-title">
      <div ref={ref} className="ol-wrap ol-roles">
        <div>
          <Reveal>
            <span className="ol-hand">Per chi lavoriamo</span>
            <h2 id="chi-title" className="ol-h2">Perché marketing, IT e direzione scelgono Shazam</h2>
            <p className="ol-lead" style={{ marginTop: 16 }}>Ogni reparto ha il suo motivo. Il principio è lo stesso: il documento nasce dai dati.</p>
          </Reveal>
          <ul className="ol-acc">
            {ROLES.map((r, i) => (
              <li key={r.t} className={i === on ? 'on' : ''}>
                {i === on && inView && <span key={`${on}`} className="bar" />}
                <button type="button" aria-expanded={i === on} onClick={() => setOn(i)}>
                  <span className="ol-ico"><r.icon size={20} /></span>
                  <b>{r.t}</b>
                </button>
                <div className="body">
                  <div>
                    <p>{r.p}</p>
                    <More to={r.to}>{r.cta}</More>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="ol-visual" aria-hidden="true">
          {ROLES.map((r, i) => (
            <div key={r.t} className={i === on ? 'on' : ''}><RoleArt i={i} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Sistemi collegati */
const IN = [['ERP', Server], ['AS/400', Server], ['Database', Database], ['PIM', Layers], ['Excel', FileSpreadsheet], ['Host e mainframe', Server], ['Word e RTF', FileText], ['Flussi AFP', FileOutput]] as const;
const OUT = [['PDF per la tipografia', FileText], ['PDF per il web', Globe], ['InDesign', Layers], ['HTML', Code2], ['PCL', Printer], ['PostScript', Printer], ['Stampa di produzione', Printer], ['Archivio', Database]] as const;

function Row({ items, rev, red }: { items: readonly (readonly [string, typeof Server])[]; rev?: boolean; red?: boolean }) {
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {[...items, ...items].map(([l, I], i) => (
        <li key={`${l}-${i}`} className={red ? 'r' : ''}><I size={24} aria-hidden="true" /> {l}</li>
      ))}
    </ul>
  );
  return (
    <div className="ol-marq" style={{ overflow: 'hidden' }}>
      <div className={`ol-track slow${rev ? ' rev' : ''}`}>{list(false)}{list(true)}</div>
    </div>
  );
}

function Systems() {
  return (
    <section className="ol-sec ol-gray" aria-labelledby="sistemi-title">
      <div className="ol-wrap">
        <div className="ol-card ol-center">
          <Reveal>
            <span className="ol-hand">Integrazioni</span>
            <h2 id="sistemi-title" className="ol-h2 sm" style={{ maxWidth: '12em', margin: '0 auto' }}>Si collega ai sistemi che avete già</h2>
            <p className="ol-lead" style={{ marginTop: 12 }}>I dati entrano da dove sono. I documenti escono dove servono.</p>
          </Reveal>
          <div className="ol-rows"><Row items={IN} /><Row items={OUT} rev red /></div>
          <Btn to="/soluzioni">Tutte le soluzioni</Btn>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Risultati */
const PICKS = [
  { slug: 'aswo', fig: '1.000' },
  { slug: 'facq', fig: '95%' },
  { slug: 'philips-massive', fig: '20+' },
  { slug: 'vadigran', fig: '5.000' },
];

function Results() {
  const [i, setI] = useState(0);
  const cases = PICKS.map((p) => ({ ...p, c: caseStudies.find((x) => x.slug === p.slug)! })).filter((x) => x.c);
  const n = cases.length;
  return (
    <section className="ol-sec" aria-labelledby="risultati-title">
      <div className="ol-wrap">
        <Reveal className="ol-center">
          <h2 id="risultati-title" className="ol-h2 sm">Cosa è successo a chi lo usa</h2>
        </Reveal>
        <div className="ol-car" role="group" aria-roledescription="carosello" aria-label="Casi di successo">
          <div className="ol-car-track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {cases.map((x, k) => (
              <article key={x.slug} className={`ol-slide s${k % 4}`} aria-hidden={k !== i} aria-label={`${k + 1} di ${n}`}>
                <span className="fig" aria-hidden="true">{x.fig}</span>
                <span className="pgs" aria-hidden="true"><i /><i /><i /></span>
                <div className="ol-quote">
                  <span className="who">{x.c.client}</span>
                  <h3 className="big">{x.c.title}</h3>
                  <p>{x.c.result}.</p>
                  <span className="sec">{x.c.sector} · {x.c.solution}</span>
                  <Link to={`/case-study/${x.slug}`} tabIndex={k === i ? 0 : -1}>Leggi il caso <ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="ol-car-ctl">
          <button type="button" className="nav" aria-label="Caso precedente" onClick={() => setI((v) => (v + n - 1) % n)}><ArrowLeft size={20} /></button>
          <div className="ol-dashes">
            {cases.map((x, k) => (
              <button key={x.slug} type="button" aria-label={`Vai al caso ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
            ))}
          </div>
          <button type="button" className="nav" aria-label="Caso successivo" onClick={() => setI((v) => (v + 1) % n)}><ArrowRight size={20} /></button>
        </div>
        <ul className="ol-grid-logos" aria-label={`${clients.length} marchi che ci autorizzano a citarli`}>
          {clients.map((c) => (
            <li key={c.name}><img src={c.src} alt={c.name} loading="lazy" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Articoli */
function PostArt({ k }: { k: number }) {
  if (k === 0)
    return (
      <svg viewBox="0 0 300 150" aria-hidden="true">
        <rect x="24" y="30" width="96" height="92" rx="8" fill="#fff" stroke="#e1e9ed" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x="36" y={46 + i * 18} width={72 - i * 8} height="6" rx="3" fill={i ? '#c9d3d8' : '#136c8d'} />)}
        <path d="M128 76h34" stroke="#2fa3c9" strokeWidth="3" strokeDasharray="4 5" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${170 + i * 36} ${28 + i * 6})`}>
            <rect width="62" height="86" rx="6" fill="#fff" stroke="#e1e9ed" /><rect x="8" y="10" width="46" height="30" rx="4" fill="#dceef5" /><rect x="8" y="50" width="34" height="5" rx="2.5" fill="#0b3b50" /><rect x="8" y="62" width="46" height="4" rx="2" fill="#c9d3d8" />
          </g>
        ))}
      </svg>
    );
  if (k === 1)
    return (
      <svg viewBox="0 0 300 150" aria-hidden="true">
        <circle cx="86" cy="75" r="34" fill="#fff" stroke="#e1e9ed" /><path d="M70 75h32M86 59v32" stroke="#136c8d" strokeWidth="5" strokeLinecap="round" />
        <path d="M134 68h36m-8-8 8 8-8 8M170 86h-36m8-8-8 8 8 8" stroke="#2fa3c9" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="186" y="34" width="70" height="84" rx="10" fill="#fff" stroke="#e1e9ed" />
        {[0, 1, 2].map((i) => <rect key={i} x="200" y={50 + i * 20} width="42" height="10" rx="5" fill={['#0b3b50', '#c92e27', '#136c8d'][i]} />)}
      </svg>
    );
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true">
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${40 + i * 124} 26)`}>
          <rect width="100" height="100" rx="8" fill="#fff" stroke="#e1e9ed" /><rect x="12" y="14" width="34" height="40" rx="4" fill="#dceef5" />
          <rect x="54" y="16" width="34" height="5" rx="2.5" fill="#0b3b50" /><rect x="54" y="28" width="26" height="4" rx="2" fill="#c9d3d8" /><rect x="54" y="38" width="30" height="4" rx="2" fill={i ? '#c92e27' : '#136c8d'} />
          <rect x="12" y="66" width="76" height="4" rx="2" fill="#c9d3d8" /><rect x="12" y="78" width="56" height="4" rx="2" fill="#c9d3d8" />
          <circle cx="92" cy="6" r="12" fill={i ? '#c92e27' : '#136c8d'} />
          <path d={i ? 'M87 1l10 10M97 1L87 11' : 'M86 6l4 4 8-8'} stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

function Posts() {
  // I tre più recenti, uno per ambito
  const seen = new Set<string>();
  const list = [...articles].sort((a, b) => b.date.localeCompare(a.date)).filter((a) => (seen.has(a.sector) ? false : (seen.add(a.sector), true))).slice(0, 3);
  const cat = (a: (typeof articles)[number]) => a.label ?? sectors.find((s) => s.slug === a.sector)?.nav ?? 'Guide';
  return (
    <section className="ol-sec ol-center" style={{ paddingTop: 0 }} aria-labelledby="articoli-title">
      <div className="ol-wrap">
        <Reveal>
          <span className="ol-hand">Articoli</span>
          <h2 id="articoli-title" className="ol-h2 sm">Guide per chi deve decidere</h2>
        </Reveal>
        <div className="ol-posts">
          {list.map((a, k) => (
            <Reveal key={a.slug}>
              <Link to={`/articoli/${a.slug}`} className="ol-post">
                <span className="thumb"><PostArt k={k} /></span>
                <span className="ol-cat">{cat(a)}</span>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
                <span className="ol-more">Leggi l’articolo <span className="ol-dot" aria-hidden="true"><ArrowRight size={16} /></span></span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: 48 }}><Btn to="/articoli" kind="line">Tutti gli articoli</Btn></div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Domande */
function Questions() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section id="domande" className="ol-sec ol-gray ol-center" aria-labelledby="domande-title">
      <Head><script type="application/ld+json">{JSON.stringify(schema)}</script></Head>
      <div className="ol-wrap">
        <Reveal>
          <span className="ol-hand">Domande frequenti</span>
          <h2 id="domande-title" className="ol-h2 sm">Quello che ci chiedono alla prima telefonata</h2>
        </Reveal>
        <div className="ol-faq">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span aria-hidden="true"><Plus size={18} /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Chiusura e piede */
function End() {
  const groups = [
    { label: 'Settori', links: sectors.map((s) => ({ t: s.nav, to: `/settori/${s.slug}` })) },
    { label: 'Soluzioni', links: [...solutions.map((s) => ({ t: s.short, to: `/soluzioni/${s.slug}` })), { t: 'Tutti i prodotti', to: '/prodotti' }] },
    { label: 'Azienda', links: [{ t: 'Chi siamo', to: '/azienda' }, { t: 'Case study', to: '/case-study' }, { t: 'Articoli', to: '/articoli' }, { t: 'Contatti', to: '/contatti' }] },
  ];
  return (
    <section className="ol-end ol-center" aria-labelledby="fine-title">
      <div className="ol-wrap">
        <Reveal>
          <h2 id="fine-title">Volete vederlo sui vostri dati?<br />Bastano 30 minuti</h2>
          <Btn to={DEMO} kind="white">Prenota una demo</Btn>
        </Reveal>
        <dl className="ol-counts">
          <div><dt>Anni di progetti</dt><dd><Count to={new Date().getFullYear() - company.since} /></dd></div>
          <div><dt>Marchi che ci autorizzano a citarli</dt><dd><Count to={clients.length} /></dd></div>
          <div><dt>Software in catalogo</dt><dd><Count to={products.length} /></dd></div>
          <div><dt>Lingue dallo stesso modello</dt><dd><Count to={20} suffix="+" /></dd></div>
        </dl>
      </div>
      <footer className="ol-foot">
        <div className="ol-foot-grid">
          <div>
            <img src={LOGO} alt={`${company.name}, ${company.tagline}`} width={303} height={59} />
            <p className="about">Dal {company.since} software e servizi per generare, convertire, distribuire e proteggere i documenti aziendali.</p>
            <div className="ol-soc">
              <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (si apre in una nuova scheda)"><Linkedin size={20} aria-hidden="true" /></a>
              <a href={company.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube (si apre in una nuova scheda)"><Youtube size={20} aria-hidden="true" /></a>
            </div>
          </div>
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.links.map((l) => <li key={l.t}><Link to={l.to}>{l.t}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>Contatti</h2>
            <ul>
              <li><a href={company.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17} aria-hidden="true" />{company.address}, {company.city}</a></li>
              <li><a href={company.phoneHref}><Phone size={17} aria-hidden="true" />{company.phone}</a></li>
              <li><a href={`mailto:${company.emailSales}`}><Mail size={17} aria-hidden="true" />{company.emailSales}</a></li>
              <li><a href={`mailto:${company.emailSupport}`}><Mail size={17} aria-hidden="true" />{company.emailSupport} (assistenza)</a></li>
            </ul>
          </div>
        </div>
        <div className="ol-legal">
          <span>© {new Date().getFullYear()} {company.legalName} · P.IVA e C.F. {company.vat} · Capitale sociale {company.capital} · {company.register} · {company.rea}</span>
          <span style={{ display: 'flex', gap: 20 }}>
            <a href={company.privacy} target="_blank" rel="noopener noreferrer">Privacy policy</a>
            <a href={company.cookie} target="_blank" rel="noopener noreferrer">Cookie policy</a>
          </span>
        </div>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ Pagina */
export default function HomeTest() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name}><img src={c.src} alt={hidden ? '' : c.name} /></li>
      ))}
    </ul>
  );
  return (
    <div className="ol">
      <Seo description="Cataloghi, listini e comunicazioni ai clienti generati in automatico dai vostri dati, con software installato nei vostri server. Shazam I.T., Forlì, dal 1993." />
      <section className="ol-hero ol-center" aria-labelledby="hero-title">
        <div className="ol-wrap">
          <h1 id="hero-title" className="ol-h1">
            Il dato cambia, il documento si aggiorna <span className="ol-grad">da solo</span>
          </h1>
          <p className="ol-lead">
            Cataloghi e listini per l’arredo, estratti conto e comunicazioni per banche e assicurazioni, generati dai dati del vostro gestionale. Il software resta nei vostri server.
          </p>
          <div className="ol-cta-row">
            <Btn to={DEMO}>Prenota 30 minuti</Btn>
            <Btn to="/soluzioni" kind="line">Scopri le soluzioni</Btn>
          </div>
        </div>
        <div className="ol-logos ol-marq" aria-label={`${clients.length} marchi che ci autorizzano a citarli`}>
          <div className="ol-track">{row(false)}{row(true)}</div>
        </div>
        <div className="ol-wrap"><HeroMock /></div>
      </section>
      <PrimaDopo />
      <Method />
      <Change />
      <DarkPanel />
      <Roles />
      <Systems />
      <Results />
      <Posts />
      <Questions />
      <End />
    </div>
  );
}
