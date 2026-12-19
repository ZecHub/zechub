# Zcash Aggiornamenti di rete

Zcash migliora attraverso gli aggiornamenti di rete: modifiche coordinate alle regole che tutti i nodi accettano, attivate ciascuna a una determinata altezza di blocco. La maggior parte degli aggiornamenti qui sotto ha una pagina dedicata che spiega, con parole semplici, cosa è cambiato e perché. È la prima volta che ti avvicini a Zcash? Leggili in ordine, da Sprout a NU8.

Per vedere come si è evoluta la privacy di Zcash con questi aggiornamenti, consulta [L’evoluzione della privacy](https://zechub.wiki/zcash-evolution). Questa pagina è l’indice. Quella è la cronologia.

<div className="hidden md:block">

| Aggiornamento | Attivazione (UTC) | Blocco | ID del ramo | Cosa è cambiato |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 ottobre 2016 | genesis | 00000000 | Il lancio: la prima pool schermata e zk-SNARK transazioni private |
| [Overwinter](../zcash-tech/overwinter) | 26 giugno 2018 | 347,500 | 5ba81b19 | Protezione dai replay, versionamento delle transazioni e scadenza, che hanno reso possibili aggiornamenti sicuri |
| [Sapling](../zcash-tech/sapling) | 29 ottobre 2018 | 419,200 | 76b809bb | Transazioni schermate efficienti, abbastanza veloci per telefoni e portafogli hardware |
| [Blossom](../zcash-tech/blossom) | 11 dicembre 2019 | 653,600 | 2bb40e60 | Blocchi più rapidi, ogni 75 secondi circa, e maggiore capacità di elaborazione |
| [Heartwood](../zcash-tech/heartwood) | 16 luglio 2020 | 903,000 | f5b9230b | Ricompense di mining schermate e client più leggeri (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 novembre 2020 | 1,046,400 | e9ff75a6 | Il Development Fund, il primo halving e la graduale eliminazione della pool Sprout |
| [NU5](../zcash-tech/nu5) | 31 maggio 2022 | 1,687,104 | c2d6d0b4 | La pool Orchard su Halo 2 (senza trusted setup), indirizzi unificati e transazioni v5 |
| [NU6](../zcash-tech/nu6) | 23 novembre 2024 | 2,726,400 | c8e71055 | Il Deferred Dev Fund Lockbox e una nuova ripartizione dei finanziamenti per lo sviluppo |
| [NU6.1](../zcash-tech/nu6-1) | 24 novembre 2025 | 3,146,400 | 4dec4df0 | Governance della comunità e dei detentori della coin su quei finanziamenti |
| [NU6.2](../zcash-tech/nu6-2) | 3 giugno 2026 | 3,364,600 | 5437f330 | Una correzione d’emergenza che ha corretto il circuito Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 luglio 2026 | 3,428,143 | 37a5165b | La pool Ironwood e un turnstile pubblico che consente a chiunque di verificare l’offerta |
| [NU7](../zcash-tech/nu7) | 6 novembre 2026 | 3,543,405 | 77190ad9 | Blocchi da 25 secondi (ZIP 218), riciclo delle commissioni NSM (ZIP 235+237), dismissione di Sprout (ZIP 2003) |
| [**NU8**](https://zips.z.cash/zip-0280) | 17 dicembre 2026 | 3,685,000 | 42e13092 | Bonsai firme post-quantistiche per indirizzi trasparenti (ZIP 274), formato delle transazioni v7 (ZIP 248), nessun nuovo deposito in Sapling (ZIP 219) |

</div>

<div className="md:hidden">

| Aggiornamento | Attivazione (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Il lancio: la prima pool schermata e zk-SNARK transazioni private | 28 ottobre 2016<br />Blocco genesis |
| [Overwinter](../zcash-tech/overwinter)<br />Protezione dai replay, versionamento delle transazioni e scadenza, che hanno reso possibili aggiornamenti sicuri | 26 giugno 2018<br />Blocco 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Transazioni schermate efficienti, abbastanza veloci per telefoni e portafogli hardware | 29 ottobre 2018<br />Blocco 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Blocchi più rapidi, ogni 75 secondi circa, e maggiore capacità di elaborazione | 11 dicembre 2019<br />Blocco 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Ricompense di mining schermate e client più leggeri (FlyClient) | 16 luglio 2020<br />Blocco 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Il Development Fund, il primo halving e la graduale eliminazione della pool Sprout | 18 novembre 2020<br />Blocco 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />La pool Orchard su Halo 2 (senza trusted setup), indirizzi unificati e transazioni v5 | 31 maggio 2022<br />Blocco 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />Il Deferred Dev Fund Lockbox e una nuova ripartizione dei finanziamenti per lo sviluppo | 23 novembre 2024<br />Blocco 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Governance della comunità e dei detentori della coin su quei finanziamenti | 24 novembre 2025<br />Blocco 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Una correzione d’emergenza che ha corretto il circuito Orchard | 3 giugno 2026<br />Blocco 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />La pool Ironwood e un turnstile pubblico che consente a chiunque di verificare l’offerta | 28 luglio 2026<br />Blocco 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Blocchi da 25 secondi (ZIP 218), riciclo delle commissioni NSM (ZIP 235+237), dismissione di Sprout (ZIP 2003) | 6 novembre 2026<br />Blocco 3,543,405 |
| [**NU8**](https://zips.z.cash/zip-0280)<br />Bonsai firme post-quantistiche per indirizzi trasparenti (ZIP 274), formato delle transazioni v7 (ZIP 248), nessun nuovo deposito in Sapling (ZIP 219) | 17 dicembre 2026<br />Blocco 3,685,000 |

</div>

Le date sono indicate in UTC. Alcune dashboard le mostrano nell’ora locale, ma si riferiscono allo stesso blocco e allo stesso momento. Il momento preciso di ogni aggiornamento è fissato dall’altezza del blocco di attivazione, non dalla data di calendario.

## Come funziona un aggiornamento di rete

- **Altezza di attivazione.** Ogni aggiornamento si attiva a una determinata altezza di blocco, così tutti i nodi cambiano le regole nello stesso blocco. La data di calendario è solo una stima di quando si raggiungerà quel blocco.
- **ID del ramo.** Ogni aggiornamento ha un ID del ramo di consenso con cui vengono firmate le transazioni, così una transazione creata per un aggiornamento non è valida con un altro ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Chi gestisce un nodo deve aggiornarlo.** Un nodo che non viene aggiornato prima dell’attivazione continua a seguire le vecchie regole e si scollega dalla rete. Consulta [Nodi completi](/zcash-tech/full-nodes).
- **La maggior parte degli utenti deve solo aggiornare il proprio portafoglio.** Le app per portafogli gestiscono le nuove regole delle transazioni. I tuoi fondi e indirizzi restano invariati.
## NU7

NU7 si è attivato su Mainnet al blocco **3,543,405** il 6 novembre 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). Il suo ID del ramo di consenso è `0x77190ad9`. Per seguire la chain dopo l’attivazione, serve Zebra 7.0.0 o una versione successiva, oppure Zakura 1.7.0 o una versione successiva.

Ecco cosa introduce NU7 (ZIP 259):

- **Blocchi da 25 secondi** ([ZIP 218](https://zips.z.cash/zip-0218)): un blocco ogni 25 secondi invece di 75, con un terzo della ricompensa per blocco. L’emissione giornaliera resta pressoché invariata.
- **Rimozione delle commissioni e Network Sustainability Mechanism** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): il 60% delle commissioni di transazione di ogni blocco esce dalla circolazione e viene contabilizzato in un saldo che sarà riemesso tramite le ricompense dei blocchi a partire dal blocco 8,939,664.
- **Fine delle transazioni versione 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). I blocchi smettono anche di accettare Sprout JoinSplits (ZIP 218).
- **Flussi di finanziamento** ([ZIP 214](https://zips.z.cash/zip-0214) revisione 3, [ZIP 2008](https://zips.z.cash/zip-2008)): i due flussi di finanziamento per lo sviluppo vengono estesi fino a dopo il terzo halving di NU7 e si aggiunge un nuovo destinatario al flusso Zcash Community Grants.
- Limiti alle azioni schermate per blocco e finestra più ampia per calcolare la media della difficoltà (da 17 a 102 blocchi).

NU7 non include [Zcash Asset schermati](/zcash-tech/zcash-shielded-assets): ZIP 259 non elenca ZIP 226 né ZIP 227. Per i numeri alla base del nuovo programma dei blocchi, consulta [Zcash Politica monetaria](/start-here/zcash-monetary-policy).
## NU8

NU8 si è attivato su Mainnet al blocco **3,685,000** il 17 dicembre 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). Il suo ID del ramo di consenso è `0x42E13092`. Era già attivo sulla Testnet pubblica, all’altezza **4,726,000** (11 dicembre 2026).

Ecco cosa introduce NU8 (ZIP 280):

- **Bonsai indirizzi trasparenti** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): le coin trasparenti inviate al nuovo tipo di indirizzo vengono spese con firme basate su hash, che gli attacchi quantistici noti non riescono a violare. I vecchi indirizzi trasparenti continuano a funzionare come prima.
- **Nessun nuovo valore in Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): la pool diventa utilizzabile solo per i prelievi. Le coin Sapling esistenti restano spendibili.
- **Formato di transazione estensibile v7** ([ZIP 248](https://zips.z.cash/zip-0248)) con commissioni esplicite ([ZIP 2002](https://zips.z.cash/zip-2002)); i formati v5 e v6 restano validi.
- **Finanziamenti** ([ZIP 1018](https://zips.z.cash/zip-1018)): il flusso Zcash Community Grants passa a un lockbox per un futuro fondo dedicato allo sviluppo e alla difesa legale.

Consulta [NU8, spiegato in parole semplici](/zcash-tech/nu8) per la guida completa.
Consulta la cronologia di [Evoluzione della privacy](https://zechub.wiki/zcash-evolution) e [ZIP 259](https://zips.z.cash/zip-0259) per tutti i dettagli. Cronologia del forum: [NU7 Cronologia](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Pagine correlate

- [Zcash Proposte di miglioramento](/guides/zcash-improvement-proposals): gli ZIP che definiscono ogni aggiornamento
- [Zcash Politica monetaria](/start-here/zcash-monetary-policy): programma dei blocchi, emissione e modifiche di NU7
- [Nodi completi](/zcash-tech/full-nodes): gestisci un nodo e mantienilo aggiornato
- [Zcash Governance](/zcash-community/zcash-governance): come vengono proposti e decisi gli aggiornamenti
