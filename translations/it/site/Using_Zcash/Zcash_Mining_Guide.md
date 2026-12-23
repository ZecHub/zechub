<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Zcash Guida al mining: unisciti a una pool di mining con hardware personale

Collega il tuo Equihash ASIC (o una GPU per hobby) a una pool, condividi il lavoro con altri miner e ricevi ZEC pagamenti regolari invece di aspettare anni per trovare un blocco da solo.

> **Approfondimenti**  
> Per una guida complementare incentrata sulla privacy e dedicata al mining domestico (inclusi alimentazione a 240 V e riutilizzo del calore), alle pool senza account e senza KYC, ai pagamenti schermati, al mining ospitato e al noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della community.

## In breve

* Zcash usa [Equihash](/zcash-tech/equihash) proof of work. Gli ASIC dominano la rete, quindi le GPU sono usate principalmente per hobby e test.
* Il mining da soli trova raramente un blocco con configurazioni di piccole dimensioni. Una pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo del Zcash portafoglio per ricevere i pagamenti, hardware per il mining e software per il mining (oppure la dashboard integrata nell'ASIC).
* Per i pagamenti schermati, preferisci gli indirizzi unificati (`u1…`) quando la pool li supporta. Scherma prontamente i pagamenti trasparenti.
* Le pool differiscono per commissioni (di solito 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES e così via), pagamento minimo, supporto per i pagamenti schermati e posizione del server.
* Prima controlla la redditività: il costo dell'elettricità, il costo dell'hardware e il prezzo di ZEC determinano se il mining conviene.
* Opzione avanzata: esegui il tuo nodo Zebra e fai mining tramite il suo RPC `getblocktemplate`.

## Spiegazione di base

Il mining è il processo con cui vengono creati nuovi blocchi Zcash. I miner competono per risolvere un rompicapo Equihash; la prima soluzione valida aggiunge il blocco successivo e fa guadagnare la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma con la rete attuale una singola macchina domestica vincerebbe da sola quasi mai.

Una pool di mining risolve questo problema. La pool assegna a ogni miner lavori più piccoli, chiamati share. Ogni share accettata dimostra che hai contribuito con il tuo hashrate. Quando un miner della pool trova un blocco, la ricompensa viene suddivisa in base alle share e ricevi automaticamente il pagamento quando il tuo saldo supera il minimo previsto dalla pool.

La configurazione si compone di cinque parti, illustrate passo per passo qui sotto:

1. Un indirizzo del portafoglio per ricevere i pagamenti.
2. Hardware: principalmente un ASIC Equihash (GPU solo per hobby e test).
3. Una pool (sono disponibili opzioni con o senza account).
4. Software per il mining collegato al server stratum della pool, con `YOUR_ADDRESS.WORKER_NAME` come nome utente.
5. Monitoraggio: share accettate, hashrate, temperatura e saldo non pagato.

## Introduzione

Zcash (ZEC) è una criptovaluta incentrata sulla privacy che usa l'algoritmo proof of work Equihash per il mining. Il mining di Zcash consiste nell'usare potenza di calcolo per risolvere complessi problemi matematici, convalidare le transazioni e proteggere la rete in cambio di ricompense ZEC. A causa dell'elevata difficoltà della rete, il mining da soli non è consigliato alla maggior parte degli utenti. Unirsi a una pool di mining è il modo migliore per ottenere ricompense regolari, combinando il tuo hashrate con quello degli altri.

Questa guida spiega come fare mining di Zcash con hardware personale. Gli ASIC sono molto più efficienti delle GPU. Controlla la redditività con uno strumento come [WhatToMine](https://whattomine.com/) o con il calcolatore di [minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC cambiano il risultato. Il mining potrebbe non essere redditizio per tutti; informati sulle normative locali e sulle tariffe energetiche.

### Tempo dei blocchi e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo obiettivo dei blocchi da 75 secondi a 25 secondi (3.456 blocchi al giorno) e fissa il sussidio per blocco a 0,52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0,4167 ZEC), il 12% a un fondo controllato dai coinholder e l'8% a Zcash Community Grants. L'emissione giornaliera resta più o meno la stessa di prima di NU7, perché i blocchi vengono prodotti tre volte più spesso. L'intervallo tra gli halving è di 5.040.000 blocchi. Consulta la [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) per il calendario completo.

Per un miner, questo significa che i blocchi e le share della pool arrivano più spesso, ma ciascuno offre una ricompensa minore. La tua quota prevista della ricompensa giornaliera dipende comunque dal tuo hashrate rispetto a quello dell'intera rete.

## Requisiti

### Hardware

**Mining con ASIC (consigliato):**

- ASIC compatibili con Equihash, come l'Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o i modelli precedenti della serie Z15.
- Gli ASIC Equihash attuali di dimensioni standard richiedono in genere un circuito dedicato da 200–240 V (simile a una presa per asciugatrice). Prevedi un carico continuo e un'installazione elettrica adeguata.
- Queste macchine sono rumorose (~75 dB) e producono molto calore. Sono adatte a spazi dedicati come garage, officine o ambienti esterni. Nei mesi più freddi, il calore può essere riutilizzato per riscaldare gli ambienti.
- Acquista da fonti affidabili. Sono in fase di sviluppo unità domestiche più piccole e con consumi inferiori; verifica le specifiche prima dell'acquisto.

**Mining con GPU (solo per hobby e test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad esempio, RTX 3060 o simili).
- Sono molto meno efficienti degli ASIC. Le configurazioni con più GPU possono raggiungere hashrate modesti, ma non sono competitive in termini di redditività.
- Servono una scheda madre adatta, un alimentatore sufficientemente potente e un buon sistema di raffreddamento.

**Generale:** una connessione internet stabile e un computer per la configurazione e il monitoraggio. Gli ASIC dominano la rete.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (Ubuntu consigliato per la stabilità).
- **Software per il mining:**
  - Per gli ASIC: usa il firmware e la dashboard integrati del produttore (ad esempio, l'interfaccia web di Bitmain).
  - Per le GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (specifico per NVIDIA). Scarica dai repository ufficiali di GitHub (ad esempio github.com/Lolliedieb/lolMiner-releases).
- **Portafoglio:** un portafoglio Zcash per ricevere i pagamenti. Consigliati:
  - Schermato/unificato: ZODL Wallet, Zingo (mobile/desktop), Zkool (mobile/desktop).
  - Per i pagamenti schermati, preferisci un indirizzo unificato (`u1…`) quando la pool lo supporta.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici, ma offrono meno privacy: scherma i fondi prontamente.
  - Scarica da [wallets](/using-zcash/wallets). Fai una copia di backup della frase mnemonica e conservala in modo sicuro.

### Altro

- **Elettricità:** calcola attentamente i costi. Un Z15 Pro assorbe ~2,8 kW in modo continuo.
- **Antivirus:** disattivalo durante la configurazione, perché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** le monete appena minate non hanno una cronologia di acquisto on-chain. Possono comunque esistere tracce off-chain (registrazioni dell'acquisto dell'hardware, bollette dell'elettricità, indirizzo IP comunicato alla pool). Quando è pratico, preferisci pool senza account e pagamenti schermati.

## Guida passo per passo per unirti a una pool di mining

### Passaggio 1: configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito web ufficiale di Zcash [wallets](/using-zcash/wallets).
2. Crea un nuovo portafoglio e fai una copia di backup della frase mnemonica, conservandola in modo sicuro.
3. Genera un indirizzo per ricevere i fondi. Se la pool lo supporta, preferisci un indirizzo unificato (`u1…`) per i pagamenti schermati. Annotalo.
4. Se usi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma prontamente i fondi.

### Passaggio 2: prepara il tuo hardware

**Per gli ASIC:**

1. Collega l'ASIC a un circuito elettrico adatto da 200–240 V e alla rete Ethernet.
2. Trova il suo indirizzo IP usando uno scanner di rete o lo strumento del produttore.
3. Accedi alla dashboard web (le credenziali predefinite sono spesso root/root: cambiale).

**Per le GPU (solo per hobby):**

1. Installa le GPU nel PC e aggiorna i driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Se hai esperienza, aumenta la frequenza (usa MSI Afterburner per la stabilità; punta a +100-200 di clock del core e -500 di memoria per migliorare l'efficienza).

> **Attenzione:** assicurati che la ventilazione sia adeguata. Il mining genera molto calore. Inizia con poco per fare una prova.

### Passaggio 3: scegli una pool di mining e unisciti

Le pool di mining distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli in base alle commissioni (di solito 0–3%), al metodo di pagamento, al pagamento minimo, al supporto per pagamenti schermati/unificati, alla posizione del server (per ridurre la latenza), all'affidabilità e alla necessità di un account o del KYC.

**Pool usate dalla community.** Commissioni, pagamenti minimi e regole cambiano: verificali sul sito di ciascuna pool:

- **2Miners** (zec.2miners.com): commissione ~1%, PPLNS (disponibile anche l'opzione solo), nessuna registrazione richiesta.
- **F2Pool** (zec.f2pool.com): modello simile a PPS+, supporto per più coin.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server in tutto il mondo.
- **AntPool** (zec.antpool.com): associata a Bitmain, adatta agli ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool professionale di mining Zcash di Foundry Digital. Usa pagamenti PPLNS, offre un monitoraggio trasparente delle ricompense e supporto di livello enterprise. È più adatta ai miner istituzionali e a chi usa ASIC su larga scala; richiede la verifica dell'account.
- **Luxor**: pool consolidata con opzioni FPPS.
- **Sovright** (mining.sovright.com): pool Zcash basata su Stratum V2, gestita come testnet pubblica. Per ora non offre pagamenti ZEC, quindi considerala un modo per testare la tua configurazione e non una fonte di guadagno. Consulta la sezione dedicata qui sotto per i dettagli.
- Altre: Kryptex Pool, Sluicey e pool più piccole senza account.

Per un elenco di pool orientato alla privacy che presenta per prime quelle senza account e senza KYC (comprese le opzioni con coinbase schermata o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando è pratico, preferisci le pool più piccole per sostenere la decentralizzazione. Verifica sempre gli endpoint stratum aggiornati, le commissioni e le regole sui pagamenti sul sito della pool.

1. Visita il sito web della pool (oppure annota l'indirizzo stratum per le pool senza account).
2. Crea un account, se richiesto, oppure usa semplicemente l'indirizzo del tuo portafoglio.
3. Aggiungi l'indirizzo del tuo portafoglio Zcash per ricevere i pagamenti.
4. Annota il server stratum e la porta della pool per la tua area geografica.

### Passaggio 4: installa e configura il software per il mining

**Per gli ASIC (esempio: Bitmain Antminer):**

1. Accedi alla dashboard web.
2. Vai a Miner Configuration.
3. Aggiungi i dettagli della pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (o l'endpoint consigliato dalla pool)
   - Nome utente: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (o quella indicata dalla pool)
4. Salva e riavvia il miner.

**Per le GPU (esempio: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta un nome per il worker. Se disponibili, usa i server regionali (ad esempio, `eu.zec.2miners.com:1010`).

**Per altri software (ad esempio, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prova:** avvia il software per 10–15 minuti; controlla nella console le share accettate e l'hashrate.

### Passaggio 5: avvia il mining e monitora

1. Avvia il miner: si collegherà alla pool e inizierà a inviare share.
2. Monitora tramite:
   - Dashboard della pool (cerca l'indirizzo del portafoglio per le pool senza account): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori e temperatura (mantienila entro i limiti indicati dal produttore).
   - Strumenti: usa HiveOS o il sistema operativo SimpleMining per gestire da remoto le macchine per il mining.
3. Pagamenti: la maggior parte delle pool paga automaticamente quando raggiungi il minimo (ad esempio, 0,05 ZEC). Controlla le regole della pool.

### Monitoraggio della pool Foundry Zcash

Per chi usa la pool Foundry Zcash:

- Monitora le prestazioni del miner tramite la dashboard della pool Foundry.
- Controlla:
  - Worker attivi
  - Hashrate segnalato
  - Share accettate
  - Ricompense stimate
  - Stato dei pagamenti

Poiché Foundry usa un modello di ricompensa PPLNS, le ricompense del mining dipendono dalle share contribuite durante la finestra di ricompensa della pool e non soltanto dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate mostrato dalla dashboard dell'ASIC con quello segnalato da Foundry.
- Verifica la presenza di share rifiutate o obsolete e di problemi di connessione.
- Mantieni stabile la connessione di rete, perché le interruzioni riducono le share inviate e le potenziali ricompense.

## Altri modi per ottenere hashrate

- **Mining ospitato:** possiedi la macchina; una struttura si occupa dell'alimentazione, del raffreddamento e spesso delle riparazioni. Scegli comunque la pool e l'indirizzo per i pagamenti. Consulta [il mining ospitato su minezec.org](https://minezec.org/hosting/).
- **Noleggio di hashrate:** noleggia hashrate Equihash su un marketplace e collegalo a una pool. Non devi ospitare l'hardware, ma i costi possono superare i guadagni e i prezzi variano. Consulta [il noleggio di hashrate su minezec.org](https://minezec.org/rental/).

## Sovright: pool di testnet e rete relay

Sovright (sovright.com) gestisce una pool di mining Stratum V2 e una rete relay di blocchi separata. Svolgono funzioni diverse, descritte separatamente qui sotto.

### Pool di mining (mining.sovright.com)

La pool di Sovright è attiva su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per testare la configurazione del tuo miner, non per guadagnare.

- Non serve un account per iniziare. Collega un miner Equihash con CPU o ASIC alla pool e le tue share appariranno su una dashboard live.
- Sovright pubblica anche un proxy Stratum V2 open source per i miner che vogliono scegliere i propri template dei blocchi invece di limitarsi a usare i lavori assegnati dalla pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Collega il tuo miner al proxy invece che direttamente alla pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nome worker come `yourname.rig1`.

- La pagina sulla trasparenza di Sovright dichiara una policy di inclusione di tutte le transazioni schermate, a differenza di alcune pool che le filtrano. Ogni blocco riceve un'attestazione firmata, così la policy può essere verificata in modo indipendente.
- Crea un account su mining.sovright.com (Google o accesso via email) per monitorare i tuoi worker invece dei dati di esempio mostrati nella dashboard.

### Rete relay (relay.sovright.com)

Sovright gestisce anche una rete pubblica di relay dei blocchi sulla mainnet Zcash. Quando una pool trova un blocco, la rapidità con cui raggiunge il resto della rete determina quanto spesso diventa orfano: perde la gara di propagazione e la relativa ricompensa va persa. Il relay inoltra i blocchi in quattro regioni usando il relay di blocchi compatti con correzione degli errori in avanti.

La dashboard pubblica mostra l'effetto in tempo reale: i blocchi nuovi raggiungono le regioni collegate al relay in molto meno della metà del tempo impiegato dal normale gossip peer-to-peer; inoltre, la dashboard monitora il tasso di blocchi orfani in tempo reale sulla rete.

Questa infrastruttura è per chi gestisce pool, non per i singoli miner. Il repository open source di mining-infra di Sovright documenta un gateway relay submitblock che diffonde i blocchi trovati nella rete mesh più rapidamente del P2P nativo. Per collegarti, contatta direttamente Sovright (support@sovright.com) per ricevere gli indirizzi dei peer relay e una chiave di autenticazione.

## Mining con il tuo nodo Zebra

Fin qui abbiamo indirizzato il tuo miner verso la pool di qualcun altro. L'altra possibilità è eseguire un nodo tu stesso e fare in modo che il software di mining gli chieda del lavoro. Poiché zcashd si è fermato il 18 luglio 2026, questo significa [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è circoscritto e specifico: crea modelli di blocco e accetta blocchi risolti tramite la sua interfaccia RPC. L'hashing viene eseguito dal software di mining, mentre la distribuzione delle ricompense tra più miner è compito del software della pool. La possibilità di trovare un blocco facendo mining in solitaria dipende dalla tua quota dell'hash rate della rete; questa sezione non cerca di stimarla. Ecco perché l'introduzione di questa pagina non consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Mining Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), nella versione dell'8 ottobre 2026. I nomi delle chiavi e i valori predefiniti cambiano tra le versioni, quindi consulta il Book prima di fare affidamento su uno di essi.

### Imposta l'indirizzo che riceve la ricompensa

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

Zebra accetta un indirizzo trasparente P2PKH o P2SH, un indirizzo Sapling oppure un Unified Address. Per un Unified Address con più di un receiver, il Book dice che Zebra paga un solo receiver, "preferendo Orchard, poi Sapling e infine gli indirizzi trasparenti".

Due chiavi facoltative vanno nella stessa sezione `[mining]`:

| Chiave | Funzione | Limite |
|---|---|---|
| `extra_coinbase_data` | Aggiunge un tag pubblico, per esempio il nome di una pool, all'input coinbase di ogni blocco che mineri, dopo il marcatore di Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Oltre questo limite, "Zebra rifiuta di avviarsi" |
| `miner_memo` | Aggiunge un memo schermato all'output della ricompensa. A differenza di `extra_coinbase_data`, non è pubblico: solo chi possiede una chiave di visualizzazione per l'indirizzo ricevente può leggerlo ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Funziona solo se la ricompensa va a un receiver schermato. Con un indirizzo trasparente "non ha effetto, senza avvisi" |

### Apri la porta RPC

Il software di mining comunica con Zebra tramite JSON-RPC, che rimane disattivato finché non specifichi un indirizzo su cui mettersi in ascolto ([Book: sezione RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 è la porta RPC standard su Mainnet. `127.0.0.1` mantiene la porta raggiungibile solo dalla stessa macchina.

Dalla versione Zebra 2.0.0, una cookie protegge la porta RPC, con un metodo simile a quello usato da zcashd. Zebra scrive la cookie all'avvio dell'endpoint RPC e la elimina all'arresto. Per impostazione predefinita, il file si trova nella directory cache di Zebra, per esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e, con esso, l'unico metodo di autenticazione della porta RPC: chiunque riesca a raggiungere la porta può quindi effettuare chiamate.

### Avvia Zebra e lascia che si sincronizzi

```bash
zebrad
```

Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi che la sincronizzazione sia completata. Quando lo è, il log mostra `sync_percent=100.000%` ([Book: esecuzione di zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). La sezione [Zebra Full Node](/zcash-tech/zebra-full-node) tratta l'hardware e lo spazio su disco.

### Verifica con getblocktemplate

`getblocktemplate` è la chiamata che il software di mining usa per ottenere lavoro, quindi è anche il test più rapido ([Book: verifica della configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Inserisci il contenuto del tuo file cookie al posto di `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configurazione funzionante restituisce un oggetto `result` con i campi necessari a un miner, tra cui `previousblockhash`, `coinbasetxn`, `target` e `height`. Se hai impostato `extra_coinbase_data`, il Book spiega come trovare il tuo tag in `coinbasetxn.data`.

### Indirizza il tuo software di mining al nodo

Fornisci al tuo software di mining o della pool l'endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password della cookie. Il Book dice che Zebra "supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining" ([Book: esecuzione di una pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Prima di scegliere il software, tieni presenti queste due note del Book:

- **s-nomp serve solo per i test.** Il Book definisce "sperimentale" la configurazione di s-nomp e dice che s-nomp "non è compatibile con NU5, quindi alcune funzioni di mining sono disattivate". La sua [guida a Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp "non è stato aggiornato ufficialmente per NU5 o per gli aggiornamenti di rete successivi" e indirizza i miner che operano in produzione verso software per pool compatibili con gli aggiornamenti attuali.
- **Zebra fornisce uno stack già pronto.** Il repository Zebra include una configurazione Compose di Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) che avvia Zebra insieme a una pool di mining e, se lo richiedi, a un miner per CPU. La pool inclusa è s-nomp e si avvia su Testnet, a meno che tu non la configuri diversamente: usala quindi per imparare come funzionano le varie parti.

### Il percorso Docker

Il percorso più breve del Book usa l'immagine `zfnd/zebra` Docker, passando l'indirizzo e la porta RPC come variabili d'ambiente ([Book: mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Il comando qui sotto è quello del Book con una modifica: pubblica la porta RPC solo sull'indirizzo di loopback dell'host, così gli altri computer non possono raggiungerla.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Questo avvia un nodo Mainnet, pubblica la porta P2P (8233) sull'host Docker e rende la porta RPC (8232) raggiungibile solo dall'host stesso. Stampa la cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** È l'indirizzo su cui Zebra è in ascolto all'interno del container. Docker inoltra una porta pubblicata all'interfaccia di rete del container, quindi una Zebra in ascolto su `127.0.0.1` all'interno del container non riceverebbe la connessione, nemmeno dall'host. È `127.0.0.1:` davanti a `-p` a tenere la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, aprendola su tutte le interfacce di rete dell'host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce a Zebra di avviarsi su Testnet, e viceversa.

Il pagamento dei miner e la gestione del portafoglio non rientrano in questa sezione. Per la parte relativa al portafoglio, consulta [Zallet](/zcash-tech/zallet).

## Consigli e buone pratiche

- **Redditività:** usa i calcolatori (WhatToMine, [calcolatore di minezec.org](https://minezec.org/calculator/)). I numeri cambiano in base al prezzo di ZEC, all'hash rate della rete e al costo dell'elettricità. Per le stime, il riferimento attuale è un Z15 Pro.
- **Privacy:** preferisci gli indirizzi unificati (`u1…`) e le pool senza account. Scherma prontamente i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** usa password robuste; attiva la 2FA sulle pool e nei portafogli. Non condividere mai le chiavi private. Cambia le credenziali predefinite degli ASIC.
- **Risoluzione dei problemi:** se non ricevi share, controlla il firewall, l'antivirus o eventuali errori nella configurazione. Partecipa a forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** confronta l'hash rate indicato dalla dashboard dell'ASIC con quello riportato dalla pool. Verifica se ci sono share rifiutate o obsolete. Mantieni una connessione stabile.
- **Ambiente:** il mining consuma energia; se possibile, usa fonti rinnovabili. Nei climi più freddi, riutilizzare il calore può compensare parte dei costi.
- **Aggiornamenti:** Zcash continua a evolversi. Consulta le fonti ufficiali per restare al corrente delle modifiche alla rete.

## Pagine correlate

- [Zcash Pool di mining](/using-zcash/zcash-mining-pools) — elenchi e confronti delle pool
- [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) — ricompense dei blocchi ed emissione
- [Portafogli](/using-zcash/wallets) — scegli un portafoglio per ricevere i pagamenti
- [Zebra Full Node](/zcash-tech/zebra-full-node) — esegui un nodo tuo
- [minezec.org](https://minezec.org/) — guida al mining orientata alla privacy (in casa, ospitato, a noleggio, pool senza account)
