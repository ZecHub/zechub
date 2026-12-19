# Zcash Recupero dei fondi del portafoglio

> **NU7 è stata attivata su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Impedisce le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo con transazioni di versione 4, quindi il percorso di migrazione dalla pool Sprout legacy non funziona più.
>
> **Sprout ora è congelata nel ghiaccio.** Gli strumenti esistenti non possono più spostare i fondi Sprout in Sapling, indirizzi trasparenti o qualsiasi altra destinazione. ZIP 2003 non distrugge i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto nessuno. Se possiedi le chiavi Sprout, conservale al sicuro.

Il percorso di recupero adatto dipende da ciò che hai ancora e da dove si trovano i fondi. Frasi mnemoniche, chiavi di spesa, chiavi di visualizzazione e file del portafoglio non sono intercambiabili. Una frase mnemonica può derivare le chiavi del portafoglio per molti portafogli, ma non sostituisce ogni chiave legacy o file del portafoglio. Una chiave di visualizzazione può rivelare l'attività schermata, ma non autorizza una spesa.

## Sicurezza e responsabilità

È fondamentale che tu comprenda i rischi legati alla gestione delle chiavi private e che le protegga dagli accessi non autorizzati. La sicurezza dei fondi dipende dalla tua responsabilità nel custodire le chiavi private. Il recupero richiede l'autorità di spesa corretta e un percorso attualmente supportato per la pool che contiene i fondi. Tieni riservato il materiale di recupero e non condividere mai frasi mnemoniche, chiavi di spesa o file del portafoglio con persone di cui non ti fidi.

## Parti da ciò che hai

> **Prima di iniziare:** stabilisci innanzitutto **che cosa stai recuperando e quale materiale di recupero hai ancora**. Per una frase mnemonica attuale o una chiave di spesa non-Sprout supportata potrebbe bastare un normale ripristino. Il materiale più vecchio — come una frase mnemonica Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma — potrebbe richiedere un percorso di recupero dedicato.
>
> Se pensi che i fondi siano in **Sprout**, verifica di avere ancora l'autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per spostare i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i normali ripristini non-Sprout da frasi mnemoniche e chiavi supportate. Usa **Argos** 2.0.0 o versioni successive per il recupero di Zecwallet Lite, i file legacy del portafoglio e le chiavi di spesa Sapling autonome. I fondi Sprout non possono essere spostati da NU7 (vedi la nota sopra); Argos individua ancora i record Sprout in un file del portafoglio, ma non li analizza né li spende più.
>
> Usa la tabella qui sotto in base a **ciò che hai davvero**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia qui |
| --- | --- |
| Una frase mnemonica o una **chiave di spesa non-Sprout supportata** di un portafoglio attuale o mantenuto di recente, compreso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una chiave di visualizzazione** | Zkool può importare chiavi di visualizzazione supportate per l'accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare una spesa per il recupero. Trova la frase mnemonica o la chiave di spesa corrispondente. |
| Una frase mnemonica **Zecwallet Lite** di 24 parole | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, oppure una chiave di spesa Sapling autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) o una versione successiva: è la release NU7 e il team Argos chiede a chi usa la versione 1.6.1 o precedente di aggiornare prima di qualsiasi nuovo sweep. |
| Materiale Sprout (un saldo `zc...` in una `wallet.dat` o una chiave di spesa Sprout) | Nessuno strumento può spostarlo da NU7; vedi la nota in cima a questa pagina. Conservalo al sicuro. Il percorso legacy con sidecar descritto nella [guida completa](/research/zec-pool-migration/view) non funziona più su Mainnet. |
| Nessuna frase mnemonica o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai una frase mnemonica o una chiave di spesa funzionante a qualcuno che ti contatta senza che tu l'abbia richiesto. |

## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i fondi schermati ZEC più vecchi durante il recupero. Il percorso dipende dalla pool schermata in cui si trovano attualmente i fondi.

### Quale percorso usare per ogni pool

| I tuoi fondi sono in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (non più possibile) | Dall'attivazione di NU7 (blocco 3,543,405), i fondi Sprout non possono essere spostati su Mainnet; vedi la nota sopra. Conserva al sicuro la tua chiave di spesa `wallet.dat` o Sprout. Argos 2.0.0 ha rimosso l'analisi e la spesa di Sprout e il percorso legacy con sidecar dipende dalle transazioni di versione 4 che NU7 impedisce. |
| **Sapling** | **Sapling → Ironwood** | Non serve alcun ambiente di recupero Sprout. Usa un portafoglio attuale che possa recuperare o spendere lo specifico account Sapling e creare transazioni Ironwood. Il solo supporto Ironwood non dimostra che sia supportato il recupero legacy di Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo uscite. Usa la procedura di migrazione integrata da Orchard a Ironwood di un portafoglio attuale compatibile. Vedi [Fondi recuperati e la pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Procedura decisionale in cinque domande

1. **È Sprout?** Una frase mnemonica da sola indica un percorso di recupero dell'era Sapling/Orchard successiva, non Sprout. Un indirizzo `zc...` o un saldo Sprout segnalato da un portafoglio ripristinato indica Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o datadir, un backup `z_exportwallet` oppure una chiave di spesa Sprout esportata. Il solo indirizzo `zc...` non basta.
3. **Argos o sidecar legacy?** Per Sprout nessuno dei due funziona da NU7: conserva le chiavi e fermati qui. Per i fondi trasparenti, Sapling o Orchard in un `wallet.dat`, una frase mnemonica o un file Zecwallet Lite oppure una chiave di spesa Sapling autonoma, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o versioni successive.
4. **Hai già un datadir zcashd sincronizzato e non potato?** Questo serve solo per il percorso legacy con sidecar. Copia i dati esistenti del nodo solo dopo averlo arrestato correttamente; altrimenti la guida completa illustra le opzioni con snapshot o da zero.
5. **Dove finiranno i fondi?** **Ironwood.** Sprout passa prima per Sapling perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida completa alla migrazione della pool ZEC

Per la guida completa alla migrazione, con percorsi di recupero dettagliati, comandi, commissioni, requisiti hardware, considerazioni sulla privacy, risoluzione dei problemi e note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa alla migrazione della pool ZEC in ZecHub](/research/zec-pool-migration/view)

## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore Zcash mantenuto di YWallet, dello stesso sviluppatore. Supporta i percorsi di recupero trasparenti e schermati moderni, comprese le chiavi legacy Sapling, ma **non Sprout**.

Qui sono trattati due casi:

1. **Ripristinare un account** da una frase mnemonica, una chiave privata o una chiave di visualizzazione
2. **Eseguire uno sweep dei fondi** da un portafoglio che ha supportato solo indirizzi trasparenti

### 1) Ripristino di un account

1. Installa Zkool dalla [pagina delle release](https://github.com/hhanh00/zkool2/releases) e aprila
2. Nella schermata **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare questo account
4. Attiva **Restore Account?**. Appariranno i campi per la chiave e l'altezza di nascita
5. Incolla la chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi mnemoniche, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione è di sola lettura e non può autorizzare una spesa.
6. Inserisci un'**altezza di nascita** per un vecchio account. Zkool non analizza i blocchi precedenti a questa altezza, quindi, se hai dubbi, scegli un'altezza precedente alla prima attività del portafoglio. Se imposti un'altezza di nascita troppo recente, le transazioni reali potrebbero sembrare mancanti.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l'account, poi sincronizzalo

### Ripristinare una frase mnemonica da un altro portafoglio

Se la frase mnemonica proviene da un portafoglio che segue ZIP 316 — compresi ZODL (in precedenza Zashi), Zingo o zcashd — attiva **Advanced Options** e abilita **Use Internal Change** prima di salvare.

ZIP 316 usa un indirizzo interno/di resto separato. Se ripristini uno di questi account senza **Use Internal Change**, gli output di resto potrebbero sembrare mancanti anche se i fondi esistono ancora.

In **Advanced Options** trovi altri due campi:

- **Extra Passphrase (optional)**, solo se il portafoglio originale ne usava una
- **Account Index**, se il portafoglio originale conteneva più account basati sulla stessa frase mnemonica. I fondi potrebbero trovarsi sotto un indice diverso

> **Questi due campi appaiono solo quando nel campo Key è inserita una frase mnemonica valida.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima la frase mnemonica, poi apri Advanced Options.

### 2) Sweep dei fondi da un portafoglio solo trasparente

Se il vecchio portafoglio o account conteneva **solo fondi trasparenti ZEC**, ripristina prima l'account, trova tutti gli indirizzi trasparenti usati e poi sposta i fondi in un indirizzo di destinazione schermato attuale che controlli. Non dare per scontato che il brand di un vecchio portafoglio sia sempre stato solo trasparente; alcuni prodotti hanno aggiunto il supporto schermato nelle versioni successive.

1. Ripristina l'account seguendo i passaggi sopra
2. Apri l'account e vai alla pagina **Receive Funds**
3. Tocca la lente d'ingrandimento nella barra superiore (**Find other transparent addresses**). I portafogli che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti da una sola frase mnemonica; questa funzione trova quelli che contengono fondi
4. **Reimposta e sincronizza l'account in seguito.** I saldi dei nuovi indirizzi trovati vengono rilevati solo alla scansione successiva, quindi se salti questo passaggio sembrerà che lo sweep non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo trovi tre pulsanti con icone. Non hanno etichette di testo: passa il puntatore sopra o tienili premuti per vedere i nomi:
   - **Shield One** (scudo contornato) sposta un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) sposta contemporaneamente tutto da ogni indirizzo trasparente
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** Includere più indirizzi in una transazione li collega pubblicamente, mostrando che appartengono alla stessa persona. Zkool lo segnala prima di eseguire Shield All.

6. Controlla la transazione e inviala

Unshield All è utile quando prelevi verso un exchange che accetta solo indirizzi trasparenti. I pulsanti Shield appaiono solo se l'account ha un indirizzo schermato; Unshield All appare solo se ne ha uno trasparente.

## Zecwallet Lite e recupero dei portafogli legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. La derivazione delle frasi mnemoniche è diversa dalla struttura usata dai portafogli attuali, quindi importare la stessa frase mnemonica in un portafoglio moderno può non trovare i fondi detenuti agli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente desktop di recupero progettato per questo e altri casi di recupero legacy.

Argos legge frasi mnemoniche e file del portafoglio Zecwallet Lite, zcashd `wallet.dat` e chiavi di spesa estese Sapling autonome, e recupera da questi fondi trasparenti, Sapling e Orchard. Dalla versione 2.0.0 non analizza né spende più Sprout: quando un file del portafoglio contiene record Sprout, Argos li individua, spiega la restrizione NU7 e recupera le altre chiavi. Argos è uno strumento di recupero, non un portafoglio da usare ogni giorno: esamina localmente il materiale di origine, esegui la scansione e poi trasferisci i fondi in un portafoglio mantenuto che controlli.

Least Authority [ha sottoposto a verifica](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero è gratuito. Durante lo sweep può comparire una richiesta facoltativa di donazione a Sovright.

> **Non inserire mai una frase mnemonica in un sito web.** Il sito Argos serve solo per scaricare il software e consultare la [guida utente](https://argos.sovright.com/guide.html). Le chiavi rimangono nell'app desktop firmata. La validazione avviene localmente tramite il checksum BIP-39. Il campo della frase mnemonica viene svuotato all'avvio della scansione. Chiunque ti scriva chiedendoti quella frase "per aiutarti a recuperare i fondi" sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l'app desktop dal [sito ufficiale di Argos](https://argos.sovright.com) o dalla [pagina delle release di GitHub](https://github.com/sovright/argos/releases). Verifica i checksum o le firme quando vengono pubblicati.
2. Usa **Argos 2.0.0 o una versione successiva**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) aggiorna il programma di consenso per NU7, compresi la selezione del ramo della transazione, la scadenza e i limiti delle azioni schermate, e suddivide gli sweep di grandi dimensioni in batch. Chi usa la versione 1.6.1 o precedente dovrebbe aggiornare prima di qualsiasi nuovo sweep. Se un recupero è stato interrotto con una versione precedente, conserva il portafoglio originale e i vecchi dati di recupero: l'aggiornamento non rende valide le vecchie transazioni firmate. Controlla lo stato della transazione salvata, poi esegui una nuova scansione e rivedi la proposta prima di eseguire di nuovo lo sweep.
3. Lavora su un computer di cui ti fidi. Preferisci la crittografia dell'intero disco. Non condividere lo schermo mentre una frase mnemonica, una passphrase o una chiave di spesa è visibile.
4. Tieni pronto un indirizzo Unified di destinazione da un portafoglio mantenuto che controlli, come [ZODL](https://zodl.com/). Verifica l'indirizzo nel portafoglio prima di incollarlo in Argos.

### Recupero tramite frase mnemonica

1. Apri Argos e scegli **I have my 24-word seed phrase**. Per recuperare tramite frase mnemonica non serve un file del portafoglio.
2. Incolla la frase e fai clic su **Validate seed**. Se viene indicata come valida, continua.
3. Inserisci un'**altezza del blocco iniziale** oppure la stima più vicina al momento in cui è stato creato il portafoglio. Scegliere un'altezza precedente richiede più tempo, ma è più sicuro che indovinare un'altezza troppo recente.
4. Nei controlli del server, usa la preimpostazione per il server attuale oppure inserisci URL lightwalletd. Gli URL separati da virgole vengono provati in ordine. Esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l'indirizzo Unified di destinazione.
6. Fai clic su **start scan**. La scansione può richiedere da qualche minuto a diversi giorni, a seconda dell'altezza iniziale. Puoi chiudere e riaprire lo stesso ambiente di lavoro: la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima della commissione e la destinazione, poi fai clic su **sweep**.

La trasmissione di uno sweep è irreversibile. Conserva il file del portafoglio originale finché non hai trasferito i fondi di ogni pool pertinente e il portafoglio di destinazione non mostra i fondi previsti. Una volta completato il recupero, dismetti i segreti legacy invece di continuare a usarli per nuove attività.

### File del portafoglio e chiavi autonome

Nella schermata iniziale, **I have a wallet file** copre un file Zecwallet Lite, un zcashd `wallet.dat` oppure chiavi di spesa estese Sapling autonome. Le chiavi di spesa Sprout autonome non possono più essere trasferite con uno sweep (vedi le note [Sprout](#sprout-notes)).

Argos legge i file del portafoglio senza modificarli. Se il portafoglio è crittografato, inserisci la passphrase quando richiesto: viene usata in memoria e non scritta su disco. Prima di avviare una scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per uno sweep perché non possono autorizzare una spesa.

### Note su Sprout

Argos 1.x poteva cercare note Sprout e trasferirle in Sapling. NU7 impedisce le transazioni di versione 4, l'unico formato che può spendere i fondi Sprout, quindi [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ha rimosso l'analisi e la spesa di Sprout. L'importazione del portafoglio continua a individuare i record Sprout e a spiegare la restrizione mentre recupera le chiavi supportate.

Se possiedi fondi Sprout, conserva la `wallet.dat`, la chiave di spesa Sprout e qualsiasi checkpoint in grado di spendere salvato da una vecchia versione di Argos. ZIP 2003 non distrugge i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, anche se al momento non ne è previsto nessuno.

## Fondi recuperati e pool Ironwood

Dall'attivazione dell'aggiornamento Ironwood (NU6.3), il 28 luglio 2026, la pool Orchard consente solo di spendere fondi. Non può più ricevere nuovo valore e quello già presente esce attraverso il turnstile (tornello) verso Ironwood.

Se i fondi recuperati sono in Orchard, spostali in Ironwood usando **la procedura di migrazione integrata nel portafoglio corrente**. Dopo NU6.3, Orchard consente solo l'uscita dei fondi.

Zkool 6.37.0 è la versione corrente al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o una successiva: le versioni precedenti non conoscono l'altezza del blocco di attivazione di NU7 su Mainnet (blocco 3,543,405), quindi creano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). La sua procedura di migrazione è progettata per tutelare la privacy, ma non equivale a dichiarare la conformità a ZIP 318. Altri portafogli aggiornati potrebbero usare una migrazione a fasi secondo ZIP 318. Segui la schermata di migrazione e le note di rilascio della versione installata del portafoglio, senza inventare importi o scadenze manuali.

Una migrazione a fasi può richiedere più transazioni, quindi la commissione totale può essere superiore a quella di un trasferimento singolo.

> **Gli importi della migrazione sono pubblici.** Quando il valore attraversa il turnstile, l'importo e l'altezza del blocco sono visibili on-chain, anche se mittente e destinatario restano schermati. Quando la privacy è importante, usa la procedura di migrazione privata/a fasi integrata nel portafoglio e, se opportuno, strumenti per la privacy a livello di rete come Tor o un altro livello di privacy affidabile. La privacy a livello di rete può nascondere il collegamento con il tuo IP, ma non nasconde l'importo pubblico che attraversa il turnstile.

## Recupero avanzato con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero **in corso** Zingo Labs, attualmente incentrato sui file dei portafogli Zecwallet Lite e sulla migrazione tra formati di portafoglio. Al momento, il README indirizza chi vuole recuperare i fondi all'opzione di esportazione **Zingolib**, mentre prosegue lo sviluppo di un supporto più completo per ZeWIF.

Consideralo uno strumento avanzato per casi particolari, non il percorso di recupero predefinito. Per le seed ordinarie di Zecwallet Lite, i file dei portafogli, zcashd `wallet.dat` e le chiavi di spesa autonome supportate, prova prima Argos. Prima di fare affidamento su ciò che hai recuperato con ZExCavator, verificalo in un portafoglio mantenuto.

## Recupero professionale se non hai la seed

Se hai perso la seed o la chiave, non puoi avviare un ripristino autonomo. Chi si trova in questa situazione a volte si rivolge a un'azienda specializzata nel recupero professionale, ad esempio per password dimenticate, guasti hardware o dischi illeggibili.

Questo percorso non equivale a ripristinare una seed che possiedi ancora. Non consegnare una seed funzionante a chiunque si offra di "recuperarla" per te. Le truffe che usano questo pretesto sono comuni.

[Unciphered](https://unciphered.com) è una delle aziende che svolge questo lavoro internamente ed è stata citata da testate come Wired. Offre un servizio generico di recupero crypto, non uno strumento specifico per Zcash, e il servizio è a pagamento. ZecHub non raccomanda alcuna azienda di recupero. Se scegli questa strada, verifica personalmente il dominio ufficiale e considera truffatore chiunque ti contatti per primo con un messaggio privato.

Se hai ancora una seed o una chiave di spesa funzionante, inizia invece con un percorso di recupero autonomo, ad esempio Zkool o Argos sul tuo computer.

## YWallet non è più mantenuto

YWallet è stato per molto tempo lo strumento di recupero consigliato in questa pagina, e molte guide meno recenti lo indicano ancora.

Il suo sviluppatore afferma ora che YWallet non supporta più Zcash dall'aggiornamento Ironwood e indirizza chi usa Zcash a **Zkool**, il successore mantenuto. Conserva il materiale seed/chiave di YWallet, ma non avviare una nuova migrazione di Zcash in YWallet.

Se hai già materiale di recupero Zcash proveniente da YWallet, ripristinalo in Zkool seguendo il percorso supportato per seed/chiavi descritto sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli vengono mantenuti e la loro Ironwood prontezza, inclusa Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l'aggiornamento e perché i fondi vengono trasferiti
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Viewing Keys](/zcash-tech/viewing-keys) - accesso in sola lettura senza potere di spesa
- [Nodi per light wallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici che lightwalletd Argos può usare
- [Argos guida utente](https://argos.sovright.com/guide.html) - guida ufficiale passo passo di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - guida passo passo di Argos e una nota sul recupero professionale
