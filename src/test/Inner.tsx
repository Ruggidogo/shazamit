/**
 * Blocchi delle pagine interne nel linguaggio della home (ramo test-layout-home).
 * Regola SEO: i testi, i titoli e i link arrivano dai dati e restano quelli già pubblicati; qui cambia solo la forma.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Minus, Phone } from 'lucide-react';
import type { CaseStudy, Product } from '@/data/site';
import { company, productSlug } from '@/data/site';
import type { Article } from '@/data/articles';
import { sectors } from '@/data/sectors';
import { Btn, Label, More, OUT, PICKS, PostArt, Reveal, Row, Scene } from './HomeTest';

type Step = { title: string; text: string };

/** Radice: porta variabili e stile della home dentro una pagina interna. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="ol sz pg">{children}</div>;
}

function Head({ label, title, id, lead, onInk, small }: { label?: string; title: ReactNode; id: string; lead?: ReactNode; onInk?: boolean; small?: boolean }) {
  return (
    <Reveal>
      {label && <Label onInk={onInk}>{label}</Label>}
      <h2 id={id} className={`ol-h2${small ? ' sm' : ''}`}>{title}</h2>
      {lead && <p className="ol-lead pg-lead">{lead}</p>}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Documenti del settore */
export function Chips({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section className="pg-chips" aria-labelledby={id}>
      <div className="ol-wrap">
        <h2 id={id} className="sz-label">{title}</h2>
        <ul>
          {items.map((d) => <li key={d}><Check size={16} aria-hidden="true" /> {d}</li>)}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Bottone verso pagina interna, email o telefono */
function Go({ to, children }: { to: string; children: ReactNode }) {
  if (/^(mailto:|tel:|https?:)/.test(to)) {
    return (
      <a href={to} className="ol-btn red">
        {children}
        <span className="ol-arrow" aria-hidden="true"><ArrowRight size={20} /></span>
      </a>
    );
  }
  return <Btn to={to}>{children}</Btn>;
}

/* ---------------------------------------------------------------- Schede (numerate o no) sotto un titolo */
export function Pains({ id, anchor, label, title, lead, cta, items, plain, white }: {
  id: string; anchor?: string; label?: string; title: string; lead?: string; cta?: { to: string; text: string }; items: Step[]; plain?: boolean; white?: boolean;
}) {
  return (
    <Scene>
      <section id={anchor} className={white ? 'ol-sec' : 'ol-sec ol-gray'} aria-labelledby={id}>
        <div className="ol-wrap">
          <Head label={label} title={title} id={id} lead={lead} />
          {cta && <div className="pg-gap"><Go to={cta.to}>{cta.text}</Go></div>}
          <ol className={`pg-tiles${items.length === 2 ? ' two' : ''}`}>
            {items.map((p, i) => (
              <li key={p.title}>
                <Reveal className="sz-tile pg-tile">
                  {!plain && <span className="pg-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Fascia blu notte con punti */
export function PointsBand({ id, label, title, items }: { id: string; label: string; title: string; items: Step[] }) {
  return (
    <Scene>
      <section className="ol-sec pg-tight" aria-labelledby={id}>
        <div className="ol-wrap">
          <div className="sz-cta">
            <Reveal>
              <Label onInk>{label}</Label>
              <h2 id={id}>{title}</h2>
            </Reveal>
            <ul className="sz-next">
              {items.map((x, i) => (
                <li key={x.title}><span aria-hidden="true">{i + 1}</span><div><h3 className="pg-point">{x.title}</h3><p>{x.text}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Riquadro azzurro con invito */
export function Callout({ id, anchor, label, title, text, cta }: { id: string; anchor?: string; label: string; title: string; text: string; cta: { to: string; text: string } }) {
  return (
    <Scene>
      <section id={anchor} className="ol-sec" aria-labelledby={id}>
        <div className="ol-wrap">
          <Reveal className="pg-callout">
            <div>
              <Label>{label}</Label>
              <h2 id={id} className="ol-h2 sm">{title}</h2>
              <p className="ol-lead pg-lead">{text}</p>
            </div>
            <Go to={cta.to}>{cta.text}</Go>
          </Reveal>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Area di prodotto con i suoi software */
export function ProductArea({ anchor, n, title, text, to, items, gray }: { anchor: string; n: string; title: string; text: string; to: string; items: Product[]; gray?: boolean }) {
  return (
    <section id={anchor} className={gray ? 'ol-sec ol-gray' : 'ol-sec'} aria-labelledby={`${anchor}-title`}>
      <div className="ol-wrap pg-area">
        <Reveal>
          <Label>{n}</Label>
          <h2 id={`${anchor}-title`} className="ol-h2 sm">{title}</h2>
          <p className="ol-lead pg-lead">{text}</p>
          <div className="pg-gap"><More to={to}>Scopri la soluzione</More></div>
        </Reveal>
        <ul className="pg-list">
          {items.map((p) => (
            <li key={p.name}>
              <Reveal className="sz-tile pg-prod">
                <article id={productSlug(p.name)}>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="pg-row">
                    <Btn to={`/contatti?richiesta=prodotto&prodotto=${encodeURIComponent(p.name)}`} kind="line" small>Richiedi informazioni</Btn>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Numero in grande su fondo blu notte (solo dati già pubblicati). */
export function BigFigure({ fig, unit }: { fig: string; unit: string }) {
  return <div className="pg-figure"><span>{fig}</span><small>{unit}</small></div>;
}

/* ---------------------------------------------------------------- Testo a sinistra, grafica a destra */
export function Split({ id, label, title, paragraphs, art, dark, big }: { id: string; label?: string; title: string; paragraphs: string[]; art?: ReactNode; dark?: boolean; big?: boolean }) {
  return (
    <Scene>
      <section className="ol-sec" aria-labelledby={id}>
        <div className={`ol-wrap pg-split${art ? '' : ' solo'}`}>
          <Reveal>
            {label && <Label>{label}</Label>}
            <h2 id={id} className={big ? 'ol-h2' : 'ol-h2 sm'}>{title}</h2>
            <div className="pg-text">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          {art && <Reveal className={`pg-art${dark ? ' dark' : ''}`}><div aria-hidden="true">{art}</div></Reveal>}
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Senza / con: due schede affiancate */
export function Contrast({ labels, without, withs }: { labels: [string, string]; without: string[]; withs: string[] }) {
  return (
    <div className="ol-wrap">
      <div className="sz-ba pg-ba">
        <Reveal className="sz-ba-card old">
          <span className="sz-chip">{labels[0]}</span>
          <ul>{without.map((t) => <li key={t}><Minus size={18} aria-hidden="true" /> {t}</li>)}</ul>
        </Reveal>
        <span className="sz-ba-arrow" aria-hidden="true"><ArrowRight size={22} /></span>
        <Reveal className="sz-ba-card new">
          <span className="sz-chip on">{labels[1]}</span>
          <ul>{withs.map((t) => <li key={t}><Check size={18} aria-hidden="true" /> {t}</li>)}</ul>
        </Reveal>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Come funziona: passi che avanzano da soli */
function PaneFlow({ steps, on }: { steps: Step[]; on: number }) {
  return (
    <div className="sz-card pg-flow">
      {steps.map((s, i) => (
        <div key={s.title} className={i === on ? 'cur' : i < on ? 'done' : ''}>
          <span>{i < on ? <Check size={15} /> : i + 1}</span>
          <b>{s.title}</b>
        </div>
      ))}
    </div>
  );
}

export function PaneOut() {
  return (
    <div className="sz-card pg-out">
      <Row items={OUT} />
      <Row items={OUT} rev red />
    </div>
  );
}

export function Steps({ id, anchor, label, title, steps, panes, cta }: {
  id: string; anchor?: string; label: string; title: string; steps: Step[];
  /** Grafica per ciascun passo; dove manca si usa lo schema generico dei passi. */
  panes?: ((on: boolean) => ReactNode | null)[];
  cta?: { to: string; text: string };
}) {
  const [on, setOn] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const t = window.setTimeout(() => setOn((v) => (v + 1) % steps.length), 8000);
    return () => window.clearTimeout(t);
  }, [on, inView, reduce, steps.length]);
  return (
    <Scene>
      <section id={anchor} className="ol-sec ol-gray" aria-labelledby={id}>
        <div ref={ref} className="ol-wrap ol-roles sz-how">
          <div>
            <Head label={label} title={title} id={id} />
            <ol className="ol-acc sz-steps">
              {steps.map((r, i) => (
                <li key={r.title} className={i === on ? 'on' : ''}>
                  {i === on && inView && <span key={`${on}`} className="bar" />}
                  <h3 className="pg-step">
                    <button type="button" aria-expanded={i === on} onClick={() => setOn(i)}>
                      <span className="sz-num">{i + 1}</span>
                      <b>{r.title}</b>
                    </button>
                  </h3>
                  <div className="body"><div><p>{r.text}</p></div></div>
                </li>
              ))}
            </ol>
            {cta && <div className="pg-gap"><Btn to={cta.to}>{cta.text}</Btn></div>}
          </div>
          <div className="sz-panes" aria-hidden="true">
            {steps.map((r, i) => {
              const custom = panes?.[i]?.(on === i && inView);
              return <div key={r.title} className={on === i ? 'on' : ''}>{custom ?? <PaneFlow steps={steps} on={i} />}</div>;
            })}
          </div>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Funzionalità: griglia di tessere */
export function Caps({ id, label, title, items }: { id: string; label: string; title: string; items: string[] }) {
  return (
    <Scene>
      <section className="ol-sec" aria-labelledby={id}>
        <div className="ol-wrap">
          <Head label={label} title={title} id={id} />
          <ul className="pg-caps">
            {items.map((c, i) => (
              <li key={c}>
                <Reveal className="pg-cap">
                  <span className="pg-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <p>{c}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Prodotti */
export function ProductCards({ id, label, title, items }: { id: string; label: string; title: string; items: Product[] }) {
  return (
    <Scene>
      <section className="ol-sec ol-gray" aria-labelledby={id}>
        <div className="ol-wrap">
          <Head label={label} title={title} id={id} />
          <ul className="pg-prods">
            {items.map((p) => (
              <li key={p.name}>
                <Reveal className="sz-tile pg-prod">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="pg-row">
                    <Btn to={`/contatti?richiesta=prodotto&prodotto=${encodeURIComponent(p.name)}`} kind="line" small>Richiedi informazioni</Btn>
                    <More to={`/prodotti#${productSlug(p.name)}`}>Nel catalogo</More>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Casi: schede con il numero in grande */
export function CaseCards({ id, anchor, gray, label, title, note, cases, children }: { id: string; anchor?: string; gray?: boolean; label?: string; title: string; note?: string; cases: CaseStudy[]; children?: ReactNode }) {
  return (
    <Scene>
      <section id={anchor} className={gray ? 'ol-sec ol-gray' : 'ol-sec'} aria-labelledby={id}>
        <div className="ol-wrap">
          <div className="sz-headrow">
            <Head label={label} title={title} id={id} />
            {note && <p className="pg-note">{note}</p>}
          </div>
          {children}
          {cases.length > 0 && (
            <ul className="sz-cases pg-cases">
              {cases.map((c) => {
                const pick = PICKS.find((x) => x.slug === c.slug);
                return (
                  <li key={c.slug}>
                    <Reveal>
                      <Link to={`/case-study/${c.slug}`} className="sz-case">
                        {pick && <span className="fig">{pick.fig}<small>{pick.unit}</small></span>}
                        <span className="who">{c.client === 'Caso SecureDocs' ? c.sector : c.client}</span>
                        <h3>{c.title}</h3>
                        <p>{c.result}.</p>
                        <span className="pg-read">Leggi il case study</span>
                        <span className="go" aria-hidden="true"><ArrowRight size={20} /></span>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </Scene>
  );
}

export function Logos({ items }: { items: { name: string; src: string }[] }) {
  return (
    <ul className="pg-logos">
      {items.map((c) => <li key={c.name}><img src={c.src} alt={c.name} loading="lazy" /></li>)}
    </ul>
  );
}

/* ---------------------------------------------------------------- Fascia blu notte con elenco di link */
export function LinkBand({ id, label, title, lead, items, children }: { id: string; label: string; title: string; lead?: string; items: { to: string; title: string; text: string }[]; children?: ReactNode }) {
  return (
    <Scene>
      <section className="ol-sec pg-tight" aria-labelledby={id}>
        <div className="ol-wrap">
          <div className="sz-band">
            <Head label={label} title={title} id={id} lead={lead} onInk small />
            <ul className="sz-sols pg-two">
              {items.map((x) => (
                <li key={x.to}>
                  <Link to={x.to}>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                    <span className="go" aria-hidden="true"><ArrowRight size={18} /></span>
                  </Link>
                </li>
              ))}
              {children}
            </ul>
          </div>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Articoli collegati */
export function PostCards({ items, title = 'Approfondimenti' }: { items: Article[]; title?: string }) {
  if (items.length === 0) return null;
  const cat = (a: Article) => a.label ?? sectors.find((s) => s.slug === a.sector)?.nav ?? 'Guide';
  return (
    <Scene>
      <section className="ol-sec pg-tight" aria-labelledby="articoli-title">
        <div className="ol-wrap">
          <Head label="Articoli" title={title} id="articoli-title" small />
          <ul className="ol-posts pg-posts">
            {items.map((a, k) => (
              <li key={a.slug}>
                <Reveal>
                  <Link to={`/articoli/${a.slug}`} className="ol-post">
                    <span className="thumb"><PostArt k={k % 3} /></span>
                    <span className="ol-cat">{cat(a)}</span>
                    <h3>{a.title}</h3>
                    <p>{a.description}</p>
                    <span className="ol-more">Leggi l’articolo <span className="ol-dot" aria-hidden="true"><ArrowRight size={16} /></span></span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Scene>
  );
}

/* ---------------------------------------------------------------- Offerta di chiusura */
export function Offer({ id, label, title, text, cta, to }: { id: string; label: string; title: string; text: string; cta: string; to: string }) {
  return (
    <Scene>
      <section className="ol-sec" aria-labelledby={id}>
        <div className="ol-wrap">
          <div className="sz-cta">
            <Reveal>
              <Label onInk>{label}</Label>
              <h2 id={id}>{title}</h2>
              <p className="ol-lead">{text}</p>
              <div className="ol-cta-row pg-start">
                <Btn to={to}>{cta}</Btn>
                <a className="sz-call" href={company.phoneHref}><Phone size={18} aria-hidden="true" /> Chiama {company.phone}</a>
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
    </Scene>
  );
}

/* ---------------------------------------------------------------- Pagina successiva */
export function NextLink({ aria, label, title, to }: { aria: string; label: string; title: string; to: string }) {
  return (
    <nav aria-label={aria} className="pg-next">
      <div className="ol-wrap">
        <Link to={to}>
          <span><span className="sz-label">{label}</span><b>{title}</b></span>
          <span className="go" aria-hidden="true"><ArrowRight size={22} /></span>
        </Link>
      </div>
    </nav>
  );
}

/* ---------------------------------------------------------------- Scheda di un caso */
export function CaseFigure({ slug }: { slug: string }) {
  const pick = PICKS.find((x) => x.slug === slug);
  if (!pick) return null;
  return (
    <div className="pg-figure" aria-hidden="true">
      <span>{pick.fig}</span>
      <small>{pick.unit}</small>
    </div>
  );
}

export function CaseBody({ c }: { c: CaseStudy }) {
  return (
    <>
      <section className="ol-sec pg-tight">
        <div className="ol-wrap pg-case">
          <Reveal>
            <h2 className="ol-h2 sm">Il contesto</h2>
            <div className="pg-text"><p>{c.intro}</p></div>
          </Reveal>
          <Reveal className="pg-side">
            <dl>
              <div><dt>Settore</dt><dd>{c.sector}</dd></div>
              <div><dt>Soluzione</dt><dd>{c.solution}</dd></div>
            </dl>
            <p>Vuoi un risultato simile? Concordiamo un webinar, una demo o un Try-and-Buy.</p>
            <Btn to={`/contatti?richiesta=demo&prodotto=${encodeURIComponent(c.solution)}`}>Richiedi una demo</Btn>
          </Reveal>
        </div>
      </section>
      <Scene>
        <section className="ol-sec ol-gray">
          <div className="ol-wrap">
            <Reveal><h2 className="ol-h2 sm">Le sfide</h2></Reveal>
            <ol className="pg-tiles">
              {c.challenges.map((ch, i) => (
                <li key={ch.title}>
                  <Reveal className="sz-tile pg-tile">
                    <span className="pg-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{ch.title}</h3>
                    <p>{ch.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Scene>
      <Scene>
        <section className="ol-sec">
          <div className={`ol-wrap pg-split${c.quote ? '' : ' solo'}`}>
            <Reveal>
              <h2 className="ol-h2 sm">Il risultato</h2>
              <div className="pg-text"><p>{c.outcome}</p></div>
            </Reveal>
            {c.quote && (
              <Reveal className="pg-quote">
                <figure>
                  <blockquote>“{c.quote.text}”</blockquote>
                  <figcaption>{c.quote.author}</figcaption>
                </figure>
              </Reveal>
            )}
          </div>
        </section>
      </Scene>
    </>
  );
}

/* ---------------------------------------------------------------- Elenco completo degli articoli */
export function PostGrid({ items }: { items: Article[] }) {
  const cat = (a: Article) => sectors.find((s) => s.slug === a.sector)?.nav ?? a.label ?? 'Guide';
  return (
    <section className="ol-sec pg-tight" aria-label="Elenco articoli">
      <div className="ol-wrap">
        <ul className="ol-posts pg-posts">
          {items.map((a, k) => (
            <li key={a.slug}>
              <Reveal>
                <Link to={`/articoli/${a.slug}`} className="ol-post">
                  <span className="thumb"><PostArt k={k % 3} /></span>
                  <span className="ol-cat">{cat(a)}</span>
                  <h2 className="pg-post-h">{a.title}</h2>
                  <p>{a.description}</p>
                  <span className="ol-more">Leggi l’articolo <span className="ol-dot" aria-hidden="true"><ArrowRight size={16} /></span></span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
