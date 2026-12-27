# Zcash Recupero dei fondi nei portafogli

> **NU7 è stata attivata su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Vieta le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo in transazioni di versione 4, quindi il percorso di migrazione dalla pool Sprout legacy non funziona più.
>
> **Sprout è ora congelata nel ghiaccio.** Gli strumenti esistenti non possono più spostare i fondi Sprout in Sapling, in indirizzi trasparenti o verso qualsiasi altra destinazione. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto nessuno. Se possiedi chiavi Sprout, conservale al sicuro.

Il percorso di recupero adatto dipende da ciò che hai ancora e da dove si trovano i fondi. Seed, chiavi di spesa, chiavi di visualizzazione e file del portafoglio non sono intercambiabili. Una frase mnemonica può derivare le chiavi del portafoglio per molti portafogli, ma non sostituisce ogni chiave legacy o file del portafoglio. Una chiave di visualizzazione può rivelare le attività schermate, ma non può autorizzare una spesa.

## Sicurezza e responsabilità

È fondamentale che tu comprenda i rischi legati alla gestione delle chiavi private e le protegga dagli accessi non autorizzati. La sicurezza dei fondi dipende dalla tua responsabilità nel custodire le chiavi private. Il recupero richiede l'autorità di spesa corretta e un percorso attualmente supportato per la pool che contiene i fondi. Mantieni riservato il materiale di recupero e non condividere mai seed, chiavi di spesa o file del portafoglio con persone di cui non ti fidi.

## Inizia da ciò che hai

> **Prima di iniziare:** verifica innanzitutto **che cosa vuoi recuperare e quale materiale di recupero hai ancora**. Potrebbe bastare un normale ripristino se hai un seed di un portafoglio attuale o una chiave di spesa supportata non-Sprout. Il materiale più vecchio — come un seed Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma — potrebbe richiedere un percorso di recupero dedicato.
>
> Se pensi che i fondi siano in **Sprout**, verifica di avere ancora l'autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per spostare i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i normali ripristini non-Sprout con seed e chiavi supportati. Usa **Argos 2.0.0 o versioni successive** per recuperare Zecwallet Lite, file di portafogli legacy e chiavi di spesa Sapling autonome. Non è più possibile spostare i fondi Sprout da NU7 (vedi la nota sopra); Argos continua a identificare i record Sprout in un file del portafoglio, ma non li scansiona né li spende più.
>
> Consulta la tabella qui sotto in base a **ciò che hai davvero**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia qui |
| --- | --- |
| Una frase mnemonica o una **chiave di spesa non-Sprout** supportata, proveniente da un portafoglio attuale o mantenuto di recente, compreso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una chiave di visualizzazione** | Zkool può importare chiavi di visualizzazione supportate per l'accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare una spesa di recupero. Trova il seed o la chiave di spesa corrispondente. |
| Un seed **Zecwallet Lite** di 24 parole | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o un zcashd `wallet.dat`, oppure una chiave di spesa Sapling autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) o una versione successiva: è la release NU7 e il team Argos chiede agli utenti della versione 1.6.1 e precedenti di aggiornare prima di avviare un nuovo sweep. |
| Materiale Sprout (un saldo `zc...` in una `wallet.dat` o una chiave di spesa Sprout) | Non esistono strumenti in grado di spostarlo da NU7; vedi la nota in cima a questa pagina. Conservalo al sicuro. Il percorso legacy con sidecar nella [guida completa](/research/zec-pool-migration/view) non funziona più su Mainnet. |
| Nessun seed o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai un seed o una chiave di spesa funzionante a qualcuno che ti contatta senza che tu l'abbia richiesto. |

## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i fondi ZEC schermati più vecchi durante il recupero. Il percorso dipende dalla pool schermata in cui si trovano attualmente i fondi.

### Quale percorso usare per ogni pool

| I tuoi fondi sono in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (non più possibile) | Da quando NU7 è stata attivata (blocco 3,543,405), i fondi Sprout non possono essere spostati su Mainnet; vedi la nota sopra. Conserva al sicuro la tua chiave di spesa `wallet.dat` o Sprout. Argos 2.0.0 ha rimosso la scansione e la spesa Sprout e il percorso legacy con sidecar dipende dalle transazioni di versione 4, vietate da NU7. |
| **Sapling** | **Sapling → Ironwood** | Non serve un ambiente di recupero Sprout. Usa un portafoglio attuale che possa recuperare o spendere lo specifico account Sapling e creare transazioni Ironwood. Il solo supporto Ironwood non dimostra che sia supportato il recupero legacy-Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo l'uscita. Usa il flusso di migrazione integrato da Orchard a Ironwood di un portafoglio attuale compatibile. Vedi [Fondi recuperati e la pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flusso decisionale in cinque domande

1. **È Sprout?** La sola frase mnemonica indica un percorso di recupero dell'era Sapling/Orchard successiva, non Sprout. Un indirizzo `zc...` o un portafoglio ripristinato che segnala un saldo Sprout indicano Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o datadir, un backup `z_exportwallet` o una chiave di spesa Sprout esportata. Un indirizzo `zc...` da solo non basta.
3. **Argos o il sidecar legacy?** Per Sprout, nessuno dei due funziona da NU7: conserva le chiavi e fermati qui. Per i fondi trasparenti, Sapling o Orchard in una `wallet.dat`, un seed o file Zecwallet Lite oppure una chiave di spesa Sapling autonoma, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o versioni successive.
4. **Hai già un datadir zcashd sincronizzato e non potato?** Questo conta solo per il percorso legacy con sidecar. Copia i dati esistenti del nodo solo dopo averlo arrestato correttamente; altrimenti la guida completa descrive le opzioni con snapshot e da zero.
5. **Dove finiscono i fondi?** **Ironwood.** Sprout passa prima da Sapling perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida completa alla migrazione della pool ZEC

Per consultare il riferimento completo sulla migrazione, compresi i percorsi di recupero dettagliati, i comandi, le commissioni, i requisiti hardware, le considerazioni sulla privacy, la risoluzione dei problemi e le note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa alla migrazione della pool ZEC in ZecHub](/research/zec-pool-migration/view)

## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore Zcash mantenuto di YWallet, dello stesso sviluppatore. Supporta percorsi di recupero trasparenti e schermati moderni, comprese le chiavi legacy Sapling, ma **non Sprout**.

Questa sezione tratta due situazioni:

1. **Ripristinare un account** da una frase mnemonica, una chiave privata o una chiave di visualizzazione
2. **Raccogliere i fondi con uno sweep** da un portafoglio che ha supportato solo indirizzi trasparenti

### 1) Ripristinare un account

1. Installa Zkool dalla [pagina delle release](https://github.com/hhanh00/zkool2/releases) e aprilo
2. Nella schermata **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare questo account
4. Attiva **Restore Account?**. Verranno mostrati i campi per la chiave e l'altezza iniziale
5. Incolla la tua chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi mnemoniche, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione consente solo la lettura e non può autorizzare una spesa.
6. Inserisci una **Birth Height** per un account vecchio. Zkool non scansiona i blocchi precedenti a questa altezza, quindi, se non sei sicuro, scegli un'altezza precedente alla prima attività del portafoglio. Se imposti un'altezza iniziale troppo recente, alcune transazioni reali potrebbero sembrare mancanti.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l'account e poi sincronizzalo

### Ripristinare un seed da un altro portafoglio

Se il seed proviene da un portafoglio che segue ZIP 316 — compresi ZODL (in precedenza Zashi), Zingo o zcashd — attiva **Advanced Options** e abilita **Use Internal Change** prima di salvare.

ZIP 316 usa un indirizzo interno/di resto separato. Se ripristini uno di questi account senza **Use Internal Change**, gli output di resto potrebbero sembrare mancanti anche se i fondi esistono ancora.

In **Advanced Options** trovi altri due campi:

- **Extra Passphrase (optional)**, solo se il portafoglio originale ne usava una
- **Account Index**, se il portafoglio originale conteneva diversi account sullo stesso seed. I fondi potrebbero trovarsi sotto un indice diverso

> **Questi due campi appaiono solo dopo aver inserito un seed valido nel campo Key.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima il seed, poi apri Advanced Options.

### 2) Raccogliere i fondi da un portafoglio solo trasparente

Se il vecchio portafoglio o account conteneva **solo fondi trasparenti ZEC**, ripristina prima l'account, trova tutti gli indirizzi trasparenti usati e poi sposta i fondi verso un indirizzo schermato attuale che controlli. Non dare per scontato che un vecchio brand di portafogli abbia sempre supportato solo indirizzi trasparenti: alcuni prodotti hanno aggiunto il supporto schermato nelle versioni successive.

1. Ripristina l'account seguendo i passaggi qui sopra
2. Apri l'account e vai alla pagina **Receive Funds**
3. Tocca la lente d'ingrandimento nella barra superiore (**Find other transparent addresses**). I portafogli che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti da un solo seed; questa funzione trova quelli che contengono fondi
4. **Reimposta l'account e sincronizzalo di nuovo.** I nuovi indirizzi trovati acquisiscono i saldi solo alla scansione successiva; se salti questo passaggio, sembrerà che lo sweep non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo trovi tre pulsanti con icone. Non hanno etichette di testo, quindi passa il puntatore o tieni premuto per visualizzarne i nomi:
   - **Shield One** (scudo contornato) sposta un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) sposta tutto da ogni indirizzo trasparente in una volta
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** In una transazione, schermare più indirizzi li collega pubblicamente come appartenenti alla stessa persona. Zkool mostra un avviso in merito prima di eseguire Shield All.

6. Controlla la transazione e inviala

Unshield All è utile quando prelevi verso un exchange che accetta solo indirizzi trasparenti. I pulsanti per schermare appaiono solo se l'account ha un indirizzo schermato; Unshield All appare solo se ne ha uno trasparente.

## Zecwallet Lite e recupero dei portafogli legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. La derivazione dei seed è diversa da quella usata dai portafogli attuali, quindi importare la stessa frase in un portafoglio moderno può far perdere di vista i fondi conservati negli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente di recupero desktop pensato per questo e altri casi di recupero legacy.

Argos legge seed e file del portafoglio Zecwallet Lite, zcashd `wallet.dat` e chiavi di spesa estese Sapling autonome, e consente di recuperare da essi i fondi trasparenti, Sapling e Orchard. Dalla versione 2.0.0 non scansiona né spende più Sprout: se un file del portafoglio contiene record Sprout, Argos li identifica, spiega la restrizione NU7 e recupera le altre chiavi. Argos è uno strumento di recupero, non un portafoglio da usare ogni giorno: esamina localmente il materiale originale, esegui la scansione e poi trasferisci i fondi con uno sweep in un portafoglio mantenuto che controlli.

Least Authority [ha sottoposto a verifica](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero è gratuito. Durante lo sweep può essere proposta una donazione facoltativa a Sovright.

> **Non inserire mai un seed in un sito web.** Il sito Argos serve solo per il download e la [guida utente](https://argos.sovright.com/guide.html). Le chiavi rimangono nell'app desktop firmata. La validazione avviene localmente, verificando il checksum BIP-39. Il campo del seed viene svuotato all'avvio della scansione. Chiunque ti contatti chiedendo quel seed "per aiutarti a recuperare i fondi" sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l'app desktop dal [sito Argosufficiale](https://argos.sovright.com) o dalla pagina delle release di [GitHub](https://github.com/sovright/argos/releases). Verifica i checksum o le firme quando vengono pubblicati.
2. Usa **Argos 2.0.0 o una versione successiva**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) aggiorna la programmazione del consenso per NU7, compresa la selezione dei branch delle transazioni, la scadenza e i limiti delle azioni schermate, e suddivide gli sweep più grandi in batch. Chi usa la versione 1.6.1 o precedenti dovrebbe aggiornare prima di avviare un nuovo sweep. Se un recupero si è interrotto usando una versione precedente, conserva il portafoglio originale e i vecchi dati di recupero: l'aggiornamento non rende valide le vecchie transazioni firmate. Controlla lo stato della transazione salvata, poi esegui una nuova scansione ed esamina la proposta prima di avviare di nuovo lo sweep.
3. Lavora su un computer di cui ti fidi. Preferisci la crittografia dell'intero disco. Non condividere lo schermo quando un seed, una passphrase o una chiave di spesa è visibile.
4. Prepara un indirizzo unificato di destinazione da un portafoglio mantenuto che controlli, come [ZODL](https://zodl.com/). Verifica l'indirizzo in quel portafoglio prima di incollarlo in Argos.

### Recupero del seed

1. Apri Argos e scegli **I have my 24-word seed phrase**. Per recuperare un seed non serve un file del portafoglio.
2. Incolla la frase e fai clic su **Validate seed**. Se viene indicata come valida, continua.
3. Inserisci un [**blocco di nascita**](../using-zcash/wallet-birthday-height), oppure la stima più vicina di quando è stato creato il portafoglio. Scegliere un'altezza precedente richiede più tempo, ma è più sicuro che stimare un'altezza troppo recente.
4. Nei controlli del server, usa la preimpostazione per il server attuale oppure inserisci gli URL lightwalletd. Gli URL separati da virgole vengono provati nell'ordine indicato. Ecco alcuni esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l'indirizzo unificato di destinazione.
6. Fai clic su **start scan**. La scansione può richiedere da alcuni minuti a diversi giorni, a seconda dell'altezza iniziale. Puoi chiudere e riaprire lo stesso ambiente di lavoro: la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima della commissione e la destinazione, poi fai clic su **sweep**.

La trasmissione dello sweep è irreversibile. Conserva il file del portafoglio originale finché non hai trasferito con uno sweep i fondi di tutte le pool interessate e il portafoglio di destinazione non mostra i fondi previsti. Una volta completato il recupero, dismetti i segreti legacy invece di continuare a usarli per nuove attività.

### File del portafoglio e chiavi autonome

Nella schermata iniziale, **I have a wallet file** riguarda un file Zecwallet Lite, un zcashd `wallet.dat` o chiavi di spesa estese Sapling autonome. Le chiavi di spesa Sprout autonome non possono più essere trasferite con uno sweep (vedi le note [Sprout](#sprout-notes)).

Argos legge i file del portafoglio senza modificarli. Se il portafoglio è crittografato, inserisci la passphrase quando richiesto: viene usata in memoria e non viene scritta su disco. Prima di avviare una scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per uno sweep perché non possono autorizzare una spesa.

### Note Sprout

Argos 1.x poteva eseguire la scansione delle note Sprout e trasferirle con uno sweep in Sapling. NU7 vieta le transazioni di versione 4, l'unico formato che può spendere i fondi Sprout, quindi [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ha rimosso la scansione e la spesa Sprout. L'importazione del portafoglio continua a identificare i record Sprout e a spiegare la restrizione mentre recupera le chiavi supportate.

Se possiedi fondi Sprout, conserva il `wallet.dat`, la chiave di spesa Sprout e ogni checkpoint capace di spendere scritto da un vecchio Argos. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, anche se al momento non ne è previsto nessuno.

## Fondi recuperati e la pool Ironwood

Dall'attivazione dell'aggiornamento Ironwood (NU6.3) il 28 luglio 2026, la pool Orchard è utilizzabile solo per le spese. Non può entrarvi nuovo valore e quello esistente ne esce attraverso il turnstile (tornello) verso Ironwood.

Se i fondi recuperati si trovano in Orchard, trasferiscili in Ironwood usando **la procedura di migrazione integrata nel portafoglio attuale**. Dopo NU6.3, Orchard consente solo l'uscita.

Zkool 6.37.0 è la versione attuale al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o successiva: le versioni precedenti non conoscono l'altezza del blocco di attivazione di NU7 su Mainnet (blocco 3,543,405), quindi preparano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Il suo metodo di migrazione è progettato pensando alla privacy, ma non equivale alla conformità a ZIP 318. Altri portafogli attuali possono usare una migrazione a fasi in stile ZIP 318. Segui la schermata di migrazione e le note di rilascio della versione installata del portafoglio, senza inventare un importo o un programma manuale.

Una migrazione a fasi può richiedere più transazioni, quindi la commissione totale può essere superiore a quella di un trasferimento in un'unica soluzione.

> **Gli importi della migrazione sono pubblici.** Quando il valore attraversa il turnstile, l'importo e l'altezza del blocco sono visibili on-chain, anche se il mittente e il destinatario restano schermati. Se la privacy è importante, usa il criterio di migrazione privata a fasi integrato nel portafoglio e, quando opportuno, la privacy a livello di rete, ad esempio Tor o un altro livello di privacy affidabile. La privacy di rete può nascondere il collegamento con il tuo IP, ma non nasconde l'importo pubblico che attraversa il turnstile.

## Recupero approfondito con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero Zingo Labs **in corso**, attualmente concentrato sui file del portafoglio Zecwallet Lite e sulla migrazione tra formati di portafoglio. Al momento, il README indirizza chi deve recuperare fondi all'opzione di esportazione **Zingolib**, mentre è ancora in fase di sviluppo un supporto più completo per ZeWIF.

Consideralo uno strumento avanzato per casi particolari, non il percorso di recupero predefinito. Per seed Zecwallet Lite ordinarie, file di portafoglio, zcashd `wallet.dat` e chiavi di spesa autonome supportate, prova prima Argos. Prima di affidarti a ciò che recuperi con ZExCavator, verificalo in un portafoglio mantenuto.

## Recupero professionale se non hai la seed

Se la seed o la chiave è persa, non puoi avviare un ripristino autonomo. Alcune persone nella tua situazione si rivolgono a un'azienda specializzata nel recupero professionale, per password dimenticate, guasti hardware o dischi illeggibili.

Questo percorso non equivale a ripristinare una seed che hai ancora. Non consegnare a nessuno una seed funzionante con la promessa che te la "recupererà". Le truffe che usano questo pretesto sono frequenti.

[Unciphered](https://unciphered.com) è un'azienda che svolge questo lavoro internamente ed è stata citata anche da testate come Wired. Offre un servizio generale di recupero di criptovalute, non uno strumento specifico per Zcash, e il servizio è a pagamento. ZecHub non approva alcuna azienda di recupero. Se scegli questa strada, verifica personalmente il dominio ufficiale e considera truffatore chiunque ti contatti per primo con un messaggio diretto.

Se hai ancora una seed o una chiave di spesa funzionante, inizia invece con un percorso di recupero autonomo, ad esempio Zkool o Argos sul tuo computer.

## YWallet non è più mantenuto

YWallet è stato per molto tempo lo strumento di recupero consigliato in questa pagina e molte guide meno recenti rimandano ancora a questo strumento.

Il suo sviluppatore ora dichiara che, dall'aggiornamento Ironwood, YWallet non supporta più Zcash e indirizza chi usa Zcash a **Zkool**, il successore mantenuto. Conserva il materiale seed e le chiavi YWallet precedenti, ma non avviare una nuova migrazione di Zcash in YWallet.

Se hai già materiale di recupero Zcash da YWallet, ripristinalo in Zkool seguendo il percorso supportato per seed e chiavi descritto sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli sono mantenuti e il loro Ironwood livello di preparazione, incluso Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l'aggiornamento e perché i fondi migrano
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Viewing Keys](/zcash-tech/viewing-keys) - accesso in sola lettura senza potere di spesa
- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici lightwalletd che Argos può usare
- [Argos guida per l'utente](https://argos.sovright.com/guide.html) - guida ufficiale passo passo di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - guida passo passo di Argos e una nota sul recupero professionale
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - traccia una transazione ZEC attraverso uno scambio THORChain o il bridge Omni NEAR (gratuito, senza chiavi, in sola lettura)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - i passaggi per il rimborso previsti dal bridge Omni NEAR per un deposito ZEC mai accreditato (gratuito, senza chiavi, in sola lettura)
