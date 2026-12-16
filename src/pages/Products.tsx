import { areas, products } from '@/data/site';
import { solutionByArea } from '@/data/solutions';
import { PageHeader } from '@/components/PageHeader';
import { Page, ProductArea } from '@/test/Inner';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';
import { Link } from 'react-router-dom';

export default function Products() {
  return (
    <>
      <Seo title="Software per i documenti aziendali" description="I software che Shazam I.T. distribuisce in esclusiva per l'Italia: database publishing, dati variabili, conversione, sicurezza e workflow." />
      <PageHeader
        eyebrow="Prodotti"
        title="Software di cui siamo distributori unici per l’Italia."
        intro="Soluzioni modulari e configurabili, disponibili con demo online o in sede, Try-and-Buy di 30 giorni, chiavi in mano o a noleggio operativo."
      >
        <nav aria-label="Aree di prodotto" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.id}>
                <Link to={`#${a.id}`} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border-on-ink px-4 font-medium text-on-ink transition-colors hover:border-accent-on-ink hover:text-accent-on-ink">
                  {a.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Page>
        {areas.map((a, i) => (
          <ProductArea
            key={a.id}
            anchor={a.id}
            n={String(i + 1).padStart(2, '0')}
            title={a.title}
            text={a.description}
            to={`/soluzioni/${solutionByArea(a.id).slug}`}
            items={products.filter((p) => p.area === a.id)}
            gray={i % 2 === 1}
          />
        ))}
      </Page>
      <FinalCta />
    </>
  );
}
