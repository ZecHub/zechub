# Zcash Recupero dei fondi del wallet

> **NU7 è stato attivato su Mainnet il 6 novembre 2026 (UTC), al blocco 3,543,405.** Non consente le transazioni di versione 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) e i fondi Sprout possono essere spesi solo in transazioni di versione 4, quindi il percorso di migrazione dal pool legacy Sprout non funziona più.
>
> **Sprout è ormai congelato nel ghiaccio.** Gli strumenti esistenti non possono più trasferire i fondi Sprout in Sapling, a indirizzi trasparenti o verso qualsiasi altra destinazione. ZIP 2003 non brucia i fondi Sprout e lascia aperta la possibilità di un metodo di recupero futuro, ma al momento non ne è previsto alcuno. Se possiedi chiavi Sprout, conservale al sicuro.

Il percorso di recupero da seguire dipende da ciò che hai ancora e da dove si trovano i fondi. Seed, chiavi di spesa, chiavi di visualizzazione e file del wallet non sono intercambiabili. Una frase seed può derivare le chiavi del wallet per molti wallet, ma non sostituisce tutte le chiavi legacy o i file del wallet. Una chiave di visualizzazione può mostrare l’attività schermata, ma non autorizza una spesa.

## Sicurezza e responsabilità

È fondamentale che gli utenti comprendano i rischi legati alla gestione delle chiavi private e le proteggano da accessi non autorizzati. La sicurezza dei fondi dipende dalla responsabilità dell’utente di custodire le proprie chiavi private. Il recupero richiede la corretta autorità di spesa e un percorso attualmente supportato per il pool in cui si trovano i fondi. Mantieni privato il materiale di recupero e non condividere mai seed, chiavi di spesa o file del wallet con persone di cui non ti fidi.

## Inizia da ciò che hai

> **Prima di iniziare:** stabilisci innanzitutto **che cosa stai recuperando e quale materiale di recupero hai ancora**. Per un seed attuale del wallet o una chiave di spesa non-Sprout supportata potrebbe bastare un normale ripristino. Il materiale più datato, come un seed Zecwallet Lite, un `wallet.dat` legacy o una chiave di spesa Sapling o Sprout autonoma, potrebbe richiedere un percorso di recupero dedicato.
>
> Se pensi che i fondi si trovino in **Sprout**, verifica di avere ancora l’autorità di spesa prima di dedicare tempo al recupero. Un indirizzo `zc...` o il solo materiale di visualizzazione non bastano per trasferire i fondi.
>
> **YWallet non supporta più Zcash dopo Ironwood.** Usa **Zkool** per i ripristini ordinari non-Sprout da seed e chiavi supportati. Usa **Argos** per il recupero di Zecwallet Lite, i file legacy del wallet e le chiavi di spesa Sapling/Sprout autonome. Per Sprout, Argos è il primo percorso da provare; la guida completa illustra il percorso alternativo con sidecar legacy.
>
> Usa la tabella seguente in base a **ciò che hai effettivamente**, non allo strumento di recupero che ricordi di aver usato.

| Hai | Inizia da qui |
| --- | --- |
| Una frase seed o una **chiave di spesa non-Sprout** supportata di un wallet attuale o mantenuto di recente, incluso il vecchio materiale YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Solo una **chiave di visualizzazione** | Zkool può importare chiavi di visualizzazione supportate per l’accesso in sola lettura, ma una chiave di visualizzazione non può autorizzare la spesa dei fondi recuperati. Trova il seed o la chiave di spesa corrispondente. |
| Un seed di 24 parole **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, oppure una chiave di spesa Sapling / Sprout autonoma | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Al 18 settembre 2026, v1.3.0 è la versione attuale e consigliata; usa la v1.2.0 o una versione successiva per il recupero di `wallet.dat` e Sprout. |
| Materiale Sprout che Argos non è in grado di gestire, oppure un recupero per cui vuoi mantenere sotto il tuo controllo i componenti legacy | Segui il percorso del sidecar legacy descritto in [guida pratica completa](/research/zec-pool-migration/view). |
| Nessun seed o chiave di spesa funzionante, ma un dispositivo bloccato, una password dimenticata o un disco guasto | [Recupero professionale](#professional-recovery-when-you-do-not-have-the-seed). Non inviare mai un seed o una chiave di spesa funzionante a qualcuno che ti contatta senza che tu glielo abbia chiesto. |
## Fondi schermati legacy: Sprout, Sapling e Orchard

Potrebbe essere necessario migrare i fondi schermati meno recenti ZEC durante il recupero. Il percorso dipende dal pool schermato in cui si trovano attualmente i fondi.

### Quale percorso per quale pool

| I tuoi fondi si trovano in | Percorso di migrazione | Cosa fare |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Se hai `wallet.dat` o una chiave di spesa Sprout autonoma, prova prima il percorso di recupero attuale di Argos. Se Argos non è adatto, usa il percorso sidecar legacy descritto nella guida operativa completa. Sprout deve prima arrivare in Sapling, per poi essere trasferito in Ironwood. Da quando NU7 è stato attivato (blocco 3,543,405), i fondi Sprout non possono essere trasferiti su Mainnet; vedi la nota sopra. |
| **Sapling** | **Sapling → Ironwood** | Non è necessario un ambiente di recupero Sprout. Usa un wallet attuale in grado sia di recuperare o spendere il tuo specifico account Sapling, sia di creare transazioni Ironwood. Il solo supporto a Ironwood non dimostra che sia supportato il recupero legacy di Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard consente solo l'uscita. Usa il flusso di migrazione integrato da Orchard a Ironwood di un wallet attuale compatibile. Vedi [Fondi recuperati e il pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Procedura decisionale in 5 domande

1. **È Sprout?** Una frase seed da sola indica un percorso di recupero dell'era Sapling/Orchard più recente, non Sprout. Un indirizzo `zc...`, o un wallet ripristinato che segnala un saldo Sprout, indica Sprout.
2. **Quale materiale di recupero hai?** Cerca `wallet.dat`, il vecchio computer o datadir, un backup `z_exportwallet` oppure una chiave di spesa Sprout esportata. Un indirizzo `zc...` da solo non basta.
3. **Argos o sidecar legacy?** Se hai `wallet.dat` o una chiave di spesa Sprout autonoma e vuoi semplicemente trasferire i fondi, prova prima [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa il percorso sidecar legacy descritto nella guida operativa completa se Argos non è in grado di gestire il materiale o se vuoi avere il pieno controllo dello stack di recupero.
4. **Hai già un datadir zcashd sincronizzato e non potato?** Questo è rilevante solo per il percorso sidecar legacy. Copia i dati del nodo esistenti solo dopo un arresto pulito; altrimenti, la guida operativa illustra le opzioni con snapshot o da zero.
5. **Dove finiscono i fondi?** **Ironwood.** Sprout passa prima per Sapling, perché non esiste una singola transazione diretta da Sprout a Ironwood. Non fermarti a Sapling.

### Guida operativa completa alla migrazione del pool ZEC

Per consultare il riferimento completo alla migrazione, con percorsi di recupero dettagliati, comandi, commissioni, requisiti hardware, considerazioni sulla privacy, risoluzione dei problemi e note sulle fonti, leggi la guida completa.

**Versione 1.1 · Aggiornata il 18 settembre 2026**

[Leggi la guida completa alla migrazione dei pool ZEC su ZecHub](/research/zec-pool-migration/view)
## Recupero dei fondi con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) è il successore mantenuto di YWallet, dello stesso sviluppatore. Supporta percorsi di recupero trasparenti e schermati moderni, incluse le chiavi legacy Sapling, ma **non Sprout**.

Qui vengono trattati due casi:

1. **Ripristinare un account** da una frase seed, una chiave privata o una chiave di visualizzazione
2. **Trasferire i fondi** da un wallet che ha sempre supportato solo indirizzi trasparenti

### 1) Ripristinare un account

1. Installa Zkool da [pagina delle versioni](https://github.com/hhanh00/zkool2/releases) e aprilo
2. In **Account Manager** (la pagina principale), tocca il pulsante **+** per aprire la schermata **New Account**
3. Inserisci un **Account Name** per identificare questo account
4. Attiva **Restore Account?**. Verranno mostrati i campi della chiave e dell’altezza di nascita
5. Incolla la chiave in **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accetta frasi seed, chiavi segrete Sapling, chiavi estese trasparenti e chiavi di visualizzazione supportate. Una chiave di visualizzazione è di sola lettura e non può autorizzare una spesa.
6. Inserisci una **Birth Height** per un account esistente da tempo. Zkool non esegue la scansione dei blocchi precedenti a questa altezza, quindi, se non sei sicuro, scegli un’altezza precedente alla prima attività del wallet. Impostando un’altezza di nascita troppo recente, alcune transazioni effettive potrebbero risultare mancanti.

![Schermata Nuovo account di Zkool con Ripristina account e Opzioni avanzate entrambe attivate](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salva l’account e sincronizzalo

### Ripristinare una seed da un wallet diverso

Se la seed proviene da un wallet che segue ZIP 316 — inclusi ZODL (precedentemente Zashi), Zingo o zcashd — attiva **Advanced Options** e abilita **Use Internal Change** prima di salvare.

ZIP 316 utilizza un indirizzo interno/di resto separato. Se ripristini uno di questi account senza **Use Internal Change**, gli output di resto potrebbero risultare mancanti anche se i fondi esistono ancora.

In **Advanced Options** sono disponibili altri due campi:

- **Extra Passphrase (optional)**, solo se il wallet originale ne utilizzava una
- **Account Index**, se il wallet originale conteneva diversi account basati sulla stessa seed. I fondi potrebbero trovarsi sotto un indice diverso

> **Questi due campi compaiono solo quando nel campo Key è presente una frase seed valida.** Se il campo è vuoto o contiene una chiave privata o di visualizzazione, Zkool mostra solo **Use Internal Change** e **H/W Ledger**. Incolla prima la seed, poi apri Advanced Options.

### 2) Trasferire i fondi da un wallet solo trasparente

Se il vecchio wallet o account conteneva solo ZEC trasparenti, ripristina prima l’account, individua tutti gli indirizzi trasparenti utilizzati, poi trasferisci i fondi a una destinazione schermata attuale che controlli. Non dare per scontato che un vecchio wallet fosse sempre solo trasparente: alcuni prodotti hanno aggiunto il supporto agli indirizzi schermati nelle versioni successive.

1. Ripristina l’account usando i passaggi descritti sopra
2. Apri l’account e vai alla pagina **Receive Funds**
3. Tocca la lente d’ingrandimento nella barra superiore (**Find other transparent addresses**). I wallet che ruotano gli indirizzi, come Ledger e Exodus, generano molti indirizzi trasparenti a partire da una sola seed; questa funzione individua quelli che contengono fondi
4. **Reimposta e sincronizza l’account in seguito.** Gli indirizzi appena individuati acquisiscono i rispettivi saldi solo alla scansione successiva; saltare questo passaggio fa sembrare che il trasferimento non abbia trovato nulla
5. Vai alla pagina **Send**. Accanto al saldo trovi tre pulsanti con icone. Non hanno etichette testuali, quindi passaci sopra con il puntatore o tienili premuti per visualizzarne i nomi:
   - **Shield One** (scudo contornato) trasferisce un indirizzo trasparente alla volta
   - **Shield All** (scudo pieno) trasferisce tutto da ogni indirizzo trasparente in una sola volta
   - **Unshield All** (lucchetto aperto) fa il percorso inverso, verso un indirizzo trasparente

> **Shield One è la scelta più riservata.** Schermare più indirizzi in un’unica transazione li collega pubblicamente come appartenenti alla stessa persona. Zkool lo segnala prima di eseguire Shield All.

6. Controlla la transazione e inviala

Unshield All è utile quando si prelevano fondi verso un exchange che accetta solo indirizzi trasparenti. I pulsanti di schermatura compaiono solo se l’account ha un indirizzo schermato; Unshield All compare solo se ha un indirizzo trasparente.
## Zecwallet Lite e recupero di wallet legacy con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) non è più mantenuto e il suo repository è archiviato. La derivazione del seed è diversa dallo schema usato dai wallet attuali, quindi importare la stessa frase in un wallet moderno può far perdere fondi detenuti agli indirizzi derivati aggiuntivi di Zecwallet Lite. [Argos](https://argos.sovright.com), di Sovright, è un ambiente di recupero desktop pensato per questo e per altri casi di recupero legacy.

Argos legge seed e file di wallet Zecwallet Lite, zcashd `wallet.dat`, chiavi di spesa estese Sapling indipendenti e materiale di spesa Sprout. Per Sprout, un seed Zecwallet Lite da solo non basta, perché quelle chiavi sono state generate separatamente. Argos è uno strumento di recupero, non un wallet da usare tutti i giorni: esamina il materiale sorgente localmente, esegui la scansione, poi trasferisci i fondi in un wallet mantenuto che controlli.

Least Authority [revisionato](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) lo strumento. Il recupero in sé è gratuito. Durante il trasferimento può essere proposta una donazione facoltativa a Sovright.

> **Non inserire mai un seed in un sito web.** Il sito Argos serve solo per il download e per il [guida per l’utente](https://argos.sovright.com/guide.html). Le chiavi rimangono nell’app desktop firmata. La validazione viene eseguita localmente in base al checksum BIP-39. Il campo del seed si svuota all’avvio della scansione. Chiunque ti scriva chiedendoti quel seed «per aiutarti a recuperare i tuoi fondi» sta cercando di truffarti.

### Prima di aprire Argos

1. Scarica l’app desktop dal [sito ufficiale di Argos](https://argos.sovright.com) o dal [Pagina delle release di GitHub](https://github.com/sovright/argos/releases). Verifica i checksum o le firme quando vengono pubblicati.
2. Usa la versione corrente di Argos. Al 18 settembre 2026, la versione **v1.3.0** è quella corrente e consigliata. Usa la versione **v1.2.0 o successiva per il recupero di `wallet.dat` e Sprout**. Le build precedenti alla 1.1.0 possono ancora eseguire la scansione, ma creano trasferimenti Ironwood pre-Ironwood che la rete rifiuta; aggiorna e riprova.
3. Lavora su una macchina di cui ti fidi. Preferisci la crittografia dell’intero disco. Non condividere lo schermo mentre un seed, una passphrase o una chiave di spesa sono visibili.
4. Tieni pronto un indirizzo Unified di destinazione da un wallet mantenuto che controlli, ad esempio [ZODL](https://zodl.com/). Verifica l’indirizzo nel wallet prima di incollarlo in Argos.

### Recupero del seed

1. Apri Argos e scegli **Ho la mia frase seed di 24 parole**. Per recuperare un seed non serve un file di wallet.
2. Incolla la frase e fai clic su **Convalida seed**. Se il seed risulta valido, continua.
3. Inserisci un’**altezza del blocco di creazione** oppure la stima più vicina di quando è stato creato il wallet. Un’altezza precedente è più lenta, ma più sicura che fare una stima troppo recente.
4. Nei controlli del server, usa l’impostazione predefinita del server corrente oppure inserisci gli URL lightwalletd. Gli URL separati da virgole vengono provati nell’ordine indicato. Esempi pubblici:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Incolla l’indirizzo Unified di destinazione.
6. Fai clic su **avvia scansione**. L’operazione può richiedere da alcuni minuti a diversi giorni, a seconda dell’altezza del blocco di creazione. Puoi uscire e riaprire lo stesso ambiente di lavoro; la scansione riprenderà.
7. Al termine della scansione, controlla i saldi, la stima della commissione e la destinazione, poi fai clic su **trasferisci**.

La trasmissione di un trasferimento è irreversibile. Conserva il file del wallet originale finché tutti i pool pertinenti non sono stati trasferiti e il wallet di destinazione non mostra i fondi previsti. Una volta completato il recupero, dismetti i segreti legacy anziché continuare a usarli per nuove operazioni.

### File di wallet e chiavi indipendenti

Nella schermata di benvenuto, **Ho un file di wallet** include un file Zecwallet Lite, un `wallet.dat` zcashd o chiavi di spesa estese Sapling indipendenti. Il recupero indipendente delle chiavi di spesa Sprout è gestito dal percorso di recupero/CLI Sprout di Argos.

Argos legge i file di wallet senza modificarli. Se il wallet è crittografato, inserisci la passphrase quando richiesto; viene usata in memoria e non viene scritta su disco. Prima di avviare una scansione, controlla il numero di chiavi trasparenti, Sapling e Sprout.

Le chiavi di visualizzazione non sono accettate per un trasferimento perché non possono autorizzare la spesa.

### Note su Sprout

Un seed Zecwallet Lite non deriva le chiavi Sprout. Quelle chiavi sono state generate separatamente. Recupera Sprout da un `wallet.dat` zcashd oppure da una chiave di spesa indipendente nella CLI.

Se il file contiene già dati di note spendibili e una witness memorizzata nella cache, Argos può offrire **Trasferisci fondi Sprout** senza una scansione della blockchain. Altrimenti può eseguire una scansione completa dei blocchi, riprendibile, sulla rete P2P. Questa scansione è estesa e lenta. Il checkpoint che crea consente di spendere i fondi, quindi proteggilo come il wallet originale.

Il valore Sprout può essere trasferito solo in Sapling. Dopo che i fondi Sapling sono stati confermati e sono spendibili, spostali in **Ironwood** con un wallet aggiornato che supporti l’account Sapling recuperato. Non fermarti a Sapling.
## Fondi recuperati e pool Ironwood

Dall’attivazione dell’aggiornamento Ironwood (NU6.3) il 28 July 2026, il pool Orchard è solo per la spesa. Non vi può entrare nuovo valore e quello esistente ne esce attraverso il tornello per entrare in Ironwood.

Se i fondi recuperati si trovano in Orchard, spostali in Ironwood usando il **flusso di migrazione integrato nel portafoglio attuale**. Orchard consente solo l’uscita dopo NU6.3.

Zkool 6.37.0 è la versione attuale al 12 novembre 2026 e supporta Ironwood. Usa la versione 6.35.0 o successiva: le versioni precedenti non conoscono l’altezza di attivazione di NU7 su Mainnet (blocco 3,543,405), quindi creano transazioni secondo le regole precedenti a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Il suo modello di migrazione è incentrato sulla privacy, ma non equivale a dichiarare la conformità a ZIP 318. Altri portafogli attuali potrebbero usare una migrazione graduale in stile ZIP 318. Segui la schermata di migrazione attuale del portafoglio installato e le relative note di rilascio, anziché inventare un importo o una pianificazione manuali.

Una migrazione graduale può richiedere più transazioni, quindi il costo totale delle commissioni può essere superiore a quello di un trasferimento unico.

> **Gli importi della migrazione sono pubblici.** Quando il valore attraversa il tornello, l’importo e l’altezza del blocco sono visibili sulla blockchain, anche se il mittente e il destinatario restano schermati. Quando la privacy è importante, usa i criteri di migrazione privata e graduale integrati nel portafoglio e, dove opportuno, una privacy a livello di rete come Tor o un altro livello di privacy affidabile. La privacy a livello di rete può nascondere il collegamento con il tuo IP; non nasconde l’importo pubblico che attraversa il tornello.

## Recupero approfondito con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) è un progetto di recupero Zingo Labs **in corso**, attualmente incentrato sui file del portafoglio Zecwallet Lite e sulla migrazione del formato del portafoglio. Il README al momento indirizza chi deve recuperare fondi all’opzione di esportazione **Zingolib**, mentre è ancora in fase di sviluppo un supporto più completo per ZeWIF.

Consideralo uno strumento avanzato per casi limite, non il percorso di recupero predefinito. Per seed Zecwallet Lite ordinari, file del portafoglio, zcashd `wallet.dat` e chiavi di spesa autonome supportate, prova prima Argos. Verifica in un portafoglio mantenuto attivamente qualsiasi elemento recuperato tramite ZExCavator prima di farci affidamento.

## Professionale: recupero quando non si dispone del seed

Se il seed o la chiave è andato perso, non è possibile avviare un ripristino self-hosted. Alcune persone in questa situazione si rivolgono a un’azienda specializzata nel recupero professionale per password dimenticate, guasti hardware o dischi illeggibili.

Questo non equivale a ripristinare un seed che si possiede ancora. Non consegnare un seed funzionante a chiunque si offra di «recuperarlo» per te. La versione truffaldina di questo servizio è molto diffusa.

[Unciphered](https://unciphered.com) è un’azienda che svolge questo lavoro internamente e di cui hanno parlato testate come Wired. Offre un servizio generico di recupero di criptovalute, non uno strumento specifico per Zcash, e fa pagare il lavoro. ZecHub non avalla alcuna azienda di recupero. Se scegli questa strada, verifica personalmente il dominio ufficiale e considera truffatore chiunque ti contatti per primo in un messaggio privato.

Se hai ancora un seed o una chiave di spesa funzionante, inizia invece con un percorso di recupero self-hosted, come Zkool o Argos, sul tuo computer.
## YWallet non è più mantenuto

YWallet è stato per lungo tempo lo strumento di recupero consigliato in questa pagina e molte guide meno recenti continuano a rimandarvi.

Il suo sviluppatore afferma ora che YWallet non supporta più Zcash dall’aggiornamento Ironwood e indirizza gli utenti Zcash a **Zkool**, il successore mantenuto. Conserva il vecchio materiale seed/chiave YWallet, ma non avviare una nuova migrazione Zcash in YWallet.

Se hai già materiale di recupero Zcash da YWallet, ripristinalo in Zkool usando il percorso seed/chiave supportato indicato sopra.

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali wallet sono mantenuti e il loro livello di compatibilità con Ironwood, incluso Argos
- [Ironwood](/zcash-tech/ironwood) - cosa è cambiato con l’aggiornamento e perché i fondi vengono migrati
- [Memo](/using-zcash/memos) - come funzionano i memo crittografati
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - accesso in sola lettura senza potere di spesa
- [Nodi lightwallet](/zcash-tech/lightwallet-nodes) - endpoint pubblici lightwalletd utilizzabili da Argos
- [Guida utente di Argos](https://argos.sovright.com/guide.html) - guida ufficiale passo passo di Sovright
- [Naomi Brockwell sugli strumenti di recupero](https://x.com/naomibrockwell/status/2079146521405333526) - guida passo passo di Argos e una nota sul recupero professionale