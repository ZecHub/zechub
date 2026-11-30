<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Zcash Guida al mining: unisciti a una pool di mining con hardware personale

Collega il tuo Equihash ASIC (o una GPU per hobby) a una pool, condividi il lavoro con altri miner e ricevi ZEC pagamenti regolari invece di aspettare anni per trovare un blocco da solo.

> **Approfondimenti**  
> Per una guida pratica complementare incentrata sulla privacy e dedicata al mining domestico (inclusi l'alimentazione a 240 V e il riutilizzo del calore), alle pool senza account e senza KYC, ai pagamenti schermati, al mining ospitato e al noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della community.

## In breve

* Zcash usa [Equihash](/zcash-tech/equihash) proof of work. Gli ASIC dominano la rete, quindi le GPU sono usate soprattutto per hobby e test.
* È raro che il mining in solitaria trovi un blocco con configurazioni piccole. Una pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo di Zcash portafoglio per ricevere i pagamenti, hardware per il mining e software di mining (oppure il dashboard integrato nell'ASIC).
* Se la pool lo supporta, preferisci gli indirizzi unificati (`u1…`) per i pagamenti schermati. Scherma al più presto i pagamenti trasparenti.
* Le pool variano per commissione (in genere 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES ecc.), pagamento minimo, supporto per i pagamenti schermati e posizione del server.
* Verifica prima la redditività: il costo dell'elettricità, il costo dell'hardware e il prezzo di ZEC determinano se il mining conviene.
* Opzione avanzata: esegui il tuo nodo Zebra e fai mining tramite il suo RPC `getblocktemplate`.

## Spiegazione di base

Il mining è il processo con cui vengono creati nuovi blocchi di Zcash. I miner competono per risolvere un rompicapo Equihash; la prima soluzione valida aggiunge il blocco successivo e fa guadagnare la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma con la rete di oggi una singola macchina domestica avrebbe quasi sempre poche possibilità di vincere da sola.

Una pool di mining risolve il problema. La pool assegna a ogni miner parti più piccole del lavoro, chiamate share. Ogni share accettata dimostra che hai contribuito con hashrate. Quando un miner della pool trova un blocco, la ricompensa viene suddivisa in base alle share e tu ricevi automaticamente il pagamento quando il tuo saldo supera il minimo stabilito dalla pool.

La configurazione prevede cinque parti, descritte passo dopo passo qui sotto:

1. Un indirizzo di portafoglio per ricevere i pagamenti.
2. Hardware: soprattutto un ASIC Equihash (GPU solo per hobby e test).
3. Una pool (sono disponibili opzioni con o senza account).
4. Software di mining collegato al server Stratum della pool, con `YOUR_ADDRESS.WORKER_NAME` come nome utente.
5. Monitoraggio: share accettate, hashrate, temperatura e saldo non pagato.

## Introduzione

Zcash (ZEC) è una criptovaluta incentrata sulla privacy che usa l'algoritmo proof of work Equihash per il mining. Il mining di Zcash consiste nell'usare potenza di calcolo per risolvere problemi matematici complessi, convalidare le transazioni e proteggere la rete in cambio di ZEC ricompense. Data l'elevata difficoltà della rete, il mining in solitaria è sconsigliato alla maggior parte degli utenti. Unirti a una pool di mining è il modo migliore per ottenere ricompense regolari, combinando la tua potenza di calcolo con quella degli altri.

Questa guida si concentra sul mining di Zcash con hardware personale. Gli ASIC sono molto più efficienti delle GPU. Verifica la redditività con uno strumento come [WhatToMine](https://whattomine.com/) o con il calcolatore di [minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC cambiano il risultato. Il mining potrebbe non essere redditizio per tutti; informati sulle normative locali e sulle tariffe energetiche.

### Tempo di blocco e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo di blocco previsto da 75 secondi a 25 secondi (3.456 blocchi al giorno) e fissa il sussidio per blocco a 0,52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0,4167 ZEC), il 12% a un fondo controllato dai detentori della valuta e l'8% a Zcash Community Grants. L'emissione giornaliera resta all'incirca invariata rispetto a prima di NU7, perché i blocchi arrivano tre volte più spesso. L'intervallo tra gli halving è di 5.040.000 blocchi. Consulta [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) per il programma completo.

Per un miner significa che i blocchi e le share della pool arrivano più spesso, ma con una ricompensa minore ciascuno. La quota prevista della ricompensa giornaliera dipende comunque dal tuo hashrate rispetto a quello dell'intera rete.

## Requisiti

### Hardware

**Mining con ASIC (consigliato):**

- ASIC compatibili con Equihash, come Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o i modelli precedenti della serie Z15.
- Gli ASIC Equihash attuali di dimensioni standard richiedono in genere un circuito dedicato da 200–240 V (simile a quello per un'asciugatrice). Prevedi un carico continuo e un'installazione elettrica adeguata.
- Queste macchine sono rumorose (~75 dB) e producono molto calore. Sono adatte a spazi dedicati come garage, laboratori o ambienti esterni. Nei mesi più freddi puoi riutilizzare il calore per riscaldare gli ambienti.
- Acquista da fonti affidabili. Sono in sviluppo unità domestiche più piccole e a basso consumo; verifica le specifiche prima dell'acquisto.

**Mining con GPU (solo per hobby e test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad esempio RTX 3060 o simili).
- Sono molto meno efficienti degli ASIC. Le configurazioni con più GPU possono raggiungere hashrate modesti, ma non sono competitive in termini di redditività.
- Servono una scheda madre adatta, un alimentatore sufficientemente potente e un buon sistema di raffreddamento.

**In generale:** connessione Internet stabile e computer per configurare e monitorare. Gli ASIC dominano la rete.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (Ubuntu è consigliato per la sua stabilità).
- **Software di mining:**
  - Per gli ASIC: usa il firmware e il dashboard integrati del produttore (ad esempio, l'interfaccia web di Bitmain).
  - Per le GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (incentrato su NVIDIA). Scarica dai repository ufficiali di GitHub (ad esempio github.com/Lolliedieb/lolMiner-releases).
- **Portafoglio:** un portafoglio Zcash per ricevere i pagamenti. Opzioni consigliate:
  - Schermato / unificato: ZODL Wallet, Zingo (dispositivi mobili/desktop), Zkool (mobile/desktop).
  - Se la pool li supporta, preferisci gli indirizzi unificati (`u1…`) per i pagamenti schermati.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici, ma offrono meno privacy: scherma i fondi al più presto.
  - Scarica da [wallets](/using-zcash/wallets). Fai un backup sicuro della tua frase mnemonica.

### Altro

- **Elettricità:** calcola attentamente i costi. Un ASIC Z15 Pro assorbe ~2,8 kW in modo continuo.
- **Antivirus:** disattivalo durante la configurazione, perché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** le monete appena minate non hanno uno storico di acquisto on-chain. Possono comunque esserci tracce off-chain, come i dati di acquisto dell'hardware, le bollette elettriche e l'indirizzo IP usato per collegarti alla pool. Quando possibile, preferisci pool senza account e pagamenti schermati.

## Guida passo dopo passo per unirti a una pool di mining

### Passaggio 1: configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito ufficiale di Zcash [wallets](/using-zcash/wallets).
2. Crea un nuovo portafoglio e fai un backup sicuro della tua frase mnemonica.
3. Genera un indirizzo di ricezione. Se la pool li supporta, preferisci un indirizzo unificato (`u1…`) per i pagamenti schermati. Annotalo.
4. Se usi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma i fondi al più presto.

### Passaggio 2: prepara l'hardware

**Per gli ASIC:**

1. Collega l'ASIC a un circuito di alimentazione adatto da 200–240 V e a una connessione Ethernet.
2. Trova il suo indirizzo IP usando uno scanner di rete o lo strumento del produttore.
3. Accedi al dashboard web (le credenziali predefinite spesso sono root/root: cambiale).

**Per le GPU (solo per hobby):**

1. Installa le GPU nel PC e aggiorna i driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Se hai esperienza, esegui l'overclock (usa MSI Afterburner per la stabilità; punta a +100-200 di clock del core e -500 di memoria per migliorare l'efficienza).

> **Attenzione:** assicurati che la ventilazione sia adeguata. Il mining genera molto calore. Inizia con poco per fare una prova.

### Passaggio 3: scegli una pool di mining e unisciti

Le pool di mining distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli in base alle commissioni (in genere 0–3%), al metodo di pagamento, al pagamento minimo, al supporto per indirizzi schermati/unificati, alla posizione del server (per ridurre la latenza), all'affidabilità e all'eventuale obbligo di account o KYC.

**Pool usate dalla community.** Le commissioni, i pagamenti minimi e le regole cambiano: verificali sul sito di ogni pool.

- **2Miners** (zec.2miners.com): commissione ~1%, PPLNS (è disponibile anche l'opzione solo), nessuna registrazione richiesta.
- **F2Pool** (zec.f2pool.com): modello simile a PPS+, supporto per più valute.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server in tutto il mondo.
- **AntPool** (zec.antpool.com): associata a Bitmain, adatta agli ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool professionale di mining Zcash gestita da Foundry Digital. Usa pagamenti PPLNS e offre tracciamento trasparente delle ricompense e supporto di livello aziendale. È più adatta a miner istituzionali e a chi usa ASIC su larga scala; richiede la verifica dell'account.
- **Luxor**: pool affermata con opzioni FPPS.
- **Sovright** (mining.sovright.com): una pool Zcash basata su Stratum V2, attualmente attiva come testnet pubblica. Non effettua ancora pagamenti ZEC reali, quindi usala per testare la configurazione, non per guadagnare. Consulta la sezione dedicata qui sotto per i dettagli.
- Altre: Kryptex Pool, Sluicey e pool più piccole senza account.

Per un elenco di pool incentrato sulla privacy che mette al primo posto quelle senza account e senza KYC (incluse le opzioni con coinbase schermata o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando possibile, preferisci le pool più piccole per sostenere la decentralizzazione. Verifica sempre gli endpoint Stratum, le commissioni e le regole di pagamento aggiornati sul sito della pool.

1. Visita il sito della pool (oppure annota l'indirizzo Stratum per le pool senza account).
2. Crea un account se richiesto, oppure usa direttamente l'indirizzo del tuo portafoglio.
3. Aggiungi l'indirizzo di portafoglio Zcash per ricevere i pagamenti.
4. Annota il server Stratum e la porta della pool per la tua regione.

### Passaggio 4: installa e configura il software di mining

**Per gli ASIC (esempio: Bitmain Antminer):**

1. Accedi al dashboard web.
2. Vai su Miner Configuration.
3. Aggiungi i dettagli della pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oppure l'endpoint consigliato dalla pool)
   - Nome utente: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (oppure quella indicata dalla pool)
4. Salva e riavvia il miner.

**Per le GPU (esempio: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta il nome di un worker. Quando disponibili, usa i server regionali (ad esempio `eu.zec.2miners.com:1010`).

**Per altri software (ad esempio GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prova:** esegui il miner per 10–15 minuti; controlla nella console le share accettate e l'hashrate.

### Passaggio 5: avvia il mining e monitora

1. Avvia il miner: si collegherà alla pool e inizierà a inviare share.
2. Monitora tramite:
   - Dashboard della pool (per le pool senza account, cerca l'indirizzo del portafoglio): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori e temperatura (mantienila entro i limiti del produttore).
   - Strumenti: usa HiveOS o SimpleMining OS per gestire la macchina da remoto.
3. Pagamenti: la maggior parte delle pool paga automaticamente quando raggiungi il minimo (ad esempio, 0,05 ZEC). Controlla le regole della pool.

### Monitoraggio della pool Foundry Zcash

Per chi usa la pool Foundry Zcash:

- Monitora le prestazioni del miner tramite il dashboard della pool Foundry.
- Controlla:
  - Worker attivi
  - Hashrate segnalato
  - Share accettate
  - Ricompense stimate
  - Stato dei pagamenti

Poiché Foundry usa un modello di ricompensa PPLNS, le ricompense del mining dipendono dalle share contribuite durante la finestra di ricompensa della pool, non solo dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate indicato dal dashboard dell'ASIC con quello segnalato da Foundry.
- Verifica la presenza di share rifiutate o obsolete e di instabilità della connessione.
- Mantieni stabile la connessione di rete, perché le interruzioni riducono le share inviate e le potenziali ricompense.

## Altri modi per ottenere hashrate

- **Mining ospitato:** possiedi la macchina, mentre una struttura si occupa dell'alimentazione, del raffreddamento e spesso delle riparazioni. Scegli comunque la pool e l'indirizzo di pagamento. Consulta [minezec.org hosted mining](https://minezec.org/hosting/).
- **Noleggio di hashrate:** noleggia hashrate Equihash su un marketplace e indirizzalo a una pool. Non devi ospitare l'hardware, ma i costi possono superare i guadagni e i prezzi variano. Consulta [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: pool di testnet e rete di relay

Sovright (sovright.com) gestisce una pool di mining Stratum V2 e una rete separata di relay per i blocchi. Svolgono funzioni diverse, quindi sono descritte separatamente qui sotto.

### Pool di mining (mining.sovright.com)

La pool di Sovright opera su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per testare la configurazione del miner, non per guadagnare.

- Non serve un account per iniziare. Collega alla pool un miner Equihash con CPU o ASIC e le tue share compariranno su un dashboard live.
- Sovright pubblica anche un proxy Stratum V2 open source per chi vuole scegliere i propri modelli di blocco invece di accettare semplicemente i job della pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Collega il miner al proxy anziché direttamente alla pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nome worker come `yourname.rig1`.

- La pagina sulla trasparenza di Sovright dichiara una politica di inclusione di tutte le transazioni schermate, a differenza di alcune pool che le escludono. Ogni blocco riceve un'attestazione firmata che consente di verificare autonomamente la politica.
- Crea un account su mining.sovright.com (accedi con Google o tramite email) per monitorare i tuoi worker invece dei dati di esempio del dashboard.

### Rete di relay (relay.sovright.com)

Sovright gestisce separatamente una rete pubblica di relay per i blocchi sulla mainnet Zcash. Quando una pool trova un blocco, la velocità con cui quel blocco raggiunge il resto della rete determina quanto spesso viene orfanizzato, cioè perde la corsa di propagazione e la relativa ricompensa va persa. Il relay inoltra i blocchi in quattro regioni usando il relay compatto dei blocchi con correzione degli errori in avanti.

Il dashboard pubblico mostra l'effetto in tempo reale: i blocchi raggiungono le regioni collegate al relay in molto meno della metà del tempo impiegato dalla normale diffusione peer-to-peer, e il dashboard monitora il tasso di orfanizzazione in tempo reale sulla rete.

Questa infrastruttura è destinata agli operatori delle pool, non ai singoli miner. Il repository open source di infrastruttura per il mining di Sovright documenta un gateway relay submitblock che inoltra più rapidamente i blocchi trovati alla mesh rispetto al P2P nativo. Per collegarti, contatta direttamente Sovright (support@sovright.com) per ottenere gli indirizzi dei peer relay e una chiave di autenticazione.

## Mining con il tuo nodo Zebra

Tutto quanto detto finora indirizza il tuo miner verso la pool di qualcun altro. L'altra possibilità è gestire un nodo per conto tuo e far sì che il software di mining gli chieda il lavoro. Poiché zcashd si è fermato il 18 luglio 2026, questo significa usare [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è limitato e specifico: crea modelli di blocco e accetta i blocchi risolti tramite la sua interfaccia RPC. L'hashing viene eseguito dal software di mining, mentre la condivisione dei premi tra più miner è compito del software della pool. La possibilità di trovare un blocco facendo mining in solitaria dipende dalla tua quota dell'hash rate della rete; questa sezione non cerca di stimarla. Per questo l'introduzione di questa pagina non consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Mining Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), nella versione dell'8 ottobre 2026. I nomi delle chiavi e i valori predefiniti cambiano tra una versione e l'altra, quindi consulta il Book prima di farci affidamento.

### Imposta l'indirizzo che riceve il premio

Crea un file di configurazione con le impostazioni predefinite, poi modificalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

È necessario un indirizzo del miner ([Book: indirizzo del miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accetta un indirizzo trasparente P2PKH o P2SH, un indirizzo Sapling oppure un Unified Address. Per uno Unified Address con più di un receiver, il Book dice che Zebra paga un solo receiver, "preferendo Orchard, poi Sapling, infine quello trasparente".

Due chiavi facoltative vanno nella stessa sezione `[mining]`:

| Chiave | Funzione | Limite |
|---|---|---|
| `extra_coinbase_data` | Aggiunge un tag pubblico, per esempio il nome di una pool, all'input coinbase di ogni blocco che mineri, dopo il marker di Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Oltre questo limite, "Zebra si rifiuta di avviarsi" |
| `miner_memo` | Aggiunge un memo schermato all'output del premio. A differenza di `extra_coinbase_data`, non è pubblico: può leggerlo solo chi ha le chiavi di visualizzazione dell'indirizzo ricevente ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Funziona solo se il premio va a un receiver schermato. Con un indirizzo trasparente "non ha effetto, senza segnalarlo" |

### Apri la porta RPC

Il software di mining comunica con Zebra tramite JSON-RPC, che resta disattivato finché non gli fornisci un indirizzo su cui mettersi in ascolto ([Book: sezione RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 è la porta RPC standard su Mainnet. `127.0.0.1` mantiene la porta raggiungibile solo dalla stessa macchina.

Dalla versione 2.0.0, Zebra protegge la porta RPC con un cookie, usando un metodo simile a quello impiegato da zcashd. Zebra scrive il cookie all'avvio dell'endpoint RPC e lo elimina allo spegnimento. Per impostazione predefinita, il file si trova nella directory cache di Zebra, per esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e quindi l'unica autenticazione della porta RPC: chiunque riesca a raggiungerla può effettuare chiamate.

### Avvia Zebra e lascia che completi la sincronizzazione

```bash
zebrad
```

Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi che la sincronizzazione sia terminata. Quando lo è, il log mostra `sync_percent=100.000%` ([Book: eseguire Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). La sezione [Zebra Full Node](/zcash-tech/zebra-full-node) tratta i requisiti hardware e lo spazio su disco.

### Verifica con getblocktemplate

`getblocktemplate` è la chiamata che il software di mining usa per ottenere il lavoro, quindi è anche il test più rapido ([Book: verifica della configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sostituisci `__cookie__:PASSWORD` con il contenuto del tuo file cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configurazione funzionante restituisce un oggetto `result` con i campi necessari a un miner, tra cui `previousblockhash`, `coinbasetxn`, `target` e `height`. Se hai impostato `extra_coinbase_data`, il Book spiega come trovare il tuo tag in `coinbasetxn.data`.

### Indirizza il software di mining al nodo

Fornisci al software di mining o alla pool l'endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password del cookie. Il Book dice che Zebra "supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining" ([Book: gestire una pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Prima di scegliere il software, tieni presenti queste due note del Book:

- **s-nomp serve solo per i test.** Il Book definisce "sperimentale" la sua configurazione di s-nomp e dice che s-nomp "non è compatibile con NU5, quindi alcune funzioni di mining sono disabilitate". La sua [guida a Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp "non è stato aggiornato ufficialmente per NU5 o gli aggiornamenti di rete successivi" e indirizza chi mina in produzione a software per pool compatibile con gli aggiornamenti attuali.
- **Zebra include uno stack già pronto.** Il repository Zebra contiene una configurazione Compose di Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) che avvia Zebra insieme a una pool di mining e, se lo chiedi, a un miner CPU. La pool inclusa è s-nomp e si avvia su Testnet, a meno che tu non la modifichi: usala quindi per capire come interagiscono i vari componenti.

### Il percorso con Docker

Il percorso più breve indicato dal Book usa l'immagine `zfnd/zebra` Docker, passando l'indirizzo e la porta RPC come variabili d'ambiente ([Book: mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Il comando qui sotto è quello del Book con una modifica: pubblica la porta RPC solo sull'indirizzo di loopback dell'host, così le altre macchine non possono raggiungerla.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Questo avvia un nodo Mainnet, pubblica la porta P2P (8233) sull'host Docker e rende la porta RPC (8232) raggiungibile solo dall'host stesso. Stampa il cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** È l'indirizzo su cui Zebra si mette in ascolto all'interno del container. Docker inoltra una porta pubblicata all'interfaccia di rete del container, quindi un Zebra in ascolto su `127.0.0.1` all'interno del container non riceverebbe la connessione, nemmeno dall'host. È il `127.0.0.1:` davanti a `-p` a mantenere la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, aprendola su tutte le interfacce di rete dell'host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce a Zebra di avviarsi su Testnet, e viceversa.

Pagare i miner e gestire il portafoglio esula da questa sezione. Per la parte relativa al portafoglio, consulta [Zallet](/zcash-tech/zallet).

## Consigli e buone pratiche

- **Redditività:** usa i calcolatori (WhatToMine, [calcolatore di minezec.org](https://minezec.org/calculator/)). I numeri cambiano in base al prezzo di ZEC, all'hash rate della rete e alle tariffe elettriche. Uno Z15 Pro è il modello di riferimento attuale per le stime.
- **Privacy:** preferisci gli indirizzi Unified (`u1…`) e le pool senza account. Schermare tempestivamente i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** usa password robuste e attiva la 2FA sulle pool e sui portafogli. Non condividere mai le chiavi private. Cambia le credenziali predefinite degli ASIC.
- **Risoluzione dei problemi:** se non ricevi share, controlla il firewall, l'antivirus e la configurazione. Partecipa a forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** confronta l'hash rate indicato dalla dashboard dell'ASIC con quello riportato dalla pool. Esamina le share rifiutate o obsolete. Mantieni una connessione stabile.
- **Ambiente:** il mining consuma energia; se possibile, usa fonti rinnovabili. Riutilizzare il calore può compensare parte dei costi nei climi più freddi.
- **Aggiornamenti:** Zcash continua a evolversi. Consulta le fonti ufficiali per gli aggiornamenti della rete.

## Pagine correlate

- [Zcash Pool di mining](/using-zcash/zcash-mining-pools) — elenchi e confronti tra pool
- [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) — premi dei blocchi ed emissione
- [Portafogli](/using-zcash/wallets) — scegli un portafoglio per ricevere i pagamenti
- [Zebra Full Node](/zcash-tech/zebra-full-node) — gestisci un nodo per conto tuo
- [minezec.org](https://minezec.org/) — guida pratica al mining incentrata sulla privacy (a casa, ospitato, a noleggio, pool senza account)
