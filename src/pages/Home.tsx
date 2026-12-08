import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { Manifesto } from '@/components/sections/Manifesto';
import { Sectors } from '@/components/sections/Sectors';
import { SolutionsExpand } from '@/components/sections/SolutionsExpand';
import { CaseStack } from '@/components/sections/CaseStack';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';

/**
 * Home in cinque capitoli: 01 il problema, 02 per chi, 03 come, 04 i risultati, 05 domande.
 * Calcolatore, storia ASWO e metodo restano nelle pagine interne.
 */
export default function Home() {
  return (
    <>
      <Seo description="Cataloghi, listini e comunicazioni ai clienti generati in automatico dai vostri dati, con software installato nei vostri server. Shazam I.T., Forlì, dal 1993." />
      <Hero />
      <Marquee />
      <Manifesto />
      <Sectors />
      <SolutionsExpand />
      <CaseStack />
      <Faq />
      <FinalCta />
    </>
  );
}
