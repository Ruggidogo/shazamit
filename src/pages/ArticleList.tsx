import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { articles } from '@/data/articles';
import { sectorBySlug } from '@/data/sectors';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern';
import { Seo } from '@/lib/seo';

export default function ArticleList() {
  const list = [...articles].sort((x, y) => y.date.localeCompare(x.date));
  return (
    <>
      <Seo title="Articoli e guide sull’automazione documentale" description="Guide pratiche su cataloghi e listini automatici, documenti ai clienti, conversione AFP, gestione documentale e stampa anticontraffazione." />
      <header className="on-ink relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
        <AnimatedGridPattern />
        <Reveal className="container-site relative">
          <p className="eyebrow text-accent-on-ink">Articoli</p>
          <h1 className="mt-4 max-w-prose text-h1 text-on-ink">Guide pratiche sui documenti che si fanno da soli.</h1>
        </Reveal>
      </header>
      <section className="section-y bg-surface" aria-label="Elenco articoli">
        <RevealGroup as="ul" className="container-site flex flex-col border-t">
          {list.map((a) => (
            <RevealItem as="li" key={a.slug} className="border-b">
              <Link to={`/articoli/${a.slug}`} className="group flex cursor-pointer flex-col gap-2 py-8 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <div>
                  <p className="eyebrow text-accent">{sectorBySlug(a.sector)?.nav ?? a.label}</p>
                  <h2 className="mt-2 text-h3 text-fg transition-colors group-hover:text-accent">{a.title}</h2>
                  <p className="mt-2 max-w-prose text-fg-muted">{a.description}</p>
                </div>
                <ArrowRight size={24} aria-hidden="true" className="shrink-0 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
