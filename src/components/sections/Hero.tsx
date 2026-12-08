import { Check } from 'lucide-react';
import { company } from '@/data/site';
import { ButtonLink } from '../ui/Button';
import { ContainerScroll } from '../ui/container-scroll';
import { Magnetic } from '../ui/magnetic';
import { LiveDocument } from './LiveDocument';

/**
 * Prima schermata: titolo grande, poi il documento interattivo che arriva inclinato
 * e si raddrizza scorrendo (21st.dev container-scroll-animation). Il documento si può
 * usare subito: cambiate un dato e la pagina si rifà.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden border-b border-border bg-surface">
      <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-12">
        <ContainerScroll
          header={
            <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12">
              <div className="lg:col-span-8">
                <p className="flex items-center gap-3 text-caption font-semibold uppercase tracking-widest text-brand-blue">
                  <span className="flex" aria-hidden="true">
                    <span className="h-3 w-3 bg-accent" />
                    <span className="h-3 w-3 bg-brand-blue" />
                  </span>
                  Automazione documentale · Forlì, dal {company.since}
                </p>
                <h1 id="hero-title" className="mt-6 text-h1 text-fg">
                  Il dato cambia, il documento si aggiorna da solo.
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-body-lg text-secondary">
                  Cataloghi e listini per l’arredo, estratti conto e comunicazioni per banche e assicurazioni, generati dai dati del vostro gestionale. Il software resta nei vostri server.
                </p>
                <div className="mt-8 flex flex-col gap-4 md:flex-row">
                  <Magnetic>
                    <ButtonLink to="/contatti?richiesta=demo">Prenota 30 minuti</ButtonLink>
                  </Magnetic>
                </div>
              </div>
            </div>
          }
        >
          <div id="prova">
            <LiveDocument />
          </div>
        </ContainerScroll>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <p className="text-caption text-fg-muted lg:col-span-4">
            Provatelo: cambiate tipo di documento, lingua o dato e guardate la pagina rifarsi. È lo stesso principio dei nostri software.
          </p>
          <ul className="grid grid-cols-1 gap-3 text-body text-secondary md:grid-cols-3 lg:col-span-8">
            {['Installato nei vostri server', 'Clienti con noi dal 1999', 'Assistenza diretta, in italiano'].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-blue" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
