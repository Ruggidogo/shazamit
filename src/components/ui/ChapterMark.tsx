import { cn } from '@/lib/cn';

/**
 * Segnacapitolo: filetto spesso, numero rosso e nome della sezione in blu Shazam.
 * Serve a far capire a colpo d'occhio dove finisce una sezione e ne inizia un'altra.
 */
export function ChapterMark({ n, label, onInk = false, className }: { n: string; label: string; onInk?: boolean; className?: string }) {
  return (
    <div className={cn('flex items-center gap-4 border-t-2 pt-4', onInk ? 'border-on-ink' : 'border-ink', className)}>
      <span className={cn('font-display text-h4 tabular-nums', onInk ? 'text-accent-on-ink' : 'text-accent')}>{n}</span>
      <span className={cn('eyebrow border-l pl-4', onInk ? 'border-border-on-ink text-on-ink' : 'border-border-strong text-brand-blue')}>{label}</span>
    </div>
  );
}
