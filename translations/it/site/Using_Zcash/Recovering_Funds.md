# Zcash Recupero dei fondi del portafoglio

> **NU7 è stata attivata su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Impedisce le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo con transazioni di versione 4, quindi il percorso di migrazione in uscita dalla pool Sprout legacy non funziona più.
>
> **Sprout è ora congelata nel ghiaccio.** Gli strumenti esistenti non possono più spostare i fondi Sprout in Sapling, indirizzi trasparenti o qualsiasi altra destinazione. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto alcuno. Se possiedi chiavi Sprout, conservale al sicuro.

Il percorso di recupero adatto dipende da ciò che hai ancora e da dove si trovano i fondi. Frasi mnemoniche, chiavi di spesa, chiavi di visualizzazione e file del portafoglio non sono intercambiabili. Una frase mnemonica può derivare le chiavi del portafoglio per molti portafogli, ma non sostituisce tutte le chiavi legacy o i file del portafoglio. Una chiave di visualizzazione può rivelare l'attività schermata, ma non autorizzare una spesa.

## Sicurezza e responsabilità

È fondamentale che gli utenti comprendano i rischi legati alle chiavi private e le proteggano dagli accessi non autorizzati. La sicurezza dei fondi dipende dalla responsabilità dell'utente nel custodire le proprie chiavi private. Il recupero richiede l'autorità di spesa corretta e un percorso attualmente supportato per la pool in cui si trovano i fondi. Tieni privato il materiale di recupero e non condividere mai frasi mnemoniche, chiavi di spesa o file del portafoglio con persone di cui non ti fidi.

## Inizia da ciò che hai

> **Prima di iniziare:** stabilisci innanzitutto **che cosa stai recuperando e quale materiale di recupero hai ancora**. Per una frase mnemonica attuale o una chiave di spesa non-Sprout supportata potrebbe bastare un normale ripristino. Il materiale più datato, come una frase mnemonica Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma, potrebbe richiedere un percorso di recupero specifico.
>
> Se pensi che i fondi siano in **Sprout**, verifica di avere ancora l'autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per spostare i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i normali ripristini non-Sprout da frasi mnemoniche e chiavi supportate. Usa **Argos** 2.0.0 o versioni successive per il recupero Zecwallet Lite, i file legacy del portafoglio e le chiavi di spesa Sapling autonome. I fondi Sprout non possono essere spostati da NU7 (vedi la nota sopra); Argos continua a identificare i record Sprout in un file del portafoglio, ma non li scansiona né li spende più.
>
> Usa la tabella qui sotto in base a **ciò che hai davvero**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia qui |
| --- | --- |
| Una frase mnemonica o una **chiave di spesa non-Sprout supportata** di un portafoglio attuale o mantenuto di recente, incluso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una chiave di visualizzazione** | Zkool può importare chiavi di visualizzazione supportate per l'accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare una spesa di recupero. Trova la frase mnemonica o la chiave di spesa corrispondente. |
| Una frase mnemonica **Zecwallet Lite** di 24 parole | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, oppure una chiave di spesa Sapling autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) o una versione successiva: è la release NU7 e il team Argos chiede agli utenti della versione 1.6.1 e precedenti di aggiornare prima di ogni nuova operazione di sweep. |
| Materiale Sprout (un saldo `zc...` in una `wallet.dat` o una chiave di spesa Sprout) | Da NU7 nessuno strumento può spostare questi fondi; vedi la nota in cima alla pagina. Conservali al sicuro. Il percorso legacy sidecar nella [guida completa](/research/zec-pool-migration/view) non funziona più su Mainnet. |
| Nessuna frase mnemonica o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai una frase mnemonica o una chiave di spesa funzionante a qualcuno che ti contatta senza che tu l'abbia richiesto. |

## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i fondi schermati ZEC più datati durante il recupero. Il percorso dipende dalla pool schermata in cui si trovano attualmente i fondi.

### Quale percorso usare per ciascuna pool

| I tuoi fondi sono in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (non è più possibile) | Dall'attivazione di NU7 (blocco 3,543,405), i fondi Sprout non possono essere spostati su Mainnet; vedi la nota sopra. Tieni al sicuro la tua chiave di spesa `wallet.dat` o Sprout. Argos 2.0.0 ha rimosso la scansione e la spesa di Sprout, e il percorso legacy sidecar dipende dalle transazioni di versione 4 che NU7 impedisce. |
| **Sapling** | **Sapling → Ironwood** | Non serve un ambiente di recupero Sprout. Usa un portafoglio attuale che possa recuperare o spendere il tuo specifico account Sapling e creare transazioni Ironwood. Il solo supporto Ironwood non dimostra che sia supportato il recupero di Sapling legacy. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo l'uscita. Usa la procedura di migrazione integrata da Orchard a Ironwood di un portafoglio attuale compatibile. Vedi [Fondi recuperati e la pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Procedura decisionale in cinque domande

1. **È Sprout?** Una frase mnemonica da sola indica un percorso di recupero dell'era Sapling/Orchard, non Sprout. Un indirizzo `zc...` o un portafoglio ripristinato che mostra un saldo Sprout indica Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o datadir, un backup `z_exportwallet` o una chiave di spesa Sprout esportata. Un indirizzo `zc...` da solo non basta.
3. **Argos o il percorso legacy sidecar?** Per Sprout nessuno dei due funziona da NU7: conserva le chiavi e fermati qui. Per fondi trasparenti, Sapling o Orchard in una `wallet.dat`, una frase mnemonica o un file Zecwallet Lite oppure una chiave di spesa Sapling autonoma, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o una versione successiva.
4. **Hai già un datadir zcashd sincronizzato e non potato?** Questo è importante solo per il percorso legacy sidecar. Copia i dati del nodo esistenti solo dopo averlo arrestato correttamente; altrimenti, la guida completa illustra le opzioni con snapshot o da zero.
5. **Dove finiranno i fondi?** **Ironwood.** Sprout passa prima per Sapling, perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida completa alla migrazione della pool ZEC

Per consultare la guida completa alla migrazione, con percorsi di recupero dettagliati, comandi, commissioni, requisiti hardware, considerazioni sulla privacy, risoluzione dei problemi e note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa alla migrazione della pool ZEC in ZecHub](/research/zec-pool-migration/view)

## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore Zcash mantenuto di YWallet, dello stesso sviluppatore. Supporta i percorsi di recupero trasparenti e schermati moderni, comprese le chiavi legacy Sapling, ma **non Sprout**.

Qui sono trattate due situazioni:

1. **Ripristinare un account** da una frase mnemonica, una chiave privata o una chiave di visualizzazione
2. **Trasferire tutti i fondi** da un portafoglio che ha sempre supportato solo indirizzi trasparenti

### 1) Ripristino di un account

1. Installa Zkool dalla [pagina delle release](https://github.com/hhanh00/zkool2/releases) e aprila
2. Nella schermata **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare questo account
4. Attiva **Restore Account?**. Verranno mostrati i campi della chiave e dell'altezza di nascita
5. Incolla la chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi mnemoniche, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione consente solo la lettura e non può autorizzare una spesa.
6. Inserisci una **Birth Height** per un account datato. Zkool non scansiona i blocchi precedenti a questa altezza, quindi, se non sei sicuro, scegli un'altezza precedente alla prima attività del portafoglio. Se imposti un'altezza di nascita troppo recente, le transazioni effettive potrebbero sembrare mancanti.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l'account, poi sincronizzalo

### Ripristino di una frase mnemonica da un altro portafoglio

Se la frase mnemonica proviene da un portafoglio che segue ZIP 316, inclusi ZODL (in precedenza Zashi), Zingo o zcashd, attiva **Advanced Options** e abilita **Use Internal Change** prima di salvare.

ZIP 316 usa un indirizzo interno/di resto separato. Se ripristini uno di questi account senza **Use Internal Change**, gli output di resto potrebbero sembrare mancanti anche se i fondi esistono ancora.

In **Advanced Options** trovi altri due campi:

- **Extra Passphrase (optional)**, solo se il portafoglio originale ne usava una
- **Account Index**, se il portafoglio originale conteneva più account con la stessa frase mnemonica. I fondi potrebbero trovarsi a un indice diverso

> **Questi due campi appaiono solo quando nel campo Key è inserita una frase mnemonica valida.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima la frase mnemonica, poi apri Advanced Options.

### 2) Trasferimento dei fondi da un portafoglio solo trasparente

Se il vecchio portafoglio o account conteneva **solo fondi trasparenti ZEC**, ripristina prima l'account, trova tutti gli indirizzi trasparenti usati e poi sposta i fondi verso un indirizzo schermato attuale che controlli. Non dare per scontato che un vecchio brand di portafoglio sia sempre stato solo trasparente: alcuni prodotti hanno aggiunto il supporto schermato nelle versioni successive.

1. Ripristina l'account seguendo i passaggi qui sopra
2. Apri l'account e vai alla pagina **Receive Funds**
3. Tocca la lente d'ingrandimento nella barra in alto (**Find other transparent addresses**). I portafogli che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti da una sola frase mnemonica; questa funzione trova quelli che contengono fondi
4. **Ripristina e sincronizza l'account in seguito.** I nuovi indirizzi trovati acquisiscono i saldi solo alla scansione successiva, quindi, se salti questo passaggio, sembrerà che il trasferimento non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo troverai tre pulsanti con icone. Non hanno etichette di testo: passa il cursore o tieni premuto per vederne i nomi:
   - **Shield One** (scudo contornato) sposta un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) sposta tutto da ogni indirizzo trasparente in una sola volta
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** Inserire più indirizzi in una sola transazione schermata li collega pubblicamente come appartenenti alla stessa persona. Zkool avvisa di questo prima di eseguire Shield All.

6. Controlla la transazione e inviala

Unshield All è utile quando invii fondi a un exchange che accetta solo indirizzi trasparenti. I pulsanti per schermare appaiono solo se l'account ha un indirizzo schermato, mentre Unshield All appare solo se ne ha uno trasparente.

## Zecwallet Lite e recupero dei portafogli legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. La derivazione della sua frase mnemonica è diversa dalla struttura usata dai portafogli attuali, quindi importare la stessa frase mnemonica in un portafoglio moderno può non trovare i fondi conservati agli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente di recupero desktop pensato per questo e altri casi di recupero legacy.

Argos legge frasi mnemoniche e file del portafoglio Zecwallet Lite, zcashd `wallet.dat` e chiavi di spesa estese autonome Sapling, e ne recupera i fondi trasparenti, Sapling e Orchard. Dalla versione 2.0.0 non scansiona né spende più Sprout: quando un file del portafoglio contiene record Sprout, Argos li identifica, spiega la restrizione NU7 e recupera le altre chiavi. Argos è uno strumento di recupero, non un portafoglio da usare ogni giorno: esamina localmente il materiale originale, esegui la scansione e poi trasferisci i fondi in un portafoglio mantenuto che controlli.

Least Authority [ha sottoposto a verifica](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero è gratuito. Durante il trasferimento potrebbe comparire la richiesta di una donazione facoltativa a Sovright.

> **Non inserire mai una frase mnemonica in un sito web.** Il sito Argos serve solo per scaricare l'app e consultare la [guida per l'utente](https://argos.sovright.com/guide.html). Le chiavi restano nell'app desktop firmata. La convalida avviene localmente in base al checksum BIP-39. Il campo della frase mnemonica viene svuotato all'avvio della scansione. Chiunque ti scriva chiedendoti quella frase "per aiutarti a recuperare i fondi" sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l'app desktop dal [sito ufficiale di Argos](https://argos.sovright.com) o dalla pagina delle release di [GitHub](https://github.com/sovright/argos/releases). Verifica i checksum o le firme quando vengono pubblicati.
2. Usa **Argos 2.0.0 o una versione successiva**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) aggiorna il calendario del consenso per NU7, inclusa la selezione del ramo delle transazioni, la scadenza e i limiti delle azioni schermate, e suddivide i trasferimenti di grandi dimensioni in più batch. Gli utenti della versione 1.6.1 e precedenti dovrebbero aggiornare prima di ogni nuovo trasferimento. Se un recupero è stato interrotto con una versione precedente, conserva il portafoglio originale e i vecchi dati di recupero: l'aggiornamento non rende valide le vecchie transazioni firmate. Controlla lo stato della transazione salvata, poi esegui una nuova scansione e controlla la proposta prima di riprovare il trasferimento.
3. Lavora su un computer di cui ti fidi. Preferisci la crittografia dell'intero disco. Non condividere lo schermo mentre è visibile una frase mnemonica, una passphrase o una chiave di spesa.
4. Tieni a portata di mano un indirizzo unificato di destinazione da un portafoglio mantenuto che controlli, come [ZODL](https://zodl.com/). Verifica l'indirizzo nel portafoglio prima di incollarlo in Argos.

### Recupero da una frase mnemonica

1. Apri Argos e scegli **I have my 24-word seed phrase**. Per il recupero da una frase mnemonica non serve un file del portafoglio.
2. Incolla la frase e fai clic su **Validate seed**. Se la frase risulta valida, continua.
3. Inserisci l'**altezza del blocco di nascita** o la stima più vicina al momento in cui è stato creato il portafoglio. Un'altezza precedente è più lenta, ma più sicura che indovinare una data troppo recente.
4. Nei controlli del server, usa l'impostazione predefinita del server attuale oppure inserisci gli URL lightwalletd. Gli URL separati da virgole vengono provati in ordine. Ecco alcuni esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l'indirizzo unificato di destinazione.
6. Fai clic su **start scan**. La scansione può durare da alcuni minuti a diversi giorni, a seconda dell'altezza del blocco di nascita. Puoi chiudere e riaprire lo stesso ambiente di lavoro: la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima delle commissioni e la destinazione, poi fai clic su **sweep**.

L'invio di un trasferimento è irreversibile. Conserva il file del portafoglio originale finché non avrai trasferito i fondi da ogni pool pertinente e il portafoglio di destinazione non mostrerà i fondi previsti. Una volta completato il recupero, dismetti i segreti legacy invece di continuare a usarli per nuove attività.

### File del portafoglio e chiavi autonome

Nella schermata iniziale, **I have a wallet file** include un file Zecwallet Lite, un zcashd `wallet.dat` o chiavi di spesa estese autonome Sapling. Le chiavi di spesa Sprout autonome non possono più essere trasferite (vedi le note [Sprout](#sprout-notes)).

Argos legge i file del portafoglio senza modificarli. Se il portafoglio è crittografato, inserisci la passphrase quando richiesto: viene usata in memoria e non viene scritta sul disco. Prima di avviare una scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per un trasferimento perché non possono autorizzare la spesa.

### Note Sprout

Argos 1.x poteva cercare note Sprout e trasferirle in Sapling. NU7 impedisce le transazioni di versione 4, l'unico formato che può spendere i fondi Sprout, quindi [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ha rimosso la scansione e la spesa Sprout. L'importazione del portafoglio continua a identificare i record Sprout e a spiegare la restrizione durante il recupero delle chiavi supportate.

Se possiedi fondi Sprout, conserva il `wallet.dat`, la chiave di spesa Sprout e qualsiasi checkpoint abilitato alla spesa scritto da una vecchia versione di Argos. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, anche se al momento non ne è previsto alcuno.

## Fondi recuperati e la pool Ironwood

Dall'attivazione dell'aggiornamento Ironwood (NU6.3) il 28 luglio 2026, la pool Orchard è utilizzabile solo per le spese. Non può entrarvi nuovo valore e quello esistente ne esce attraverso il turnstile (tornello) verso Ironwood.

Se i fondi recuperati si trovano in Orchard, trasferiscili in Ironwood usando il **flusso di migrazione integrato nel portafoglio aggiornato**. Dopo NU6.3, Orchard serve solo per uscire.

Zkool 6.37.0 è la versione attuale al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o successiva: le versioni precedenti non conoscono l'altezza del blocco di attivazione di NU7 su Mainnet (blocco 3,543,405), quindi creano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Il suo sistema di migrazione è incentrato sulla privacy, ma non equivale alla conformità a ZIP 318. Altri portafogli aggiornati potrebbero usare una migrazione graduale in stile ZIP 318. Segui le istruzioni della schermata di migrazione e le note di rilascio della versione installata del portafoglio, senza inventare manualmente un importo o una tempistica.

Una migrazione graduale può richiedere più transazioni, quindi la commissione totale può essere più alta rispetto a un trasferimento in un'unica transazione.

> **Gli importi migrati sono pubblici.** Quando il valore attraversa il turnstile, l'importo e l'altezza del blocco sono visibili on-chain, anche se mittente e destinatario restano schermati. Quando la privacy è importante, usa il sistema di migrazione privata e graduale integrato nel portafoglio e, se opportuno, strumenti per la privacy a livello di rete come Tor o un altro livello di privacy affidabile. La privacy a livello di rete può nascondere il collegamento con il tuo indirizzo IP, ma non nasconde l'importo pubblico trasferito.

## Recupero approfondito con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero Zingo Labs **ancora in fase di sviluppo**, attualmente incentrato sui file di portafoglio Zecwallet Lite e sulla migrazione tra formati di portafoglio. Il README al momento indirizza chi deve recuperare fondi all'opzione di esportazione **Zingolib**, mentre il supporto completo per ZeWIF è ancora in fase di sviluppo.

Consideralo uno strumento avanzato per casi particolari, non il metodo di recupero predefinito. Per seed Zecwallet Lite comuni, file di portafoglio, zcashd `wallet.dat` e chiavi di spesa autonome supportate, prova prima Argos. Prima di fare affidamento su ciò che recuperi con ZExCavator, verificalo in un portafoglio mantenuto.

## Recupero professionale se non hai la seed

Se hai perso la seed o la chiave, non puoi iniziare un ripristino autonomo. Alcune persone in questa situazione si rivolgono a un servizio professionale di recupero per password dimenticate, guasti hardware o dischi illeggibili.

Questo metodo è diverso dal ripristinare una seed che hai ancora. Non consegnare a nessuno una seed funzionante con la promessa che te la "recupererà". Le truffe legate a questo servizio sono comuni.

[Unciphered](https://unciphered.com) è una delle società che svolgono questo lavoro internamente e di cui hanno parlato pubblicazioni come Wired. È un servizio generale di recupero di criptovalute, non uno strumento specifico per Zcash, e il servizio è a pagamento. ZecHub non approva alcun servizio di recupero. Se scegli questa strada, verifica personalmente il dominio ufficiale e considera truffatore chiunque ti contatti per primo con un messaggio diretto.

Se hai ancora una seed o una chiave di spesa funzionante, inizia invece con un metodo di recupero autonomo, come Zkool o Argos, sul tuo computer.

## YWallet non è più mantenuto

YWallet è stato a lungo lo strumento di recupero consigliato in questa pagina e molte guide meno recenti rimandano ancora a esso.

Il suo sviluppatore afferma ora che YWallet non supporta più Zcash dall'aggiornamento Ironwood e indirizza chi usa Zcash a **Zkool**, il successore mantenuto. Conserva il materiale seed e le chiavi di YWallet, ma non avviare una nuova migrazione di Zcash in YWallet.

Se hai già materiale di recupero di Zcash ottenuto da YWallet, ripristinalo in Zkool seguendo il metodo supportato per seed e chiavi descritto sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli sono mantenuti e il loro Ironwood stato di preparazione, incluso Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l'aggiornamento e perché i fondi migrano
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - accesso in sola lettura senza potere di spesa
- [Nodi lightwallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici che lightwalletd Argos può usare
- [Argos guida per l'utente](https://argos.sovright.com/guide.html) - guida ufficiale di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - Argos guida e nota sul recupero professionale
