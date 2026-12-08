import { Hero } from '@/components/sections/Hero';
import { TryIt } from '@/components/sections/TryIt';
import { Marquee } from '@/components/sections/Marquee';
import { Manifesto } from '@/components/sections/Manifesto';
import { Sectors } from '@/components/sections/Sectors';
import { ScrollStory } from '@/components/sections/ScrollStory';
import { Calculator } from '@/components/sections/Calculator';
import { Solutions } from '@/components/sections/Solutions';
import { CaseStudies } from '@/components/sections/CaseStudies';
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
      <TryIt />
      <Manifesto />
      <Sectors />
      <ScrollStory />
      <Calculator />
      <Solutions />
      <CaseStudies />
      <Services />
      <Faq />
      <FinalCta />
    </>
  );
}
