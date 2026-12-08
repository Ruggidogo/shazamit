/**
 * Solo per l'anteprima condivisibile (build:preview): stesse pagine, router a hash e percorsi relativi,
 * così il sito funziona anche dentro una pagina ospitata senza server. Non usato in produzione.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createHashRouter, RouterProvider, type RouteObject } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './index.css';
import { routes } from './App';

const router = createHashRouter(routes as RouteObject[]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </React.StrictMode>,
);
