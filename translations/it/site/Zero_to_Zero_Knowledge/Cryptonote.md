# Zero to Zero Knowledge: CryptoNote Protocollo

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote è un protocollo per il denaro digitale privato. Nasconde chi ha inviato un pagamento, chi lo ha ricevuto e, nelle versioni successive, l’importo inviato. È il design alla base di Monero e di diverse altre monete orientate alla privacy, e adotta un approccio alla privacy diverso da Zcash. Questa pagina ne illustra le idee principali e le mette a confronto.

## Contesto

Il whitepaper di CryptoNote è stato pubblicato nel 2013 con lo pseudonimo «Nicolas van Saberhagen». Bytecoin è stata la prima criptovaluta lanciata sul protocollo. Monero (XMR) è il progetto più noto basato su di esso; anche Aeon e altri lo hanno utilizzato.

## Cosa offre CryptoNote

| Funzionalità | Cosa fa |
|---|---|
| Transazioni non tracciabili e non collegabili | Le firme ad anello nascondono il mittente; gli indirizzi stealth monouso nascondono il destinatario |
| Proof of work egualitario | Un algoritmo di mining memory-hard, pensato per mantenere CPU e GPU competitive con gli ASIC |
| Emissione dinamica | La ricompensa per blocco diminuisce gradualmente anziché dimezzarsi a intervalli |

## Nascondere il mittente: firme ad anello

Una firma ad anello dimostra che una transazione è stata firmata da un membro di un gruppo di chiavi, senza rivelare quale. Quando spendi, il tuo output reale viene mescolato con diversi output esca presi dalla blockchain. Un osservatore vede l’intero anello, ma non può capire quale membro sia quello reale.

Due dettagli sono importanti:

- **Immagini della chiave.** Ogni output speso produce un’immagine della chiave univoca. La rete rifiuta un’immagine della chiave già usata, impedendo così la doppia spesa senza identificare chi spende.
- **Dimensione dell’anello.** Il numero di esche è un parametro del protocollo. Un anello più grande offre un insieme più ampio di possibili mittenti, ma rende ogni transazione più grande. Monero usa un anello fisso di 16 membri: l’output reale e 15 esche.

## Nascondere l’importo: Ring CT

Il protocollo originale nascondeva il mittente, ma lasciava visibili gli importi, quindi le esche dovevano avere lo stesso importo. Le Ring Confidential Transactions (Ring CT) hanno colmato questa lacuna:

- Gli importi vengono sostituiti da **impegni di Pedersen**. Un impegno nasconde il valore, ma può essere sommato e confrontato, così la rete può verificare che gli input siano uguali agli output.
- Una **prova di intervallo** dimostra che ogni importo impegnato rientra in un intervallo valido, impedendo a chiunque di creare valore impegnandosi su un numero negativo. Monero usa prove di intervallo Bulletproofs+ a questo scopo.
- Gli **indirizzi stealth** forniscono al destinatario un nuovo indirizzo monouso per ogni pagamento, così gli output non possono essere collegati a un indirizzo pubblico.

## Proof of work egualitario

L’algoritmo di mining originale di CryptoNote, CryptoNight, è memory-hard: riempie un’ampia area di lavoro con dati pseudocasuali, esegue numerose operazioni di lettura e scrittura su di essa e calcola l’hash del risultato. L’obiettivo era ridurre il vantaggio dell’hardware ASIC specializzato. In pratica, sono comparsi ASIC per CryptoNight e da allora Monero è passato a un algoritmo diverso, RandomX (2019).

## Emissione dinamica

Bitcoin dimezza la ricompensa per blocco a intervalli fissi. CryptoNote invece riduce gradualmente la ricompensa, producendo una curva di emissione continua anziché a gradini. In seguito Monero ha aggiunto una **emissione di coda**, una piccola ricompensa costante per blocco che continua indefinitamente, così da garantire sempre un compenso ai miner. Zcash segue un programma diverso: un’offerta massima fissa di 21 milioni di ZEC con dimezzamenti.

## Dove è diretto Monero: FCMP++

Le firme ad anello hanno un limite noto: l’insieme di anonimato è costituito soltanto dall’anello e dipende da come vengono scelte le esche. La roadmap di Monero elenca **FCMP++** (prove di appartenenza all’intera catena, Full-Chain Membership Prorove) come lavoro in corso. Sostituirebbe le firme ad anello con una prova a conoscenza zero che dimostra che un output speso è uno di tutti gli output presenti sulla catena, avvicinando il design di Monero al modello di pool schermato già usato da Zcash. Segui il [Roadmap di Monero](https://www.getmonero.org/resources/roadmap/) per conoscerne lo stato; esistono reti di test, ma non fa parte del protocollo descritto sopra finché non sarà attivato sulla mainnet.

## Confronto con Zcash

| | CryptoNote (Monero) | Pool schermati di Zcash |
|---|---|---|
| Privacy del mittente | Firma ad anello su un insieme di esche | Prova a conoscenza zero; nessuna esca |
| Dimensione dell’insieme di anonimato | Un anello di dimensione fissa (16), scelto per ogni transazione | Ogni nota nel pool schermato |
| Importi | Nascosti con impegni di Pedersen e prove di intervallo | Nascosti all’interno della nota schermata |
| Fondamento crittografico | Firme ad anello, impegni | zk-SNARKs (Orchard usa Halo 2, senza configurazione fidata) |
| La privacy è | Predefinita per ogni transazione | Facoltativa: esistono sia transazioni trasparenti che schermate |

La differenza principale è l’insieme di anonimato. In un design basato su anelli, la privacy dipende da come vengono scelte le esche e dalla dimensione dell’anello. In un design a conoscenza zero, una spesa schermata è indistinguibile tra tutte le note del pool. Gli svantaggi, dall’altra parte, sono che zk-SNARKs costituiscono uno stack crittografico più recente e complesso e che gli utenti di Zcash devono scegliere di usare indirizzi schermati.

## Approfondimenti

- [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
- [Pool schermati](/using-zcash/shielded-pools): come funzionano i pool di Zcash
- [Specifiche tecniche di Monero](https://docs.getmonero.org/technical-specs/): il lato Monero di questo confronto

*Baseato sul thread Zero to Zero Knowledge di ZecHub su X: https://x.com/ZecHub/status/1636473585781948416*