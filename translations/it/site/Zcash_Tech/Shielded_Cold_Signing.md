# Firma offline schermata

> **Idea chiave:** un wallet complementare vede ciò che gli serve per creare e monitorare una transazione schermata. Solo il wallet hardware detiene l’autorità per approvare una spesa. Questa separazione è il punto fondamentale della firma offline schermata.

## In breve

- La firma offline mantiene la chiave di spesa su un wallet hardware e consente a un wallet complementare online di occuparsi di tutto il resto.
- Il wallet complementare detiene una chiave di visualizzazione (UFVK). Può vedere la tua attività schermata e preparare transazioni, ma non può firmare una spesa.
- Le transazioni passano da un wallet all’altro come PCZT (transazione Zcash parzialmente creata). Il dispositivo la controlla, la firma e la restituisce.
- Oggi la firma offline schermata funziona con Ledger, Keystone e Hito, e tutti e tre si stanno adattando a Ironwood.

## Stato per dispositivo

| Dispositivo | Wallet complementare | Collegamento al wallet complementare | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; la vecchia app Zondax è in fase di dismissione | USB o Bluetooth | Solo Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Codici QR (isolamento dalla rete) | Firmware 3.0.2 o successivo |
| Hito | Wallet Android proprietario di Hito | Codici QR e Bluetooth | In fase di sviluppo |

## Perché il lavoro è suddiviso

Una transazione schermata è più complessa di una trasparente. Comprende note, nullifier, prove a conoscenza zero e firme. Un wallet hardware ha poca memoria e potenza di calcolo, quindi non dovrebbe occuparsi di tutto. La firma offline suddivide il lavoro in base a ciò di cui ci si deve fidare:

| Fase | Cosa fa | Dove viene eseguita |
|---|---|---|
| Creazione | Seleziona le note da spendere, imposta input, output e commissioni, ricava i nullifier | Wallet complementare |
| Prova | Genera la prova a conoscenza zero (Halo 2 per Orchard e Ironwood, Groth16 per Sapling) | Wallet complementare |
| Firma | Produce la firma che autorizza la spesa | Wallet hardware |

La Prova e la firma sono cose diverse. Una prova dimostra che la transazione rispetta le regole del protocollo. Una firma dimostra che il proprietario approva questo specifico trasferimento. La Prova è costosa e non richiede alcuna autorità segreta. La firma è economica e richiede la chiave di spesa: ecco perché va eseguita sul dispositivo.

![Processo di firma schermata a freddo](/content-images/cold-signing-process.webp)
## Chiavi: cosa può e non può avere il wallet companion

Ogni pool schermato deriva le proprie chiavi da un’unica radice, formando un albero. L’autorità di spesa e la capacità di visualizzazione sono due rami separati, e la derivazione procede in una sola direzione: una chiave di visualizzazione non può essere riconvertita in una chiave di spesa.

- **Chiave di spesa.** Autorizza le spese. Nella firma a freddo rimane all’interno del wallet hardware e non viene mai esportata.
- **Chiave di visualizzazione completa (FVK), condivisa come Full Viewing Key unificato (UFVK).** Deriva dalla chiave di spesa. Consente al software di rilevare e decifrare l’attività schermata del wallet, compresi i pagamenti in uscita, e di calcolare i saldi. Non può autorizzare una spesa.
- **Indirizzi diversificati.** Molti indirizzi non collegabili condividono una chiave di visualizzazione, quindi generarne altri non aumenta il lavoro di scansione.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash separa già i due elementi a livello di protocollo, quindi i produttori di wallet hardware si basano sulla struttura esistente invece di inventarne una propria.

> **Avvertenza sulla privacy.** Un wallet companion che detiene l’UFVK non può sottrarre i tuoi fondi, ma può vedere tutta la tua attività schermata. Ha autorità di visualizzazione, non solo accesso a «informazioni pubbliche». Installa software companion di cui ti fidi.

## Isolamento delle chiavi

L’isolamento delle chiavi significa che le chiavi in grado di autorizzare una spesa non lasciano mai il wallet hardware. Se il computer o il telefono su cui è in esecuzione il wallet companion viene compromesso, un aggressore potrebbe riuscire a osservare quello che fai o ad alterare una transazione non firmata prima che venga firmata, ma non può estrarre la chiave di spesa dal dispositivo. Ecco perché il dispositivo deve mostrarti ciò che sta per firmare e verificarlo autonomamente, invece di firmare qualsiasi cosa invii il companion.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: il formato di passaggio

PCZT sta per Partially Created Zcash Transaction (transazione creata parzialmente). È un contenitore standard che trasporta una transazione tra i partecipanti che la costruiscono, così un computer potente può assemblare e dimostrare la transazione, mentre un dispositivo con risorse limitate deve solo verificarla e firmarla.

| # | Ruolo | Cosa fa |
|---|---|---|
| 1 | Creatore | Avvia il PCZT con dati globali come la versione della transazione, l’ID del ramo di consenso e i flag dei pool |
| 2 | Costruttore | Aggiunge gli input e gli output previsti nei pool trasparente, Sapling, Orchard o Ironwood |
| 3 | Finalizzatore IO | Dichiara completi gli input e gli output, calcola i dati della firma di binding e firma le spese fittizie dove necessario |
| 4 | Aggiornatore | Allega il contesto per i ruoli successivi, come le chiavi di visualizzazione, gli anchor e le witness Merkle |
| 5 | Prover e firmatario | Generano la prova e le firme. Nelle versioni attuali di PCZT, questi due ruoli sono indipendenti e possono essere eseguiti in sequenza o in parallelo |
| 6 | Combinatore | Unisce gli PCZT quando dispositivi diversi lavorano sulla stessa transazione |
| 7 | Finalizzatore delle spese ed estrattore | Verifica che sia presente tutto il necessario, rimuove i dati intermedi e produce la transazione finale pronta per essere trasmessa |

Un firmatario non può accettare un blob arbitrario e firmarlo. Ha bisogno di dati sufficienti per confermare che ciò che firma corrisponda a quanto intendi approvare, come gli importi e gli indirizzi dei destinatari, rispettando al contempo limiti rigorosi di memoria e dimensione del firmware. Delegare la generazione della prova significa anche che il prover vede i valori delle note, i destinatari e gli impegni, pur senza acquisire mai l’autorità di spesa.

Due proposte mirano allo stesso vincolo da prospettive diverse: una sovvenzione di ricerca per una pipeline di generazione delle prove a tempo costante per wallet hardware open source ([Finanziamento #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) e il proposto [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un firmatario air-gapped open source che trasferisce un PCZT attraverso un air gap. Sono entrambe proposte, non prodotti disponibili sul mercato.

Una proposta del giugno 2026 per una suite di test d’interoperabilità condivisa per PCZT non ha ricevuto finanziamenti da Zcash Community Grants, quindi oggi non esiste una suite di test comune tra le implementazioni ([discussione sul forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).
## Ledger

I dispositivi Ledger hanno un Secure Element che mantiene il materiale delle chiavi isolato dall’host. Un dispositivo Ledger necessita di un’app per ogni valuta, e Zcash ne ha avute due.

**App legacy: Zondax "Zcash Shielded".** Sviluppata da Zondax, uno sviluppatore di terze parti, e usata con wallet companion come Zkool. Ledger ha annunciato che avrebbe smesso di offrirla il 5 novembre 2026 e ha detto agli utenti di trasferire i fondi entro quella data. Consulta le pagine di assistenza di Ledger per conoscerne lo stato attuale.

**Supporto nativo: Ledger Wallet Desktop.** Da settembre 2026, Ledger Wallet Desktop supporta direttamente Zcash schermato, con ogni trasferimento approvato sul dispositivo Ledger. Supporta solo ZEC detenuto in Ironwood. Non mostra né gestisce fondi Orchard o Sapling. Secondo la pagina originale, richiede Ledger Wallet Desktop 4.21 o versioni successive e l’app del dispositivo Zcash 3.9.4 o versioni successive; supporta trasferimenti da privato a privato, schermatura, rimozione della schermatura e memo. ZEC schermato non è ancora disponibile nell’app mobile di Ledger.

**Cosa esce dal dispositivo.** L’app Ledger Zcash può esportare una chiave di visualizzazione, una UFVK oppure una Orchard FVK. Non ha alcuna funzione che restituisca la chiave di spesa. Il computer memorizza la UFVK per sincronizzare e tenere traccia del saldo. Il dispositivo produce la firma di autorizzazione alla spesa e l’host riceve solo quella firma. L’host gestisce la generazione delle prove, la firma di binding e l’assemblaggio finale.

**Compatibilità degli account.** L’app legacy usava uno schema di derivazione diverso per gli account schermati, quindi i suoi account Sapling non possono essere riprodotti semplicemente con la nuova app. Ecco perché la dismissione dell’app legacy è importante per chiunque l’abbia usata.

**Zkool.** Zkool è il successore di Ywallet, che ha smesso di ricevere aggiornamenti, e si affidava all’app Zondax per comunicare con i dispositivi Ledger. Le fonti che ho potuto consultare non spiegano come Zkool si connetterà ai dispositivi Ledger una volta dismessa l’app legacy.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone è un wallet hardware air-gapped: scambia dati con il companion solo tramite codici QR, mai via cavo o connessione wireless durante la firma.

Quando colleghi Keystone a un wallet companion come Zodl (in precedenza Zashi), la UFVK viene trasferita da Keystone all’app. L’app la usa per individuare le transazioni schermate in entrata, calcolare i saldi e leggere le attività schermate. Il seed e le chiavi di spesa restano in Keystone, e nulla di ciò che esce dal dispositivo è sufficiente a trasferire fondi. Per questo l’abbinamento è considerato conservazione a freddo di fondi schermati.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Per effettuare una spesa, il companion crea la transazione e mostra un codice QR non firmato. Keystone lo scansiona, lo interpreta, mostra i dettagli sullo schermo perché tu possa verificarli, firma e restituisce il risultato firmato sotto forma di codice QR che l’app può trasmettere.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Per Ironwood, la guida alla migrazione di Keystone richiede il firmware 3.0.2 o successivo sul Keystone 3 Pro, che è il firmware Cypherpunk. Una volta effettuato il passaggio, non è possibile tornare al firmware Multi-Coin o Bitcoin-Only. Il firmware 3.0.2 aggiunge la firma batch di PCZT per Zcash. La guida indica come companion Zodl 3.9.0 o successivo, Vizor 0.0.39 o successivo e Noir, e afferma che i fondi Orchard non scadono e che non esiste una scadenza per la migrazione. Consulta il [Guida alla migrazione a Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) di Keystone.
## Hito

Hito segue un modello simile, ma viene fornito con un proprio portafoglio Android. Durante la configurazione dell'account hardware, l'app riceve la UFVK, l'indirizzo unificato, l'impronta digitale del seed ZIP-32 e la rete. L'impronta digitale del seed identifica soltanto i diversi account e non conferisce alcuna capacità di spesa. L'app non riceve mai il seed né le chiavi di spesa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Secondo le tappe di sviluppo pubblicate da Hito, il flusso operativo per creare la PCZT non firmata, esportarla, firmarla offline e importare nuovamente la PCZT firmata è funzionante, con trasporto Bluetooth ed esportazione QR BBQr della PCZT firmata. Quando questa pagina è stata revisionata l'ultima volta, il firmware stabile e una distribuzione più ampia erano ancora in fase di sviluppo.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Cosa è cambiato per i firmatari con Ironwood

Ironwood (NU6.3) si è attivato il 28 luglio 2026 al blocco 3,428,143. È un nuovo pool schermato basato sul protocollo Orchard, con il proprio albero dei commitment, set di nullifier e pool di valore. Orchard è diventato utilizzabile solo per spendere fondi, quindi i nuovi fondi schermati vanno in Ironwood. Per sapere perché, vedi [Ironwood](/zcash-tech/ironwood).

Per i portafogli hardware, questo significa:

- **Le chiavi di visualizzazione continuano a funzionare.** [ZIP 326](https://zips.z.cash/zip-0326) associa un receiver e la relativa chiave di visualizzazione in entrata al protocollo Orchard anziché a un singolo pool, quindi la stessa chiave decritta le note sia di Orchard sia di Ironwood. I portafogli e i dispositivi dovevano comunque essere aggiornati per gestire il nuovo pool.
- **Una nuova versione di PCZT.** Secondo la pagina originale, Ironwood ha aggiunto PCZT v2 con un bundle Ironwood separato, transazioni di versione 6 e un nuovo sighash. In questo sighash, le ancore di Orchard e Ironwood sono escluse, quindi il dispositivo deve ricalcolare autonomamente il sighash, invece di fidarsi di ciò che l'app associata afferma di approvare. Il modello di isolamento non cambia: il dispositivo restituisce ancora soltanto la firma di autorizzazione alla spesa.
- **La migrazione richiede molte firme.** L'importo trasferito tra i pool è pubblico, quindi i portafogli possono suddividere una migrazione in più transazioni distribuite nel tempo. Ecco perché la firma in batch di PCZT è importante per i portafogli hardware. La guida di Keystone descrive l'opzione «Migra con privacy» di Zodl, che suddivide il saldo in importi standard e scagliona le trasmissioni, e osserva che migrare l'intero saldo con una sola transazione rivela l'importo totale.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>
## Domande frequenti

<FaqItem q="Can the companion wallet spend my funds?">

No. Contiene una chiave di visualizzazione, che permette di vedere l’attività ma non di creare la firma di autorizzazione alla spesa. Solo il portafoglio hardware può farlo.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Sì. Una UFVK espone tutta l’attività schermata dei pool che copre, compresi i pagamenti in uscita. La firma offline protegge i tuoi fondi, non la tua privacy rispetto all’app companion.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Un malintenzionato potrebbe osservare quello che fai o modificare una transazione non firmata. La protezione è lo schermo del dispositivo: controlla lì l’importo e il destinatario, perché il dispositivo verifica e firma autonomamente.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Le prove schermate richiedono più memoria e potenza di calcolo di quanta ne abbia un dispositivo di firma. La generazione di Proving non richiede alcuna autorità segreta, quindi se ne occupa l’app companion e il dispositivo si limita a firmare.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Se hai usato la vecchia app Zondax «Zcash Shielded», Ledger ha dichiarato che avrebbe smesso di offrirla il 5 novembre 2026 e ha consigliato di trasferire i fondi prima di quella data. Ledger Wallet Desktop supporta solo Ironwood ZEC, quindi consulta le pagine di supporto di Ledger prima di trasferire Sapling o Orchard fondi.

</FaqItem>

## Risorse

- [Keystone: guida alla migrazione di Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: come utilizzare il tuo saldo privato in ZEC in Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Una via da seguire per Ledger e Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: portafogli e librerie aggiornati (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Domanda di sovvenzione per il portafoglio hardware Hito (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Pagine correlate

- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - cosa può e non può fare una chiave di visualizzazione
- [Ironwood](/zcash-tech/ironwood) - il pool la cui adozione ha cambiato il supporto dei portafogli hardware
- [Halo](/zcash-tech/halo) - il sistema di prove alla base di Orchard e Ironwood
- [Sincronizzazione del portafoglio Zcash](/zcash-tech/zcash-wallet-syncing) - come un portafoglio companion trova le tue note