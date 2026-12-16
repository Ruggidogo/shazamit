import type { Article } from '@/data/articles';
import { Page, PostCards } from '@/test/Inner';

/** Elenco di articoli collegati: dà a ogni articolo link interni dalle pagine che trattano lo stesso tema. */
export function RelatedArticles({ items, title = 'Approfondimenti' }: { items: Article[]; title?: string; className?: string }) {
  if (items.length === 0) return null;
  return (
    <Page>
      <PostCards items={items} title={title} />
    </Page>
  );
}
