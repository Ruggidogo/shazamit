import { Fragment, type ReactNode } from 'react';
import { Head } from 'vite-react-ssg';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { articleBySlug, articlesFor, type Block } from '@/data/articles';
import { RelatedArticles } from '@/components/sections/RelatedArticles';
import { sectorBySlug } from '@/data/sectors';
import { company } from '@/data/site';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern';
import { FinalCta } from '@/components/sections/FinalCta';
import { Seo, SITE_URL } from '@/lib/seo';
import NotFound from './NotFound';

const linkCls = 'font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover';

/** Trasforma [testo](url) in link: interni con <Link>, esterni con <a>. */
function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith('/') ? (
        <Link key={m.index} to={href} className={linkCls}>{label}</Link>
      ) : (
        <a key={m.index} href={href} className={linkCls}>{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

function BlockView({ b }: { b: Block }) {
  if (b.type === 'h2') return <h2 className="mt-12 text-h3 text-fg">{b.text}</h2>;
  if (b.type === 'p') return <p className="mt-6 text-body-lg text-secondary">{rich(b.text)}</p>;
  const List = b.type === 'ul' ? 'ul' : 'ol';
  return (
    <List className={`mt-6 flex flex-col gap-2 pl-6 text-body-lg text-secondary ${b.type === 'ul' ? 'list-disc' : 'list-decimal'}`}>
      {b.items.map((it) => (
        <li key={it}>{rich(it)}</li>
      ))}
    </List>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const sector = sectorBySlug(a.sector);
  const date = new Date(a.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    inLanguage: 'it-IT',
    mainEntityOfPage: `${SITE_URL}/articoli/${a.slug}`,
    author: { '@type': 'Organization', name: company.legalName, url: SITE_URL },
    publisher: { '@type': 'Organization', name: company.legalName, logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/logo-shazam.png` } },
  };

  return (
    <>
      <Seo title={a.seoTitle} description={a.description} />
      <Head>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Head>
      <article>
        <header className="on-ink relative overflow-hidden bg-ink pb-16 pt-16 lg:pb-24 lg:pt-24">
          <AnimatedGridPattern />
          <Reveal className="container-site relative">
            <Link to="/articoli" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-on-ink px-4 font-medium text-on-ink transition-colors hover:border-accent-on-ink hover:text-accent-on-ink">
              <ArrowLeft size={16} aria-hidden="true" /> Articoli
            </Link>
            <p className="eyebrow mt-8 text-accent-on-ink">
              {sector?.nav ?? a.label} · <time dateTime={a.date}>{date}</time> · {a.readingMinutes} minuti di lettura
            </p>
            <h1 className="mt-4 max-w-prose text-h1 text-on-ink">{a.title}</h1>
            <p className="mt-6 max-w-prose text-lead text-on-ink-subtle">{a.description}</p>
          </Reveal>
        </header>

        <div className="section-y bg-surface">
          <div className="container-site">
            <div className="max-w-prose">
              {a.body.map((b, i) => (
                <Fragment key={i}>
                  <BlockView b={b} />
                </Fragment>
              ))}
              <div className="mt-12 flex flex-col gap-4 border-t pt-8 md:flex-row">
                <ButtonLink to={!sector ? '/contatti' : `/contatti?richiesta=demo&settore=${a.sector === 'arredo-design' ? 'arredo' : 'finanza'}`}>Prenota 30 minuti</ButtonLink>
                {sector && (
                  <ButtonLink to={`/settori/${sector.slug}`} variant="secondary">
                    {sector.nav}: come lavoriamo
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
      <RelatedArticles
        items={articlesFor((x) => x.solution === a.solution || x.sector === a.sector, a.slug).slice(0, 3)}
        title="Altri articoli sul tema"
      />
      <FinalCta />
    </>
  );
}
