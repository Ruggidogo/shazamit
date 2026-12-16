import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { company, products } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { Seo } from '@/lib/seo';

const requestTypes = [
  { value: 'demo', label: 'Demo o webinar' },
  { value: 'try-and-buy', label: 'Try-and-Buy (prova di 30 giorni)' },
  { value: 'progetto', label: 'Valutazione di un progetto chiavi in mano' },
  { value: 'noleggio', label: 'Noleggio operativo' },
  { value: 'prodotto', label: 'Informazioni su un prodotto' },
  { value: 'assistenza', label: 'Assistenza tecnica' },
  { value: 'partner', label: 'Partners Program' },
  { value: 'altro', label: 'Altro' },
];

type Field = 'nome' | 'azienda' | 'email' | 'telefono' | 'richiesta' | 'prodotto' | 'messaggio';
type Errors = Partial<Record<Field, string>>;

const inputCls = 'w-full rounded-sm border bg-surface px-4 py-3 text-body text-fg';

export default function Contact() {
  const [params] = useSearchParams();
  const initialType = requestTypes.some((r) => r.value === params.get('richiesta')) ? params.get('richiesta')! : 'demo';
  const initialProduct = params.get('prodotto') ?? '';
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [mailto, setMailto] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  // Momento in cui il modulo è comparso: chi invia in meno di 3 secondi è quasi sempre un bot
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<Field | 'sito_web', string>;
    const next: Errors = {};
    if (!data.nome?.trim()) next.nome = 'Inserisci nome e cognome.';
    if (!data.azienda?.trim()) next.azienda = 'Inserisci il nome dell’azienda.';
    if (!data.email?.trim()) next.email = 'Inserisci un indirizzo email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'L’indirizzo email non è valido, es. nome@azienda.it.';
    if (!data.messaggio?.trim()) next.messaggio = 'Scrivi in breve la tua richiesta.';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setStatus('idle');
      return;
    }
    const type = requestTypes.find((r) => r.value === data.richiesta)?.label ?? data.richiesta;
    const to = data.richiesta === 'assistenza' ? company.emailSupport : company.emailSales;
    const subject = `Richiesta dal sito: ${type}${data.prodotto ? ` — ${data.prodotto}` : ''}`;
    const body = [
      `Nome: ${data.nome}`,
      `Azienda: ${data.azienda}`,
      `Email: ${data.email}`,
      data.telefono ? `Telefono: ${data.telefono}` : '',
      `Richiesta: ${type}`,
      data.prodotto ? `Prodotto: ${data.prodotto}` : '',
      '',
      data.messaggio,
    ].filter((l) => l !== '').join('\n');
    // Riserva: se l'invio diretto non riesce, il visitatore può mandare la stessa email dal suo programma di posta
    setMailto(`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus('sending');
    try {
      const res = await fetch('/api/contatti', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, richiesta: type, t: started.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const fieldProps = (name: Field) => ({
    id: name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: cn(inputCls, errors[name] ? 'border-danger' : 'border-border-strong'),
  });

  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-caption text-danger">
        {errors[name]}
      </p>
    );

  return (
    <>
      <Seo title="Contatti: prenotate una demo di 30 minuti" description="Prenotate 30 minuti con Shazam I.T.: analizziamo un vostro catalogo, listino o flusso di stampa e vi mostriamo come automatizzarlo. Forlì, +39 0543 1900811." />
      <PageHeader
        eyebrow="Contatti"
        title="Parliamo dei vostri documenti."
        intro="Webinar in diretta, analisi delle esigenze e studio di fattibilità, valutazione economica, configurazioni personalizzate e test gratuiti sui vostri file."
      />

      <section className="section-y bg-surface" aria-label="Recapiti e modulo di contatto">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h2 className="text-h3 text-fg">Recapiti</h2>
            <ul className="mt-6 flex flex-col border-t">
              <ContactRow icon={<MapPin size={20} aria-hidden="true" />} label="Sede legale">
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex cursor-pointer py-3 text-fg underline-offset-4 hover:underline">
                  {company.address}, {company.city}
                </a>
              </ContactRow>
              <ContactRow icon={<Phone size={20} aria-hidden="true" />} label="Centralino">
                <a href={company.phoneHref} className="inline-flex cursor-pointer py-3 text-fg underline-offset-4 hover:underline">{company.phone}</a>
              </ContactRow>
              <ContactRow icon={<Clock size={20} aria-hidden="true" />} label="Orario d’ufficio">
                <span className="block py-3 text-fg">{company.hours}</span>
              </ContactRow>
              <ContactRow icon={<Mail size={20} aria-hidden="true" />} label="Commerciale">
                <a href={`mailto:${company.emailSales}`} className="inline-flex cursor-pointer py-3 text-fg underline-offset-4 hover:underline">{company.emailSales}</a>
              </ContactRow>
              <ContactRow icon={<Mail size={20} aria-hidden="true" />} label="Assistenza">
                <a href={`mailto:${company.emailSupport}`} className="inline-flex cursor-pointer py-3 text-fg underline-offset-4 hover:underline">{company.emailSupport}</a>
              </ContactRow>
            </ul>
          </Reveal>

          <Reveal className="order-first lg:order-none lg:col-span-7 lg:col-start-6">
            <h2 className="text-h3 text-fg">Scriveteci</h2>
            <p className="mt-2 text-fg-muted">I campi contrassegnati con * sono obbligatori.</p>
            <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Campo trappola per i bot: invisibile e saltato dalla tastiera */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="sito_web">Lasciare vuoto</label>
                <input id="sito_web" name="sito_web" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="nome" className="mb-2 block font-medium text-fg">Nome e cognome *</label>
                <input type="text" autoComplete="name" {...fieldProps('nome')} />
                {error('nome')}
              </div>
              <div>
                <label htmlFor="azienda" className="mb-2 block font-medium text-fg">Azienda *</label>
                <input type="text" autoComplete="organization" {...fieldProps('azienda')} />
                {error('azienda')}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-medium text-fg">Email *</label>
                <input type="email" autoComplete="email" inputMode="email" {...fieldProps('email')} />
                {error('email')}
              </div>
              <div>
                <label htmlFor="telefono" className="mb-2 block font-medium text-fg">Telefono</label>
                <input type="tel" autoComplete="tel" {...fieldProps('telefono')} />
              </div>
              <div>
                <label htmlFor="richiesta" className="mb-2 block font-medium text-fg">Tipo di richiesta</label>
                <select defaultValue={initialType} {...fieldProps('richiesta')}>
                  {requestTypes.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prodotto" className="mb-2 block font-medium text-fg">Prodotto di interesse</label>
                <select defaultValue={initialProduct} {...fieldProps('prodotto')}>
                  <option value="">Nessuno in particolare</option>
                  {Array.from(new Set([initialProduct, ...products.map((p) => p.name)].filter(Boolean))).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="messaggio" className="mb-2 block font-medium text-fg">Messaggio *</label>
                <textarea rows={6} {...fieldProps('messaggio')} />
                {error('messaggio')}
              </div>
              <div className="flex flex-col gap-4 md:col-span-2">
                <p className="text-caption text-fg-muted">
                  La richiesta arriva direttamente al nostro ufficio commerciale. I dati sono trattati secondo la{' '}
                  <a href={company.privacy} target="_blank" rel="noopener noreferrer" className="cursor-pointer text-accent underline underline-offset-4 hover:text-accent-hover">
                    privacy policy
                  </a>
                  .
                </p>
                <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'w-full disabled:cursor-wait disabled:opacity-60 md:w-auto md:self-start')}>
                  {status === 'sending' ? 'Invio in corso…' : 'Invia la richiesta'}
                </button>
                <p role="status" aria-live="polite" className="text-fg">
                  {status === 'sent' && 'Grazie, la richiesta è arrivata. Vi risponderemo al più presto.'}
                  {status === 'error' && (
                    <>
                      L’invio non è riuscito.{' '}
                      <a href={mailto} className="cursor-pointer text-accent underline underline-offset-4 hover:text-accent-hover">
                        Inviate la stessa richiesta dal vostro programma di posta
                      </a>{' '}
                      oppure chiamateci al {company.phone}.
                    </>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 border-b py-2">
      <span className="mt-3 text-accent">{icon}</span>
      <span>
        <span className="block pt-2 text-caption text-fg-muted">{label}</span>
        {children}
      </span>
    </li>
  );
}
