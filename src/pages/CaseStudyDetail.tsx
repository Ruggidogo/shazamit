import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseAreas, caseStudies } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { CaseBody, CaseFigure, NextLink, Page } from '@/test/Inner';
import { PICKS } from '@/test/HomeTest';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';
import NotFound from './NotFound';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const c = caseStudies[index];
  if (!c) return <NotFound />;

  const area = caseAreas.find((a) => a.id === c.area)!;
  const next = caseStudies[(index + 1) % caseStudies.length];
  const hasFigure = PICKS.some((x) => x.slug === c.slug);
  const label = c.client === 'Caso SecureDocs' ? c.sector : c.client;

  return (
    <>
      <Seo title={c.client === 'Caso SecureDocs' || `${c.title} · ${c.client}`.length > 65 ? c.title : `${c.title} · ${c.client}`} description={`${c.result}. ${c.intro}`.slice(0, 155).replace(/\s+\S*$/, '') + '…'} />
      <article>
        <header className="page-hero relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
          <div className="container-site relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-7">
            <Link to={`/case-study#${c.area}`} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-on-ink px-4 font-medium text-on-ink transition-colors hover:border-accent-on-ink hover:text-accent-on-ink">
              <ArrowLeft size={16} aria-hidden="true" /> {area.label}
            </Link>
            <p className="eyebrow mt-8 text-accent-on-ink">
              {label}
            </p>
            <h1 className="mt-4 max-w-prose text-h1 text-on-ink">{c.title}</h1>
            <p className="mt-6 max-w-prose text-lead text-on-ink-subtle">{c.result}.</p>
          </Reveal>
          {hasFigure && (
            <Reveal className="page-stage lg:col-span-4 lg:col-start-9">
              <CaseFigure slug={c.slug} />
            </Reveal>
          )}
          </div>
        </header>

        <Page>
          <CaseBody c={c} />
        </Page>
      </article>

      <Page>
        <NextLink aria="Case study successivo" label="Prossimo case study" title={next.title} to={`/case-study/${next.slug}`} />
      </Page>
      <FinalCta />
    </>
  );
}
