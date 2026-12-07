<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nodi completi

Un nodo completo conserva una copia integrale della blockchain Zcash e verifica ogni nuovo blocco e transazione rispetto alle regole di consenso. Eseguire un nodo proprio significa verificare personalmente la chain invece di fidarsi del server di qualcun altro.

## In breve

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Quale usare:** installa Zebra (`zebrad`) oggi. zcashd non c'è più: il blocco automatico di fine supporto è scattato il 18 luglio 2026 all'altezza di blocco 3417100 e quei nodi non si avviano più. Ora il nodo e il wallet sono programmi separati e Zallet si connette a un nodo e gestisce le chiavi.

## Sincronizzazione e requisiti

| | Zebra | Zakura |
|---|---|---|
| **Ultima versione** | 7.0.0 (30 ott 2026) | 1.8.3 (5 nov 2026) |
| **Sincronizzazione iniziale** | Dal genesis, circa 20 ore secondo il confronto dello stesso Zakura | Circa 5x più veloce, secondo Zakura |
| **Avvio rapido** | Nessuno | Snapshot della chain: archivio in circa 37 minuti, snapshot con pruning in meno di 2 minuti |
| **Disco (mainnet)** | Circa 300 GB e in crescita | Circa 11 GB con uno snapshot con pruning |
| **Hardware** | Consigliati 4 core e 16 GB di RAM (minimo 2 core, 4 GB) | Vedi [Scarica la guida](https://zakura.com/download/) |
| **Porte** | 8233 mainnet, 18233 testnet | Stesse porte di protocollo |
| **Altro** | [Nodo completo Zebra](/zcash-tech/zebra-full-node) | [Nodo Zakura](/zcash-tech/zakura-node) |

Le velocità di sincronizzazione e i tempi degli snapshot per Zakura sono dati forniti dal progetto, non risultati di test indipendenti.

> **Aggiornamento di NU7:** NU7 è stato attivato su mainnet il 6 novembre 2026 all'altezza di blocco 3,543,405 e Zebra 7.0.0 lo supporta. I nodi mainnet devono eseguire una versione che supporti NU7 per seguire la chain di consenso. Zebra 7 aggiorna inoltre il database dal formato v28 al v29 al primo avvio, senza una nuova sincronizzazione, ma Zebra 6.x non può leggere v29, quindi il downgrade richiede una sincronizzazione completa. Esegui il backup della directory `state/v28` prima di aggiornare. Controlla [Rilasci di Zebra](https://github.com/ZcashFoundation/zebra/releases) per conoscere la versione attuale.

## Cosa fa un nodo completo

Un nodo completo esegue una copia integrale di una blockchain e ti dà accesso alle funzionalità del protocollo. Conserva uno storico completo di ogni transazione dal genesis, quindi può verificare la validità delle nuove transazioni e dei nuovi blocchi man mano che vengono aggiunti.

## Le implementazioni

### Zebra

Zebra è un nodo completo indipendente e pronto per la produzione, creato da Zcash Foundation e scritto in Rust. Convalida blocchi e transazioni, partecipa alla rete peer-to-peer ed espone un'interfaccia RPC per le applicazioni.

Il wallet è un componente separato: [Zallet](https://github.com/zcash/zallet) si connette a un nodo Zebra e gestisce chiavi e saldi. Questo sostituisce zcashd, che integrava nodo e wallet in un unico processo.

Per servire i light wallet shielded, il nodo viene eseguito accanto a un indicizzatore: il consolidato [lightwalletd](https://github.com/zcash/lightwalletd) o il più recente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Il libro di Zebra](https://zebra.zfnd.org), per le istruzioni di configurazione
- [Nodo completo Zebra](/zcash-tech/zebra-full-node): passaggi per l'installazione, configurazione e requisiti hardware

### Zakura

Zakura è un secondo nodo completo compatibile con il consenso, derivato da Zebra e sviluppato da Valar Group insieme a Project Tachyon. Segue le stesse regole di protocollo e aggiunge una sincronizzazione più veloce, il pruning dei blocchi e un livello di compatibilità RPC zcashd. Vedi [Nodo Zakura](/zcash-tech/zakura-node).

### zcashd (ritirato)

> **zcashd è stato ritirato.** Il [ha annunciato la deprecazione](https://z.cash/support/zcashd-deprecation/) di Electric Coin Company. Il blocco automatico di fine supporto è scattato il 18 luglio 2026 all'altezza di blocco 3417100: ogni nodo zcashd 6.20.0 non modificato si è arrestato a quell'altezza e non si riavvia, e il software non supporta NU6.3. Usa Zebra. Se possiedi un `wallet.dat` zcashd, segui il [Guida alla migrazione: da zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era il nodo completo originale per Zcash, sviluppato e gestito da Electric Coin Company; esponeva le sue funzioni alle applicazioni tramite un'interfaccia RPC. [lightwalletd](https://github.com/zcash/lightwalletd) è un esempio di applicazione basata su un nodo completo che consente agli sviluppatori di offrire light wallet shielded adatti ai dispositivi mobili senza comunicare direttamente con il nodo. Riferimento: [Il libro di zcashd](https://zcash.github.io/zcash/).

## Perché eseguire un nodo proprio

- **Salute della rete.** Ogni nodo sostiene la decentralizzazione, contribuisce a prevenire il controllo avversario e mantiene la rete resiliente ad alcune forme di interruzione. I seed DNS espongono un elenco di nodi affidabili affinché le transazioni possano propagarsi.
- **Verifica indipendente.** Verifichi personalmente ogni transazione e blocco, evitando alcuni rischi per la privacy legati all'uso di un servizio di terze parti per effettuare le verifiche al posto tuo.
- **Connessioni private.** Il tuo nodo può connettersi alla rete tramite [Tor](https://zcash.github.io/zcash/user/tor.html) e gli altri utenti possono quindi raggiungerlo privatamente tramite il suo indirizzo .onion.
- **Mining.** I miner hanno bisogno di un nodo completo per le RPC di mining, come `getblocktemplate` e `getmininginfo`. Vedi [La guida al mining](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) o la pagina del Forum della community dedicata a [Minatori di Zcash](https://forum.zcashcommunity.com/c/mining/13).
- **Dati della rete.** Piattaforme di esempio: [Esploratore dei blocchi di Zcash](https://mainnet.zcashexplorer.app) e [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Puoi anche contribuire eseguendo test, proponendo miglioramenti e fornendo metriche.

## Errori comuni

- Compilare o installare zcashd aspettandosi di ottenere un nodo funzionante. zcashd si è arrestato all'altezza di deprecazione e non si riavvierà.
- Eseguire un nodo e presumere che il wallet mobile lo utilizzi automaticamente. Un light wallet continua a comunicare con il server configurato finché non lo imposti per usare il tuo. Vedi [Nodi per wallet leggeri](/zcash-tech/lightwallet-nodes).
- Eseguire solo `zebrad` e aspettarsi che i light wallet si connettano. Il nodo ha bisogno di un indicizzatore accanto, cioè lightwalletd o [Zaino](/zcash-tech/zaino).
- Cercare le RPC del wallet sul nodo. Le chiavi e i saldi sono stati spostati in Zallet.

## Pagine correlate

- [Nodo completo Zebra](/zcash-tech/zebra-full-node) - installare, configurare ed eseguire il nodo consigliato
- [Nodo Zakura](/zcash-tech/zakura-node) - la seconda implementazione del nodo, derivata da Zebra
- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - i server interrogati dai light wallet
- [Zaino](/zcash-tech/zaino) - l'indicizzatore Rust che serve i light wallet
- [Zinder](/zcash-tech/zinder) - l'indicizzatore alpha di Zcash Foundation per Zebra e Zakura
- [Esecuzione dei servizi Zcash su NixOS](/guides/zcash-nixos) - Zebra, Zakura e gli indicizzatori come servizi NixOS isolati con zcash.nix
- [Sincronizzazione del portafoglio Zcash](/zcash-tech/zcash-wallet-syncing) - perché la sincronizzazione funziona in questo modo

## Approfondimenti

- [Documentazione di supporto](https://zcash.readthedocs.io/en/latest/)
- [Server Discord](https://discord.gg/zcash), oppure contatta la community su [X](https://X.com/ZecHub)