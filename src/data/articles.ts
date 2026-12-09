/** Articoli del sito. Ogni blocco è un paragrafo, un sottotitolo o un elenco; i link sono [testo](url). */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

export type Article = {
  slug: string;
  sector: 'arredo-design' | 'banche-assicurazioni' | 'sicurezza';
  /** Etichetta mostrata quando l'articolo non appartiene a un settore. */
  label?: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string; // ISO
  readingMinutes: number;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: 'stampa-anticontraffazione-documenti',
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
    sector: 'banche-assicurazioni',
    title: 'Convertire AFP in PDF: cosa serve davvero quando i file sono migliaia',
    seoTitle: 'Convertire AFP in PDF: guida per banche e aziende',
    description:
      'I file AFP nascono da mainframe e AS/400 e non si aprono come un PDF. Perché la conversione non è banale e cosa controllare quando i documenti sono migliaia al giorno.',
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
      { type: 'p', text: 'Installiamo i software per la produzione dei documenti nella vostra infrastruttura, quindi i dati dei clienti non escono. Siamo l’unico interlocutore per vendita, installazione e assistenza, in italiano.' },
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
      { type: 'p', text: 'Il modo più semplice è una prova sui vostri dati. Ci mandate il listino e il modello grafico, e durante la demo vi mostriamo il vostro listino impaginato in automatico, senza impegno. Lavoriamo così dal 1993 con aziende come Calligaris, Moroso e Stosa.' },
    ],
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);
