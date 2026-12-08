import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';
import { ChapterMark } from './ChapterMark';

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  onInk?: boolean;
  className?: string;
  id?: string;
  /** Numero di capitolo (home): mostra il segnacapitolo al posto dell'occhiello */
  index?: string;
};

export function SectionHeading({ eyebrow, title, intro, onInk = false, className, id, index }: Props) {
  return (
    <Reveal as="header" className={className}>
      {index ? (
        <ChapterMark n={index} label={eyebrow} onInk={onInk} className="mb-10" />
      ) : (
        <p className={cn('eyebrow', onInk ? 'text-accent-on-ink' : 'text-accent')}>{eyebrow}</p>
      )}
      <div className="max-w-prose">
        <h2 id={id} className={cn('text-h2', !index && 'mt-4', onInk ? 'text-on-ink' : 'text-fg')}>
          {title}
        </h2>
        {intro && <p className={cn('mt-6 text-body-lg', onInk ? 'text-on-ink-subtle' : 'text-fg-muted')}>{intro}</p>}
      </div>
    </Reveal>
  );
}
