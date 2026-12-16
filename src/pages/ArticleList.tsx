import { articles } from '@/data/articles';
import { Reveal } from '@/components/ui/Reveal';
import { Page, PostGrid } from '@/test/Inner';
import { Seo } from '@/lib/seo';

export default function ArticleList() {
  const list = [...articles].sort((x, y) => y.date.localeCompare(x.date));
  return (
    <>
      <Seo title="Articoli e guide sull’automazione documentale" description="Guide pratiche su cataloghi e listini automatici, documenti ai clienti, conversione AFP, gestione documentale e stampa anticontraffazione." />
      <header className="page-hero relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
        <Reveal className="container-site relative">
          <p className="eyebrow text-accent-on-ink">Articoli</p>
          <h1 className="mt-4 max-w-prose text-h1 text-on-ink">Guide pratiche sui documenti che si fanno da soli.</h1>
        </Reveal>
      </header>
      <Page>
        <PostGrid items={list} />
      </Page>
    </>
  );
}
