import { useRef } from 'react';
import { ChapterMark } from '../ui/ChapterMark';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

/**
 * Manifesto che "si stampa" mentre si scorre: ogni parola passa da grigio carta a inchiostro.
 * Pattern text-reveal (21st.dev / magicui) reimplementato con framer-motion; il testo è sempre
 * nel DOM per intero, quindi screen reader e SEO lo leggono subito.
 */
const TEXT =
  'Ogni giorno qualcuno in azienda copia prezzi in un catalogo, rifà un listino perché è cambiata una finitura, controlla a mano mille comunicazioni prima che partano. Dal 1993 facciamo in modo che lo faccia il software, dentro i vostri server, con un solo interlocutore che risponde al telefono.';

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = TEXT.split(' ');

  return (
    <section aria-label="Cosa facciamo" className="on-ink bg-ink">
      <div ref={ref} className="container-site section-y">
        <ChapterMark n="01" label="Il problema" onInk className="mb-10" />
        <p className="max-w-measure font-display text-h3 text-on-ink md:text-h2">
          {reduce
            ? TEXT
            : words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
        </p>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </>
  );
}
