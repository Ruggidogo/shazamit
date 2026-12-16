import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { caseStudies, clients, products, productSlug } from '@/data/site';
import { solutions } from '@/data/solutions';
import { sectorBySlug, sectors } from '@/data/sectors';
import { DarkPageHeader } from '@/components/DarkPageHeader';
import { FlowDiagram } from '@/components/FlowDiagram';
import { SectorIllustration } from '@/components/illustrations/SectorIllustration';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern';
import { DataToDocument } from '@/components/sections/DataToDocument';
import { company } from '@/data/site';
import { Seo } from '@/lib/seo';
import { articlesFor } from '@/data/articles';
import { RelatedArticles } from '@/components/sections/RelatedArticles';
import NotFound from './NotFound';

export default function SectorPage() {
  const { slug } = useParams();
  const s = sectorBySlug(slug);
  if (!s) return <NotFound />;

  const other = sectors.find((x) => x.slug !== s.slug)!;
  const refs = s.references.map((n) => clients.find((c) => c.name === n)!).filter(Boolean);
  const cases = s.caseSlugs.map((c) => caseStudies.find((x) => x.slug === c)!).filter(Boolean);
  const sols = s.solutions.map((x) => solutions.find((y) => y.slug === x)!).filter(Boolean);
  const prods = s.products.map((n) => products.find((p) => p.name === n)!).filter(Boolean);

  return (
    <>
      <Seo title={s.seoTitle} description={s.seoDescription} />
      <DarkPageHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} aside={<SectorIllustration slug={s.slug} />}>
        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <ButtonLink to={s.offer.to} variant="onInk">
            {s.offer.cta}
          </ButtonLink>
          <ButtonLink to="#come-funziona" variant="onInkSecondary">
            Come funziona
          </ButtonLink>
        </div>
      </DarkPageHeader>

      {/* Documenti del settore: una riga di "costole" come su uno scaffale */}
      <section aria-labelledby="documenti-title" className="border-b bg-surface">
        <div className="container-site py-12">
          <h2 id="documenti-title" className="eyebrow text-fg-muted">
            Documenti che automatizziamo
          </h2>
          <RevealGroup as="ul" className="mt-6 grid grid-cols-1 overflow-hidden rounded-xl border-l border-t md:grid-cols-5">
            {s.documents.map((d) => (
              <RevealItem as="li" key={d} className="border-b border-r px-4 py-6 font-display text-h4 text-fg">
                {d}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Problemi */}
      <section aria-labelledby="problemi-title" className="section-y bg-canvas">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-accent">Il problema</p>
            <h2 id="problemi-title" className="mt-4 text-h2 text-fg">
              Quello che ci raccontano quando ci chiamano.
            </h2>
          </Reveal>
          <RevealGroup as="ol" className="border-t lg:col-span-8">
            {s.pains.map((p) => (
              <RevealItem as="li" key={p.title} className="grid grid-cols-1 gap-2 border-b py-8 md:grid-cols-12 md:gap-8">
                <h3 className="text-h4 text-fg md:col-span-5">{p.title}</h3>
                <p className="text-body-lg text-secondary md:col-span-7">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Prima e dopo (21st.dev image-compare) */}
      <DataToDocument slug={s.slug} />

      {/* Promessa */}
      <section aria-labelledby="promessa-title" className="section-y bg-canvas">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 id="promessa-title" className="text-h1 text-fg">
              {s.promise.title}
            </h2>
          </Reveal>
          <Reveal className="flex flex-col gap-6 text-body-lg text-secondary lg:col-span-5 lg:col-start-8">
            {s.promise.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Come funziona */}
      <section id="come-funziona" aria-labelledby="come-title" className="on-ink section-y relative overflow-hidden bg-ink">
        <AnimatedGridPattern />
        <div className="container-site relative">
          <Reveal>
            <p className="eyebrow text-accent-on-ink">Come funziona</p>
            <h2 id="come-title" className="mt-4 max-w-prose text-h2 text-on-ink">
              Dai vostri dati al documento finito.
            </h2>
          </Reveal>
          <div className="mt-12 lg:mt-16">
            <FlowDiagram steps={s.flow} />
          </div>
        </div>
      </section>

      {/* Referenze */}
      <section aria-labelledby="referenze-title" className="section-y bg-canvas">
        <div className="container-site">
          <Reveal className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
            <h2 id="referenze-title" className="text-h2 text-fg">
              {refs.length > 0 ? 'Chi lo fa già con noi' : 'Con chi lavoriamo'}
            </h2>
            <p className="text-caption text-fg-muted">{company.name} vende, installa e assiste direttamente: nessun intermediario.</p>
          </Reveal>
          {refs.length > 0 ? (
            <RevealGroup as="ul" className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border-l border-t md:grid-cols-3 lg:grid-cols-6">
              {refs.map((c) => (
                <RevealItem as="li" key={c.name} className="flex items-center justify-center border-b border-r bg-surface p-6">
                  <img src={c.src} alt={c.name} loading="lazy" className="h-12 w-auto max-w-full object-contain" />
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <Reveal className="mt-8 max-w-prose text-body-lg text-secondary">
              <p>{s.referencesNote}</p>
            </Reveal>
          )}

          {cases.length > 0 && (
            <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {cases.map((c) => (
                <RevealItem as="li" key={c.slug}>
                  <Link
                    to={`/case-study/${c.slug}`}
                    className="group flex h-full cursor-pointer flex-col justify-between gap-8 glow-card rounded-xl border bg-surface p-6 hover:border-border-strong"
                  >
                    <div>
                      <p className="eyebrow text-accent">{c.client === 'Caso SecureDocs' ? c.sector : c.client}</p>
                      <h3 className="mt-4 text-h4 text-fg">{c.title}</h3>
                      <p className="mt-4 text-fg-muted">{c.result}.</p>
                    </div>
                    <span className="inline-flex items-center gap-2 font-medium text-accent underline-offset-4 group-hover:underline">
                      Leggi il case study <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      {/* Soluzioni e prodotti */}
      <section aria-labelledby="software-title" className="section-y border-t bg-surface">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-accent">Il software</p>
            <h2 id="software-title" className="mt-4 text-h2 text-fg">
              Installato da noi, nei vostri server.
            </h2>
            <p className="mt-6 text-body-lg text-fg-muted">
              {prods.map((p) => p.name).join(', ')}. Analisi, installazione, formazione e assistenza di primo e secondo livello in italiano.
            </p>
          </Reveal>
          <RevealGroup as="ul" className="border-t lg:col-span-8">
            {sols.map((x) => (
              <RevealItem as="li" key={x.slug} className="border-b">
                <Link to={`/soluzioni/${x.slug}`} className="group flex cursor-pointer items-start justify-between gap-6 py-8">
                  <span>
                    <span className="block font-display text-h3 text-fg transition-colors group-hover:text-accent">{x.title}</span>
                    <span className="mt-2 block max-w-prose text-fg-muted">{x.tagline}</span>
                  </span>
                  <ArrowRight size={24} aria-hidden="true" className="mt-2 shrink-0 text-accent" />
                </Link>
              </RevealItem>
            ))}
            {prods.map((p) => (
              <li key={p.name} className="sr-only">
                <Link to={`/prodotti#${productSlug(p.name)}`}>{p.name}</Link>
              </li>
            ))}
          </RevealGroup>
        </div>
      </section>

      <RelatedArticles items={articlesFor((a) => a.sector === s.slug)} title="Guide per il vostro settore" />

      {/* Offerta */}
      <section aria-labelledby="offerta-title" className="on-ink section-y relative overflow-hidden bg-ink">
        <AnimatedGridPattern />
        <Reveal className="container-site relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent-on-ink">30 minuti, senza impegno</p>
            <h2 id="offerta-title" className="mt-4 text-h1 text-on-ink">
              {s.offer.title}
            </h2>
            <p className="mt-6 max-w-prose text-body-lg text-on-ink-subtle">{s.offer.text}</p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <ButtonLink to={s.offer.to} variant="onInk" className="w-full">
              {s.offer.cta}
            </ButtonLink>
            <ButtonLink to={company.phoneHref} variant="onInkSecondary" className="w-full">
              Chiama {company.phone}
            </ButtonLink>
          </div>
        </Reveal>
      </section>

      <nav aria-label="Altro settore" className="border-t bg-surface">
        <Link to={`/settori/${other.slug}`} className="group container-site flex cursor-pointer items-center justify-between gap-6 py-12">
          <span>
            <span className="eyebrow block text-fg-muted">L’altro settore che seguiamo</span>
            <span className="mt-2 block font-display text-h3 text-fg transition-colors group-hover:text-accent">{other.nav}</span>
          </span>
          <ArrowRight size={24} aria-hidden="true" className="shrink-0 text-accent" />
        </Link>
      </nav>
    </>
  );
}
