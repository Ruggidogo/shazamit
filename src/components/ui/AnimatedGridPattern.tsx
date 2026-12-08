import { cn } from '@/lib/cn';

/**
 * Segni di stampa discreti: crocini di taglio agli angoli e un piccolo filetto rosso e blu
 * con i due colori del logo Shazam.
 * Il nome del componente resta quello storico per non toccare le pagine che lo usano.
 */
export function AnimatedGridPattern({ tone = 'ink', className }: { tone?: 'ink' | 'light'; accent?: boolean; className?: string }) {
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
      <div className="absolute bottom-6 left-12 flex">
        {['bg-accent', 'bg-brand-blue'].map((c) => (
          <span key={c} className={cn('h-3 w-6', c)} />
        ))}
      </div>
    </div>
  );
}
