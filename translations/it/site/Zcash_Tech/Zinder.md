# Indexer Zinder

Zinder è un indexer di Zcash che puoi ospitare autonomamente, scritto in Rust e pubblicato dalla Zcash Foundation. Legge la chain una sola volta da un full node (nodo completo) Zebra o Zakura, ne memorizza una vista coerente e la fornisce contemporaneamente a più portafogli, applicazioni ed explorer. I portafogli leggeri esistenti possono accedervi tramite un adapter compatibile con lightwalletd. Il 1° dicembre 2026, la Zcash Foundation ha attivato endpoint pubblici per Mainnet e Testnet, così portafogli e applicazioni possono collegarsi a Zinder senza doverlo ospitare autonomamente.

> **Zinder è in fase alpha.** Il suo README avverte che l'API nativa, l'interfaccia di compatibilità con lightwalletd, i formati di archiviazione e l'architettura di distribuzione cambieranno, e che una release con tag non garantisce stabilità. Fissa le versioni esatte e aspettati aggiornamenti che richiedano modifiche.

## In breve

* **Zebra** o **Zakura** convalida la chain. **Zinder** indicizza i dati del nodo e li fornisce ai client.
* Puoi accedervi in due modi: tramite l'API gRPC `WalletQuery` nativa di Zinder oppure tramite un adapter separato che usa il protocollo `CompactTxStreamer` di lightwalletd. I portafogli sviluppati per lightwalletd possono quindi collegarvisi senza modifiche al codice.
* Ogni lettura fa riferimento a un unico stato della chain (un'"epoca"), così un batch di sincronizzazione non mescola mai dati provenienti da due estremità concorrenti della chain. Le chiavi e la scansione delle transazioni schermate restano nel portafoglio.
* È progettato per un operatore che gestisce un nodo e serve molti utenti. Proteggi gli endpoint pubblici con TLS, autenticazione e limiti di frequenza gestiti da te. La Foundation gestisce anche endpoint TLS pubblici sia per il protocollo lightwalletd sia per l'API nativa.
* Le release si susseguono rapidamente (dalla 0.7.0 alla 0.12.0 tra il 10 e il 14 novembre 2026) e diverse hanno introdotto modifiche incompatibili. Leggi il changelog prima di ogni aggiornamento.
* Nei benchmark della Foundation su Mainnet, Zinder ha gestito circa 8 volte il volume di ripristini simultanei di lightwalletd in Go e ha costruito il proprio indice in 42 minuti (circa 6 volte più velocemente di lightwalletd in Go).

## Il ruolo di Zinder

I portafogli leggeri non comunicano mai direttamente con un full node. Chiedono a un indexer blocchi compatti, stati degli alberi e dati delle transazioni (vedi [Nodi per portafogli leggeri](/zcash-tech/lightwallet-nodes)). L'ecosistema di Zcash dispone ora di diversi indexer in grado di farlo:

| Indexer | Linguaggio | Responsabile | Comunica con | Note |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / comunità di Zcash | Zebra o zcashd | Il server originale per portafogli leggeri |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra o zcashd | Profilo indexer opzionale nello stack Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Nodo Zakura integrato | Vedi il [benchmark tra Zaino e Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 o Zakura 1.9.0 (nodo di archivio) | Alpha. API nativa, adapter lightwalletd e letture opzionali per gli explorer. Endpoint pubblici attivi. |

La documentazione di Zinder spiega chiaramente quando conviene usarlo: è particolarmente adatto se l'accesso alla chain deve durare più a lungo del processo di un singolo portafoglio, servire più utenti indipendenti o restare separato dal codice di qualsiasi portafoglio. Per un singolo portafoglio strettamente integrato, un indexer incorporato può essere più semplice; un'applicazione che richiede solo dati già disponibili nel nodo può usare direttamente l'RPC di Zebra.

## Come è costruito

Zinder è organizzato in un nucleo e una serie di plugin. Il nucleo legge la chain una sola volta da un nodo, costruisce l'indice canonico e lo mantiene corretto all'arrivo di nuovi blocchi, anche in caso di riorganizzazioni. Ogni componente che comunica con un portafoglio, un explorer o un'altra applicazione è un plugin che legge lo stesso indice: il plugin lightwalletd usa `CompactTxStreamer`, l'API `WalletQuery` nativa offre funzioni più avanzate e i plugin opzionali per explorer / CipherScan forniscono ulteriori interfacce. Un numero qualsiasi di plugin può condividere lo stesso indice.

Zinder suddivide il lavoro in processi separati, ciascuno con un compito:

| Processo | Ruolo |
|:--|:--|
| `zinder-ingest` | L'unico processo che scrive nell'archivio canonico della chain (RocksDB). Segue il nodo, gestisce le riorganizzazioni e mantiene aggiornato lo stato della mempool |
| `zinder-projector` | L'unico processo che scrive nell'archivio dei portafogli. Costruisce e aggiorna la vista della chain destinata ai portafogli |
| `zinder-query` | Fornisce l'API gRPC `WalletQuery` nativa |
| `zinder-compat-lightwalletd` | Fornisce l'API `CompactTxStreamer` di lightwalletd usando gli stessi dati |

Un componente opzionale per gli explorer (`zinder-explorer` con `ExplorerQuery`) fornisce riepiloghi dei blocchi, dettagli delle transazioni, viste della mempool e ricerca. Un adapter opzionale fornisce l'API REST e WebSocket dell'explorer CipherScan. Nessuno dei due è incluso nelle immagini di release.

Ogni processo espone `/healthz`, `/readyz` e `/metrics`. I processi di lettura segnalano di essere pronti solo quando le loro copie dell'archivio della chain e dell'archivio dei portafogli fanno riferimento esattamente allo stesso stato della chain.

I portafogli nel browser possono collegarsi direttamente: ogni API gRPC accetta gRPC-Web per impostazione predefinita e serve i browser una volta configurato `cors_origins`. L'indexer continua a rispondere alle query sui dati memorizzati quando un nodo non è disponibile e supporta il passaggio a nodi certificati alternativi per l'acquisizione e la trasmissione. Dopo la costruzione iniziale usando un nodo di archivio, può seguire un nodo potato; un archivio costruito conservando tutti i blocchi continua a fornire l'intera cronologia.

## Modi per collegarsi

### Endpoint pubblici della Foundation

La Zcash Foundation gestisce endpoint TLS pubblici che puoi usare senza distribuire nulla:

| Cosa stai sviluppando | Mainnet | Testnet |
|:--|:--|:--|
| Un portafoglio che usa lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Un'applicazione che usa l'API nativa di Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Se il tuo portafoglio ti permette di scegliere un server, inserisci l'URL lightwalletd e usalo come al solito.

* **I portafogli leggeri esistenti** mantengono l'integrazione con lightwalletd e la indirizzano a `zinder-compat-lightwalletd`. La documentazione di Zinder distingue la compatibilità del protocollo dal supporto: un portafoglio specifico è considerato supportato solo dopo che la sua release corrente ha superato la certificazione completa. La release 0.10.0 ha corretto il campo della versione del protocollo `GetLightdInfo`, consentendo a Zingo di sincronizzarsi.
* **I client nativi** chiamano `zinder-query` per letture riferite a uno stato preciso, blocchi compatti, flussi di eventi della chain e della mempool e risultati della trasmissione con motivi di rifiuto tipizzati.
* **Le applicazioni Rust** usano il crate `zinder-client`, un SDK progettato per collegarsi da remoto a `zinder-query` senza includere lo stack di archiviazione.
* **Gli explorer e i backend** combinano le letture per i portafogli con il componente opzionale `ExplorerQuery`.

## Come eseguirlo

La guida rapida del progetto avvia un nodo con lo [stack Z3](/zcash-tech/z3-stack) e poi Zinder con Docker Compose dalla copia locale di Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Accanto si trovano i file di ambiente per Mainnet e per un nodo Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`). Dalla versione 0.11.0, il file Compose non presuppone più l'uso di Z3: il file di ambiente deve indicare la rete del nodo, il volume dei cookie e l'indirizzo RPC.

Porte host predefinite (per Testnet aggiungi 10000):

| Servizio | Mainnet | Testnet |
|:--|:--|:--|
| gRPC `WalletQuery` nativo | 9102 | 19102 |
| gRPC compatibile con lightwalletd | 9067 | 19067 |
| Stato di disponibilità: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Entrambe le porte per i portafogli sono associate all'interfaccia locale. Verificale con:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Altri modi per distribuirlo:

* **Immagini di release** su `ghcr.io/zcashfoundation/`: i quattro processi, più `zinder-wallet-serving` (ingest, projector e query nativa in un solo container per gli host che possono collegare un volume a un solo container; senza adapter lightwalletd) e `zinder-canonical-runtime` (solo ingest).
* **Binari Linux** per x86-64 (richiedono una CPU x86-64-v3) e AArch64, con glibc 2.34 o successiva. Debian 12 è la piattaforma di riferimento certificata. Ogni release include un SBOM e una provenienza SLSA firmata.

### Requisiti del nodo

* Un **nodo di archivio**. Dalla versione 0.11.0, `zinder-ingest` rifiuta di avviarsi con un nodo potato. Dopo la costruzione iniziale, Zinder può seguire un nodo potato; solo un archivio costruito conservando tutti i blocchi può fornire il contenuto delle transazioni che il nodo ha successivamente eliminato.
* Zebra **7.1.0** o Zakura **1.9.0**. Sono le due versioni dei nodi certificate per le release.
* Per l'immagine `zinder-wallet-serving`, l'**endpoint gRPC per l'indexer** del nodo (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` di Zebra, porta 8155 su Mainnet). Un indexer Zakura su un indirizzo non locale richiede TLS reciproco, supportato da Zinder dalla versione 0.11.0.
* Il passaggio a un nodo alternativo è supportato: l'indexer continua a rispondere alle query sui dati memorizzati quando un nodo non è disponibile e può passare a nodi certificati alternativi per l'acquisizione e la trasmissione.

### Risorse necessarie per Mainnet

Dal manuale operativo per il servizio ai portafogli:

* Almeno **8 GB di memoria**. Picchi misurati: circa 2,6 GiB per ingest, circa 2,7 GiB per projector durante la costruzione e fino a circa 1,4 GiB per query.
* Tieni circa **130 GB liberi** sul volume durante la costruzione dell'archivio dei portafogli di Mainnet.
* Una costruzione misurata su Mainnet a partire dal blocco genesis ha richiesto circa **quattro ore** per l'archivio della chain (con uno spazio temporaneo vicino a 310 GB) e **più di due ore** per l'archivio dei portafogli. I limiti di tempo forniti per la costruzione sono adeguati solo a Testnet: portali ad almeno 24 h e 12 h per Mainnet, altrimenti la costruzione si riavvia senza mai terminare. Benchmark successivi della Foundation hanno misurato 42 minuti per ottenere un indice completo pronto a servire le richieste.

## Note di release da conoscere

| Versione | Data | Cambiamenti per gli operatori |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | La finestra predefinita per le riorganizzazioni è stata aumentata a 1000 blocchi, la profondità a cui Zebra 7 e Zakura considerano definitivi i blocchi. Modifica irreversibile: le release precedenti non possono aprire gli archivi con la finestra aumentata |
| 0.9.0 | 2026-11-12 | Nuove immagini `zinder-wallet-serving` e `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Prima release che decodifica i blocchi NU7.** La versione 0.9.0 e le precedenti si fermano al primo blocco NU7. Revisione 8 del protocollo nativo: aggiorna ingest e query insieme, e con loro i client nativi |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 certificato insieme a Zebra 7.0.0; TLS reciproco verso l'indexer del nodo; rifiuto dei nodi potati. La versione 0.11.0 è stata distribuita solo come crate, quindi distribuisci la 0.11.1 |
| 0.12.0 | 2026-11-14 | Correzioni dello stato di disponibilità e dell'arresto; riproduzione dei dati dell'explorer più veloce e sospesa quando lo spazio su disco scarseggia |

Le release successive, intorno al lancio su Mainnet del 1° dicembre 2026, hanno aggiunto il monitoraggio della disponibilità degli endpoint pubblici, il passaggio a nodi alternativi, il supporto per browser e gRPC-Web e le prestazioni misurate. Leggi sempre il changelog prima di aggiornare.

## Errori comuni

**Considerarlo software pronto per la produzione.** Il progetto si definisce alpha. Secondo la sua stessa documentazione, una distribuzione Compose locale funzionante "non costituisce di per sé una certificazione per la produzione".

**Collegarlo a un nodo potato.** Ingest termina all'avvio. Per la costruzione iniziale usa un nodo di archivio Zebra o Zakura.

**Esporre direttamente le porte gRPC.** Entrambe le porte per i portafogli sono associate all'interfaccia locale per un motivo. Prima di aprirle a Internet, configura TLS, autenticazione, limiti di frequenza e quote in un proxy che controlli. Preferisci gli endpoint pubblici della Foundation se soddisfano le tue esigenze.

**Aggiornare un processo alla volta.** Diverse release modificano la revisione del protocollo nativo o il formato degli archivi. Aggiorna insieme i servizi Zinder e, durante lo stesso passaggio, anche i client nativi.

**Presumere che un portafoglio sia supportato perché lo è il protocollo.** L'adapter lightwalletd usa il protocollo, ma Zinder dichiara il supporto per un portafoglio specifico solo dopo che la sua release corrente è stata certificata completamente.

## Pagine correlate

* [Nodi per portafogli leggeri](/zcash-tech/lightwallet-nodes) — cosa fa un server per portafogli leggeri e cosa può vedere
* [Zaino](/zcash-tech/zaino) — l'indexer Rust di Zingo Labs
* [Benchmark degli indexer: Zaino e Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Stack Z3](/zcash-tech/z3-stack) — Zebra + Zallet, la configurazione del nodo usata dalla guida rapida di Zinder
* [Full node Zebra](/zcash-tech/zebra-full-node) e [Nodo Zakura](/zcash-tech/zakura-node) — i due nodi certificati da Zinder

## Dove puoi saperne di più?

* [Repository di Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* [Release di Zinder](https://github.com/ZcashFoundation/zinder/releases) e [changelog](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Come funziona Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Distribuire Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) e [distribuirlo su una VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Annuncio della Foundation (1° dicembre 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Risultati pubblici dei test delle prestazioni](https://perf.zinder.zfnd.org/)

**Ultimo aggiornamento:** dicembre 2026
