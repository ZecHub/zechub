<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
<<<<<<< HEAD
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Guida al mining: entra in una mining pool con hardware personale

Collega la tua Equihash ASIC (o GPU per hobby) a una pool, condividi il lavoro con altri miner e ricevi ZEC pagamenti regolari invece di aspettare anni per trovare un blocco da solo.

> **Approfondimenti**  
> Per una guida pratica complementare incentrata sulla privacy e dedicata al mining domestico (compresi alimentazione a 240 V e riutilizzo del calore), alle pool senza account e senza KYC, ai pagamenti schermati, al mining ospitato e al noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della community.

## In breve

* Zcash usa [Equihash](/zcash-tech/equihash) proof of work. Le ASIC dominano la rete, quindi le GPU servono soprattutto agli appassionati e per i test.
* Con configurazioni piccole, il mining in solitaria trova raramente un blocco. Una pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo del portafoglio Zcash per i pagamenti, hardware per il mining e software per il mining (oppure la dashboard integrata nell'ASIC).
* Se la pool lo supporta, preferisci gli indirizzi unificati (`u1…`) per ricevere pagamenti schermati. Scherma tempestivamente i pagamenti trasparenti.
* Le pool variano per commissione (in genere 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES ecc.), importo minimo del pagamento, supporto per pagamenti schermati e posizione del server.
* Prima verifica la redditività: costo dell'elettricità, costo dell'hardware e prezzo di ZEC determinano se il mining conviene.
* Percorso avanzato: esegui un Zebra o un nodo [Zakura](/zcash-tech/zakura-node) e fai mining usando il suo RPC `getblocktemplate`.
=======
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guida al mining di Zcash: unirsi a una pool di mining con hardware personale

Indirizza il tuo ASIC Equihash (o una GPU per hobby) verso una pool, condividi il lavoro con altri miner e ricevi pagamenti regolari in ZEC invece di aspettare anni per un blocco in solitaria.

> **Per approfondire**  
> Per una guida pratica complementare, incentrata sulla privacy, che tratta il mining domestico (inclusi l'alimentazione a 240 V e il riutilizzo del calore), le pool senza account / senza KYC, i pagamenti schermati, il mining ospitato e il noleggio di hashrate, consulta [minezec.org](https://minezec.org/). È una risorsa indipendente della comunità.

## In breve

* Zcash utilizza la prova di lavoro [Equihash](/zcash-tech/equihash). Gli ASIC dominano la rete, quindi le GPU sono soprattutto destinate agli hobbisti e ai test.
* Il mining in solitaria trova raramente un blocco con configurazioni di piccole dimensioni. Una pool combina l'hashrate e ti paga una quota di ogni blocco che trova.
* Ti servono tre cose: un indirizzo di portafoglio Zcash per i pagamenti, hardware per il mining e software di mining (oppure la dashboard integrata dell'ASIC).
* Preferisci gli indirizzi unificati (`u1…`) per i pagamenti schermati dove la pool li supporta. Scherma tempestivamente i pagamenti trasparenti.
* Le pool differiscono per commissione (in genere 0–3%), metodo di pagamento (PPLNS, PPS+, TIDES, ecc.), pagamento minimo, supporto schermato e posizione del server.
* Verifica prima la redditività: il prezzo dell'elettricità, il costo dell'hardware e il prezzo di ZEC determinano se il mining è conveniente.
* Percorso avanzato: esegui il tuo nodo Zebra o [Zakura](/zcash-tech/zakura-node) e mina tramite il suo RPC `getblocktemplate`.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Spiegazione principale

<<<<<<< HEAD
Il mining è il modo in cui vengono creati nuovi blocchi di Zcash. I miner competono per risolvere un puzzle Equihash; la prima soluzione valida aggiunge il blocco successivo e fa guadagnare la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma con la rete di oggi una singola macchina domestica quasi mai riuscirebbe a vincere da sola.

Una mining pool risolve questo problema. La pool assegna a ogni miner porzioni di lavoro più piccole, chiamate share. Ogni share accettata dimostra che hai contribuito con il tuo hashrate. Quando un miner della pool trova un blocco, la ricompensa viene divisa in base alle share e ricevi il pagamento automaticamente quando il tuo saldo supera il minimo della pool.

La configurazione comprende cinque parti, illustrate passo per passo qui sotto:

1. Un indirizzo del portafoglio per ricevere i pagamenti.
2. Hardware: principalmente un'ASIC Equihash (GPU solo per hobby o test).
=======
Il mining è il modo in cui vengono creati nuovi blocchi Zcash. I miner competono per risolvere un puzzle Equihash; la prima soluzione valida aggiunge il blocco successivo e guadagna la ricompensa del blocco. Più hashrate contribuisci, più spesso vinci, ma rispetto alla rete attuale un singolo rig domestico non vincerebbe quasi mai da solo.

Una pool di mining risolve questo problema. La pool assegna a ciascun miner porzioni di lavoro più piccole chiamate share. Ogni share accettata dimostra che hai contribuito con hashrate. Quando qualcuno nella pool trova un blocco, la ricompensa viene divisa in base alle share e ricevi automaticamente il pagamento quando il tuo saldo supera il minimo della pool.

La configurazione ha cinque parti, illustrate passo per passo qui sotto:

1. Un indirizzo di portafoglio per ricevere i pagamenti.
2. Hardware: principalmente un ASIC Equihash (GPU solo per hobby/test).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
3. Una pool (sono disponibili opzioni con o senza account).
4. Software di mining indirizzato al server stratum della pool, con `YOUR_ADDRESS.WORKER_NAME` come nome utente.
5. Monitoraggio: share accettate, hashrate, temperatura e saldo non pagato.

## Introduzione

<<<<<<< HEAD
Zcash (ZEC) è una criptovaluta incentrata sulla privacy che usa l'algoritmo Equihash proof of work per il mining. Il mining di Zcash consiste nell'usare potenza di calcolo per risolvere complessi problemi matematici, convalidare le transazioni e proteggere la rete in cambio di ricompense in ZEC. Data l'elevata difficoltà della rete, il mining in solitaria è sconsigliato alla maggior parte delle persone. Entrare in una mining pool è il modo migliore per ottenere ricompense regolari combinando la tua potenza di calcolo con quella degli altri.

Questa guida si concentra sul mining di Zcash con hardware personale. Le ASIC sono molto più efficienti delle GPU. Verifica la redditività con uno strumento come [WhatToMine](https://whattomine.com/) o con il calcolatore di [minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC cambiano il risultato. Il mining potrebbe non essere redditizio per tutti; informati sulle normative locali e sulle tariffe energetiche.

### Tempo di blocco e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo obiettivo per blocco da 75 secondi a 25 secondi (3.456 blocchi al giorno) e fissa il sussidio del blocco a 0,52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0,4167 ZEC), il 12% a un fondo controllato dai coinholder e l'8% a Zcash Community Grants. L'emissione giornaliera resta all'incirca la stessa di prima di NU7, perché i blocchi arrivano tre volte più spesso. L'intervallo tra gli halving è di 5.040.000 blocchi. Consulta [Zcash Politica monetaria](/start-here/zcash-monetary-policy) per il calendario completo.
=======
Zcash (ZEC) è una criptovaluta incentrata sulla privacy che utilizza l'algoritmo di prova di lavoro Equihash per il mining. Il mining di Zcash consiste nell'utilizzare potenza di calcolo per risolvere problemi matematici complessi, convalidare le transazioni e proteggere la rete in cambio di ricompense in ZEC. A causa dell'elevata difficoltà della rete, il mining in solitaria non è consigliato alla maggior parte degli utenti. Unirsi a una pool di mining è il modo migliore per ottenere ricompense costanti combinando la tua potenza di hash con quella di altri.

Questa guida si concentra sul mining di Zcash utilizzando hardware personale. Gli ASIC sono molto più efficienti delle GPU. Verifica la redditività con uno strumento come [WhatToMine](https://whattomine.com/) o il calcolatore di [minezec.org](https://minezec.org/calculator/), perché i costi dell'elettricità, i prezzi dell'hardware e il prezzo di ZEC modificano tutti il risultato. Il mining potrebbe non essere redditizio per tutti; verifica le normative locali e le tariffe energetiche.

### Tempo di blocco e ricompense

NU7 ha attivato ZIP 218, che riduce il tempo di blocco target da 75 secondi a 25 secondi (3.456 blocchi al giorno) e imposta il sussidio per blocco a 0,52083333 ZEC. Di ogni sussidio, l'80% va al miner (~0,4167 ZEC), il 12% a un fondo controllato dai detentori della moneta e l'8% a Zcash Community Grants. L'emissione giornaliera rimane approssimativamente la stessa di prima di NU7 perché i blocchi arrivano tre volte più spesso. L'intervallo dell'halving è di 5.040.000 blocchi. Consulta la [Zcash politica monetaria](/start-here/zcash-monetary-policy) per il calendario completo.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Per un miner, questo significa che blocchi e share della pool arrivano più spesso, con una ricompensa minore ciascuno. La tua quota prevista della ricompensa giornaliera dipende comunque dal tuo hashrate rispetto all'intera rete.

## Requisiti

### Hardware

**Mining ASIC (consigliato):**

<<<<<<< HEAD
- ASIC compatibili con Equihash, come l'Antminer Bitmain Z15 Pro (~840 kSol/s, ~2.780 W) o i modelli precedenti della serie Z15.
- Le ASIC Equihash attuali di dimensioni standard richiedono in genere un circuito dedicato da 200–240 V (simile alla presa di un'asciugatrice). Prevedi un carico continuo e un'installazione elettrica adeguata.
- Queste macchine sono rumorose (~75 dB) e producono molto calore. Sono adatte a spazi dedicati come un garage, un'officina o l'esterno. Nei mesi più freddi puoi riutilizzare il calore per riscaldare gli ambienti.
- Acquista da fonti affidabili. Sono in fase di sviluppo unità domestiche più piccole e a basso consumo; verifica le specifiche prima dell'acquisto.

**Mining con GPU (solo per hobby o test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad esempio RTX 3060 o simili).
- Sono molto meno efficienti delle ASIC. Le configurazioni con più GPU possono raggiungere hashrate modesti, ma non sono competitive sul piano della redditività.
- Servono una scheda madre adatta, un alimentatore sufficiente e un buon sistema di raffreddamento.

**In generale:** Una connessione Internet stabile e un computer per la configurazione e il monitoraggio. Le ASIC dominano la rete.
=======
- ASIC compatibili con Equihash, come l'Antminer Bitmain Z15 Pro (~840 kSol/s, ~2.780 W) o le precedenti unità della serie Z15.
- Gli ASIC Equihash attuali a dimensione intera richiedono in genere un circuito dedicato da 200–240 V (simile a una presa per asciugatrice). Pianifica un carico continuo e un'installazione elettrica adeguata.
- Queste macchine sono rumorose (~75 dB) e producono calore significativo. Sono adatte a spazi dedicati come un garage, un'officina o l'esterno. Il calore può essere riutilizzato per il riscaldamento degli ambienti nei mesi più freddi.
- Acquista da fonti affidabili. Sono in sviluppo unità domestiche più piccole / a consumo ridotto; verifica le specifiche prima dell'acquisto.

**Mining GPU (solo hobby / test):**

- GPU NVIDIA o AMD con almeno 4 GB di VRAM (ad esempio RTX 3060 o simili).
- Molto meno efficienti degli ASIC. I rig con più GPU possono raggiungere hashrate modesti, ma non sono competitivi in termini di redditività.
- Richiede una scheda madre adatta, un alimentatore sufficiente e un buon raffreddamento.

**Generale:** Internet stabile e un computer per la configurazione/il monitoraggio. Gli ASIC dominano la rete.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Software

- **Sistema operativo:** Windows 10/11 o Linux (Ubuntu consigliato per la stabilità).
<<<<<<< HEAD
- **Software per il mining:**
  - Per le ASIC: usa il firmware/dashboard integrato del produttore (ad esempio, l'interfaccia web di Bitmain).
  - Per le GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (specializzato in NVIDIA). Scaricali dai repository ufficiali di GitHub (ad esempio github.com/Lolliedieb/lolMiner-releases).
- **Portafoglio:** Un portafoglio Zcash per ricevere i pagamenti. Consigliati:
  - Schermato/unificato: ZODL Wallet, Zingo (mobile/desktop), Zkool (mobile/desktop).
  - Se la pool lo supporta, preferisci un indirizzo unificato (`u1…`) per ricevere pagamenti schermati.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici, ma offrono meno privacy: scherma i fondi tempestivamente.
  - Scarica da [wallets](/using-zcash/wallets). Fai un backup sicuro della tua frase mnemonica.

### Altro

- **Elettricità:** Calcola con attenzione i costi. Un Z15 Pro assorbe ~2,8 kW in modo continuo.
- **Antivirus:** Disattivalo durante la configurazione, perché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** Le monete appena minate non hanno uno storico di acquisto on-chain. Possono comunque esistere segnali off-chain (registrazioni dell'acquisto dell'hardware, bollette elettriche, indirizzo IP usato per collegarsi alla pool). Quando è pratico, preferisci pool senza account e pagamenti schermati.

## Guida passo per passo per entrare in una mining pool

### Passaggio 1: configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito ufficiale di Zcash [wallets](/using-zcash/wallets).
2. Crea un nuovo portafoglio e fai un backup sicuro della tua frase mnemonica.
3. Genera un indirizzo di ricezione. Se la pool lo supporta, preferisci un indirizzo unificato (`u1…`) per ricevere pagamenti schermati. Annotalo.
4. Se usi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma tempestivamente i fondi.
=======
- **Software di mining:**
  - Per ASIC: Usa il firmware/dashboard integrato del produttore (ad esempio l'interfaccia web di Bitmain).
  - Per GPU: lolMiner (supporta AMD/NVIDIA), GMiner o miniZ (incentrato su NVIDIA). Scarica dai repository ufficiali GitHub (ad esempio github.com/Lolliedieb/lolMiner-releases).
- **Portafoglio:** Un portafoglio Zcash per ricevere i pagamenti. Consigliati:
  - Schermato / unificato: Portafoglio ZODL, Zingo (mobile/desktop), Zkool (mobile/desktop).
  - Preferisci un indirizzo unificato (`u1…`) per i pagamenti schermati dove la pool lo supporta.
  - Gli indirizzi trasparenti (`t1…`) sono più semplici ma meno privati — schermali tempestivamente.
  - Scarica da [wallets](/using-zcash/wallets). Effettua in modo sicuro il backup della tua frase mnemonica.

### Altro

- **Elettricità:** Calcola attentamente i costi. Un Z15 Pro assorbe continuamente ~2,8 kW.
- **Antivirus:** Disattivalo durante la configurazione, poiché potrebbe segnalare i miner come minacce.
- **Note sulla privacy:** Le monete appena minate non hanno una cronologia di acquisto on-chain. Possono comunque esistere segnali off-chain (registri di acquisto dell'hardware, bollette elettriche, indirizzo IP associato alla pool). Preferisci pool senza account e pagamenti schermati ove possibile.

## Guida passo per passo per unirsi a una pool di mining

### Passaggio 1: configura il tuo portafoglio Zcash

1. Scarica e installa un portafoglio dal sito web ufficiale di Zcash [wallets](/using-zcash/wallets).
2. Crea un nuovo portafoglio ed effettua in modo sicuro il backup della tua frase mnemonica.
3. Genera un indirizzo di ricezione. Preferisci un indirizzo unificato (`u1…`) per i pagamenti schermati se la pool lo supporta. Annotalo.
4. Se utilizzi un indirizzo trasparente (`t1…`), usalo solo per il mining e scherma tempestivamente i fondi.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Passaggio 2: prepara l'hardware

<<<<<<< HEAD
**Per le ASIC:**
=======
**Per ASIC:**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

1. Collega l'ASIC a un circuito di alimentazione adatto da 200–240 V e a Ethernet.
2. Trova il suo indirizzo IP usando uno scanner di rete o lo strumento del produttore.
<<<<<<< HEAD
3. Accedi alla dashboard web (spesso le credenziali predefinite sono root/root: modificale).
=======
3. Accedi alla dashboard web (le credenziali predefinite sono spesso root/root — modificale).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Per GPU (solo hobby):**

1. Installa le GPU nel PC e aggiorna i driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
<<<<<<< HEAD
2. Se hai esperienza, fai overclock (usa MSI Afterburner per la stabilità; punta a +100-200 di clock del core e -500 di memoria per migliorare l'efficienza).

> **Attenzione:** Assicurati che la ventilazione sia adeguata. Il mining genera molto calore. Inizia con poco per fare una prova.

### Passaggio 3: scegli una mining pool ed entra

Le mining pool distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli in base alle commissioni (in genere 0–3%), al metodo di pagamento, all'importo minimo del pagamento, al supporto per pagamenti schermati/unificati, alla posizione del server (bassa latenza), all'affidabilità e all'eventuale obbligo di account o KYC.

**Pool usate dalla community.** Le commissioni, gli importi minimi dei pagamenti e le regole cambiano: verificali sul sito di ciascuna pool.

- **2Miners** (zec.2miners.com): commissione ~1%, PPLNS (opzione in solitaria disponibile), non richiede registrazione.
- **F2Pool** (zec.f2pool.com): metodo simile a PPS+, supporta più monete.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server in tutto il mondo.
- **AntPool** (zec.antpool.com): associata a Bitmain, adatta alle ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): mining pool professionale di Foundry Digital per Zcash. Usa pagamenti PPLNS, offre un monitoraggio trasparente delle ricompense e assistenza di livello aziendale. È più adatta a miner istituzionali e a chi usa ASIC su larga scala; richiede la verifica dell'account.
- **Luxor**: pool affermata con opzioni FPPS.
- **Sovright** (mining.sovright.com): pool Zcash basata su Stratum V2 e gestita come testnet pubblica. Non offre ancora pagamenti ZEC reali, quindi considerala un modo per testare la tua configurazione, non una fonte di guadagno. Per i dettagli, consulta la sezione dedicata qui sotto.
- Altre: Kryptex Pool, Sluicey e pool più piccole senza account.

Per un elenco orientato alla privacy che mostra prima le pool senza account e senza KYC (comprese le opzioni con coinbase schermata o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando è pratico, preferisci le pool più piccole per sostenere la decentralizzazione. Verifica sempre gli endpoint stratum, le commissioni e le regole di pagamento aggiornati sul sito della pool.

1. Visita il sito della pool (oppure annota l'indirizzo stratum se la pool non richiede un account).
2. Crea un account se necessario, altrimenti usa direttamente l'indirizzo del tuo portafoglio.
3. Aggiungi l'indirizzo del portafoglio Zcash per i pagamenti.
4. Annota il server stratum della pool e la porta per la tua regione.
=======
2. Esegui l'overclock se hai esperienza (usa MSI Afterburner per la stabilità; punta a +100-200 di core clock, -500 di memoria per l'efficienza).

> **Avviso:** Assicurati una ventilazione adeguata. Il mining genera molto calore. Inizia in piccolo per effettuare i test.

### Passaggio 3: scegli e unisciti a una pool di mining

Le pool di mining distribuiscono il lavoro e condividono le ricompense in base all'hashrate che contribuisci. Scegli in base a commissioni (in genere 0–3%), metodo di pagamento, pagamento minimo, supporto schermato/unificato, posizione del server (bassa latenza), affidabilità e necessità di un account o del KYC.

**Pool utilizzate dalla comunità.** Commissioni, minimi di pagamento e regole cambiano — confermali sul sito di ogni pool:

- **2Miners** (zec.2miners.com): commissione ~1%, PPLNS (opzione in solitaria disponibile), nessuna registrazione richiesta.
- **F2Pool** (zec.f2pool.com): stile PPS+, supporto multi-moneta.
- **ViaBTC** (zec.viabtc.com): opzioni PPS+/PPLNS, server globali.
- **AntPool** (zec.antpool.com): associata a Bitmain, adatta agli ASIC.
- **Pool Foundry Zcash** (foundrydigital.com/foundry-zcash-pool/): Pool di mining Zcash professionale di Foundry Digital. Utilizza pagamenti PPLNS, offre un monitoraggio trasparente delle ricompense e supporto di livello enterprise. È più adatta a miner ASIC istituzionali e su larga scala; richiede la verifica dell'account.
- **Luxor**: Pool affermata con opzioni FPPS.
- **Sovright** (mining.sovright.com): Una pool Zcash basata su Stratum V2, gestita come testnet pubblica. Non ci sono ancora pagamenti reali in ZEC, quindi considerala un modo per testare la tua configurazione anziché una fonte di guadagno. Consulta la sezione dedicata qui sotto per i dettagli.
- Altre: Kryptex Pool, Sluicey e opzioni senza account più piccole.

Per una directory orientata alla privacy che elenca per prime le pool senza account / senza KYC (incluse opzioni con coinbase schermato o pagamenti `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Quando possibile, preferisci pool più piccole per sostenere la decentralizzazione. Verifica sempre gli endpoint stratum attuali, le commissioni e le regole di pagamento sul sito della pool.

1. Visita il sito web della pool (oppure annota l'indirizzo stratum per le pool senza account).
2. Crea un account se necessario, oppure usa semplicemente il tuo indirizzo di portafoglio.
3. Aggiungi il tuo indirizzo di portafoglio Zcash per i pagamenti.
4. Annota il server stratum e la porta della pool per la tua regione.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Passaggio 4: installa e configura il software di mining

<<<<<<< HEAD
**Per le ASIC (ad esempio: Antminer Bitmain):**
=======
**Per ASIC (esempio: Antminer Bitmain):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

1. Accedi alla dashboard web.
2. Vai a Miner Configuration.
3. Aggiungi i dettagli della pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oppure l'endpoint consigliato dalla pool)
   - Nome utente: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (oppure come specificato dalla pool)
4. Salva e riavvia il miner.

<<<<<<< HEAD
**Per le GPU (ad esempio: lolMiner):**
=======
**Per GPU (esempio: lolMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta un nome per il worker. Quando disponibili, usa i server regionali (ad esempio, `eu.zec.2miners.com:1010`).
=======
Sostituisci `YOUR_WALLET_ADDRESS` con il tuo indirizzo ZEC e imposta un nome worker. Usa server regionali quando disponibili (ad esempio `eu.zec.2miners.com:1010`).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Per altri software (ad esempio GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
**Prova:** Lascialo funzionare per 10–15 minuti; controlla nella console le share accettate e l'hashrate.
=======
**Test:** Esegui per 10–15 minuti; controlla la console per le share accettate e l'hashrate.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Passaggio 5: avvia il mining e monitora

1. Avvia il miner: si connetterà alla pool e inizierà a inviare share.
2. Monitora tramite:
<<<<<<< HEAD
   - Dashboard della pool (cerca l'indirizzo del portafoglio per le pool senza account): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori e temperatura (rispetta i limiti del produttore).
   - Strumenti: usa HiveOS o il sistema operativo SimpleMining per gestire le macchine da remoto.
3. Pagamenti: la maggior parte delle pool paga automaticamente quando raggiungi l'importo minimo (ad esempio, 0,05 ZEC). Controlla le regole della pool.
=======
   - Dashboard della pool (cerca per indirizzo di portafoglio nelle pool senza account): hashrate, saldo non pagato e statistiche.
   - Console del software o dashboard dell'ASIC: errori, temperatura (mantienila entro i limiti del produttore).
   - Strumenti: Usa HiveOS o il sistema operativo SimpleMining per la gestione remota del rig.
3. Pagamenti: La maggior parte delle pool paga automaticamente quando raggiungi il minimo (ad esempio 0,05 ZEC). Controlla le regole della pool.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Monitoraggio della pool Foundry Zcash

Per gli utenti della pool Foundry Zcash:

- Monitora le prestazioni del miner tramite la dashboard della pool Foundry.
- Controlla:
  - Worker attivi
  - Hashrate segnalato
  - Share accettate
  - Ricompense stimate
  - Stato del pagamento

<<<<<<< HEAD
Poiché Foundry usa un modello di ricompensa PPLNS, le ricompense del mining dipendono dalle share contribuite durante la finestra di ricompensa della pool, non solo dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate mostrato dalla dashboard dell'ASIC con quello segnalato da Foundry.
- Esamina le share rifiutate o obsolete e i problemi di connessione.
- Mantieni stabile la connessione di rete, perché i tempi di inattività riducono le share inviate e le ricompense potenziali.

## Altri modi per ottenere hashrate

- **Mining ospitato:** Possiedi la macchina; una struttura si occupa dell'alimentazione, del raffreddamento e spesso delle riparazioni. Scegli comunque la pool e l'indirizzo per i pagamenti. Consulta [minezec.org hosted mining](https://minezec.org/hosting/).
- **Noleggio di hashrate:** Noleggia hashrate Equihash su un marketplace e collegalo a una pool. Non devi ospitare hardware, ma i costi possono superare i guadagni e i prezzi variano. Consulta [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: pool testnet e rete relay

Sovright (sovright.com) gestisce una mining pool Stratum V2 e una rete relay di blocchi separata. Svolgono funzioni diverse, quindi sono trattate separatamente qui sotto.
=======
Poiché Foundry utilizza un modello di ricompensa PPLNS, le ricompense di mining dipendono dalle share contribuite nella finestra di ricompensa della pool, anziché soltanto dall'hashrate istantaneo.

Pratiche di monitoraggio consigliate:

- Confronta l'hashrate della dashboard ASIC con l'hashrate segnalato da Foundry.
- Indaga sulle share rifiutate, le share stale o l'instabilità della connessione.
- Mantieni una connettività di rete stabile, perché i tempi di inattività riducono le share inviate e le potenziali ricompense.

## Altri modi per ottenere hashrate

- **Mining ospitato:** Possiedi la macchina; una struttura gestisce alimentazione, raffreddamento e spesso le riparazioni. Scegli comunque la pool e l'indirizzo di pagamento. Consulta il mining ospitato di [minezec.org](https://minezec.org/hosting/).
- **Noleggio di hashrate:** Noleggia hashrate Equihash su un marketplace e indirizzalo verso una pool. Non hai hardware da ospitare, ma i costi possono superare i guadagni e i prezzi oscillano. Consulta il noleggio di hashrate di [minezec.org](https://minezec.org/rental/).

## Sovright: pool testnet e rete relay

Sovright (sovright.com) gestisce una pool di mining Stratum V2 e una rete relay di blocchi separata. Svolgono compiti diversi, quindi sono trattate separatamente qui sotto.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Mining pool (mining.sovright.com)

<<<<<<< HEAD
La pool di Sovright opera su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per testare la configurazione del miner, non per guadagnare.

- Non serve un account per iniziare. Collega alla pool un miner Equihash CPU o ASIC e le tue share appariranno su una dashboard in tempo reale.
- Sovright pubblica anche un proxy Stratum V2 open source per chi vuole scegliere i propri block template invece di limitarsi a usare i job della pool:
=======
La pool di Sovright funziona su una testnet pubblica Zcash (NU6, Stratum V2), non sulla mainnet. La testnet non paga ZEC reali. Usala per testare la configurazione del tuo miner, non per guadagnare.

- Non è necessario un account per iniziare. Indirizza un miner CPU o ASIC Equihash verso la pool e le tue share appariranno su una dashboard in tempo reale.
- Sovright pubblica anche un proxy Stratum V2 open source per miner che desiderano scegliere i propri template di blocco anziché accettare semplicemente i job della pool:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

<<<<<<< HEAD
  Collega il miner al proxy invece che direttamente alla pool:
=======
  Indirizza il tuo miner verso il proxy anziché direttamente alla pool:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nome worker come `yourname.rig1`.

<<<<<<< HEAD
- La pagina sulla trasparenza di Sovright dichiara una politica "include all" per le transazioni schermate, a differenza di alcune pool che le escludono. Ogni blocco riceve un'attestazione firmata, così la politica può essere verificata in modo indipendente.
- Crea un account su mining.sovright.com (Google oppure accedi con l'email) per monitorare i tuoi worker invece dei dati di esempio della dashboard.

### Rete relay (relay.sovright.com)

Sovright gestisce anche una rete pubblica di relay di blocchi sulla mainnet Zcash. Quando una pool trova un blocco, la velocità con cui raggiunge il resto della rete determina quanto spesso viene orfanizzato: perde la gara di propagazione e la ricompensa del blocco va persa. Il relay inoltra i blocchi in quattro regioni usando il relay compatto dei blocchi con correzione degli errori in avanti.

La dashboard pubblica mostra l'effetto in tempo reale: nelle regioni collegate al relay i nuovi blocchi arrivano in molto meno della metà del tempo richiesto dal semplice gossip peer to peer, e la dashboard monitora il tasso di orphan della rete in tempo reale.

Questa infrastruttura è per chi gestisce le pool, non per i singoli miner. Il repository open source di infrastruttura per il mining di Sovright documenta un gateway relay submitblock per inoltrare alla mesh i blocchi trovati più velocemente del P2P nativo. Per collegarti, contatta direttamente Sovright (support@sovright.com) per ricevere gli indirizzi dei peer relay e una chiave di autenticazione.
=======
- La pagina di trasparenza di Sovright dichiara una politica "include all" per le transazioni schermate, a differenza di alcune pool che le filtrano. Ogni blocco riceve un'attestazione firmata affinché la politica possa essere verificata indipendentemente.
- Crea un account su mining.sovright.com (accesso con Google o email) per monitorare i tuoi worker anziché i dati della dashboard di esempio.

### Rete relay (relay.sovright.com)

Sovright gestisce separatamente una rete relay di blocchi pubblica sulla mainnet Zcash. Quando una pool trova un blocco, la velocità con cui quel blocco raggiunge il resto della rete determina quanto spesso viene orfanizzato, ovvero perde la gara di propagazione e la sua ricompensa va persa. Il relay inoltra i blocchi in quattro regioni usando il relay compatto dei blocchi con correzione degli errori in avanti.

La dashboard pubblica ne mostra l'effetto in tempo reale: le regioni connesse al relay ricevono nuovi blocchi in meno della metà del tempo necessario al gossip peer-to-peer semplice e la dashboard monitora il tasso di blocchi orfani in tempo reale della rete.

Questa è un'infrastruttura per operatori di pool, non per singoli miner. Il repository open source mining-infra di Sovright documenta un gateway relay submitblock per distribuire i blocchi trovati nella mesh più velocemente del P2P nativo. Per connetterti, contatta direttamente Sovright (support@sovright.com) per gli indirizzi dei peer relay e una chiave di autenticazione.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Mining usando il tuo Zebra nodo

<<<<<<< HEAD
Tutto quanto sopra indirizza il tuo miner verso la pool di qualcun altro. L’altra possibilità è eseguire un nodo tu stesso e far sì che il tuo software di mining gli chieda il lavoro. Poiché zcashd si è fermato il 18 luglio 2026, questo significa [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è limitato e specifico: crea modelli di blocco e accetta i blocchi risolti tramite la sua interfaccia RPC. L’hashing viene eseguito dal software di mining, mentre la condivisione delle ricompense tra più miner è compito del software per pool. La possibilità di trovare un blocco facendo mining da solo dipende dalla tua quota dell’hash rate della rete; questa sezione non cerca di stimarla. Per questo, nell’introduzione a questa pagina non si consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Mining Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), aggiornate all’8 ottobre 2026. I nomi delle chiavi e i valori predefiniti cambiano da una release all’altra, quindi consulta il Book prima di farci affidamento.
=======
Tutto ciò che precede indirizza il tuo miner verso la pool di qualcun altro. L'altra opzione consiste nell'eseguire un nodo autonomamente e fare in modo che il software di mining gli richieda lavoro. Poiché zcashd si è fermato il 18 luglio 2026, questo significa [Zebra](/zcash-tech/zebra-full-node), il nodo trattato in questa sezione.

Il ruolo di Zebra è limitato e specifico: crea modelli di blocco e accetta blocchi risolti tramite la sua interfaccia RPC. L'hashing viene eseguito dal software di mining, mentre la condivisione delle ricompense tra più miner è compito del software per pool. Il fatto che il mining in solitaria trovi mai un blocco dipende dalla tua quota dell'hash rate della rete, che questa sezione non cerca di stimare. Ecco perché l'introduzione di questa pagina non consiglia il mining in solitaria alla maggior parte degli utenti.

I passaggi seguono due pagine del Book di Zebra, [Mining Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) e [Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), come apparivano l'8 ottobre 2026. I nomi delle chiavi e i valori predefiniti cambiano tra le versioni, quindi controlla il Book prima di fare affidamento su di essi.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Imposta l’indirizzo che riceve la ricompensa

Crea un file di configurazione con le impostazioni predefinite, quindi modificalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

È necessario un indirizzo del miner ([Book: Indirizzo del miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra accetta un indirizzo trasparente P2PKH o P2SH, un indirizzo Sapling oppure un Unified Address. Per un Unified Address con più di un receiver, il Book dice che Zebra paga un solo receiver, "preferendo Orchard, poi Sapling e infine quello trasparente".
=======
Zebra accetta un indirizzo P2PKH o P2SH trasparente, un indirizzo Sapling o un indirizzo unificato. Per un indirizzo unificato con più di un receiver, il Book afferma che Zebra paga un singolo receiver, "preferendo Orchard, poi Sapling, poi trasparente".
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Due chiavi facoltative si trovano nella stessa sezione `[mining]`:

| Chiave | A cosa serve | Limite |
|---|---|---|
<<<<<<< HEAD
| `extra_coinbase_data` | Aggiunge un tag pubblico, come il nome di una pool, all’input coinbase di ogni blocco che mineri, dopo il marker interno di Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Oltre questo limite, "Zebra si rifiuta di avviarsi" |
| `miner_memo` | Aggiunge una memo schermata all’output della ricompensa. A differenza di `extra_coinbase_data`, non è pubblica: solo chi possiede le chiavi di visualizzazione dell’indirizzo che la riceve può leggerla ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Funziona solo quando la ricompensa viene inviata a un receiver schermato. Con un indirizzo trasparente "non ha effetto senza segnalarlo" |
=======
| `extra_coinbase_data` | Aggiunge un tag pubblico, come il nome di una pool, all'input coinbase di ogni blocco che minieri, dopo il marcatore di Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Oltre questo limite, "Zebra rifiuta di avviarsi" |
| `miner_memo` | Allega un memo schermato all'output della ricompensa. A differenza di `extra_coinbase_data`, non è pubblico: può leggerlo soltanto chi possiede le chiavi di visualizzazione dell'indirizzo ricevente ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Funziona soltanto quando la ricompensa va a un receiver schermato. Con un indirizzo trasparente "non ha silenziosamente alcun effetto" |
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Apri la porta RPC

Il software di mining comunica con Zebra tramite JSON-RPC, che resta disattivato finché non gli fornisci un indirizzo su cui restare in ascolto ([Book: Sezione RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 è la porta RPC standard su Mainnet. `127.0.0.1` mantiene la porta raggiungibile soltanto dalla stessa macchina.

<<<<<<< HEAD
A partire da Zebra 2.0.0, la porta RPC è protetta da un cookie, con un metodo simile a quello usato da zcashd. Zebra scrive il cookie all’avvio dell’endpoint RPC e lo elimina all’arresto. Per impostazione predefinita, il file si trova nella directory della cache di Zebra, per esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:
=======
A partire da Zebra 2.0.0, un cookie protegge la porta RPC, con un metodo simile a quello usato da zcashd. Zebra scrive il cookie quando l'endpoint RPC si avvia e lo elimina allo spegnimento. Per impostazione predefinita, il file si trova nella directory cache di Zebra, ad esempio `/home/user/.cache/zebra/.cookie` su Linux, e contiene una riga:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e, con esso, l’unica autenticazione disponibile sulla porta RPC: chiunque possa raggiungere la porta può quindi chiamarla.
=======
`rpc.cookie_dir` sposta il file. `rpc.enable_cookie_auth = false` disattiva il controllo e, con esso, l'unica autenticazione della porta RPC: chiunque possa raggiungere la porta potrà quindi chiamarla.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Avvia Zebra e attendi la sincronizzazione

```bash
zebrad
```

<<<<<<< HEAD
Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi che la sincronizzazione finisca. Il log mostra `sync_percent=100.000%` al termine ([Book: eseguire zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) tratta i requisiti hardware e lo spazio su disco.
=======
Zebra legge la configurazione dalla posizione predefinita. Passa `-c /path/to/zebrad.toml` per usare un altro file. Attendi il completamento della sincronizzazione. Il log mostra `sync_percent=100.000%` quando è terminata ([Book: Esecuzione di zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) tratta dell'hardware e dello spazio su disco.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Verificalo con getblocktemplate

<<<<<<< HEAD
`getblocktemplate` è la chiamata che il software di mining usa per ottenere il lavoro, quindi è anche il test più rapido ([Book: testare la configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Inserisci al posto di `__cookie__:PASSWORD` il contenuto del tuo file cookie:
=======
`getblocktemplate` è la chiamata che il software di mining effettua per ottenere lavoro, quindi è anche il test più rapido ([Book: Verifica della configurazione](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Inserisci il contenuto del tuo file cookie al posto di `__cookie__:PASSWORD`:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configurazione funzionante restituisce un oggetto `result` con i campi necessari a un miner, tra cui `previousblockhash`, `coinbasetxn`, `target` e `height`. Se hai impostato `extra_coinbase_data`, il Book spiega come trovare il tuo tag in `coinbasetxn.data`.

<<<<<<< HEAD
### Indirizza il software di mining al nodo

Fornisci al software di mining o per pool l’endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password del cookie. Il Book dice che Zebra "supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining" ([Book: eseguire una pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).
=======
### Indirizza il tuo software di mining verso di esso

Fornisci al tuo software di mining o per pool l'endpoint RPC, `127.0.0.1:8232`, e il nome utente e la password contenuti nel cookie. Il Book afferma che Zebra "supporta i metodi RPC necessari per eseguire la maggior parte dei software per pool di mining" ([Book: Eseguire una pool di mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Due note del Book prima di scegliere il software:

<<<<<<< HEAD
- **s-nomp serve solo per i test.** Il Book definisce "sperimentale" la sua configurazione di s-nomp e dice che s-nomp "non è compatibile con NU5, quindi alcune funzioni di mining sono disabilitate". La sua [guida a Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp "non è stato aggiornato ufficialmente per NU5 o per gli aggiornamenti di rete successivi" e indirizza i miner che operano in produzione verso software per pool compatibili con gli aggiornamenti attuali.
- **Zebra include uno stack già pronto.** Il repository Zebra contiene una configurazione Compose Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) che avvia Zebra insieme a una pool di mining e, se lo chiedi, un miner per CPU. La pool inclusa è s-nomp e, a meno che tu non la cambi, si avvia su Testnet: usala quindi per capire come interagiscono i vari componenti.
=======
- **s-nomp è solo per i test.** Il Book definisce la sua configurazione s-nomp "sperimentale" e afferma che s-nomp "non è compatibile con NU5, quindi alcune funzioni di mining sono disattivate". La sua guida [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) aggiunge che s-nomp "non è stato aggiornato ufficialmente per NU5 o aggiornamenti di rete successivi" e indirizza i miner di produzione verso software per pool che supportino gli aggiornamenti attuali.
- **Zebra include uno stack pronto all'uso.** Il repository di Zebra contiene una configurazione Compose di Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) che avvia Zebra insieme a una pool di mining e, se lo richiedi, un miner CPU. La pool inclusa è s-nomp e si avvia su Testnet, salvo modifiche, quindi considerala un modo per comprendere i componenti mobili.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Il percorso con Docker

<<<<<<< HEAD
Il percorso più breve del Book usa l’immagine `zfnd/zebra` Docker, passando l’indirizzo e la porta RPC come variabili d’ambiente ([Book: mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Il comando seguente è quello del Book con una modifica: pubblica la porta RPC solo sull’indirizzo di loopback dell’host, così gli altri dispositivi non possono raggiungerla.
=======
Il percorso più breve del Book usa l'immagine `zfnd/zebra` Docker, con l'indirizzo e la porta RPC passati come variabili d'ambiente ([Book: Mining con Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Il comando seguente è quello del Book con una modifica: pubblica la porta RPC soltanto sull'indirizzo loopback dell'host, così le altre macchine non possono raggiungerla.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

<<<<<<< HEAD
Questo avvia un nodo Mainnet, pubblica la porta P2P (8233) sull’host Docker e rende la porta RPC (8232) raggiungibile solo dall’host stesso. Stampa il cookie con:
=======
Questo avvia un nodo Mainnet, pubblica la porta P2P (8233) sull'host Docker e rende la porta RPC (8232) raggiungibile soltanto dall'host stesso. Stampa il cookie con:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** Quello è l’indirizzo su cui Zebra è in ascolto all’interno del container. Docker inoltra una porta pubblicata all’interfaccia di rete del container, quindi un Zebra in ascolto su `127.0.0.1` all’interno del container non riceverebbe la connessione, nemmeno dall’host. Il `127.0.0.1:` davanti a `-p` è ciò che mantiene la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, aprendola su ogni interfaccia di rete dell’host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce a Zebra di avviarsi su Testnet, e viceversa.
=======
- **Mantieni `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** È l'indirizzo su cui Zebra resta in ascolto all'interno del container. Docker inoltra una porta pubblicata all'interfaccia di rete del container, quindi un Zebra in ascolto su `127.0.0.1` all'interno del container non riceverebbe la connessione, nemmeno dall'host. Il valore `127.0.0.1:` davanti a `-p` mantiene la porta fuori dalla rete.
- **Il comando del Book** pubblica la porta RPC con `-p 8232:8232`, che la apre su ogni interfaccia di rete dell'host.
- **Per fare pratica su Testnet**, aggiungi `-e ZEBRA_NETWORK__NETWORK="Testnet"`, imposta `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, pubblica `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e fornisci un indirizzo Testnet. Un indirizzo Mainnet impedisce l'avvio di Zebra su Testnet, e viceversa.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Pagare i miner e gestire il portafoglio esulano da questa sezione. Per la gestione del portafoglio, consulta [Zallet](/zcash-tech/zallet).

## Suggerimenti e buone pratiche

<<<<<<< HEAD
- **Redditività:** usa i calcolatori (WhatToMine, [calcolatore di minezec.org](https://minezec.org/calculator/)). I valori cambiano in base al prezzo di ZEC, all’hash rate della rete e alle tariffe dell’elettricità. Un Z15 Pro è il dispositivo di riferimento attuale per le stime.
- **Privacy:** preferisci gli indirizzi unified (`u1…`) e le pool senza account. Scherma subito i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** usa password robuste e attiva la 2FA sulle pool e sui portafogli. Non condividere mai le chiavi private. Cambia le credenziali predefinite degli ASIC.
- **Risoluzione dei problemi:** se non ricevi share, controlla il firewall, l’antivirus o eventuali errori di configurazione. Partecipa a forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** confronta l’hash rate mostrato dalla dashboard dell’ASIC con quello riportato dalla pool. Indaga sulle share rifiutate o obsolete. Mantieni stabile la connessione.
- **Ambiente:** il mining consuma energia; se possibile, usa fonti rinnovabili. Nei climi più freddi, riutilizzare il calore può compensare parte dei costi.
- **Aggiornamenti:** Zcash continua a evolversi. Consulta le fonti ufficiali per verificare i cambiamenti alla rete.
=======
- **Redditività:** Usa calcolatori (WhatToMine, [calcolatore minezec.org](https://minezec.org/calculator/)). I numeri cambiano in base al prezzo di ZEC, all'hashrate della rete e alle tariffe elettriche. Un Z15 Pro è la macchina di riferimento attuale per le stime.
- **Privacy:** Preferisci indirizzi unificati (`u1…`) e pool senza account. Scherma tempestivamente i pagamenti trasparenti. Evita di riutilizzare gli indirizzi.
- **Sicurezza:** Usa password robuste; abilita il 2FA su pool/portafogli. Non condividere mai le chiavi private. Modifica le credenziali ASIC predefinite.
- **Risoluzione dei problemi:** Se non ricevi share, controlla firewall, antivirus o una configurazione errata. Unisciti a forum come [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Monitoraggio:** Confronta l'hashrate nella dashboard ASIC con l'hashrate riportato dalla pool. Esamina le share rifiutate o obsolete. Mantieni una connessione stabile.
- **Ambiente:** Il mining consuma energia; se possibile, usa fonti rinnovabili. Il riutilizzo del calore può compensare parte del costo nei climi più freddi.
- **Aggiornamenti:** Zcash continua a evolversi. Controlla le fonti ufficiali per le modifiche alla rete.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Pagine correlate

- [Zcash Pool di mining](/using-zcash/zcash-mining-pools) — elenchi e confronti tra pool
- [Zcash Politica monetaria](/start-here/zcash-monetary-policy) — ricompense dei blocchi ed emissione
<<<<<<< HEAD
- [Portafogli](/using-zcash/wallets) — scegli un portafoglio per ricevere i pagamenti
- [Zebra Full node](/zcash-tech/zebra-full-node) — esegui un tuo nodo
- [minezec.org](https://minezec.org/) — guida pratica al mining incentrato sulla privacy (domestico, ospitato, a noleggio, pool senza account)
=======
- [Portafogli](/using-zcash/wallets) — scegli un portafoglio per i pagamenti
- [Zebra Full Node](/zcash-tech/zebra-full-node) — esegui il tuo nodo
- [minezec.org](https://minezec.org/) — guida pratica sul mining incentrata sulla privacy (domestico, ospitato, a noleggio, pool senza account)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
