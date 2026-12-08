import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { Manifesto } from '@/components/sections/Manifesto';
import { Sectors } from '@/components/sections/Sectors';
import { ScrollStory } from '@/components/sections/ScrollStory';
import { Calculator } from '@/components/sections/Calculator';
import { SolutionsExpand } from '@/components/sections/SolutionsExpand';
import { CaseStack } from '@/components/sections/CaseStack';
import { Services } from '@/components/sections/Services';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <Seo description="Cataloghi, listini e comunicazioni ai clienti generati in automatico dai vostri dati, con software installato nei vostri server. Shazam I.T., Forlì, dal 1993." />
      <Hero />
      <Marquee />
      <Manifesto />
      <Sectors />
      <ScrollStory />
      <Calculator />
      <SolutionsExpand />
      <CaseStack />
      <Services />
      <Faq />
      <FinalCta />
    </>
  );
}
