<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Equihash

> Equihash è il rompicapo proof-of-work che Zcash i miner risolvono per produrre blocchi. Zcash lo usa con i parametri n = 200 e k = 9 dal lancio della chain, nell'ottobre 2016.

Cosa imparerai: quale rompicapo risolve davvero un miner di Equihash, perché risolverlo richiede molta memoria mentre verificarlo ne richiede pochissima, dove si trova la soluzione in un blocco, come la difficoltà mantiene l'intervallo tra i blocchi a 25 secondi e come si è concluso il dibattito del 2018 sull'hardware per il mining.

Equihash è un proof of work ad alta intensità di memoria, ideato da Alex Biryukov e Dmitry Khovratovich dell'Università del Lussemburgo e presentato al simposio NDSS nel febbraio 2016. Si basa sul problema del compleanno generalizzato: data una lunga lista di stringhe pseudocasuali, trovare un piccolo gruppo di stringhe il cui XOR sia zero. Gli sviluppatori di Zcash lo hanno aggiunto all'alfa della testnet nell'aprile 2016, sostituendo il proof of work SHA-256d usato da Bitcoin. La [specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf) riassume l'intento: Zcash "tentare di affrontare il problema della centralizzazione del mining usando l'algoritmo proof-of-work ad alta intensità di memoria Equihash".

Perché è importante. Il proof of work rende costoso riscrivere la cronologia di Zcash. Ogni blocco deve contenere una soluzione Equihash valida e i nodi seguono la chain valida con più lavoro accumulato. La scelta del rompicapo determina anche quale hardware può fare mining, ed è per questo che Equihash è stato al centro di uno dei maggiori dibattiti della community.

## In breve

- **Cos'è:** un proof of work ad alta intensità di memoria basato sul problema del compleanno generalizzato ([Biryukov e Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **La versione di Zcash:** n = 200 e k = 9 su Mainnet e Testnet. Una soluzione consiste in 512 posizioni di una lista di 2.097.152 stringhe da 200 bit ciascuna, generate con BLAKE2b a partire dall'header del blocco.
- **Asimmetrico per progetto:** i solver della sfida per miner di Zcash del 2016 avevano bisogno di almeno 144 MiB di RAM per trovare quasi tutte le soluzioni; una singola esecuzione ne trova in media circa 1,88. Un nodo verifica una soluzione ricalcolando appena 512 stringhe.
- **La verifica del blocco:** la soluzione da 1.344 byte viene inserita nell'header del blocco e l'hash SHA-256d dell'intero header deve essere pari o inferiore al target codificato in `nBits`.
- **Difficoltà:** ricalcolata dopo ogni blocco. Da [NU7](./NU7.md) punta a un blocco ogni 25 secondi e calcola la media degli ultimi 102 blocchi.
- **ASIC:** l'hardware per il mining Equihash è arrivato nel 2018. Un panel della community gestito dalla Zcash Foundation ha poi votato contro la priorità alla resistenza agli ASIC e Zcash non ha mai cambiato il proprio proof of work.
- **Prospettive:** [Crosslink](./Crosslink_Protocol.md), una proposta di Shielded Labs, aggiungerebbe la finalità proof-of-stake mantenendo il mining proof-of-work. Non è attiva su Mainnet.

## Analogia visiva

Immagina che ti vengano date circa due milioni di carte, ognuna stampata con uno schema casuale di 200 simboli che dipende dal blocco che vuoi minare. Il tuo compito è trovare 512 carte i cui schemi si annullano completamente quando le sovrapponi. Il metodo pratico consiste nel procedere per round: abbini le carte i cui primi 20 simboli corrispondono, poi abbini quelle coppie sui 20 simboli successivi e così via, per un totale di nove round. Ti serve un tavolo molto grande su cui disporre le carte: quel tavolo è la memoria. Chi verifica la tua risposta non ha bisogno di alcun tavolo: gli consegni i numeri delle 512 carte, ristampa solo quelle e verifica che gli schemi si annullino e che le coppie siano state formate nell'ordine giusto.

## Come fa un miner a trovare una soluzione

Le regole si trovano nelle sezioni 7.7.1 e 5.4.1.11 della [specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf).

1. **Prendi l'header senza la soluzione.** L'input è composto dalla versione del blocco, dall'hash del blocco precedente, dalla root di Merkle, dall'hash dei commitment del blocco, dall'orario, da `nBits` e da un nonce di 32 byte.
2. **Genera la lista.** BLAKE2b, con personalizzazione `ZcashPoW` e i valori di n e k, viene applicato a quell'input insieme a un contatore. Ogni chiamata restituisce 50 byte, cioè due stringhe da 200 bit, quindi 1.048.576 chiamate producono l'intera lista di 2.097.152 stringhe.
3. **Cerca nella lista.** Trova 512 posizioni diverse nella lista le cui stringhe abbiano XOR zero. Equihash aggiunge regole chiamate vincolo sull'algoritmo: all'interno della soluzione, ogni gruppo allineato di 2, 4, 8 e così via, fino a 256 stringhe, deve già avere un XOR che inizia con 20, 40, 60 e così via, fino a 160 bit zero; inoltre, le due metà di ogni gruppo devono essere in un ordine prestabilito. I progettisti hanno aggiunto queste regole per impedire che altri metodi producano a basso costo molte soluzioni aggiuntive dalla stessa lista e per evitare che lo stesso insieme di posizioni venga inviato di nuovo in un ordine diverso.
4. **Codifica la soluzione.** Ogni posizione viene scritta come un numero di 21 bit. 512 per 21 bit fanno 1.344 byte.
5. **Prova il target della difficoltà.** Inserisci la soluzione nell'header e calcola l'hash dell'intero header con SHA-256d. Se il risultato è pari o inferiore al target, il blocco supera la verifica proof-of-work. Altrimenti, cambia il nonce e ricomincia. Ogni esecuzione trova in media circa 1,88 soluzioni valide ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)) e ciascuna viene provata separatamente rispetto al target.

## Dove si trova la soluzione in un blocco

L'header di un blocco Zcash segue la struttura di Bitcoin, con un campo commitment aggiuntivo, un nonce più grande e la soluzione Equihash (specifica del protocollo, sezione 7.6).

| Campo | Byte | Contenuto |
|---|---|---|
| `nVersion` | 4 | Versione del blocco, attualmente 4 |
| `hashPrevBlock` | 32 | Hash SHA-256d dell'header del blocco precedente |
| `hashMerkleRoot` | 32 | Root Merkle delle transazioni del blocco |
| `hashBlockCommitments` | 32 | Da NU5, hash della root della cronologia della chain e della root dei dati di autorizzazione delle transazioni ([ZIP 244](https://zips.z.cash/zip-0244)); gli aggiornamenti precedenti usavano il campo per altre root |
| `nTime` | 4 | Timestamp, in formato Unix |
| `nBits` | 4 | Target in formato compatto, uguale a quello di Bitcoin |
| `nNonce` | 32 | Campo libero che il miner modifica tra un tentativo e l'altro (4 byte in Bitcoin) |
| `solutionSize` | 3 | Sempre 1.344 |
| `solution` | 1.344 | La soluzione Equihash |

Sono 1.487 byte per header. Il campo della dimensione deve usare la codifica più breve possibile. La specifica spiega perché: altrimenti un miner potrebbe provare più codifiche della stessa soluzione rispetto al target anziché una sola.

## Perché risolverlo richiede memoria e verificarlo no

- **Risoluzione.** Il metodo round by round (l'algoritmo di Wagner) mantiene in memoria l'intera lista e le combinazioni che genera, e le ordina a ogni round. Un'[analisi pubblicata da Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) nel novembre 2016 e finanziata dall'azienda Zcash, ha rilevato che i solver presentati alla [sfida open source per miner](https://zodl.com/open-source-miner-winners/) di Zcash avevano bisogno di almeno 144 MiB per trovare quasi tutte le soluzioni in modo efficiente e che una versione limitata a 128 MiB poteva comunque trovarne il 97%.
- **Verifica.** Un nodo ricalcola solo le 512 stringhe indicate nella soluzione e controlla le regole di XOR e di ordinamento. L'articolo Equihash definisce la verifica "istantanea", poiché richiede solo un hash per ogni stringa della soluzione: 512 per Zcash.
- **Più memoria non significa più velocità.** Oltre il minimo, la memoria aggiuntiva aiuta solo un po', soprattutto perché consente a una macchina di eseguire più istanze del solver contemporaneamente (Openwall).
- **Un'euristica, non una prova.** I progettisti di Equihash hanno sostenuto che usare meno memoria richiede molti più calcoli. Una [nota del 2017](https://doi.org/10.1145/3140649.3140652) di Leo Alcock e Ling Ren ha osservato che non è noto alcun limite a questo compromesso, ha affermato che i risultati non rivelano minacce immediate e ha concluso che Equihash va considerato uno schema euristico senza garanzie di sicurezza dimostrate formalmente.

## Difficoltà e tempi dei blocchi

A differenza di Bitcoin, Zcash ricalcola il target, e quindi la difficoltà, dopo ogni blocco. La regola si basa su DigiShield v3/v4, con alcune semplificazioni (specifica del protocollo, sezione 7.7.3):

1. Calcola il target medio degli ultimi 102 blocchi (17 prima di NU7).
2. Misura il tempo impiegato da quei blocchi usando la mediana dei timestamp degli 11 blocchi a ciascuna estremità della finestra, anziché singoli timestamp.
3. Attenua la differenza rispetto al tempo previsto: ne conta solo un quarto.
4. Limita il risultato a un intervallo tra l'84% e il 132% del tempo previsto. Il nuovo target può quindi essere al massimo il 16% inferiore o il 32% superiore al target medio.
5. Moltiplica il target medio per il rapporto tra il tempo misurato e quello previsto, senza mai superare il target più facile consentito dalle regole.

Il tempo previsto tra un blocco e l'altro è cambiato due volte:

| Da | Intervallo previsto | Finestra di media |
|---|---|---|
| Lancio, ottobre 2016 | 150 secondi | 17 blocchi (2.550 secondi) |
| [Blossom](./Blossom.md), blocco 653.600, dicembre 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 secondi | 17 blocchi (1.275 secondi) |
| [NU7](./NU7.md), blocco 3.543.405, novembre 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 secondi | 102 blocchi (2.550 secondi) |

[ZIP 218](https://zips.z.cash/zip-0218) ha aumentato la finestra a 102 blocchi per tornare a rendere più regolare la difficoltà su 2.550 secondi di tempo reale, come al lancio. Fornisce due motivi: non facilitare gli attacchi che manipolano la difficoltà e ridurre le oscillazioni a breve termine dei tempi dei blocchi.

Altre regole importanti per i miner:

- **Timestamp:** l'orario di un blocco deve essere successivo all'orario mediano degli 11 blocchi precedenti e non può discostarsene di oltre 90 minuti. I nodi rifiutano anche i blocchi datati più di due ore avanti rispetto al proprio orologio.
- **Solo Testnet:** un blocco Testnet il cui orario è oltre 450 secondi dopo quello del blocco precedente può essere minato con la difficoltà minima. Mainnet non ha questa regola.
- **La chain migliore:** ogni blocco conta come lavoro in proporzione inversa al suo target e i nodi seguono la chain valida con il lavoro totale maggiore.

## Il mining in pratica

- **Pool** comunicano con i miner usando la versione Zcash del protocollo Stratum, [ZIP 301](https://zips.z.cash/zip-0301). La pool fissa la prima parte del nonce da 32 byte per ogni connessione, così i miner non ripetono il lavoro degli altri, mentre il miner varia la parte rimanente. La pool invia un target con `mining.set_target` e il miner invia ogni soluzione che lo soddisfa con `mining.submit`. Questi invii sono le share che una pool conta quando paga i miner.
- **Hashrate** si misura in soluzioni al secondo (Sol/s) e nei suoi multipli, come kSol/s. Non può essere confrontato con gli hash al secondo usati per le monete SHA-256.
- **Hardware:** le GPU e le CPU possono ancora eseguire solver Equihash, ma competono con gli ASIC Equihash sulla stessa rete. La [Zcash guida al mining](/using-zcash/zcash-mining-guide) tratta di hardware, pool e redditività.

## Gli ASIC e il dibattito del 2018

- **Aprile 2016:** il post della Zcash Company [Perché Equihash?](https://zodl.com/why-equihash/) affermava che riteneva improbabile la comparsa di ASIC convenienti "nel prossimo futuro" e che avrebbe potuto cambiare di nuovo il proof of work se avesse trovato un difetto in Equihash.
- **Novembre 2016:** l'[Openwallanalisi](https://www.openwall.com/articles/Zcash-Equihash-Analysis) osservava che Equihash richiede molta memoria, ma non è sequenziale in termini di memoria, e prevedeva la comparsa di hardware di mining personalizzato "se/quando ci sarà un incentivo percepito sufficiente".
- **Maggio 2018:** Bitmain [ha annunciato](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) l'Antminer Z9 mini, un ASIC per Equihash, la cui spedizione era prevista a giugno. La [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) ha dichiarato che avrebbe studiato la resistenza agli ASIC e preparato un ZIP se lo avesse ritenuto necessario. La Zcash Company [ha detto](https://zodl.com/zcash-company-statement-on-asics/) che non assumeva una posizione tecnica mentre spediva Overwinter e Sapling, ma avrebbe preso in considerazione un aggiornamento che seguisse il processo ZIP.
- **Giugno 2018:** a Zcon0, a Montréal, un panel di governance della community gestito dalla Zcash Foundation ha votato 45 a 19 contro la priorità alla resistenza agli ASIC e 38 a 26 a favore della ricerca di opzioni a lungo termine ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Esito:** nessun cambiamento. L'attuale specifica del protocollo mantiene n = 200 e k = 9. Altre monete che avevano riutilizzato i parametri di Zcash hanno fatto scelte diverse: Bitcoin Gold, per esempio, [ha annunciato nel giugno 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) che sarebbe passata a Equihash con n = 144 e k = 5.

## Equihash e il futuro di Zcash

- **NU7 ha lasciato invariato il rompicapo.** Per i miner ha cambiato l'intervallo tra i blocchi, la finestra di media, il sussidio per blocco e il modo in cui vengono suddivise le commissioni. I parametri di Equihash sono rimasti gli stessi.
- **Crosslink mantiene il mining.** Le FAQ [Crosslink di Shielded Labs](https://shieldedlabs.net/crosslink-faq/) affermano che Zcash "rimane una blockchain Proof-of-Work" in base al suo progetto: i miner continuano a produrre blocchi e i finalizer supportati da ZEC in staking aggiungono accanto a essi un livello di finalità. Crosslink è ancora una proposta. Servirebbero un ZIP e un forte sostegno della community e dei coinholder prima che possa entrare a far parte di un aggiornamento di rete.

## Errori comuni

- **"Equihash è una funzione hash."** È un rompicapo proof-of-work. Usa BLAKE2b per costruire la lista e la verifica finale della difficoltà usa SHA-256d.
- **"Equihash non può essere minato con gli ASIC."** Può esserlo. Dal 2018 sono in vendita ASIC Equihash.
- **"Più RAM significa più hashrate."** Solo fino alla quantità necessaria al solver. Dopo di che, la memoria aggiuntiva serve soprattutto a eseguire più istanze del solver.
- **"Sol/s è uguale a H/s."** No. Sol/s conta le soluzioni Equihash e una singola esecuzione del solver ne trova circa due.
- **"NU7 ha cambiato l'algoritmo di mining."** No. La modifica della difficoltà ha ridotto il lavoro per blocco per arrivare a blocchi da 25 secondi, ma i miner risolvono lo stesso rompicapo.
- **"Crosslink sostituirà i miner."** Non secondo i suoi progettisti. Aggiunge la finalità sopra il proof of work.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Proof of work (PoW) | Un rompicapo costoso da risolvere e facile da verificare, usato per decidere chi aggiunge il blocco successivo |
| Equihash | Il proof of work ad alta intensità di memoria usato da Zcash, con n = 200 e k = 9 |
| Problema del compleanno generalizzato | Trovare diverse stringhe in una lista il cui XOR sia zero; il problema matematico su cui si basa Equihash |
| Algoritmo di Wagner | Il metodo round by round per risolvere il problema del compleanno generalizzato |
| Vincolo sull'algoritmo | Regole Equihash aggiuntive che accettano solo soluzioni strutturate come quelle prodotte dal metodo round by round |
| Nonce | Un campo dell'header di 32 byte che il miner modifica tra un tentativo e l'altro |
| Target | Il numero che l'hash dell'header non deve superare; un target più basso significa una difficoltà maggiore |
| `nBits` | La codifica compatta del target memorizzata in ogni header di blocco |
| Intervallo previsto tra i blocchi | Il tempo medio tra i blocchi a cui punta la difficoltà: 25 secondi da NU7 |
| Sol/s | Soluzioni al secondo, unità di misura dell'hashrate Equihash |
| Stratum | Il protocollo usato da pool e miner per condividere il lavoro ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Un chip progettato per un singolo compito, qui per risolvere Equihash |

## Domande frequenti

**Zcash ha mai cambiato il proprio proof of work?** No. I parametri sono n = 200 e k = 9 dal lancio. Blossom e NU7 hanno cambiato la frequenza dei blocchi, non il rompicapo.

**Perché l'header di un blocco Zcash è molto più grande di quello di Bitcoin?** Soprattutto per la soluzione Equihash da 1.344 byte e per il nonce da 32 byte anziché 4.

**Perché a volte si trovano blocchi Testnet con quasi nessun lavoro?** Testnet accetta un blocco a difficoltà minima quando il suo orario è oltre 450 secondi dopo quello del blocco precedente. Mainnet non lo fa.

**Posso fare mining di Zcash con una scheda grafica?** Puoi eseguire un solver GPU, ma competi con gli ASIC sulla stessa rete. Leggi la [Zcash guida al mining](/using-zcash/zcash-mining-guide) e verifica prima la redditività.

**Equihash influisce sulla mia privacy?** No. Il proof of work protegge la produzione dei blocchi. Ciò che una transazione rivela dipende dalle pool schermate e dai tipi di indirizzo che usa; vedi [Chi può vedere il tuo pagamento in Zcash?](/start-here/who-can-see-your-zcash-payment). (Zcash payment)

## Verifica la tua comprensione

1. Quante posizioni della lista contiene una soluzione Zcash Equihash e perché occupa 1.344 byte?
2. Quali due verifiche deve superare il proof of work di un blocco?
3. Perché NU7 ha aumentato la finestra di media da 17 a 102 blocchi?
4. Che decisione ha preso il panel della community nel giugno 2018 sulla resistenza agli ASIC?

Risposte: (1) 512 posizioni da 21 bit ciascuna, e 512 × 21 bit = 1.344 byte; (2) la soluzione deve essere una soluzione Equihash valida e l'hash SHA-256d dell'intero header deve essere pari o inferiore al target; (3) per attenuare le variazioni della difficoltà su 2.550 secondi di tempo reale con un intervallo di 25 secondi, così che manipolare la difficoltà non diventi più facile e i tempi dei blocchi oscillino meno; (4) ha votato 45 a 19 contro la priorità alla resistenza agli ASIC e Zcash ha mantenuto Equihash.

### Risorse

[Equihash: Proof-of-work asimmetrico basato sul problema del compleanno generalizzato (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), versione completa nell'[archivio ePrint di crittologia](https://eprint.iacr.org/2015/946)

[Zcash Specifica del protocollo, sezioni 7.6 e 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: protocollo Stratum Zcash](https://zips.z.cash/zip-0301)

[ZIP 208: intervallo più breve tra i blocchi](https://zips.z.cash/zip-0208)

[ZIP 218: intervallo di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)

[Nuova versione alpha: Equihash e ricompensa per i fondatori (aprile 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Perché Equihash? (aprile 2016)](https://zodl.com/why-equihash/)

[Un'analisi dell'uso di Zcash dello schema proof-of-work Equihash (Openwall, novembre 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Annuncio dei vincitori della sfida open source per miner (dicembre 2016)](https://zodl.com/open-source-miner-winners/)

[Una nota sulla sicurezza di Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain: il nuovo ASIC per criptovalute può fare mining di Zcash (CoinDesk, maggio 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Il ruolo di Zcash Foundation nel dibattito sulla resistenza agli ASIC di Zcash (maggio 2018, archiviato)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash: dichiarazione aziendale sugli ASIC (maggio 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash vota contro la resistenza agli ASIC, una vittoria per i grandi miner (CoinDesk, giugno 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink FAQ (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Pagine correlate

| Pagina | Perché è correlata |
|---|---|
| [Zcash guida al mining](/using-zcash/zcash-mining-guide) | come indirizzare l'hardware per il mining verso una pool |
| [Zcash pool di mining](/using-zcash/zcash-mining-pools) | pool che accettano miner Equihash |
| [NU7](./NU7.md) | l'aggiornamento che ha portato i blocchi a 25 secondi |
| [Blossom](./Blossom.md) | l'aggiornamento che ha portato i blocchi da 150 a 75 secondi |
| [Cosa cambia davvero con i blocchi da 25 secondi](/research/what-25-second-blocks-actually-change) | la finestra di difficoltà e i blocchi obsoleti dopo NU7 |
| [Crosslink protocollo](./Crosslink_Protocol.md) | il livello di finalità proposto che si affiancherebbe al proof of work |
| [Funzioni hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 e le altre funzioni hash alla base di Zcash |
