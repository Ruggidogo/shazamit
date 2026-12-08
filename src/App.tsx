import { useEffect } from 'react';
import { Outlet, useLocation, type RouteObject } from 'react-router-dom';
import type { RouteRecord } from 'vite-react-ssg';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OrganizationSchema } from '@/lib/seo';
import { solutions } from '@/data/solutions';
import { caseStudies } from '@/data/site';
import { sectors } from '@/data/sectors';
import Home from '@/pages/Home';
import Products from '@/pages/Products';
import CaseStudyList from '@/pages/CaseStudyList';
import CaseStudyDetail from '@/pages/CaseStudyDetail';
import Company from '@/pages/Company';
import Contact from '@/pages/Contact';
import SolutionsIndex from '@/pages/SolutionsIndex';
import SolutionDetail from '@/pages/SolutionDetail';
import SectorPage from '@/pages/SectorPage';
import NotFound from '@/pages/NotFound';

/** Porta in cima a ogni cambio pagina; con un #hash scorre alla sezione e le sposta il focus. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Layout() {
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
      <Header />
      <main id="contenuto" tabIndex={-1} className="relative z-10 bg-canvas">
        <Outlet />
      </main>
      <Footer />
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
  { path: 'azienda', element: <Company /> },
  { path: 'contatti', element: <Contact /> },
  { path: '404', element: <NotFound /> },
  { path: '*', element: <NotFound /> },
];

export const routes: RouteRecord[] = [{ path: '/', element: <Layout />, children }];
