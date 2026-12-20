# Firma a freddo con pool schermate

> **Idea chiave:** un portafoglio complementare vede ciò che gli serve per creare e monitorare una transazione schermata. Solo il portafoglio hardware detiene l'autorità per approvare una spesa. Questa divisione è il punto centrale della firma a freddo con pool schermate.

## In breve

- La firma a freddo mantiene le chiavi di spesa in un portafoglio hardware e lascia che un portafoglio complementare online faccia tutto il resto.
- Il portafoglio complementare detiene le chiavi di visualizzazione (UFVK). Può vedere la tua attività schermata e preparare transazioni, ma non può firmare una spesa.
- Le transazioni passano dall'uno all'altro come PCZT (transazione Zcash parzialmente creata). Il dispositivo la controlla, la firma e la restituisce.
- Oggi la firma a freddo con pool schermate funziona con Ledger, Keystone e Hito, e tutti e tre si stanno adattando a Ironwood.

## Stato per dispositivo

| Dispositivo | Portafoglio complementare | Collegamento al portafoglio complementare | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; la vecchia app Zondax è in fase di dismissione | USB o Bluetooth | Solo Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Codici QR (air-gap) | Firmware 3.0.2 o successivo |
| Hito | Portafoglio Android proprio di Hito | Codici QR e Bluetooth | In sviluppo |

## Perché il lavoro è suddiviso

Una transazione schermata è più complessa di una trasparente. Coinvolge note, nullifier, prove a conoscenza zero e firme. Un portafoglio hardware ha poca memoria e potenza di calcolo, quindi non dovrebbe occuparsi di tutto. La firma a freddo suddivide il lavoro in base a ciò che deve essere considerato attendibile:

| Fase | Cosa fa | Dove viene eseguita |
|---|---|---|
| Costruzione | Sceglie le note da spendere, imposta input, output e commissioni, deriva i nullifier | Portafoglio complementare |
| Generazione delle prove | Genera la prova a conoscenza zero (Halo 2 per Orchard e Ironwood, Groth16 per Sapling) | Portafoglio complementare |
| Firma | Produce la firma che autorizza la spesa | Portafoglio hardware |

Generare prove e firmare sono operazioni diverse. Una prova dimostra che la transazione rispetta le regole del protocollo. Una firma dimostra che il proprietario approva questo trasferimento specifico. Generare prove è costoso e non richiede autorità segrete. Firmare è semplice e richiede le chiavi di spesa, perciò va fatto sul dispositivo.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Chiavi: cosa può e non può avere il portafoglio complementare

Ogni pool schermata deriva le proprie chiavi come rami di un albero a partire da una sola radice. L'autorità di spesa e la possibilità di visualizzare sono due rami distinti, e la derivazione procede in una sola direzione: non è possibile ricavare le chiavi di spesa da una chiave di visualizzazione.

- **Chiavi di spesa.** Autorizzano le spese. Con la firma a freddo restano nel portafoglio hardware e non vengono mai esportate.
- **Chiavi di visualizzazione complete (FVK), condivise come Unified Full Viewing Key (UFVK).** Derivano dalle chiavi di spesa. Permettono al software di rilevare e decifrare l'attività schermata del portafoglio, inclusi i pagamenti in uscita, e di calcolare i saldi. Non possono autorizzare una spesa.
- **Indirizzi diversificati.** Molti indirizzi non collegabili condividono una chiave di visualizzazione, quindi generarne altri non aumenta il lavoro di scansione.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Derivazione delle chiavi in Sapling e Orchard: una chiave di spesa si dirama in una chiave che autorizza la spesa e una chiave di visualizzazione completa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash distingue già le due chiavi a livello di protocollo, quindi i produttori di portafogli hardware si basano sulla struttura esistente invece di inventarne una propria.

> **Nota sulla privacy.** Un portafoglio complementare che detiene la UFVK non può rubarti i fondi, ma può vedere tutta la tua attività schermata. Ha autorità di visualizzazione, non solo accesso a "informazioni pubbliche". Installa solo software complementare di cui ti fidi.

## Isolamento delle chiavi

L'isolamento delle chiavi significa che le chiavi che possono autorizzare una spesa non lasciano mai il portafoglio hardware. Se il computer o il telefono su cui gira il portafoglio complementare viene compromesso, un aggressore potrebbe riuscire a osservare ciò che fai o modificare una transazione non firmata prima della firma, ma non può estrarre le chiavi di spesa dal dispositivo. Per questo il dispositivo deve mostrarti cosa sta per firmare e verificarlo autonomamente, invece di firmare qualsiasi cosa gli invii il portafoglio complementare.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolamento delle chiavi: il portafoglio complementare prepara la transazione e solo il portafoglio hardware può firmarla" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: il formato per il passaggio

PCZT sta per transazione Zcash parzialmente creata. È un contenitore standard che trasferisce una transazione tra i partecipanti che la costruiscono, così un computer potente può assemblarla e generare la prova, mentre un dispositivo con risorse limitate si limita a controllarla e firmarla.

| # | Ruolo | Cosa fa |
|---|---|---|
| 1 | Creatore | Avvia il PCZT con dati globali come la versione della transazione, l'ID del ramo di consenso e i flag delle pool |
| 2 | Costruttore | Aggiunge gli input e gli output previsti nelle pool trasparente, Sapling, Orchard o Ironwood |
| 3 | Finalizzatore degli input/output | Dichiara completi gli input e gli output, calcola i dati per la firma di binding e firma le spese fittizie quando serve |
| 4 | Aggiornatore | Aggiunge il contesto per i ruoli successivi, come chiavi di visualizzazione, anchor e witness Merkle |
| 5 | Generatore di prove e firmatario | Generano la prova e le firme. Nelle versioni attuali di PCZT questi due ruoli sono indipendenti e possono essere eseguiti in sequenza o in parallelo |
| 6 | Combinatore | Unisce i PCZT quando dispositivi diversi lavorano sulla stessa transazione |
| 7 | Finalizzatore della spesa ed estrattore | Controlla che ci sia tutto il necessario, rimuove i dati intermedi e produce la transazione finale, pronta per essere trasmessa |

Un firmatario non può accettare un blob qualsiasi e firmarlo. Gli servono dati sufficienti per confermare che ciò che sta firmando corrisponda a ciò che vuoi approvare, come gli importi e gli indirizzi dei destinatari, rispettando al contempo limiti rigorosi di memoria e dimensioni del firmware. Delegare la generazione delle prove significa anche che chi le genera vede i valori delle note, i destinatari e i commitment, pur senza acquisire l'autorità di spendere.

Due proposte affrontano lo stesso vincolo da prospettive diverse: un finanziamento per la ricerca su una pipeline di generazione delle prove a tempo costante per portafogli hardware open source ([finanziamento #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) e la proposta [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un firmatario open source air-gap che passa un PCZT attraverso un air-gap. Sono entrambe proposte, non prodotti distribuiti.

Una proposta di giugno 2026 per una suite condivisa di test di interoperabilità PCZT non ha ricevuto finanziamenti da Zcash Community Grants, quindi oggi non esiste una suite di test comune alle diverse implementazioni ([discussione sul forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

I dispositivi Ledger hanno un Secure Element che mantiene il materiale delle chiavi isolato dall'host. Un dispositivo Ledger richiede un'app per ogni valuta, e Zcash ne ha avute due.

**App precedente: Zondax "Zcash Shielded".** Sviluppata da Zondax, uno sviluppatore di terze parti, e usata con portafogli complementari come Zkool. Ledger ha annunciato che avrebbe smesso di offrirla il 5 novembre 2026 e ha avvisato gli utenti di spostare i fondi prima di quella data. Controlla le pagine di supporto di Ledger per conoscere lo stato attuale.

**Supporto nativo: Ledger Wallet Desktop.** Da settembre 2026, Ledger Wallet Desktop supporta direttamente Zcash schermato, approvando ogni trasferimento sul dispositivo Ledger. Copre solo ZEC detenuti in Ironwood. Non mostra né gestisce fondi Orchard o Sapling. Secondo la pagina originale, richiede Ledger Wallet Desktop 4.21 o successivo e l'app per dispositivo Zcash 3.9.4 o successiva. Supporta trasferimenti da schermato a schermato, schermatura, rimozione della schermatura e memo. ZEC schermato non è ancora disponibile nell'app mobile di Ledger.

**Cosa esce dal dispositivo.** L'app Ledger Zcash può esportare una chiave di visualizzazione, UFVK o FVK Orchard. Non dispone di una funzione che restituisca le chiavi di spesa. Il computer memorizza la UFVK per sincronizzare e monitorare il saldo. Il dispositivo produce la firma che autorizza la spesa e l'host riceve solo quella firma. L'host si occupa di generare la prova, della firma di binding e dell'assemblaggio finale.

**Compatibilità degli account.** La vecchia app usava uno schema di derivazione diverso per gli account schermati, quindi i suoi account Sapling non possono essere semplicemente riprodotti dalla nuova app. Per questo la dismissione della vecchia app è importante per chi l'ha usata.

**Zkool.** Zkool è il successore di Ywallet, che non riceveva più aggiornamenti, e si basava sull'app Zondax per comunicare con i dispositivi Ledger. Le fonti che ho potuto consultare non spiegano come Zkool si collegherà ai dispositivi Ledger una volta dismessa la vecchia app.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone e Hito: cosa riceve il portafoglio complementare e cosa resta sul dispositivo" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone è un portafoglio hardware air-gap: scambia dati con il portafoglio complementare solo tramite codici QR, mai via cavo o collegamento wireless durante la firma.

Quando colleghi Keystone a un portafoglio complementare come Zodl (in precedenza Zashi), la UFVK viene trasferita da Keystone all'app. L'app la usa per trovare le transazioni schermate in entrata, calcolare i saldi e leggere l'attività schermata. Il seed e le chiavi di spesa restano in Keystone e niente di ciò che lascia il dispositivo è sufficiente per spostare i fondi. Per questo l'abbinamento costituisce una conservazione a freddo con pool schermate.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone invia la sua chiave di visualizzazione all'app complementare sotto forma di codice QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Per spendere, il portafoglio complementare crea la transazione e mostra un codice QR non firmato. Keystone lo scansiona, lo analizza, mostra i dettagli sullo schermo perché tu possa verificarli, firma e restituisce il risultato firmato come codice QR, che l'app può trasmettere.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Flusso di spesa di Keystone: codice QR non firmato inviato al dispositivo, codice QR firmato restituito all'app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Per Ironwood, la guida alla migrazione di Keystone richiede il firmware 3.0.2 o successivo su Keystone 3 Pro, cioè il firmware Cypherpunk. Una volta effettuato il passaggio, non puoi tornare al firmware Multi-Coin o Bitcoin-Only. Il firmware 3.0.2 aggiunge la firma PCZT in batch per Zcash. La guida indica come portafogli complementari Zodl 3.9.0 o successivo, Vizor 0.0.39 o successivo e Noir, e specifica che i fondi Orchard non scadono e non c'è una scadenza per la migrazione. Consulta la guida alla migrazione di Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito segue un modello simile, ma include il proprio portafoglio Android. Quando configuri l'account hardware, l'app riceve la UFVK, l'indirizzo Unified, l'impronta digitale del seed ZIP-32 e la rete. L'impronta digitale del seed serve solo a identificare gli account e non consente di spendere. L'app non riceve mai il seed né le chiavi di spesa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Configurazione di Hito: l'app Android riceve la chiave di visualizzazione, l'indirizzo, l'impronta digitale del seed e la rete" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Secondo le tappe di sviluppo pubblicate da Hito, il flusso operativo prevede la creazione del PCZT non firmato, la sua esportazione, la firma offline e la reimportazione del PCZT firmato, con trasporto Bluetooth ed esportazione tramite QR BBQr del PCZT firmato. Il firmware stabile e una distribuzione più ampia erano ancora in fase di sviluppo quando questa pagina è stata revisionata l'ultima volta.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Flusso di firma di Hito: l'app crea il PCZT, Hito firma offline e l'app importa il PCZT firmato" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Cosa è cambiato per i firmatari con Ironwood

Ironwood (NU6.3) è stato attivato il 28 luglio 2026 al blocco 3,428,143. È una nuova pool schermata costruita sul protocollo Orchard, con un proprio albero dei commitment, insieme di nullifier e pool di valore. Orchard è diventata solo per le spese, quindi i nuovi fondi schermati vanno in Ironwood. Consulta [Ironwood](/zcash-tech/ironwood) per capire perché.

Per i portafogli hardware questo significa:

- **Le chiavi di visualizzazione continuano a funzionare.** [ZIP 326](https://zips.z.cash/zip-0326) associa un receiver e le relative chiavi di visualizzazione in entrata al protocollo Orchard, anziché a una sola pool, quindi la stessa chiave decifra le note di Orchard e Ironwood. I portafogli e i dispositivi dovevano comunque aggiornarsi per gestire la nuova pool.
- **Una nuova versione di PCZT.** Secondo la pagina originale, Ironwood ha aggiunto PCZT v2 con un bundle Ironwood separato, transazioni di versione 6 e un nuovo sighash. In quel sighash gli anchor di Orchard e Ironwood sono esclusi, quindi il dispositivo deve ricalcolare autonomamente il sighash invece di fidarsi di ciò che il portafoglio complementare dichiara di voler approvare. Il modello di isolamento non cambia: il dispositivo restituisce ancora solo la firma che autorizza la spesa.
- **La migrazione richiede molte firme.** L'importo trasferito tra le pool è pubblico, quindi i portafogli possono suddividere la migrazione in varie transazioni nel tempo. Ecco perché la firma PCZT in batch è importante per i portafogli hardware. La guida di Keystone descrive l'opzione "Migra con privacy" di Zodl, che suddivide il saldo in importi standard e distribuisce le trasmissioni nel tempo, e segnala che migrare l'intero saldo in una transazione rivela l'importo totale.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Come il supporto dei portafogli hardware è passato da Sapling a Orchard a Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Domande frequenti

<FaqItem q="Il portafoglio complementare può spendere i miei fondi?">

No. Detiene una chiave di visualizzazione, che può vedere l'attività ma non creare la firma che autorizza la spesa. Solo il portafoglio hardware può farlo.

</FaqItem>

<FaqItem q="Il portafoglio complementare può vedere il mio saldo e le mie transazioni?">

Sì. Una UFVK espone tutta l'attività schermata delle pool che copre, compresi i pagamenti in uscita. La firma a freddo protegge i tuoi fondi, non la tua privacy nei confronti dell'app complementare.

</FaqItem>

<FaqItem q="Cosa succede se il mio computer ha un malware?">

Un aggressore potrebbe osservare ciò che fai o modificare una transazione non firmata. La protezione è lo schermo del dispositivo: controlla lì l'importo e il destinatario, perché il dispositivo verifica e firma autonomamente.

</FaqItem>

<FaqItem q="Perché il portafoglio hardware non può fare tutto?">

Le prove schermate richiedono più memoria e potenza di calcolo di quanta ne abbia un dispositivo di firma. Generare le prove non richiede autorità segrete, quindi se ne occupa il portafoglio complementare e il dispositivo si limita a firmare.

</FaqItem>

<FaqItem q="Devo fare qualcosa per il cambio dell'app Ledger?">

Se hai usato la vecchia app Zondax "Zcash Shielded", Ledger ha detto che avrebbe smesso di offrirla il 5 novembre 2026 e ha consigliato di spostare i fondi prima di quella data. Ledger Wallet Desktop supporta solo Ironwood ZEC, quindi controlla le pagine di supporto di Ledger prima di spostare fondi Sapling o Orchard.

</FaqItem>

## Risorse

- [Keystone: guida alla migrazione di Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: come usare il tuo saldo privato di ZEC in Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Un percorso da seguire per Ledger e Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: portafogli e librerie aggiornati (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito domanda di finanziamento per portafoglio hardware (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Pagine correlate

- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - cosa può e non può fare una chiave di visualizzazione
- [Ironwood](/zcash-tech/ironwood) - la pool la cui adozione ha cambiato il supporto dei portafogli hardware
- [Halo](/zcash-tech/halo) - il sistema di prove alla base di Orchard e Ironwood
- [Zcash Sincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing) - come un portafoglio complementare trova le tue note
