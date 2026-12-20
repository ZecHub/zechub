# Zcash Recupero dei fondi del portafoglio

> **NU7 attivato su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Non consente le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo con transazioni di versione 4, quindi il percorso di migrazione dalla pool Sprout legacy non funziona più.
>
> **Sprout è ora congelato nel ghiaccio.** Gli strumenti esistenti non possono più spostare i fondi Sprout in Sapling, in indirizzi trasparenti o verso qualsiasi altra destinazione. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto alcuno. Se hai le chiavi Sprout, conservale al sicuro.

Il percorso di recupero da seguire dipende da ciò che hai ancora e da dove si trovano i fondi. Seed, chiavi di spesa, chiavi di visualizzazione e file del portafoglio non sono intercambiabili. Una frase mnemonica può derivare le chiavi del portafoglio per molti portafogli, ma non sostituisce ogni chiave legacy o file del portafoglio. Una chiave di visualizzazione può rivelare l'attività schermata, ma non può autorizzare una spesa.

## Sicurezza e responsabilità

È fondamentale che tu comprenda i rischi legati alla gestione delle chiavi private e che le protegga da accessi non autorizzati. La sicurezza dei fondi dipende dalla tua responsabilità nel salvaguardare le chiavi private. Il recupero richiede l'autorità di spesa corretta e un percorso attualmente supportato per la pool che contiene i fondi. Tieni privato il materiale di recupero e non condividere seed, chiavi di spesa o file del portafoglio con persone di cui non ti fidi.

## Parti da ciò che hai

> **Prima di iniziare:** stabilisci innanzitutto **che cosa stai recuperando e quale materiale di recupero hai ancora**. Per un seed attuale o una chiave di spesa non-Sprout supportata può bastare un normale ripristino. Il materiale più vecchio, come un seed Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma, può richiedere un percorso di recupero dedicato.
>
> Se pensi che i fondi siano in **Sprout**, verifica di avere ancora l'autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per spostare i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i normali ripristini non-Sprout da seed e chiavi supportati. Usa **Argos 2.0.0 o versioni successive** per recuperare Zecwallet Lite, file legacy del portafoglio e chiavi di spesa Sapling autonome. I fondi Sprout non possono essere spostati da NU7 (vedi la nota sopra); Argos continua a identificare i record Sprout in un file del portafoglio, ma non li scansiona né li spende più.
>
> Usa la tabella qui sotto in base a **ciò che hai davvero**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia da qui |
| --- | --- |
| Una frase mnemonica o una **chiave di spesa non-Sprout supportata** di un portafoglio attuale o mantenuto di recente, compreso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Solo una **chiave di visualizzazione** | Zkool può importare le chiavi di visualizzazione supportate per l'accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare una spesa di recupero. Trova il seed o la chiave di spesa corrispondente. |
| Un seed Zecwallet Lite di 24 parole | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, oppure una chiave di spesa Sapling autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) o una versione successiva: è la versione NU7 e il team Argos chiede agli utenti della versione 1.6.1 e precedenti di aggiornare prima di effettuare un nuovo sweep. |
| Materiale Sprout (un saldo `zc...` in una `wallet.dat` oppure una chiave di spesa Sprout) | Da NU7 nessuno strumento può spostarlo; vedi la nota in cima alla pagina. Conservalo al sicuro. Il percorso legacy tramite sidecar nella [guida completa](/research/zec-pool-migration/view) non funziona più su Mainnet. |
| Nessun seed o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai un seed o una chiave di spesa funzionante a qualcuno che ti contatta senza che tu l'abbia richiesto. |

## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i vecchi ZEC schermati durante il recupero. Il percorso dipende dalla pool schermata che contiene attualmente i fondi.

### Quale percorso per ciascuna pool

| I tuoi fondi sono in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (non più possibile) | Da quando si è attivato NU7 (blocco 3,543,405), i fondi Sprout non possono essere spostati su Mainnet; vedi la nota sopra. Conserva al sicuro la tua `wallet.dat` o chiave di spesa Sprout. Argos 2.0.0 ha rimosso la scansione e la spesa di Sprout, e il percorso legacy tramite sidecar dipende dalle transazioni di versione 4 che NU7 non consente. |
| **Sapling** | **Sapling → Ironwood** | Non serve un ambiente di recupero Sprout. Usa un portafoglio attuale che possa sia recuperare o spendere il tuo specifico account Sapling, sia creare transazioni Ironwood. Il solo supporto Ironwood non dimostra che sia supportato il recupero legacy di Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo l'uscita. Usa il flusso di migrazione da Orchard a Ironwood integrato in un portafoglio attuale compatibile. Vedi [Fondi recuperati e la pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Percorso decisionale in cinque domande

1. **È Sprout?** Una frase mnemonica da sola indica un percorso di recupero dell'era Sapling/Orchard successiva, non Sprout. Un indirizzo `zc...` o un portafoglio ripristinato che mostra un saldo Sprout indica Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o datadir, un backup `z_exportwallet` o una chiave di spesa Sprout esportata. Il solo indirizzo `zc...` non basta.
3. **Argos o il sidecar legacy?** Per Sprout, nessuno dei due funziona da NU7: conserva le chiavi e fermati qui. Per i fondi trasparenti, Sapling o Orchard in una `wallet.dat`, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o versioni successive con un seed o file Zecwallet Lite oppure una chiave di spesa Sapling autonoma.
4. **Hai già un datadir zcashd sincronizzato e non potato?** Questo serve solo per il percorso legacy tramite sidecar. Copia i dati esistenti del nodo solo dopo un arresto regolare; altrimenti la guida completa illustra le opzioni con snapshot e da zero.
5. **Dove finiscono i fondi?** **Ironwood.** Sprout passa prima da Sapling perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida completa alla migrazione della pool ZEC

Per la guida di migrazione completa, con percorsi di recupero dettagliati, comandi, commissioni, requisiti hardware, considerazioni sulla privacy, risoluzione dei problemi e note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa alla migrazione della pool ZEC in ZecHub](/research/zec-pool-migration/view)

## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore Zcash mantenuto di YWallet, realizzato dallo stesso sviluppatore. Supporta il recupero di fondi trasparenti e schermati moderni, comprese le chiavi Sapling legacy, ma **non Sprout**.

Qui sono trattati due casi:

1. **Ripristinare un account** da una frase mnemonica, una chiave privata o una chiave di visualizzazione
2. **Effettuare lo sweep dei fondi** da un portafoglio che ha sempre supportato solo indirizzi trasparenti

### 1) Ripristinare un account

1. Installa Zkool dalla [pagina delle versioni](https://github.com/hhanh00/zkool2/releases) e aprila
2. Nella schermata **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare questo account
4. Attiva **Restore Account?**. Appariranno i campi della chiave e dell'altezza di nascita
5. Incolla la tua chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi mnemoniche, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione consente solo la lettura e non può autorizzare una spesa.
6. Per un account vecchio, inserisci un'**altezza di nascita**. Zkool non scansiona i blocchi precedenti a questa altezza, quindi, se non sei sicuro, scegli un'altezza precedente alla prima attività del portafoglio. Un'altezza di nascita troppo recente può far sembrare mancanti transazioni reali.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l'account e poi sincronizzalo

### Ripristinare un seed proveniente da un altro portafoglio

Se il seed proviene da un portafoglio che segue ZIP 316, compresi ZODL (in precedenza Zashi), Zingo o zcashd, attiva **Advanced Options** e abilita **Use Internal Change** prima di salvare.

ZIP 316 usa un indirizzo interno/di resto separato. Ripristinare uno di questi account senza **Use Internal Change** può far sembrare mancanti gli output di resto, anche se i fondi esistono ancora.

In **Advanced Options** trovi altri due campi:

- **Extra Passphrase (optional)**, solo se il portafoglio originale ne usava una
- **Account Index**, se il portafoglio originale conteneva più account con lo stesso seed. I fondi potrebbero trovarsi sotto un indice diverso

> **Questi due campi appaiono solo dopo aver inserito una frase mnemonica valida nel campo Key.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima il seed, poi apri Advanced Options.

### 2) Effettuare lo sweep dei fondi da un portafoglio solo trasparente

Se il vecchio portafoglio o account conteneva solo ZEC trasparenti, ripristina prima l'account, trova tutti gli indirizzi trasparenti usati e poi sposta i fondi verso una destinazione schermata attuale sotto il tuo controllo. Non dare per scontato che un vecchio brand di portafogli fosse sempre solo trasparente: alcuni prodotti hanno aggiunto il supporto schermato nelle versioni successive.

1. Ripristina l'account seguendo i passaggi sopra
2. Apri l'account e vai alla pagina **Receive Funds**
3. Tocca la lente d'ingrandimento nella barra in alto (**Find other transparent addresses**). I portafogli che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti a partire da un solo seed; questa funzione trova quelli che contengono fondi
4. **Reimposta e sincronizza l'account in seguito.** I nuovi indirizzi trovati rilevano i saldi solo alla scansione successiva; se salti questo passaggio, sembrerà che lo sweep non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo trovi tre pulsanti con icone. Non hanno etichette, quindi passa il cursore o tienili premuti per vederne i nomi:
   - **Shield One** (scudo contornato) sposta un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) sposta in una volta sola tutto da ogni indirizzo trasparente
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** Schermare più indirizzi in una sola transazione li collega pubblicamente come appartenenti alla stessa persona. Zkool lo segnala prima di eseguire Shield All.

6. Esamina la transazione e inviala

Unshield All è utile quando prelevi verso un exchange che accetta solo indirizzi trasparenti. I pulsanti per schermare appaiono solo se l'account ha un indirizzo schermato; Unshield All appare solo se ne ha uno trasparente.

## Zecwallet Lite e recupero dei portafogli legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. Il suo metodo di derivazione del seed è diverso da quello usato dai portafogli attuali, quindi importare la stessa frase in un portafoglio moderno può far perdere fondi conservati presso gli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente desktop di recupero creato per questo e altri casi di recupero legacy.

Argos legge seed Zecwallet Lite e file del portafoglio, zcashd `wallet.dat` e chiavi di spesa estese Sapling autonome, e recupera da essi fondi trasparenti, Sapling e Orchard. Dalla versione 2.0.0 non scansiona né spende più Sprout: quando un file del portafoglio contiene record Sprout, Argos li identifica, spiega la restrizione NU7 e recupera le altre chiavi. Argos è uno strumento di recupero, non un portafoglio da usare ogni giorno: esamina localmente il materiale originale, esegui la scansione e poi trasferisci i fondi con uno sweep in un portafoglio mantenuto che controlli.

Least Authority [ha sottoposto a verifica](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero è gratuito. Durante lo sweep può comparire una richiesta facoltativa di donazione a Sovright.

> **Non inserire mai un seed in un sito web.** Il sito Argos serve solo per scaricare l'app e consultare la [guida per l'utente](https://argos.sovright.com/guide.html). Le chiavi restano nell'app desktop firmata. La validazione avviene in locale tramite il checksum BIP-39. Il campo del seed si cancella all'avvio della scansione. Chiunque ti scriva chiedendoti quel seed "per aiutarti a recuperare i fondi" sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l'app desktop dal [sito ufficiale di Argos](https://argos.sovright.com) o dalla pagina delle versioni di [GitHub](https://github.com/sovright/argos/releases). Verifica checksum o firme quando vengono pubblicati.
2. Usa **Argos 2.0.0 o versioni successive**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) aggiorna il calendario del consenso per NU7, compresi la selezione del ramo della transazione, la scadenza e i limiti delle azioni schermate, e suddivide gli sweep più grandi in batch. Gli utenti della versione 1.6.1 e precedenti dovrebbero aggiornare prima di effettuare un nuovo sweep. Se un recupero è stato interrotto con una versione precedente, conserva il portafoglio originale e i vecchi dati di recupero: l'aggiornamento non rende valide le vecchie transazioni firmate. Controlla lo stato della transazione salvata, poi esegui una nuova scansione ed esamina la proposta prima di ripetere lo sweep.
3. Lavora su un computer di cui ti fidi. Preferisci la crittografia dell'intero disco. Non condividere lo schermo mentre sono visibili un seed, una passphrase o una chiave di spesa.
4. Prepara un indirizzo Unified di destinazione da un portafoglio mantenuto che controlli, come [ZODL](https://zodl.com/). Verifica l'indirizzo in quel portafoglio prima di incollarlo in Argos.

### Recupero del seed

1. Apri Argos e scegli **I have my 24-word seed phrase**. Per recuperare un seed non serve un file del portafoglio.
2. Incolla la frase e fai clic su **Validate seed**. Se il seed risulta valido, continua.
3. Inserisci l'**altezza del blocco di nascita**, oppure la stima più vicina del momento in cui è stato creato il portafoglio. Scegliere un'altezza precedente richiede più tempo, ma è più sicuro che stimarla troppo recente.
4. Nei controlli del server, usa la preimpostazione per il server attuale oppure inserisci URL lightwalletd. Gli URL separati da virgole vengono provati nell'ordine indicato. Esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l'indirizzo Unified di destinazione.
6. Fai clic su **start scan**. A seconda dell'altezza del blocco di nascita, la scansione può durare da qualche minuto a qualche giorno. Puoi chiudere e riaprire lo stesso ambiente di lavoro: la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima della commissione e la destinazione, poi fai clic su **sweep**.

La trasmissione di uno sweep è irreversibile. Conserva il file del portafoglio originale finché non hai eseguito lo sweep di ogni pool pertinente e il portafoglio di destinazione non mostra i fondi previsti. Una volta completato il recupero, ritira i segreti legacy invece di continuare a usarli per nuove attività.

### File del portafoglio e chiavi autonome

Nella schermata iniziale, **I have a wallet file** consente di usare un file Zecwallet Lite, un zcashd `wallet.dat` o chiavi di spesa estese Sapling autonome. Le chiavi di spesa Sprout autonome non possono più essere usate per uno sweep (vedi le note [Sprout](#sprout-notes)).

Argos legge i file del portafoglio senza modificarli. Se il portafoglio è crittografato, inserisci la passphrase quando ti viene richiesta; viene usata in memoria e non viene scritta sul disco. Prima di avviare una scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per uno sweep perché non possono autorizzare una spesa.

### Note Sprout

Argos 1.x poteva cercare le note Sprout ed eseguire uno sweep verso Sapling. NU7 non consente le transazioni di versione 4, l'unico formato che può spendere i fondi Sprout, quindi [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ha rimosso la scansione e la spesa di Sprout. L'importazione del portafoglio continua a identificare i record Sprout e a spiegare la restrizione, recuperando le chiavi supportate.

Se hai fondi Sprout, conserva la `wallet.dat`, la chiave di spesa Sprout e qualsiasi checkpoint capace di effettuare spese scritto da una vecchia versione di Argos. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, anche se al momento non ne è previsto alcuno.

## Fondi recuperati e pool Ironwood

Da quando l’aggiornamento Ironwood (NU6.3) è stato attivato il 28 luglio 2026, la pool Orchard consente solo di spendere i fondi. Non può entrarci nuovo valore e quello già presente ne esce attraverso il turnstile (tornello) verso Ironwood.

Se i fondi recuperati si trovano in Orchard, spostali in Ironwood usando il **flusso di migrazione integrato nel portafoglio aggiornato**. Dopo NU6.3, Orchard consente solo di uscire.

Zkool 6.37.0 è la versione corrente al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o successive: le versioni precedenti non conoscono l’altezza del blocco di attivazione di NU7 su Mainnet (blocco 3.543.405), quindi creano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Il suo approccio alla migrazione è incentrato sulla privacy, ma non equivale alla conformità a ZIP 318. Altri portafogli aggiornati possono usare una migrazione graduale secondo ZIP 318. Segui la schermata di migrazione e le note di rilascio della versione installata del portafoglio, senza inventare importi o tempistiche manuali.

Una migrazione graduale può richiedere più transazioni, quindi la commissione totale può essere più alta rispetto a un trasferimento in un’unica operazione.

> **Gli importi della migrazione sono pubblici.** Quando il valore attraversa il turnstile, l’importo e l’altezza del blocco sono visibili on-chain, anche se mittente e destinatario restano schermati. Quando la privacy è importante, usa il criterio di migrazione privata e graduale integrato nel portafoglio, insieme a strumenti per la privacy a livello di rete come Tor o un altro livello di privacy affidabile, se opportuno. La privacy a livello di rete può nascondere il collegamento con il tuo IP, ma non l’importo pubblico trasferito.

## Deep Recovery con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero Zingo Labs **ancora in corso**, attualmente incentrato sui file del portafoglio Zecwallet Lite e sulla migrazione tra formati di portafoglio. Il README al momento indirizza chi vuole recuperare fondi all’opzione di esportazione **Zingolib**, mentre il supporto più completo per ZeWIF è ancora in fase di sviluppo.

Consideralo uno strumento avanzato per casi particolari, non il percorso di recupero predefinito. Per seed Zecwallet Lite, file del portafoglio, zcashd `wallet.dat` e chiavi di spesa autonome supportate, prova prima Argos. Prima di fare affidamento su ciò che ZExCavator ha recuperato, verificalo in un portafoglio mantenuto.

## Recupero professionale se non hai la seed

Se hai perso la seed o la chiave, non puoi avviare un ripristino autonomo. Alcune persone in questa situazione si rivolgono a un’azienda specializzata nel recupero professionale per password dimenticate, guasti hardware o dischi illeggibili.

Questo percorso non equivale a ripristinare una seed che hai ancora. Non consegnare una seed funzionante a chiunque si offra di "recuperarla" per te. Le truffe che sfruttano questo servizio sono comuni.

[Unciphered](https://unciphered.com) è una delle aziende che svolgono questo lavoro internamente e di cui hanno parlato testate come Wired. Offre servizi generali di recupero di criptovalute, non uno strumento specifico per Zcash, e fa pagare il lavoro. ZecHub non raccomanda alcuna azienda di recupero. Se scegli questa strada, verifica personalmente il dominio ufficiale e considera truffatore chiunque ti contatti per primo con un messaggio privato.

Se hai ancora una seed o una chiave di spesa funzionante, prova invece prima un percorso di recupero autonomo, come Zkool o Argos sul tuo computer.

## YWallet non è più mantenuto

YWallet è stato per molto tempo lo strumento di recupero consigliato in questa pagina e molte guide meno recenti lo indicano ancora.

Il suo sviluppatore ora dichiara che, dall’aggiornamento Ironwood, YWallet non supporta più Zcash e indirizza chi usa Zcash a **Zkool**, il successore mantenuto. Conserva il materiale seed e le chiavi di YWallet, ma non avviare una nuova migrazione di Zcash in YWallet.

Se hai già materiale di recupero di Zcash proveniente da YWallet, ripristinalo in Zkool seguendo il percorso supportato per seed e chiavi descritto sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli sono mantenuti e il loro livello di Ironwood, incluso Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l'aggiornamento e perché i fondi vengono migrati
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - accesso in sola lettura senza possibilità di spendere
- [Nodi per lightwallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici che lightwalletd Argos può usare
- [Argos guida per l'utente](https://argos.sovright.com/guide.html) - guida ufficiale di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - guida passo passo di Argos e una nota sul recupero professionale
