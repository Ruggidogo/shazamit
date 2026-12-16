import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { caseAreas, caseStudies } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';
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

      {caseAreas.map((a, i) => (
        <section key={a.id} id={a.id} aria-labelledby={`${a.id}-title`} className={i % 2 === 0 ? 'section-y bg-surface' : 'section-y bg-canvas'}>
          <div className="container-site">
            <Reveal>
              <h2 id={`${a.id}-title`} className="text-h2 text-fg">{a.label}</h2>
            </Reveal>
            <RevealGroup as="ul" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {caseStudies.filter((c) => c.area === a.id).map((c) => (
                <RevealItem as="li" key={c.slug}>
                  <Link
                    to={`/case-study/${c.slug}`}
                    className="group flex h-full cursor-pointer flex-col justify-between gap-8 glow-card rounded-xl border bg-surface p-6 hover:border-border-strong lg:p-8"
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
          </div>
        </section>
      ))}
      <FinalCta />
    </>
  );
}
