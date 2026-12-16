import { Link } from 'react-router-dom';
import { caseAreas, caseStudies } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { CaseCards, Page } from '@/test/Inner';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';

export default function CaseStudyList() {
  return (
    <>
      <Seo title="Case study di automazione documentale" description="Cataloghi da 1.000 pagine in 30 minuti, listini in più di 20 lingue, documenti protetti dalla contraffazione: i risultati reali delle soluzioni Shazam I.T." />
      <PageHeader
        eyebrow="Case study"
        title="Progetti reali, risultati misurabili."
        intro="Come aziende in Italia e in Europa hanno automatizzato e protetto i propri documenti con le soluzioni che distribuiamo."
      >
        <nav aria-label="Aree dei case study" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {caseAreas.map((a) => (
              <li key={a.id}>
                <Link to={`#${a.id}`} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border-on-ink px-4 font-medium text-on-ink transition-colors hover:border-accent-on-ink hover:text-accent-on-ink">
                  {a.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Page>
        {caseAreas.map((a, i) => (
          <CaseCards key={a.id} id={`${a.id}-title`} anchor={a.id} gray={i % 2 === 1} title={a.label} cases={caseStudies.filter((c) => c.area === a.id)} />
        ))}
      </Page>
      <FinalCta />
    </>
  );
}
