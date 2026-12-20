<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Guida al mining: unisciti a una mining pool con hardware personale

Collega il tuo Equihash ASIC (o una GPU per hobby) a una pool, condividi il lavoro con altri miner e ricevi ZEC pagamenti regolari invece di aspettare anni per trovare un blocco da solo.

> **Approfondimenti**  
> Per una guida pratica complementare, incentrata sulla privacy e dedicata al mining domestico (inclusi l'alimentazione a 240 V e il riutilizzo del calore), alle pool senza account e senza KYC, ai pagamenti schermati, al mining ospitato e al noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della community.

## In breve

* Zcash usa [Equihash](/zcash-tech/equihash) proof of work. Gli ASIC dominano la rete, quindi le GPU sono usate soprattutto per hobby e test.
* Il mining in solitaria trova raramente un blocco con configurazioni di piccole dimensioni. Una pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo del portafoglio Zcash per ricevere i pagamenti, hardware per il mining e software per il mining (oppure la dashboard integrata nell'ASIC).
* Se la pool lo supporta, preferisci gli indirizzi unificati (`u1…`) per ricevere pagamenti schermati. Scherma tempestivamente i pagamenti trasparenti.
* Le pool si differenziano per commissione (in genere 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES, ecc.), pagamento minimo, supporto per pagamenti schermati e posizione dei server.
* Prima controlla la redditività: il prezzo dell'elettricità, il costo dell'hardware e il prezzo di ZEC determinano se il mining conviene.
* Opzione avanzata: esegui il tuo nodo Zebra e fai mining usando il suo RPC `getblocktemplate`.

## Spiegazione di base

Il mining è il processo con cui vengono creati nuovi blocchi Zcash. I miner competono per risolvere un rompicapo Equihash; la prima soluzione valida aggiunge il blocco successivo e fa guadagnare la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma con la rete di oggi una singola macchina domestica vincerebbe quasi mai da sola.

Una mining pool risolve questo problema. La pool assegna a ogni miner parti più piccole del lavoro, chiamate share. Ogni share accettata dimostra che hai contribuito con hashrate. Quando un miner della pool trova un blocco, la ricompensa viene divisa in base alle share e ricevi il pagamento automaticamente quando il tuo saldo supera il minimo della pool.

La configurazione si compone di cinque parti, descritte passo dopo passo qui sotto:

1. Un indirizzo del portafoglio per ricevere i pagamenti.
2. Hardware: soprattutto un ASIC Equihash (GPU solo per hobby e test).
3. Una pool (sono disponibili opzioni con account o senza account).
4. Software per il mining collegato al server stratum della pool, con `YOUR_ADDRESS.WORKER_NAME` come nome utente.
5. Monitoraggio: share accettate, hashrate, temperatura e saldo non pagato.

## Introduzione

Zcash (ZEC) è una criptovaluta incentrata sulla privacy che usa l'algoritmo proof of work Equihash per il mining. Il mining di Zcash consiste nell'usare potenza di calcolo per risolvere problemi matematici complessi, convalidare transazioni e proteggere la rete in cambio di ricompense ZEC. Data l'elevata difficoltà della rete, il mining in solitaria è sconsigliato alla maggior parte degli utenti. Unirsi a una mining pool è il modo migliore per ottenere ricompense regolari, combinando la tua potenza di calcolo con quella degli altri.

Questa guida si concentra sul mining di Zcash con hardware personale. Gli ASIC sono molto più efficienti delle GPU. Controlla la redditività con uno strumento come [WhatToMine](https://whattomine.com/) o con il [calcolatore di minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC cambiano il risultato. Il mining potrebbe non essere redditizio per tutti; informati sulle normative locali e sulle tariffe energetiche.

### Tempo dei blocchi e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo previsto per ogni blocco da 75 secondi a 25 secondi (3.456 blocchi al giorno) e fissa il sussidio per blocco a 0,52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0,4167 ZEC), il 12% a un fondo controllato dai detentori di coin e l'8% a Zcash Community Grants. L'emissione giornaliera rimane all'incirca uguale a quella precedente a NU7, perché i blocchi vengono prodotti tre volte più spesso. L'intervallo tra gli halving è di 5.040.000 blocchi. Consulta [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) per il calendario completo.

Per un miner significa che i blocchi e le share della pool arrivano più spesso, ma con una ricompensa più piccola ciascuno. La tua quota prevista della ricompensa giornaliera dipende comunque dal tuo hashrate rispetto a quello dell'intera rete.

## Requisiti

### Hardware

**Mining con ASIC (consigliato):**

- ASIC compatibili con Equihash, come l'Antminer Bitmain Z15 Pro (~840 kSol/s, ~2.780 W) o i modelli precedenti della serie Z15.
- Gli ASIC Equihash attuali di dimensioni standard richiedono in genere un circuito dedicato da 200–240 V (simile alla presa di un'asciugatrice). Considera il carico continuo e fai installare correttamente l'impianto elettrico.
- Queste macchine sono rumorose (~75 dB) e producono molto calore. Sono adatte a spazi dedicati come garage, laboratori o ambienti esterni. Nei mesi più freddi puoi riutilizzare il calore per riscaldare gli ambienti.
- Acquista da fonti affidabili. Sono in fase di sviluppo dispositivi domestici più piccoli e a basso consumo; verifica le specifiche prima di acquistare.

**Mining con GPU (solo per hobby e test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad esempio RTX 3060 o simili).
- Sono molto meno efficienti degli ASIC. Le configurazioni con più GPU possono raggiungere hashrate modesti, ma non sono competitive in termini di redditività.
- Servono una scheda madre adatta, un alimentatore sufficiente e un buon sistema di raffreddamento.

**In generale:** connessione internet stabile e un computer per la configurazione e il monitoraggio. Gli ASIC dominano la rete.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (si consiglia Ubuntu per la stabilità).
- **Software per il mining:**
  - Per gli ASIC: usa il firmware o la dashboard integrati del produttore (ad esempio, l'interfaccia web di Bitmain).
  - Per le GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (incentrato su NVIDIA). Scarica il software dai repository ufficiali di GitHub (ad esempio github.com/Lolliedieb/lolMiner-releases).
- **Portafoglio:** un portafoglio Zcash per ricevere i pagamenti. Opzioni consigliate:
  - Schermato / unificato: ZODL Wallet, Zingo (mobile/desktop), Zkool (mobile/desktop).
  - Se la pool li supporta, preferisci gli indirizzi unificati (`u1…`) per ricevere pagamenti schermati.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici, ma offrono meno privacy: scherma i fondi tempestivamente.
  - Scarica il portafoglio da [wallets](/using-zcash/wallets). Fai una copia di sicurezza della frase mnemonica e conservala al sicuro.

### Altro

- **Elettricità:** calcola attentamente i costi. Un Z15 Pro assorbe ~2,8 kW in modo continuativo.
- **Antivirus:** disattivalo durante la configurazione perché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** le coin appena estratte non hanno uno storico di acquisto on-chain. Possono comunque esistere segnali off-chain (registrazioni dell'acquisto dell'hardware, bollette elettriche, indirizzo IP comunicato alla pool). Quando possibile, preferisci pool senza account e pagamenti schermati.

## Guida passo dopo passo per unirti a una mining pool

### Passaggio 1: configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito ufficiale di Zcash [wallets](/using-zcash/wallets).
2. Crea un nuovo portafoglio e fai una copia di sicurezza della frase mnemonica, conservandola al sicuro.
3. Genera un indirizzo di ricezione. Se la pool li supporta, preferisci un indirizzo unificato (`u1…`) per ricevere pagamenti schermati. Annotalo.
4. Se usi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma tempestivamente i fondi.

### Passaggio 2: prepara l'hardware

**Per gli ASIC:**

1. Collega l'ASIC a un circuito di alimentazione adatto da 200–240 V e a Ethernet.
2. Trova il suo indirizzo IP con uno scanner di rete o con lo strumento del produttore.
3. Accedi alla dashboard web (le credenziali predefinite sono spesso root/root: cambiale).

**Per le GPU (solo per hobby):**

1. Installa le GPU nel PC e aggiorna i driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Se hai esperienza, esegui l'overclock (usa MSI Afterburner per garantire la stabilità; punta a +100-200 per il clock del core e -500 per la memoria, per migliorare l'efficienza).

> **Attenzione:** assicurati che ci sia una ventilazione adeguata. Il mining genera molto calore. Inizia con poco per fare una prova.

### Passaggio 3: scegli una mining pool e unisciti

Le mining pool distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli tenendo conto delle commissioni (in genere 0–3%), del metodo di pagamento, del pagamento minimo, del supporto per indirizzi schermati/unificati, della posizione dei server (bassa latenza), dell'affidabilità e della necessità di un account o di KYC.

**Pool usate dalla community.** Le commissioni, i pagamenti minimi e le regole cambiano: controllali sul sito di ogni pool.

- **2Miners** (zec.2miners.com): commissione ~1%, PPLNS (è disponibile l'opzione solo), nessuna registrazione richiesta.
- **F2Pool** (zec.f2pool.com): metodo in stile PPS+, supporto per più coin.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server globali.
- **AntPool** (zec.antpool.com): associata a Bitmain, adatta agli ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): mining pool Zcash professionale gestita da Foundry Digital. Usa pagamenti PPLNS, offre un monitoraggio trasparente delle ricompense e assistenza di livello aziendale. È più adatta a miner istituzionali e a chi usa ASIC su larga scala; richiede la verifica dell'account.
- **Luxor**: pool affermata con opzioni FPPS.
- **Sovright** (mining.sovright.com): pool Zcash basata su Stratum V2 e gestita come testnet pubblica. Per ora non effettua pagamenti ZEC reali; considerala quindi un modo per testare la configurazione, non una fonte di guadagno. Consulta la sezione dedicata qui sotto per i dettagli.
- Altre: Kryptex Pool, Sluicey e pool più piccole senza account.

Per un elenco orientato alla privacy che mette in primo piano le pool senza account e senza KYC (incluse quelle con coinbase schermata o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando possibile, preferisci le pool più piccole per sostenere la decentralizzazione. Verifica sempre gli endpoint stratum, le commissioni e le regole di pagamento aggiornati sul sito della pool.

1. Visita il sito della pool (oppure annota l'indirizzo stratum per le pool senza account).
2. Crea un account se necessario, oppure usa direttamente l'indirizzo del tuo portafoglio.
3. Aggiungi l'indirizzo del portafoglio Zcash per ricevere i pagamenti.
4. Annota il server stratum della pool e la porta per la tua regione.

### Passaggio 4: installa e configura il software per il mining

**Per gli ASIC (esempio: Antminer Bitmain):**

1. Accedi alla dashboard web.
2. Vai a Miner Configuration.
3. Aggiungi i dettagli della pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oppure l'endpoint consigliato dalla pool)
   - Nome utente: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (oppure quella indicata dalla pool)
4. Salva e riavvia il miner.

**Per le GPU (esempio: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta un nome per il worker. Quando disponibili, usa server regionali (ad esempio, `eu.zec.2miners.com:1010`).

**Per altri software (ad esempio GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prova:** esegui il software per 10–15 minuti; controlla nella console le share accettate e l'hashrate.

### Passaggio 5: avvia il mining e monitora

1. Avvia il miner: si collegherà alla pool e inizierà a inviare share.
2. Monitora tramite:
   - Dashboard della pool (cerca l'indirizzo del portafoglio per le pool senza account): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori e temperatura (rispetta i limiti indicati dal produttore).
   - Strumenti: usa HiveOS o il sistema operativo SimpleMining per gestire da remoto le configurazioni di mining.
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

Poiché Foundry usa un modello di ricompensa PPLNS, le ricompense del mining dipendono dalle share contribuite durante la finestra di ricompensa della pool, non solo dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate indicato dalla dashboard dell'ASIC con quello segnalato da Foundry.
- Esamina le share rifiutate o obsolete e i problemi di connessione.
- Mantieni stabile la connessione di rete, perché i tempi di inattività riducono le share inviate e le potenziali ricompense.

## Altri modi per ottenere hashrate

- **Mining ospitato:** la macchina è tua; una struttura si occupa dell'alimentazione, del raffreddamento e spesso delle riparazioni. Scegli comunque la pool e l'indirizzo di pagamento. Consulta [il mining ospitato su minezec.org](https://minezec.org/hosting/).
- **Noleggio di hashrate:** noleggia hashrate Equihash su un marketplace e collegalo a una pool. Non devi ospitare hardware, ma i costi possono superare i guadagni e i prezzi variano. Consulta [il noleggio di hashrate su minezec.org](https://minezec.org/rental/).

## Sovright: pool testnet e rete relay

Sovright (sovright.com) gestisce una mining pool Stratum V2 e una rete relay per i blocchi separata. Svolgono funzioni diverse, quindi sono descritte separatamente qui sotto.

### Mining pool (mining.sovright.com)

La pool di Sovright opera su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per provare la configurazione del miner, non per guadagnare.

- Non serve un account per iniziare. Collega alla pool un miner CPU o ASIC Equihash e le tue share appariranno su una dashboard aggiornata in tempo reale.
- Sovright pubblica anche un proxy Stratum V2 open source per i miner che vogliono scegliere i propri template di blocco invece di usare solo i job assegnati dalla pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Collega il miner al proxy invece che direttamente alla pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nome worker come `yourname.rig1`.

- La pagina sulla trasparenza di Sovright dichiara una politica di inclusione di tutte le transazioni schermate, a differenza di alcune pool che le filtrano. Ogni blocco riceve un'attestazione firmata, così la politica può essere verificata in modo indipendente.
- Crea un account su mining.sovright.com (Google oppure accedi via email) per monitorare i tuoi worker anziché i dati di esempio della dashboard.

### Rete relay (relay.sovright.com)

Sovright gestisce separatamente una rete relay pubblica per i blocchi sulla mainnet Zcash. Quando una pool trova un blocco, la velocità con cui quel blocco raggiunge il resto della rete determina quanto spesso diventa orfano: perde la gara di propagazione e la relativa ricompensa va persa. Il relay inoltra i blocchi in quattro regioni usando una trasmissione compatta dei blocchi con correzione degli errori in avanti.

La dashboard pubblica mostra l'effetto in tempo reale: nelle regioni collegate al relay i nuovi blocchi arrivano in molto meno della metà del tempo richiesto dalla normale propagazione peer-to-peer e la dashboard monitora il tasso di blocchi orfani della rete in tempo reale.

Questa infrastruttura è destinata agli operatori delle pool, non ai singoli miner. Il repository open source di mining-infra di Sovright documenta un gateway relay submitblock che inoltra più rapidamente i blocchi trovati alla rete mesh rispetto al P2P nativo. Per collegarti, contatta direttamente Sovright (support@sovright.com) per ricevere gli indirizzi dei peer relay e una chiave di autenticazione.

## Mining sul tuo nodo Zebra

Tutto quanto sopra indirizza il tuo miner alla pool di qualcun altro. L'altra possibilità è eseguire un nodo per conto tuo e fare in modo che il tuo software di mining gli chieda lavoro. Poiché zcashd si è fermato il 18 luglio 2026, questo significa [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è limitato e ben preciso: crea modelli di blocco e accetta blocchi risolti tramite la sua interfaccia RPC. Il calcolo dell'hash viene eseguito dal software di mining, mentre la condivisione delle ricompense tra più miner è compito del software della pool. La possibilità che il mining in solitaria trovi un blocco dipende dalla tua quota dell'hash rate della rete, che questa sezione non cerca di stimare. Ecco perché l'introduzione di questa pagina non consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Mining Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), nella versione disponibile l'8 ottobre 2026. I nomi delle chiavi e i valori predefiniti cambiano da una versione all'altra, quindi consulta il Book prima di fare affidamento su uno di essi.

### Imposta l'indirizzo che riceve la ricompensa

Crea un file di configurazione con le impostazioni predefinite, poi modificalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

È necessario un indirizzo per il miner ([Book: indirizzo del miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accetta un indirizzo trasparente P2PKH o P2SH, un indirizzo Sapling oppure un Unified Address. Per un Unified Address con più di un receiver, il Book dice che Zebra paga un solo receiver, "preferendo Orchard, poi Sapling, poi quello trasparente".

Nella stessa sezione `[mining]` puoi aggiungere due chiavi facoltative:

| Chiave | Funzione | Limite |
|---|---|---|
| `extra_coinbase_data` | Aggiunge un tag pubblico, come il nome di una pool, all'input coinbase di ogni blocco che mini, dopo il marker di Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Oltre questo limite, "Zebra si rifiuta di avviarsi" |
| `miner_memo` | Aggiunge un memo schermato all'output della ricompensa. A differenza di `extra_coinbase_data`, non è pubblico: solo chi possiede una chiave di visualizzazione per l'indirizzo ricevente può leggerlo ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Funziona solo quando la ricompensa va a un receiver schermato. Con un indirizzo trasparente "non ha effetto, senza segnalarlo" |

### Apri la porta RPC

Il software di mining comunica con Zebra tramite JSON-RPC, che resta disattivato finché non gli indichi un indirizzo su cui mettersi in ascolto ([Book: sezione RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 è la porta RPC standard su Mainnet. `127.0.0.1` mantiene la porta raggiungibile solo dalla stessa macchina.

Dalla versione Zebra 2.0.0, la porta RPC è protetta da un cookie, un metodo simile a quello usato da zcashd. Zebra scrive il cookie quando l'endpoint RPC si avvia e lo elimina all'arresto. Per impostazione predefinita, il file si trova nella directory della cache di Zebra, per esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e quindi l'unica autenticazione prevista per la porta RPC: chiunque possa raggiungere la porta può chiamarla.

### Avvia Zebra e attendi la sincronizzazione

```bash
zebrad
```

Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi che la sincronizzazione termini. Quando è completata, nel log appare `sync_percent=100.000%` ([Book: eseguire zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) tratta i requisiti di hardware e spazio su disco.

### Verifica con getblocktemplate

`getblocktemplate` è la chiamata che il software di mining usa per ottenere lavoro, quindi è anche il test più rapido ([Book: testare la configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Al posto di `__cookie__:PASSWORD` inserisci il contenuto del tuo file cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configurazione funzionante restituisce un oggetto `result` con i campi necessari a un miner, tra cui `previousblockhash`, `coinbasetxn`, `target` e `height`. Se hai impostato `extra_coinbase_data`, il Book spiega come trovare il tuo tag in `coinbasetxn.data`.

### Indirizza il tuo software di mining al nodo

Fornisci al tuo software di mining o della pool l'endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password del cookie. Il Book dice che Zebra "supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining" ([Book: eseguire una pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Prima di scegliere il software, tieni presenti queste due note del Book:

- **s-nomp serve solo per i test.** Il Book definisce "sperimentale" la configurazione di s-nomp e dice che s-nomp "non è compatibile con NU5, quindi alcune funzioni di mining sono disattivate". La sua [guida a Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp "non è stato aggiornato ufficialmente per NU5 o gli aggiornamenti di rete successivi" e indirizza i miner che operano in produzione verso software per pool che supportano gli aggiornamenti attuali.
- **Zebra include uno stack già pronto.** Il repository Zebra contiene una configurazione Compose Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) che avvia Zebra insieme a una pool di mining e, se lo richiedi, un miner per CPU. La pool inclusa è s-nomp e si avvia su Testnet, a meno che tu non la modifichi, quindi considerala un modo per imparare come funzionano i vari componenti.

### Il percorso Docker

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

Avvia un nodo Mainnet, pubblica la porta P2P (8233) sull'host Docker e rende la porta RPC (8232) raggiungibile solo dall'host stesso. Stampa il cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** È l'indirizzo su cui Zebra è in ascolto all'interno del container. Docker inoltra una porta pubblicata all'interfaccia di rete del container, quindi un Zebra in ascolto su `127.0.0.1` all'interno del container non riceverebbe la connessione, nemmeno dall'host. È `127.0.0.1:` davanti a `-p` a mantenere la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, aprendola su tutte le interfacce di rete dell'host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce a Zebra di avviarsi su Testnet, e viceversa.

Il pagamento dei miner e la gestione del portafoglio non rientrano in questa sezione. Per la parte relativa al portafoglio, consulta [Zallet](/zcash-tech/zallet).

## Suggerimenti e migliori pratiche

- **Redditività:** usa i calcolatori (WhatToMine, [calcolatore di minezec.org](https://minezec.org/calculator/)). I valori cambiano in base al prezzo di ZEC, all'hash rate della rete e alle tariffe dell'elettricità. Per le stime, il riferimento attuale è Z15 Pro.
- **Privacy:** preferisci gli indirizzi unificati (`u1…`) e le pool senza account. Scherma subito i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** usa password robuste; attiva l'autenticazione a 2 fattori sulle pool e sui portafogli. Non condividere mai le chiavi private. Cambia le credenziali predefinite dell'ASIC.
- **Risoluzione dei problemi:** se non ricevi share, controlla il firewall, l'antivirus o eventuali errori di configurazione. Partecipa ai forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** confronta l'hash rate indicato dalla dashboard dell'ASIC con quello riportato dalla pool. Esamina le share rifiutate o obsolete. Mantieni stabile la connessione.
- **Ambiente:** il mining consuma energia; se possibile, usa fonti rinnovabili. Nei climi più freddi, riutilizzare il calore può compensare parte dei costi.
- **Aggiornamenti:** Zcash continua a evolversi. Consulta le fonti ufficiali per conoscere le modifiche alla rete.

## Pagine correlate

- [Zcash Pool di mining](/using-zcash/zcash-mining-pools) — elenchi e confronti tra pool
- [Zcash Politica monetaria](/zcash-tech/zcash-monetary-policy) — ricompense dei blocchi ed emissione
- [Portafogli](/using-zcash/wallets) — scegli un portafoglio per ricevere i pagamenti
- [Zebra Full node](/zcash-tech/zebra-full-node) — esegui un nodo per conto tuo
- [minezec.org](https://minezec.org/) — guida al mining orientata alla privacy (in casa, in hosting, a noleggio, con pool senza account)
