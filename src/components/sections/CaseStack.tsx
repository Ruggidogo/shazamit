import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { caseStudies } from '@/data/site';
import { cn } from '@/lib/cn';
import { ButtonLink } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Spotlight } from '../ui/spotlight';

/**
 * Casi cliente come fogli che si impilano scorrendo (pattern 21st.dev @abushaidislam7/sticky-services-stack):
 * ogni scheda resta ferma in alto e si rimpicciolisce appena quando arriva la successiva.
 * Colori pieni dal logo: blu notte, blu, rosso, bianco. Cifre prese dai case study pubblicati.
 */
const PICKS: { slug: string; figure: string; unit: string }[] = [
  { slug: 'facq', figure: '95%', unit: 'di 550 pagine generate in automatico' },
  { slug: 'philips-massive', figure: '20+', unit: 'lingue dallo stesso modello' },
  { slug: 'vadigran', figure: '5.000', unit: 'articoli in 6 lingue, una sola fonte dati' },
  { slug: 'van-iperen', figure: '1', unit: 'banca dati per centinaia di documenti' },
];

const TONES = [
  { card: 'bg-ink text-on-ink border-ink', muted: 'text-on-ink-subtle', accent: 'text-accent-on-ink', rule: 'border-border-on-ink' },
  { card: 'bg-brand-blue text-on-ink border-brand-blue', muted: 'text-on-ink-subtle', accent: 'text-on-ink', rule: 'border-on-ink-muted' },
  { card: 'bg-accent text-on-accent border-accent', muted: 'text-on-accent', accent: 'text-on-accent', rule: 'border-on-accent' },
  { card: 'bg-surface text-fg border-ink', muted: 'text-fg-muted', accent: 'text-accent', rule: 'border-border' },
];

export function CaseStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const cases = PICKS.map((p) => ({ ...p, c: caseStudies.find((x) => x.slug === p.slug)! })).filter((x) => x.c);

  return (
    <section id="case-study" aria-labelledby="case-title" className="section-y bg-canvas">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="case-title"
            index="04"
            eyebrow="I risultati"
            title="Risultati misurabili, non promesse."
            intro="Progetti reali realizzati con le soluzioni che distribuiamo. Scorrete: ogni caso si posa sul precedente."
          />
          <ButtonLink to="/case-study" variant="secondary">
            Tutti i case study
          </ButtonLink>
        </div>

        <div ref={ref} className="mt-12 flex flex-col gap-8 lg:mt-16">
          {cases.map((x, i) => (
            <Card key={x.slug} i={i} total={cases.length} progress={scrollYProgress} {...x} />
          ))}
        </div>
      </div>
    </section>
  );
}

const TOPS = ['top-20', 'top-24', 'top-28', 'top-32'];

function Card({
  i,
  total,
  progress,
  figure,
  unit,
  c,
}: {
  i: number;
  total: number;
  progress: MotionValue<number>;
  figure: string;
  unit: string;
  c: (typeof caseStudies)[number];
}) {
  const reduce = useReducedMotion();
  const tone = TONES[i % TONES.length];
  // Più schede arrivano dopo, più questa si rimpicciolisce
  const target = 1 - (total - 1 - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], reduce ? [1, 1] : [1, target]);

  return (
    <div className={cn('sticky', TOPS[i % TOPS.length])}>
      <motion.article style={{ scale }} className={cn('relative isolate origin-top overflow-hidden rounded-xl border', tone.card)}>
        <Spotlight tone={i === 2 ? 'blue' : 'red'} size={420} />
        <Link to={`/case-study/${c.slug}`} className="group relative z-10 grid min-h-screen-60 cursor-pointer grid-cols-1 gap-8 p-6 md:p-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              <p className={cn('eyebrow', tone.accent)}>
                {String(i + 1).padStart(2, '0')} · {c.client} · {c.sector}
              </p>
              <h3 className="mt-6 text-h2">{c.title}</h3>
            </div>
            <span className="inline-flex items-center gap-2 font-medium underline-offset-4 group-hover:underline">
              Leggi il caso · {c.solution}
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
          <div className={cn('flex flex-col justify-end border-t pt-6 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0', tone.rule)}>
            <p className="font-display text-display tabular-nums">{figure}</p>
            <p className={cn('mt-4 text-body-lg', tone.muted)}>{unit}</p>
          </div>
        </Link>
      </motion.article>
    </div>
  );
}
