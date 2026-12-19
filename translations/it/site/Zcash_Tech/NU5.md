<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 è stato attivato sulla mainnet di Zcash al blocco 1,687,104 (31 maggio 2022 UTC).

> **Nota storica.** Questa pagina descrive NU5 così com’era al momento della sua attivazione, il 31 maggio 2022. Gli aggiornamenti di rete successivi potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti della rete](/start-here/network-upgrades).

NU5 (Network Upgrade 5) è il sesto Zcash [aggiornamento di rete](../start-here/network-upgrades), distribuito da [ZIP 252](https://zips.z.cash/zip-0252). È un importante aggiornamento crittografico. Ha introdotto il protocollo di pagamento schermato Orchard, basato sul sistema di dimostrazione Halo 2, insieme agli indirizzi unificati e a un nuovo formato di transazione versione 5. NU5 è stato incluso nella release v5.0.0 di Electric Coin Company zcashd. zcashd è stato successivamente dismesso; vedi [Nodi completi](/zcash-tech/full-nodes).

## In breve

| | |
|---|---|
| **Attivato** | Blocco 1,687,104 della mainnet, 31 maggio 2022 (UTC) |
| **Chiamato anche** | Network Upgrade 5, sesto aggiornamento di rete di Zcash |
| **Distribuito da** | [ZIP 252](https://zips.z.cash/zip-0252), incluso in zcashd 5.0.0 |
| **ID del ramo di consenso** | c2d6d0b4 |
| **Modifiche principali** | Pool Orchard basato su Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), indirizzi unificati ([ZIP 316](https://zips.z.cash/zip-0316)), transazioni versione 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Configurazione fidata** | Nessuna per Orchard |
| **Da Ironwood** | Orchard è utilizzabile solo per spendere (NU6.3, 28 luglio 2026) |

## Perché è importante

Un pool schermato è affidabile solo quanto la configurazione che lo ha creato. I primi due pool schermati di Zcash, Sprout e Sapling, avevano entrambi bisogno di una cerimonia di configurazione fidata una tantum per generare i rispettivi parametri segreti. Se quei parametri fossero stati conservati anziché distrutti, qualcuno avrebbe potuto coniare ZEC contraffatti senza che nessuno se ne accorgesse. Il pool Orchard di NU5 elimina questo rischio utilizzando il sistema di dimostrazione Halo 2, che non richiede una simile cerimonia.

## La configurazione fidata

[Orchard](../zcash-tech/orchard) è il protocollo schermato introdotto da NU5, definito in [ZIP 224](https://zips.z.cash/zip-0224). È basato sul sistema di dimostrazione Halo 2, che utilizza una tecnica chiamata aritmetizzazione PLONKish sul ciclo di curve Pallas e Vesta. Il vantaggio pratico è semplice: Halo 2 non richiede né una configurazione fidata né una stringa di riferimento strutturata, quindi non esiste alcun parametro segreto che possa essere usato in modo improprio.

Sia Sprout che Sapling dipendevano da una configurazione fidata. Un gruppo di persone ha svolto una cerimonia per creare i parametri di ciascun pool, e tutti dovevano fidarsi del fatto che almeno una di loro avesse distrutto la propria parte del segreto. Orchard elimina questo presupposto. I pool più vecchi esistono ancora dopo NU5, quindi la garanzia dell’assenza di configurazione fidata si applica ai fondi detenuti nel pool Orchard.

![Prima di NU5, Sprout e Sapling richiedevano una cerimonia di configurazione fidata. Dopo NU5, il pool Orchard utilizza il sistema Halo 2 e non richiede una configurazione fidata.](/content-images/nu5-trusted-setup-5447dbe3f2.webp)
## Cosa è cambiato con NU5

NU5 raggruppa diverse modifiche al consenso, tutte attivate insieme al blocco 1,687,104.

1. Ha aggiunto il pool schermato Orchard (ZIP 224), il protocollo basato su Halo 2 descritto sopra.
2. Ha aggiunto il formato di transazione versione 5 (ZIP 225), una struttura riorganizzata con sezioni separate per i dati trasparenti, Sapling e i nuovi dati Orchard. I campi Sprout sono stati rimossi e il precedente formato versione 4 è rimasto valido dopo l'attivazione.
3. Ha introdotto gli Indirizzi unificati e le chiavi di visualizzazione unificate (ZIP 316), trattati nella sezione successiva.
4. Ha adottato la non malleabilità dell'identificatore della transazione (ZIP 244), un nuovo metodo per calcolare l'ID di una transazione che separa ciò che fa una transazione dalle prove e dalle firme che la autorizzano.
5. Ha adottato codifiche canoniche dei punti Jubjub (ZIP 216) per eliminare le codifiche non standard e rendere più rigorose le regole su ciò che costituisce una transazione valida.
6. Ha abilitato l'inoltro delle transazioni versione 5 sulla rete peer-to-peer (ZIP 239).

NU5 ha inoltre aggiornato diversi ZIP esistenti (32, 203, 209, 212, 213, 221 e 401) affinché tenessero conto del nuovo pool Orchard.

## Indirizzi unificati

Prima di NU5, ogni pool aveva un proprio tipo di indirizzo e il mittente doveva sapere quale tipo volevi. Gli Indirizzi unificati, definiti in [ZIP 316](https://zips.z.cash/zip-0316), cambiano questa situazione. Un singolo Indirizzo unificato può raggruppare destinatari per più di un pool, così il wallet del mittente sceglie semplicemente quello migliore tra quelli supportati.

![Un indirizzo unificato raggruppa destinatari per diversi pool: un destinatario trasparente, un destinatario Sapling e un nuovo destinatario Orchard](/content-images/nu5-unified-address-6e2c84f66e.webp)

Le chiavi di visualizzazione unificate funzionano allo stesso modo per la visualizzazione. Offrono accesso in sola lettura ai pool coperti da un indirizzo. Per saperne di più, consulta la pagina [Chiavi di visualizzazione](../zcash-tech/viewing-keys).

## Il ruolo di NU5

NU5 è arrivato dopo i precedenti aggiornamenti di Zcash: Overwinter, Sapling, Blossom, Heartwood e Canopy. È stato attivato sulla mainnet il 31 maggio 2022. Il ciclo di curve di Orchard è stato scelto perché supporta la ricorsione, che costituisce la base per i successivi interventi di scalabilità. NU5 è il predecessore diretto della linea di aggiornamenti NU6 e NU6.x, che si è basata sul pool Orchard e in seguito lo ha corretto.

## Spiegazione di base

Il problema della configurazione fidata: Sprout (2016) e Sapling (2018) richiedevano ciascuno una cerimonia da svolgere una sola volta per generare parametri segreti, e la sicurezza dipendeva dal fatto che almeno un partecipante distruggesse la propria parte. Se ogni partecipante ne avesse conservato segretamente una copia, sarebbe stato possibile contraffare ZEC. Orchard elimina del tutto questa ipotesi: Halo 2 non usa né una configurazione fidata né una stringa di riferimento strutturata, quindi non esiste alcun segreto che possa essere usato impropriamente.

NU5 ha raggruppato diverse modifiche al consenso, attivate insieme: il pool Orchard (ZIP 224), il formato di transazione versione 5 (ZIP 225), gli Indirizzi unificati (ZIP 316), la non malleabilità dell'ID della transazione (ZIP 244), le codifiche canoniche dei punti Jubjub (ZIP 216) e l'inoltro peer-to-peer delle transazioni v5 (ZIP 239). Ha inoltre aggiornato i ZIP 32, 203, 209, 212, 213, 221 e 401 affinché tenessero conto del nuovo pool.
## Analogia visiva

I pool più vecchi sono come casseforti la cui combinazione è stata generata durante una cerimonia collettiva una tantum: ti fidi del fatto che ogni partecipante abbia distrutto la propria copia. Orchard è una cassaforte la cui serratura viene verificata nuovamente a ogni utilizzo: non c’è alcuna cerimonia, nessun segreto principale, nulla che si sarebbe potuto conservare. Gli indirizzi unificati sono biglietti da visita che elencano tutti gli ingressi — trasparente, Sapling, Orchard — e il visitatore sceglie la porta che può effettivamente aprire.

## Approfondimento

Halo 2 usa un’aritmetizzazione in stile PLONK sulle curve Pallas e Vesta, un ciclo di due curve adatte al pairing che si completano a vicenda e rendono possibile la ricorsione: dimostrazioni che verificano altre dimostrazioni. Questa ricorsione è il fondamento su cui si basa il successivo lavoro di scalabilità di Zcash. Il layout delle transazioni v5 separa le sezioni trasparente, Sapling e Orchard ed elimina i campi Sprout; il vecchio formato della versione 4 è rimasto valido dopo l’attivazione. ZIP 244 ricalcola l’ID della transazione in base a ciò che fa una transazione, non alle dimostrazioni e alle firme che la autorizzano, chiudendo i vettori di attacco alla malleabilità.

## Errori comuni

- **Pensare che NU5 abbia eliminato la configurazione fidata per ogni pool.** Solo Orchard è privo di cerimonia; i parametri di Sapling esistono ancora, quindi la garanzia di assenza di configurazione si applica ai fondi detenuti in Orchard.
- **Supporre che i vecchi indirizzi o portafogli abbiano smesso di funzionare.** NU5 ha aggiunto opzioni; i tipi di indirizzo specifici per pool e il formato delle transazioni v4 sono rimasti validi.
- **Confondere Orchard con Halo 2.** Orchard è il protocollo/pool schermato; Halo 2 è il sistema di dimostrazione su cui gira.
- **Considerare gli indirizzi unificati come l’unico tipo di indirizzo.** Sono un formato aggiuntivo che puoi adottare quando il tuo portafoglio lo supporta.
- **Credere che NU5 abbia modificato l’emissione o la privacy esistente.** Ha aggiunto un pool e dei formati; ZEC esistente e la sua privacy sono rimasti invariati.


## Cosa è successo in seguito a Orchard

Orchard è rimasto in funzione per quattro anni prima che venisse alla luce un difetto. Alla fine di maggio 2026, il ricercatore Taylor Hornby ha scoperto un bug di soundness nel circuito Orchard: mancava un vincolo in un gadget (CVE-2026-54496), sin da NU5. Non ci sono prove che sia mai stato sfruttato.

1. **2 giugno 2026:** un soft fork di emergenza ha sospeso le transazioni Orchard.
2. **3 giugno 2026:** [NU6.2](/zcash-tech/nu6-2) ha corretto il circuito e riabilitato Orchard.
3. **28 luglio 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) ha aggiunto un nuovo pool schermato. Orchard è diventato utilizzabile solo per la spesa: il valore può uscirne, ma non può entrarvi nuovo valore.

Gli indirizzi unificati continuano a funzionare, perché Ironwood usa la stessa struttura del destinatario di Orchard. La pagina [Halo](/zcash-tech/halo) tratta il bug più nel dettaglio.
## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Aggiornamento di rete (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a una determinata altezza del blocco |
| Orchard | Il pool schermato introdotto da NU5, basato sul sistema di dimostrazione Halo 2 |
| Halo 2 | Il sistema di dimostrazione alla base di Orchard, che non richiede una configurazione fidata |
| Configurazione fidata | Una cerimonia una tantum che genera i parametri segreti di un pool e della cui distruzione ci si deve fidare |
| Indirizzo unificato | Un singolo indirizzo che può includere destinatari per più di un pool (ZIP 316) |
| ID del ramo di consenso | Un identificatore che indica a quale insieme di regole appartiene una transazione |

## Domande frequenti

<FaqItem q="Does NU5 change my ZEC or my privacy?">

No. NU5 ha aggiunto un nuovo pool schermato e un nuovo formato di indirizzo. Il tuo ZEC esistente non è interessato e la tua privacy non viene ridotta. All'epoca, spostare fondi in Orchard ti permetteva di usare un pool che non richiede una configurazione fidata. Orchard non accetta più nuovi fondi da Ironwood (NU6.3), quindi i nuovi fondi schermati vengono inviati al pool Ironwood.

</FaqItem>

<FaqItem q="What is Orchard?">

Orchard è il protocollo schermato di Zcash introdotto da NU5. Si basa sul sistema di dimostrazione Halo 2, quindi non richiede una cerimonia di configurazione fidata.

</FaqItem>

<FaqItem q="Do I have to do anything?">

No. Un wallet supportato gestisce NU5 per te. Puoi continuare a usare gli indirizzi più vecchi e iniziare a usare gli indirizzi unificati quando il tuo wallet li offre.

</FaqItem>

<FaqItem q="What is a Unified Address?">

Un singolo indirizzo che può contenere destinatari per più di un pool. Il wallet del mittente sceglie il pool supportato, quindi non devi fornire un indirizzo diverso per ogni tipo.

</FaqItem>

<FaqItem q="Does NU5 remove the trusted setup from my older funds?">

Non retroattivamente. Orchard non richiede una configurazione fidata, ma i parametri precedenti del pool Sapling esistono ancora dopo NU5. La garanzia di assenza di configurazione fidata si applica ai fondi detenuti nel pool Orchard.

</FaqItem>

<FaqItem q="Did the old transaction format stop working?">

All'epoca, no. NU5 ha aggiunto il formato versione 5 e il precedente formato versione 4 è rimasto valido dopo l'attivazione. NU7 ha reso non valide le transazioni versione 4 al momento della sua attivazione, il 6 novembre 2026 ([ZIP 259](https://zips.z.cash/zip-0259), che distribuisce ZIP 2003).

</FaqItem>

## Verifica la comprensione

**Sprout e Sapling richiedevano entrambi una cerimonia di configurazione fidata. Cosa ha cambiato il pool di NU5 Orchard a questo riguardo e perché è importante?**

Orchard si basa sul sistema di dimostrazione Halo 2, che non richiede né una configurazione fidata né una stringa di riferimento strutturata. Questo elimina il rischio che eventuali parametri segreti residui possano mai essere usati per contraffare ZEC. La garanzia si applica ai fondi detenuti nel pool Orchard. I parametri precedenti di Sapling esistono ancora dopo NU5.
## Risorse

- [ZIP 252: Implementazione dell'aggiornamento della rete NU5](https://zips.z.cash/zip-0252)
- [ZIP 224: Protocollo schermato Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato delle transazioni versione 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Indirizzi unificati e chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)
- [Aggiornamento di rete 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: rilascio di zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Vedi anche

- [Aggiornamenti della rete Zcash](../start-here/network-upgrades)
- [Pool schermati](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Chiavi di visualizzazione](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Pagine correlate

- [Orchard](./Orchard.md) — come funziona il protocollo schermato introdotto da NU5
- [Halo](./Halo.md) — il sistema di dimostrazione senza configurazione fidata alla base di Orchard
- [Indirizzi unificati](./Unified_Addresses.md) — approfondimento sull'indirizzamento 316 di ZIP
- [Sapling](./Sapling.md) — il pool schermato precedente, ancora legato alla sua cerimonia
- [NU6](./NU6.md) — il prossimo aggiornamento, basato sul pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — la tecnologia a conoscenza zero sottostante

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Canopy](../zcash-tech/canopy) · Successivo: [NU6](../zcash-tech/nu6)