<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Full node

## In breve

- Un full node mantiene una copia completa della blockchain di Zcash e verifica ogni nuovo blocco e transazione in base alle regole di consenso.
- Zebra (`zebrad`) è il nodo da installare oggi. Zakura è una seconda implementazione, derivata da Zebra.
- zcashd è dismesso. Il suo arresto automatico al termine del supporto è avvenuto il 18 luglio 2026 all'altezza del blocco 3417100; quei nodi non si avviano più.
- Il nodo e il portafoglio ora sono programmi separati. [Zallet](https://github.com/zcash/zallet) si collega a un nodo e gestisce le chiavi.
- Gestire un tuo nodo ti permette di verificare in modo indipendente e non richiede di fidarti del server di qualcun altro.


## Versioni e aggiornamenti di rete

Installa sempre la **versione più recente** dalla pagina delle release del progetto GitHub. Le release di Zebra e Zakura smettono di funzionare su Mainnet al raggiungimento di un'altezza di blocco di fine supporto integrata (spesso solo poche settimane dopo la pubblicazione), quindi un numero di versione copiato da una guida diventa presto obsoleto.

- Release di [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- Release di [Zakura](https://github.com/zakura-core/zakura/releases)

> **Aggiornamento NU8**  
> NU8 si attiva su Mainnet al blocco **3,685,000** (verso le 03:22 UTC del 17 dicembre 2026).  
> - Zebra 8.0.0 e le versioni successive lo supportano. I nodi Mainnet devono usare una versione che supporta NU8 per seguire la chain di consenso dopo quell'altezza.  
> - Zakura 1.10.0 e le versioni successive lo supportano.  
>  
> NU8 aggiunge le transazioni V7 e i pagamenti trasparenti post-quantistici (firme Bonsai). I fondi già nella pool Sapling possono ancora essere trasferiti, ma non è possibile aggiungere nuovo valore alla pool Sapling.  
>  
> **Database (Zebra):** Zebra 8.0.0 sposta il database dello stato dal formato v29 al v30 al primo avvio (non serve una nuova sincronizzazione). Lo spostamento è irreversibile: le versioni precedenti non possono leggere il formato v30. Esegui il backup di `state/v29` (al di fuori della directory della cache) prima di aggiornare. Per aggiornare direttamente da Zebra 6.x è necessaria una sincronizzazione completa.  
>  
> Consulta le pagine delle release qui sopra per conoscere la versione attuale e le eventuali date successive di fine supporto.

## Spiegazione di base

Un full node è un software che esegue una copia completa della blockchain di una criptovaluta, permettendoti di accedere alle funzionalità del protocollo.

Conserva un registro completo di tutte le transazioni avvenute dalla genesi e può quindi verificare la validità delle nuove transazioni e dei blocchi aggiunti alla blockchain.

## Implementazioni dei nodi

### Zebra

Zebra è un'implementazione indipendente e pronta per la produzione di un full node del protocollo Zcash, creata da Zcash Foundation e scritta in Rust. Poiché zcashd è dismesso, Zebra (`zebrad`) è il full node consigliato per le nuove installazioni.

Zebra convalida blocchi e transazioni, partecipa alla rete peer-to-peer e mette a disposizione delle applicazioni un'interfaccia RPC. Il portafoglio è un componente separato: [Zallet](https://github.com/zcash/zallet) si collega a un nodo Zebra e gestisce chiavi e saldi. Questa soluzione sostituisce zcashd, che integrava nodo e portafoglio in un unico processo.

Per servire i portafogli leggeri schermati, il nodo viene eseguito insieme a un indexer: quello già affermato [lightwalletd](https://github.com/zcash/lightwalletd) oppure il più recente [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Il libro di Zebra](https://zebra.zfnd.org)  
[Zebra Full Node](/zcash-tech/zebra-full-node) — istruzioni di installazione, configurazione e requisiti hardware

### Zakura

Zakura è un secondo full node compatibile con il consenso, derivato da Zebra e sviluppato da Valar Group insieme al progetto Tachyon. Segue le stesse regole del protocollo e aggiunge una sincronizzazione più rapida, il pruning dei blocchi e un livello di compatibilità RPC zcashd. Consulta [Zakura Node](/zcash-tech/zakura-node).

### zcashd (dismesso)

> **Nota:** zcashd è stato dismesso. Electric Coin Company [ha annunciato la dismissione](https://z.cash/support/zcashd-deprecation/) e l'arresto automatico al termine del supporto è avvenuto il 18 luglio 2026 all'altezza del blocco 3417100. Tutti i nodi zcashd 6.20.0 non modificati si sono arrestati a quell'altezza e non si riavviano. Il software non supporta NU6.3. Usa Zebra. Se hai un zcashd `wallet.dat`, segui la [guida alla migrazione: da zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era l'implementazione originale del full node per Zcash, sviluppata e gestita da Electric Coin Company. Non è più utilizzabile su Mainnet.

[Il libro di zcashd](https://zcash.github.io/zcash/) (storico)  
[Documentazione RPC](https://zcash.github.io/rpc/) (storica)

## Implicazioni pratiche

### La rete

Eseguendo un full node, contribuisci a rafforzare la rete di Zcash sostenendone la decentralizzazione. Questo aiuta a prevenire il controllo da parte di soggetti ostili e mantiene la rete resiliente ad alcune forme di interruzione.

I server DNS seed pubblicano un elenco di altri nodi affidabili. I server DNS seed di Zcash Foundation eseguono [Zeeder](https://github.com/ZcashFoundation/zeeder), un server DNS seed scritto in Rust che ha sostituito il precedente server dnsseeder basato su CoreDNS. Le sue immagini sono pubblicate come `zfnd/zeeder`; il nome precedente `zfnd/dnsseeder` è in fase di dismissione.

### Statistiche della rete

Ecco alcune piattaforme che permettono di accedere ai dati della rete di Zcash:

- [ZecHub Dashboard](https://zechub.wiki/dashboard)
- [ZecHub Statistiche della chain](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics dati della rete](https://docs.coinmetrics.io/network-data/network-data-overview)

Puoi contribuire anche eseguendo test, proponendo miglioramenti o fornendo metriche.

### Mining

I miner hanno bisogno di un full node per accedere alle chiamate RPC relative al mining, come `getblocktemplate` e `getmininginfo`.

Leggi [la guida al mining](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) oppure partecipa alla sezione del forum [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13).

### Privacy

Eseguire un full node ti permette di verificare in modo indipendente tutte le transazioni e i blocchi sulla rete di Zcash e riduce alcuni rischi per la privacy associati ai servizi di terze parti.

Puoi anche connetterti alla rete tramite [Tor](https://zcash.github.io/zcash/user/tor.html), che permette ad altri utenti di raggiungere il tuo nodo al suo indirizzo `.onion`.

## Errori comuni

- Compilare zcashd seguendo istruzioni obsolete e aspettarsi che il nodo funzioni. Quei file binari si arrestano all'altezza di dismissione.
- Eseguire un nodo e supporre che il tuo portafoglio mobile lo stia già usando. Un portafoglio leggero continua a collegarsi al server configurato finché non gli indichi il tuo. Consulta [Nodi lightwallet](/zcash-tech/lightwallet-nodes).
- Eseguire solo `zebrad` e aspettarsi che i portafogli leggeri si connettano. Il nodo ha bisogno di un indexer accanto, lightwalletd oppure [Zaino](/zcash-tech/zaino).
- Cercare le RPC del portafoglio sul nodo. Chiavi e saldi sono stati spostati in Zallet.

## Guide correlate

**Installazione e varianti**
- [Zebra Full Node](/zcash-tech/zebra-full-node) — installa, configura ed esegui il nodo consigliato
- [Esegui un full node su Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Full node Zebra con sicurezza rafforzata](/guides/hardened-zebrad) — sandboxing di systemd
- [Stack Z3](/zcash-tech/z3-stack) — Zebra + Zallet preconfigurati (+ Zaino facoltativo)
- [Esecuzione dei servizi Zcash su NixOS](/guides/zcash-nixos)
- [Nodo Zakura](/zcash-tech/zakura-node)

**Migrazione e gestione**
- [Guida alla migrazione: da zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guida pratica: RPC dei nodi Zcash e indicizzazione della blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — installazioni con Kubernetes / Docker Compose

**Componenti correlati**
- [Nodi lightwallet](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [ZcashSincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing)
- [ZcashGuida al mining](/using-zcash/zcash-mining-guide)

## Approfondimenti

- [Documentazione di supporto](https://zcash.readthedocs.io/en/latest/)
- [Server Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
