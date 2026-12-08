import { DarkPageHeader } from '@/components/DarkPageHeader';
import { Solutions } from '@/components/sections/Solutions';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';

export default function SolutionsIndex() {
  return (
    <>
      <Seo title="Soluzioni" description="Database publishing, documenti da dati variabili, conversione di flussi di stampa, sicurezza e workflow: software installato nei vostri server, con assistenza in italiano." />
      <DarkPageHeader
        eyebrow="Soluzioni"
        title="Sei soluzioni per l’intero ciclo di vita dei documenti."
        intro="Dalla generazione alla protezione, passando per conversione, distribuzione e gestione dei dati di prodotto. Software che selezioniamo, testiamo e distribuiamo in esclusiva per l’Italia."
      />
      <Solutions withHeading={false} />
      <FinalCta />
    </>
  );
}
