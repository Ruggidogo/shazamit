import type { ReactNode } from 'react';
import { DarkPageHeader } from './DarkPageHeader';

/** v5: tutte le testate usano lo stesso stile blu notte della home. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <DarkPageHeader eyebrow={eyebrow} title={title} intro={intro}>
      {children}
    </DarkPageHeader>
  );
}
