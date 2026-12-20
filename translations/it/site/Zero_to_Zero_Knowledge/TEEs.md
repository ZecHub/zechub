# Zero to Zero Knowledge: Ambienti di esecuzione fidati (TEE)

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Un Trusted Execution Environment (TEE) è un’area protetta di un processore in cui il codice può operare su dati che il resto della macchina, compresi il proprietario e il sistema operativo, non può leggere. Alcune blockchain usano i TEE per garantire la privacy. Zcash no: si basa sulle prove a conoscenza zero. Questa pagina spiega come funzionano i TEE, dove vengono usati nelle blockchain e quali sono i compromessi.

## Perché blockchain e TEE vengono abbinati

Le due tecnologie hanno punti di forza opposti:

| | Blockchain | TEE |
|---|---|---|
| Disponibilità e persistenza dello stato | Sì | No: un’enclave non mantiene uno stato proprio |
| Verifica pubblica dell’intero stato | Sì | No |
| Calcolo privato e intensivo | Limitato | Sì |

Un design che le combina può eseguire calcoli privati all’interno delle enclave, mentre la chain mantiene lo stato e il registro pubblico.

## Come funziona un TEE

- **Enclave.** Il codice e i dati all’interno dell’enclave sono cifrati in memoria e decifrati solo all’interno del processore.
- **Attestazione remota.** L’enclave può dimostrare a un soggetto remoto di essere hardware sicuro autentico, di eseguire l’applicazione prevista e di non essere stata manomessa. L’attestazione si basa su chiavi private custodite nell’hardware, che non possono essere lette dall’esterno.
- **Sigillatura dei dati.** Poiché un’enclave non dispone di archiviazione persistente, prima di archiviare i dati all’esterno li cifra con una chiave derivata dalla CPU. Solo lo stesso sistema può dissigillarli.

## Esempi nelle blockchain

**Secret Network** è una chain basata su SDK Cosmos i cui validatori eseguono enclave SGX Intel. Le transazioni vengono elaborate all’interno delle enclave e i dati vengono decifrati solo lì, così i contratti possono operare su input, output e stato cifrati. Un seed di cifratura del consenso è custodito all’interno del TEE di ciascun validatore e i contratti usano chiavi di cifratura univoche.

**Oasis Network** offre smart contract confidenziali tramite il suo Sapphire ParaTime. I dati cifrati entrano nel TEE insieme al contratto, vengono decifrati ed elaborati al suo interno, quindi ricifrati prima di uscirne.

## TEE e chiavi dei validatori

ProI validatori proof-of-stake devono mantenere segrete le proprie chiavi di firma, rimanere online ed evitare di firmare messaggi in conflitto, cosa che può comportare lo slashing. Un TEE può custodire e usare queste chiavi senza esporle in chiaro: è uno dei motivi per cui i TEE compaiono nei design proof-of-stake.

## Limiti e rischi

La privacy che dipende da un TEE dipende dalla fiducia nel produttore del chip e nell’hardware. Questa fiducia è stata messa alla prova:

- **Attacchi side-channel e fisici.** I ricercatori hanno estratto ripetutamente segreti dai TEE. Nell’ottobre 2025, l’attacco *TEE.Fail* ha dimostrato che, con un dispositivo personalizzato collocato tra il processore e la memoria DDR5, un attaccante con accesso fisico poteva estrarre chiavi da Intel SGX e TDX, nonché da AMD SEV-SNP. Le chiavi di attestazione estratte possono consentire a un attaccante di impersonare hardware sicuro autentico. Vedi [Il resoconto di Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Posizione dei produttori.** Intel e AMD hanno dichiarato che gli attacchi fisici non rientrano tra le minacce da cui questi prodotti proteggono. I ricercatori non hanno segnalato prove di un loro utilizzo reale.
- **Cosa significa.** Un TEE è più efficace contro gli attaccanti remoti. Un operatore di nodo con accesso fisico alla macchina rappresenta un modello di minaccia diverso.

## Confronto con Zcash

| | Privacy basata su TEE | Pool schermati Zcash |
|---|---|---|
| Da dove deriva la privacy | Isolamento hardware | Prove a conoscenza zero |
| Di cosa ci si deve fidare | Del produttore del chip, dell’attestazione e della sicurezza fisica dei nodi | Della crittografia e dell’implementazione del protocollo |
| Dati visibili ai validatori | Decifrati all’interno delle enclave | Non disponibili: i validatori verificano solo le prove |
| Se l’hardware viene compromesso | I dati possono essere esposti | Non applicabile |

In Zcash, le transazioni schermate vengono trasmesse e verificate pubblicamente e la prova non rivela nulla oltre alla validità. Zcash Gli asset schermati seguono lo stesso modello.

## Zcash e proof of stake

ZcashLa ricerca sul proof of stake ha prodotto [Collegamento incrociato](/zcash-tech/crosslink-protocol), un protocollo ibrido proposto che aggiunge un livello di finalità proof-of-stake alla chain proof-of-work di Zcash. Consulta quella pagina per il design e il suo stato.

## Approfondimenti

- [Protocollo Crosslink](/zcash-tech/crosslink-protocol)
- [The Hacker News: attacco a canale laterale TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa