import { Check } from 'lucide-react';
import { company } from '@/data/site';
import { ButtonLink } from '../ui/Button';
import { ContainerScroll } from '../ui/container-scroll';
import { DataCircuit } from '../ui/data-circuit';
import { Magnetic } from '../ui/magnetic';
import { TextScramble } from '../ui/text-scramble';
import { AnimatedGridPattern } from '../ui/AnimatedGridPattern';
import { LiveDocument } from './LiveDocument';

/**
 * Prima schermata "high tech" (v5): blu notte con alone dei colori del logo, circuito dati animato
 * (i vostri sistemi → motore Shazam → documenti), occhiello che si decifra, e il documento
 * interattivo che arriva inclinato e si raddrizza scorrendo, con il bordo luminoso che gira.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-ink relative overflow-hidden bg-ink">
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0" />
      <AnimatedGridPattern />
      <div className="container-site relative pb-16 pt-12 lg:pb-24 lg:pt-16">
        <ContainerScroll
          header={
            <div className="grid grid-cols-1 gap-12 pb-8 md:pb-12 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-16">
              <div className="lg:col-span-6">
                <p className="flex items-center gap-3 text-caption font-semibold uppercase tracking-widest text-accent-on-ink">
                  <span className="chip-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  <TextScramble>{`Automazione documentale · Forlì, dal ${company.since}`}</TextScramble>
                </p>
                <h1 id="hero-title" className="caret mt-6 text-h1 text-on-ink">
                  Il dato cambia, il documento si aggiorna da solo.
                </h1>
                <p className="mt-6 max-w-prose text-body-lg text-on-ink-subtle">
                  Cataloghi e listini per l’arredo, estratti conto e comunicazioni per banche e assicurazioni, generati dai dati del vostro gestionale. Il software resta nei vostri server.
                </p>
                <div className="mt-8 flex flex-col gap-4 md:flex-row">
                  <Magnetic>
                    <ButtonLink to="/contatti?richiesta=demo" variant="onInk">
                      Prenota 30 minuti
                    </ButtonLink>
                  </Magnetic>
                  <ButtonLink to="#prova" variant="onInkSecondary">
                    Provatelo qui sotto
                  </ButtonLink>
                </div>
              </div>
              <div className="hidden md:block lg:col-span-6">
                <DataCircuit />
              </div>
            </div>
          }
        >
          <div id="prova" className="shine-border rounded-lg">
            <LiveDocument />
          </div>
        </ContainerScroll>
        <ul className="mt-10 grid grid-cols-1 gap-3 text-body text-on-ink-subtle md:grid-cols-3">
          {['Installato nei vostri server', 'Clienti con noi dal 1999', 'Assistenza diretta, in italiano'].map((t) => (
            <li key={t} className="flex items-start gap-2">
              <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent-on-ink" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
