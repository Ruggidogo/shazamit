import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

/**
 * v3 "Prova di stampa": al posto della griglia animata, i segni che ogni tipografo riconosce.
 * Crocini di taglio agli angoli, un segno di registro e la barra dei quattro inchiostri
 * (ciano, magenta, giallo, nero) come sul bordo di un foglio di prova.
 * Il nome del componente resta quello storico per non toccare le pagine che lo usano.
 */
export function AnimatedGridPattern({ tone = 'ink', className }: { tone?: 'ink' | 'light'; accent?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const stroke = tone === 'ink' ? 'stroke-on-ink-muted' : 'stroke-border-strong';
  const corners = [
    'left-4 top-4',
    'right-4 top-4 rotate-90',
    'right-4 bottom-4 rotate-180',
    'left-4 bottom-4 -rotate-90',
  ];
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 hidden md:block', className)}>
      {corners.map((c) => (
        <svg key={c} viewBox="0 0 32 32" className={cn('absolute h-8 w-8', c)}>
          <path d="M0 12 H10 M12 0 V10" className={stroke} strokeWidth="1" fill="none" />
        </svg>
      ))}
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute right-12 top-12 h-12 w-12"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
      >
        <circle cx="20" cy="20" r="11" className={stroke} strokeWidth="1" fill="none" />
        <circle cx="20" cy="20" r="5" className={stroke} strokeWidth="1" fill="none" />
        <path d="M20 2 V38 M2 20 H38" className={stroke} strokeWidth="1" />
      </motion.svg>
      <div className="absolute bottom-6 left-12 flex">
        {['bg-cmyk-c', 'bg-cmyk-m', 'bg-cmyk-y', 'bg-cmyk-k'].map((c) => (
          <span key={c} className={cn('h-3 w-6', c)} />
        ))}
      </div>
    </div>
  );
}
