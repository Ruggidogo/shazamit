import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { sectors } from '@/data/sectors';
import { SectorIllustration } from '../illustrations/SectorIllustration';
import { SectionHeading } from '../ui/SectionHeading';
import { Spotlight } from '../ui/spotlight';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';

/**
 * I due settori in cui siamo specialisti. Due pannelli affiancati, ciascuno con l'oggetto
 * del suo mondo (il catalogo, l'estratto conto) che si aggiorna da solo.
 */
export function Sectors() {
  return (
    <section id="settori" aria-labelledby="settori-title" className="section-y bg-surface">
      <div className="container-site">
        <SectionHeading
          id="settori-title"
          index="02"
          eyebrow="Per chi lavoriamo"
          title="Due mondi, lo stesso principio: il documento nasce dai dati."
          intro="Trent’anni di progetti ci hanno portato dove il nostro lavoro fa più differenza: i cataloghi di chi produce e le comunicazioni di chi gestisce denaro."
        />
        <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {sectors.map((s) => (
            <RevealItem as="li" key={s.slug} className="on-ink relative isolate flex flex-col overflow-hidden rounded-xl bg-ink p-6 lg:p-8">
              <Spotlight size={420} />
              <SectorIllustration slug={s.slug} />
              <p className="eyebrow mt-8 text-accent-on-ink">{s.eyebrow}</p>
              <h3 className="mt-4 text-h3 text-on-ink">{s.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.documents.slice(0, 4).map((d) => (
                  <li key={d} className="rounded-full border border-border-on-ink px-3 py-1 text-caption text-on-ink-subtle">
                    {d}
                  </li>
                ))}
              </ul>
              <Reveal className="mt-auto pt-8">
                <Link
                  to={`/settori/${s.slug}`}
                  className="inline-flex cursor-pointer items-center gap-2 py-3 font-medium text-accent-on-ink underline-offset-4 transition-colors hover:text-accent-on-ink-hover hover:underline"
                >
                  {s.nav}: come lavoriamo <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </Reveal>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
