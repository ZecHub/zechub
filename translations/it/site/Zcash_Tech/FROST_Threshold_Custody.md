<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST e custodia a soglia per ZEC schermato

La custodia a soglia FROST torna spesso nelle conversazioni su Zcash, ma il concetto non viene sempre spiegato in parole semplici. Questa pagina illustra cosa significa, quando serve davvero, quali sono i compromessi e quali strumenti la supportano oggi. Per la crittografia alla base, consulta [Pagina tecnica di FROST](/zcash-tech/frost).

## Quando dovresti usare la custodia a soglia?

La custodia a soglia è utile quando **perdere una chiave o una persona non dovrebbe comportare la perdita dei fondi**.

| Situazione | Perché la custodia a soglia è utile |
|-----------|----------------------------|
| **Tesoreria di una DAO o di un team** | Nessun singolo amministratore può prosciugare i fondi unilateralmente; è necessario il consenso |
| **Exchange o custode** | Distribuisce il rischio legato alle chiavi tra zone di sicurezza o dipendenti |
| **Cold storage personale (con familiari fidati)** | 2 su 3 tra te e due familiari: se muori o perdi l'accesso, i fondi non vanno persi |
| **Deposito a garanzia** | Acquirente, venditore e arbitro detengono ciascuno una quota; i fondi vengono sbloccati quando due sono d'accordo |
| **Erogazione di sovvenzioni di alto valore** | In stile ZCG: richiede più firmatari indipendenti prima di effettuare il pagamento |
| **Gestione delle chiavi per sviluppatori** | Previene le minacce interne: nessun singolo ingegnere può prosciugare i fondi di un protocollo |

Probabilmente **non** hai bisogno della custodia a soglia per un wallet personale che controlli da solo, per importi ridotti o in situazioni in cui il coordinamento aggiuntivo comporta più costi dei benefici in termini di riduzione del rischio.

## Che cos'è FROST, in parole semplici?

Immagina che tre soci in affari detengano ciascuno una parte di una chiave. Per spendere dal wallet condiviso, due dei tre devono essere d'accordo e co-firmare. La transazione risultante è identica a un normale invio individuale: nessun osservatore può capire dalla blockchain che sono state coinvolte più persone.

FROST (**Firme di Schnorr a soglia flessibili e ottimizzate per round**) è il protocollo crittografico che lo rende possibile per Zcash schermato. È stato creato da Chelsea Komlo (University of Waterloo / Zcash Foundation) e Ian Goldberg.

Le proprietà principali:

- **A soglia**: devono partecipare solo t firmatari su n (ad es. 2 su 3, 3 su 5)
- **Schermato**: funziona all'interno del pool di privacy Orchard; importi, mittente e destinatario restano privati
- **Indistinguibile**: la firma finale appare come quella di qualsiasi altra transazione schermata Zcash
- **Non custodiale**: nessuna singola parte detiene mai la chiave completa, nemmeno il coordinatore
## In che cosa differisce dal multisig trasparente

Zcash supporta da tempo il multisig trasparente — sono necessarie più chiavi per spendere da un t-address. Ma il multisig trasparente ha un costo significativo in termini di privacy: **la struttura multisig, tutte le chiavi pubbliche e tutti i firmatari sono visibili sulla blockchain**.

FROST risolve questo problema operando all’interno del pool schermato:

<div className="hidden md:block">

| | Transparent multisig | FROST threshold (shielded) |
|--|---------------------|--------------------------|
| Pool | Transparent (public) | Orchard (shielded) |
| Signers visible on-chain | Yes — all public keys exposed | No — indistinguishable from a single-signer spend |
| Amounts visible | Yes | No |
| Coordination required | On-chain script | Off-chain round of communication |
| Privacy | None | Full shielded privacy |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Transparent multisig: Transparent (public)

FROST threshold (shielded): Orchard (shielded)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Signers visible on-chain**

Transparent multisig: Yes — all public keys exposed

FROST threshold (shielded): No — indistinguishable from a single-signer spend

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Amounts visible**

Transparent multisig: Yes

FROST threshold (shielded): No

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coordination required**

Transparent multisig: On-chain script

FROST threshold (shielded): Off-chain round of communication

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Privacy**

Transparent multisig: None

FROST threshold (shielded): Full shielded privacy

</div>

</div>

## Come funziona una sessione di firma

1. **Configurazione (una volta sola):** tutti gli n partecipanti eseguono una cerimonia di generazione distribuita delle chiavi (DKG). Ognuno riceve una porzione privata; da queste viene derivata una chiave pubblica condivisa. Nessuna parte conosce la chiave privata completa.

2. **Coordinamento dei firmatari:** quando è necessario effettuare una spesa, un coordinatore (che può essere uno dei firmatari) raccoglie gli impegni di t partecipanti disposti a firmare.

3. **Round 1:** ogni firmatario partecipante genera un nonce e trasmette un impegno (pubblico, non sensibile).

4. **Round 2:** ogni firmatario partecipante calcola la propria firma parziale usando la propria porzione privata e la trasmette.

5. **Aggregazione:** il coordinatore combina le t firme parziali in un’unica firma finale Schnorr — indistinguibile on-chain da una firma di un singolo soggetto.

6. **Trasmissione:** la transazione viene trasmessa alla rete Zcash come di consueto.

Se un firmatario invia una firma parziale non valida, il protocollo lo identifica e interrompe la procedura (il firmatario viene escluso dalle sessioni future). Il coordinamento avviene off-chain: la blockchain vede solo la transazione finale.

## Come scegliere la soglia

| Configurazione | Resilienza | Rischio |
|-------|-----------|------|
| 1-of-1 | Nessuna resilienza — singolo punto di guasto | Perdita della chiave = perdita permanente |
| 2-of-2 | Devono essere disponibili entrambi i firmatari — nessuna tolleranza ai guasti | Uno non disponibile = fondi bloccati |
| 2-of-3 | Una porzione può andare persa o non essere disponibile | Margine di sicurezza inferiore rispetto a 3-of-5 |
| 3-of-5 | Possono andare perse due porzioni; sicurezza elevata | Maggiore sovraccarico di coordinamento |
| 3-of-7 | Livello istituzionale; tollera due guasti | Costo di coordinamento elevato |

Un punto di partenza pratico per la maggior parte dei team: **2-of-3** (resiliente, coordinamento minimo) oppure **3-of-5** (livello istituzionale, maggiore sicurezza).
## Compromessi e limitazioni

- **Overhead di coordinamento.** I firmatari devono essere online contemporaneamente (o quasi) per completare un round di firma. Se i tuoi t firmatari si trovano in fusi orari diversi o hanno connessioni inaffidabili, spendere richiede un coordinamento che un wallet con una sola chiave non richiede.
- **Nessuna firma se il quorum non è disponibile.** Se un numero sufficiente di detentori delle chiavi non è disponibile (malati, in viaggio, irreperibili), i fondi non sono temporaneamente spendibili. Scegli con attenzione la soglia e il numero di share: 2-of-3 è più resiliente di 2-of-2.
- **Cerimonia di generazione delle chiavi.** Configurare FROST richiede una cerimonia di generazione distribuita delle chiavi (DKG), durante la quale tutti gli n partecipanti sono online contemporaneamente. È un evento che si svolge una sola volta, ma deve essere gestito con attenzione: se i partecipanti vengono compromessi durante la DKG, la sicurezza ne risente.
- **Gli strumenti sono ancora in fase di maturazione.** FROST per Zcash schermati è relativamente recente. FROST è uno standard pubblicato ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), giugno 2024), ma le integrazioni nei wallet sono limitate. Rispetto a un wallet standard con una sola chiave, aspettati qualche imperfezione.
- **Complessità del ripristino.** Perdere uno shard non è la fine del mondo (è proprio a questo che serve la soglia), ma i piani di ripristino devono essere documentati in anticipo. Chi custodisce i backup? Cosa succede se si perdono due shard contemporaneamente?

## Chi utilizza FROST

<div className="hidden md:block">

| Project | What it is | Use it for |
| --- | --- | --- |
| **2** | Rust implementations of 3 maintained by the Zcash Foundation, documented in the ZF FROST Book. | Reference implementation for building and testing |
| **4** | Multi-signature shielded accounts built on FROST, with distributed key generation and no centralized coordinator. The maintained successor to Ywallet. See the 5. | Hands-on multisig with a wallet |
| **6** | An early FROST integration. Ywallet is no longer maintained and will not be updated for Ironwood. | Background reading only |
| **Coinbase (outside Zcash)** | A production FROST implementation for their threshold signing systems, for Bitcoin, with the preprocessing stage removed and the aggregator role shared among all participants. | Evidence that the model works at production scale |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**7**

Rust implementations of 8 maintained by the Zcash Foundation, documented in the ZF FROST Book.

*Reference implementation for building and testing.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**9**

Multi-signature shielded accounts built on FROST, with distributed key generation and no centralized coordinator. The maintained successor to Ywallet. See the 10.

*Hands-on multisig with a wallet.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**11**

An early FROST integration. Ywallet is no longer maintained and will not be updated for Ironwood.

*Background reading only.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (outside Zcash)**

A production FROST implementation for their threshold signing systems, for Bitcoin, with the preprocessing stage removed and the aggregator role shared among all participants.

*Evidence that the model works at production scale.*

</div>

</div>

## Pagine correlate

- [FROST, approfondimento tecnico](/zcash-tech/frost): il protocollo stesso (DKG, round di firma, prove di sicurezza).
- [Guida alla demo FROST di Ywallet](/guides/ywallet-frost-demo): solo informazioni di contesto, Ywallet non è più mantenuto.
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys): accesso in sola lettura agli indirizzi schermati, complementare alla custodia a soglia.
- [Asset schermati di Zcash](/zcash-tech/zcash-shielded-assets): FROST è anche un'infrastruttura chiave per l'emissione di ZSA.

## Risorse

- [Articolo di ricerca su FROST (Komlo e Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Il protocollo FROST (IETF, giugno 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Implementazione FROST della Zcash Foundation](https://frost.zfnd.org)
- [Chelsea Komlo — Cosa sono le firme a soglia? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Firme digitali a soglia](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Firme Schnorr a soglia asincrone robuste (Blockstream)](https://eprint.iacr.org/2022/550.pdf)