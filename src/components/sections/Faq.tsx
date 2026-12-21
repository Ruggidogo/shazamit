import { Head } from 'vite-react-ssg';
import { company } from '@/data/site';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TextLink } from '../ui/TextLink';

/**
 * Domande frequenti a due colonne (impianto di 21st.dev @shadcn/dual-column-faq, accordion shadcn/ui).
 * Risposte solo da fatti verificati (design-system/CONTENUTI.md e schede di settore).
 * Le stesse domande escono come dati strutturati FAQPage per Google.
 */
export type FaqItem = { q: string; a: string };

const FAQS: FaqItem[] = [
  {
    q: 'I nostri dati escono dall’azienda?',
    a: 'No. Il software si installa nei vostri server e i dati restano dove sono oggi. Per Paris, se lo preferite, esiste anche la versione cloud.',
  },
  {
    q: 'Dobbiamo cambiare gestionale o ERP?',
    a: 'No. Ci colleghiamo ai dati che avete già: ERP, PIM, database o file Excel. Per ASWO, ad esempio, i dati arrivano dal database alimentato dall’AS/400.',
  },
  {
    q: 'Il nostro studio grafico può ancora mettere mano alle pagine?',
    a: 'Sì. Oltre al PDF per la tipografia e per il web, possiamo produrre file InDesign da ritoccare. Il grafico smette di ricopiare codici e prezzi e torna a curare l’immagine.',
  },
  {
    q: 'Possiamo provarlo prima di comprarlo?',
    a: 'Sì: demo personalizzate, prove di fattibilità e Try-and-Buy sui vostri file. Partiamo sempre da un vostro documento reale, non da un esempio di fantasia.',
  },
  {
    q: 'Gestite più lingue e più mercati?',
    a: 'Sì. Lingue, valute, listini per paese e per rivenditore escono dagli stessi modelli. Per Massive (Philips) i documenti marketing escono on demand in oltre 20 lingue.',
  },
  {
    q: 'Chi ci assiste dopo l’installazione?',
    a: `${company.name}, direttamente e in italiano: primo e secondo livello in sede o da remoto, terzo livello insieme ai produttori. Sono disponibili contratti con hotline 24/7.`,
  },
  {
    q: 'Abbiamo stampe in AFP o flussi legacy. Si possono riusare?',
    a: 'Sì. iConvert converte i flussi IBM AFP in PCL, PostScript e PDF; ReadyPDF e Rubika verificano, ottimizzano e rielaborano i PDF esistenti.',
  },
  {
    q: 'Da dove si comincia?',
    a: 'Da una call di mezz’ora su un vostro catalogo, listino o comunicazione. Vi diciamo quanto se ne può automatizzare; poi, se ha senso, studio di fattibilità e valutazione economica.',
  },
];

type FaqProps = {
  items?: FaqItem[];
  index?: string;
  eyebrow?: string;
  title?: string;
  className?: string;
};

export function Faq({
  items = FAQS,
  index = '05',
  eyebrow = 'Domande frequenti',
  title = 'Quello che ci chiedono alla prima telefonata.',
  className = 'bg-surface',
}: FaqProps = {}) {
  const columns = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section id="domande" aria-labelledby="domande-title" className={`section-y ${className}`}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Head>
      <div className="container-site">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="domande-title" index={index} eyebrow={eyebrow} title={title} className="lg:col-span-8" />
          <div className="lg:col-span-4 lg:pb-2">
            <TextLink to="/contatti?richiesta=demo">La vostra domanda non c’è? Scriveteci</TextLink>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-12">
          {columns.map((col, c) => (
            <Accordion key={c} type="multiple" className={c === 0 ? 'border-t border-ink' : 'border-ink md:border-t'}>
              <RevealGroup>
                {col.map((f) => (
                  <RevealItem key={f.q}>
                    <AccordionItem value={f.q}>
                      <AccordionTrigger>{f.q}</AccordionTrigger>
                      <AccordionContent>{f.a}</AccordionContent>
                    </AccordionItem>
                  </RevealItem>
                ))}
              </RevealGroup>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
