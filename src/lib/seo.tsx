import { Head } from 'vite-react-ssg';
import { useLocation } from 'react-router-dom';
import { company } from '@/data/site';

export const SITE_URL = 'https://www.automazione-documentale.it';

type SeoProps = {
  /** Titolo breve della pagina; il nome dell'azienda viene aggiunto in coda. */
  title?: string;
  description: string;
  /** Pagine che non devono finire su Google (404, ringraziamenti). */
  noindex?: boolean;
};

/** Title, description, canonical e Open Graph di ogni pagina, scritti nell'HTML statico. */
export function Seo({ title, description, noindex }: SeoProps) {
  const { pathname } = useLocation();
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const url = `${SITE_URL}${path}`;
  // Titoli lunghi: si toglie il nome dell'azienda in coda per restare sotto ~65 caratteri (Google li tronca)
  const withBrand = title ? `${title} | ${company.name}` : `${company.name} | Automazione documentale on-premise dal 1993`;
  const fullTitle = title && withBrand.length > 65 ? title : withBrand;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/brand/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Shazam I.T.: il dato cambia, il documento si aggiorna da solo." />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}

/** Dati strutturati dell'azienda (schema.org), una volta per pagina nel layout. */
export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    alternateName: company.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-shazam.png`,
    foundingDate: String(company.since),
    vatID: company.vat.replace(/\s/g, ''),
    telephone: company.phone,
    email: company.emailSales,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      postalCode: '47122',
      addressLocality: 'Forlì',
      addressRegion: 'FC',
      addressCountry: 'IT',
    },
    sameAs: [company.linkedin, company.youtube],
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}
