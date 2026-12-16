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
  Armchair, ArrowRight, BedDouble, Building2, Check, ChevronsRight, Code2, Database, FileSpreadsheet,
  FileText, Globe, Landmark, Languages, LampFloor, Layers, Linkedin, Mail, MapPin, Menu, Phone, Plus,
  Printer, RefreshCw, Server, Sofa, Table2, Wand2, X, Youtube, FileOutput,
} from 'lucide-react';
import { caseStudies, clients, company, nav } from '@/data/site';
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

const ITEMS = [
  { icon: Armchair, name: 'Poltrona Lido', code: 'LD-0412', fin: 'Rovere', prices: [459, 489] },
  { icon: Sofa, name: 'Divano Riva 3 posti', code: 'RV-2203', fin: 'Tessuto B', prices: [1890, 1940] },
  { icon: LampFloor, name: 'Lampada Stelo', code: 'ST-0098', fin: 'Ottone', prices: [312, 298] },
  { icon: BedDouble, name: 'Letto Brera', code: 'BR-1160', fin: 'Noce', prices: [1240, 1310] },
  { icon: Table2, name: 'Tavolo Asse 200', code: 'AS-2000', fin: 'Rovere', prices: [980, 1025] },
];
const eur = (n: number) => `€ ${n.toLocaleString('it-IT')},00`;


const MAP = [
  ['ART_COD', 'Codice articolo'],
  ['DESCR_IT', 'Descrizione'],
  ['FIN_COD', 'Finitura'],
  ['PRZ_LIST', 'Prezzo di listino'],
  ['IMG_PATH', 'Immagine'],
  ['DIM_LxPxH', 'Misure'],
  ['LINGUA', 'Lingua'],
];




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


const CLIENTI = [
  { n: 'Cliente 004512', d: 'Conto corrente · 38 movimenti' },
  { n: 'Cliente 004513', d: 'Conto corrente · 12 movimenti' },
  { n: 'Cliente 004514', d: 'Deposito titoli · 7 movimenti' },
  { n: 'Cliente 004515', d: 'Polizza vita · quietanza' },
  { n: 'Cliente 004516', d: 'Conto corrente · 54 movimenti' },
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
  // Il più recente di ciascun ambito: arredo, banche e assicurazioni, gestione documentale
  const byDate = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const list = (['arredo-design', 'banche-assicurazioni', 'documentale'] as const).map((k) => byDate.find((a) => a.sector === k)).filter((a): a is (typeof articles)[number] => !!a);
  const cat = (a: (typeof articles)[number]) => a.label ?? sectors.find((s) => s.slug === a.sector)?.nav ?? 'Guide';
  return (
    <section className="ol-sec" style={{ paddingTop: 0 }} aria-labelledby="articoli-title">
      <div className="ol-wrap">
        <Reveal>
          <Label>Articoli</Label>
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


/* ================================================================== Seconda versione: struttura nostra */

function Label({ children, onInk }: { children: ReactNode; onInk?: boolean }) {
  return <span className={`sz-label${onInk ? ' ink' : ''}`}>{children}</span>;
}

/* ------------------------------------------------------------------ Testata: una sola barra */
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
        <div className="ol-pill sz-bar">
          <Link to="/" aria-label={`${company.name}, torna alla home`}>
            <img src={LOGO} alt={`${company.name}, ${company.tagline}`} width={303} height={59} />
          </Link>
          <nav aria-label="Principale" className="ol-nav">
            {main.map((n) => (
              <Link key={n.to} to={n.to}>{n.label}</Link>
            ))}
          </nav>
          <span className="sz-bar-end">
            <a className="ol-link" href={company.phoneHref}><Phone size={15} aria-hidden="true" /> {company.phone}</a>
            <Btn to={DEMO} small>Prova gratuita</Btn>
            <button type="button" className="ol-menu-btn" aria-expanded={open} aria-label={open ? 'Chiudi il menu' : 'Apri il menu'} onClick={() => setOpen((v) => !v)}>
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </span>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu" className="ol-drawer">
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
          <Link to={DEMO}>Prova gratuita</Link>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ Apertura: promessa a sinistra, prova a destra */
function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [flash, setFlash] = useState(-1);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2800);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  useEffect(() => {
    if (tick === 0) return;
    setFlash((tick - 1) % ITEMS.length);
    const id = window.setTimeout(() => setFlash(-1), 1700);
    return () => window.clearTimeout(id);
  }, [tick]);
  // Ogni giro cambia il prezzo di un articolo: la riga del listino lo segue
  const price = (i: number) => ITEMS[i].prices[Math.floor((tick + ITEMS.length - 1 - i) / ITEMS.length) % 2];
  const last = tick === 0 ? 0 : (tick - 1) % ITEMS.length;

  return (
    <div ref={ref} className="sz-stage" role="img" aria-label="Dimostrazione: un prezzo cambia nei dati del gestionale e il listino impaginato si aggiorna da solo">
      <div className="sz-data" aria-hidden="true">
        <div className="ol-col-h"><span className="sz-src"><Database size={13} /> Il vostro gestionale</span><span>{ITEMS.length} articoli</span></div>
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
      <svg className="sz-wire" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M6 20c60 0 40 80 108 80" />
        <circle r="4"><animateMotion dur="2.8s" repeatCount="indefinite" path="M6 20c60 0 40 80 108 80" /></circle>
      </svg>
      <div className="sz-paper ol-page" aria-hidden="true">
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
      <motion.div key={tick} className="sz-toast" aria-hidden="true" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <RefreshCw size={15} /> {tick === 0 ? 'Listino allineato ai dati' : `${ITEMS[last].code} aggiornato: pagina rigenerata`}
      </motion.div>
    </div>
  );
}

function Hero() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name}><img src={c.src} alt={hidden ? '' : c.name} /></li>
      ))}
    </ul>
  );
  return (
    <section className="sz-hero" aria-labelledby="hero-title">
      <div className="ol-wrap sz-hero-grid">
        <div>
          <Label>Shazam I.T. · Forlì, dal {company.since}</Label>
          <h1 id="hero-title" className="sz-h1">
            <span className="sz-h1-kw">Automazione documentale<span className="sz-sr">: </span></span>
            Il dato cambia, il documento si aggiorna{' '}
            <span className="sz-mark">
              da solo
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9c40-6 78-7 118-4 26 2 50 3 76-1" /></svg>
            </span>
          </h1>
          <p className="ol-lead">
            Cataloghi e listini per l’arredo, estratti conto e comunicazioni per banche e assicurazioni, generati dai dati del vostro gestionale. Il software resta nei vostri server.
          </p>
          <div className="ol-cta-row" style={{ justifyContent: 'flex-start' }}>
            <Btn to={DEMO}>Prova gratuita su un vostro documento</Btn>
            <Btn to="#come-funziona" kind="line">Guardate come funziona</Btn>
          </div>
          <ul className="sz-checks">
            {['Installato nei vostri server', 'Clienti con noi dal 1999', 'Assistenza diretta, in italiano'].map((t) => (
              <li key={t}><Check size={16} aria-hidden="true" /> {t}</li>
            ))}
          </ul>
        </div>
        <HeroDemo />
      </div>
      <div className="ol-wrap sz-trust">
        <p>{clients.length} marchi italiani che ci autorizzano a citarli</p>
        <div className="ol-logos ol-marq"><div className="ol-track">{row(false)}{row(true)}</div></div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Oggi / Con Shazam, per settore */
type Sit = { id: string; tab: string; before: [string, string]; after: [string, string]; docsBefore: string[]; docsAfter: string[] };
const SITS: Record<'arredo' | 'banche', Sit[]> = {
  arredo: [
    {
      id: 'listini', tab: 'Il listino cambia',
      before: ['Il listino cambia, il lavoro ricomincia', 'Ogni aggiornamento di prezzi o di gamma costringe a rifare a mano decine di pagine, con il rischio di pubblicare un prezzo sbagliato.'],
      after: ['Il listino si rigenera dai dati', 'Prezzi e articoli arrivano dal gestionale e si impaginano da soli. Nessuno li ricopia, quindi nessuno li sbaglia.'],
      docsBefore: ['listino_v3.indd', 'listino_DEF.pdf', 'prezzi_new.xlsx', 'listino_DEF2.pdf', 'export_ok.indd'],
      docsAfter: ['Listino Italia', 'Listino export', 'Netto rivenditori', 'Catalogo', 'Schede tecniche'],
    },
    {
      id: 'lingue', tab: 'Un nuovo mercato',
      before: ['Una versione per ogni mercato', 'Un nuovo paese significa un nuovo listino, una nuova valuta, nuove traduzioni. Le versioni si moltiplicano più in fretta di chi le cura.'],
      after: ['Un modello, tutte le lingue', 'Lingue, valute e listini per paese escono dagli stessi modelli. Le traduzioni stanno nel database e si riusano.'],
      docsBefore: ['cat_EN_old.pdf', 'cat_DE_bozza', 'cat_FR_v2.pdf', 'cat_ES_??.indd', 'cat_IT_def.pdf'],
      docsAfter: ['Italiano', 'English', 'Deutsch', 'Français', 'Español'],
    },
    {
      id: 'modifiche', tab: 'Una correzione',
      before: ['Una correzione, dieci file da riaprire', 'Cambia una finitura o un codice e va corretto in ogni catalogo, listino e scheda che lo contiene. Uno sfugge sempre.'],
      after: ['Si corregge una volta sola', 'Modificate il dato dove nasce. Tutti i documenti che lo usano si aggiornano alla generazione successiva.'],
      docsBefore: ['catalogo.indd', 'listino.indd', 'scheda_412.pdf', 'offerta.docx', 'export.indd'],
      docsAfter: ['Catalogo', 'Listino', 'Scheda tecnica', 'Offerta', 'Export'],
    },
    {
      id: 'grafici', tab: 'Lo studio grafico',
      before: ['Grafici usati come dattilografi', 'Chi dovrebbe curare l’immagine del marchio passa le giornate a ricopiare codici, misure e prezzi dal gestionale all’impaginato.'],
      after: ['Il grafico torna a fare il grafico', 'Disegna i modelli una volta. Le pagine si compongono da sole e, se serve, escono anche in InDesign per i ritocchi.'],
      docsBefore: ['pag_012.indd', 'pag_013.indd', 'pag_014.indd', 'pag_015.indd', 'pag_016.indd'],
      docsAfter: ['Modello A', 'Modello B', 'Tabelle', 'Copertine', 'Indici'],
    },
  ],
  banche: [
    {
      id: 'comunicazioni', tab: 'Le comunicazioni periodiche',
      before: ['Mille comunicazioni controllate a mano', 'Estratti conto, lettere e polizze preparati con passaggi manuali e verificati uno a uno prima che partano.'],
      after: ['Ogni documento nasce dal dato', 'Ogni comunicazione si compone con i dati del destinatario, dentro la vostra infrastruttura, senza far uscire un dato.'],
      docsBefore: ['lettera_1.doc', 'ec_marzo.txt', 'polizza_bz.doc', 'avviso_v4.doc', 'ec_aprile.txt'],
      docsAfter: ['Estratti conto', 'Lettere', 'Polizze', 'Avvisi', 'Rendiconti'],
    },
    {
      id: 'stampe', tab: 'I flussi AFP',
      before: ['Stampe legate a sistemi di ieri', 'Flussi AFP e formati legacy che girano solo su certe stampanti e che nessuno vuole più toccare.'],
      after: ['AFP convertito, senza riscrivere', 'I flussi IBM AFP diventano PCL, PostScript e PDF. I documenti restano gli stessi, cambiano le strade che possono prendere.'],
      docsBefore: ['job_0412.afp', 'spool_A.afp', 'overlay.ovl', 'job_0413.afp', 'spool_B.afp'],
      docsAfter: ['PDF', 'PCL', 'PostScript', 'Archivio', 'Stampa'],
    },
    {
      id: 'canali', tab: 'Carta, PDF, email',
      before: ['Un giro diverso per ogni canale', 'La stampa segue una strada, il PDF un’altra, l’invio elettronico una terza. Ogni modifica va fatta tre volte.'],
      after: ['Un solo flusso per tutti i canali', 'Lo stesso documento esce su carta, in PDF e per l’invio elettronico, composto una volta sola dagli stessi dati.'],
      docsBefore: ['stampa.job', 'pdf_batch.cmd', 'mail_out.csv', 'stampa2.job', 'archivio.bat'],
      docsAfter: ['Carta', 'PDF', 'Email', 'Portale', 'Archivio'],
    },
  ],
};

function Docs({ names, neat }: { names: string[]; neat?: boolean }) {
  return (
    <div className={`sz-docs${neat ? ' neat' : ''}`} aria-hidden="true">
      {names.map((n, i) => (
        <div key={i} className="ol-doc"><div className="pg"><u /><s /><s /><s /><s /></div>{n}</div>
      ))}
    </div>
  );
}

function BeforeAfter() {
  const [sec, setSec] = useState<'arredo' | 'banche'>('arredo');
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const list = SITS[sec];
  const d = list[Math.min(i, list.length - 1)];
  const anim = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay } });
  return (
    <section className="ol-sec" aria-labelledby="ba-title">
      <div className="ol-wrap">
        <div className="sz-headrow">
          <Reveal>
            <Label>Il problema</Label>
            <h2 id="ba-title" className="ol-h2">Cataloghi, listini ed estratti conto: oggi a mano, domani dai dati</h2>
          </Reveal>
          <div className="sz-seg" role="group" aria-label="Settore">
            {([['arredo', 'Arredo e design', Armchair], ['banche', 'Banche e assicurazioni', Landmark]] as const).map(([k, l, I]) => (
              <button key={k} type="button" aria-pressed={sec === k} onClick={() => { setSec(k); setI(0); }}><I size={17} aria-hidden="true" /> {l}</button>
            ))}
          </div>
        </div>
        <div className="ol-tabs sz-left" role="tablist" aria-label="Situazioni tipiche">
          {list.map((p, k) => (
            <button key={p.id} type="button" role="tab" id={`ba-tab-${p.id}`} aria-selected={k === i} aria-controls="ba-panel" className="ol-tab" onClick={() => setI(k)}>{p.tab}</button>
          ))}
        </div>
        <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${d.id}`} className="sz-ba">
          <motion.div key={`o-${d.id}`} className="sz-ba-card old" {...anim(0)}>
            <span className="sz-chip">Oggi</span>
            <Docs names={d.docsBefore} />
            <h3>{d.before[0]}</h3>
            <p>{d.before[1]}</p>
          </motion.div>
          <span className="sz-ba-arrow" aria-hidden="true"><ArrowRight size={22} /></span>
          <motion.div key={`n-${d.id}`} className="sz-ba-card new" {...anim(0.25)}>
            <span className="sz-chip on">Con Shazam</span>
            <Docs names={d.docsAfter} neat />
            <h3>{d.after[0]}</h3>
            <p>{d.after[1]}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Come funziona: tre passaggi */
const STEPS = [
  { t: 'Colleghiamo i dati che avete già', p: 'Articoli, finiture, prezzi e anagrafiche restano nell’ERP, nel PIM, nel database o in Excel. Nessun gestionale da cambiare.' },
  { t: 'Disegniamo i modelli insieme a voi', p: 'Pochi modelli definiscono una volta per tutte layout, tabelle e regole di impaginazione, con l’immagine che il vostro marchio richiede.' },
  { t: 'Da lì ogni modifica rigenera i documenti', p: 'Cambiate un dato dove nasce: cataloghi, listini e comunicazioni che lo usano si ricompongono, in ogni lingua.' },
];

function PaneMap({ on }: { on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) { setN(0); return; }
    const id = window.setInterval(() => setN((x) => (x >= MAP.length ? x : x + 1)), 380);
    return () => window.clearInterval(id);
  }, [on]);
  return (
    <div className="sz-card ol-map sz-map">
      <div className="ol-map-top"><span><FileSpreadsheet size={13} /> Sorgente: gestionale</span><span className="go"><Wand2 size={13} /> Abbina da solo</span></div>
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
  );
}

function PaneTemplate({ on }: { on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) { setN(0); return; }
    const id = window.setInterval(() => setN((x) => (x >= 4 ? x : x + 1)), 650);
    return () => window.clearInterval(id);
  }, [on]);
  const slot = (k: number, label: string, cls: string, filled: ReactNode) => (
    <div className={`sz-slot ${cls}${n > k ? ' full' : ''}`}>{n > k ? filled : <span>{`{ ${label} }`}</span>}</div>
  );
  return (
    <div className="sz-tpl">
      <div className="sz-tpl-page">
        {slot(0, 'Immagine', 'img', <Armchair size={54} strokeWidth={1.2} />)}
        {slot(1, 'Nome articolo', 'name', <b>Poltrona Lido</b>)}
        {slot(2, 'Tabella varianti', 'tab', (
          <table><tbody>
            <tr><td>LD-0412</td><td>Rovere</td><td>€ 459,00</td></tr>
            <tr><td>LD-0413</td><td>Noce</td><td>€ 489,00</td></tr>
            <tr><td>LD-0414</td><td>Laccato</td><td>€ 512,00</td></tr>
          </tbody></table>
        ))}
        {slot(3, 'Note e misure', 'note', <em>L 78 · P 74 · H 72 cm. Rivestimento sfoderabile.</em>)}
      </div>
      <ul className="sz-rules">
        <li><Layers size={15} /> Modello «Scheda prodotto»</li>
        <li><Table2 size={15} /> Tabella: una riga per variante</li>
        <li><Languages size={15} /> Testi dalla lingua scelta</li>
      </ul>
    </div>
  );
}

function PaneChange({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 6 : 0);
  useEffect(() => {
    if (!on || reduce) { if (!reduce) setStep(0); return; }
    const id = window.setInterval(() => setStep((s) => (s >= 7 ? 0 : s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [on, reduce]);
  const changed = step >= 2;
  return (
    <div className="sz-change">
      <div className="ol-prod">
        <ChairArt wood={changed ? '#6b4a2f' : '#b8875a'} />
        <p className="ol-prod-name">Poltrona Lido</p>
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
            <b className="t">Rigenerazione</b>
            <ul>
              <li className={step >= 4 ? 'done' : ''}><Check size={16} /> Catalogo, in tutte le lingue</li>
              <li className={step >= 5 ? 'done' : ''}><Check size={16} /> Listino Italia ed export</li>
              <li className={step >= 6 ? 'done' : ''}><Check size={16} /> Scheda tecnica LD-0412</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function How() {
  const [on, setOn] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setTimeout(() => setOn((v) => (v + 1) % STEPS.length), 8000);
    return () => window.clearTimeout(id);
  }, [on, inView, reduce]);
  return (
    <section id="come-funziona" className="ol-sec ol-gray" aria-labelledby="how-title">
      <div ref={ref} className="ol-wrap ol-roles sz-how">
        <div>
          <Reveal>
            <Label>Come funziona</Label>
            <h2 id="how-title" className="ol-h2">Come funziona l’automazione documentale, in tre passaggi</h2>
          </Reveal>
          <ol className="ol-acc sz-steps">
            {STEPS.map((r, i) => (
              <li key={r.t} className={i === on ? 'on' : ''}>
                {i === on && inView && <span key={`${on}`} className="bar" />}
                <button type="button" aria-expanded={i === on} onClick={() => setOn(i)}>
                  <span className="sz-num">{i + 1}</span>
                  <b>{r.t}</b>
                </button>
                <div className="body"><div><p>{r.p}</p></div></div>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 28 }}><Btn to={DEMO}>Vedetelo sui vostri dati</Btn></div>
        </div>
        <div className="sz-panes" aria-hidden="true">
          <div className={on === 0 ? 'on' : ''}><PaneMap on={on === 0 && inView} /></div>
          <div className={on === 1 ? 'on' : ''}><PaneTemplate on={on === 1 && inView} /></div>
          <div className={on === 2 ? 'on' : ''}><PaneChange on={on === 2 && inView} /></div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ I due settori */
function StatementMini() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? 3 : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setN((x) => (x >= 6 ? 0 : x + 1)), 900);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  const cur = Math.min(Math.max(n - 1, 0), 3);
  return (
    <div ref={ref} className="sz-mini" aria-hidden="true">
      <div className="sz-mini-list">
        {CLIENTI.slice(0, 4).map((c, i) => (
          <div key={c.n} className={`ol-row${i === n - 1 ? ' flash' : ''}`}>
            <span className="th"><Building2 size={15} /></span>
            <span style={{ minWidth: 0 }}><b>{c.n}</b><em>{c.d}</em></span>
            <span className={`ol-st${i < n ? ' ok' : ''}`}>{i < n ? 'Composto' : 'In coda'}</span>
          </div>
        ))}
      </div>
      <div className="ol-page">
        <div className="ph"><b>Estratto conto</b><span>3° trim.</span></div>
        <p style={{ fontSize: 10.5, color: '#4f6470', marginBottom: 6 }}>Gentile <b style={{ color: '#10222b' }}>{CLIENTI[cur].n}</b></p>
        <table><tbody>
          <tr><td>02/07</td><td>Bonifico</td><td>+ {1200 + cur * 150},00</td></tr>
          <tr><td>28/08</td><td>Addebito carta</td><td>- {312 + cur * 21},45</td></tr>
          <tr><td>15/09</td><td>Stipendio</td><td>+ {1950 + cur * 90},00</td></tr>
        </tbody></table>
        <div className="ol-sum"><span>Saldo</span><span>€ {(12480 + cur * 1375).toLocaleString('it-IT')},35</span></div>
      </div>
    </div>
  );
}

function Sectors() {
  const [a, b] = sectors;
  return (
    <section className="ol-sec" aria-labelledby="set-title">
      <div className="ol-wrap">
        <Reveal>
          <Label>Per chi lavoriamo</Label>
          <h2 id="set-title" className="ol-h2" style={{ maxWidth: '16em' }}>Due mondi, lo stesso principio: il documento nasce dai dati</h2>
        </Reveal>
        <div className="sz-sectors">
          <Reveal className="sz-sector a">
            <div className="art"><RoleArt i={0} /></div>
            <span className="sz-chip on">{a.eyebrow}</span>
            <h3>{a.title}</h3>
            <ul className="sz-tags">{a.documents.slice(0, 4).map((d) => <li key={d}>{d}</li>)}</ul>
            <More to={`/settori/${a.slug}`}>Come lavoriamo per l’arredo</More>
          </Reveal>
          <Reveal className="sz-sector b">
            <div className="art"><StatementMini /></div>
            <span className="sz-chip ink">{b.eyebrow}</span>
            <h3>{b.title}</h3>
            <ul className="sz-tags">{b.documents.slice(0, 4).map((d) => <li key={d}>{d}</li>)}</ul>
            <More to={`/settori/${b.slug}`}>Come lavoriamo per banche e assicurazioni</More>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Perché Shazam */
function Why() {
  return (
    <section className="ol-sec ol-gray" aria-labelledby="why-title">
      <div className="ol-wrap">
        <Reveal>
          <Label>Perché Shazam</Label>
          <h2 id="why-title" className="ol-h2" style={{ maxWidth: '15em' }}>I dati restano vostri. Il lavoro pesante lo facciamo noi.</h2>
        </Reveal>
        <div className="sz-bento">
          <Reveal className="sz-tile t1">
            <div>
              <Server size={26} aria-hidden="true" />
              <h3>Installato nei vostri server</h3>
              <p>Il software gira nella vostra infrastruttura e i dati restano dove sono oggi. Per Paris, se lo preferite, esiste anche la versione cloud.</p>
            </div>
            <div className="art" aria-hidden="true"><RoleArt i={1} /></div>
          </Reveal>
          <Reveal className="sz-tile t2">
            <Phone size={26} aria-hidden="true" />
            <h3>Un solo interlocutore, dal {company.since}</h3>
            <p>Analisi, installazione, formazione e assistenza: risponde {company.name}, direttamente e in italiano.</p>
            <a className="sz-tel" href={company.phoneHref}>{company.phone}</a>
            <small>{company.hours}</small>
          </Reveal>
          <Reveal className="sz-tile t3">
            <FileText size={26} aria-hidden="true" />
            <h3>Prima si prova, poi si compra</h3>
            <p>Demo personalizzate, prove di fattibilità e Try-and-Buy sui vostri file. Partiamo sempre da un vostro documento reale, non da un esempio di fantasia.</p>
            <More to={DEMO}>Portateci un documento</More>
          </Reveal>
          <Reveal className="sz-tile t4">
            <Database size={26} aria-hidden="true" />
            <h3>Si collega ai sistemi che avete già</h3>
            <p>I dati entrano da dove sono. I documenti escono dove servono.</p>
            <div className="ol-rows"><Row items={IN} /><Row items={OUT} rev red /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Soluzioni */
const SOL: Record<string, string> = {
  'database-publishing': 'Cataloghi, listini e schede prodotto impaginati in automatico a partire dai dati.',
  'pim-dam': 'Dati e immagini di prodotto in un unico punto, collegati a cataloghi e sito.',
  'documenti-dati-variabili': 'Estratti conto, comunicazioni e lettere personalizzati per ogni destinatario.',
  'conversione-pdf': 'Flussi di stampa AFP, PCL e PostScript convertiti in PDF e negli altri formati.',
  'workflow-output-management': 'Approvazione, stampa di produzione e archiviazione dei documenti sotto controllo.',
  'sicurezza-documenti': 'Documenti protetti da falsificazioni e copie, su carta comune.',
};

function Solutions() {
  const list = Object.keys(SOL).map((k) => solutions.find((x) => x.slug === k)).filter((x): x is (typeof solutions)[number] => !!x);
  return (
    <section className="ol-sec" style={{ paddingTop: 0 }} aria-labelledby="sol-title">
      <div className="ol-wrap">
        <div className="sz-band">
          <div className="sz-headrow">
            <Reveal>
              <Label onInk>Soluzioni</Label>
              <h2 id="sol-title" className="ol-h2 sm">Sei soluzioni di automazione documentale</h2>
            </Reveal>
            <Btn to="/soluzioni" kind="white" small>Tutte le soluzioni</Btn>
          </div>
          <ul className="sz-sols">
            {list.map((x) => (
              <li key={x.slug}>
                <Link to={`/soluzioni/${x.slug}`}>
                  <h3>{x.title}</h3>
                  <p>{SOL[x.slug]}</p>
                  <span className="go" aria-hidden="true"><ArrowRight size={18} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Casi */
const PICKS = [
  { slug: 'aswo', fig: '1.000', unit: 'pagine in 30 minuti' },
  { slug: 'facq', fig: '95%', unit: 'generato in automatico' },
  { slug: 'philips-massive', fig: '20+', unit: 'lingue, stesso modello' },
  { slug: 'vadigran', fig: '5.000', unit: 'articoli, una sola fonte' },
];

function Cases() {
  const cases = PICKS.map((p) => ({ ...p, c: caseStudies.find((x) => x.slug === p.slug)! })).filter((x) => x.c);
  return (
    <section className="ol-sec" aria-labelledby="casi-title">
      <div className="ol-wrap">
        <div className="sz-headrow">
          <Reveal>
            <Label>Risultati misurati sui progetti</Label>
            <h2 id="casi-title" className="ol-h2">Casi di successo: cataloghi e listini generati dai dati</h2>
          </Reveal>
          <Btn to="/case-study" kind="line">Tutti i casi</Btn>
        </div>
        <div className="sz-cases">
          {cases.map((x) => (
            <Reveal key={x.slug}>
              <Link to={`/case-study/${x.slug}`} className="sz-case">
                <span className="fig">{x.fig}<small>{x.unit}</small></span>
                <span className="who">{x.c.client} · {x.c.solution}</span>
                <h3>{x.c.title}</h3>
                <p>{x.c.sector}</p>
                <span className="go" aria-hidden="true"><ArrowRight size={20} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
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
    <section id="domande" className="ol-sec ol-gray" aria-labelledby="domande-title">
      <Head><script type="application/ld+json">{JSON.stringify(schema)}</script></Head>
      <div className="ol-wrap sz-faq">
        <Reveal>
          <Label>Domande frequenti</Label>
          <h2 id="domande-title" className="ol-h2 sm">Quello che ci chiedono alla prima telefonata</h2>
          <p className="ol-lead" style={{ margin: '16px 0 24px' }}>La vostra domanda non c’è? Scriveteci o chiamate: risponde chi segue i progetti.</p>
          <More to="/contatti">Scriveteci</More>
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
    <>
      <section className="ol-sec" aria-labelledby="fine-title">
        <div className="ol-wrap">
          <div className="sz-cta">
            <Reveal>
              <Label onInk>Da dove si comincia</Label>
              <h2 id="fine-title">Mezz’ora su un vostro documento reale</h2>
              <p className="ol-lead">Portate un catalogo, un listino o una comunicazione ai clienti. Vi diciamo quanto se ne può automatizzare.</p>
              <div className="ol-cta-row" style={{ justifyContent: 'flex-start' }}>
                <Btn to={DEMO}>Prova gratuita su un vostro documento</Btn>
                <a className="sz-call" href={company.phoneHref}><Phone size={18} aria-hidden="true" /> {company.phone}</a>
              </div>
            </Reveal>
            <ol className="sz-next">
              {[
                ['Ci mostrate il documento', 'E da dove arrivano oggi i dati che contiene.'],
                ['Vi diciamo cosa si automatizza', 'E anche cosa no: meglio saperlo subito.'],
                ['Se ha senso, si prova', 'Studio di fattibilità e Try-and-Buy sui vostri file.'],
              ].map(([t, p], i) => (
                <li key={t}><span>{i + 1}</span><div><b>{t}</b><p>{p}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <footer className="sz-foot">
        <div className="ol-wrap">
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
                <p className="sz-foot-h">{g.label}</p>
                <ul>{g.links.map((l) => <li key={l.t}><Link to={l.to}>{l.t}</Link></li>)}</ul>
              </div>
            ))}
            <div>
              <p className="sz-foot-h">Contatti</p>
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
        </div>
      </footer>
    </>
  );
}

/* ------------------------------------------------------------------ Il filo del dato: scende con lo scorrimento */
function Thread() {
  const rail = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<number[]>([]);
  useEffect(() => {
    const el = rail.current;
    const root = el?.parentElement;
    if (!el || !root) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let labels: HTMLElement[] = [];
    let tops: number[] = [];
    let start = 0;
    let len = 0;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const prog = max > 0 ? Math.min(window.scrollY / max, 1) : 1;
      const rootTop = root.getBoundingClientRect().top + window.scrollY;
      const tip = still ? len : Math.max(0, Math.min(window.scrollY + window.innerHeight * (0.55 + 0.4 * prog) - rootTop - start, len));
      el.style.setProperty('--tip', `${tip}px`);
      el.style.setProperty('--k', len ? String(tip / len) : '0');
      const dots = el.querySelectorAll<HTMLElement>('.sz-node');
      tops.forEach((t, i) => {
        const on = t - start <= tip + 1;
        dots[i]?.classList.toggle('on', on);
        labels[i]?.classList.toggle('lit', on);
      });
    };
    const measure = () => {
      const rootTop = root.getBoundingClientRect().top;
      labels = Array.from(root.querySelectorAll<HTMLElement>(':scope > section')).map((sec) => sec.querySelector<HTMLElement>('.sz-label')).filter((x): x is HTMLElement => !!x);
      tops = labels.map((l) => l.getBoundingClientRect().top - rootTop + l.offsetHeight / 2);
      const foot = root.querySelector<HTMLElement>(':scope > footer');
      const end = foot ? foot.getBoundingClientRect().top - rootTop - 40 : root.offsetHeight;
      start = tops[0] ?? 0;
      len = Math.max(end - start, 0);
      el.style.top = `${start}px`;
      el.style.height = `${len}px`;
      setNodes((prev) => {
        const next = tops.map((t) => Math.round(t - start));
        return prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next;
      });
      paint();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => { window.dispatchEvent(new Event('scroll')); }, [nodes]);
  return (
    <div ref={rail} className="sz-thread" aria-hidden="true">
      <span className="sz-thread-line" />
      <span className="sz-thread-fill" />
      {nodes.map((t, i) => <span key={i} className="sz-node" style={{ top: t }} />)}
      <span className="sz-thread-tip" />
    </div>
  );
}

/* ------------------------------------------------------------------ Pagina */
export default function HomeTest() {
  return (
    <div className="ol sz">
      <Thread />
      <Seo description="Cataloghi, listini e comunicazioni ai clienti generati in automatico dai vostri dati, con software installato nei vostri server. Shazam I.T., Forlì, dal 1993." />
      <Hero />
      <BeforeAfter />
      <How />
      <Cases />
      <Sectors />
      <Solutions />
      <Why />
      <Posts />
      <Questions />
      <End />
    </div>
  );
}
