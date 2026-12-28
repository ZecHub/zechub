# Zero to Zero Knowledge: Lelantus Protocollo

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus è un protocollo per la privacy introdotto nel 2019. Si basa su Zerocoin ed è stato usato da Firo (in precedenza Zcoin) per le transazioni private on-chain. Da allora, Firo ha ritirato Lelantus V1.0 in favore del suo successore, Spark. Questa pagina spiega le idee alla base di Lelantus, perché Firo lo ha sostituito e come entrambi si confrontano con Zcash.

## Stato

| Protocollo | Stato, secondo Firo |
|---|---|
| Lelantus V1.0 | Ritirato. Non è più possibile effettuare nuove coniazioni. La finestra di riscatto per le monete possedute prima del 18 gennaio 2024 si è chiusa al blocco 1,223,500, intorno al 20 dicembre 2025. |
| Spark | Attivo sulla mainnet dal 18 gennaio 2024. Oggi è il protocollo di Firo per le transazioni private. |

Dettagli e date sono riportati negli annunci di Firo: [Spark è attivo](https://firo.org/2024/01/18/spark-is-live.html) e [Chiusura del periodo di riscatto di Lelantus V1.0](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Origini

Zcash e Firo partono da basi diverse. Zcash si basa sul protocollo **Zerocash** e su zk-SNARKs. Firo si basa su **Zerocoin** e i suoi protocolli per la privacy si sono evoluti in più fasi:

1. **Zerocoin**: il progetto originale; in seguito ne è stata compromessa la solidità.
2. **Sigma**: ha eliminato il trusted setup, ma permetteva di coniare solo tagli fissi.
3. **Lelantus**: ha eliminato i tagli fissi.
4. **Spark**: il successore di Lelantus, con indirizzi propri e un progetto modulare delle prove.

## Il problema di Sigma

Gli utenti di Sigma potevano coniare monete solo in tagli fissi. Questo suddivideva l’insieme di anonimato in base al taglio, rendendo più piccolo ciascun insieme. Inoltre, apriva la strada all’analisi temporale tra una coniazione e il successivo riscatto, nonché al problema del «resto contaminato», in cui il resto di una spesa può essere collegato all’input.

## Come Lelantus ha migliorato la privacy

Lelantus consente agli utenti di coniare monete di valore arbitrario in un unico insieme più grande, il che:

- elimina gli insiemi di anonimato distinti per taglio,
- riduce gli attacchi temporali tra coniazione e riscatto,
- elimina il problema del resto contaminato, perché i riscatti parziali mantengono nascosti il resto e gli importi.

## Idee chiave

- **Impegni sulle monete.** Un impegno su una moneta è un impegno con doppia offuscazione al numero di serie e al valore della moneta. Svolge un ruolo simile a quello di una nota in Zcash. Viene pubblicato sul registro quando la moneta viene creata.
- **Da Basecoin a zerocoin.** Gli utenti passano da una «basecoin» trasparente a monete private. Come in Zcash, le transazioni trasparenti sono una scelta esplicita.
- **Prove one-of-many.** Consentono a chi spende di dimostrare che un impegno in un insieme ampio è proprio, e di recuperare i valori necessari per verificare il saldo, senza rivelare quale sia e senza un trusted setup. Una tecnica correlata compare nella ricerca di Monero (vedi [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo nasconde l’indirizzo IP del nodo che trasmette una transazione. Nella fase stem, la transazione viene inviata a un peer casuale; nella fase fluff passa al normale protocollo gossip, rendendo difficile risalire alla sua origine.

## Spark: il successore

Spark è progettato per nascondere il mittente, il destinatario e l’importo. Secondo Firo, usa un insieme modulare di prove a conoscenza zero, ciascuna delle quali copre una proprietà specifica, invece di un singolo circuito complesso, e non richiede un trusted setup. Spark ha un proprio formato di indirizzo, distinto dagli indirizzi trasparenti di Firo.

Nell’agosto 2026, Firo ha divulgato una vulnerabilità che riguardava le spese Spark con input multipli e ha pubblicato una mitigazione. Leggi [Rapporto di Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) per i dettagli e gli aggiornamenti successivi sullo stato, poiché al momento della pubblicazione la questione era ancora in fase di risoluzione.

## Confronto con Zcash

| | Firo (Lelantus, ora Spark) | Pool schermati di Zcash |
|---|---|---|
| Fondamento | Discendenza da Zerocoin | Discendenza da Zerocash |
| Pro del sistema | Prove one-of-many e altre prove a conoscenza zero; nessun trusted setup | zk-SNARKs (Orchard usa Halo 2, senza trusted setup) |
| Insieme di anonimato | Ampio insieme di monete | Ogni nota nel pool schermato |
| Transazioni trasparenti | Facoltative, scelte esplicitamente | Facoltative, scelte esplicitamente |

## Approfondimenti

- [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
- [Pool schermati](/using-zcash/shielded-pools): come funzionano i pool di Zcash
- [Tecnologia Firo](https://firo.org/about/tech/): la descrizione dei propri protocolli fornita da Firo