<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Sincronizzazione del portafoglio

> La sincronizzazione permette a un portafoglio di trovare i propri fondi schermati. È lenta perché Zcash non può lasciare che sia un server a cercarli, quindi ogni portafoglio deve svolgere parte del lavoro da sé.

## In breve

- Un server non può cercare un saldo schermato come farebbe per Bitcoin, perché le transazioni schermate ne nascondono i dettagli.
- I portafogli leggeri scaricano piccoli blocchi compatti da un server come lightwalletd e decifrano localmente i dati pertinenti con le proprie chiavi.
- Decifrare ed elaborare questi blocchi richiede tempo, perciò i portafogli usano strategie più rapide per permetterti di spendere prima.
- La maggior parte di queste strategie sacrifica memoria o potenza di elaborazione in cambio di velocità.

## Perché la sincronizzazione è difficile

Zcash usa prove a conoscenza zero per nascondere i dettagli delle transazioni agli osservatori esterni. Immagina la chain come un enorme ufficio postale pieno di cassette chiuse a chiave. Con una moneta trasparente, l'impiegato può leggere le etichette e dirti quali cassette sono tue. Con Zcash le etichette sono nascoste, quindi il tuo portafoglio deve prendere le proprie chiavi e provare in silenzio ad aprire le cassette.

Un portafoglio leggero non memorizza l'intera blockchain. Si affida a un server, ma il server non può vedere i dettagli delle transazioni, quindi non può rispondere alla domanda "qual è il mio saldo?". Zcash gestisce il problema suddividendo il lavoro:

1. **Blocchi compatti.** Un server come lightwalletd prende i dati da un full node e conserva solo ciò che serve a un portafoglio per identificare le proprie transazioni. Questi blocchi compatti sono molto più piccoli dei blocchi completi.
2. **Decifratura locale.** Il portafoglio scarica i blocchi compatti e prova a decifrare ogni output schermato con le proprie chiavi. Gli output che riesce a decifrare sono i suoi pagamenti. Questo processo si chiama decifratura per tentativi.
3. **Contabilità locale.** Per spendere una nota, il portafoglio conserva anche un witness, una prova che la nota si trova nell'albero dei commitment. Mantenere aggiornati i witness fa parte del lavoro di sincronizzazione.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un albero Merkle: otto transazioni vengono sottoposte singolarmente a hash, poi a coppie, fino a ottenere un unico hash radice" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Anche i blocchi compatti richiedono tempo per essere elaborati, soprattutto quando contengono molte transazioni. Ogni metodo descritto di seguito è un modo diverso per ridurre l'attesa. Per il lato server, consulta [Nodi Lightwallet](/zcash-tech/lightwallet-nodes).

## Panoramica degli approcci

| Approccio | Idea di base | Dove compare | Stato |
|---|---|---|---|
| Scansione non lineare e spesa prima della sincronizzazione | Scansionare prima gli intervalli che con maggiore probabilità contengono note spendibili | SDK Zcash Android (funzionalità instabile), Sync di Zingo[Pepper](/zcash-tech/pepper-sync) | Pepper Sync è pubblicato; la funzionalità dell'SDK era ancora in sviluppo nel suo README |
| Slipstream | Scaricamento parallelo dei blocchi, albero sparso dei commitment e persistenza differita | Pubblicato da Znewco, l'azienda dietro Zodl (AGPL-3.0) | Pubblicato, i benchmark sono dichiarati dagli autori |
| Warp Sync | Decifratura per tentativi reimplementata, aggiornamenti dei witness meno costosi e filtro antispam lato server | Ywallet e Zkool ("Warp Sync 2") | Ywallet non è più mantenuto; le affermazioni di Zkool sono degli autori |
| Blaze Sync | Scansionare a ritroso a partire dal blocco più recente ed eseguire le fasi della sincronizzazione in parallelo | Zecwallet | Storico: il responsabile della manutenzione si è fatto da parte nel 2022 |
| DAGSync | Seguire la chain delle spese dalle note conosciute verso le note non spese attuali | Proposta di Jack Grigg (str4d), luglio 2022 | Proposta; non è confermato che sia stato rilasciato |
| Recupero oblivious | Recuperare solo i propri dati nascondendo ciò che si è richiesto | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Ricerca |

## Spesa prima della sincronizzazione e scansione non lineare

La spesa prima della sincronizzazione ti permette di spendere fondi poco dopo aver aperto il portafoglio, senza aspettare una sincronizzazione completa. Funziona scansionando i blocchi in un ordine non lineare. Invece di elaborare la chain dal più vecchio al più recente, il portafoglio scansiona più intervalli, di solito cercando transazioni recenti mentre i blocchi più vecchi sono ancora in fase di scaricamento. Se trova una nota recente non spesa, puoi spenderla subito. Il costo è un po' più di memoria e potenza di elaborazione.

Il README dell'SDK Zcash Android elenca un algoritmo "Spend-before-Sync" tra le funzionalità instabili, spiega che il processore di blocchi compatti gestisce i blocchi del server lightwalletd in ordine non lineare e dice che la funzionalità è ancora in sviluppo. Lo stesso README contiene un avviso di fine supporto che indica la versione 4.0.0 come ultima release dell'SDK, quindi controlla quale SDK usa il tuo portafoglio.

Zingo Sync di [Pepper](/zcash-tech/pepper-sync) è un'implementazione pubblicata di questa idea. Il suo crate assegna una priorità agli intervalli di blocchi e scansiona prima quelli con priorità più alta; puoi anche metterlo in pausa e riprenderlo.

## Slipstream

Slipstream è un motore di sincronizzazione open source per portafogli leggeri di Zcash, scritto in Rust e mantenuto da Znewco, Inc. (Zcash Open Development Lab) nell'organizzazione zodl-inc su GitHub. Lascia la crittografia e la logica del portafoglio ai crate librustzcash non modificati e gestisce l'orchestrazione: scaricamento parallelo dei blocchi, albero sparso dei commitment, persistenza differita, aggiornamento continuo fino alla punta e policy di trasporto Tor. Il README afferma che genera lo stesso database del portafoglio del percorso di riferimento.

Il README include benchmark di un portafoglio su quattro dispositivi. Su un MacBook Pro con chip M4 riporta una sincronizzazione di circa 20 secondi, contro i 22 minuti e 30 secondi dell'SDK di riferimento; su un iPad del 2016, 4 minuti e 43 secondi contro 1 ora e 4 minuti. Sono misurazioni del progetto, non test indipendenti, e dipendono dal portafoglio e dal dispositivo. Il progetto è distribuito con licenza AGPL-3.0-only; sono disponibili licenze commerciali.

Separatamente, una newsletter ZecHub del 25 giugno 2026 ha riferito che Zodl 3.6.0 sincronizza i nuovi portafogli a partire dalla punta attuale della chain e salta le scansioni non necessarie.

## Warp Sync

Warp è un motore di sincronizzazione dello sviluppatore di Ywallet, Hanh, annunciato in accesso anticipato sul forum della community Zcash il 6 settembre 2024 per sostituire il motore di Ywallet. Secondo quei post, reimplementa la decifratura per tentativi, evita di inviare e sottoporre ad hashing commitment di note spam solo per aggiornare i witness e usa un filtro antispam lato server che scarta le transazioni con più di 32 output. Suddivide inoltre gli intervalli di blocchi più lunghi in sezioni più piccole.

Nel test dell'autore, ha sincronizzato un portafoglio dall'attivazione di Sapling in circa 5 minuti su un Mac Air M1 con un server locale, contro 1 ora e 26 minuti senza il filtro antispam. Un utente del forum ha riferito circa 8 minuti su un Intel i7 con un server remoto. Nel test il filtro ha anche scartato per errore 7 transazioni, mostrando il compromesso del filtraggio. Queste cifre provengono dallo sviluppatore e da un utente, non da un benchmark indipendente. Consulta [la discussione sul forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) e [Warp Sync](https://ywallet.app/warp/).

> Ywallet non è più mantenuto e non verrà aggiornato per Ironwood, quindi oggi non è un portafoglio da installare. Il suo successore è Zkool, che si descrive come successore di Ywallet e dichiara di sincronizzarsi con "Warp Sync 2". Questa dichiarazione sulla velocità proviene dagli sviluppatori.

## Blaze Sync

Sviluppato dal team di Zecwallet, Blaze Sync scansionava la blockchain a ritroso, a partire dal blocco più recente. In questo modo il portafoglio trovava le note spese prima di quelle ricevute e rendeva disponibili le note non spese senza aspettare la sincronizzazione completa. Separava inoltre le fasi della sincronizzazione (scaricamento dei blocchi, decifratura per tentativi e aggiornamento dei witness) e le eseguiva in parallelo, sacrificando più memoria e CPU in cambio di velocità. È una soluzione storica: nel maggio 2022 il responsabile della manutenzione di Zecwallet annunciò che si sarebbe fatto da parte e disse che il portafoglio sarebbe stato deprecato nei sei mesi successivi in assenza di un nuovo team ([discussione sul forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Nel giugno 2022 apparve un fork della community nell'organizzazione zingolabs.

## DAGSync

DAGSync è un algoritmo di sincronizzazione del portafoglio proposto da Jack Grigg (str4d) il 20 luglio 2022. Le transazioni di un portafoglio formano un grafo diretto aciclico (DAG): i fondi passano dalle transazioni di origine, attraverso le spese, fino alle note non spese. Invece di scansionare la chain in modo lineare, DAGSync segue la chain delle spese dalle note conosciute verso le note non spese attuali del portafoglio, usando la decifratura mirata. L'obiettivo è fornire prima un limite inferiore del saldo spendibile e determinare il saldo completo in seguito. Al momento della pubblicazione, il post diceva che il team principale di ECC stava lavorando all'implementazione nei crate Zcash Rust. Il post non dice se sia stato rilasciato e questa pagina non è riuscita a verificarlo. Consulta [il post originale](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un grafo diretto aciclico con cinque nodi, da a a e, in cui le frecce puntano solo in avanti e non tornano mai a un nodo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## I blocchi da 25 secondi rallentano la sincronizzazione?

NU7 ha ridotto il tempo obiettivo dei blocchi da 75 a 25 secondi, quindi i portafogli vedono il triplo dei blocchi. Un benchmark della community pubblicato per la proposta dei 25 secondi ha misurato il tempo di scansione nell'SDK Swift di Zodl (v0.18.1-beta) su un simulatore di iPhone 17, usando un lightwalletd simulato con transazioni reali della mainnet. A parità di azioni Orchard, triplicare il numero di blocchi ha aggiunto circa 18 millisecondi (circa il 2%) al tempo di scansione e l'autore ha concluso che il costo della scansione dipende dal numero di azioni, non da quello dei blocchi. L'autore ha contribuito alla stesura della proposta, ha eseguito il test su un simulatore e non su hardware reale, e non ha misurato il tempo di scaricamento: considera quindi il risultato limitato ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Oltre una scansione più veloce

Anche una scansione più veloce richiede al portafoglio di elaborare molti dati. Due filoni di lavoro cercano di evitarlo.

- **Recupero oblivious.** Zcash Foundation ha studiato [il recupero oblivious dei messaggi (OMR)](https://zfnd.org/oblivious-message-retrieval/) per capire se potesse risolvere i recenti problemi di prestazioni che interessano chi usa i portafogli. Il [recupero privato delle informazioni](/zcash-tech/private-information-retrieval) permette a un portafoglio di recuperare un elemento senza che il server scopra quale.
- **Spostare i dettagli dei pagamenti fuori dalla chain.** [Il progetto Tachyon](/zcash-tech/project-tachyon) propone di smettere di usare la blockchain per consegnare i segreti dei pagamenti, così i portafogli non avrebbero più bisogno della decifratura per tentativi. Non è attivo.

Il post di Zcash Security sulla [messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) inquadra lo stesso problema. Alcuni portafogli scaricano anche tutti i dati dei memo tranne quelli appartenenti a un indirizzo, migliorando la privacy a costo di risorse aggiuntive.

## Errori comuni

- **Pensare che il server conosca il tuo saldo.** Il server fornisce solo blocchi compatti. Il tuo portafoglio li decifra e li interpreta localmente con le tue chiavi.
- **Interrompere la sincronizzazione troppo presto.** Alcuni metodi rendono disponibili i fondi spendibili più recenti prima che la sincronizzazione sia completa, ma la cronologia più vecchia e alcune note potrebbero essere ancora in elaborazione.
- **Confrontare la sincronizzazione di Zcash con quella di una chain trasparente.** Un percorso più lento può essere il costo da pagare per preservare la privacy. Il portafoglio svolge un lavoro che un server per monete pubbliche farebbe leggendo apertamente il tuo conto.

## Domande frequenti

<FaqItem q="Perché il mio portafoglio impiega così tanto a sincronizzarsi?">

Il portafoglio deve provare a decifrare da sé gli output schermati e il lavoro dipende dalle dimensioni della chain, non dal numero di pagamenti che hai ricevuto. Un portafoglio rimasto chiuso a lungo ha più dati da recuperare.

</FaqItem>

<FaqItem q="Il server scopre il mio saldo mentre sincronizzo?">

No. Il server invia blocchi compatti e non vede quali output riesci a decifrare. La pagina [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) spiega quali altre informazioni può osservare un server per portafogli leggeri.

</FaqItem>

<FaqItem q="Posso spendere prima che la sincronizzazione finisca?">

Sì, nei portafogli che scansionano in modo non lineare, per le note che il portafoglio ha già trovato. La cronologia più vecchia potrebbe essere ancora in fase di caricamento.

</FaqItem>

<FaqItem q="La sincronizzazione diventerà più veloce?">

Diversi team ci stanno lavorando e alcuni pubblicano benchmark, ma quelle cifre provengono dai progetti stessi. Gli approcci che evitano del tutto la scansione, come il recupero oblivious e Tachyon, sono ricerche o proposte e non sono attivi.

</FaqItem>

## Pagine correlate

- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - l'infrastruttura lightwalletd su cui si basano i portafogli leggeri
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - le chiavi che i portafogli usano per rilevare e decifrare le proprie note
- [Pepper Sync](/zcash-tech/pepper-sync) - il motore di sincronizzazione di Zingo, con scansione non lineare
- [Recupero privato delle informazioni](/zcash-tech/private-information-retrieval) - recuperare dati senza rivelare ciò che hai richiesto
- [Il progetto Tachyon](/zcash-tech/project-tachyon) - una proposta per eliminare la decifratura per tentativi
- [Altezza iniziale del portafoglio](/using-zcash/wallet-birthday-height) - il blocco da cui il portafoglio inizia la scansione quando lo ripristini
- [FROST](/zcash-tech/frost) - autorità di firma distribuita per ZEC schermati

## Risorse

- [Slipstream su GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: portafogli Zcash consapevoli dei grafi](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recupero oblivious dei messaggi](https://zfnd.org/oblivious-message-retrieval/)
- [Il denaro privato scalabile ha bisogno di messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
