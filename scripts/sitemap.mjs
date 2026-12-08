// Genera dist/sitemap.xml dalle pagine statiche prodotte da vite-react-ssg.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://www.automazione-documentale.it';
const dist = 'dist';
const skip = new Set(['404']);
const pages = [];
const walk = (d) =>
  readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) return walk(p);
    if (!f.endsWith('.html')) return;
    let route = relative(dist, p).replace(/\\/g, '/').replace(/(index)?\.html$/, '').replace(/\/$/, '');
    if (skip.has(route)) return;
    pages.push(route ? `/${route}` : '/');
  });
walk(dist);
pages.sort();
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${pages.length} pagine`);
