<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Sincronizzazione del portafoglio

> La sincronizzazione permette al portafoglio di trovare i propri fondi schermati. È lenta perché Zcash non può lasciare che sia un server a cercarli, quindi ogni portafoglio deve svolgere da sé parte del lavoro.

## In breve

- Un server non può consultare un saldo schermato come farebbe per Bitcoin, perché le transazioni schermate ne nascondono i dettagli.
- I portafogli leggeri scaricano piccoli blocchi compatti da un server come lightwalletd e decifrano localmente i dati pertinenti con le proprie chiavi.
- Decifrare ed elaborare questi blocchi richiede tempo, quindi i portafogli usano strategie più rapide per permetterti di spendere prima.
- La maggior parte di queste strategie scambia velocità con un maggiore uso di memoria o potenza di elaborazione.

## Perché la sincronizzazione è difficile

Zcash usa prove a conoscenza zero per nascondere i dettagli delle transazioni agli osservatori esterni. Immagina la chain come un enorme ufficio postale pieno di cassette chiuse a chiave. Con una moneta trasparente, l'impiegato può leggere le etichette e dirti quali cassette sono tue. Con Zcash le etichette sono nascoste, quindi il tuo portafoglio deve prendere le proprie chiavi e provare in silenzio ad aprire le cassette.

Un portafoglio leggero non memorizza l'intera blockchain. Si affida a un server, ma il server non può vedere i dettagli delle transazioni, quindi non può rispondere alla domanda "qual è il mio saldo?". Zcash gestisce il problema dividendo il lavoro:

1. **Blocchi compatti.** Un server come lightwalletd prende i dati da un full node e conserva solo ciò che serve al portafoglio per identificare le proprie transazioni. Questi blocchi compatti sono molto più piccoli dei blocchi completi.
2. **Decifratura locale.** Il portafoglio scarica i blocchi compatti e prova a decifrare ogni output schermato con le proprie chiavi. Gli output che riesce a decifrare corrispondono ai suoi pagamenti. Questo processo si chiama decifratura per tentativi.
3. **Gestione locale dei dati.** Per spendere una nota, il portafoglio conserva anche un witness, una prova che la nota si trova nell'albero dei commitment. Mantenere aggiornati i witness fa parte del lavoro di sincronizzazione.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un albero Merkle: otto transazioni vengono sottoposte singolarmente a hash, poi a coppie, fino a ottenere un unico hash radice" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Anche i blocchi compatti richiedono tempo per essere elaborati, soprattutto quando contengono molte transazioni. Ogni metodo qui sotto offre un modo diverso per ridurre l'attesa. Per il lato server, consulta [Nodi Lightwallet](/zcash-tech/lightwallet-nodes).

## Panoramica degli approcci

| Approccio | Idea principale | Dove viene usato | Stato |
|---|---|---|---|
| Scansione non lineare e possibilità di spendere prima della sincronizzazione | Scansiona prima gli intervalli che con maggiore probabilità contengono note spendibili | Zcash Android SDK (funzionalità instabile), Zingo: [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync è stato pubblicato; secondo il relativo README, la funzionalità dell'SDK era ancora in sviluppo |
| Slipstream | Scaricamento parallelo dei blocchi, albero dei commitment sparso e persistenza differita | Pubblicato da Znewco, la società che sviluppa Zodl (AGPL-3.0) | Pubblicato; i benchmark sono autodichiarati |
| Warp Sync | Decifratura per tentativi reimplementata, aggiornamenti dei witness più efficienti e filtro antispam lato server | Ywallet e Zkool ("Warp Sync 2") | Ywallet non è più mantenuto; le dichiarazioni di Zkool sono dei suoi sviluppatori |
| Blaze Sync | Scansiona a ritroso a partire dal blocco più recente ed esegue le fasi di sincronizzazione in parallelo | Zecwallet | Storico: il manutentore si è fatto da parte nel 2022 |
| DAGSync | Segue la catena di spese dalle note conosciute fino alle note attualmente non spese | Proposta di Jack Grigg (str4d), luglio 2022 | Proposta; non è stato confermato che sia stato implementato |
| Recupero oblio | Scarica solo i tuoi dati, nascondendo ciò che hai richiesto | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Ricerca |

## Spendere prima della sincronizzazione e scansione non lineare

La possibilità di spendere prima della sincronizzazione ti permette di spendere fondi poco dopo aver aperto il portafoglio, senza aspettare una sincronizzazione completa. Funziona scansionando i blocchi in un ordine non lineare. Invece di elaborare la chain dal più vecchio al più recente, il portafoglio scansiona diversi intervalli, di solito cercando transazioni recenti mentre i blocchi più vecchi sono ancora in fase di scaricamento. Se trova una nota recente non spesa, puoi spenderla subito. Il costo è un po' più di memoria e potenza di elaborazione.

Il README di Zcash Android SDK elenca un algoritmo "Spend-before-Sync" tra le funzionalità instabili, specifica che il suo processore di blocchi compatti gestisce i blocchi in ordine non lineare dal server lightwalletd e indica che la funzionalità è ancora in sviluppo. Lo stesso README include un avviso di fine supporto che indica la versione 4.0.0 come ultima release dell'SDK, quindi controlla quale SDK usa il tuo portafoglio.

Zingo [Pepper Sync](/zcash-tech/pepper-sync) è un'implementazione pubblicata di questa idea. La sua crate assegna una priorità agli intervalli di blocchi e scansiona prima quelli con priorità più alta; inoltre, permette di sospendere e riprendere il processo.

## Slipstream

Slipstream è un motore di sincronizzazione open source per portafogli leggeri di Zcash, scritto in Rust e mantenuto da Znewco, Inc. (Zcash Open Development Lab) nell'organizzazione zodl-inc su GitHub. Lascia la crittografia e la logica del portafoglio alle crate librustzcash non modificate e gestisce l'orchestrazione: scaricamento parallelo dei blocchi, albero dei commitment sparso, persistenza differita, aggiornamento in base al blocco più recente e policy di trasporto Tor. Il README afferma che produce lo stesso database del portafoglio del percorso di riferimento.

Il README include benchmark eseguiti con un portafoglio su quattro dispositivi. Su un MacBook Pro con chip M4 riporta una sincronizzazione di circa 20 secondi, contro i 22 minuti e 30 secondi dell'SDK di riferimento; su un iPad del 2016, 4 minuti e 43 secondi contro 1 ora e 4 minuti. Sono misurazioni del progetto, non test indipendenti, e dipendono dal portafoglio e dal dispositivo. Il progetto è distribuito con licenza AGPL-3.0-only; sono disponibili licenze commerciali.

Separatamente, una newsletter ZecHub del 25 giugno 2026 ha riferito che Zodl 3.6.0 sincronizza i nuovi portafogli a partire dalla punta attuale della chain e salta le scansioni non necessarie.

## Warp Sync

Warp è un motore di sincronizzazione creato da Hanh, sviluppatore di Ywallet, annunciato in accesso anticipato sul forum della community Zcash il 6 settembre 2024 per sostituire il motore di Ywallet. Secondo quei post, ha reimplementato la decifratura per tentativi, smette di inviare e sottoporre a hash i commitment delle note spam al solo scopo di aggiornare i witness e usa un filtro antispam lato server che scarta le transazioni con più di 32 output. Inoltre, suddivide gli intervalli di blocchi più lunghi in sezioni più piccole.

Nel test dell'autore, ha sincronizzato un portafoglio dall'attivazione di Sapling in circa 5 minuti su un Mac Air M1 con un server locale, contro 1 ora e 26 minuti senza il filtro antispam. Un utente del forum ha riferito un tempo di circa 8 minuti su un Intel i7 con un server remoto. In quel test, il filtro ha anche scartato per errore 7 transazioni, mostrando il compromesso legato al filtraggio. Questi dati provengono dallo sviluppatore e da un utente, non da un benchmark indipendente. Consulta la [discussione sul forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) e [Warp Sync](https://ywallet.app/warp/).

> Ywallet non è più mantenuto e non verrà aggiornato per Ironwood, quindi oggi non è un portafoglio da installare. Il suo successore è Zkool, che si descrive come successore di Ywallet e afferma di sincronizzarsi con "Warp Sync 2". Questa dichiarazione sulla velocità è degli sviluppatori.

## Blaze Sync

Sviluppato dal team di Zecwallet, Blaze Sync scansionava la blockchain a ritroso, partendo dal blocco più recente. In questo modo il portafoglio trovava le note spese prima di quelle ricevute e rendeva disponibili le note non spese senza aspettare la sincronizzazione completa. Separava inoltre le fasi di sincronizzazione (scaricamento dei blocchi, decifratura per tentativi e aggiornamento dei witness) e le eseguiva in parallelo, consumando più memoria e CPU in cambio di velocità. È un metodo storico: a maggio 2022 il manutentore di Zecwallet annunciò che si sarebbe fatto da parte e che, senza un nuovo team, il portafoglio sarebbe stato dismesso nei sei mesi successivi ([discussione sul forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Nel giugno 2022, nell'organizzazione zingolabs è nato un fork della community.

## DAGSync

DAGSync è un algoritmo di sincronizzazione del portafoglio proposto da Jack Grigg (str4d) il 20 luglio 2022. Le transazioni di un portafoglio formano un grafo aciclico diretto (DAG): i fondi passano dalle transazioni di origine alle spese e poi alle note non spese. Invece di scansionare la chain in modo lineare, DAGSync segue la catena di spese dalle note conosciute fino alle note attualmente non spese del portafoglio, usando una decifratura mirata. L'obiettivo è fornire prima un limite inferiore spendibile del saldo e calcolare il saldo completo in un secondo momento. Al momento della pubblicazione, il post affermava che il team principale di ECC stava lavorando per implementarlo nelle crate Zcash Rust. Il post non dice se sia stato implementato e questa pagina non è riuscita a verificarlo. Consulta il [post originale](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un grafo aciclico diretto con cinque nodi, da a a e, in cui le frecce puntano solo in avanti e non tornano mai a un nodo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## I blocchi da 25 secondi rallentano la sincronizzazione?

NU7 ha ridotto il tempo obiettivo per blocco da 75 a 25 secondi, quindi i portafogli vedono tre volte più blocchi. Un benchmark della community pubblicato per la proposta dei 25 secondi ha misurato il tempo di scansione nell'SDK Swift di Zodl (v0.18.1-beta) su un simulatore di iPhone 17, usando un lightwalletd simulato con transazioni reali della mainnet. A parità di azioni Orchard, triplicare il numero di blocchi ha aggiunto circa 18 millisecondi (circa il 2%) al tempo di scansione e l'autore ha concluso che il costo della scansione dipende dal numero di azioni, non dal numero di blocchi. L'autore ha contribuito alla stesura della proposta, ha eseguito il test su un simulatore e non su un dispositivo reale, e non ha misurato il tempo di scaricamento: considera quindi questo risultato limitato ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Oltre a una scansione più veloce

Una scansione più veloce significa comunque che il portafoglio deve esaminare molti dati. Due filoni di ricerca cercano di evitarlo.

- **Recupero oblio.** Il Zcash Foundation ha studiato [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) per capire se può risolvere i recenti problemi di prestazioni che riguardano chi usa un portafoglio. La [private information retrieval](/zcash-tech/private-information-retrieval) permette al portafoglio di scaricare un elemento senza che il server scopra quale.
- **Spostare i dettagli dei pagamenti fuori dalla chain.** [Il progetto Tachyon](/zcash-tech/project-tachyon) propone di smettere di usare la blockchain per recapitare i segreti di pagamento, così i portafogli non dovrebbero più ricorrere alla decifratura per tentativi. Non è attivo.

Il post di Zcash Security sulla [messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) inquadra lo stesso problema. Alcuni portafogli scaricano anche tutti i dati dei memo, tranne quelli che appartengono a un indirizzo, aumentando la privacy ma consumando più risorse.

## Errori comuni

- **Pensare che il server conosca il tuo saldo.** Il server invia solo blocchi compatti. Il tuo portafoglio li decifra e li interpreta localmente con le proprie chiavi.
- **Interrompere la sincronizzazione troppo presto.** Alcuni metodi rendono disponibili i fondi spendibili più recenti prima che la sincronizzazione termini, ma la cronologia più vecchia e alcune note potrebbero essere ancora in elaborazione.
- **Confrontare la sincronizzazione di Zcash con quella delle chain trasparenti.** Un percorso più lento può essere il costo da pagare per preservare la privacy. Il portafoglio svolge un lavoro che un server per monete pubbliche farebbe leggendo apertamente il tuo conto.

## Domande frequenti

<FaqItem q="Perché il mio portafoglio impiega così tanto tempo a sincronizzarsi?">

Il portafoglio deve provare da sé a decifrare gli output schermati e il lavoro richiesto dipende dalle dimensioni della chain, non dal numero di pagamenti che hai ricevuto. Un portafoglio rimasto chiuso per un po' ha più dati da recuperare.

</FaqItem>

<FaqItem q="Il server scopre il mio saldo durante la sincronizzazione?">

No. Il server invia blocchi compatti e non vede quali output riesci a decifrare. Consulta la pagina [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) per sapere che cosa può comunque osservare un server per portafogli leggeri.

</FaqItem>

<FaqItem q="Posso spendere prima che la sincronizzazione finisca?">

Sì, nei portafogli che scansionano in modo non lineare, puoi spendere le note che il portafoglio ha già trovato. La cronologia più vecchia potrebbe essere ancora in fase di caricamento.

</FaqItem>

<FaqItem q="La sincronizzazione diventerà più veloce?">

Diversi team ci stanno lavorando e alcuni pubblicano benchmark, ma i dati provengono dai progetti stessi. Gli approcci che evitano del tutto la scansione, come il recupero oblio e Tachyon, sono oggetto di ricerca o sono proposte e non sono attivi.

</FaqItem>

## Pagine correlate

- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - l'infrastruttura lightwalletd su cui si basano i portafogli leggeri
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - le chiavi che i portafogli usano per rilevare e decifrare le proprie note
- [Pepper Sync](/zcash-tech/pepper-sync) - il motore di sincronizzazione di Zingo, con scansione non lineare
- [Recupero di informazioni private](/zcash-tech/private-information-retrieval) - scaricare dati senza rivelare che cosa hai richiesto
- [Il progetto Tachyon](/zcash-tech/project-tachyon) - una proposta per eliminare la decifratura per tentativi
- [FROST](/zcash-tech/frost) - autorità di firma distribuita per ZEC schermati

## Risorse

- [Slipstream su GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: portafogli Zcash consapevoli dei grafi](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recupero di messaggi oblio](https://zfnd.org/oblivious-message-retrieval/)
- [Il denaro privato scalabile ha bisogno di una messaggistica privata scalabile](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
