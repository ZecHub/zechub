[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Messaggistica sicura

## In breve

* La crittografia end-to-end (E2EE) significa che solo il mittente e il destinatario possono leggere un messaggio. Il fornitore dell'app non può leggerlo.
* L'E2EE protegge la privacy, mantiene i dati al sicuro durante il trasferimento e quando sono archiviati e dà agli utenti il controllo sulle proprie informazioni.
* Questa pagina tratta i memo crittografati di Zcash, Signal, BisonRelay e Session. Ognuno nasconde una quantità diversa di metadati.
* Signal e iMessage hanno aggiunto uno scambio di chiavi post-quantistico per difendersi dagli attacchi "raccogli ora, decifra dopo".
* Un memo di Zcash viaggia all'interno di un pagamento schermato: fino a 512 byte per output schermato, consegnato quando la transazione viene confermata e il portafoglio del destinatario si sincronizza.

## Spiegazione di base

### Crittografia end-to-end

Nel contesto della messaggistica sicura, la crittografia end-to-end è un metodo di sicurezza che mantiene protetta una conversazione. Mentre i messaggi viaggiano da un dispositivo all'altro, nessuno, compresa l'app di comunicazione da cui invii il messaggio e le terze parti, può leggere i messaggi idonei. Inoltre, molti fornitori di servizi di messaggistica innovativi e importanti come Facebook, WhatsApp e Zoom usano già la tecnologia di crittografia end-to-end.

### Perché l'E2EE è necessaria?

La tecnologia di crittografia end-to-end offre grandi vantaggi e svolge un ruolo fondamentale nelle situazioni in cui è necessaria la sicurezza dei dati, tra cui i settori finanziario, delle comunicazioni e sanitario. Consente alle organizzazioni di rispettare facilmente le normative e le leggi sulla privacy e sulla sicurezza dei dati.

**Privacy dei dati**: con la crittografia end-to-end, solo il destinatario previsto di un messaggio o di un dato può accedervi e decifrarlo. Ciò significa che nemmeno il fornitore del servizio di messaggistica, come Facebook e WhatsApp, può leggere il contenuto. Questo elevato livello di privacy dei dati è importante per gli utenti e le organizzazioni che non vogliono divulgare informazioni sensibili, come transazioni finanziarie, comunicazioni aziendali o chat private esposte ad accessi non autorizzati.

**Sicurezza dei dati**: questo elevato livello di protezione permette di proteggere i dati da potenziali violazioni anche mentre sono in transito o archiviati.
Quando viaggiano attraverso server o Internet, i dati sono esposti a molti fattori che li rendono vulnerabili all'intercettazione da parte di utenti non autorizzati, come gli hacker. Con la crittografia end-to-end, i dati trasmessi possono essere intercettati, ma restano illeggibili finché il mittente o il destinatario non possiede la chiave di crittografia. Questo potrebbe ridurre il rischio di violazioni dei dati, mantenendo al sicuro le comunicazioni individuali e delle organizzazioni.

**Fiducia e controllo degli utenti**: con la crittografia end-to-end, individui e organizzazioni possono comunicare liberamente perché sanno che i loro messaggi, file e altre informazioni sensibili sono al sicuro da accessi non autorizzati. Inoltre, la tecnologia aiuta a proteggere individui e organizzazioni dalle ingerenze e dalla sorveglianza dei governi.

### Protezione post-quantistica

Un computer quantistico abbastanza potente potrebbe violare lo scambio di chiavi usato oggi dalla maggior parte delle app di messaggistica. Gli aggressori possono salvare ora i messaggi crittografati e aspettare quel giorno. Questo rischio è chiamato "raccogli ora, decifra dopo".

I team che sviluppano app di messaggistica hanno iniziato ad aggiungere la crittografia post-quantistica ai metodi classici. Signal ha aggiunto l'handshake [PQXDH](https://signal.org/blog/pqxdh/) nel 2023. A ottobre 2025 ha aggiunto [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), che opera insieme al Double Ratchet esistente. Insieme formano il Triple Ratchet, così un messaggio resta protetto anche se uno dei due livelli viene violato. Apple ha aggiunto [PQ3](https://security.apple.com/blog/imessage-pq3/) a iMessage in iOS 17.4.

I memo di Zcash affrontano la stessa questione. I testi cifrati delle note schermate sono pubblici sulla chain. Chi conosce anche l'indirizzo del destinatario potrebbe salvarli ora e provare a decifrarli in seguito. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) spiega cosa è protetto oggi e su cosa si sta lavorando.

### Alcune app di messaggistica sicura popolari

**Memo crittografati di Zcash**

I portafogli di Zcash che supportano i memo schermati permettono agli utenti di allegare messaggi crittografati ai pagamenti schermati. Ogni output schermato ha un proprio campo memo di 512 byte; non si tratta di un unico limite di 512 byte per l'intera transazione. Consulta [Memos](/using-zcash/memos) per conoscere il formato del testo e il supporto dei portafogli. Le commissioni di transazione si pagano in ZEC e [ZIP 317](https://zips.z.cash/zip-0317) definisce una commissione standard che dipende dalla complessità della transazione. Anche il costo in dollari statunitensi varia in base al tasso di cambio di ZEC, quindi non è garantito che la commissione sia inferiore a 1 centesimi di dollaro. Controlla la commissione indicata dal portafoglio prima di inviare. La consegna del messaggio dipende dalla propagazione della transazione, dalla politica di conferma e dalla sincronizzazione del portafoglio del destinatario: non è una chat istantanea.

Prova: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**App Signal**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal è un'app di messaggistica privata sicura che offre un livello elevato di privacy dei dati. L'app di messaggistica privata Signal è gratuita e facile da usare: non serve alcuna esperienza precedente. L'app Signal usa la crittografia end-to-end per garantire che le tue comunicazioni siano completamente private. Chiunque voglia inviare messaggi privati in modo sicuro dovrebbe valutare l'uso di Signal, perché riduce notevolmente sia le vulnerabilità di cybersecurity sia l'impronta dei dati.

Prova: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

L'app Bison Relay ha debuttato nel 2022. Bison Relay non richiede che gli utenti abbiano un account: incredibile! Qui ogni messaggio inviato e ricevuto viene pagato singolarmente sulla rete Decred Lightning. L'app serve a eliminare del tutto la necessità di account, riducendo al minimo i metadati. Inoltre, Bison Relay ha messo fine ai metodi di censura più comuni.

Prova: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**App Session**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Se ancora non sai cos'è l'app Session, non preoccuparti! Ecco una breve panoramica: Session è una delle app di messaggistica con crittografia end-to-end in competizione tra loro. L'app è stata creata per ridurre al minimo i metadati sensibili. È pensata per chi vuole privacy assoluta e libertà da qualsiasi forma di sorveglianza. Con l'app Session puoi creare un account senza numero di telefono o indirizzo email, il che significa che sei completamente anonimo. Puoi inviare messaggi in sicurezza attraverso la sua rete senza lasciare tracce, quindi non c'è nulla da divulgare.

Prova: [https://getsession.org](https://getsession.org)

### Riepilogo

La crittografia end-to-end è importante perché rafforza la protezione della privacy e la sicurezza dei dati e permette agli utenti di mantenere il pieno controllo sulle proprie informazioni mentre viaggiano attraverso reti e dispositivi, affrontando così questioni cruciali dell'era digitale.

## Esempio / analogia

Una normale app di messaggistica funziona come una cartolina. Ogni ufficio postale lungo il percorso può leggerla. Un'app di messaggistica con crittografia end-to-end funziona come una scatola chiusa a chiave, e solo il destinatario possiede la chiave. L'ufficio postale trasporta la scatola, ma non può aprirla.

La protezione post-quantistica aggiunge una seconda serratura di un tipo nuovo. Per aprire la scatola, un ladro deve forzare entrambe le serrature.

Un memo di Zcash è una nota inserita nella scatola chiusa a chiave di un pagamento schermato.

## Errori comuni

- **Considerare l'E2EE sinonimo di anonimato completo.** L'E2EE nasconde il contenuto di un messaggio. A seconda dell'app, metadati come chi parla con chi e quando possono restare visibili. Session e BisonRelay sono state progettate per ridurli.
- **Usare i memo di Zcash come chat istantanea.** Un memo arriva dopo che la transazione si è propagata ed è stata confermata e dopo che il portafoglio del destinatario si è sincronizzato.
- **Contare un memo per transazione.** Ogni output schermato ha un proprio campo memo di 512 byte.
- **Aspettarsi un memo con un pagamento trasparente.** I memo viaggiano con gli output schermati. Invia a un indirizzo schermato o unificato.
- **Interpretare "post-quantistico" come "pronto".** I livelli post-quantistici di Signal proteggono le chiavi dei messaggi. I testi cifrati schermati di Zcash sulla chain non sono ancora post-quantistici. Consulta [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).

## Pagine correlate

- [Memos](/using-zcash/memos): formato del testo e supporto dei portafogli per i memo di Zcash.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): quali attacchi quantistici Zcash è in grado di contrastare oggi.
- [Post-Quantum Security](/zcash-tech/post-quantum-security): come funziona il rischio quantistico e come Zcash si prepara ad affrontarlo.
- [PGP Encryption](/privacy-tools/pgp-encryption): email crittografate con le tue chiavi.
- [Tor e I2P](/privacy-tools/tor-and-i2p): nascondono il tuo indirizzo IP e i metadati di rete.
- [Web Browsers](/privacy-tools/web-browsers): browser incentrati sulla privacy e HTTPS post-quantistico.
