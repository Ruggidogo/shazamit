/**
 * I due settori su cui si concentra la comunicazione (piano di rilancio 2027-2029).
 * Le referenze citate sono solo quelle autorizzate (vedi `clients` in site.ts).
 */
import type { SolutionSlug } from './solutions';

export type SectorSlug = 'arredo-design' | 'banche-assicurazioni';

export type Sector = {
  slug: SectorSlug;
  nav: string;
  eyebrow: string;
  title: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  /** Documenti tipici del settore, mostrati come "pila" nell'illustrazione e in elenco. */
  documents: string[];
  pains: { title: string; text: string }[];
  flow: { title: string; text: string }[];
  promise: { title: string; paragraphs: string[] };
  products: string[];
  solutions: SolutionSlug[];
  /** Nomi dei clienti (devono esistere in `clients`) da mostrare come referenze. */
  references: string[];
  referencesNote?: string;
  caseSlugs: string[];
  offer: { title: string; text: string; cta: string; to: string };
};

export const sectors: Sector[] = [
  {
    slug: 'arredo-design',
    nav: 'Arredo e design',
    eyebrow: 'Arredo, design e manifattura',
    title: 'Cataloghi e listini che si rifanno da soli a ogni collezione.',
    intro:
      'Finiture, varianti, prezzi per paese e per rivenditore, nuove lingue a ogni mercato. Con Leaflet il catalogo e il listino si rigenerano dai dati del vostro ERP o PIM, con l’impaginazione che il vostro marchio richiede. Il software gira nei vostri server.',
    seoTitle: 'Cataloghi e listini automatici per l’arredo',
    seoDescription:
      'Cataloghi, listini prezzi e schede prodotto per aziende dell’arredo e del design generati in automatico da ERP o PIM, in tutte le lingue. Software on-premise, assistenza in italiano.',
    documents: ['Catalogo generale', 'Listino prezzi Italia', 'Price list export', 'Listino netto rivenditori', 'Schede tecniche e finiture'],
    pains: [
      {
        title: 'Il listino cambia, il lavoro ricomincia',
        text: 'Ogni aggiornamento di prezzi o di gamma costringe a rifare a mano decine o centinaia di pagine, con il rischio di pubblicare un prezzo sbagliato.',
      },
      {
        title: 'Più mercati, più lingue, più versioni',
        text: 'Un nuovo paese significa un nuovo listino, una nuova valuta, nuove traduzioni. Le versioni si moltiplicano più in fretta delle persone che le curano.',
      },
      {
        title: 'Grafici usati come dattilografi',
        text: 'Chi dovrebbe curare l’immagine del marchio passa le giornate a ricopiare codici, misure e prezzi dal gestionale all’impaginato.',
      },
    ],
    flow: [
      { title: 'I vostri dati', text: 'Articoli, finiture, misure, immagini e prezzi restano nell’ERP, nel PIM o in Excel.' },
      { title: 'I modelli', text: 'Pochi template definiscono una volta per tutte layout, tabelle e regole di impaginazione.' },
      { title: 'La generazione', text: 'Catalogo e listini si compongono in automatico, per ogni lingua, paese e rivenditore.' },
      { title: 'L’uscita', text: 'PDF per la tipografia e per il web, oppure InDesign per i ritocchi del vostro studio grafico.' },
    ],
    promise: {
      title: 'Il vostro stile grafico, senza il lavoro ripetitivo.',
      paragraphs: [
        'Non vi chiediamo di semplificare il catalogo per adattarlo al software. Partiamo dalle vostre pagine migliori e le trasformiamo in modelli: tabelle di finiture, varianti, note e prezzi vengono impaginate come le impaginereste a mano.',
        'Quando cambia un prezzo o entra una collezione, si rigenera. Il grafico torna a fare il grafico.',
      ],
    },
    products: ['Leaflet', 'InBetween'],
    solutions: ['database-publishing', 'pim-dam'],
    references: ['Calligaris', 'Moroso', 'Magis', 'Stosa Cucine', 'Alberta', 'Pianca'],
    caseSlugs: ['aswo', 'facq', 'philips-massive'],
    offer: {
      title: 'Mandateci un listino. Vi mostriamo come diventa automatico.',
      text: 'In una call di 30 minuti guardiamo insieme un vostro catalogo o listino e vi diciamo quanto se ne può automatizzare. Poi, se volete, Try-and-Buy di 30 giorni sui vostri dati.',
      cta: 'Prenota l’analisi del listino',
      to: '/contatti?richiesta=demo&settore=arredo',
    },
  },
  {
    slug: 'banche-assicurazioni',
    nav: 'Banche e assicurazioni',
    eyebrow: 'Banche, assicurazioni e risparmio gestito',
    title: 'Comunicazioni ai clienti ad alto volume, senza far uscire un dato.',
    intro:
      'Estratti conto, rendiconti, polizze, lettere e comunicazioni periodiche generati dai vostri sistemi, anche quelli più vecchi, e distribuiti su carta, PDF ed email. Il software è installato nella vostra infrastruttura e un solo interlocutore italiano vi segue dalla vendita all’assistenza.',
    seoTitle: 'Comunicazioni ai clienti on-premise per banche e assicurazioni',
    seoDescription:
      'Estratti conto, rendiconti, polizze e comunicazioni periodiche generati e convertiti on-premise, anche da flussi AFP e sistemi legacy. Per banche, assicurazioni e società di gestione.',
    documents: ['Estratto conto', 'Rendiconto periodico', 'Polizza e quietanza', 'Comunicazione di trasparenza', 'Lettera al cliente'],
    pains: [
      {
        title: 'Sistemi legacy che nessuno vuole toccare',
        text: 'I documenti nascono da mainframe, AS/400 o flussi AFP. Ogni modifica a un modello richiede settimane di sviluppo e test.',
      },
      {
        title: 'Dati che non possono uscire',
        text: 'Dati di clienti e posizioni non possono finire nel cloud di un fornitore estero: la soluzione deve girare nei vostri data center.',
      },
      {
        title: 'Migrazioni che non possono fermare la produzione',
        text: 'Quando si cambia sistema informativo o si dismette il mainframe, estratti conto e comunicazioni devono continuare a uscire, giorno dopo giorno.',
      },
    ],
    flow: [
      { title: 'I vostri sistemi', text: 'Mainframe, AS/400, core banking, gestionali di polizza: i dati restano dove sono.' },
      { title: 'Conversione', text: 'I flussi AFP, PCL, PostScript o di testo vengono letti e trasformati senza riscrivere le applicazioni.' },
      { title: 'Composizione', text: 'Ogni documento viene personalizzato con i dati del cliente, secondo regole che gestite voi.' },
      { title: 'Distribuzione', text: 'Stampa di produzione, PDF, email e archivio, dallo stesso flusso e con la stessa grafica.' },
    ],
    promise: {
      title: 'Tutto in casa vostra, un solo interlocutore.',
      paragraphs: [
        'Dal 17 gennaio 2025 il regolamento europeo DORA chiede a banche e assicurazioni di governare con più attenzione i fornitori ICT esterni. Un software che gira nei vostri server, con assistenza di primo e secondo livello in Italia, tiene il perimetro semplice.',
        'Shazam I.T. vende, installa, configura e assiste direttamente. Nessun passaggio di mano tra rivenditore, produttore e consulente.',
      ],
    },
    products: ['Paris', 'iCONVERT', 'SecureDocs Sentry'],
    solutions: ['documenti-dati-variabili', 'conversione-pdf', 'sicurezza-documenti'],
    references: [],
    referencesNote: 'Lavoriamo con gruppi assicurativi, società di gestione del risparmio e banche di credito cooperativo.',
    caseSlugs: ['certificati-anagrafici', 'fatture-contrassegno'],
    offer: {
      title: 'Partiamo dal vostro flusso più costoso.',
      text: 'In 30 minuti analizziamo un flusso di stampa o una comunicazione periodica e vi diciamo come semplificarla senza toccare le applicazioni che la producono.',
      cta: 'Prenota l’analisi del flusso',
      to: '/contatti?richiesta=demo&settore=finanza',
    },
  },
];

export const sectorBySlug = (slug?: string) => sectors.find((s) => s.slug === slug);
