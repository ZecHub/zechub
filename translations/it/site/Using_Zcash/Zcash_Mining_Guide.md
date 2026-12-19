<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guida al mining: unirsi a un mining pool con hardware personale

Indirizza il tuo Equihash ASIC (o la tua GPU per hobby) verso un pool, condividi il lavoro con altri miner e ricevi ZEC pagamenti regolari invece di aspettare anni per trovare un blocco in solo.

> **Per approfondire**  
> Per una guida pratica complementare, incentrata sulla privacy e dedicata al mining domestico (inclusi alimentazione a 240 V e riutilizzo del calore), ai pool senza account e senza KYC, ai pagamenti schermati, al mining ospitato e al noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della community.

## In breve

* Zcash usa il proof of work [Equihash](/zcash-tech/equihash). Gli ASIC dominano la rete, quindi le GPU sono usate principalmente da appassionati e per i test.
* Il mining in solo raramente trova un blocco con configurazioni di piccole dimensioni. Un pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo di wallet Zcash per ricevere i pagamenti, hardware per il mining e software di mining (oppure la dashboard integrata dell'ASIC).
* Preferisci gli indirizzi unificati (`u1…`) per i pagamenti schermati, se il pool li supporta. Scherma tempestivamente i pagamenti trasparenti.
* I pool si differenziano per commissioni (in genere 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES ecc.), pagamento minimo, supporto per i pagamenti schermati e posizione dei server.
* Verifica prima la redditività: il costo dell'elettricità, quello dell'hardware e il prezzo di ZEC determinano se il mining è redditizio.
* Opzione avanzata: esegui un tuo nodo Zebra e fai mining collegandoti al suo endpoint RPC `getblocktemplate`.

## Spiegazione di base

Il mining è il processo con cui vengono creati nuovi blocchi Zcash. I miner competono per risolvere un puzzle Equihash; la prima soluzione valida aggiunge il blocco successivo e fa guadagnare la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma con la rete di oggi un singolo rig domestico quasi mai riuscirebbe a vincere da solo.

Un mining pool risolve questo problema. Il pool assegna a ogni miner porzioni più piccole di lavoro, chiamate share. Ogni share accettata dimostra che hai contribuito con il tuo hashrate. Quando un membro del pool trova un blocco, la ricompensa viene ripartita in base alle share e ricevi il pagamento automaticamente non appena il tuo saldo supera la soglia minima del pool.

La configurazione si compone di cinque elementi, illustrati passo passo qui sotto:

1. Un indirizzo di wallet per ricevere i pagamenti.
2. Hardware: principalmente un ASIC Equihash (GPU solo per hobby e test).
3. Un pool (sono disponibili opzioni con o senza account).
4. Software di mining configurato per il server Stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` come nome utente.
5. Monitoraggio: share accettate, hashrate, temperatura e saldo non pagato.
## Introduzione

Zcash (ZEC) è una criptovaluta incentrata sulla privacy che utilizza l'algoritmo proof-of-work Equihash per il mining. Il mining di Zcash consiste nell'usare potenza di calcolo per risolvere complessi problemi matematici, convalidare le transazioni e proteggere la rete in cambio di ricompense in ZEC. A causa dell'elevata difficoltà della rete, il mining in solitaria è sconsigliato alla maggior parte degli utenti. Unirsi a un pool di mining è il modo migliore per ottenere ricompense costanti, combinando la propria potenza di hashing con quella degli altri.

Questa guida si concentra sul mining di Zcash con hardware personale. Gli ASIC sono molto più efficienti delle GPU. Verifica la redditività con uno strumento come [Cosa minare](https://whattomine.com/) o [calcolatore di minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC influiscono tutti sul risultato. Il mining potrebbe non essere redditizio per tutti; informati sulle normative locali e sulle tariffe energetiche.

### Tempo dei blocchi e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo obiettivo dei blocchi da 75 secondi a 25 secondi (3,456 blocchi al giorno) e fissa il sussidio per blocco a 0.52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0.4167 ZEC), il 12% a un fondo controllato dai detentori della moneta e l'8% a Zcash Community Grants. L'emissione giornaliera rimane all'incirca la stessa di prima di NU7, perché i blocchi vengono generati tre volte più spesso. L'intervallo tra gli halving è di 5,040,000 blocchi. Consulta [Politica monetaria di Zcash](/zcash-tech/zcash-monetary-policy) per il calendario completo.

Per un miner, questo significa che i blocchi e le share del pool arrivano più spesso, ma con ricompense più piccole. La quota prevista della ricompensa giornaliera dipende comunque dal proprio hashrate rispetto a quello dell'intera rete.

## Requisiti

### Hardware

**Mining con ASIC (consigliato):**

- ASIC compatibili con Equihash, come Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) o i precedenti modelli della serie Z15.
- Gli ASIC Equihash attuali di dimensioni standard richiedono in genere un circuito dedicato da 200–240 V (simile a una presa per asciugatrice). Prevedi un carico continuo e un'installazione elettrica adeguata.
- Queste macchine sono rumorose (~75 dB) e producono molto calore. Sono adatte a spazi dedicati, come un garage, un'officina o un'area all'aperto. Nei mesi più freddi, il calore può essere riutilizzato per riscaldare gli ambienti.
- Acquista da fonti affidabili. Sono in fase di sviluppo unità domestiche emergenti, più piccole e a basso consumo; verifica le specifiche prima dell'acquisto.

**Mining con GPU (solo per hobby / test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad es. RTX 3060 o simili).
- Molto meno efficienti degli ASIC. I sistemi multi-GPU possono raggiungere hashrate modesti, ma non sono competitivi in termini di redditività.
- Richiede una scheda madre adeguata, un alimentatore con potenza sufficiente e un buon raffreddamento.

**Generale:** Connessione Internet stabile e un computer per la configurazione e il monitoraggio. Gli ASIC dominano la rete.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (si consiglia Ubuntu per la stabilità).
- **Software di mining:**
  - Per gli ASIC: usa il firmware/la dashboard integrati del produttore (ad es. l'interfaccia web di Bitmain).
  - Per le GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (incentrato su NVIDIA). Scarica dai repository ufficiali di GitHub (ad es. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** un wallet Zcash per ricevere i pagamenti. Opzioni consigliate:
  - Shielded / unificati: ZODL Wallet, Zingo (mobile/desktop), Zkool (mobile/desktop).
  - Se il pool lo supporta, preferisci un indirizzo unificato (`u1…`) per i pagamenti shielded.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici ma meno privati: schermali tempestivamente.
  - Scarica da [portafogli](/using-zcash/wallets). Esegui il backup della frase seed in modo sicuro.

### Altro

- **Electricità:** calcola attentamente i costi. Uno Z15 Pro assorbe ~2.8 kW in modo continuo.
- **Antivirus:** disattivalo durante la configurazione, perché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** le monete appena minate non hanno una cronologia di acquisto on-chain. Possono comunque esistere segnali off-chain (registrazioni dell'acquisto dell'hardware, bollette elettriche, indirizzo IP comunicato al pool). Quando possibile, preferisci pool senza account e pagamenti shielded.
## Guida passo per passo per unirsi a un pool di mining

### Passaggio 1: Configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito ufficiale di Zcash [portafogli](/using-zcash/wallets).
2. Crea un nuovo portafoglio e conserva in modo sicuro una copia di backup della frase seed.
3. Genera un indirizzo di ricezione. Se il pool li supporta, preferisci un indirizzo unificato (`u1…`) per ricevere pagamenti schermati. Annotalo.
4. Se usi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma tempestivamente i fondi.

### Passaggio 2: Prepara il tuo hardware

**Per gli ASIC:**

1. Collega l'ASIC a un circuito elettrico adatto da 200–240 V e alla rete Ethernet.
2. Trova il suo indirizzo IP usando uno scanner di rete o lo strumento del produttore.
3. Accedi alla dashboard web (le credenziali predefinite sono spesso root/root: modificale).

**Per le GPU (solo per hobby):**

1. Installa le GPU nel PC e aggiorna i driver (NVIDIA: Experience di GeForce; AMD: Radeon Software).
2. Esegui l'overclock se hai esperienza (usa MSI Afterburner per garantire la stabilità; punta a +100-200 di clock del core e -500 di memoria per una maggiore efficienza).

> **Avvertenza:** Assicurati che la ventilazione sia adeguata. Il mining genera molto calore. Inizia in piccolo per fare una prova.

### Passaggio 3: Scegli e unisciti a un pool di mining

I pool di mining distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli in base alle commissioni (in genere 0–3%), al metodo di pagamento, al pagamento minimo, al supporto per indirizzi schermati/unificati, alla posizione del server (bassa latenza), all'affidabilità e all'eventuale necessità di un account o di una procedura KYC.

**Pool usati dalla community.** Commissioni, pagamenti minimi e regole possono cambiare: verificali sul sito di ciascun pool:

- **2Miners** (zec.2miners.com): commissione di ~1%, PPLNS (opzione solo disponibile), nessuna registrazione richiesta.
- **F2Pool** (zec.f2pool.com): modello PPS+ e supporto per più monete.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server globali.
- **AntPool** (zec.antpool.com): associato a Bitmain, adatto agli ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool di mining Professional Zcash di Foundry Digital. Usa pagamenti PPLNS e offre un tracciamento trasparente delle ricompense e un supporto di livello enterprise. È più adatto ai miner ASIC istituzionali e su larga scala; richiede la verifica dell'account.
- **Luxor**: pool affermato con opzioni FPPS.
- **Sovright** (mining.sovright.com): un pool Zcash basato su Stratum V2, gestito come testnet pubblica. Non ci sono ancora pagamenti ZEC effettivi: consideralo quindi un modo per testare la tua configurazione, non una fonte di guadagno. Per i dettagli, consulta la sezione dedicata qui sotto.
- Altri: Kryptex Pool, Sluicey e pool più piccoli che non richiedono un account.

Per un elenco orientato alla privacy che presenta per primi i pool senza account e senza KYC (comprese le opzioni con coinbase schermata o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando possibile, preferisci i pool più piccoli per sostenere la decentralizzazione. Verifica sempre gli endpoint stratum, le commissioni e le regole di pagamento aggiornati sul sito del pool.

1. Visita il sito web del pool (oppure annota l'indirizzo stratum per i pool senza account).
2. Crea un account se necessario, altrimenti usa semplicemente il tuo indirizzo del portafoglio.
3. Aggiungi il tuo indirizzo del portafoglio Zcash per ricevere i pagamenti.
4. Annota il server stratum e la porta del pool per la tua regione.

### Passaggio 4: Installa e configura il software di mining

**Per gli ASIC (esempio: Bitmain Antminer):**

1. Accedi alla dashboard web.
2. Vai a Configurazione del miner.
3. Aggiungi i dettagli del pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (o l'endpoint consigliato dal pool)
   - Nome utente: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (o quella indicata dal pool)
4. Salva e riavvia il miner.

**Per le GPU (esempio: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta un nome per il worker. Se disponibili, usa i server regionali (ad es., `eu.zec.2miners.com:1010`).

**Per altri software (ad es., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prova:** Esegui per 10–15 minuti; controlla la console per verificare le share accettate e l'hashrate.

### Passaggio 5: Avvia il mining e monitora

1. Avvia il miner: si collegherà al pool e inizierà a inviare share.
2. Monitora tramite:
   - Dashboard del pool (cerca per indirizzo del portafoglio per i pool senza account): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori e temperatura (mantienila entro i limiti indicati dal produttore).
   - Strumenti: usa il sistema operativo HiveOS o SimpleMining per la gestione remota dei rig.
3. Pagamenti: la maggior parte dei pool paga automaticamente al raggiungimento della soglia minima (ad es., 0.05 ZEC). Controlla le regole del pool.

### Monitoraggio del pool Foundry Zcash

Per gli utenti del pool Foundry Zcash:

- Monitora le prestazioni del miner tramite la dashboard del pool Foundry.
- Controlla:
  - Worker attivi
  - Hashrate segnalato
  - Share accettate
  - Ricompense stimate
  - Stato dei pagamenti

Poiché Foundry usa un modello di ricompensa PPLNS, le ricompense del mining dipendono dalle share contribuite durante la finestra di ricompensa del pool, non soltanto dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate della dashboard dell'ASIC con l'hashrate segnalato da Foundry.
- Esamina le share rifiutate o obsolete e l'instabilità della connessione.
- Mantieni stabile la connessione di rete, poiché i tempi di inattività riducono le share inviate e le potenziali ricompense.
## Altri modi per ottenere hashrate

- **Mining ospitato:** possiedi la macchina; una struttura si occupa dell’alimentazione, del raffreddamento e spesso delle riparazioni. Continui a scegliere il pool e l’indirizzo di pagamento. Vedi [mining ospitato da minezec.org](https://minezec.org/hosting/).
- **Noleggio di hashrate:** noleggia hashrate Equihash su un marketplace e indirizzalo a un pool. Non devi ospitare hardware, ma i costi possono superare i guadagni e i prezzi variano. Vedi [noleggio di hashrate su minezec.org](https://minezec.org/rental/).

## Sovright: pool Testnet e rete di relay

Sovright (sovright.com) gestisce un pool di mining V2 Stratum e una rete separata di relay dei blocchi. Svolgono funzioni diverse, quindi sono trattati separatamente di seguito.

### Pool di mining (mining.sovright.com)

Il pool di Sovright opera su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per testare la configurazione del miner, non per guadagnare.

- Non è necessario un account per iniziare. Indirizza al pool un miner CPU o ASIC Equihash e le tue share compariranno su una dashboard in tempo reale.
- Sovright pubblica anche un proxy V2 Stratum open source per i miner che vogliono scegliere i propri template dei blocchi invece di limitarsi a usare i job del pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Indirizza il miner al proxy invece che direttamente al pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nome worker come `yourname.rig1`.

- La pagina sulla trasparenza di Sovright dichiara una politica «includi tutto» per le transazioni schermate, a differenza di alcuni pool che le filtrano. Ogni blocco riceve un’attestazione firmata, così la politica può essere verificata in modo indipendente.
- Crea un account su mining.sovright.com (Google o accesso tramite email) per monitorare i tuoi worker invece di visualizzare i dati di esempio della dashboard.

### Rete di relay (relay.sovright.com)

Sovright gestisce separatamente una rete pubblica di relay dei blocchi sulla mainnet Zcash. Quando un pool trova un blocco, la velocità con cui quel blocco raggiunge il resto della rete determina quanto spesso diventa orfano: perde la gara di propagazione e la relativa ricompensa va persa. Il relay inoltra i blocchi attraverso quattro regioni usando un relay compatto dei blocchi con correzione degli errori in avanti.

La dashboard pubblica mostra l’effetto in tempo reale: le regioni connesse al relay vedono i nuovi blocchi in molto meno della metà del tempo richiesto dalla normale propagazione gossip peer-to-peer, e la dashboard monitora il tasso di blocchi orfani della rete in tempo reale.

Questa è un’infrastruttura per gli operatori dei pool, non per i singoli miner. Il repository open source mining-infra di Sovright documenta un gateway relay submitblock per inoltrare i blocchi trovati nella mesh più rapidamente rispetto al P2P nativo. Per connetterti, contatta direttamente Sovright (support@sovright.com) per ricevere gli indirizzi dei peer del relay e una chiave di autenticazione.
## Mining con il proprio nodo Zebra

Tutto quanto sopra indirizza il miner verso il pool di qualcun altro. L'altra possibilità è eseguire un nodo in proprio e fare in modo che il software di mining gli chieda il lavoro. Poiché zcashd si è fermato il 18 July 2026, questo significa [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è limitato e specifico: crea modelli di blocco e accetta blocchi risolti tramite la sua interfaccia RPC. L'hashing viene eseguito dal software di mining, mentre la condivisione delle ricompense tra più miner è compito del software del pool. Il fatto che il mining in solitaria trovi mai un blocco dipende dalla quota del tasso di hash della rete che controlli; questa sezione non cerca di stimarla. Per questo, nell'introduzione di questa pagina non si consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Minare Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Minare con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), nella versione del 8 October 2026. I nomi delle chiavi e i valori predefiniti cambiano da una release all'altra, quindi consulta il Book prima di fare affidamento su uno di essi.

### Imposta l'indirizzo che riceve la ricompensa

Crea un file di configurazione con le impostazioni predefinite, poi modificalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

È necessario un indirizzo del miner ([Libro: indirizzo del miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accetta un indirizzo P2PKH o P2SH trasparente, un indirizzo Sapling o un Unified Address. Per un Unified Address con più di un receiver, il Book dice che Zebra paga un solo receiver, «preferendo Orchard, poi Sapling, quindi quello trasparente».

Nella stessa sezione `[mining]` si possono aggiungere due chiavi facoltative:

| Chiave | Funzione | Limite |
|---|---|---|
| `extra_coinbase_data` | Aggiunge un tag pubblico, ad esempio il nome di un pool, all'input coinbase di ogni blocco che mini, dopo il marcatore proprio di Zebra ([Libro](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Oltre questo limite, «Zebra rifiuta di avviarsi» |
| `miner_memo` | Aggiunge un memo schermato all'output della ricompensa. A differenza di `extra_coinbase_data`, non è pubblico: può leggerlo solo chi possiede una viewing key per l'indirizzo ricevente ([Libro](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Funziona solo quando la ricompensa viene inviata a un receiver schermato. Con un indirizzo trasparente «non ha alcun effetto, senza segnalarlo» |

### Apri la porta RPC

Il software di mining comunica con Zebra tramite JSON-RPC, che rimane disattivato finché non gli indichi un indirizzo su cui mettersi in ascolto ([Libro: sezione RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 è la porta RPC standard su Mainnet. `127.0.0.1` mantiene la porta raggiungibile solo dalla stessa macchina.

A partire da Zebra 2.0.0, una cookie protegge la porta RPC, con un metodo simile a quello usato da zcashd. Zebra scrive la cookie all'avvio dell'endpoint RPC e la elimina allo spegnimento. Per impostazione predefinita, il file si trova nella directory cache di Zebra, ad esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e, con esso, l'unica autenticazione presente sulla porta RPC: a quel punto, chiunque possa raggiungere la porta può inviarle chiamate.

### Avvia Zebra e lascia che completi la sincronizzazione

```bash
zebrad
```

Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi il completamento della sincronizzazione. Quando è terminata, nel log compare `sync_percent=100.000%` ([Libro: Esecuzione di zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Nodo completo Zebra](/zcash-tech/zebra-full-node) tratta l'hardware e lo spazio su disco.

### Verificalo con getblocktemplate

`getblocktemplate` è la chiamata che il software di mining esegue per ottenere il lavoro, quindi è anche il test più rapido ([Libro: Testare la configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Inserisci il contenuto del tuo file cookie al posto di `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configurazione funzionante restituisce un oggetto `result` con i campi necessari al miner, tra cui `previousblockhash`, `coinbasetxn`, `target` e `height`. Se hai impostato `extra_coinbase_data`, il Book spiega come trovare il tuo tag in `coinbasetxn.data`.

### Indirizza il software di mining al nodo

Fornisci al software di mining o del pool l'endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password della cookie. Il Book dice che Zebra «supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining» ([Libro: Gestire un pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Due note dal Book prima di scegliere il software:

- **s-nomp è solo per i test.** Il Book definisce «sperimentale» la configurazione di s-nomp e dice che s-nomp «non è compatibile con NU5, quindi alcune funzioni di mining sono disabilitate». Il suo [Guida alla testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp «non è stato aggiornato ufficialmente per NU5 o per gli aggiornamenti di rete successivi» e indirizza i miner che operano in produzione verso software per pool che supportino gli aggiornamenti attuali.
- **Zebra include uno stack già pronto.** Il repository Zebra contiene in [46](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) una configurazione Compose di Docker che avvia Zebra insieme a un pool di mining e, se lo richiedi, a un miner CPU. Il pool incluso è s-nomp e, a meno che tu non lo modifichi, si avvia su Testnet: consideralo quindi un modo per imparare come funzionano i vari componenti.

### Il percorso Docker

Il percorso più breve indicato dal Book usa l'immagine `zfnd/zebra` Docker, passando l'indirizzo e la porta RPC come variabili d'ambiente ([Libro: mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Il comando qui sotto è quello del Book con una modifica: pubblica la porta RPC solo sull'indirizzo di loopback dell'host, impedendo così alle altre macchine di raggiungerla.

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

- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** È l'indirizzo su cui Zebra è in ascolto all'interno del container. Docker inoltra una porta pubblicata all'interfaccia di rete del container, quindi un Zebra in ascolto su `127.0.0.1` all'interno del container non riceverebbe la connessione, neanche dall'host. È il `127.0.0.1:` davanti a `-p` a mantenere la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, aprendola su ogni interfaccia di rete dell'host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce a Zebra di avviarsi su Testnet, e viceversa.

Il pagamento dei miner e la gestione del wallet esulano da questa sezione. Per la parte relativa al wallet, vedi [Zallet](/zcash-tech/zallet).
## Consigli e buone pratiche

- **ProRedditività:** Usa calcolatori (WhatToMine, [calcolatore di minezec.org](https://minezec.org/calculator/)). I valori cambiano in base al prezzo di ZEC, all’hashrate della rete e alle tariffe dell’elettricità. Uno Z15 Pro è attualmente il modello di riferimento per le stime.
- **Privacy:** Preferisci gli indirizzi unificati (`u1…`) e i pool senza account. Proteggi tempestivamente i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** Usa password robuste; abilita l’autenticazione a 2 fattori (2FA) su pool e wallet. Non condividere mai le chiavi private. Modifica le credenziali predefinite degli ASIC.
- **Risoluzione dei problemi:** Se non vengono trovate share, controlla il firewall, l’antivirus o eventuali errori di configurazione. Partecipa a forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** Confronta l’hashrate indicato dal dashboard dell’ASIC con quello riportato dal pool. Verifica la presenza di share rifiutate o obsolete. Mantieni una connessione stabile.
- **Ambiente:** Il mining consuma energia; se possibile, usa fonti rinnovabili. Nei climi più freddi, il riutilizzo del calore può compensare parte dei costi.
- **Aggiornamenti:** Zcash continua a evolversi. Consulta le fonti ufficiali per gli aggiornamenti della rete.

## Pagine correlate

- [Pool di mining di Zcash](/using-zcash/zcash-mining-pools) — elenchi e confronti dei pool
- [Politica monetaria di Zcash](/zcash-tech/zcash-monetary-policy) — ricompense per blocco ed emissione
- [Portafogli](/using-zcash/wallets) — scegliere un wallet per i pagamenti
- [Nodo completo Zebra](/zcash-tech/zebra-full-node) — gestire il proprio nodo
- [minezec.org](https://minezec.org/) — guida pratica al mining incentrato sulla privacy (domestico, ospitato, a noleggio, pool senza account)