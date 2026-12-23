# Recupero privato delle informazioni

## In breve

- Il recupero privato delle informazioni, o PIR, consente a un dispositivo di recuperare un elemento dal database di un server senza che il server sappia quale elemento è stato richiesto
- Zcash ne ha bisogno perché un wallet privato non può chiedere a un server quali transazioni gli appartengono senza rivelare la propria identità
- Oggi i wallet scaricano ed esaminano molti più dati del necessario, uno dei motivi principali per cui la sincronizzazione è lenta
- Il PIR consentirebbe a un wallet di recuperare privatamente solo i propri dati, eliminando questo collo di bottiglia senza compromettere la privacy
- È un campo di ricerca attivo per Zcash, potente in teoria e in fase di applicazione pratica ai wallet reali
- È già disponibile una dimostrazione funzionante: [ZecBlock Privato](https://private.zecblock.com) è il primo esploratore di blocchi Zcash completo basato sul PIR (transazioni, blocchi e indirizzi)

## Il problema che il PIR risolve per Zcash

Zcash nasconde a chi è destinata una transazione. Questa privacy crea una domanda scomoda: se la rete non può vedere quali transazioni ti appartengono, come fa il tuo wallet a trovarle?

Oggi la risposta è netta. Un wallet non può chiedere a un server quali transazioni sono mie, perché quella domanda rivelerebbe esattamente ciò che Zcash cerca di nascondere. Quindi, invece, il wallet scarica una grande quantità di dati e verifica localmente ogni elemento per vedere quali gli appartengono. Funziona e preserva la privacy, ma è lento e oneroso. Questa scansione è uno dei motivi principali per cui la sincronizzazione del wallet può sembrare lenta.

La soluzione ideale sarebbe consentire a un wallet di chiedere a un server i propri dati, e riceverli, senza che il server sappia mai che cosa è stato richiesto. È esattamente ciò che offre il recupero privato delle informazioni.

## Che cos’è il PIR

Il recupero privato delle informazioni è un metodo crittografico che consente a un client di leggere una voce del database di un server senza rivelare al server quale voce ha letto.

Immagina una biblioteca in cui puoi ricevere esattamente il libro che vuoi, ma il bibliotecario non scopre mai quale libro ti ha consegnato. Ottieni ciò che ti serve e i tuoi interessi restano privati. Il PIR è la versione matematica di questa idea, applicata a qualsiasi database.

Il concetto è studiato in crittografia da decenni. Fu introdotto per la prima volta nel 1995 da Chor, Goldreich, Kushilevitz e Sudan, che descrissero l’approccio con più server; nel 1997 Kushilevitz e Ostrovsky introdussero la prima versione con un solo server. Non è qualcosa che Zcash ha inventato: è un campo consolidato che Zcash sta ora applicando a un problema concreto e difficile da risolvere.
## Come funziona il PIR, a livello introduttivo

Esistono due modi generali per realizzare il PIR, e la differenza è importante.

Il primo usa più server. Il client invia a ciascuno di diversi server una parte della query e combina localmente le loro risposte. Nessun singolo server vede abbastanza da capire che cosa è stato richiesto. È efficiente, ma dipende dal fatto che i server non colludano tra loro, cosa difficile da garantire nel mondo reale.

Il secondo usa un singolo server e una crittografia ingegnosa, invece di più parti. In questo caso il client si affida a uno strumento speciale chiamato crittografia omomorfica: è la direzione più utile per le implementazioni reali, perché non richiede più server non collusi tra loro.

## Il meccanismo: crittografia omomorfica

La crittografia omomorfica è un tipo di crittografia che consente a un server di eseguire calcoli sui dati mentre questi restano cifrati. Il server produce una risposta cifrata corretta senza mai vedere i valori sottostanti.

Ecco l'idea alla base del PIR a server singolo realizzato in questo modo. Il client vuole il terzo elemento di un elenco. Crea una query che, in sostanza, è un sì cifrato per la posizione tre e un no cifrato per ogni altra posizione. Per il server, questa query è solo rumore privo di significato: non può capire quale posizione contiene il sì.

Il server combina quindi il proprio database con questa query cifrata sfruttando le proprietà speciali della crittografia omomorfica: moltiplica ogni elemento memorizzato per il corrispondente sì o no cifrato e somma i risultati. Il risultato è un unico pacchetto cifrato che contiene esattamente l'elemento desiderato dal client, senza rivelare quale sia. Il client decifra il pacchetto e legge il proprio elemento. Il server ha risposto alla domanda senza mai sapere quale fosse la domanda.

Una versione più robusta, chiamata PIR simmetrico, aggiunge una seconda garanzia: il client apprende solo l'elemento richiesto e nulla sugli altri elementi del database. Questo protegge il database oltre al client.

## Uno sguardo più approfondito per i lettori tecnici

Gli schemi moderni a server singolo si basano sulla crittografia reticolare, più comunemente sull'ipotesi Learning With Errors. La query del client è un vettore di testi cifrati: una cifratura di uno all'indice desiderato e di zero altrove. La cifratura è omomorfica rispetto all'addizione, quindi il server può sommare i testi cifrati e moltiplicarli per gli elementi in chiaro del database senza decifrarli.

Il server tratta il database come una matrice, applica il vettore di selezione cifrato e restituisce un unico testo cifrato che, una volta decifrato, corrisponde alla riga desiderata. Poiché la query è indistinguibile dal rumore casuale, il server non ottiene informazioni sull'indice.

L'ostacolo storico è sempre stato il costo. In modo ingenuo, il server deve accedere a ogni elemento del database per ogni query, con un costo elevato in termini di calcolo; inoltre, i testi cifrati sono grandi, con un costo elevato in termini di larghezza di banda. Le ricerche recenti affrontano il problema con la preelaborazione: schemi come SimplePIR e FrodoPIR consentono al server di preparare in anticipo il database e di fornire a ogni client un piccolo suggerimento, spostando gran parte del lavoro in una fase offline, così che le query in tempo reale diventino rapide. Un utile vantaggio collaterale è che le costruzioni basate su reticoli sono anche considerate resistenti agli attacchi quantistici, in linea con il più ampio passaggio di Zcash verso la privacy post-quantistica.
## PIR in Zcash

PIR fa parte degli sforzi per rendere Zcash privato e veloce anche su larga scala.

L’obiettivo è il collo di bottiglia nella scansione del wallet descritto in precedenza. Presso Valar Group si stanno sviluppando tecniche di recupero privato delle informazioni, così che un wallet possa recuperare i propri dati da un server senza che il server sappia quali voci sono state richieste. Un’applicazione concreta consiste nel controllare i nullifier in modo privato. Un nullifier è un marcatore univoco pubblicato quando una nota viene spesa, che impedisce di spendere due volte gli stessi fondi. Spesso un wallet deve verificare se un determinato nullifier è già comparso, in altre parole se una nota è ancora non spesa; effettuare oggi questa verifica tramite un server può rivelare quale nota si sta controllando. Il recupero privato delle informazioni consente al wallet di porre la domanda senza rivelare a quale nullifier è interessato. Un primo componente pubblico è il crate [client PIR](https://docs.rs/crate/pir-client/0.1.0) Rust (versione 0.1.0). Recupera prove di non appartenenza dei nullifier tramite una query YPIR a due livelli, così che i wallet che partecipano al voto schermato non debbano scaricare l’intero insieme di nullifier. Il suo README rimanda al progetto vote-nullifier-pir di Valar Group. Questo si affianca ad altre attività di scalabilità, tra cui Progetto Tachyon e nuovi software per nodi, mirate a rimuovere i limiti prestazionali che oggi frenano i wallet privati.

È importante essere chiari sullo stadio di sviluppo. Si tratta di ricerca e ingegneria in corso, non di una funzionalità completa e distribuita. Il concetto è ben consolidato e la direzione è stata definita, ma rendere il PIR abbastanza efficiente per l’uso quotidiano dei wallet su dispositivi comuni è proprio la parte difficile su cui si sta lavorando ora.

## Esempio live: ZecBlock Private

A novembre 2026 ZecBlock ha lanciato **ZecBlock Private** (private.zecblock.com), una versione del suo explorer che usa il recupero privato delle informazioni per le ricerche di transazioni, blocchi e indirizzi.

Questo è il primo block explorer completo basato su Zcash (che comprende transazioni, blocchi e indirizzi). Le demo precedenti di explorer basati su PIR erano limitate a query più circoscritte, come i saldi degli indirizzi.

### Come funzionano le ricerche private

- La query (ID della transazione, altezza/hash del blocco o indirizzo) viene cifrata interamente nel browser prima di essere inviata.
- Il server elabora l’intero dataset pubblicato senza sapere quale record è stato richiesto.
- Il server restituisce un’unica risposta cifrata, che solo il browser può decifrare.
- Una ricerca di un elemento esistente è indistinguibile da una ricerca di un elemento inesistente (stessa dimensione e struttura della richiesta).

Dopo ogni ricerca, il sito mostra un breve riepilogo esatto di ciò che è stato inviato, rendendo facile verificare la proprietà di privacy.

### Passaggi di verifica

Ogni pubblicazione dei dati è firmata. Il browser verifica la firma di ogni risultato prima di mostrarlo, così un server malevolo o difettoso non può sostituire i dati con altri.

### Aggiornamento dei dati

I nuovi blocchi vengono pubblicati ogni pochi secondi. I dati sull’explorer privato sono in genere aggiornati entro circa 20 secondi rispetto al normale explorer ZecBlock.

### Costi di larghezza di banda

Il PIR è più costoso di una normale ricerca perché il server deve accedere all’intero dataset:

- Ricerca di una transazione: circa 1.2 MB caricati
- Ricerca di un indirizzo: circa 0.4 MB caricati

Questo è il costo pratico per impedire al server di sapere alcunché sulla query.

### Implementazione del client

Il client nel browser è un wrapper da Rust a WebAssembly (attualmente nel repository ZecBlock sotto `prototype/pir-browser`). È basato su librerie PIR open source di Valar Group. Il wrapper non è ancora pubblicato come pacchetto npm autonomo, ma è previsto.

### Differenza rispetto al PIR dei wallet

ZecBlock Private dimostra il PIR per i dati **pubblici** della blockchain (cercare una transazione, un blocco o un indirizzo noti senza rivelare quale). **Non** risolve il problema più difficile dei wallet: individuare in modo privato quali note appartengono a una viewing key o controllare in modo privato i nullifier delle note non spese. Questi restano ambiti di ricerca attiva.
## Idee sbagliate comuni

- PIR nasconde quale elemento hai richiesto, ma non necessariamente il fatto che tu abbia contattato il server; i metadati a livello di rete sono una questione separata
- PIR non è una tecnologia esclusiva di Zcash: è uno strumento crittografico generico che Zcash sta applicando alla privacy dei wallet
- Una sincronizzazione più rapida grazie a PIR è un obiettivo ancora in fase di sviluppo, non una funzionalità già presente nei wallet
- Scaricare tutto ed eseguire la scansione localmente, l’approccio attuale, è un metodo privato ma lento; PIR mira a mantenere la privacy eliminando la lentezza

## Pagine correlate

- [Sincronizzazione del portafoglio Zcash](/zcash-tech/zcash-wallet-syncing) - perché oggi la sincronizzazione funziona così
- [Nodi per wallet leggeri](/zcash-tech/lightwallet-nodes) - il modello di light client che PIR migliorerebbe
- [zk-SNARKs](/zcash-tech/zk-snarks) - l’altro importante strumento crittografico alla base della privacy di Zcash
- [Sicurezza post-quantistica](/zcash-tech/post-quantum-security) - perché i metodi basati su reticoli sono importanti per il futuro
- [Zingo 2.0 - Sincronizzazione Pepper](/zcash-tech/pepper-sync) - un motore di sincronizzazione che esegue la scansione in ordine di priorità
- [ZecBlock](https://zecblock.com) - il principale explorer pubblico
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - gli sviluppatori delle librerie PIR utilizzate sia dal prototipo dell’explorer sia dalla ricerca sui wallet