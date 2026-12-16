import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Article } from '@/data/articles';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';

/** Elenco di articoli collegati: dà a ogni articolo link interni dalle pagine che trattano lo stesso tema. */
export function RelatedArticles({ items, title = 'Approfondimenti', className = 'bg-canvas' }: { items: Article[]; title?: string; className?: string }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="articoli-title" className={`section-y border-t ${className}`}>
      <div className="container-site">
        <Reveal>
          <p className="eyebrow text-accent">Articoli</p>
          <h2 id="articoli-title" className="mt-4 text-h2 text-fg">{title}</h2>
        </Reveal>
        <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <RevealItem as="li" key={a.slug}>
              <Link to={`/articoli/${a.slug}`} className="group flex h-full cursor-pointer flex-col justify-between gap-8 glow-card rounded-xl border bg-surface p-6 hover:border-border-strong">
                <div>
                  <h3 className="text-h4 text-fg">{a.title}</h3>
                  <p className="mt-4 text-fg-muted">{a.description}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-medium text-accent underline-offset-4 group-hover:underline">
                  Leggi l’articolo <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
