import { projectSteps } from '@/data/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { ScrollTimeline } from '../ui/scroll-timeline';
import { TextLink } from '../ui/TextLink';

/** Metodo / Servizi: linea del tempo che si traccia scorrendo (21st.dev scroll-timeline). */
export function Services({ index }: { index?: string }) {
  return (
    <section id="servizi" aria-labelledby="servizi-title" className="section-y bg-surface">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="servizi-title"
              index={index}
              eyebrow="Servizi"
              title="Siamo anzitutto consulenti."
              intro="Partiamo dall’analisi delle vostre esigenze e solo dopo un attento studio di fattibilità proponiamo il software. Ogni soluzione acquista valore solo se accompagnata da un supporto eccellente."
            />
            <Reveal className="mt-8 flex flex-col gap-4 border-t pt-6">
              <p className="text-fg-muted">
                Alcune soluzioni possono essere gestite anche <strong className="font-medium text-fg">in outsourcing</strong> dal nostro team specializzato.
              </p>
              <TextLink to="/contatti?richiesta=assistenza">Parla con l’assistenza</TextLink>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ScrollTimeline steps={projectSteps} />
        </div>
      </div>
    </section>
  );
}
