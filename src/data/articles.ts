import type { SolutionSlug } from './solutions';
/** Articoli del sito. Ogni blocco è un paragrafo, un sottotitolo o un elenco; i link sono [testo](url). */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

export type Article = {
  slug: string;
  sector: 'arredo-design' | 'banche-assicurazioni' | 'sicurezza' | 'documentale';
  /** Etichetta mostrata quando l'articolo non appartiene a un settore. */
  label?: string;
  /** Soluzione di riferimento: l'articolo compare nella sua pagina. */
  solution: SolutionSlug;
  title: string;
  seoTitle: string;
  description: string;
  date: string; // ISO
  readingMinutes: number;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: 'cos-e-un-pim',
    solution: 'pim-dam',
    sector: 'arredo-design',
    title: 'Cos’è un PIM e quando serve davvero: dati di prodotto, cataloghi e listini',
    seoTitle: 'Cos’è un PIM (e un DAM) e quando serve davvero',
    description:
      'PIM e DAM spiegati in modo semplice: cosa fanno, come si distinguono dall’ERP, quando un’azienda ne ha bisogno e come alimentano cataloghi e listini automatici.',
    date: '2026-12-16',
    readingMinutes: 5,
    body: [
      { type: 'p', text: 'Un PIM (Product Information Management) è il sistema in cui un’azienda raccoglie, completa e approva tutte le informazioni sui propri prodotti: descrizioni, misure, materiali, finiture, varianti, traduzioni, certificazioni. Da lì le informazioni partono verso il sito, i cataloghi, i listini, i marketplace e i rivenditori.' },
      { type: 'p', text: 'Un DAM (Digital Asset Management) fa lo stesso per le risorse multimediali: foto, disegni tecnici, video, schede in PDF. I due sistemi lavorano quasi sempre insieme: il PIM sa che il tavolo esiste in tre misure e quattro finiture, il DAM conserva la foto giusta per ognuna.' },
      { type: 'h2', text: 'PIM ed ERP: perché non basta il gestionale' },
      { type: 'p', text: 'Il gestionale (ERP) conosce i prodotti dal punto di vista amministrativo: codice, prezzo, giacenza, costo. Non è fatto per gestire una descrizione commerciale in cinque lingue, venti foto per articolo o gli abbinamenti tra finiture. Per questo, in molte aziende, queste informazioni finiscono in fogli Excel, cartelle condivise e nella testa di qualcuno.' },
      { type: 'p', text: 'Il PIM non sostituisce l’ERP: prende da lì codici e prezzi e aggiunge tutto il resto.' },
      { type: 'h2', text: 'I segnali che un PIM serve' },
      { type: 'ul', items: ['Le informazioni di prodotto stanno in più fogli Excel, e nessuno sa quale sia quello aggiornato.', 'Sito, catalogo e listino mostrano dati diversi per lo stesso articolo.', 'Introdurre un nuovo prodotto richiede settimane, perché ogni reparto deve aggiornare il proprio file.', 'Ogni nuova lingua o ogni nuovo marketplace significa ricopiare tutto da capo.', 'I rivenditori chiedono foto e schede tecniche, e ogni volta qualcuno deve cercarle.'] },
      { type: 'p', text: 'Se ne riconoscete due o tre, il problema non è il catalogo o il sito: è che i dati di prodotto non hanno una casa.' },
      { type: 'h2', text: 'Quando invece è troppo presto' },
      { type: 'p', text: 'Un PIM è un progetto vero: va scelto, configurato e soprattutto riempito con dati puliti. Se i prodotti sono poche decine, cambiano raramente e il canale è uno solo, un database ben tenuto può bastare. Conviene anche partire da un obiettivo concreto, per esempio il listino multilingua o il sito, invece di voler sistemare tutto in una volta.' },
      { type: 'h2', text: 'Dal PIM al catalogo, senza impaginare a mano' },
      { type: 'p', text: 'Il vantaggio più visibile di un PIM arriva quando è collegato alla pubblicazione. Una volta che i dati sono in un unico punto, cataloghi e listini non si impaginano più: si generano. Si cambia un prezzo o una descrizione nel PIM e il documento si aggiorna in tutte le lingue e in tutte le versioni. Ne abbiamo parlato nell’articolo sul [listino prezzi multilingua](/articoli/listino-prezzi-multilingua).' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Non vi chiediamo di cambiare PIM. Se ne avete già uno, o se state per sceglierne uno tra quelli diffusi sul mercato, come PimCore, colleghiamo Leaflet ai suoi dati e generiamo in automatico cataloghi, listini e schede prodotto. Se il PIM non c’è ancora, possiamo includerlo nel progetto. [Vedete la soluzione PIM e DAM](/soluzioni/pim-dam) oppure [mandateci il vostro listino](/contatti?richiesta=demo&settore=arredo): ve lo mostriamo impaginato in automatico durante la demo.' },
    ],
  },
  {
    slug: 'gestione-documentale-on-premise',
    solution: 'workflow-output-management',
    sector: 'documentale',
    label: 'Gestione documentale',
    title: 'Gestione documentale on premise: quando conviene tenere i documenti in casa',
    seoTitle: 'Gestione documentale on premise: quando conviene',
    description:
      'Cloud o server aziendali? Come scegliere un sistema di gestione documentale (ECM), cosa guardare nel prezzo e quando conviene installarlo on premise.',
    date: '2026-12-09',
    readingMinutes: 5,
    body: [
      { type: 'p', text: 'Contratti, fatture, ordini, schede tecniche, pratiche del personale. In molte aziende questi documenti vivono sparsi tra cartelle di rete, allegati email e armadi. Trovarli richiede tempo, e nessuno sa con certezza quale sia la versione giusta.' },
      { type: 'p', text: 'Un sistema di gestione documentale, o ECM (Enterprise Content Management), mette ordine: un unico archivio, regole su chi vede cosa, ricerca immediata e flussi che portano ogni documento alla persona che deve lavorarlo.' },
      { type: 'h2', text: 'Cloud o on premise: la domanda giusta' },
      { type: 'p', text: 'Oggi quasi tutte le offerte sono in cloud, e per molte aziende vanno benissimo. Ma non è l’unica strada. Un sistema on premise si installa sui server dell’azienda, e conviene soprattutto in quattro casi:' },
      { type: 'ul', items: ['i documenti contengono dati riservati (clienti, personale, progetti, prezzi) che non si vogliono far uscire dall’azienda;', 'il sistema deve dialogare con il gestionale e con i database interni, che spesso non sono raggiungibili dall’esterno;', 'il settore è regolato e chiede di sapere sempre dove sono i dati e chi vi accede;', 'si preferisce un costo prevedibile nel tempo invece di un abbonamento che cresce con lo spazio occupato.'] },
      { type: 'h2', text: 'Cosa guardare nel prezzo' },
      { type: 'p', text: 'Molti sistemi documentali si vendono a moduli: l’archivio è una voce, il workflow un’altra, i moduli elettronici un’altra ancora. Il prezzo iniziale sembra basso, poi cresce a ogni esigenza nuova. Prima di scegliere conviene chiedere:' },
      { type: 'ol', items: ['Cosa è incluso e cosa si paga a parte?', 'Il costo dipende dagli utenti registrati, da quelli collegati contemporaneamente o dallo spazio?', 'Quanto costa aggiungere un nuovo processo, per esempio l’approvazione delle fatture?', 'Chi fa l’assistenza, in che lingua e con che tempi?'] },
      { type: 'h2', text: 'Gestione documentale e conservazione a norma non sono la stessa cosa' },
      { type: 'p', text: 'Un dubbio frequente. Il sistema documentale serve a lavorare ogni giorno sui documenti: archiviarli, cercarli, approvarli. La conservazione digitale a norma, che dà valore legale nel tempo ai documenti informatici come le fatture elettroniche, segue regole specifiche e spesso si affida a un conservatore qualificato. I due sistemi lavorano insieme, ma sono cose diverse.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Proponiamo DocRecord, una piattaforma di gestione documentale che si installa sui vostri server ed è in italiano. Comprende archivio, workflow e moduli elettronici, e si paga per utente collegato contemporaneamente, non per modulo: un nuovo processo non aggiunge costi di licenza. [Vedete la soluzione](/soluzioni/workflow-output-management).' },
      { type: 'p', text: 'Se volete capire se fa per voi, partiamo da un processo che oggi vi fa perdere tempo. [Parliamone 30 minuti](/contatti).' },
    ],
  },
  {
    slug: 'ciclo-passivo-approvazione-fatture',
    solution: 'workflow-output-management',
    sector: 'documentale',
    label: 'Gestione documentale',
    title: 'Ciclo passivo: approvare le fatture e abbinarle agli ordini senza rincorrere nessuno',
    seoTitle: 'Ciclo passivo: approvazione fatture e abbinamento ordini',
    description:
      'Con la fattura elettronica il problema non è più ricevere le fatture, ma controllarle e approvarle. Come automatizzare abbinamento agli ordini e approvazioni.',
    date: '2026-12-09',
    readingMinutes: 5,
    body: [
      { type: 'p', text: 'Dal 2019 in Italia le fatture tra aziende arrivano in formato elettronico tramite il Sistema di Interscambio. Ricevere le fatture non è più un problema. Il lavoro vero comincia dopo: capire a quale ordine si riferisce ogni fattura, verificare che quantità e prezzi tornino, farla approvare dalla persona giusta e registrarla.' },
      { type: 'p', text: 'In molte aziende questa parte si fa ancora con email, fogli Excel e telefonate. Ed è lì che si perdono giorni.' },
      { type: 'h2', text: 'Dove si inceppa il ciclo passivo' },
      { type: 'ul', items: ['La fattura arriva in amministrazione, ma chi ha fatto l’ordine è in un altro reparto e deve confermare che la merce è arrivata.', 'L’approvatore è in ferie e la fattura resta ferma.', 'Importi o quantità non corrispondono all’ordine, e nessuno se ne accorge fino al pagamento.', 'I fornitori esteri mandano ancora fatture in PDF, da ricopiare a mano.', 'A fine anno nessuno sa dire chi ha approvato cosa, e quando.'] },
      { type: 'h2', text: 'Come funziona un ciclo passivo automatico' },
      { type: 'ol', items: ['La fattura entra nel sistema: il file elettronico dallo SDI, oppure il PDF del fornitore estero, da cui i dati vengono letti in automatico.', 'Il sistema la abbina all’ordine di acquisto aperto e controlla quantità e importi.', 'Se tutto torna, la fattura va avanti da sola. Se c’è una differenza, viene segnalata.', 'Le approvazioni seguono regole decise da voi, per esempio in base al fornitore o all’importo. Se l’approvatore è assente, la pratica passa al sostituto.', 'Ogni passaggio viene registrato: chi ha approvato, quando, con quali note.'] },
      { type: 'p', text: 'Il risultato è che l’amministrazione smette di rincorrere le persone e si occupa solo delle eccezioni.' },
      { type: 'h2', text: 'Cosa serve per partire' },
      { type: 'p', text: 'Non serve cambiare gestionale. Il sistema documentale si collega al database degli ordini e dei fornitori che avete già, e i dati approvati si esportano verso la contabilità in formati standard come CSV o XML.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Con DocRecord automatizziamo il ciclo passivo sui vostri server: lettura delle fatture, abbinamento agli ordini, approvazioni a più livelli e registro di controllo. È in italiano e si paga per utente collegato contemporaneamente. [Vedete la soluzione](/soluzioni/workflow-output-management) oppure [raccontateci come lavorate oggi](/contatti).' },
    ],
  },
  {
    slug: 'dematerializzazione-documenti-aziendali',
    solution: 'workflow-output-management',
    sector: 'documentale',
    label: 'Gestione documentale',
    title: 'Dematerializzazione dei documenti: da dove partire in un’azienda',
    seoTitle: 'Dematerializzazione documenti: da dove partire',
    description:
      'Dematerializzare non vuol dire scansionare tutto. Come scegliere il primo processo, cosa digitalizzare davvero e come misurare il risultato in un’azienda.',
    date: '2026-12-09',
    readingMinutes: 4,
    body: [
      { type: 'p', text: 'Dematerializzare i documenti significa farli nascere, circolare e restare in forma digitale invece che su carta. Molti progetti però partono dalla parte sbagliata: si scansionano anni di archivio e alla fine si ha una copia digitale del disordine di prima.' },
      { type: 'h2', text: 'Partire da un processo, non dall’archivio' },
      { type: 'p', text: 'Il valore della dematerializzazione non sta nel PDF, ma nel lavoro che non si fa più: le copie da far firmare, i fogli che girano tra uffici, le ricerche negli armadi. Per questo conviene partire da un processo preciso, con tre caratteristiche:' },
      { type: 'ul', items: ['si ripete spesso, ogni giorno o ogni settimana;', 'coinvolge più persone o più uffici;', 'oggi ha ritardi o errori che qualcuno sa già indicare.'] },
      { type: 'p', text: 'Esempi tipici sono l’approvazione delle fatture passive, le richieste di acquisto, le richieste di ferie e trasferte, i moduli di non conformità in produzione, i contratti da firmare.' },
      { type: 'h2', text: 'I quattro passi' },
      { type: 'ol', items: ['Scegliere il processo e misurare com’è oggi: quanti documenti al mese, quanto tempo, quanti errori.', 'Ridisegnarlo in digitale: chi riceve cosa, chi approva, cosa succede se qualcuno è assente.', 'Sostituire la carta con moduli elettronici e workflow, collegati ai dati che l’azienda ha già.', 'Misurare di nuovo dopo tre mesi e passare al processo successivo.'] },
      { type: 'h2', text: 'E l’archivio storico?' },
      { type: 'p', text: 'L’archivio cartaceo si affronta dopo, e solo per quello che serve davvero consultare. Per i documenti che vanno conservati con valore legale esistono regole specifiche sulla conservazione digitale, da verificare con il vostro consulente.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Con DocRecord gestiamo archivio, moduli elettronici e workflow in un’unica piattaforma installata sui vostri server, in italiano. Si paga per utente collegato contemporaneamente: dopo il primo processo, il secondo non aggiunge costi di licenza. [Vedete la soluzione](/soluzioni/workflow-output-management) oppure [scegliamo insieme il primo processo](/contatti).' },
    ],
  },
  {
    slug: 'modulistica-digitale-aziendale',
    solution: 'workflow-output-management',
    sector: 'documentale',
    label: 'Gestione documentale',
    title: 'Modulistica digitale: moduli aziendali con firma e approvazione automatica',
    seoTitle: 'Modulistica digitale: moduli con firma e approvazione',
    description:
      'Dai moduli Word e PDF stampati ai moduli elettronici: campi che si compilano da soli, firma, approvazioni a più livelli e un archivio dove ritrovare tutto.',
    date: '2026-12-09',
    readingMinutes: 4,
    body: [
      { type: 'p', text: 'Richieste di acquisto, ferie, rimborsi spese, apertura di un nuovo cliente, segnalazioni di non conformità. Ogni azienda ha decine di moduli. Spesso sono file Word o PDF da stampare, compilare a penna, firmare e consegnare a mano o per email.' },
      { type: 'p', text: 'Il problema non è il modulo in sé, ma quello che succede dopo: dati da ricopiare, firme da rincorrere, fogli che si perdono e nessuna traccia di chi ha deciso cosa.' },
      { type: 'h2', text: 'Cosa cambia con un modulo elettronico' },
      { type: 'ul', items: ['Campi che si adattano alle risposte: se la spesa supera una soglia, compare il campo per la giustificazione.', 'Dati che si compilano da soli, presi dai database aziendali: anagrafica del dipendente, codice cliente, centro di costo.', 'Firma direttamente sul modulo, anche da smartphone o tablet.', 'Approvazioni a più livelli, che partono da sole e passano al sostituto se qualcuno è assente.', 'Un archivio dove ogni modulo compilato si ritrova in pochi secondi.'] },
      { type: 'h2', text: 'Quali moduli digitalizzare per primi' },
      { type: 'p', text: 'Conviene partire da quelli che si compilano più spesso e che passano per più persone. Le richieste di acquisto e i rimborsi spese sono quasi sempre buoni candidati: tanti moduli, tante approvazioni, tanti ritardi.' },
      { type: 'h2', text: 'Una nota sulla firma' },
      { type: 'p', text: 'Per le approvazioni interne una firma elettronica sul modulo è di solito sufficiente. Per i documenti che richiedono una firma con pieno valore legale, come certi contratti, servono strumenti di firma qualificata: conviene chiarirlo con il vostro consulente prima di partire.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Con DocRecord create moduli elettronici con campi condizionali, firma e workflow di approvazione, utilizzabili da computer e da dispositivi mobili, in italiano. Tutto resta sui vostri server, e i moduli compilati entrano direttamente nell’archivio documentale. [Vedete la soluzione](/soluzioni/workflow-output-management) oppure [mandateci un modulo che usate oggi](/contatti).' },
    ],
  },
  {
    slug: 'stampa-anticontraffazione-documenti',
    solution: 'sicurezza-documenti',
    sector: 'sicurezza',
    label: 'Sicurezza documenti',
    title: 'Stampa anticontraffazione: come proteggere certificati e documenti con le stampanti che avete già',
    seoTitle: 'Stampa anticontraffazione dei documenti',
    description:
      'Microstampa, filigrane, sfondi anti-copia e verifica da smartphone: come rendere certificati, referti e fatture difficili da falsificare, su carta comune.',
    date: '2026-12-09',
    readingMinutes: 4,
    body: [
      { type: 'p', text: 'Un certificato di conformità, un referto, una fattura in contrassegno, un certificato anagrafico. Sono documenti che valgono qualcosa proprio perché sono originali, e per questo qualcuno ha interesse a copiarli o modificarli.' },
      { type: 'p', text: 'La maggior parte delle frodi non crea un documento da zero: modifica quello vero. Cambia un nome, una data, un numero di serie, un importo. Con uno scanner e un programma di grafica bastano pochi minuti.' },
      { type: 'h2', text: 'Serve davvero la carta di sicurezza?' },
      { type: 'p', text: 'La soluzione classica è la carta prestampata con elementi di sicurezza. Funziona, ma ha tre limiti: costa, va gestita a magazzino come un valore, e protegge il foglio, non i dati stampati sopra. Un importo modificato su carta di sicurezza resta un importo modificato.' },
      { type: 'p', text: 'L’alternativa è portare la protezione nella stampa stessa: gli elementi di sicurezza vengono generati insieme al documento, su carta comune e con le stampanti già in uso, e possono contenere proprio i dati da proteggere.' },
      { type: 'h2', text: 'Le tecniche più usate' },
      { type: 'ul', items: ['Microstampa: righe di testo così piccole da sembrare una linea continua. Una fotocopia o una scansione le rende illeggibili, e possono ripetere i dati del documento, come il nome o l’importo.', 'Filigrane stampate: un segno visibile solo inclinando il foglio sotto la luce, che le fotocopiatrici non riproducono.', 'Sfondi anti-copia: un motivo che sull’originale quasi non si vede e che nella fotocopia fa comparire una scritta come “COPIA”.', 'Elementi a inchiostro UV: invisibili a occhio nudo, compaiono sotto una lampada ultravioletta.', 'Codici di verifica: un codice stampato che contiene i dati principali del documento e che si controlla con uno smartphone.'] },
      { type: 'p', text: 'Nessuna tecnica da sola è sufficiente. La protezione vera nasce dalla combinazione di più livelli, scelti in base al documento e a chi lo deve controllare.' },
      { type: 'h2', text: 'La verifica conta quanto la stampa' },
      { type: 'p', text: 'Un elemento di sicurezza serve solo se qualcuno lo controlla. Chi riceve il documento, che sia un ufficio, un cliente o un corriere, deve poter capire in pochi secondi se ha in mano l’originale. Per questo i sistemi più efficaci affiancano alla stampa un’app di verifica: si inquadra il codice e si confrontano i dati letti con quelli stampati.' },
      { type: 'p', text: 'Un altro elemento utile è la tracciabilità: sapere chi ha stampato quale documento, quando e da quale postazione. Se un documento falso circola, si capisce da dove è partito.' },
      { type: 'h2', text: 'Dove si usa' },
      { type: 'ul', items: ['Certificati di conformità dei veicoli, che per il [Regolamento UE 167/2013](/case-study/certificati-conformita) devono avere caratteristiche contro la contraffazione.', '[Referti e certificati sanitari](/case-study/sanita), che non devono essere alterati.', '[Fatture in contrassegno](/case-study/fatture-contrassegno), dove l’importo può essere gonfiato prima della consegna.', '[Documenti di produzione](/case-study/anti-copia-produzione), dove una fotocopia non deve poter sostituire l’originale.', '[Certificati anagrafici](/case-study/certificati-anagrafici) emessi da più uffici.'] },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Installiamo SecureDocs Sentry, che applica microstampa, filigrane, sfondi anti-copia ed elementi UV ai documenti mentre vengono stampati, su carta comune e con le stampanti di rete che avete già. I documenti si verificano con l’app SecureDocs Mobile, per iOS e Android. [Scoprite la soluzione](/soluzioni/sicurezza-documenti).' },
      { type: 'p', text: 'Se avete un documento che vi preoccupa, mandatecene un esempio senza dati reali: vi mostriamo come verrebbe protetto. [Scriveteci qui](/contatti).' },
    ],
  },
  {
    slug: 'convertire-afp-in-pdf',
    solution: 'conversione-pdf',
    sector: 'banche-assicurazioni',
    title: 'Convertire AFP in PDF: cosa serve davvero quando i file sono migliaia',
    seoTitle: 'Convertire AFP in PDF: guida per banche e aziende',
    description:
      'I file AFP nascono da mainframe e AS/400 e non si aprono come un PDF. Perché convertirli non è banale e cosa controllare quando sono migliaia al giorno.',
    date: '2026-12-09',
    readingMinutes: 5,
    body: [
      { type: 'p', text: 'Chi lavora in una banca, in un’assicurazione o in un’azienda con un mainframe prima o poi incontra un file AFP. Di solito succede così: serve un estratto conto in PDF da mandare per email, o da mettere in archivio, e il documento esiste solo nel formato con cui va alla stampante di produzione.' },
      { type: 'p', text: 'Un singolo file si gestisce in qualche modo. Il problema vero è quando i file sono migliaia al giorno, e devono uscire in PDF tutti, puntuali e identici alla versione stampata.' },
      { type: 'h2', text: 'Che cos’è un file AFP' },
      { type: 'p', text: 'AFP (Advanced Function Presentation) è un’architettura per la stampa di produzione nata in IBM negli anni ’80 e oggi mantenuta come standard aperto dall’[AFP Consortium](https://afpcinc.org). È pensata per volumi enormi: estratti conto, polizze, bollette, avvisi, stampati a milioni di pagine su sistemi z/OS, IBM i (AS/400) e simili.' },
      { type: 'p', text: 'Un file AFP non è un documento autonomo come un PDF. Contiene il testo e la posizione degli elementi, ma spesso richiama risorse esterne:' },
      { type: 'ul', items: ['font specifici per la stampa di produzione;', 'overlay, cioè gli sfondi fissi come la carta intestata o i riquadri del modulo;', 'page segment, cioè immagini come loghi e firme;', 'regole di impaginazione (form definition e page definition) che dicono come disporre i dati sulla pagina.'] },
      { type: 'p', text: 'Se queste risorse non sono disponibili al momento della conversione, il PDF esce con font sbagliati, loghi mancanti o testi fuori posto.' },
      { type: 'h2', text: 'Perché i convertitori online non vanno bene' },
      { type: 'p', text: 'Per un file di prova trovato in rete un convertitore online può bastare. Per i documenti veri no, per due motivi.' },
      { type: 'ol', items: ['Gli estratti conto e le polizze contengono dati personali e bancari dei clienti. Caricarli su un servizio esterno significa farli uscire dall’azienda, con tutto quello che comporta per il GDPR e, nel settore finanziario, per [DORA](/articoli/dora-documenti-clienti).', 'Un convertitore generico raramente ha le risorse giuste (font, overlay, immagini) con cui il file è stato prodotto, quindi il risultato non è fedele all’originale.'] },
      { type: 'h2', text: 'Cosa controllare in una conversione di produzione' },
      { type: 'p', text: 'Quando la conversione diventa un processo quotidiano, contano cose che con un file singolo non si vedono:' },
      { type: 'ul', items: ['Fedeltà: il PDF deve essere identico alla versione stampata, con gli stessi font, overlay e immagini.', 'Volume e tempi: migliaia di documenti devono essere pronti entro la finestra notturna, non il giorno dopo.', 'Divisione: un unico file AFP spesso contiene i documenti di migliaia di clienti, che vanno separati in un PDF per cliente.', 'Indici: i dati come numero di conto o codice cliente devono accompagnare ogni PDF, per l’archivio e per l’invio email.', 'Archiviazione: per la conservazione a lungo termine serve spesso il formato PDF/A.', 'Automazione: la conversione deve partire da sola, senza qualcuno che apra i file a mano.'] },
      { type: 'h2', text: 'Riscrivere le applicazioni o convertire il flusso?' },
      { type: 'p', text: 'Quando serve un canale nuovo, come l’email o l’area clienti online, la tentazione è riscrivere i programmi che producono i documenti. È la strada più costosa e lenta: quei programmi spesso hanno decenni, funzionano bene e nessuno vuole toccarli.' },
      { type: 'p', text: 'La strada più semplice è lasciare le applicazioni come sono e convertire il flusso in uscita. Il mainframe continua a produrre AFP, e un software di conversione lo trasforma in PDF, PCL o PostScript a seconda della destinazione: stampa, email o archivio.' },
      { type: 'h2', text: 'Come lavoriamo noi' },
      { type: 'p', text: 'Installiamo nei vostri server iCONVERT, che converte i flussi IBM AFP in PDF, PCL e PostScript, e i nostri strumenti per [dividere, indicizzare e ottimizzare i PDF](/soluzioni/conversione-pdf). I dati dei clienti non escono dall’azienda, e siamo l’unico interlocutore per installazione e assistenza, in italiano.' },
      { type: 'p', text: 'Il modo più semplice per capire se fa per voi è un test: ci mandate un campione di file AFP anonimizzato, con le relative risorse, e vi mostriamo il PDF che ne esce. [Chiedete il test gratuito](/contatti?richiesta=demo&settore=finanza).' },
    ],
  },
  {
    slug: 'dora-documenti-clienti',
    solution: 'documenti-dati-variabili',
    sector: 'banche-assicurazioni',
    title: 'DORA e documenti ai clienti: cosa cambia per chi produce estratti conto e polizze',
    seoTitle: 'DORA e documenti ai clienti: cosa cambia',
    description:
      'DORA si applica a banche, assicurazioni e gestori. Anche i sistemi che producono estratti conto e polizze sono servizi ICT: cosa chiedere al fornitore.',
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
      { type: 'p', text: 'Installiamo i software per la produzione dei documenti nella vostra infrastruttura, quindi i dati dei clienti non escono. Siamo l’unico interlocutore per vendita, installazione e assistenza, in italiano.' },
      { type: 'p', text: 'Questo articolo è una sintesi divulgativa e non sostituisce il parere del vostro ufficio compliance. Se volete capire come si colloca il vostro sistema documentale rispetto a DORA, [parliamone 30 minuti](/contatti?richiesta=demo&settore=finanza).' },
    ],
  },
  {
    slug: 'listino-prezzi-multilingua',
    solution: 'database-publishing',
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
      { type: 'p', text: 'Il modo più semplice è una prova sui vostri dati. Ci mandate il listino e il modello grafico, e durante la demo vi mostriamo il vostro listino impaginato in automatico, senza impegno. Lavoriamo così dal 1993 con aziende come Calligaris, Moroso e Stosa.' },
    ],
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);

export const articlesFor = (pred: (a: Article) => boolean, exclude?: string) =>
  articles.filter((a) => a.slug !== exclude && pred(a)).sort((x, y) => y.date.localeCompare(x.date));
