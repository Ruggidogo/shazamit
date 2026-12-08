/**
 * Modulo contatti del sito: riceve la richiesta e la invia per email con Resend (https://resend.com).
 * Variabili d'ambiente su Vercel:
 *   RESEND_API_KEY  chiave API di Resend (obbligatoria)
 *   CONTACT_FROM    mittente verificato, es. "Sito Shazam I.T. <sito@automazione-documentale.it>"
 *   CONTACT_TO      destinatari separati da virgola (predefinito: shsales@shazam.it, r.artini@shazam.it)
 * Antispam: campo nascosto "sito_web" (se compilato è un bot) e tempo minimo di compilazione.
 */
const DEFAULT_TO = ['shsales@shazam.it', 'r.artini@shazam.it'];
const SUPPORT = 'shsupport@shazam.it';

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const json = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'Richiesta non valida.' });
  }

  // Bot: campo trappola compilato o modulo inviato in meno di 3 secondi
  const elapsed = Date.now() - Number(data.t ?? 0);
  if (clean(data.sito_web, 200) || !Number.isFinite(elapsed) || elapsed < 3000) return json(200, { ok: true });

  const f = {
    nome: clean(data.nome, 120),
    azienda: clean(data.azienda, 160),
    email: clean(data.email, 200),
    telefono: clean(data.telefono, 60),
    richiesta: clean(data.richiesta, 120),
    prodotto: clean(data.prodotto, 120),
    messaggio: clean(data.messaggio, 5000),
  };
  if (!f.nome || !f.azienda || !f.messaggio || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return json(422, { ok: false, error: 'Compila i campi obbligatori.' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return json(503, { ok: false, error: 'Invio non configurato.' });

  const to = (process.env.CONTACT_TO?.split(',').map((s) => s.trim()).filter(Boolean) ?? DEFAULT_TO).slice();
  if (/assistenza/i.test(f.richiesta) && !to.includes(SUPPORT)) to.push(SUPPORT);

  const rows: [string, string][] = [
    ['Nome', f.nome],
    ['Azienda', f.azienda],
    ['Email', f.email],
    ['Telefono', f.telefono],
    ['Richiesta', f.richiesta],
    ['Prodotto', f.prodotto],
  ];
  const text = [...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), '', f.messaggio].join('\n');
  const html = `<table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join('')}</table><p style="white-space:pre-wrap">${esc(f.messaggio)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? 'Sito Shazam I.T. <sito@automazione-documentale.it>',
      to,
      reply_to: f.email,
      subject: `Richiesta dal sito: ${f.richiesta}${f.prodotto ? ` — ${f.prodotto}` : ''} (${f.azienda})`,
      text,
      html,
    }),
  });
  if (!res.ok) return json(502, { ok: false, error: 'Invio non riuscito.' });
  return json(200, { ok: true });
}
