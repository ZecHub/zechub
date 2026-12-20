<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>


# Nodi lightwallet di Zcash

## TL;DR

* La maggior parte delle persone usa Zcash tramite un light client, che non scarica l'intera blockchain. Invece, comunica con un server che ha già svolto quel lavoro.
* Diversi server open source implementano il protocollo per light wallet (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (l'originale, in Go) — il progetto con la storia più lunga; la versione v0.7.0 (dicembre 2026) aggiunge il supporto per gli indirizzi trasparenti NU8 / post-quantum.
  - **Zaino** (`zainod`, Rust) — un indicizzatore pensato per il mondo post-zcashd; sostituisce direttamente lightwalletd ed è ora mantenuto da Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — un indicizzatore ad alte prestazioni che alimenta la rete pubblica [fastz.cash](https://fastz.cash); supporta Zakura integrato o remoto.
  - **zingod** (Zingo Labs) — un indicizzatore ad alte prestazioni per ambienti di produzione; endpoint pubblico su `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — un indicizzatore self-hosted con un adattatore compatibile con lightwalletd e una propria API più completa.
  - **zero-indexer** (Shielded Labs) — un front-end specializzato con attestazione che raggruppa e rimescola le transazioni al confine tra pool (turnstile) per una maggiore privacy.
  - Altri (sperimentali o nelle prime fasi): zebrad nativo di CompactTxStreamer, lightwalletd-rs.
* Le tue chiavi non lasciano mai il tuo dispositivo e il server non può spendere i tuoi fondi né leggere gli importi e i memo nelle transazioni completamente schermate.
* Il server può sapere facilmente il tuo indirizzo IP e quando svolgi le tue attività: le transazioni schermate proteggono ciò che avviene sulla blockchain, non la tua connessione al server.
* Tor rimuove l'identificatore IP; è disponibile nei portafogli basati su `zcash_client_backend` e, in ZODL, si trova tra le Advanced Settings.
* ZODL per Android (3.20.0 e versioni successive) nasconde anche il tuo IP per impostazione predefinita, grazie a una connessione privata tramite [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): un relay vede il tuo IP, ma non le tue richieste, mentre il gateway di ZODL vede le tue richieste, ma non il tuo IP.
* Puoi cambiare il server usato dal tuo portafoglio oppure gestirne uno tuo. Tutti i server elencati sopra sono open source e leggono da un full node (Zebra o Zakura).

## Spiegazione fondamentale

La maggior parte delle persone usa Zcash tramite un portafoglio leggero, che non scarica l'intera blockchain. Invece, comunica con un server che ha già svolto quel lavoro. Questa pagina spiega cosa sono questi server, cosa possono e non possono vedere di te, come instradare la tua connessione tramite Tor e come cambiare il server usato dal tuo portafoglio.

Diversi software forniscono comunemente servizi ai portafogli leggeri oggi. **lightwalletd** è il servizio originale, scritto in Go. **Zaino** è un indicizzatore più recente, scritto in Rust e realizzato nell'ambito del lavoro per la dismissione di zcashd. **ztreamer** è un indicizzatore Rust ad alte prestazioni di Zcash Labs che alimenta la rete pubblica fastz.cash. **zingod** è un indicizzatore di produzione di Zingo Labs. **Zinder** è l'indicizzatore self-hosted di Zcash Foundation (alpha). **zero-indexer** è un'interfaccia privacy specializzata di Shielded Labs per le transazioni al confine della pool. Esistono anche opzioni sperimentali e in fase iniziale (zebrad CompactTxStreamer nativo, lightwalletd-rs).

### Cosa fa un server per portafoglio leggero

Un server per portafoglio leggero si trova tra il tuo portafoglio e la blockchain di Zcash e gli offre una visualizzazione della chain efficiente in termini di banda. Fa tre cose per te.

Fornisce blocchi compatti. Anziché blocchi interi, invia una forma compatta che contiene solo ciò di cui un portafoglio ha bisogno per rilevare un pagamento al proprio indirizzo schermato, rilevare una spesa delle proprie note e aggiornare i propri testimoni.

Ritrasmette le tue transazioni. Quando invii, il tuo portafoglio consegna la transazione completata al server, che la trasmette alla rete.

Risponde alle interrogazioni sulla chain, come l'altezza corrente e le informazioni sulle commissioni necessarie al tuo portafoglio.

Il tuo portafoglio continua a svolgere localmente il lavoro privato. Conserva le tue chiavi, prova a decrittare i blocchi per trovare le tue note e costruisce e firma le transazioni sul tuo dispositivo.

### Cosa il server può e non può vedere

Questa è la parte in cui è facile sbagliarsi. Le tue chiavi non lasciano mai il tuo dispositivo, ma ciò non significa che il server non apprenda nulla su di te.

Il riferimento è il [modello di minaccia dell'app portafoglio di Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), che vale la pena leggere integralmente se questo tema ti interessa. Descrive diversi tipi di avversario. Quello rilevante per questa pagina è un avversario che può osservare il traffico tra il tuo portafoglio e internet, e tra il server e internet. Chiunque gestisca il server si trova intrinsecamente in parte in quella posizione, perché il tuo portafoglio si connette direttamente a lui.

Partiamo da ciò che è protetto. Contro ogni avversario nel modello, incluso uno che abbia compromesso il server, non può "apprendere alcun materiale crittografico dell'utente (chiavi di spesa, chiavi di visualizzazione, frase seed, ecc.)", non può rubare i tuoi fondi e non può farti inviare fondi che non intendevi inviare. Gli importi e i memo all'interno delle transazioni completamente schermate restano crittografati.

Poi c'è ciò che non è protetto. Il modello di minaccia elenca queste debolezze note contro un avversario che osserva il traffico:

| Debolezza | Come |
|:--|:--|
| Capire chi sei | "L'avversario conosce l'indirizzo IP dell'utente, che potrebbe condurlo alla sua vera identità" |
| Capire approssimativamente dove ti trovi | Cercando il tuo IP "in un database di geolocalizzazione per approssimare la sua posizione" |
| Capire se e quando hai inviato o ricevuto una transazione schermata | L'invio "usa più banda, cosa visibile anche se la connessione è crittografata". Il modello rileva che l'atto di inviare e ricevere è visibile al server stesso |
| Contare quante transazioni hai effettuato nel tempo | Gli stessi schemi di utilizzo della banda, osservati per un periodo più lungo |
| Individuare schemi di pagamento ricorrenti | Osservando quando avviene l'attività |
| Stabilire se un indirizzo è tuo | Un avversario che conosce già un indirizzo "potrebbe inviare fondi a quell'indirizzo e osservare se si verificano picchi di banda" mentre il tuo portafoglio lo recupera |

Il modello rileva inoltre che il caso ordinario presuppone "una relazione di fiducia tra l'utente e l'operatore del server lightwalletd".

Quindi il riassunto onesto è questo. Un server per portafoglio leggero non può spendere il tuo denaro e non può leggere gli importi o i memo nelle tue transazioni schermate. Ciò che può facilmente apprendere è il tuo indirizzo IP e la tempistica della tua attività, e questi due elementi insieme possono rivelare molto su una persona. Le transazioni schermate proteggono ciò che avviene sulla blockchain. Da sole, non nascondono la tua connessione al server.

## Visuale / analogia

Pensa a una biblioteca pubblica che conserva ogni giornale mai stampato. Un full node (nodo completo) è un lettore che porta a casa l'intero archivio. Un portafoglio leggero è un lettore che chiede invece al bibliotecario un riassunto quotidiano — un foglio sottile che contiene appena abbastanza per capire se qualcosa lo riguarda.

Il riassunto è sigillato: il bibliotecario lo prepara senza poter leggere quali elementi siano importanti per te, e tu lo apri a casa con la tua chiave. Questo è il blocco compatto, e l'apertura è la decrittazione di prova sul tuo dispositivo.

Ma il bibliotecario vede comunque quale lettore è entrato, a che ora e quanto spesso fosse il fascio che ha portato via. Questo è l'indirizzo IP e la tempistica — visibili dal bancone, per quanto bene sia sigillata la busta. Tor equivale a inviare un corriere anonimo: il bibliotecario consegna comunque lo stesso fascio, ma non sa più a quale casa è destinato.

## Approfondimento

### Instradamento tramite Tor

Tor interrompe il collegamento tra il tuo indirizzo IP e il traffico del tuo portafoglio, rimuovendo l'identificatore più forte nella tabella sopra.

Il supporto esiste nelle librerie Rust su cui si basano molti portafogli di Zcash. zcash_client_backend include un modulo Tor basato su [Arti](https://tpo.pages.torproject.net/core/arti/), l'implementazione Rust di Tor, quindi un portafoglio può instradare tramite Tor la sincronizzazione, la trasmissione delle transazioni e le ricerche dei prezzi senza distribuire un client Tor separato.

Gli sviluppatori di Zaino sostengono la stessa tesi, citando direttamente il modello di minaccia: esiste "la necessità di utilizzare protocolli di trasporto anonimi (come Nym o Tor) per offuscare le identità dei client dai server di indicizzazione di Zcash".

In **ZODL**, Tor è un'impostazione nelle Impostazioni avanzate. Le note di rilascio del portafoglio indirizzano gli utenti alla modalità di connessione manuale "oltre ad abilitare Tor nelle Impostazioni avanzate" se "preferiscono ridurre l'esposizione dei metadati", e l'app propone di attivare Tor prima di ripristinare un portafoglio, ovvero il momento in cui un nuovo IP sarebbe altrimenti collegato all'intera cronologia di un portafoglio.

Due avvertenze. Tor nasconde il tuo IP al server, ma non cambia ciò che il server apprende dalle richieste che effettui. E l'instradamento onion aggiunge latenza, quindi la sincronizzazione richiede più tempo. Eseguire il proprio server evita la questione della fiducia in modo diverso, poiché in quel caso l'operatore sei tu.

### Connessione privata tramite OHTTP

Da 3.20.0 (novembre 2026), ZODL per Android si connette ai suoi server tramite [Oblivious HTTP](/zcash-tech/oblivious-http) per impostazione predefinita. Il portafoglio sigilla ogni richiesta per il gateway OHTTP di ZODL e la invia tramite un relay gestito da un operatore indipendente. Il relay vede il tuo indirizzo IP ma non la richiesta; il gateway e il lightwalletd dietro di esso vedono la richiesta ma solo l'indirizzo del relay. Questo ti protegge solo finché gli operatori del relay e del gateway non combinano i loro dati, e copre i server di ZODL, non un server personalizzato che scegli tu.

### Server attuali per light wallet

Tutti questi implementano (o mirano a implementare) lo stesso servizio gRPC definito nel repository [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), oppure si trovano davanti a uno di essi. Un portafoglio compatibile con uno in genere funziona anche con gli altri; le differenze riguardano prestazioni, funzionalità, maturità, opzioni aggiuntive per la privacy e modalità di acquisizione dei dati della chain.

| Server | Stato (dicembre 2026) | Backend | Note |
|:--|:--|:--|:--|
| **lightwalletd** | In produzione | JSON-RPC → Zebra / Zakura | Implementazione originale in Go. v0.7.0 (dicembre 2026) aggiunge il supporto a NU8 (indirizzi trasparenti PQ, parsing di ZIP 248 v7). Porta predefinita: `:9067`. |
| **Zaino** (`zainod`) | Pronto per la produzione | JSON-RPC o stato di Zebra sullo stesso host | Indexer Rust del team Zingo. Versioni recenti intorno alla 0.11.0. Supporto a NU7 disponibile sul branch `feat/nu7`. TLS obbligatorio per impostazione predefinita. Sostituto compatibile di lightwalletd. |
| **ztreamer** | In produzione (fastz.cash) | Zakura incorporato o remoto | Indexer Rust ad alte prestazioni di Zcash Labs. Dalla versione v0.2 è disponibile la modalità remota (sincronizzazione da snapshot, peer o Zakura remoto) e CompactTxStreamer P2P. Alimenta la rete regionale [fastz.cash](https://fastz.cash). |
| **zingod** | In produzione | Validator + indici locali | Indexer Zingo Labs. Elevata capacità di elaborazione, pronto per NU7. Endpoint pubblico `zec.global`. Stesso protocollo di lightwalletd. |
| **Zinder** | In fase iniziale / alpha | Indice e adapter propri | Indexer Zcash Foundation che puoi ospitare autonomamente. Usa CompactTxStreamer tramite un adapter di compatibilità (e dispone di una propria API WalletQuery più completa). Legge da Zebra o Zakura. Sono disponibili endpoint TLS pubblici. |
| **zero-indexer** | In produzione per usi specifici | Shim davanti a un server per light wallet esistente | Frontend attestato Shielded Labs. Raggruppa e mescola le transazioni al confine della pool (turnstile (tornello)) (migrazioni Orchard e Sapling), così l'operatore non può facilmente collegare un IP a un importo rivelato. Indirizzo del server sostitutivo per i portafogli che lo supportano. |
| **zebrad nativo** | Sperimentale | In-process | CompactTxStreamer all'interno di Zebra stesso (integrato a metà 2026). Solo testo in chiaro, senza TLS. Adatto a loopback e sviluppo; non esporlo pubblicamente. |
| **lightwalletd-rs** | Beta | JSON-RPC di zebrad o stato sullo stesso host | Riscrittura di Rust. TLS abilitato per impostazione predefinita. Non sottoposto ad audit; disponibilità limitata su hosting pubblici. |

**NU8 nota (attivato il 17 dicembre 2026 al blocco 3.685.000):** I server e i portafogli devono essere aggiornati per gestire gli indirizzi trasparenti post-quantistici e il nuovo formato di transazione. lightwalletd 0.7.0 è l’aggiornamento di riferimento; gli altri server lo stanno seguendo.

### Zaino, l'indicizzatore Rust

[Zaino](/zcash-tech/zaino) è un indicizzatore scritto in Rust dal team Zingo, realizzato per sostituire lightwalletd nell'ambito dei lavori di dismissione di zcashd. Fornisce servizi a light client, client completi e Block Explorers, leggendo i dati della chain conservati da un Zebra o da un validatore completo Zakura.

È in fase di sviluppo attivo. Le versioni recenti (intorno alla 0.11.0) migliorano la concorrenza e aggiungono funzionalità come `GetStandardFee`. Il supporto per NU7 è disponibile nel branch `feat/nu7`. L'obiettivo è mantenere la compatibilità con le versioni precedenti di lightwalletd dove possibile, così i portafogli possono usarlo senza dover essere riscritti. TLS è attivo per impostazione predefinita, a meno che non venga disabilitato esplicitamente.

Zaino ha una propria pagina con diagrammi dell'architettura, quindi questa pagina tratta solo il suo ruolo come server per portafoglio leggero.

### ztreamer e fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) è un indicizzatore Zcash ad alte prestazioni e un server per portafogli leggeri, scritto in Rust da Zcash Labs. È progettato per offrire bassa latenza e throughput elevato e alimenta la rete di indicizzazione pubblica [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (annunciata il 19 novembre 2026).

fastz.cash dispone di server edge regionali (attualmente a Francoforte, Londra, Virginia, Oregon, San Paolo, Singapore e Osaka). Ogni regione ha un proprio full node e un indice ztreamer locale. TLS termina sul nodo. Il tempo mediano misurato per ricevere la prima risposta a una chiamata GetLatestBlock era di circa 35 ms in tutto il mondo. La sincronizzazione per intervalli di blocchi risulta fino a ~3 volte più veloce rispetto alle versioni recenti di lightwalletd; l'ingombro contenuto dell'indice (~18 GB) rende pratico aggiungere altre località edge.

Stato ed endpoint più vicino: [status.fastz.cash](https://status.fastz.cash).

**Nota sulla privacy:** fastz.cash gestisce anche il servizio wallet-pir di Valar Group. Gli utenti di Vizor possono usarlo già oggi per effettuare query di sincronizzazione private che riducono i metadati che il server apprende sulle note o sugli intervalli richiesti. È un ulteriore livello di privacy che si aggiunge al consueto modello di minaccia dei portafogli leggeri descritto sopra; non sostituisce Tor né la scelta di chi gestisce il server.

ztreamer è open source e può essere eseguito in modo indipendente (nodo Zakura integrato o modalità remota: sincronizzazione da uno snapshot, da un altro peer ztreamer o da un nodo Zakura remoto). Come lightwalletd e Zaino, serve il protocollo light-wallet tramite gRPC. È in fase di sviluppo attivo ed è pensato sia come infrastruttura di produzione sia come banco di prova per i futuri miglioramenti del protocollo light-wallet. La versione v0.2+ ha aggiunto la modalità remota e il supporto CompactTxStreamer P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) è un indexer per la produzione di Zingo Labs. Segue uno o più validator fidati (Zebra o Zakura), crea i propri indici e offre il servizio gRPC standard di CompactTxStreamer. Ha un throughput elevato ed è pronto per NU7. L'endpoint pubblico è `zec.global` (stato su [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) è un indicizzatore Zcash self-hosted scritto in Rust e pubblicato da Zcash Foundation. Legge la chain una sola volta da un full node (nodo completo) Zebra o Zakura, ne memorizza una vista coerente (ancorata a un'"epoch") e la fornisce contemporaneamente a più portafogli, applicazioni ed explorer.

Due modi per connetterti:

- Un adapter compatibile con lightwalletd che usa `CompactTxStreamer`, così i light wallet esistenti possono puntarci senza modifiche al codice.
- L’API gRPC `WalletQuery` più completa di Zinder, per i client che vogliono più funzionalità.

Attualmente è in versione alpha. L'API nativa, il layout di archiviazione e la topologia di deployment sono ancora in evoluzione. La Foundation gestisce endpoint TLS pubblici sia per l'adapter sia per l'API nativa. Le chiavi e la scansione schermata restano nel portafoglio.

Consulta la pagina [Zinder dedicata](/zcash-tech/zinder) per l'architettura, i requisiti (nodo archivio, versioni specifiche di Zebra/Zakura) e la configurazione.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) è un front-end specializzato e attestato creato da [Shielded Labs](https://shieldedlabs.net). Non sostituisce un server per portafogli leggeri di uso generale. Si colloca davanti a un server per portafogli leggeri esistente ed è progettato per affrontare lo specifico problema di privacy delle transazioni ai confini della pool («turnstile»).

Quando una nota schermata attraversa il confine di una pool (per esempio, migrando fuori da Orchard o Sapling), l'importo diventa visibile on-chain per progettazione, così il turnstile (tornello) può essere verificato. L'operatore di un normale server per light client può quindi collegare l'indirizzo IP che ha inviato la transazione all'importo rivelato. zero-indexer riduce questo collegamento:

- Un piccolo **shim** (in esecuzione in un enclave con attestazione) si trova davanti a un normale server per light wallet.
- Lo shim inoltra le transazioni che attraversano il confine tra pool a un **hub**.
- Ogni ~60 blocchi (~25 minuti) l'hub verifica e pubblica il batch rimescolato.
- Anche le ricerche delle transazioni passano dall'hub, così l'operatore non può osservare facilmente quando un portafoglio recupera la transazione che ha appena inviato.

Uno shim zero-indexer implementa lo stesso protocollo per light client (ZIP-307), quindi per i portafogli che lo supportano la modifica consiste solo nell'usare un indirizzo del server diverso. Tra gli esempi pubblici ci sono `zero.zec.rocks:443` e `shield.fastz.cash:443`. Lo stato dell'attestazione è pubblicato su [ZecBlock](https://zecblock.com/network/attestations).

È particolarmente utile se stai trasferendo fondi tra pool e vuoi una protezione aggiuntiva contro il rischio che l'operatore associ il tuo IP all'importo rivelato. Per la sincronizzazione e l'invio schermati normali è facoltativa.

### Eseguire il proprio

L'opzione più sicura è gestire il tuo server, così elimini del tutto la questione della fiducia. I principali server open source sono:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Vai)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, interfaccia specializzata)

Leggono da un validatore completo, quindi ti serviranno anche [Zebra](/zcash-tech/zebra-full-node) o Zakura. Stack tipici:

- Zebra o Zakura + lightwalletd
- Zebra o Zakura + Zaino
- Zakura (integrato o remoto) + ztreamer
- Zebra o Zakura + zingod
- Zebra o Zakura + Zinder (con il suo adattatore lightwalletd)
- Server light wallet esistente + shim zero-indexer (per la privacy di turnstile)

I server zec.rocks vengono distribuiti con [Zcash Stack](/guides/zcash-stack), un chart Helm open source e un kit Compose Docker che esegue insieme Zebra e lightwalletd (o Zaino).

## Implicazioni pratiche

### Elenco dei server

La dashboard di [hosh.zec.rocks](https://hosh.zec.rocks/zec) monitora i server pubblici e il loro stato di salute, ed è il posto giusto per verificare quali sono effettivamente attivi. [status.zec.rocks](https://status.zec.rocks/) mostra lo stato dei servizi. Per la rete fastz.cash, consulta [status.fastz.cash](https://status.fastz.cash). Per zingod, consulta [status.zec.global](https://status.zec.global).

Server elencati nelle dashboard pubbliche al momento della stesura:

| Server | Note |
|:--|:--|
| zec.rocks:443 | Gli endpoint regionali sono elencati insieme a questo all’indirizzo na.zec.rocks, eu.zec.rocks, ap.zec.rocks e sa.zec.rocks |
| zec-node.cakewallet.com:443 | Sul dominio di Cake Wallet |
| zec.0xrpc.io:443 | Gestito da 0xRPC, che offre endpoint pubblici gratuiti per diverse chain e chiede donazioni per coprire i costi di capacità |
<<<<<<< Updated upstream
| zaino.unsafe.zec.rocks:443 | Un'istanza di Zaino. Fai attenzione al nome host, consideralo sperimentale |
| testnet.zec.rocks:443 | Testnet, con un'istanza di testnet Zaino elencata all'indirizzo zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Rete pubblica ztreamer di Zcash Labs. Controlla status.fastz.cash per gli endpoint regionali e lo stato. |
| zec.global | Endpoint pubblico zingod di Zingo Labs. Controlla status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Sincronizza come al solito; le transazioni Orchard/Sapling con turnstile vanno a un hub condiviso che le pubblica raggruppate e mescolate. Lo stato dell’attestazione è su [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Server zero-indexer di Zcash Labs, con lo stesso design di zero.zec.rocks. |
=======
| zaino.unsafe.zec.rocks:443 | Un'istanza Zaino. Fai attenzione al nome host e considerala sperimentale |
| testnet.zec.rocks:443 | Testnet, con un'istanza Zaino per testnet elencata all'indirizzo zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Rete ztreamer pubblica di Zcash Labs. Controlla status.fastz.cash per gli endpoint regionali e il loro stato. |
| zero.zec.rocks:443 | Esegue [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): sincronizzati come al solito; le transazioni Orchard vanno a un hub condiviso che le pubblica. Stato dell'attestazione su [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Server zero-indexer di Zcash Labs, con lo stesso design di zero.zec.rocks |
>>>>>>> Stashed changes

Controlla le dashboard invece di fidarti di questo elenco. Chi gestisce i server può cambiare e una pagina come questa invecchia.

### Cambiare il server nel tuo portafoglio

Vale la pena farlo se vuoi scegliere un operatore di cui ti fidi, distribuire l'attività tra operatori o puntare al tuo.

I percorsi di menu seguenti erano corretti quando questa pagina è stata aggiornata, ma le interfacce dei portafogli cambiano, quindi considerali un suggerimento anziché un percorso esatto. Cerca Impostazioni avanzate o un'opzione del server.

#### ZODL

In precedenza Zashi. L'icona a ingranaggio nell'angolo in alto a destra, poi Impostazioni avanzate. Tor si trova nella stessa schermata. ZODL offre inoltre una scorciatoia Cambia server quando un errore di sincronizzazione è causato dal server non aggiornato.

Su Android dalla versione 3.20.0, la schermata del server ha tre modalità di connessione: **Privata** (i server di ZODL tramite OHTTP, l'impostazione predefinita), **Pubblica** (il server pubblico più veloce, selezionato automaticamente) e **Manuale** (un server che scegli tu, anche personalizzato). Un server personalizzato impostato prima dell'aggiornamento resta invariato.

#### Zkool

Il successore di Ywallet, dello stesso sviluppatore (Ywallet non è più mantenuto e non riesce a seguire la rete dopo Ironwood). L'icona a ingranaggio (Open Settings) nella parte superiore della schermata degli account, poi il campo Light Node Server. Il pulsante elenco accanto permette di scegliere tra i server noti, mentre l'interruttore Direct / Tor / Nym / Proxy sottostante imposta il modo in cui si connette il portafoglio.

#### Zingo

Il menu hamburger nell'angolo in alto a sinistra, poi Impostazioni, quindi scorri verso il basso.

![Impostazioni server Zingo](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Il menu hamburger nell'angolo in alto a sinistra, poi Impostazioni, quindi Avanzate.

![Impostazioni server eZcash](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Questi screenshot sono stati acquisiti nel marzo 2025 e da allora le app hanno pubblicato nuove versioni, quindi i pulsanti potrebbero essere stati spostati.

## Errori comuni

**Pensare che il server possa leggere le tue transazioni**. Non può. Le tue chiavi restano sul tuo dispositivo e gli importi e i memo nelle transazioni completamente schermate rimangono crittografati — anche contro un avversario che abbia compromesso il server.

**Interpretare "schermato" come "connessione anonima"**. Le transazioni schermate proteggono ciò che avviene sulla blockchain. Il tuo indirizzo IP e la tempistica della tua attività costituiscono un livello separato, ed è proprio quel livello che il server vede.

**Presumere che Tor elimini ogni traccia**. Tor nasconde il tuo IP al server, ma non cambia ciò che il server apprende dalle richieste che effettui e aggiunge latenza alla sincronizzazione.

**Fidarsi dell'elenco dei server di una pagina wiki.** Chi gestisce i server può cambiare. Prima di collegare il tuo portafoglio a un server, controlla [hosh.zec.rocks](https://hosh.zec.rocks/zec) e [status.fastz.cash](https://status.fastz.cash) per vedere cosa è effettivamente attivo.

## Riepilogo

I portafogli leggeri ti danno accesso alla pool schermata senza richiedere spazio su disco, e questo è un buon compromesso. Basta essere chiari su cosa stai scambiando. Il server non può prendere i tuoi fondi né leggere i tuoi importi schermati, ma può facilmente vedere il tuo indirizzo IP e quando effettui transazioni. Instrada tramite Tor, scegli deliberatamente il tuo operatore oppure esegui il tuo.

## Pagine correlate

- [Chi può vedere il tuo Zcash Payment](/start-here/who-can-see-your-zcash-payment) — una panoramica per principianti della stessa domanda.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — come la connessione privata di ZODL nasconde il tuo indirizzo IP ai suoi server e come si confronta con Tor.
- [Cosa può vedere un Block Explorer](/zcash-tech/what-a-block-explorer-can-see) — cosa è visibile on-chain, a differenza di ciò che è visibile sul server.
- [Zaino](/zcash-tech/zaino) — diagrammi dell'architettura e il ruolo più ampio dell'indexer Rust.
- [Zinder](/zcash-tech/zinder) — l'indexer alpha di Zcash Foundation, che fornisce servizio ai portafogli leggeri tramite un adapter compatibile con lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — il validatore da cui legge il server del portafoglio leggero.
- [Zakura Node](/zcash-tech/zakura-node) — un full node alternativo (derivato da Zebra, con pruning e snapshot).
- [Zcash Sincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing) — come il tuo portafoglio elabora i blocchi compatti inviati da un server.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — un indexer Rust ad alte prestazioni usato dalla rete fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — l'indexer di produzione di Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — il front-end attestato di Shielded Labs per le migrazioni private ai confini delle pool.

**Ultimo aggiornamento:** dicembre 2026
