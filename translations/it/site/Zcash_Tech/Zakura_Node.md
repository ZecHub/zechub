<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura è un’implementazione di nodo completo gratuita e open source per Zcash, progettata per scalare. Derivata da [Zebra](/zcash-tech/zebra-full-node) e sviluppata grazie alla collaborazione tra **Valar Group** e **Progetto Tachyon**, Zakura offre una sincronizzazione notevolmente più veloce, la potatura nativa dei blocchi e un livello di compatibilità per gli strumenti legacy di `zcashd`. La versione 1.0.0 è stata rilasciata il 15 luglio 2026. Da allora le versioni si sono susseguite rapidamente: la 1.7.0 (22 ottobre 2026) ha attivato NU7 su Mainnet, e a novembre è seguita la serie 1.8.

---

## In breve

- Zakura è un nodo completo Zcash scritto in Rust, derivato da Zebra e compatibile con esso a livello di consenso.
- NU7 è stato attivato il 6 novembre 2026. I nodi Mainnet dovevano utilizzare Zakura 1.7.0 o versioni successive, oppure Zebra 7.0.0 o versioni successive.
- La potatura nativa dei blocchi e gli snapshot pubblicati riducono l’uso del disco e i tempi di sincronizzazione, secondo le stime del progetto.
- Una modalità di compatibilità opzionale riproduce l’interfaccia RPC legacy di zcashd.
- Il trasporto P2P sperimentale è disattivato per impostazione predefinita e non è ancora stato reso sicuro per l’uso in produzione.

---

## Che cos’è Zakura?

Zakura è un nodo completo Zcash progettato da zero per essere pronto all’uso in produzione e scalabile. Pur essendo compatibile con Zebra a livello di consenso — ovvero convalidando e seguendo le stesse regole del protocollo Zcash — Zakura introduce importanti miglioramenti ingegneristici volti ad abbassare la soglia di accesso all’esecuzione di un nodo completo Zcash.

Il progetto è un’iniziativa congiunta di **Progetto Tachyon** (guidato da Sean Bowe, uno dei primi ingegneri crittografici di Zcash) e **Valar Group** (guidato da Dev Ojha). Insieme si concentrano sui miglioramenti di nuova generazione del protocollo Zcash, e Zakura funge da nodo di riferimento per questo lavoro.

---

## Funzionalità principali

### Sincronizzazione della blockchain 5× più veloce

Zakura raggiunge una sincronizzazione della blockchain circa 5× più veloce rispetto a Zebra. Questo rende molto più pratico per gli operatori avviare rapidamente un nodo o ripristinarlo dopo un’interruzione.

### Snapshot Bootstrapping

Zakura pubblica snapshot precompilati della blockchain che riducono i tempi di sincronizzazione iniziale. I tempi indicati di seguito sono quelli stimati dal progetto:

| Metodo Bootstrap | Tempo |
|-----------------|------|
| Snapshot d’archivio | ~37 minuti |
| Snapshot potato | **Meno di 2 minuti** |
| Zebra (sincronizzazione completa) | ~20 ore |

Gli snapshot potati occupano circa **11 GB**, consentendo l’avvio di un nodo **680× più veloce** rispetto alla sincronizzazione a partire dal blocco genesi.

### Potatura nativa dei blocchi

Zakura supporta la potatura dei blocchi configurabile, consentendo agli operatori dei nodi di definire quanta cronologia della blockchain conservare. In questo modo è pratico eseguire un nodo completo su hardware con spazio di archiviazione limitato: una soluzione utile per validatori, sviluppatori e fornitori di infrastruttura che non hanno bisogno dell’intera cronologia della blockchain.

### Modalità di compatibilità RPC zcashd

Zakura include una modalità di compatibilità che riproduce l’interfaccia JSON-RPC legacy di `zcashd`. I wallet, gli exchange e le integrazioni esistenti che si basano sulle RPC di `zcashd` possono passare a Zakura senza modificare il codice.

### Livello di trasporto P2P sperimentale

Zakura include un livello di trasporto peer-to-peer di nuova generazione, attualmente **disattivato per impostazione predefinita**. Se attivato, mira a ottenere:

- Propagazione dei blocchi sulla rete con una latenza massima inferiore a 500 ms
- Aggregazione del mempool per un inoltro delle transazioni più efficiente

Il README avverte che questo livello presenta rischi noti di denial-of-service e non è ancora stato reso sicuro per l’uso in produzione. Nella versione 1.7.0 è passato a un trasporto QUIC di proprietà di Zakura (`zakura-quic`), mentre le versioni precedenti vi si connettono solo tramite il protocollo legacy Zcash.

Questo livello rappresenta un’anteprima dei futuri miglioramenti a livello di rete di Zcash, in fase di sviluppo nell’ambito di Progetto Tachyon.

### NU7 e Ironwood

Zakura è compatibile con Ironwood (NU6.3), attivato su mainnet il 28 luglio 2026. La versione 1.7.0, rilasciata il 22 ottobre 2026, attiva NU7 su mainnet al blocco 3,543,405. Secondo le note di rilascio, le versioni precedenti si arrestano intenzionalmente prima di NU7, e i sidecar di compatibilità con zcashd precedenti smettono di seguire la blockchain quando si attiva NU7. Il blocco che segna la fine del supporto su Mainnet per la linea di versioni precedente è il 3,640,098, previsto per il 4 dicembre 2026 (UTC).

#### Aggiornamento alla versione 1.7.0

Le note di rilascio elencano le modifiche che possono impedire l’avvio di un nodo. Consultarle prima di eseguire l’aggiornamento:

- `nat_traversal = true` e `qlog_dir` in `[network.zakura]` ora causano un errore all’avvio. Impostare `nat_traversal` su false oppure rimuoverlo.
- `tracing.endpoint_addr` è stato rimosso. Impostare `tracing.filter` prima dell’avvio.
- Le durate in settimane, mesi o anni vengono rifiutate. Esprimerle in giorni o unità più piccole.
- Gli array TOML usati come sezioni di configurazione, come `rpc = []`, vengono rifiutati.
- Le destinazioni dei log cambiano da `iroh` a `zakura_quic`, quindi aggiornare i filtri di tracing.
- I database potati non conservano più gli indici degli indirizzi trasparenti e degli spender. Le query sul saldo degli indirizzi, sugli UTXO e sulla cronologia restituiscono quindi un errore esplicito di dato non disponibile. L’aggiornamento del database avviene sul posto, e i binari precedenti non possono aprire lo stato aggiornato.

Fonte: [Note di rilascio di Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---
## Zakura Common: crittografia più veloce per i wallet

Nell’agosto 2026 il team Zakura ha rilasciato Zakura Common, una serie di fork accelerati delle librerie crittografiche su cui fanno affidamento i wallet e i nodi Zcash. Zakura è passato al nuovo stack nella versione 1.3.0, e Vizor Wallet è tra i primi wallet a integrarlo.

![Pagamento privato in Zcash: verifica zk-SNARK da 4 a 8 volte più veloce, creazione delle transazioni da oltre 3 secondi a meno di 200 ms, generazione delle prove oltre 14 volte più veloce su dispositivi mobili, hashing 21 volte più veloce, decifratura di prova 1,5 volte più veloce e librerie open source che non richiedono aggiornamenti del protocollo](/content-images/zakuracommonspeedups.webp)

Secondo i benchmark realizzati da Zakura:

| Operazione | Accelerazione |
|--|--|
| Prodi generazione su dispositivi mobili | oltre 14× (desktop: oltre 5×) |
| Hashing Sinsemilla | oltre 21× |
| Verifica di zk-SNARK | 4–8× |
| Decifratura di prova | oltre 1.5× |

Per gli utenti, il cambiamento più evidente riguarda i tempi di attesa. In passato un wallet impiegava più di tre secondi per creare una transazione privata. Con Zakura Common, in molti casi il tempo può scendere sotto i 200 ms. È il tempo che il dispositivo impiega a preparare la transazione, non quello necessario alla rete per confermarla.


---

## Come Zakura si relaziona agli altri nodi Zcash

Il confronto seguente si basa sulla descrizione dei nodi fornita dal progetto Zakura.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Linguaggio | C++ (fork di Bitcoin) | Rust | Rust (fork di Zebra) |
| Stato | Deprecato | Attivo | Attivo (v1.0.0 luglio 2026; v1.8.8 novembre 2026) |
| Velocità di sincronizzazione | Baselinea | Riferimento | Quasi 5× più veloce (dato del progetto) |
| Potatura dei blocchi | No | No | Sì |
| Bootstrap in un solo Snappassaggio | No | No | Sì (meno di 2 min) |
| P2P sperimentale | No | No | Sì (facoltativo) |

---

## Per iniziare

Le opzioni di download, gli snapshot e la documentazione sulla configurazione sono disponibili qui:

- **Guida al download e alla configurazione:** [zakura.com/download](https://zakura.com/download/)
- **Snapshot della chain:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Codice sorgente:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Note di rilascio:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Servire i wallet leggeri

Zakura non è un server per wallet leggeri. Non implementa `CompactTxStreamer`, il protocollo gRPC usato dai wallet leggeri come Zodl (in precedenza Zashi), quindi un wallet non può connettersi direttamente a `zakurad`. Per servire i wallet leggeri, esegui uno di questi davanti a esso:

- [Zaino](/zcash-tech/zaino) (preferito)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), l’indicizzatore e server per wallet leggeri di Zcash Labs, che legge la chain da un nodo Zakura, integrato nel proprio processo oppure remoto tramite JSON-RPC

L’interfaccia gRPC dell’indicizzatore di Zakura (`indexer_listen_addr` nella sezione `[rpc]`, disattivata per impostazione predefinita) è un’interfaccia distinta: offre flussi di blocchi, mempool e punta della chain per software attendibile che esegui autonomamente, non il protocollo per wallet leggeri. Il testo in chiaro è consentito solo su loopback; per qualsiasi altro indirizzo è richiesto TLS reciproco ([riferimento alla configurazione](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Prima di eseguirlo

Alcuni aspetti delle note di rilascio della versione 1.8 possono cogliere di sorpresa gli operatori:

- **Le release scadono.** Ogni release di Zakura ha un’altezza di fine supporto e un nodo Mainnet che la esegue si arresta a quel blocco. Le release 1.8.x sono «Supportate su Mainnet fino al blocco 3,643,309, circa il 3 dicembre 2026», con avvisi di aggiornamento circa tre giorni prima ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Controlla la release più recente prima di quella data e non fissare una vecchia versione negli script o nei modelli di distribuzione senza prevedere come aggiornarla.
- **Requisito CPU x86-64 dalla versione 1.8.0.** I binari delle release e le immagini Docker usano le istruzioni BMI2/ADX, il che richiede un processore Intel Broadwell, AMD Zen o più recente. Su una CPU più vecchia, `zakurad` si chiude all’avvio con un errore che indica le estensioni mancanti. Per eseguirlo su quelle macchine, compila dai sorgenti con `--features portable` ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Vecchie configurazioni generate e P2P nativo.** `zakurad generate` scriveva `peer_memory_budget_bytes = 8589934592` (8 GiB). Dalla versione 1.8.3 questo consente circa la metà delle connessioni P2P native, mentre 4 GiB o meno non permettono di avviare un nodo che usa il P2P nativo. Aumenta `[network.zakura] peer_memory_budget_bytes` ad almeno 15 GiB, oppure elimina la riga per usare il nuovo valore predefinito di 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Gli strumenti per lo stato sono stati spostati in `zakurad`.** Dalla versione 1.8.3 i binari autonomi `zakura-prune-state` e `zakura-rollback-state` non vengono più distribuiti, neanche in Docker. Usa invece `zakurad prune-state` e `zakurad rollback-state`. Accettano gli stessi argomenti, ma caricano `zakura.toml`, quindi passa `--cache-dir` per indicare una directory di stato specifica.

---
## Pagine correlate

- [Nodo completo Zebra](Zebra_Full_Node.md) — il nodo completo upstream Zcash da cui è stato creato un fork
- [Indicizzatore Zaino](Zaino.md) — un indicizzatore basato su Rust che legge i dati della chain da un validatore Zebra
- [Nodi completi](/zcash-tech/full-nodes) — panoramica delle opzioni per i nodi completi Zcash
- [Nodi lightwallet](Lightwallet_Nodes.md) — alternative per client leggeri

## Risorse

- [Presentazione di Zakura — annuncio](https://zakura.com/announcements/introducing-zakura/)
- [Zakura su GitHub](https://github.com/zakura-core/zakura)
- [Sito web di Zakura](https://zakura.com/)
- [Zakura su X/Twitter](https://x.com/ZakuraZcash)
- [Progetto Tachyon](https://electriccoin.co/blog/)
- [Annuncio di Zakura Common](https://zakura.com/announcements/zakura-common/)