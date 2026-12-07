<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Asset schermati

## In breve

Zcash Gli asset schermati (ZSA) sono un’estensione proposta del protocollo che permetterebbe ad asset **diversi da ZEC** — stablecoin, token di governance o qualsiasi asset personalizzato — di risiedere nello shielded pool di Zcash, mantenendo privati il mittente, il destinatario e l’importo.

- **Che cosa sono:** asset personalizzati in stile ERC-20, ma schermati per impostazione predefinita.
- **Chi li sta sviluppando:** [QEDIT](https://qed-it.com/), con una sovvenzione della Zcash Foundation, in collaborazione con la Electric Coin Company.
- **Come sono specificati:** [ZIP 226](https://zips.z.cash/zip-0226) (trasferimento e burn) insieme a [ZIP 227](https://zips.z.cash/zip-0227) (emissione).
- **Stato:** non sono attivi sulla mainnet. NU7 è stata attivata il 6 novembre 2026 senza ZSA: [ZIP 259](https://zips.z.cash/zip-0259), che elenca tutto ciò che NU7 distribuisce, non include ZIP 226 né ZIP 227. Non è stata fissata una data di attivazione degli ZSA.
- **Commissioni:** sono sempre pagate in ZEC, indipendentemente dall’asset trasferito.

---

## Spiegazione di base

Zcash Gli asset schermati (ZSA) sono un miglioramento proposto per il protocollo Zcash che consentirebbe la creazione, il trasferimento e il burn di asset personalizzati sulla chain Zcash.

Se si conosce lo standard per i token [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) sulla blockchain Ethereum, gli ZSA stanno a Zcash come i token ERC-20 stanno a Ethereum.

Zcash Gli asset schermati consentirebbero la creazione di token personalizzati sulla blockchain Zcash, permettendo così a token diversi da [ZEC](/guides/using-zec-privately) di beneficiare dell’anonimato e della privacy delle transazioni schermate sulla blockchain Zcash.

Un possibile uso importante degli ZSA sarebbe l’emissione di stablecoin sul protocollo Zcash. Le stablecoin sono criptovalute che ancorano il proprio valore a una valuta fiat, come il dollaro statunitense o l’euro. Attualmente, alcune delle stablecoin più diffuse sono token ERC-20 come [USDC](https://www.circle.com/en/usdc) e [Dai](https://docs.makerdao.com/).

Un altro possibile uso degli ZSA sarebbe l’emissione di token di governance. Per esempio, ZecHub (l’editore di questa wiki) è un’organizzazione autonoma decentralizzata (DAO) e potrebbe creare ed emettere ai propri membri uno ZSA per votare proposte e decisioni di governance.

Gli ZSA sono sviluppati da [QEDIT](https://qed-it.com/), con una sovvenzione importante della [Fondazione Zcash](/zcash-organizations/zcash-foundation), in collaborazione con la [Electric Coin Company](/zcash-organizations/electric-coin-company). Il progetto è ancora in fase di sviluppo. Gli aggiornamenti vengono pubblicati sul forum Zcash, nella [thread mensile precedente](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) e nel più recente thread [Finalizzazione di OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732). La [Domanda di sovvenzione ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) di QEDIT è disponibile sul sito dedicato alle sovvenzioni della Zcash Foundation.

---
## Aspetto / Analogia

### La busta sigillata

Immagina una transazione schermata Zcash come una semplice busta sigillata imbucata in una cassetta postale pubblica. Chiunque può vedere che è stata imbucata una busta. Nessuno può vedere chi l’ha spedita, chi la ritira o cosa contiene — e ogni busta è identica a tutte le altre.

Oggi, una busta sulla rete Zcash può contenere una sola cosa: ZEC.

ZSA non cambia la busta. Cambia **cosa è consentito metterci dentro**. Dopo ZSA, la stessa busta sigillata potrebbe contenere una stablecoin, un token di governance di una DAO o un punto fedeltà aziendale — e dall’esterno continuerebbe ad apparire esattamente come tutte le altre buste sulla rete.

Vale la pena ricordare un dettaglio: **le spese postali sono sempre pagate in ZEC**, qualunque cosa contenga la busta.

### Cosa può vedere un osservatore esterno

| Un osservatore può vedere... | ERC-20 su Ethereum | ZSA su Zcash |
| --- | --- | --- |
| Chi l’ha inviato | Pubblico | Schermato |
| Chi l’ha ricevuto | Pubblico | Schermato |
| Quanto è stato trasferito | Pubblico | Schermato |
| I saldi individuali | Pubblici | Schermati |
| L’offerta totale dell’asset | Pubblica | **Pubblica — deliberatamente** |
| Valuta in cui si paga la commissione | ETH | ZEC |

### Perché la riga dell’offerta non è un bug

Le ultime due righe della tabella sono il punto in cui ZSA diventa interessante.

ZIP 227 mantiene deliberatamente **trasparente l’emissione**, così da poter monitorare on-chain l’offerta circolante di ogni asset. Le disponibilità individuali e i pagamenti individuali restano privati; il numero totale di token esistenti no.

Per un emittente di stablecoin, questa combinazione è lo scopo, non un compromesso. Le riserve possono essere sottoposte a verifica rispetto a un’offerta verificabile pubblicamente, mentre chi usa effettivamente il token mantiene riservati i propri saldi e pagamenti.

### Un asset, un’identità

Ogni asset riceve un **Identificatore dell’asset** univoco, derivato dalla chiave di emissione dell’emittente insieme a una descrizione testuale dell’asset. Due emittenti diversi non possono generare lo stesso identificatore, e per coniare o modificare un asset è necessaria l’autorizzazione crittografica del suo emittente. In termini di buste: chiunque può imbucare una busta, ma solo la zecca proprietaria di un determinato asset può stamparne altri.

---
## Approfondimento

### Demo ZSA su Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="ZSA demo on Zebra" className="w-full aspect-video"></iframe>
</div>

**Esegui la demo tu stesso!**

Clona il repository zcash-tx-tool: [Strumento per le transazioni Zcash](https://github.com/QED-it/zcash_tx_tool)

### Proposte di miglioramento Zcash Pro (ZIP)

- [ZIP 226](https://zips.z.cash/zip-0226): trasferimento e distruzione di asset schermati Zcash
- [ZIP 227](https://zips.z.cash/zip-0227): emissione di asset schermati Zcash
- [ZIP 230](https://zips.z.cash/zip-0230): formato delle transazioni versione 6

> **Nota su ZIP 230:** ZIP 230 è stato successivamente ritirato e non verrà implementato. La versione 6 delle transazioni è ora definita da [ZIP 229](https://zips.z.cash/zip-0229). Consulta l'avviso in cima alla pagina [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 definisce il protocollo OrchardZSA — un'estensione del protocollo Orchard che gestisce il trasferimento e la distruzione di asset personalizzati. ZIP 227 definisce come vengono creati questi asset e deve essere implementato solo insieme a ZIP 226.

### Stato del progetto

Dal thread sulla sovvenzione [Finalizzazione di OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732):

| Data | Aggiornamento |
|---|---|
| 22 dicembre 2025 | Zcash Community Grants ha approvato la proposta e richiesto aggiornamenti mensili |
| 2 febbraio 2026 | Il team ha descritto la propria testnet a nodo singolo come completa dal punto di vista delle funzionalità, con emissione, trasferimento, distruzione e finalizzazione |
| Da marzo ad aprile 2026 | La revisione del codice delle modifiche Orchard è proseguita e il team ha risposto ai commenti del revisore ECC |

L'ultimo aggiornamento nel thread è datato 1 aprile 2026. Non indica una data di attivazione né spiega come OrchardZSA si rapporti a Ironwood. Orchard è utilizzabile solo per le spese dal 28 luglio 2026, quindi controlla il thread per eventuali aggiornamenti più recenti prima di fare affidamento su qualsiasi piano.

### Proposta di sovvenzione ZSA Pro

La proposta ZSA per gli asset schermati (ZSA/UDA) è stata presentata dal team [QEDIT](https://qed-it.com/) per realizzare asset schermati generici sulla blockchain Zcash. Di solito sono denominati User Defined Assets (UDA) oppure Zero-Knowledge Shielded Assets (ZSA).

Con questa proposta, il team di [QEDIT](https://qed-it.com/) intende portare la DeFi nell'ecosistema Zcash e, allo stesso tempo, consentire l'uso della migliore tecnologia per la privacy nell'ecosistema DeFi esistente. In un sondaggio, il team ha chiesto e la community ha risposto che [gli asset schermati generici (ZSA/UDA) sono la funzionalità più richiesta al momento](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Queste proposte sono tecnicamente conformi alla specifica [Proposta di miglioramento di Zcash (ZIP)](https://zips.z.cash/zip-0000) e sono definite in ZIP 226 e ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226): trasferimento e distruzione di asset schermati Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227): emissione di asset schermati Zcash

---
## Implicazioni pratiche

**Se detieni o usi ZEC**

- Le ZSA sono definite come un’estensione di Orchard ("OrchardZSA"), quindi condividerebbero i meccanismi schermati già usati da ZEC. Il tuo wallet dovrà supportare esplicitamente le ZSA prima di poterle detenere o inviare.
- Dovrai sempre avere a disposizione una certa quantità di ZEC. Le commissioni per emettere e trasferire una ZSA si pagano in ZEC, non nell’asset stesso.
- Le tue transazioni ZEC esistenti non cambiano.

**Se sei un potenziale emittente — una stablecoin, una DAO, un’azienda**

- L’emissione di un asset richiede un’autorizzazione crittografica associata a una chiave di emissione, quindi solo tu puoi coniare il tuo asset o modificarne gli attributi.
- L’offerta circolante del tuo asset è verificabile pubblicamente, mentre i saldi e i trasferimenti dei tuoi utenti non lo sono. Per un emittente regolamentato, questa è di solito la combinazione esatta richiesta.
- Una singola transazione di emissione può creare più di un asset alla volta.

**Per l’ecosistema**

- Poiché ogni commissione ZSA è denominata in ZEC, l’attività di qualsiasi asset futuro emesso su Zcash crea domanda per ZEC stesso.

---

## Errori comuni

| Convinzione comune | Qual è la realtà |
| --- | --- |
| "Le ZSA sono attive oggi su Zcash." | Non è così. NU7 è stato attivato il November 6, 2026 senza di esse: [ZIP 259](https://zips.z.cash/zip-0259) definisce NU7 senza ZIP 226 né ZIP 227. Il lavoro è ancora in fase di revisione e test. |
| "ZSA porta gli smart contract su Zcash." | ZSA specifica l’emissione, il trasferimento e la distruzione degli asset. Non è un livello di contratti programmabili per uso generico. |
| "Puoi pagare le commissioni ZSA con il token ZSA stesso." | Le commissioni si pagano in ZEC. |
| "Se è schermato, anche l’offerta del token deve essere segreta." | ZIP 227 rende intenzionalmente trasparente l’emissione, così da poter monitorare pubblicamente l’offerta di ogni asset. I saldi e i trasferimenti restano privati; l’offerta no. |
| "ZIP 230 è il formato attuale della transazione versione 6." | ZIP 230 è stato ritirato. La versione 6 è ora definita da ZIP 229. |

---

## Pagine correlate

- [Halo](/zcash-tech/halo) — il sistema di dimostrazione alla base di Orchard, il protocollo che ZSA estende
- [Ironwood](/zcash-tech/ironwood) — il pool schermato che ha sostituito Orchard per i nuovi fondi nel 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — le prove a conoscenza zero che consentono di verificare un trasferimento schermato senza rivelarlo
- [Pool schermati](/using-zcash/shielded-pools) — dove risiederebbero le ZSA insieme a ZEC
- [Transazioni](/using-zcash/transactions) — come viene assemblata una transazione Zcash
- [Nodo completo Zebra](/zcash-tech/zebra-full-node) — l’implementazione del nodo usata nella demo ZSA qui sopra