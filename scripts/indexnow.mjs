// Invia a IndexNow (Bing, Yandex, Seznam…) tutti gli URL della sitemap.
// Uso: node scripts/indexnow.mjs   (dopo che il deploy è online)
import { readFileSync } from 'node:fs';
const KEY = '6a6e6edd9f92404fbf1af8fb063824c5';
const HOST = 'www.automazione-documentale.it';
const xml = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(res.status, res.statusText, urlList.length, 'URL inviati');
