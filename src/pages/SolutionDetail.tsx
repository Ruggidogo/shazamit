import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseStudies, products } from '@/data/site';
import { solutions, solutionBySlug } from '@/data/solutions';
import { DarkPageHeader } from '@/components/DarkPageHeader';
import { SolutionPanel } from '@/components/sections/Solutions';
import { FinalCta } from '@/components/sections/FinalCta';
import { ButtonLink } from '@/components/ui/Button';
import { Seo } from '@/lib/seo';
import { articlesFor } from '@/data/articles';
import { Caps, CaseCards, Contrast, NextLink, Page, PostCards, ProductCards, Split, Steps } from '@/test/Inner';
import NotFound from './NotFound';

export default function SolutionDetail() {
  const { slug } = useParams();
  const s = solutionBySlug(slug);
  if (!s) return <NotFound />;

  const idx = solutions.indexOf(s);
  const next = solutions[(idx + 1) % solutions.length];
  const prods = s.products.map((n) => products.find((p) => p.name === n)!).filter(Boolean);
  const cases = s.caseSlugs.map((c) => caseStudies.find((x) => x.slug === c)!).filter(Boolean);
  const demo = `/contatti?richiesta=demo&prodotto=${encodeURIComponent(s.products[0])}`;

  return (
    <>
      <Seo title={s.title} description={s.tagline} />
      <DarkPageHeader
        eyebrow={
          <Link to="/soluzioni" className="inline-flex cursor-pointer items-center gap-2 py-3 text-accent-on-ink underline-offset-4 transition-colors hover:text-accent-on-ink-hover hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> Soluzioni · {s.number}
          </Link>
        }
        title={s.title}
        intro={s.tagline}
        aside={<SolutionPanel solution={s} linked={false} />}
      >
        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <ButtonLink to={demo} variant="onInk">
            Richiedi una demo
          </ButtonLink>
          <ButtonLink to="/contatti?richiesta=try-and-buy" variant="onInkSecondary">
            Prova 30 giorni
          </ButtonLink>
        </div>
      </DarkPageHeader>

      <Page>
        <Split id="perche-title" label="Perché serve" title={s.why.title} paragraphs={s.why.paragraphs} />
        {s.contrast && <Contrast labels={s.contrast.labels} without={s.contrast.without} withs={s.contrast.with} />}
        <Steps id="come-title" label="Come funziona" title="Dal dato al documento, in quattro passaggi." steps={s.flow} cta={{ to: demo, text: 'Richiedi una demo' }} />
        <Caps id="cosa-title" label="Cosa permette di fare" title="Funzionalità principali" items={s.capabilities} />
        <ProductCards id="prodotti-title" label="Prodotti" title="Il software della soluzione" items={prods} />
        {cases.length > 0 && <CaseCards id="casi-title" label="Case study" title="Chi la usa già" cases={cases} />}
        <PostCards items={articlesFor((a) => a.solution === s.slug)} title="Per approfondire" />
        <NextLink aria="Soluzione successiva" label={`Soluzione successiva · ${next.number}`} title={next.title} to={`/soluzioni/${next.slug}`} />
      </Page>
      <FinalCta />
    </>
  );
}
