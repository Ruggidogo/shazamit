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
    slug: 'dora-documenti-clienti',
    sector: 'banche-assicurazioni',
    title: 'DORA e documenti ai clienti: cosa cambia per chi produce estratti conto e polizze',
    seoTitle: 'DORA e documenti ai clienti: cosa cambia',
    description:
      'Dal 17 gennaio 2025 DORA si applica a banche, assicurazioni e gestori. Anche i sistemi che producono estratti conto e polizze sono servizi ICT: cosa chiedere al fornitore.',
    date: '2026-12-09',
    readingMinutes: 5,
    body: [
      { type: 'p', text: 'Estratti conto, rendiconti, polizze, quietanze, comunicazioni di trasparenza: per una banca o un’assicurazione sono documenti obbligatori, che devono partire in tempo e senza errori. Dietro c’è quasi sempre un sistema informatico dedicato, che prende i dati dai sistemi centrali e li trasforma in documenti per la stampa, il PDF e l’email.' },
      { type: 'p', text: 'Dal 17 gennaio 2025 questo sistema rientra a pieno titolo nel perimetro di DORA, il [Regolamento (UE) 2022/2554](https://eur-lex.europa.eu/eli/reg/2022/2554/oj) sulla resilienza operativa digitale del settore finanziario.' },
      { type: 'h2', text: 'Che cos’è DORA, in breve' },
      { type: 'p', text: 'DORA si applica a banche, imprese di investimento, gestori del risparmio, istituti di pagamento e imprese di assicurazione e riassicurazione. In Italia la vigilanza è di Banca d’Italia, Consob e IVASS, ciascuna per i propri soggetti. Il regolamento si regge su cinque aree, come le riassume la [Banca d’Italia](https://www.bancaditalia.it/media/approfondimenti/2024/regolamento-dora/index.html):' },
      { type: 'ol', items: ['gestione del rischio ICT;', 'segnalazione degli incidenti ICT gravi;', 'test di resilienza operativa digitale;', 'gestione del rischio legato ai fornitori terzi di servizi ICT;', 'condivisione delle informazioni sulle minacce.'] },
      { type: 'p', text: 'Per chi produce documenti ai clienti, il punto che pesa di più è il quarto.' },
      { type: 'h2', text: 'Il sistema documentale è un servizio ICT' },
      { type: 'p', text: 'Un software che genera e distribuisce estratti conto, con la sua manutenzione e assistenza, è un servizio ICT fornito da terzi. Se il documento supporta una funzione essenziale o importante, come spesso accade per le comunicazioni obbligatorie ai clienti, gli obblighi aumentano. In particolare DORA chiede di:' },
      { type: 'ul', items: ['censire ogni accordo con fornitori ICT nel registro delle informazioni;', 'avere contratti con clausole precise su livelli di servizio, sicurezza, luogo in cui sono trattati i dati, diritti di accesso e di audit;', 'preparare una strategia di uscita, cioè sapere come cambiare fornitore o riportare il servizio in casa senza interrompere l’attività;', 'valutare il rischio di concentrazione, quando troppi servizi dipendono dallo stesso fornitore.'] },
      { type: 'h2', text: 'Cloud o installato in casa: cosa cambia' },
      { type: 'p', text: 'DORA non vieta il cloud e non rende automaticamente conforme un software installato nei propri server. Cambia però quanto è complesso dimostrare il controllo.' },
      { type: 'p', text: 'Con un servizio in cloud i dati dei clienti escono dall’azienda: bisogna sapere in quale paese sono trattati, chi può accedervi e come si recuperano se il rapporto finisce. Con un software installato nei vostri server i dati restano dove sono già, e la strategia di uscita è più semplice: il sistema, i modelli dei documenti e i dati sono vostri.' },
      { type: 'p', text: 'È uno dei motivi per cui molte banche e assicurazioni italiane continuano a produrre i documenti ai clienti in casa.' },
      { type: 'h2', text: 'Tre domande da fare al vostro fornitore' },
      { type: 'ol', items: ['Dove vengono trattati i dati dei clienti, e chi può accedervi? La risposta deve stare nel contratto, non solo in una presentazione.', 'Se domani cambiamo fornitore, come recuperiamo modelli, dati e archivi, e in quanto tempo? È la base della vostra strategia di uscita.', 'Chi ci assiste in caso di incidente, in che tempi e in quale lingua? Gli incidenti gravi vanno classificati e segnalati all’autorità di vigilanza entro tempi stretti.'] },
      { type: 'p', text: 'Se una di queste risposte non è chiara, è il momento di rivedere il contratto o il sistema.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Installiamo i software per la produzione dei documenti nella vostra infrastruttura, quindi i dati dei clienti non escono. Siamo l’unico interlocutore per vendita, installazione e assistenza, in italiano, e forniamo le informazioni che servono per il vostro registro e per la strategia di uscita.' },
      { type: 'p', text: 'Questo articolo è una sintesi divulgativa e non sostituisce il parere del vostro ufficio compliance. Se volete capire come si colloca il vostro sistema documentale rispetto a DORA, [parliamone 30 minuti](/contatti?richiesta=demo&settore=finanza).' },
    ],
  },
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
