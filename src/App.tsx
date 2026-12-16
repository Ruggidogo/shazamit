import { useEffect, useRef } from 'react';
import { useLocation, useOutlet, type RouteObject } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import type { RouteRecord } from 'vite-react-ssg';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OrganizationSchema } from '@/lib/seo';
import { solutions } from '@/data/solutions';
import { caseStudies } from '@/data/site';
import { sectors } from '@/data/sectors';
import Home from '@/test/HomeTest';
import { TestHeader } from '@/test/HomeTest';
import Products from '@/pages/Products';
import CaseStudyList from '@/pages/CaseStudyList';
import CaseStudyDetail from '@/pages/CaseStudyDetail';
import Company from '@/pages/Company';
import Contact from '@/pages/Contact';
import SolutionsIndex from '@/pages/SolutionsIndex';
import SolutionDetail from '@/pages/SolutionDetail';
import SectorPage from '@/pages/SectorPage';
import NotFound from '@/pages/NotFound';
import ArticleList from '@/pages/ArticleList';
import ArticleDetail from '@/pages/ArticleDetail';
import { articles } from '@/data/articles';



/**
 * Porta in cima a ogni cambio pagina (istantaneo: lo scroll "smooth" del CSS su mobile veniva
 * interrotto dal cambio di altezza della pagina). Ripete il salto quando la tenda copre lo schermo,
 * così la nuova pagina compare sempre dall'inizio. Con un #hash scorre alla sezione e le sposta il focus.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);
  useEffect(() => {
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        return;
      }
    }
    top();
    const t = window.setTimeout(top, 400);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

/** Alone delle schede .glow-card: un solo ascoltatore per tutta la pagina aggiorna --mx/--my. */
function GlowTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.glow-card') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
  return null;
}

/**
 * Cambio pagina animato: una tenda blu notte con filo rosso sale e scopre la nuova pagina,
 * che entra dal basso. Al primo caricamento (e nell'HTML statico per Google) nessuna animazione:
 * il contenuto è subito visibile. Con movimento ridotto solo una dissolvenza breve.
 */
function PageTransition() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);
  const animate = !first.current;

  return (
    <>
      <AnimatePresence initial={false}>
        {animate && !reduce && (
          <motion.div
            key={pathname}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-ink"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }}
            transition={{ duration: 0.9, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="page-wipe-line absolute inset-x-0 bottom-0 h-1 bg-accent" />
            <span className="flex gap-2">
              <span className="chip-pulse h-3 w-3 rounded-full bg-accent" />
              <span className="chip-pulse h-3 w-3 rounded-full bg-accent-on-ink" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        key={pathname}
        initial={animate ? (reduce ? { opacity: 0 } : { opacity: 0, y: 32 }) : false}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0.2 } : { duration: 0.6, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {outlet}
      </motion.div>
    </>
  );
}

function Layout() {
  // TEST DI LAYOUT: in home la testata e il piede sono quelli della pagina di prova
  const isHome = useLocation().pathname === '/';
  return (
    <>
      <OrganizationSchema />
      <a
        href="#contenuto"
        className="sr-only z-50 rounded-sm bg-ink px-4 py-3 font-medium text-on-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Vai al contenuto
      </a>
      <ScrollManager />
      <GlowTracker />
      {isHome ? <TestHeader /> : <Header />}
      <main id="contenuto" tabIndex={-1} className="relative z-10 bg-canvas">
        <PageTransition />
      </main>
      {!isHome && <Footer />}
      {/* Statistiche Vercel: senza cookie, nessun banner di consenso necessario */}
      <Analytics />
    </>
  );
}

const children: RouteObject[] & RouteRecord[] = [
  { index: true, element: <Home /> },
  {
    path: 'settori/:slug',
    element: <SectorPage />,
    getStaticPaths: () => sectors.map((s) => `settori/${s.slug}`),
  },
  { path: 'soluzioni', element: <SolutionsIndex /> },
  {
    path: 'soluzioni/:slug',
    element: <SolutionDetail />,
    getStaticPaths: () => solutions.map((s) => `soluzioni/${s.slug}`),
  },
  { path: 'prodotti', element: <Products /> },
  { path: 'case-study', element: <CaseStudyList /> },
  {
    path: 'case-study/:slug',
    element: <CaseStudyDetail />,
    getStaticPaths: () => caseStudies.map((c) => `case-study/${c.slug}`),
  },
  { path: 'articoli', element: <ArticleList /> },
  {
    path: 'articoli/:slug',
    element: <ArticleDetail />,
    getStaticPaths: () => articles.map((a) => `articoli/${a.slug}`),
  },
  { path: 'azienda', element: <Company /> },
  { path: 'contatti', element: <Contact /> },
  { path: '404', element: <NotFound /> },
  { path: '*', element: <NotFound /> },
];

export const routes: RouteRecord[] = [{ path: '/', element: <Layout />, children }];
