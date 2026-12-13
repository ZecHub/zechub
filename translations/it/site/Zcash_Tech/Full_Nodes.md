<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Full node

Un full node (nodo completo) conserva una copia completa della blockchain di Zcash e verifica ogni nuovo blocco e transazione rispetto alle regole di consenso. Se ne esegui uno tuo, verifichi la chain in autonomia invece di fidarti del server di qualcun altro.

## In breve

<FaqGlance items='[{"label":"Zebra · Consigliato","text":"Zcash Foundation, scritto in Rust. Implementazione indipendente. Il portafoglio è separato (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternativa","text":"Valar Group con il progetto Tachyon. Fork compatibile con il consenso di Zebra, portafoglio separato.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Dismesso","text":"Electric Coin Company. Implementazione originale con portafoglio integrato. Interrotto il 18 luglio 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Quale usare:** installa Zebra (`zebrad`) oggi. zcashd non è più disponibile: il blocco automatico di fine supporto è scattato il 18 luglio 2026 all'altezza di blocco 3417100 e quei nodi non si avviano più. Ora il nodo e il portafoglio sono programmi separati e Zallet funziona con un nodo e custodisce le chiavi.

## Sincronizzazione e requisiti

| | Zebra | Zakura |
|---|---|---|
| **Ultima versione** | 7.0.0 (30 ottobre 2026) | 1.8.3 (5 novembre 2026) |
| **Sincronizzazione iniziale** | Dalla genesi, circa 20 ore secondo il confronto del progetto Zakura | Circa 5 volte più veloce, secondo Zakura |
| **Avvio rapido** | Nessuno | Snapshot della chain: archivio in circa 37 minuti, versione ridotta in meno di 2 minuti |
| **Spazio su disco (mainnet)** | Circa 300 GB e in aumento | Circa 11 GB con uno snapshot ridotto |
| **Hardware** | Consigliati 4 core e 16 GB di RAM (minimo 2 core e 4 GB) | Consulta la guida al [download](https://zakura.com/download/) |
| **Porte** | 8233 mainnet, 18233 testnet | Stesse porte del protocollo |
| **Altro** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Le velocità di sincronizzazione e i tempi degli snapshot per Zakura sono stime del progetto, non risultati di test indipendenti.

> **Aggiornamento NU7:** NU7 è stato attivato sulla mainnet il 6 novembre 2026 all'altezza di blocco 3,543,405 e Zebra 7.0.0 lo supporta. I nodi mainnet devono eseguire una versione che supporti NU7 per seguire la chain di consenso. Zebra 7 sposta anche il database dal formato v28 a v29 al primo avvio, senza richiedere una nuova sincronizzazione, ma Zebra 6.x non può leggere v29, quindi per tornare a una versione precedente serve una sincronizzazione completa. Fai un backup della directory `state/v28` prima di aggiornare. Controlla le versioni attuali nelle release di [Zebra](https://github.com/ZcashFoundation/zebra/releases).

## Cosa fa un full node

Un full node esegue una copia completa di una blockchain e ti dà accesso alle funzionalità del protocollo. Conserva un registro completo di ogni transazione dalla genesi, così può verificare la validità delle nuove transazioni e dei blocchi man mano che vengono aggiunti.

## Le implementazioni

### Zebra

Zebra è un full node indipendente e pronto per la produzione, creato da Zcash Foundation e scritto in Rust. Convalida blocchi e transazioni, partecipa alla rete peer-to-peer ed espone un'interfaccia RPC per le applicazioni.

Il portafoglio è un componente separato: [Zallet](https://github.com/zcash/zallet) funziona con un nodo Zebra e gestisce chiavi e saldi. Sostituisce zcashd, che integrava nodo e portafoglio in un unico processo.

Per servire i portafogli leggeri schermati, il nodo funziona insieme a un indicizzatore: quello consolidato [lightwalletd](https://github.com/zcash/lightwalletd) o il più recente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Il libro Zebra](https://zebra.zfnd.org), con istruzioni per la configurazione
- [Zebra Full Node](/zcash-tech/zebra-full-node): passaggi per l'installazione, configurazione e requisiti hardware

### Zakura

Zakura è un secondo full node compatibile con il consenso, derivato da Zebra e sviluppato da Valar Group insieme al progetto Tachyon. Segue le stesse regole di protocollo e aggiunge una sincronizzazione più veloce, la potatura dei blocchi e un livello di compatibilità RPC zcashd. Consulta [Zakura Node](/zcash-tech/zakura-node).

### zcashd (dismesso)

> **zcashd è stato dismesso.** Electric Coin Company [ha annunciato la dismissione](https://z.cash/support/zcashd-deprecation/). Il blocco automatico di fine supporto è scattato il 18 luglio 2026 all'altezza di blocco 3417100: ogni nodo zcashd 6.20.0 non modificato si è arrestato a quell'altezza e non si riavvia più, e il software non supporta NU6.3. Usa Zebra. Se possiedi un zcashd `wallet.dat`, segui la [guida alla migrazione: da zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era il full node originale per Zcash, sviluppato e mantenuto da Electric Coin Company, e metteva le sue funzioni a disposizione delle applicazioni tramite un'interfaccia RPC. [lightwalletd](https://github.com/zcash/lightwalletd) è un esempio di applicazione basata su un full node, che permette agli sviluppatori di offrire portafogli leggeri schermati e adatti ai dispositivi mobili senza comunicare direttamente con il nodo. Riferimento: [il libro zcashd](https://zcash.github.io/zcash/).

## Perché eseguire un nodo proprio

- **Salute della rete.** Ogni nodo sostiene la decentralizzazione, aiuta a prevenire il controllo ostile e mantiene la rete resiliente ad alcune forme di interruzione. I DNS seeder espongono un elenco di nodi affidabili, così le transazioni possono propagarsi.
- **Verifica indipendente.** Verifichi ogni transazione e blocco in autonomia, evitando alcuni rischi per la privacy legati all'uso di un servizio di terze parti per le verifiche.
- **Connessioni private.** Il tuo nodo può connettersi alla rete tramite [Tor](https://zcash.github.io/zcash/user/tor.html); poi altri utenti possono raggiungere privatamente il tuo nodo tramite il suo indirizzo .onion.
- **Mining.** I miner hanno bisogno di un full node per le RPC di mining, come `getblocktemplate` e `getmininginfo`. Consulta [la guida al mining](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) o la pagina del forum della community per [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13).
- **Dati della rete.** Alcune piattaforme: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) e [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Puoi anche contribuire eseguendo test, proponendo miglioramenti e fornendo metriche.

## Errori comuni

- Compilare o installare zcashd aspettandosi di ottenere un nodo funzionante. zcashd si è arrestato all'altezza di blocco della dismissione e non si riavvierà.
- Eseguire un nodo e presumere che il tuo portafoglio mobile lo stia già usando. Un portafoglio leggero continua a comunicare con il server configurato finché non lo indirizzi al tuo. Consulta [i nodi Lightwallet](/zcash-tech/lightwallet-nodes).
- Eseguire solo `zebrad` e aspettarsi che i portafogli leggeri si connettano. Accanto al nodo serve un indicizzatore: lightwalletd oppure [Zaino](/zcash-tech/zaino).
- Cercare le RPC del portafoglio sul nodo. Le chiavi e i saldi sono passati a Zallet.

## Pagine correlate

- [Zebra Full Node](/zcash-tech/zebra-full-node) - installazione, configurazione ed esecuzione del nodo consigliato
- [Zakura Node](/zcash-tech/zakura-node) - la seconda implementazione del nodo, derivata da Zebra
- [i nodi Lightwallet](/zcash-tech/lightwallet-nodes) - i server a cui si rivolgono i portafogli leggeri
- [Zaino](/zcash-tech/zaino) - l'indicizzatore Rust che serve i portafogli leggeri
- [Zinder](/zcash-tech/zinder) - l'indicizzatore alfa di Zcash Foundation per Zebra e Zakura
- [Esecuzione di servizi Zcash su NixOS](/guides/zcash-nixos) - Zebra, Zakura e gli indicizzatori come servizi NixOS isolati con zcash.nix
- [Zcash sincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing) - perché la sincronizzazione funziona così

## Approfondimenti

- [documentazione di supporto](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), oppure contattaci su [X](https://X.com/ZecHub)
