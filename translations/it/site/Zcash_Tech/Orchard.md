<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard è il protocollo di pagamento schermato che NU5 ha introdotto al blocco 1,687,104 (31 maggio 2022 UTC). La pool Orchard è stata la principale pool schermata di Zcash fino a quando NU6.3 (Ironwood) l'ha resa disponibile solo per la spesa il 28 luglio 2026.

Cosa imparerai: come viene composta una transazione Orchard, cosa è cambiato rispetto a Sapling e perché "Orchard" ora indica sia un protocollo ancora in uso sia una pool da cui i fondi possono solo uscire.

Orchard è il terzo protocollo schermato di Zcash, dopo [Sprout](../zcash-tech/sprout) e [Sapling](../zcash-tech/sapling). È definito in [ZIP 224](https://zips.z.cash/zip-0224) e, in tutti i dettagli, nella [Zcash Specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf). Si è attivato con [NU5](../zcash-tech/nu5), insieme al formato di transazione versione 5 ([ZIP 225](https://zips.z.cash/zip-0225)) e agli indirizzi unificati ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 accredita Ying Tong Lai come autore originale, con Daira-Emma Hopwood, Jack Grigg, Sean Bowe e Kris Nuttycombe come responsabili. L'implementazione di riferimento è il crate [`orchard`](https://github.com/zcash/orchard) Rust e le sue prove sono generate con [Halo](../zcash-tech/halo) 2.

Perché è importante. ZIP 224 indica due ragioni per cui Zcash aveva bisogno di un nuovo protocollo schermato. Le prove Sprout e Sapling dipendono da parametri ottenuti tramite cerimonie di trusted setup e chiunque venisse a conoscenza del segreto alla base di quei parametri potrebbe creare prove false e contraffare ZEC. Inoltre, nessuno dei due protocolli funziona con i metodi efficienti noti per costruire prove ricorsive, che Zcash voleva usare in futuro per la scalabilità. Orchard risolve entrambi i problemi: Halo 2 non richiede un trusted setup e le curve di Orchard sono state scelte in modo da consentire la ricorsione in un futuro aggiornamento. Inoltre, una transazione Orchard rivela meno informazioni sulla propria struttura di una transazione Sapling. La pool Orchard non accetta più nuovi depositi, ma il protocollo continua a essere usato: la pool [Ironwood](../zcash-tech/ironwood) lo esegue con un circuito corretto.

## TL;DR

- Orchard si è attivato con NU5 al blocco 1,687,104 (31 maggio 2022 UTC). ZIP 224 elenca le modifiche rispetto a Sapling.
- Una transazione Orchard contiene un bundle di **azioni**. Ogni azione spende una nota e ne crea una, e uno dei due lati può essere un dummy dal valore zero. Una sola prova Halo 2 copre l'intero bundle.
- Sostituisce le prove Groth16 e le curve BLS12-381/Jubjub di Sapling con Halo 2 e il ciclo di curve Pallas/Vesta, eliminando così la necessità di un trusted setup.
- Non esiste un indirizzo Orchard autonomo. I receiver Orchard si trovano all'interno degli indirizzi unificati (`u1…`).
- Da NU6.3 (28 luglio 2026), la pool Orchard è disponibile solo per la spesa. Il protocollo Orchard continua a essere usato nella pool Ironwood e un portafoglio attuale che paga a un receiver Orchard invia i fondi a Ironwood.

## Analogia visiva

Una transazione Sapling è come un ufficio postale con due sportelli, uno per i pacchi in partenza e uno per quelli in arrivo. Nessuno può guardare dentro i pacchi, ma chi è in coda può contare quante persone hanno usato ciascuno sportello. Orchard sostituisce gli sportelli con una fila di cabine identiche. In ogni cabina consegni un pacco sigillato e ne prendi uno, e alcuni pacchi sono vuoti di proposito. Da fuori puoi contare le cabine, ma non puoi sapere quanti pacchi fossero veri.

## Il protocollo e la pool

Da NU6.3, gli ZIP usano il nome per indicare due cose diverse ([ZIP 229](https://zips.z.cash/zip-0229)):

| Termine | Significato |
|---|---|
| Orchard protocol | Il design crittografico: le curve Pallas e Vesta, l'hash Sinsemilla, il circuito Action e il funzionamento di note, commitment delle note, nullifier, chiavi e crittografia delle note |
| Orchard pool | La pool di valore creata da NU5, con il proprio albero dei commitment delle note, gli anchor e il saldo on-chain della pool di valore. Disponibile solo per la spesa da NU6.3 |
| Ironwood pool | Una seconda pool del protocollo Orchard, creata da NU6.3, con il proprio albero e saldo |

Questa pagina tratta del protocollo. Per informazioni sullo stato della pool e sul passaggio a Ironwood, vedi [Ironwood](../zcash-tech/ironwood) e [Pool schermate](../using-zcash/shielded-pools).

## Come funziona Orchard

Le transazioni Orchard sono composte da **descrizioni di azioni**. Ogni azione abbina una spesa a un output: consuma una nota e ne crea una. Una delle due parti può essere un dummy, una nota dal valore zero che occupa soltanto lo slot. Tutte le azioni di una transazione formano insieme il suo bundle Orchard.

Sapling funziona in modo diverso. Ha descrizioni separate per Spend e Output, quindi chiunque può contare le spese e gli output di una transazione. Le [Orchard note di design](https://zcash.github.io/orchard/design/actions.html) spiegano il compromesso. Le Sprout di JoinSplits nascondevano parte della struttura di una transazione, ma erano ingombranti. La suddivisione di Sapling ha reso molto meno costosa la creazione degli output, ma ne rivelava la struttura; perciò il suo transaction builder aggiunge padding alle transazioni, portandole ad almeno una spesa e due output. Le azioni nascondono di nuovo la struttura e mantengono comunque il bilanciamento del valore con commitment di valore in stile Sapling. Un portafoglio riempie le parti inutilizzate con dummy e può aggiungere intere azioni dummy, così il numero di azioni non rivela quante spese e quanti output reali contiene una transazione.

Un bundle Orchard contiene **una sola prova Halo 2, che copre tutte le azioni del bundle**; i nodi la verificano usando la verifying key Orchard. Tra le altre cose, la prova dimostra che ogni nota reale spesa si trova nell'albero dei commitment delle note. Il percorso Merkle che lo dimostra è un input privato della prova e non viene mai pubblicato. Tutte le azioni di un bundle usano lo stesso **anchor**, una radice dell'albero dei commitment delle note Orchard appartenente a un blocco precedente.

Ogni azione pubblica sulla chain questi campi ([ZIP 225](https://zips.z.cash/zip-0225)):

| Campo | Dimensione | Funzione |
|---|---|---|
| Value commitment (`cv`) | 32 byte | Si impegna al valore della nota spesa meno il valore della nuova nota, così il bundle può essere bilanciato senza mostrare gli importi |
| Nullifier (`nf`) | 32 byte | Segna la nota spesa come usata, senza rivelare quale nota fosse |
| Randomized verification key (`rk`) | 32 byte | La chiave con cui viene verificata la firma di autorizzazione della spesa dell'azione |
| Note commitment (`cmx`) | 32 byte | Commitment della nuova nota, aggiunto all'albero dei commitment delle note |
| Ephemeral key | 32 byte | Una chiave pubblica Pallas monouso usata per crittografare la nuova nota |
| Note ciphertext (`encCiphertext`) | 580 byte | La nuova nota e il suo campo memo, crittografati per il destinatario |
| Outgoing ciphertext (`outCiphertext`) | 80 byte | Permette al mittente di decrittografare in seguito ciò che ha inviato, usando le sue [chiavi di visualizzazione in uscita](../zcash-tech/outgoing-view-keys) |

Al di fuori delle azioni, il bundle contiene un byte di flag che attiva o disattiva le spese e gli output per l'intero bundle, il valore netto che entra o esce dalla pool (`valueBalanceOrchard`), l'anchor, la prova, una firma di autorizzazione della spesa di 64 byte per ogni azione e una firma di binding che collega i commitment di valore a `valueBalanceOrchard`. Ogni azione occupa 820 byte e la prova occupa 2,720 byte più 2,272 byte per azione. ZIP 225 e la sezione Action Descriptions della specifica del protocollo riportano la struttura esatta.

## Cosa è cambiato rispetto a Sapling

ZIP 224 descrive Orchard come un protocollo che segue da vicino il design di Sapling, con queste differenze:

| | Sapling | Orchard |
|---|---|---|
| Sistema di prova | Groth16, con parametri ottenuti tramite una cerimonia multipartitica | Halo 2 con aritmetizzazione PLONKish, senza trusted setup |
| Curve | BLS12-381, con Jubjub incorporata al suo interno | Pallas e Vesta, che formano un ciclo |
| Parti della transazione | Descrizioni separate di Spend e Output | Azioni, ciascuna composta da una spesa e un output |
| Prove | Una per ogni spesa e una per ogni output | Una per bundle |
| Hash per i commitment delle note e l'albero | Hash di Pedersen Bowe–Hopwood | Sinsemilla |
| Funzione del nullifier | BLAKE2s | Poseidon, più un punto della curva |
| Firme | RedJubjub | RedPallas |
| Diversificatori | Solo alcuni diversificatori producono un indirizzo valido | Ogni diversificatore produce un indirizzo valido |
| Formato dell'indirizzo | Indirizzi `zs…` Sapling | Nessuna stringa di indirizzo autonoma; i receiver Orchard si trovano all'interno degli indirizzi unificati (`u1…`) |
| Derivazione delle chiavi ZIP 32 | Hardened e non-hardened | Solo hardened |

Alcuni punti richiedono una breve spiegazione:

- **Pallas e Vesta.** Il numero di punti su ciascuna curva è uguale alla dimensione del campo base dell'altra curva, ed è questo che rende la coppia un ciclo. Pallas è la "curva applicativa" usata da Orchard per chiavi, note e firme. Vesta è la "curva del circuito" su cui vengono calcolate le prove Halo 2. ZIP 224 usa solo metà del ciclo. Il ciclo completo, come il supporto di Halo 2 alle prove ricorsive, è stato rimandato a futuri aggiornamenti; le prove Orchard non sono ricorsive.
- **Sinsemilla.** Un hash progettato per essere efficiente all'interno dei circuiti Halo 2. Orchard lo usa per i commitment delle note, per la chiave di visualizzazione in entrata e per l'albero dei commitment delle note.
- **Un group hash infallibile.** Sapling ricavava i punti degli indirizzi usando un hash che poteva fallire, ed è per questo che funzionavano solo alcuni diversificatori. Orchard mappa l'hash sulla curva con il metodo "simplified SWU", che riesce sempre; così ogni diversificatore produce un indirizzo valido.

## Chiavi e indirizzi

L'albero delle chiavi di Orchard è molto simile a quello di Sapling, con le semplificazioni elencate in ZIP 224 e nelle [Orchard note di design sulle chiavi](https://zcash.github.io/orchard/design/keys.html):

- Una chiave di spesa fornisce una **chiave di autorizzazione alla spesa** (per firmare), una **chiave di derivazione del nullifier** (`nk`) e un randomizer chiamato `rivk`. La **Full Viewing Key** è composta dalla chiave di verifica della spesa `ak`, da `nk` e da `rivk`.
- La **Incoming Viewing Key** è un commitment Sinsemilla di `ak` e `nk`, mentre la **Outgoing Viewing Key** deriva dalla Full Viewing Key invece di essere separata.
- Il segreto aggiuntivo per il nullifier di Sapling, `nsk`, è stato rimosso. Serviva da protezione nel caso in cui lo schema di firma venisse violato, ma i progettisti osservano che per creare le prove Sapling era necessario usare lo stesso dispositivo che crea la transazione, non qualcosa di piccolo come un portafoglio hardware; in pratica, quindi, `nsk` veniva custodito con una sicurezza paragonabile a quella di una Full Viewing Key.
- Ogni diversificatore produce un indirizzo valido, quindi un account può distribuire tutti gli [indirizzi diversificati](../zcash-tech/detecting-shielded-payments) non collegabili che vuole.

ZIP 224 non definisce una codifica Bech32 per un indirizzo Orchard singolo, una chiave di visualizzazione in entrata o una Full Viewing Key. Questi compaiono solo nelle codifiche unificate di ZIP 316, dove il receiver Orchard ha il typecode `0x03`. Le chiavi di spesa Orchard fanno eccezione e hanno una propria codifica Bech32m. Per vedere come si combinano i componenti di un indirizzo unificato, vedi [Visualizzare gli indirizziZcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) deriva le chiavi Orchard da un seed usando solo passaggi hardened, seguendo il percorso `m_Orchard / 32' / coin_type' / account'`. Il tipo di coin è quello registrato in SLIP 44: 133 per Zcash; per ogni testnet si usa 1. ZIP 32 definisce anche una chiave interna per ogni account, così il resto viene inviato a un indirizzo che il portafoglio non distribuisce.

## Note, nullifier e albero dei commitment

Una nota Orchard registra l'indirizzo del destinatario, il valore, un valore chiamato rho, una certa casualità e la casualità del suo commitment. Come per le note Sapling successive a [ZIP 212](https://zips.z.cash/zip-0212), la casualità deriva da un seed casuale.

Rho è impostato sul nullifier della nota spesa nella stessa azione. I nullifier non si ripetono mai, quindi ogni nuova nota ha un rho univoco. Questo funziona perché ogni output condivide la propria azione con una spesa, anche quando quella spesa è un dummy. Le [Orchard note di design sui nullifier](https://zcash.github.io/orchard/design/nullifiers.html) elencano tra gli obiettivi del design la resistenza agli attacchi che fanno accettare note non spendibili.

Il nullifier viene calcolato a partire da `nk`, rho, dalla casualità della nota e dal suo commitment, usando l'hash Poseidon e un punto fisso della curva. Senza `nk`, nessuno può collegare un nullifier alla nota che spende. Poiché `nk` fa parte della Full Viewing Key ma non della chiave di visualizzazione in entrata, una chiave di visualizzazione in entrata può rilevare i pagamenti in arrivo, ma non capire quando vengono spesi.

Orchard mantiene la struttura dell'albero di Sapling: un unico albero globale dei commitment delle note, di profondità fissa 32, a cui i commitment vengono aggiunti nell'ordine dei blocchi. Un anchor valido è la radice dell'albero al confine di un blocco. La differenza è che l'albero usa l'hash Sinsemilla ([Orchard note di design sull'albero dei commitment](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Il turnstile (tornello) al confine della pool

Il valore entra o esce dalla pool Orchard solo attraverso il campo `valueBalanceOrchard`. Insieme alla regola di consenso secondo cui il saldo di nessuna pool può diventare negativo ([ZIP 209](https://zips.z.cash/zip-0209)), questo forma un turnstile. ZIP 224 ne spiega l'effetto: un bug di contraffazione in Orchard resta confinato nella pool Orchard, mentre un bug di contraffazione in una pool più vecchia non può gonfiare Orchard. Il prezzo è che inviare valore da Orchard a qualsiasi destinazione che non sia Orchard mostra l'importo on-chain, e ZIP 224 chiede ai portafogli di spiegarlo chiaramente agli utenti. Vedi [Il turnstile](../zcash-tech/the-turnstile) per sapere come vengono controllati i saldi delle pool.

## Orchard oggi

Il circuito di Orchard è stato corretto da [NU6.2](../zcash-tech/nu6-2) a giugno 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Con NU6.3, al blocco 3,428,143 del 28 luglio 2026, la pool Orchard è diventata utilizzabile solo per le spese ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Nessuna transazione può aumentare il saldo della pool Orchard.
- Ogni azione della pool Orchard deve inviare il proprio output allo stesso destinatario della nota che spende. Puoi spostare o ribilanciare i tuoi fondi, ma non puoi pagare nessun altro all'interno della pool.
- Le transazioni Coinbase non possono contenere azioni della pool Orchard.

La pool [Ironwood](../zcash-tech/ironwood) usa il protocollo Orchard con il circuito corretto, transazioni di versione 6 e note recuperabili con un computer quantistico ([ZIP 2005](https://zips.z.cash/zip-2005)). Gli indirizzi unificati continuano a funzionare: un destinatario appartiene al protocollo Orchard, non a una pool, e la stessa chiave di visualizzazione in entrata trova note in entrambe le pool. Un portafoglio che supporta NU6.3 invia qualsiasi pagamento per un destinatario Orchard alla pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Non ci sono prove pubbliche che il bug del circuito sia stato usato per creare ZEC, ma non è possibile dimostrarlo dall'interno della pool Orchard. Per questo il valore Orchard ora esce attraverso [il turnstile](../zcash-tech/the-turnstile), dove viene conteggiato.

## Cosa non fa Orchard

- **Ricorsione.** Halo 2 e il ciclo Pallas/Vesta supportano le prove ricorsive, ma Orchard non le usa. ZIP 224 ha deliberatamente rimandato la ricorsione, invece di introdurre un intero progetto di scalabilità in un solo aggiornamento.
- **Altri asset.** Gli Shielded Assets [Zcash](../zcash-tech/zcash-shielded-assets) sono specificati come OrchardZSA, un'estensione del protocollo Orchard ([ZIP 226](https://zips.z.cash/zip-0226) e ZIP 227) le cui note memorizzano anche una base dell'asset. Entrambi gli ZIP sono ancora bozze e le normali note Orchard contengono solo ZEC.
- **Nascondere i passaggi tra pool.** Spostare valore da Orchard a Ironwood, Sapling o a un indirizzo trasparente mostra l'importo, come descritto sopra.

## Errori comuni

- **"Orchard non esiste più."** La pool Orchard è utilizzabile solo per le spese, ma il protocollo Orchard continua a funzionare nella pool Ironwood.
- **"Ogni azione ha la propria prova."** Una sola prova Halo 2 copre l'intero bundle.
- **"Quattro azioni significano quattro pagamenti."** I bundle vengono completati con spese e output fittizi, quindi il numero non indica quante azioni reali ci siano.
- **"Orchard ha un proprio formato di indirizzo."** Non è così. I destinatari Orchard compaiono solo all'interno degli indirizzi unificati.
- **"Nessun trusted setup significa nessun bug."** Halo 2 elimina la cerimonia, ma una prova è affidabile solo quanto il circuito che la genera. La vulnerabilità del 2026 era nell'implementazione del circuito Orchard.
- **"Se pago il mio vecchio indirizzo unificato, i fondi finiscono nella pool chiusa."** Un portafoglio aggiornato invia un pagamento per un destinatario Orchard alla pool Ironwood.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Action | Una spesa e un output gestiti come un'unica unità; uno dei due può essere fittizio |
| Bundle | Tutte le azioni Orchard in una transazione, con una prova e una firma di binding |
| Dummy note | Una nota di valore zero che riempie metà di un'azione, così la struttura effettiva della transazione resta nascosta |
| Nullifier | Un tag univoco pubblicato quando si spende una nota, per impedire di spendere due volte la stessa nota |
| Anchor | Una radice dell'albero dei commitment delle note a cui fa riferimento la prova di un bundle |
| Pallas and Vesta | La coppia di curve alla base di Orchard: Pallas per chiavi e note, Vesta per le prove |
| Sinsemilla | Una funzione hash poco costosa da calcolare all'interno dei circuiti Halo 2 |
| Spend-only | Una pool da cui i fondi possono uscire ma in cui non possono entrare |

## Domande frequenti

È ancora possibile pagare il mio indirizzo unificato? Sì. I destinatari appartengono al protocollo Orchard, quindi un portafoglio che supporta NU6.3 invia un pagamento per il tuo destinatario Orchard alla pool Ironwood, e il tuo portafoglio lo trova con la stessa chiave di visualizzazione in entrata. Tieni aggiornato il portafoglio.

La privacy cambia quando i fondi escono da Orchard? Ogni trasferimento in uscita da Orchard mostra il proprio importo on-chain, ovunque vadano i fondi. È quell'importo pubblico che il turnstile conteggia. I portafogli che seguono [ZIP 318](https://zips.z.cash/zip-0318) suddividono una migrazione in note di taglio fisso e le inviano separatamente nel tempo, rendendo più difficile individuare un saldo intero. Il mittente e il destinatario restano nascosti. Vedi [Il turnstile](../zcash-tech/the-turnstile) e [Chiavi di visualizzazione](../zcash-tech/viewing-keys).

Perché Orchard non ha bisogno di un trusted setup? Groth16, che Sapling usa, richiede una stringa di riferimento strutturata: un insieme di parametri che contiene un segreto nascosto, che una cerimonia deve distruggere. Halo 2 non ne usa una, quindi non esiste alcun segreto di questo tipo.

Orchard è la stessa cosa di Halo 2? No. Orchard è il protocollo schermato: note, chiavi, indirizzi e regole per spenderli. Halo 2 è il sistema di prova che Orchard usa per dimostrare che una transazione segue quelle regole.

Orchard ha sostituito Sapling? Non del tutto. Sapling è una pool separata che continua a funzionare e ad accettare fondi. ZIP 224 ha chiesto ai portafogli di spostare i fondi degli utenti in Orchard; da NU6.3, questo ruolo spetta a Ironwood.

## Verifica la tua comprensione

Un block explorer mostra una transazione il cui bundle Orchard contiene quattro azioni. Il mittente ha pagato quattro persone?

<details>
<summary>Risposta</summary>

Non necessariamente. Ogni azione abbina una spesa, che può essere fittizia, a un output, che può essere fittizio; inoltre, i portafogli completano i bundle con note fittizie. Quattro azioni potrebbero corrispondere a un singolo pagamento più il resto, con il resto usato come riempitivo. Una sola prova Halo 2 copre tutte e quattro le azioni, e gli importi e i destinatari restano crittografati.
</details>

### Risorse

- [ZIP 224: Orchard Protocollo schermato](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato delle transazioni di versione 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Indirizzi unificati e chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)
- [ZIP 32: Portafogli deterministici gerarchici schermati](https://zips.z.cash/zip-0032)
- [ZIP 229: Formato delle transazioni di versione 6](https://zips.z.cash/zip-0229), che definisce "protocollo Orchard", "pool Orchard" e "pool Ironwood"
- [ZIP 2006: Limitare i trasferimenti alla pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Conseguenze di NU6.3 per i portafogli](https://zips.z.cash/zip-0326)
- [Zcash Specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf)
- [Il libro di Orchard (note di progettazione)](https://zcash.github.io/orchard/)
- [Il libro di Halo 2](https://zcash.github.io/halo2/)

### Vedi anche

- [Pool schermate](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Il turnstile](../zcash-tech/the-turnstile)
- [Chiavi di visualizzazione](../zcash-tech/viewing-keys)
- [Visualizzare gli indirizzi Zcash](../guides/visualizing-zcash-addresses)

---

## Pagine correlate

- [Sapling](./Sapling.md) — il protocollo schermato Orchard si è ispirato a
- [NU5](./NU5.md) — l'aggiornamento che ha attivato Orchard
- [Halo](./Halo.md) — il sistema di prova alla base delle prove Orchard
- [Ironwood](./Ironwood.md) — la pool in cui ora funziona il protocollo Orchard
- [Rilevare pagamenti schermati](./Detecting_Shielded_Payments.md) — decrittazione di prova e indirizzi diversificati nella pratica
