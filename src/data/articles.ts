/** Articoli del sito. Ogni blocco è un paragrafo, un sottotitolo o un elenco; i link sono [testo](url). */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

export type Article = {
  slug: string;
  sector: 'arredo-design' | 'banche-assicurazioni';
  title: string;
  seoTitle: string;
  description: string;
  date: string; // ISO
  readingMinutes: number;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: 'listino-prezzi-multilingua',
    sector: 'arredo-design',
    title: 'Listino prezzi in 4 lingue: quanto costa davvero farlo a mano',
    seoTitle: 'Listino prezzi in 4 lingue: quanto costa farlo a mano',
    description:
      'Ogni cambio prezzo in un listino multilingua costa ore di impaginazione e rischi di errore. Come calcolarlo e come farlo generare dai dati del gestionale.',
    date: '2026-12-09',
    readingMinutes: 4,
    body: [
      { type: 'p', text: 'Un listino prezzi dell’arredo non è mai uno solo. C’è la versione per l’Italia e quella per l’export, il listino al pubblico e quello netto per i rivenditori, e ognuno esce in italiano, inglese, tedesco e francese. Basta un aumento del legno o una nuova finitura e tutto va rifatto.' },
      { type: 'p', text: 'In molte aziende questo lavoro si fa ancora a mano: qualcuno esporta i prezzi dal gestionale, li copia nel file di impaginazione, controlla riga per riga e ripete tutto per ogni lingua. Funziona, ma ha un costo che raramente qualcuno misura.' },
      { type: 'h2', text: 'Il conto che nessuno fa' },
      { type: 'p', text: 'Proviamo con numeri tipici di un’azienda media del mobile. Sono un esempio: con i vostri il risultato cambia, ma il metodo è lo stesso.' },
      { type: 'ul', items: ['Un listino di 300 pagine.', '4 lingue, quindi 1.200 pagine per ogni edizione.', '3 aggiornamenti di prezzo all’anno.', '10 minuti per pagina tra copia dei dati, impaginazione e controllo.'] },
      { type: 'p', text: 'Il totale è di 600 ore all’anno, cioè 75 giornate di lavoro di una persona, spese a rifare documenti che esistono già. A 40 euro l’ora sono 24.000 euro, senza contare il ritardo con cui il listino arriva ai rivenditori.' },
      { type: 'p', text: 'Nella nostra home c’è un calcolatore che fa questo conto con i vostri numeri: [provatelo qui](/#prova).' },
      { type: 'h2', text: 'Il costo nascosto: gli errori' },
      { type: 'p', text: 'Il tempo non è il problema più grave. Quando un prezzo viene copiato a mano 4 volte, prima o poi una delle 4 versioni resta indietro. Il rivenditore tedesco ordina al prezzo vecchio, il cliente francese riceve la finitura sbagliata, e la differenza la paga l’azienda.' },
      { type: 'p', text: 'Più lingue e più varianti avete, più alta è la probabilità che succeda. E di solito succede proprio sotto scadenza, quando il listino deve uscire per una fiera.' },
      { type: 'h2', text: 'Come funziona un listino generato dai dati' },
      { type: 'p', text: 'L’alternativa è non impaginare più il listino, ma generarlo. I prezzi, le finiture, le misure e le traduzioni restano dove sono già: nel gestionale o in un database. Il software prende i dati e compone le pagine secondo un modello grafico che si disegna una volta sola.' },
      { type: 'ol', items: ['Il prezzo cambia nel gestionale, una volta.', 'Il software rigenera tutte le versioni: lingue, mercati, listino pubblico e rivenditori.', 'Il grafico controlla il risultato invece di rifarlo.'] },
      { type: 'p', text: 'Così il listino è sempre allineato ai dati, e una nuova lingua costa la traduzione dei testi, non un’altra impaginazione.' },
      { type: 'h2', text: 'Un caso reale' },
      { type: 'p', text: 'ASWO distribuisce in tutta Europa ricambi per elettrodomestici ed elettronica. Il suo catalogo conta circa 1.000 pagine e oltre 30.000 articoli. Prima veniva impaginato a mano; oggi una sola persona lo rigenera tutto in 30 minuti, collegato direttamente ai dati del gestionale. [Leggete il caso completo](/case-study/aswo).' },
      { type: 'h2', text: 'E i dati restano in casa' },
      { type: 'p', text: 'Molte aziende dell’arredo non vogliono mandare listini e prezzi su piattaforme esterne. Le soluzioni che installiamo funzionano nei vostri server: i dati non escono dall’azienda e il sistema resta vostro.' },
      { type: 'h2', text: 'Da dove partire' },
      { type: 'p', text: 'Il modo più semplice è una prova sui vostri dati. Ci mandate un estratto del listino e vi restituiamo 10 pagine generate in automatico, senza impegno. Lavoriamo così dal 1993 con aziende come Calligaris, Moroso e Stosa.' },
    ],
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);
