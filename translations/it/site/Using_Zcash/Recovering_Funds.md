# Recupero dei fondi del portafoglio Zcash

> **NU7 è stata attivata su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Non consente le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo con transazioni di versione 4, quindi il percorso di migrazione fuori dalla pool Sprout legacy non funziona più.
>
> **Sprout è ora congelata nel ghiaccio.** Gli strumenti esistenti non possono più trasferire i fondi Sprout a Sapling, a indirizzi trasparenti o a qualsiasi altra destinazione. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto alcuno. Se detieni chiavi Sprout, conservale al sicuro.

Il percorso di recupero adatto dipende da ciò che hai ancora e da dove si trovano i fondi. Seed, chiavi di spesa, chiavi di visualizzazione e file del portafoglio non sono intercambiabili. Una frase mnemonica può derivare le chiavi del portafoglio per molti portafogli, ma non sostituisce ogni chiave legacy o file del portafoglio. Una chiave di visualizzazione può rivelare l'attività schermata, ma non autorizza una spesa.

## Sicurezza e responsabilità

È fondamentale che tu comprenda i rischi legati alla gestione delle chiavi private e le protegga dagli accessi non autorizzati. La sicurezza dei fondi dipende dalla tua responsabilità nel custodire le chiavi private. Il recupero richiede la corretta autorità di spesa e un percorso attualmente supportato per la pool che contiene i fondi. Mantieni privato il materiale di recupero e non condividere mai seed, chiavi di spesa o file del portafoglio con persone di cui non ti fidi.

## Parti da ciò che hai

> **Prima di iniziare:** stabilisci innanzitutto **che cosa stai recuperando e quale materiale di recupero hai ancora**. Per un seed attuale del portafoglio o una chiave di spesa non-Sprout supportata potrebbe bastare un normale ripristino. Il materiale più datato — come un seed Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma — potrebbe richiedere un percorso di recupero dedicato.
>
> Se pensi che i fondi siano in **Sprout**, verifica di avere ancora l'autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per trasferire i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i normali ripristini non-Sprout da seed e chiavi supportati. Usa **Argos** per il recupero Zecwallet Lite, i file legacy del portafoglio e le chiavi di spesa Sapling/Sprout autonome. Per Sprout, Argos è il primo percorso da provare; la guida completa sul campo descrive l'alternativa del sidecar legacy.
>
> Usa la tabella qui sotto in base a **ciò che hai davvero**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia qui |
| --- | --- |
| Una frase mnemonica o una **chiave di spesa non-Sprout** supportata, proveniente da un portafoglio attuale o mantenuto di recente, compreso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Solo una **chiave di visualizzazione** | Zkool può importare le chiavi di visualizzazione supportate per l'accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare la spesa dei fondi recuperati. Trova il seed o la chiave di spesa corrispondente. |
| Un seed Zecwallet Lite di 24 parole | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o un zcashd `wallet.dat`, oppure una chiave di spesa Sapling / Sprout autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Al 18 settembre 2026, v1.3.0 è la versione attuale e consigliata; usa v1.2.0 o successive per il recupero di `wallet.dat` e Sprout. |
| Materiale Sprout che Argos non può gestire, o un recupero in cui vuoi controllare direttamente i componenti legacy | Usa il percorso del sidecar legacy descritto nella [guida completa sul campo](/research/zec-pool-migration/view). |
| Nessun seed o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai un seed o una chiave di spesa funzionante a chi ti contatta senza che tu lo abbia richiesto. |

## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i vecchi ZEC schermati durante il recupero. Il percorso dipende dalla pool schermata in cui si trovano attualmente i fondi.

### Quale percorso usare per ogni pool

| I tuoi fondi sono in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Se hai `wallet.dat` o una chiave di spesa Sprout autonoma, prova prima il percorso attuale di recupero Argos. Se Argos non è adatto, usa il percorso del sidecar legacy descritto nella guida completa sul campo. I fondi Sprout devono arrivare prima in Sapling, poi possono proseguire verso Ironwood. Dall'attivazione di NU7 (blocco 3,543,405), i fondi Sprout non possono essere trasferiti su Mainnet; vedi la nota qui sopra. |
| **Sapling** | **Sapling → Ironwood** | Non serve un ambiente di recupero Sprout. Usa un portafoglio attuale che possa recuperare o spendere il tuo specifico account Sapling e creare transazioni Ironwood. Il solo supporto per Ironwood non dimostra il supporto per il recupero di Sapling legacy. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo l'uscita. Usa il flusso di migrazione integrato da Orchard a Ironwood di un portafoglio attuale compatibile. Vedi [Fondi recuperati e la pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flusso decisionale in cinque domande

1. **Si tratta di Sprout?** Una frase mnemonica da sola indica un percorso di recupero dell'era Sapling/Orchard successiva, non Sprout. Un indirizzo `zc...`, o un portafoglio ripristinato che mostra un saldo Sprout, indica Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o la datadir, un backup `z_exportwallet` o una chiave di spesa Sprout esportata. Un indirizzo `zc...` da solo non basta.
3. **Argos o il sidecar legacy?** Se hai `wallet.dat` o una chiave di spesa Sprout autonoma e vuoi semplicemente trasferire i fondi, prova prima [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa il percorso del sidecar legacy descritto nella guida completa sul campo se Argos non può gestire il materiale o se vuoi controllare direttamente l'intero stack di recupero.
4. **Hai già una datadir zcashd sincronizzata e non potata?** Questo conta solo per il percorso del sidecar legacy. Copia i dati esistenti del nodo solo dopo averlo arrestato correttamente; altrimenti la guida completa sul campo illustra le opzioni con snapshot o da zero.
5. **Dove finiranno i fondi?** **Ironwood.** Sprout passa prima per Sapling perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida completa sul campo alla migrazione della pool ZEC

Per la guida di riferimento completa alla migrazione, con percorsi di recupero dettagliati, comandi, commissioni, requisiti hardware, considerazioni sulla privacy, risoluzione dei problemi e note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa sul campo alla migrazione della pool ZEC in ZecHub](/research/zec-pool-migration/view)

## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore Zcash mantenuto di YWallet, realizzato dallo stesso sviluppatore. Supporta i percorsi di recupero trasparenti e schermati moderni, comprese le chiavi legacy Sapling, ma **non Sprout**.

Qui trovi le istruzioni per due situazioni:

1. **Ripristinare un account** da una frase mnemonica, una chiave privata o una chiave di visualizzazione
2. **Trasferire tutti i fondi** da un portafoglio che ha supportato solo indirizzi trasparenti

### 1) Ripristinare un account

1. Installa Zkool dalla [pagina delle release](https://github.com/hhanh00/zkool2/releases) e aprila
2. Nella schermata **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare l'account
4. Attiva **Restore Account?**. Compariranno i campi per la chiave e l'altezza di nascita
5. Incolla la chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi mnemoniche, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione è di sola lettura e non può autorizzare una spesa.
6. Per un vecchio account, inserisci una **Birth Height**. Zkool non esamina i blocchi precedenti a questa altezza, quindi se non sei sicuro scegli un'altezza precedente alla prima attività del portafoglio. Se imposti un'altezza di nascita troppo recente, le transazioni reali potrebbero sembrare mancanti.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l'account, poi sincronizzalo

### Ripristinare un seed da un altro portafoglio

Se il seed proviene da un portafoglio che segue ZIP 316 — compresi ZODL (in precedenza Zashi), Zingo o zcashd — attiva **Advanced Options** e seleziona **Use Internal Change** prima di salvare.

ZIP 316 usa un indirizzo interno/di resto separato. Se ripristini uno di questi account senza **Use Internal Change**, gli output di resto potrebbero sembrare mancanti anche se i fondi esistono ancora.

In **Advanced Options** trovi altri due campi:

- **Extra Passphrase (optional)**, solo se il portafoglio originale ne usava una
- **Account Index**, se il portafoglio originale conteneva più account sullo stesso seed. I fondi potrebbero trovarsi a un indice diverso

> **Questi due campi compaiono solo quando nel campo Key è inserita una frase mnemonica valida.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima il seed, poi apri Advanced Options.

### 2) Trasferire i fondi da un portafoglio solo trasparente

Se il vecchio portafoglio o account conteneva solo ZEC trasparenti, ripristina prima l'account, trova tutti gli indirizzi trasparenti usati, poi trasferisci i fondi a un indirizzo schermato attuale che controlli. Non dare per scontato che il brand di un vecchio portafoglio sia sempre stato solo trasparente: alcuni prodotti hanno aggiunto il supporto schermato nelle versioni successive.

1. Ripristina l'account seguendo i passaggi sopra
2. Apri l'account e vai alla pagina **Receive Funds**
3. Tocca la lente d'ingrandimento nella barra superiore (**Find other transparent addresses**). I portafogli che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti da un solo seed; questa funzione trova quelli che contengono fondi
4. **Reimposta e sincronizza l'account dopo la ricerca.** Gli indirizzi trovati da poco rilevano i saldi solo alla scansione successiva: se salti questo passaggio, sembrerà che il trasferimento non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo trovi tre pulsanti con icone. Non hanno etichette, quindi passaci sopra con il mouse o tienili premuti per visualizzarne i nomi:
   - **Shield One** (scudo delineato) trasferisce un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) trasferisce in una volta sola tutto da ogni indirizzo trasparente
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** Schermare più indirizzi in un'unica transazione li collega pubblicamente come appartenenti alla stessa persona. Zkool avvisa di questo rischio prima di eseguire Shield All.

6. Controlla la transazione e inviala

Unshield All è utile quando prelevi verso un exchange che accetta solo indirizzi trasparenti. I pulsanti per schermare compaiono solo se l'account ha un indirizzo schermato; Unshield All compare solo se ha un indirizzo trasparente.

## Zecwallet Lite e recupero dei portafogli legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. La derivazione dei seed differisce da quella usata nei portafogli attuali, quindi importare la stessa frase in un portafoglio moderno può non trovare i fondi conservati agli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente desktop di recupero progettato per questo e altri casi legacy.

Argos legge i seed e i file del portafoglio Zecwallet Lite, zcashd `wallet.dat`, le chiavi di spesa estese Sapling autonome e il materiale di spesa Sprout. Per Sprout, un seed Zecwallet Lite da solo non basta, perché quelle chiavi sono state generate separatamente. Argos è uno strumento di recupero, non un portafoglio per l'uso quotidiano: esamina il materiale di origine localmente, esegui la scansione, poi trasferisci i fondi a un portafoglio mantenuto che controlli.

Least Authority ha [verificato](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero è gratuito. Durante il trasferimento può comparire una richiesta facoltativa di donazione a Sovright.

> **Non inserire mai un seed in un sito web.** Il sito Argos serve solo per scaricare l'app e consultare la [guida per l'utente](https://argos.sovright.com/guide.html). Le chiavi restano nell'app desktop firmata. La validazione avviene localmente tramite il checksum BIP-39. Il campo del seed viene svuotato all'inizio della scansione. Chiunque ti scriva chiedendo il seed "per aiutarti a recuperare i fondi" sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l'app desktop dal [sito ufficiale di Argos](https://argos.sovright.com) o dalla pagina delle release di [GitHub](https://github.com/sovright/argos/releases). Verifica checksum o firme quando vengono pubblicati.
2. Usa la versione attuale di Argos. Al 18 settembre 2026, **v1.3.0** è la versione attuale e consigliata. Usa **v1.2.0 o successive per il recupero di `wallet.dat` e Sprout**. Le build precedenti alla 1.1.0 possono ancora eseguire la scansione, ma creano trasferimenti pre-Ironwood che la rete rifiuta; aggiorna e riprova.
3. Lavora su una macchina di cui ti fidi. Preferisci la crittografia dell'intero disco. Non condividere lo schermo mentre un seed, una passphrase o una chiave di spesa sono visibili.
4. Prepara un indirizzo Unified di destinazione da un portafoglio mantenuto che controlli, come [ZODL](https://zodl.com/). Conferma l'indirizzo nel portafoglio prima di incollarlo in Argos.

### Recupero di un seed

1. Apri Argos e scegli **I have my 24-word seed phrase**. Per recuperare un seed non serve un file del portafoglio.
2. Incolla la frase e fai clic su **Validate seed**. Se il seed risulta valido, continua.
3. Inserisci l'**altezza del blocco di nascita** o la stima più vicina al momento in cui è stato creato il portafoglio. Un'altezza precedente è più lenta, ma più sicura che fare una stima troppo recente.
4. Nei controlli del server, usa l'impostazione predefinita del server attuale oppure inserisci gli URL lightwalletd. Gli URL separati da virgole vengono provati in ordine. Esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l'indirizzo Unified di destinazione.
6. Fai clic su **start scan**. La scansione può durare da alcuni minuti a diversi giorni, a seconda dell'altezza di nascita. Puoi uscire e riaprire lo stesso ambiente di lavoro: la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima della commissione e la destinazione, poi fai clic su **sweep**.

La trasmissione di un trasferimento è irreversibile. Conserva il file originale del portafoglio finché non hai trasferito tutte le pool pertinenti e il portafoglio di destinazione non mostra i fondi previsti. Una volta completato il recupero, dismetti i segreti legacy invece di continuare a usarli per nuove attività.

### File del portafoglio e chiavi autonome

Nella schermata iniziale, **I have a wallet file** serve per un file Zecwallet Lite, un zcashd `wallet.dat` o chiavi di spesa estese Sapling autonome. Il recupero con chiave di spesa Sprout autonoma viene gestito dal percorso/CLI di recupero Argos Sprout.

Argos legge i file del portafoglio senza modificarli. Se il portafoglio è crittografato, inserisci la passphrase quando richiesto: viene usata in memoria e non viene scritta su disco. Prima di avviare la scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per un trasferimento perché non possono autorizzare la spesa.

### Note Sprout

Un seed Zecwallet Lite non deriva le chiavi Sprout. Queste chiavi sono state generate separatamente. Recupera Sprout da un zcashd `wallet.dat` o da una chiave di spesa autonoma nella CLI.

Se il file contiene già dati delle note spendibili e una witness in cache, Argos può offrire **Sweep dei fondi Sprout** senza una scansione della chain. Altrimenti può eseguire una scansione ripristinabile dell'intera blockchain sulla rete P2P. La scansione è estesa e lenta. Il checkpoint che crea consente di spendere i fondi, quindi proteggilo come faresti con il portafoglio originale.

Il valore Sprout può arrivare solo in Sapling. Dopo aver confermato che i fondi Sapling sono spendibili, trasferiscili verso **Ironwood** con un portafoglio attuale che supporti l'account Sapling recuperato. Non fermarti a Sapling.

## Fondi recuperati e pool Ironwood

Dall'attivazione dell'aggiornamento Ironwood (NU6.3) il 28 luglio 2026, la pool Orchard consente solo la spesa. Non può entrarvi nuovo valore; quello esistente esce attraverso il turnstile verso Ironwood.

Se i fondi recuperati sono in Orchard, trasferiscili a Ironwood usando il **flusso di migrazione integrato nel portafoglio attuale**. Orchard consente solo l'uscita dopo NU6.3.

Zkool 6.37.0 è la versione attuale al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o successive: le build precedenti non conoscono l'altezza di attivazione di NU7 su Mainnet (blocco 3,543,405), quindi creano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Il suo design di migrazione dà priorità alla privacy, ma non equivale a dichiarare la conformità a ZIP 318. Altri portafogli attuali possono usare una migrazione graduale in stile ZIP 318. Segui la schermata di migrazione e le note di rilascio della versione installata del portafoglio, senza inventare importi o programmi manuali.

Una migrazione graduale può richiedere più transazioni, quindi la commissione totale può essere superiore a quella di un singolo trasferimento.

> **Gli importi della migrazione sono pubblici.** Quando il valore attraversa il turnstile, l'importo e l'altezza del blocco sono visibili on-chain, anche se mittente e destinatario restano schermati. Se la privacy è importante, usa la procedura di migrazione privata e graduale integrata nel portafoglio e, quando appropriato, proteggi la rete con Tor o un altro livello di privacy affidabile. La privacy di rete può nascondere il collegamento con il tuo IP, ma non l'importo pubblico del trasferimento.

## Recupero approfondito con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero Zingo Labs in corso, attualmente concentrato sui file del portafoglio Zecwallet Lite e sulla migrazione del formato del portafoglio. Al momento il README indirizza chi deve recuperare fondi all'opzione di esportazione **Zingolib**, mentre il supporto ZeWIF più completo è ancora in fase di sviluppo.

Consideralo uno strumento avanzato per casi particolari, non il percorso di recupero predefinito. Per i normali seed Zecwallet Lite, i file del portafoglio, zcashd `wallet.dat` e le chiavi di spesa autonome supportate, prova prima Argos. Prima di farvi affidamento, verifica in un portafoglio mantenuto qualsiasi dato recuperato da ZExCavator.

## Recupero professionale se non hai il seed

Se il seed o la chiave è andato perso, non puoi avviare un ripristino autonomo. Alcune persone nella tua situazione si rivolgono a un'azienda specializzata per password dimenticate, guasti hardware o dischi illeggibili.

Questo percorso è diverso dal ripristinare un seed che hai ancora. Non consegnare un seed funzionante a chiunque si offra di "recuperarlo" per te. Le truffe che usano questo pretesto sono comuni.

[Unciphered](https://unciphered.com) è un'azienda che svolge questo lavoro internamente e di cui hanno parlato, tra gli altri, Wired. Offre un servizio generale di recupero di criptovalute, non uno strumento specifico per Zcash, e applica una tariffa. ZecHub non approva nessuna azienda di recupero. Se scegli questa strada, verifica tu stesso il dominio ufficiale e considera truffatore chiunque ti contatti per primo con un messaggio diretto.

Se hai ancora un seed o una chiave di spesa funzionante, inizia invece con un percorso di recupero autonomo, come Zkool o Argos, sulla tua macchina.

## YWallet non è più mantenuto

YWallet è stato per molto tempo lo strumento di recupero consigliato in questa pagina e molte guide meno recenti lo indicano ancora.

Ora lo sviluppatore dichiara che YWallet non supporta più Zcash dall'aggiornamento Ironwood e indirizza chi usa Zcash a **Zkool**, il successore mantenuto. Conserva il vecchio materiale seed/chiave YWallet, ma non iniziare una nuova migrazione Zcash in YWallet.

Se hai già materiale di recupero Zcash da YWallet, ripristinalo in Zkool usando il percorso supportato per seed o chiavi descritto sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli sono mantenuti e il loro stato di Ironwood preparazione, incluso Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l'aggiornamento e perché i fondi migrano
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Viewing Keys](/zcash-tech/viewing-keys) - accesso in sola lettura senza potere di spesa
- [Nodi lightwallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici che lightwalletd Argos può usare
- [Argos guida per l'utente](https://argos.sovright.com/guide.html) - guida ufficiale di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - guida di Argos e una nota sul recupero professionale
