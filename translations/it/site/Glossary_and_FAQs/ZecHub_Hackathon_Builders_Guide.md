# guida per builder di ZecHub hackathon

Una breve guida pratica per costruire qualcosa che le persone useranno. È pensata per chi si cimenta per la prima volta nella creazione di un progetto e partecipa a un hackathon ZecHub o Zcash, per gli sviluppatori di altri ecosistemi che si avvicinano a Zcash e per chiunque voglia trasformare un progetto nato a un hackathon in qualcosa di duraturo.

## Prima di metterti a costruire

### Parti dal perché

Prima di aprire l’editor, individua il problema che stai cercando di risolvere e perché dovrebbe interessare a qualcuno. Un semplice test può aiutarti: se ciò che stai costruendo non esistesse, a qualcuno mancherebbe? Costruisci qualcosa che useresti tu stesso. Zcash esiste per garantire la privacy, quindi cerca di capire perché la privacy è importante per le persone a cui ti rivolgi, e lascia che questo influenzi l’intero progetto.

### Impara prima lo stack

Per chi sviluppa su altre chain, la sorpresa più comune è la curva di apprendimento dell’infrastruttura Zcash, non la programmazione. Prima di progettare la tua app, prenditi il tempo per capire come si integrano i vari elementi. Inizia dallo stack di base, spesso chiamato Z al cubo: zebrad, un server leggero e un wallet. Poi familiarizza con gli strumenti per sviluppatori:

1. Leggi la pagina per sviluppatori sul wiki, all’indirizzo [zechub.wiki/sviluppatori](https://zechub.wiki/developers): è il punto di partenza consigliato
2. Esplora zingolib e zingo-cli, le cui chiamate coprono la maggior parte delle esigenze dei progetti nei vari percorsi
3. Dai un’occhiata a librustzcash e al wallet di riferimento ZODL per trovare componenti di base a basso livello
4. Per un progetto FROST, usa frostd di Zcash Foundation e frost-core da crates.io e affidati all’IA per aiutarti con le definizioni, anche se usare FROST in modo sicuro richiede comunque impegno e tempo

### Capisci cosa significa mainnet

Diversi percorsi richiedono che la tua app interagisca con la mainnet di Zcash. In pratica, significa che il tuo progetto, o chi lo usa, incluso un agente IA, invia o riceve fondi reali sulla mainnet, oppure sviluppa e migliora gli strumenti che lo rendono possibile. Se la tua app effettua transazioni, devi dimostrarlo sulla mainnet nella tua submission.

Sviluppa su testnet. Le operazioni sulla mainnet costano ZEC reali e diventeranno sempre più costose nel tempo, quindi testnet è il luogo consigliato per iterare. Passa a mainnet per la dimostrazione finale. Quando progetti il flusso, tieni presente un dettaglio: quando i fondi arrivano a un indirizzo schermato, il wallet deve scansionare la blockchain e trovarli prima che possano essere spesi, e la scansione richiede un po’ di tempo. Prevedi questa breve attesa nella tua app, invece di dare per scontato che i fondi in arrivo siano subito disponibili.

## Mentre costruisci

### Mantieni le cose semplici

Un’idea semplice, realizzata bene, ha battuto molte volte un’idea complessa. I giudici hanno visto vincere nello stesso evento un concetto di base su un progetto più ambizioso dal punto di vista tecnico, perché risolveva un problema reale ed era facile da capire. Assumiti meno impegni di quanti pensi di riuscire a portare a termine. Trascurare i dettagli, puntare a un ambito troppo vasto e saltare la fase di ricerca sono gli errori che costano premi ai builder. Fai in modo che sia facile capire il tuo progetto e metterlo in funzione, dal concetto di base al primo comando.

### Scegli un percorso meno affollato

Se vuoi una competizione meno affollata, spesso i percorsi più difficili hanno meno iscritti, semplicemente perché sono meno le persone che ci si cimentano. Il percorso Contabilità è una buona opzione per chi è alle prime armi e vuole evitare di lavorare con transazioni on-chain. FROST è uno strumento potente e poco usato, e offre solide fondamenta per un progetto. La community non impone cosa costruire, quindi è una scelta intelligente basarsi su uno strumento capace già presente nell’ecosistema, invece di partire da zero.

### Conquista i primi 30 secondi

Chi esamina i progetti si fa rapidamente un’impressione, quindi presentazione, argomento e immagini hanno un peso concreto, insieme al grado di originalità della soluzione. La documentazione e una demo chiara non sono dettagli secondari. Comunicare la tua idea a volte è più importante dell’idea stessa: se nessuno capisce cosa hai costruito, il progetto non può avere successo. La valutazione tende a bilanciare profondità tecnica, esperienza utente, originalità e utilità pratica, e una documentazione solida migliora tutti questi aspetti.

## Dopo l’hackathon

Vincere non è la fine del percorso. La vittoria arricchisce il tuo portfolio e la tua reputazione, apre le porte della community e può portare a ottenere finanziamenti tramite proposte.

1. Sviluppa ulteriormente un progetto solido presentandolo come proposta alla DAO ZecHub o a Zcash Community Grants, con una roadmap, traguardi e una motivazione del budget
2. Rimani attivo nella community sul forum, su Discord e su X
3. Partecipa alle riunioni di R&S di Arborist, condividi idee e chiedi pareri
4. Continua a costruire anche se non vinci e tieni d’occhio il prossimo hackathon

## Pagine correlate

- [Risorse per sviluppatori](/developers) - il primo punto di riferimento per i builder di Zcash
- [Nodo completo Zebra](/zcash-tech/zebra-full-node) - il nodo alla base dello stack
- [FROST](/zcash-tech/frost) - firme a soglia per progetti avanzati


<small>Questa guida è stata elaborata sulla base dei suggerimenti dei contributori principali di ZecHub squirrel, Dismad e Tron.</small>

<small>Questa guida è stata elaborata sulla base dei suggerimenti dei contributori principali di ZecHub squirrel, Dismad e Tron.</small>