<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

Una zk-SNARK è una prova breve che un'affermazione è vera. Chiunque può verificarla rapidamente e non rivela nulla, se non che l'affermazione è valida. Zcash usa queste prove affinché la rete possa verificare una transazione schermata senza sapere chi l'ha inviata, chi l'ha ricevuta o quale importo è stato trasferito.

## TL;DR

- **zk-SNARK** sta per Zero-Knowledge Succinct Non-Interactive Argument of Knowledge (argomento succinto non interattivo a conoscenza zero).
- Ti permette di dimostrare di sapere qualcosa senza rivelarlo. «Succinto» significa che la prova è breve e rapida da verificare.
- In Zcash, la prova dimostra che una transazione schermata è valida (le monete esistono, hai il diritto di spenderle e gli importi sono in pareggio) senza mostrarne i dettagli.
- Ogni pool Zcash ha un proprio sistema di prove. Sprout è stato inizialmente basato su BCTV14, mentre Sapling usa Groth16; entrambi richiedono una configurazione fidata. Orchard usa Halo 2, che non ne richiede alcuna.
- Un sistema di prove può comunque contenere bug. Nel 2026 è stato individuato e corretto un vincolo mancante nel circuito Orchard; da Ironwood (NU6.3), Orchard è utilizzabile solo per spendere.

---

## Immagine / Analogia

### Il Sudoku risolto

Supponiamo che tu affermi di aver risolto un Sudoku molto difficile. Potresti mostrare la griglia compilata, ma così chi la verifica conoscerebbe la tua soluzione e potrebbe copiarla. Una prova a conoscenza zero è come consegnare a chi verifica una breve ricevuta che lo convince dell'esistenza di una soluzione valida, mentre la griglia resta nascosta.

Le prove reali sono matematiche, non cartacee, ma l'idea è la stessa. La rete Zcash è chi verifica, e la «soluzione» sono i dati privati della tua transazione.

## Cosa dimostra la prova in una transazione Zcash

Quando invii ZEC schermati, il tuo wallet crea una prova sul tuo dispositivo e la allega alla transazione. Ogni nodo verifica la prova, che lo convince che:

- le monete che spendi esistono nel pool;
- sei autorizzato a spenderle;
- le stesse monete non vengono spese due volte;
- gli importi in entrata e in uscita sono in pareggio.

I nodi non apprendono nessuno dei dettagli sottostanti. La prova non è una cifratura: il contenuto di un pagamento, incluso il memo, viene cifrato separatamente per il destinatario.

## Prodei sistemi per pool

| Pool | Prodel sistema | Configurazione fidata |
|--|--|--|
| Sprout | BCTV14 al lancio, Groth16 in seguito | Sì, tramite una cerimonia del 2016 |
| Sapling | Groth16 | Sì, tramite una cerimonia multi-parte |
| Orchard | Halo 2 | No |
| Ironwood | Usa il protocollo Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Consulta la pagina [Ironwood](/zcash-tech/ironwood) |

Una configurazione fidata produce casualità segreta che deve essere distrutta. Se qualcuno la conservasse, potrebbe falsificare le prove, creando così monete dal nulla. Non rivelerebbe i dati privati di nessuno. Halo 2 ha eliminato questa dipendenza, che è il motivo principale per cui Orchard è stato sviluppato su di esso. Sprout è un pool legacy; consulta [Sprout](/zcash-tech/sprout) e [Sapling](/zcash-tech/sapling) per i design precedenti.

### Cosa è successo nel 2026

L'assenza di una configurazione fidata non significa che non ci siano bug. Nel maggio 2026, dei ricercatori hanno trovato un vincolo mancante nel circuito Orchard (CVE-2026-54496), che in teoria avrebbe potuto permettere a chi genera prove in malafede di falsificarne una. [NU6.2](/zcash-tech/nu6-2) ha corretto il problema e non sono state segnalate prove di sfruttamento. In seguito, [Ironwood (NU6.3)](/zcash-tech/ironwood) ha reso Orchard utilizzabile solo per spendere. Nel luglio 2026, zkSecurity ha pubblicato un [audit del codice Orchard corretto](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 e halo2_gadgets 0.5.0), commissionato dalla Tachyon Foundation. Il rapporto afferma che i risultati dell'analisi non influiscono sulla sicurezza del protocollo Orchard distribuito. La pagina [Halo](/zcash-tech/halo) riporta la cronologia completa.
## Errori comuni

| Convinzione comune | Qual è la situazione reale |
|--|--|
| "Un zk-SNARK rende private tutte le transazioni Zcash." | La prova protegge le transazioni schermate. Una transazione che coinvolge un indirizzo trasparente rivela comunque quelle parti. |
| "Tutti i pool Zcash usano le stesse prove." | Sprout è iniziato con BCTV14, Sapling usa Groth16 e Orchard usa Halo 2. |
| "Senza una configurazione fidata, il sistema non può avere bug." | Elimina solo un rischio. Il bug del circuito Orchard del 2026 dimostra che i circuiti possono comunque avere difetti. |
| "È la prova a nascondere il mio pagamento." | La prova dimostra la validità. Il contenuto del pagamento è nascosto dalla crittografia e dalla progettazione delle note. |
| "Una prova a conoscenza zero può essere invertita per recuperare i dati." | È costruita in modo da non rivelare nulla oltre alla veridicità dell'affermazione. |

---

## Approfondimento: come funzionano le zk-SNARKs

Le sezioni seguenti illustrano la teoria alla base delle prove. Non sono necessarie per usare Zcash.

### Prorove che si possono verificare rapidamente

Una prova è un'affermazione accompagnata da una sequenza di passaggi che consente a chiunque di confermare che l'affermazione è vera. La matematica funziona così: chiunque può verificare autonomamente che la somma degli angoli di un triangolo è 180 gradi, assumendo il ruolo del verificatore. In crittografia, sia il dimostratore sia il verificatore sono algoritmi.

L'informatica chiama **prove NP** le prove che si possono verificare in modo efficiente. L'idea è che esista una soluzione e che il dimostratore la fornisca al verificatore perché la controlli in tempo polinomiale. Un sistema di prova di questo tipo ha due proprietà:

- **Completezza:** un'affermazione vera ha una prova e un dimostratore onesto può farla accettare.
- **Solidità:** un'affermazione falsa non ha una prova. Nessun dimostratore disonesto può convincere il verificatore di qualcosa di falso.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Interazione e casualità

Invece di leggere una singola prova, il verificatore può dialogare con il dimostratore per diversi round. Le domande del verificatore sono casuali, quindi il dimostratore deve essere in grado di rispondere correttamente a ogni possibile domanda. Grazie all'interazione e alla casualità, un verificatore che opera solo in tempo polinomiale probabilistico può essere convinto di affermazioni che una singola prova NP non potrebbe dimostrare in modo efficiente.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Tipo di affermazione | Significato | Una prova NP | Prova interattiva |
|--|--|--|--|
| NP | Esiste una soluzione | Sì | Sì |
| co-NP | Non esiste una soluzione | Non si ritiene possibile | Sì |
| #P | Contare quante soluzioni esistono | Non si ritiene possibile | Sì |
| PSPACE | Affermazioni alternate | Non si ritiene possibile | Sì |

### Cosa significa conoscenza zero

Un protocollo è a conoscenza zero se il verificatore non apprende nulla dall'interazione, oltre al fatto che l'affermazione è vera. Ciò che il verificatore potrebbe calcolare in seguito, avrebbe già potuto calcolarlo prima: i round di messaggi non ne hanno aumentato le capacità.

I crittografi formalizzano questo concetto con un **simulatore**, un algoritmo che non conosce il segreto ma può comunque produrre trascrizioni simili a una conversazione reale tra dimostratore e verificatore. Le due visuali, reale e simulata, sono **computazionalmente indistinguibili** se nessun algoritmo efficiente a cui vengono forniti molti campioni riesce a distinguerle meglio di quanto farebbe tirando a indovinare. In altre parole, la probabilità di scegliere quella giusta resta pari a 1/2, più una quantità troppo piccola per essere rilevante.

I protocolli interattivi sono più utili quando c'è un unico verificatore, come un revisore fiscale in una prova a conoscenza zero delle imposte.

### Cos'è uno SNARK?

Uno **SNARK** è un argomento di conoscenza succinto e non interattivo: una prova breve che un'affermazione è vera, rapida da verificare e inviata in un unico messaggio dal dimostratore al verificatore, che poi accetta o rifiuta. Uno **zk-SNARK** aggiunge la conoscenza zero, così la prova non rivela nulla sui dati segreti.

Per esempio, si può dimostrare l'affermazione "Conosco un messaggio m tale che SHA256(m) è uguale a un dato valore" senza rivelare m.

### Da un calcolo a una prova

Uno SNARK inizia trasformando l'affermazione in un problema **polinomiale**. Un polinomio è una somma di termini composti da costanti, variabili ed esponenti di variabili, come 3x² + 8x + 17. Il calcolo stesso viene rappresentato come un **circuito aritmetico**: un grafo aciclico diretto in cui ogni nodo esegue un'addizione o una moltiplicazione, come un circuito booleano trasmette bit sui suoi fili, ma usando numeri invece.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

In questo esempio, il dimostratore vuole convincere il verificatore di conoscere valori per a, b e c che soddisfano il circuito.

1. **Impegni.** Il dimostratore inserisce tutti i valori del circuito, privati e pubblici, in un impegno. Un impegno nasconde i suoi input usando una funzione il cui output non può essere invertito. Una funzione hash come SHA-256 è un esempio di ciò che si può usare in uno schema di impegno. Il dimostratore invia gli impegni al verificatore, che non può recuperare i valori originali da essi, e poi dimostra di conoscere il valore in ciascun nodo.
2. **Non interattività.** La trasformazione di Fiat-Shamir elimina lo scambio di messaggi. Il dimostratore genera le sfide casuali che il verificatore avrebbe inviato eseguendo una funzione hash crittografica, che funge da oracolo casuale. Il dimostratore può quindi inviare un unico messaggio che il verificatore controlla.
3. **Mattoni fondamentali per circuiti generici.** Uno SNARK per un circuito qualsiasi richiede due elementi. Uno *schema di impegno funzionale* consente al dimostratore di impegnarsi su un polinomio con una stringa breve, che il verificatore può usare per confermare le valutazioni dichiarate di quel polinomio. Un *oracolo interattivo polinomiale* consente al verificatore di chiedere al dimostratore di aprire gli impegni in punti a sua scelta e verifica che l'identità valga tra di essi.

### Configurazione

Una procedura di configurazione aiuta il verificatore riassumendo un circuito e producendo parametri pubblici. Esistono tre tipi:

| Configurazione | Come funziona | Esempi |
|--|--|--|
| Configurazione fidata per circuito | Si esegue una volta per ogni circuito. La casualità segreta (la stringa di riferimento comune) deve essere mantenuta segreta e distrutta. Se qualcuno la conserva, un dimostratore disonesto può dimostrare affermazioni false. | [Groth16](https://eprint.iacr.org/2016/260) |
| Setup fidato ma universale | Il setup fidato viene eseguito una sola volta e può poi essere usato per preelaborare molti circuiti. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Setup trasparente (senza setup fidato) | La preelaborazione non usa affatto casualità segreta. | [SCURO](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 ha prove molto brevi, che possono essere verificate rapidamente, ma richiede un setup fidato. I sistemi trasparenti evitano un setup fidato, al costo di prove leggermente più lunghe o di un dimostratore che potrebbe richiedere più tempo per essere eseguito.

Gli SNARK sono utili quando molti verificatori devono controllare la stessa prova, come su una blockchain quale Zcash: i nodi validatori non devono interagire con il dimostratore per più round per ogni prova.

## Come vengono usati zk-SNARKs in Zcash?

Le prove a conoscenza zero impongono un comportamento onesto in un protocollo senza rivelare alcuna informazione. Zcash è una blockchain pubblica, quindi ogni nodo deve poter verificare le regole. Le prove consentono ai nodi di verificare che una transazione privata rispetti le regole di consenso senza scoprire altro al riguardo.

[Video esplicativo](https://www.youtube.com/watch?v=Kx4cIkCY2EA): in questa lezione Ariel Gabizon descrive l’albero dei commitment delle note di Zcash, la valutazione cieca di polinomi e le sfide nascoste omomorficamente, e spiega come vengono implementati sulla rete.

Leggi [Libro di Halo 2](https://zcash.github.io/halo2/index.html) per ulteriori informazioni.

---

## Approfondimenti

- [Audit di Zcash: Orchard (zkSecurity, luglio 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Bibliografia sulla conoscenza zero - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs con Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 e gli SNARK senza configurazioni fidate - Sean Bowe su Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Dimostrazioni a conoscenza zero con Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Prove a conoscenza zero interattive - articolo di Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Lezione 1: Introduzione e storia degli ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Spiegazione semplice dei circuiti aritmetici - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [La scalabilità è noiosa, la privacy è morta: prove a conoscenza zero, a cosa servono?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Pagine correlate

- [Halo](/zcash-tech/halo) - il sistema di prova alla base di Orchard, senza setup fidato
- [Pool schermati](/using-zcash/shielded-pools) - come i pool usano queste prove
- [Ironwood](/zcash-tech/ironwood) - perché Orchard è ora utilizzato solo per le spese
- [Sapling](/zcash-tech/sapling) - il pool Groth16 e la sua cerimonia di setup
- [Sicurezza post-quantistica in Zcash](/zcash-tech/post-quantum-security) - come i futuri rischi quantistici si rapportano alla crittografia Zcash
- [Asset schermati di Zcash](/zcash-tech/zcash-shielded-assets) - asset proposti sul protocollo Orchard
- [Chi può vedere il tuo pagamento in Zcash?](/start-here/who-can-see-your-zcash-payment) - cosa rimane pubblico e cosa viene nascosto dalla schermatura