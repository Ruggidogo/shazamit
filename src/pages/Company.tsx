import { company } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { BigFigure, Callout, Page, Pains, PointsBand, Split } from '@/test/Inner';
import { Clients } from '@/components/sections/Clients';
import { FinalCta } from '@/components/sections/FinalCta';
import { Services } from '@/components/sections/Services';
import { Seo } from '@/lib/seo';

const roles = [
  {
    title: 'Commerciale di zona',
    text: 'Promuove e sviluppa le opportunità commerciali nella propria area secondo le linee strategiche aziendali: gestisce direttamente il rapporto con i clienti, monitora i risultati e sviluppa nuovi rapporti con clienti potenziali.',
  },
  {
    title: 'Sistemista / Analista di supporto tecnico',
    text: 'Consulenza e progettazione delle configurazioni per clienti e partner, test applicativi, dimostrazioni e presentazioni; supporto tecnico di 1° e 2° livello, installazione, configurazione e implementazione delle soluzioni.',
  },
];

export default function Company() {
  return (
    <>
      <Seo title="Chi siamo: software per i documenti dal 1993" description="Shazam I.T. di Forlì porta in Italia dal 1993 software per i documenti aziendali: vende, installa e assiste direttamente i clienti, in italiano." />
      <PageHeader
        eyebrow="Azienda"
        title={`Dal ${company.since}, un punto di riferimento per i documenti aziendali.`}
        intro="Forte dell’esperienza maturata presso importanti multinazionali informatiche, Shazam I.T. accompagna aziende medio-grandi, private e pubbliche, verso decisioni IT informate."
      />

      <Page>
        <Split
          id="storia-title"
          title="La nostra storia"
          dark
          art={<BigFigure fig={String(company.since)} unit="anno di fondazione, a Forlì" />}
          paragraphs={[
            'In oltre 30 anni abbiamo accompagnato l’evoluzione del mercato, spesso anticipando le esigenze delle aziende. Dalle soluzioni per la stampa cartacea siamo passati gradualmente al software per generare, convertire, ottimizzare e distribuire documenti, stampati ed elettronici, e a soluzioni per la sicurezza dei dati.',
            'Scegliamo le migliori soluzioni sviluppate da primarie società internazionali, le sottoponiamo a stress test e ne valutiamo il supporto prima di portarle sul mercato italiano, di cui siamo distributori unici.',
          ]}
        />
        <PointsBand
          id="mission-title"
          label="La nostra mission"
          title="L’informatica non è un costo."
          items={[
            { title: 'Consulenti, prima di tutto', text: 'Partiamo dall’analisi di esigenze e obiettivi; solo dopo attenti studi di fattibilità proponiamo le soluzioni con il miglior rapporto prestazioni/prezzo.' },
            { title: 'Soluzioni mission-critical', text: 'Software che aiuta a lavorare in modo più efficiente, con investimenti IT sicuri e un ritorno misurabile anche in risparmio sui costi.' },
            { title: 'Sistemisti al vostro fianco', text: 'Un’ampia gamma di servizi specifici, con i nostri sistemisti a disposizione anche in sede.' },
          ]}
        />
      </Page>

      <Clients />

      <Services />

      <Page>
        <Pains
          id="carriere-title"
          anchor="carriere"
          label="Lavora con noi"
          title="Cerchiamo professionisti di talento."
          lead="Apprezziamo le persone competenti che con impegno e passione lavorano per il successo dell’intera squadra."
          cta={{ to: `mailto:${company.emailCareers}?subject=${encodeURIComponent('Candidatura')}`, text: 'Invia il tuo CV' }}
          items={roles}
          plain
        />
        <Callout
          id="partner-title"
          anchor="partner"
          label="Partners Program"
          title="Insieme otteniamo risultati migliori."
          text="Il programma è rivolto a fornitori di hardware e software, consulenti e intermediari: le nostre soluzioni e i nostri servizi diventano nuove opportunità di business con i vostri clienti."
          cta={{ to: '/contatti?richiesta=partner', text: 'Diventa partner' }}
        />
      </Page>
      <FinalCta />
    </>
  );
}
