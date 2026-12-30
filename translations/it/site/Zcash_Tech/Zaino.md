<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Indicizzatore

## In breve

* **Zebra** convalida la chain di Zcash.
* **Zaino** indicizza i dati della chain di Zebra ed espone API rivolte ai client.
* **Zallet** è il componente wallet dello stack Z3. Nella configurazione Z3 predefinita, Zallet comunica direttamente con Zebra e non richiede il servizio autonomo Zaino.
* Il servizio autonomo Zaino è utile quando gli operatori hanno bisogno di un endpoint gRPC compatibile con lightwalletd, di un proxy JSON-RPC o di un’infrastruttura per wallet leggeri, explorer, faucet e servizi simili.
* Zaino ha aggiunto il supporto a Ironwood (NU6.3) nella versione 0.6.0. NU7 non è menzionato nelle note di rilascio, quindi controlla l’ultima release prima di eseguirlo.

## Spiegazione principale

Zaino è un indicizzatore Rust per la blockchain Zcash. Legge i dati della chain da un nodo completo Zebra. Fornisce i dati necessari a wallet, explorer, faucet e altri servizi, senza rendere Zebra responsabile di tutti gli indici rivolti ai client.

### Cosa fa Zaino

Zaino si colloca tra Zebra e il software client. Zebra è il nodo di consenso: scarica, verifica e segue la blockchain Zcash. Zaino usa Zebra come fonte dei dati della chain, quindi prepara viste indicizzate che le applicazioni client possono interrogare in modo efficiente.

Questa separazione mantiene chiari i ruoli:

| Componente | Ruolo |
|:--|:--|
| Zebra | Nodo completo e validatore |
| Zaino | Indicizzatore e servizio API rivolto ai client |
| Zallet | Servizio wallet |
| lightwalletd | Server per wallet leggeri precedente, che Zaino è progettato per sostituire o affiancare |

Zaino fornisce funzionalità per client leggeri, client completi o wallet e block explorer. Consente di accedere alla chain finalizzata, alla migliore chain non finalizzata e ai dati del mempool conservati da Zebra.

### Come si inserisce nello Zcash Stack attuale

Lo stack Z3 attuale è basato su Zebra, Zallet e Zaino, che è facoltativo.

Nella distribuzione Z3 predefinita, Zebra e Zallet vengono eseguiti insieme. Zallet incorpora le librerie dell’indicizzatore di Zaino e si connette al JSON-RPC di Zebra, quindi un operatore che esegue solo uno stack wallet locale non ha bisogno del servizio autonomo Zaino. Vedi [Stack Z3](/zcash-tech/z3-stack) e [Zallet](/zcash-tech/zallet).

Zaino viene aggiunto quando l’operatore vuole servire client esterni. In Z3, viene eseguito dietro il profilo Compose `indexer` e aggiunge:

* un endpoint gRPC compatibile con lightwalletd per i client di wallet leggeri
* un proxy JSON-RPC per explorer, faucet e backend di servizi
* un database dell’indicizzatore separato dallo stato della chain di Zebra

Questo rende Zaino particolarmente rilevante per i backend di wallet, gli operatori di infrastrutture pubbliche, gli explorer, i faucet e gli sviluppatori che testano servizi che necessitano di dati della chain Zcash indicizzati.

### Stato delle release

Il team Zaino pubblica gli annunci delle release su [Forum della comunità Zcash](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Quelli pertinenti agli aggiornamenti di rete:

| Versione | Data | Modifica rilevante |
|---|---|---|
| 0.4.0 | June 18, 2026 | Supporto a NU6.2, annunciato come parità completa con lightwalletd |
| 0.6.0 | July 13, 2026 | Supporto completo a Ironwood (NU6.3), basato su Zebra 6.0.0. Gli operatori dovevano aggiornare prima del blocco 3,428,143 |
| 0.8.0 | August 14, 2026 | Aggiornamento del mempool con misure di mitigazione delle vulnerabilità |

Nessuno degli annunci menziona NU7. Controlla l’ultima release su GitHub prima di eseguire Zaino durante un aggiornamento della rete.
## Zaino e lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) è il server originale per wallet leggeri. Zaino è il percorso successore basato su Rust per questo ruolo. Il suo obiettivo è fornire API compatibili ove possibile, così che wallet e servizi possano migrare senza dover essere riscritti completamente tutti in una volta.

Questo non significa che ogni deployment di lightwalletd sia già passato a Zaino. Gli operatori dovrebbero considerare Zaino parte dello stack attuale basato su Zebra e consultare la documentazione più recente del progetto, le release e i dashboard dei servizi prima di scegliere cosa eseguire.

## Rappresentazione visiva / Analogia

Immaginate la blockchain di Zcash come un enorme archivio di pagine del registro contabile.

Zebra è l'archivista. Riceve ogni nuova pagina, verifica che rispetti le regole e la archivia nel posto giusto.

Zaino è il banco informazioni davanti all'archivio. Legge ciò che Zebra ha archiviato, crea cataloghi per le ricerche rapide e risponde velocemente ai visitatori. Wallet leggeri, explorer e faucet si rivolgono a questo banco con domande come «cosa c'è in questo blocco?» o «quali transazioni sono in attesa nella mempool?». Il banco informazioni non decide mai quali pagine siano autentiche. Questo compito spetta all'archivista.

Zallet, nella configurazione Z3 predefinita, opera nello stesso edificio e si rivolge direttamente all'archivista. Non ha bisogno del banco informazioni.

### Alcuni diagrammi che mostrano come funziona Zaino

#### Architettura interna di Zaino

![Architettura interna di Zaino](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Architettura del servizio live di Zaino

![Architettura del servizio live di Zebra](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Architettura di sistema di Zaino

![Architettura del sistema Zaino](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Approfondimento

### Note per gli operatori

Il percorso di deployment autorevole più semplice è il repository Z3. Z3 include Zaino come servizio opzionale:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Eseguite prima la configurazione standard di Z3 e attendete che Zebra completi la sincronizzazione prima di avviare i servizi dipendenti su mainnet o testnet.

Zaino espone due tipi di servizi di rete. Il servizio gRPC è l'API rivolta ai wallet leggeri. Il servizio JSON-RPC è pensato per loopback o reti private fidate, a meno che un livello esterno non fornisca protezione. Non esponete su Internet un endpoint JSON-RPC non autenticato o non crittografato.

## Errori comuni

**Considerare Zaino un full node.** Zaino non è il validatore. Zebra convalida la chain; Zaino indicizza i dati provenienti da Zebra.

**Supporre che ogni deployment Z3 richieda Zaino standalone.** Nello stack Z3 predefinito, Zallet può raggiungere direttamente Zebra. Avviate Zaino quando vi serve il servizio indicizzatore standalone per client esterni.

**Presentare funzionalità pianificate come già implementate.** Il README di Zaino descrive il supporto gRPC e JSON-RPC come parte del suo ambito. Consultate le note di rilascio e la documentazione aggiornate prima di descrivere una funzionalità come disponibile.

**Esporre JSON-RPC senza le dovute precauzioni.** L'interfaccia JSON-RPC di Zaino è destinata a loopback o reti private fidate, a meno che non sia protetta da un altro livello.
## Pagine correlate

- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes): i server a cui si connettono i wallet leggeri, lightwalletd e Zaino, e come passare dall’uno all’altro.
- [Zinder](/zcash-tech/zinder), un altro indicizzatore Rust, di Zcash Foundation (alpha)
- [Nodo completo Zebra](/zcash-tech/zebra-full-node): la sorgente da cui il nodo Zaino legge i dati della blockchain.
- [Zallet](/zcash-tech/zallet): il wallet full node nello stack Z3.
- [Stack Z3](/zcash-tech/z3-stack): Zebra, Zallet e l’indicizzatore opzionale Zaino inclusi in un unico pacchetto.
- [Benchmark degli indicizzatori: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): un confronto riproducibile tra due indicizzatori per light wallet.
- [Nodi completi](/zcash-tech/full-nodes): una panoramica del software per full node Zcash.
- [Sincronizzazione del wallet Zcash](/zcash-tech/zcash-wallet-syncing): perché i wallet schermati hanno bisogno di un processo di sincronizzazione.

### Risorse

* [Repository GitHub di Zaino](https://github.com/zingolabs/zaino)
* [Rilasci di Zaino](https://github.com/zingolabs/zaino/releases)
* [Documentazione generata da Zaino](https://zingolabs.github.io/zaino/)
* [Repository di distribuzione di Z3](https://github.com/ZcashFoundation/z3)
* [Documentazione di Zebra](https://zebra.zfnd.org/)
* [Discussione sulla sovvenzione e sul progetto Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Ultimo aggiornamento:** novembre 2026