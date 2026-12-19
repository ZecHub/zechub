<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Sincronizzazione del wallet

> La sincronizzazione è il modo in cui un wallet trova i propri fondi schermati. È lenta perché Zcash non può lasciare che sia un server a cercarli, quindi ogni wallet deve fare parte del lavoro da sé.

## In breve

- Un server non può consultare un saldo schermato come può fare per Bitcoin, perché le transazioni schermate ne nascondono i dettagli.
- I wallet leggeri scaricano piccoli blocchi compatti da un server come lightwalletd e decifrano localmente i dati pertinenti con le proprie chiavi.
- Decifrare ed elaborare questi blocchi richiede tempo, quindi i wallet usano strategie più rapide per consentirti di spendere prima.
- La maggior parte di queste strategie sacrifica memoria o potenza di elaborazione aggiuntive in cambio di maggiore velocità.

## Perché la sincronizzazione è difficile

Zcash usa prove a conoscenza zero per nascondere i dettagli delle transazioni agli osservatori esterni. Immagina la blockchain come un enorme ufficio di smistamento postale pieno di scatole chiuse a chiave. Con una moneta trasparente, l'impiegato può leggere le etichette e dirti quali scatole sono tue. Con Zcash le etichette sono nascoste, quindi il tuo wallet deve prendere le proprie chiavi e provare silenziosamente le scatole una per una.

Un wallet leggero non memorizza l'intera blockchain. Si affida a un server, ma il server non può vedere i dettagli delle transazioni, quindi non può rispondere alla domanda «qual è il mio saldo?». Zcash gestisce la questione suddividendo il lavoro:

1. **Blocchi compatti.** Un server come lightwalletd prende i dati da un nodo completo e conserva solo ciò che serve a un wallet per identificare le proprie transazioni. Questi blocchi compatti sono molto più piccoli dei blocchi completi.
2. **Decifratura locale.** Il wallet scarica i blocchi compatti e prova a decifrare ogni output schermato con le proprie chiavi. Quelli che riesce a decifrare sono i pagamenti ricevuti. Questa procedura è chiamata decifratura di prova.
3. **Gestione locale dei dati.** Per spendere una nota, il wallet conserva anche una witness, una prova che la nota si trova nell'albero dei commitment. Mantenere aggiornate le witness fa parte del lavoro di sincronizzazione.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Anche l'elaborazione dei blocchi compatti richiede tempo, soprattutto quando i blocchi contengono molte transazioni. Ogni metodo descritto di seguito è un modo diverso per ridurre l'attesa. Per il lato server, vedi [Nodi Lightwallet](/zcash-tech/lightwallet-nodes).

## Panoramica degli approcci

| Approccio | Idea centrale | Dove viene usato | Stato |
|---|---|---|---|
| Scansione non lineare e possibilità di spendere prima della sincronizzazione | Scansionare per prime le porzioni che hanno maggiori probabilità di contenere note spendibili | SDK Zcash Android (funzionalità sperimentale), [Sincronizzazione Pepper](/zcash-tech/pepper-sync) di Zingo | Pepper Sync è pubblicato; la funzionalità dell'SDK era ancora in fase di sviluppo nel relativo README |
| Slipstream | Recupero parallelo dei blocchi, albero sparso dei commitment e persistenza write-behind | Pubblicato da Znewco, l'azienda dietro Zodl (AGPL-3.0) | Pubblicato; benchmark autodichiarati |
| Warp Sync | Decifratura di prova reimplementata, aggiornamenti delle witness meno costosi e filtro antispam lato server | Ywallet e Zkool («Warp Sync 2») | Ywallet non è più mantenuto; le affermazioni di Zkool sono di sua proprietà |
| Blaze Sync | Scansione a ritroso a partire dal blocco più recente ed esecuzione parallela delle fasi di sincronizzazione | Zecwallet | Storico: il manutentore si è fatto da parte nel 2022 |
| DAGSync | Seguire la catena delle spese dalle note conosciute fino alle note attualmente non spese | Proposta di Jack Grigg (str4d), luglio 2022 | Proposta; non è confermato che sia stato rilasciato |
| Recupero oblivious | Recuperare solo i propri dati nascondendo ciò che si è richiesto | [PIR](/zcash-tech/private-information-retrieval), [Tachione](/zcash-tech/project-tachyon), OMR | Ricerca |
## Spesa prima della sincronizzazione e scansione non lineare

La funzione spend-before-sync consente di spendere fondi poco dopo aver aperto il wallet, senza attendere una sincronizzazione completa. Funziona scansionando i blocchi in un ordine non lineare. Invece di elaborare la chain dal più vecchio al più recente, il wallet scansiona diversi intervalli, di solito cercando transazioni recenti mentre i blocchi più vecchi sono ancora in fase di download. Se trova una nota recente non spesa, questa diventa immediatamente spendibile. Il costo è un consumo leggermente maggiore di memoria e potenza di elaborazione.

Il README dell'SDK Zcash Android elenca un algoritmo «Spend-before-Sync» tra le sue funzionalità instabili, specifica che il suo processore di blocchi compatti gestisce i blocchi ricevuti dal server lightwalletd in ordine non lineare e afferma che la funzionalità è ancora in fase di sviluppo. Lo stesso README riporta un avviso di fine supporto che indica la versione 4.0.0 come ultima release dell'SDK, quindi verifica quale SDK utilizza il tuo wallet.

Zingo [Sincronizzazione Pepper](/zcash-tech/pepper-sync) è un'implementazione pubblicata di questa idea. Il suo crate assegna una priorità agli intervalli di blocchi e scansiona per primo quello con la priorità più alta; inoltre, la scansione può essere sospesa e ripresa.

## Slipstream

Slipstream è un motore di sincronizzazione open source per wallet light di Zcash, scritto in Rust e mantenuto da Znewco, Inc. (Zcash Open Development Lab) nell'organizzazione zodl-inc su GitHub. Lascia la crittografia e la logica del wallet a crate librustzcash non modificati e gestisce l'orchestrazione: il recupero parallelo dei blocchi, un albero degli impegni sparso, la persistenza write-behind, il monitoraggio della punta e la policy di trasporto Tor. Il README afferma che produce lo stesso database del wallet del percorso di riferimento.

Il README include benchmark di un wallet su quattro dispositivi. Su un MacBook Pro con chip M4, riporta una sincronizzazione di circa 20 secondi, contro i 22 minuti e 30 secondi dell'SDK di riferimento; su un iPad del 2016, 4 minuti e 43 secondi, contro 1 ora e 4 minuti. Si tratta di misurazioni effettuate dal progetto stesso, non di test indipendenti, e i risultati dipendono dal wallet e dal dispositivo. Il progetto è distribuito con licenza AGPL-3.0-only; sono disponibili licenze commerciali.

Separatamente, una newsletter di ZecHub del 25 giugno 2026 riportava che Zodl 3.6.0 sincronizza i nuovi wallet a partire dalla punta attuale della chain e salta le scansioni non necessarie.
## Sincronizzazione Warp

Warp è un motore di sincronizzazione sviluppato da Hanh, sviluppatore di Ywallet, annunciato in accesso anticipato sul Zcash Community Forum il 6 settembre 2024 per sostituire il motore in Ywallet. Secondo quei post, ha reimplementato la decrittazione di prova, evita di inviare e calcolare l'hash di impegni di note spam solo per aggiornare i testimoni e utilizza un filtro antispam lato server che scarta le transazioni con più di 32 output. Inoltre suddivide gli intervalli di blocchi più pesanti in sezioni più piccole.

Nel test dell'autore, ha sincronizzato un wallet dall'attivazione di Sapling in circa 5 minuti su un Mac Air M1 con un server locale, rispetto a 1 ora e 26 minuti senza il filtro antispam. Un utente del forum ha riferito un tempo di circa 8 minuti su un Intel i7 con un server remoto. In quel test, il filtro ha anche scartato erroneamente 7 transazioni, mostrando il compromesso del filtraggio. Queste cifre sono quelle dello sviluppatore e di un utente, non provengono da un benchmark indipendente. Vedi [discussione sul forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) e [Sincronizzazione Warp](https://ywallet.app/warp/).

> Ywallet non è più mantenuto e non verrà aggiornato per Ironwood, quindi non è un wallet da installare oggi. Il suo successore è Zkool, che si descrive come il successore di Ywallet e afferma di sincronizzarsi con «Warp Sync 2». Questa affermazione sulla velocità proviene dagli stessi sviluppatori.

## Sincronizzazione Blaze

Sviluppato dal team di Zecwallet, Blaze Sync eseguiva la scansione della blockchain a ritroso, partendo dal blocco più recente. Questo permette al wallet di trovare le note spese prima di quelle ricevute e di rendere disponibili le note non spese senza attendere il completamento della sincronizzazione. Inoltre separava le fasi della sincronizzazione (download dei blocchi, decrittazione di prova e aggiornamento dei testimoni) e le eseguiva in parallelo, aumentando il consumo di memoria e CPU in cambio di una maggiore velocità. Si tratta di una vicenda storica: nel maggio 2022 il manutentore di Zecwallet annunciò che si sarebbe fatto da parte e disse che il wallet sarebbe stato deprecato nei sei mesi successivi in assenza di un nuovo team ([discussione sul forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Nel giugno 2022 è apparso un fork della community sotto l'organizzazione zingolabs.

## DAGSync

DAGSync è un algoritmo di sincronizzazione dei wallet proposto da Jack Grigg (str4d) il 20 luglio 2022. Le transazioni di un wallet formano un grafo diretto aciclico (DAG): i fondi fluiscono dalle transazioni di origine attraverso le spese fino alle note non spese. Invece di scansionare la chain in modo lineare, DAGSync segue quella catena di spese dalle note conosciute verso le note non spese attuali del wallet, usando la decrittazione mirata. L'obiettivo è fornire prima un limite inferiore del saldo spendibile e determinare il saldo completo in seguito. Al momento della pubblicazione, il post affermava che il team core di ECC stava lavorando per implementarlo nelle crate Zcash Rust. Il post non dice se sia stato distribuito e questa pagina non è riuscita a verificarlo. Vedi [post originale](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>
## I blocchi da 25 secondi rallentano la sincronizzazione?

NU7 ha ridotto l’intervallo obiettivo tra i blocchi da 75 a 25 secondi, perciò i wallet vedono un numero di blocchi triplo. Un benchmark della community pubblicato per la proposta dei 25 secondi ha misurato il tempo di scansione nell’SDK Swift (v0.18.1-beta) di Zodl, su un simulatore di iPhone 17, usando un lightwalletd simulato con transazioni reali della mainnet. A parità di numero di azioni Orchard, triplicare il numero di blocchi ha aggiunto circa 18 millisecondi (circa il 2%) al tempo di scansione; l’autore ha concluso che il costo della scansione dipende dal numero di azioni, non dal numero di blocchi. L’autore ha contribuito alla stesura della proposta, ha eseguito i test su un simulatore e non su hardware reale, e non ha misurato il tempo di download: si tratta quindi di un risultato limitato ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Oltre a una scansione più veloce

Una scansione più veloce significa comunque che il wallet accede a molti dati. Due filoni di ricerca cercano di evitarlo.

- **Recupero oblivious.** Zcash Foundation ha studiato [Recupero oblivio di messaggi (OMR)](https://zfnd.org/oblivious-message-retrieval/) per capire se potesse risolvere i recenti problemi di prestazioni che interessano gli utenti dei wallet. [Recupero di informazioni private](/zcash-tech/private-information-retrieval) consente a un wallet di recuperare un elemento senza che il server sappia quale.
- **Spostare i dettagli dei pagamenti off-chain.** [Progetto Tachyon](/zcash-tech/project-tachyon) è una proposta per smettere di usare la blockchain per trasmettere i segreti di pagamento, così i wallet non dovrebbero più effettuare decrittazioni di prova. Non è ancora attiva.

Il post di Zcash Security su [messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) inquadra lo stesso problema. Alcuni wallet scaricano anche tutti i dati dei memo, tranne quelli appartenenti a un indirizzo, migliorando la privacy al costo di maggiori risorse.

## Errori comuni

- **Supporre che il server conosca il tuo saldo.** Il server trasmette solo blocchi compatti. Il tuo wallet li decritta e li interpreta localmente con le tue chiavi.
- **Interrompere la sincronizzazione troppo presto.** Alcuni metodi rendono disponibili i fondi recenti spendibili prima che la sincronizzazione sia completa, ma la cronologia meno recente e le note potrebbero essere ancora in fase di caricamento.
- **Confrontare la sincronizzazione di Zcash con quella di una chain trasparente.** Un percorso più lento può essere il prezzo da pagare per preservare la privacy. Il wallet svolge un lavoro che un server per monete pubbliche farebbe leggendo apertamente il tuo account.

## Domande frequenti

<FaqItem q="Why does my wallet take so long to sync?">

Il wallet deve tentare di decrittare da sé gli output schermati e il lavoro richiesto dipende dalle dimensioni della chain, non dal numero di pagamenti ricevuti. Un wallet rimasto chiuso per un po’ ha più dati da recuperare.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

No. Il server invia blocchi compatti e non vede quali output vengono decrittati dal tuo wallet. Le informazioni che un server per wallet light può comunque osservare sono descritte nella pagina [Nodi Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Nei wallet che eseguono scansioni non lineari, sì, per le note già individuate dal wallet. La cronologia meno recente potrebbe essere ancora in fase di caricamento.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Diversi team ci stanno lavorando e alcuni pubblicano benchmark, ma quei dati provengono dai progetti stessi. Gli approcci che evitano del tutto la scansione, come il recupero oblivious e Tachyon, sono attività di ricerca o proposte e non sono ancora attivi.

</FaqItem>
## Pagine correlate

- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - l’infrastruttura lightwalletd su cui si basano i wallet leggeri
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - le chiavi che i wallet usano per rilevare e decifrare le proprie note
- [Sincronizzazione Pepper](/zcash-tech/pepper-sync) - il motore di sincronizzazione di Zingo, con scansione non lineare
- [Recupero privato delle informazioni](/zcash-tech/private-information-retrieval) - recuperare dati senza rivelare cosa hai richiesto
- [Progetto Tachyon](/zcash-tech/project-tachyon) - una proposta per rimuovere la decifratura di prova
- [FROST](/zcash-tech/frost) - autorità di firma distribuita per ZEC schermato

## Risorse

- [Slipstream su GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: portafogli Zcash consapevoli del grafo](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recupero oblivio dei messaggi](https://zfnd.org/oblivious-message-retrieval/)
- [Il denaro privato scalabile ha bisogno di messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)