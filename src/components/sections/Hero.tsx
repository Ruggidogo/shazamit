import { motion, useReducedMotion } from 'framer-motion';
import { clients, company } from '@/data/site';
import { EASE } from '@/lib/motion';
import { ButtonLink } from '../ui/Button';
import { AnimatedGridPattern } from '../ui/AnimatedGridPattern';
import { LiveDocument } from './LiveDocument';

/**
 * Hero "Prova di stampa": il titolo entra parola per parola come una lastra che si imprime
 * (pattern word-pull-up, ispirato a 21st.dev / magicui), poi il visitatore usa subito il documento dal vivo.
 */
const LINE_1 = ['Voi', 'cambiate', 'il', 'dato.'];
const LINE_2 = ['Il', 'documento', 'si', 'rifà', 'da', 'solo.'];

export function Hero() {
  const reduce = useReducedMotion();
  const word = (w: string, i: number) =>
    reduce ? (
      <span key={i} className="inline-block">{w}&nbsp;</span>
    ) : (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.08 * i }}
      >
        {w}&nbsp;
      </motion.span>
    );

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-canvas">
      <AnimatedGridPattern />
      <div className="container-site relative pb-16 pt-12 lg:pb-24 lg:pt-20">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink pb-4 text-caption text-fg-muted">
          <span className="font-semibold uppercase tracking-widest text-fg">Prova di stampa n. {new Date().getFullYear() - company.since}</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span>Shazam I.T., Forlì, dal {company.since}</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span>Software installato nei vostri server</span>
        </div>

        <h1 id="hero-title" className="mt-10 text-balance text-display text-fg lg:mt-14">
          <span className="block">{LINE_1.map(word)}</span>
          <span className="block italic text-accent">{LINE_2.map((w, i) => word(w, i + LINE_1.length))}</span>
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-prose text-lead text-secondary lg:col-span-6">
            Cataloghi e listini per l’arredo, comunicazioni ai clienti per banche e assicurazioni. Li generiamo dai vostri
            dati con software che resta nella vostra infrastruttura. Provate qui sotto: cambiate un campo e guardate la pagina.
          </p>
          <div className="flex flex-col gap-4 md:flex-row lg:col-span-6 lg:justify-end">
            <ButtonLink to="/contatti?richiesta=demo">Prenota 30 minuti</ButtonLink>
            <ButtonLink to="/case-study" variant="secondary">
              Guarda i risultati
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <LiveDocument />
        </div>

        <dl className="mt-12 grid grid-cols-1 border-t border-ink md:grid-cols-3">
          <Stat value="30+" label="anni nel software per i documenti aziendali" />
          <Stat value={String(clients.length)} label="marchi italiani che ci autorizzano a citarli" />
          <Stat value="1" label="interlocutore, in italiano, dalla vendita all’assistenza" />
        </dl>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-border py-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
      <dt className="order-2 text-caption text-fg-muted">{label}</dt>
      <dd className="order-1 font-display text-h2 text-fg">{value}</dd>
    </div>
  );
}
