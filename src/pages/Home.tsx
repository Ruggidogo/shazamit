import { Hero } from '@/components/sections/Hero';
import { Clients } from '@/components/sections/Clients';
import { Solutions } from '@/components/sections/Solutions';
import { Sectors } from '@/components/sections/Sectors';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Services } from '@/components/sections/Services';
import { Formulas } from '@/components/sections/Formulas';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <Seo description="Cataloghi, listini e comunicazioni ai clienti generati in automatico dai vostri dati, con software installato nei vostri server. Shazam I.T., Forlì, dal 1993." />
      <Hero />
      <Clients />
      <Sectors />
      <Solutions />
      <CaseStudies />
      <Services />
      <Formulas />
      <FinalCta />
    </>
  );
}
