import { Link, useParams } from 'react-router-dom';
import { caseStudies, clients, company, products, productSlug } from '@/data/site';
import { solutions } from '@/data/solutions';
import { sectorBySlug, sectors } from '@/data/sectors';
import { DarkPageHeader } from '@/components/DarkPageHeader';
import { SectorIllustration } from '@/components/illustrations/SectorIllustration';
import { ButtonLink } from '@/components/ui/Button';
import { DataToDocument } from '@/components/sections/DataToDocument';
import { Seo } from '@/lib/seo';
import { articlesFor } from '@/data/articles';
import { Chips, CaseCards, LinkBand, Logos, NextLink, Offer, Page, Pains, PaneOut, PostCards, Split, Steps } from '@/test/Inner';
import { PaneChange, PaneMap, PaneTemplate, RoleArt, StatementMini } from '@/test/HomeTest';
import NotFound from './NotFound';

/** Campi dimostrativi per l'abbinamento dati-modello nel settore finanziario (solo illustrazione). */
const BANK_FIELDS = [
  ['NDG', 'Codice cliente'],
  ['INTEST', 'Intestatario'],
  ['RAPPORTO', 'Conto o polizza'],
  ['DT_VALUTA', 'Data valuta'],
  ['IMPORTO', 'Importo'],
  ['SALDO', 'Saldo finale'],
  ['CANALE', 'Canale di invio'],
] as const;

export default function SectorPage() {
  const { slug } = useParams();
  const s = sectorBySlug(slug);
  if (!s) return <NotFound />;

  const arredo = s.slug === 'arredo-design';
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

      <Page>
        <Chips id="documenti-title" title="Documenti che automatizziamo" items={s.documents} />
        <Pains id="problemi-title" label="Il problema" title="Quello che ci raccontano quando ci chiamano." items={s.pains} />
      </Page>

      {/* Prima e dopo: trascinando si passa dal dato al documento */}
      <DataToDocument slug={s.slug} />

      <Page>
        <Split id="promessa-title" title={s.promise.title} paragraphs={s.promise.paragraphs} big dark={!arredo} art={arredo ? <RoleArt i={0} /> : <StatementMini />} />
        <Steps
          id="come-title"
          anchor="come-funziona"
          label="Come funziona"
          title="Dai vostri dati al documento finito."
          steps={s.flow}
          cta={{ to: s.offer.to, text: s.offer.cta }}
          panes={
            arredo
              ? [(on) => <PaneMap on={on} />, (on) => <PaneTemplate on={on} />, (on) => <PaneChange on={on} />, () => <PaneOut />]
              : [(on) => <PaneMap on={on} rows={BANK_FIELDS} />, () => null, () => <div className="pg-art dark"><StatementMini /></div>, () => <PaneOut />]
          }
        />
        <CaseCards
          id="referenze-title"
          title={refs.length > 0 ? 'Chi lo fa già con noi' : 'Con chi lavoriamo'}
          note={`${company.name} vende, installa e assiste direttamente: nessun intermediario.`}
          cases={cases}
        >
          {refs.length > 0 ? <Logos items={refs} /> : <p className="ol-lead pg-lead">{s.referencesNote}</p>}
        </CaseCards>
        <LinkBand
          id="software-title"
          label="Il software"
          title="Installato da noi, nei vostri server."
          lead={`${prods.map((p) => p.name).join(', ')}. Analisi, installazione, formazione e assistenza di primo e secondo livello in italiano.`}
          items={sols.map((x) => ({ to: `/soluzioni/${x.slug}`, title: x.title, text: x.tagline }))}
        >
          {prods.map((p) => (
            <li key={p.name} className="sr-only">
              <Link to={`/prodotti#${productSlug(p.name)}`}>{p.name}</Link>
            </li>
          ))}
        </LinkBand>
        <PostCards items={articlesFor((a) => a.sector === s.slug)} title="Guide per il vostro settore" />
        <Offer id="offerta-title" label="30 minuti, senza impegno" title={s.offer.title} text={s.offer.text} cta={s.offer.cta} to={s.offer.to} />
        <NextLink aria="Altro settore" label="L’altro settore che seguiamo" title={other.nav} to={`/settori/${other.slug}`} />
      </Page>
    </>
  );
}
