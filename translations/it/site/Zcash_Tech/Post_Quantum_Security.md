<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Sicurezza post-quantum in Zcash

## In breve

- I computer quantistici rappresentano un rischio futuro perché potrebbero violare parte della crittografia a chiave pubblica usata oggi dalle blockchain.
- "Post-quantum" indica una crittografia che funziona sui computer tradizionali, ma è progettata per resistere agli attacchi dei futuri computer quantistici.
- Zcash oggi non è completamente post-quantum.
- Zcash schermata riduce la quantità di dati pubblici sulle transazioni che i futuri aggressori possono analizzare, ma usare la schermatura non equivale a una piena resistenza quantistica.
- Zcash si sta preparando con attività di ricerca, ZIP e proposte di aggiornamento come ZIP 2005, il progetto Tachyon, la proposta di firma **Bonsai** a breve termine per la pool trasparente e il progetto **Epoch** a più lungo termine per la crittografia schermata post-quantum.
- Una migrazione post-quantum sicura deve proteggere allo stesso tempo i fondi, la privacy, i portafogli, gli exchange e le regole di consenso.

Per sapere cosa è cambiato in Ironwood e consultare lo stato aggiornato di ogni componente, vedi [Zcash è post-quantum?](/zcash-tech/is-zcash-post-quantum).

## Che cos'è il quantum computing?

Un computer normale memorizza le informazioni come bit. Ogni bit è `0` oppure `1`.

Un computer quantistico usa bit quantistici, chiamati qubit. Alcuni algoritmi speciali possono usare i qubit per risolvere certi problemi matematici molto più velocemente dei computer normali.

Questo non significa che un computer quantistico sia più veloce in tutto. Il rischio è specifico. Alcuni sistemi crittografici si basano su problemi matematici molto difficili per i computer normali, ma molto più semplici per un computer quantistico abbastanza potente.

Per le blockchain, l'esempio più importante è la crittografia a chiave pubblica. Le chiavi pubbliche e le firme servono a dimostrare che un utente è autorizzato a spendere fondi.

## Perché le blockchain se ne preoccupano

Le blockchain usano la crittografia per diversi scopi:

| Strumento crittografico | A cosa serve | Impatto quantistico |
| --- | --- | --- |
| Firme digitali | Dimostrare che il titolare ha autorizzato una spesa | Rischio elevato per i comuni sistemi a curva ellittica |
| Funzioni hash | Creare indirizzi, commitment, alberi Merkle e sfide | Rischio inferiore, ma i margini di sicurezza sono importanti |
| Prove a conoscenza zero | Dimostrare che le transazioni schermate sono valide senza rivelare dettagli | Dipende dal sistema di prove e dalle ipotesi |
| Accordo sulle chiavi | Aiutare i portafogli a crittografare i dati delle note per i destinatari | Richiede un'attenta revisione rispetto al modello di minaccia quantistica |

Un computer quantistico sufficientemente potente potrebbe minacciare molti schemi di firma usati oggi, comprese le firme a curva ellittica. Questo è importante perché la firma permette alla rete di sapere che una transazione è stata autorizzata dalla chiave corretta.

Le funzioni hash sono diverse. L'algoritmo di Grover può accelerare la ricerca per forza bruta, ma non viola le funzioni hash nello stesso modo diretto. Margini di sicurezza più ampi possono essere d'aiuto.

## Che cos'è la crittografia post-quantum?

La crittografia post-quantum è progettata per rimanere sicura sia contro i computer normali sia contro i futuri computer quantistici.

Non significa che la crittografia usi un computer quantistico. Significa che il sistema si basa su problemi matematici difficili diversi.

Nel 2024, NIST ha pubblicato i primi standard post-quantum definitivi:

- **ML-KEM** per la creazione delle chiavi
- **ML-DSA** per le firme digitali
- **SLH-DSA** per le firme digitali basate su hash

Questi standard sono una tappa importante, ma una blockchain non può semplicemente sostituire un algoritmo con un altro da un giorno all'altro. Bisogna considerare le regole di consenso, i portafogli, i portafogli hardware, le dimensioni delle transazioni, le commissioni e la privacy.

## Come si manifesta il rischio quantistico on-chain

Un modo semplice per capire il rischio è questo:

1. Un utente crea una coppia di chiavi.
2. La chiave pubblica o i dati della firma possono comparire on-chain.
3. Un futuro aggressore quantistico potrebbe usare quei dati pubblici per ricavare la chiave privata.
4. Se i fondi sono ancora controllati da quella chiave, potrebbero essere a rischio.

Le blockchain trasparenti espongono intenzionalmente molte informazioni. Gli indirizzi, gli importi e i collegamenti tra transazioni sono pubblici. Anche i dati della chiave pubblica possono diventare visibili quando si spendono fondi.

Questo è uno dei motivi per cui riutilizzare gli indirizzi è dannoso. Il riutilizzo offre agli osservatori più dati da collegare oggi e dà ai futuri aggressori più materiale storico da analizzare.

## Cosa c'è di diverso in Zcash?

Zcash supporta sia le transazioni trasparenti sia quelle schermate.

Zcash trasparente funziona più come l'uso di una blockchain pubblica nello stile di Bitcoin. Gli indirizzi, gli importi e i rapporti tra transazioni sono visibili.

Zcash schermata è diversa. Le transazioni schermate usano prove a conoscenza zero, così la rete può verificare che una transazione rispetti le regole senza rivelare il mittente, il destinatario o l'importo.

Questo dà a Zcash un importante vantaggio in termini di privacy:

- Vengono pubblicati meno dati sulle transazioni, visibili a tutti.
- Se mantengono le transazioni schermate, gli utenti evitano di creare un grafo pubblico dei pagamenti.
- I futuri osservatori hanno meno cronologia finanziaria pubblica da analizzare.
- La divulgazione selettiva può avvenire tramite le chiavi di visualizzazione invece che attraverso registri pubblici per impostazione predefinita.

Ma Zcash schermata non è automaticamente post-quantum. Le pool schermate dipendono comunque da ipotesi crittografiche. L'autorizzazione alle spese, i commitment delle note, i nullifier, i sistemi di prove, la crittografia e le chiavi dei portafogli richiedono tutti un'attenta revisione.

In breve:

> L'uso schermato riduce l'esposizione pubblica, ma Zcash ha comunque bisogno di aggiornamenti post-quantum pianificati con cura.

## Mappa dei rischi di Zcash

| Area | Spiegazione per principianti | Rischio post-quantum |
| --- | --- | --- |
| Indirizzi trasparenti | Indirizzi pubblici e grafo pubblico delle transazioni | Rischi simili a quelli delle altre blockchain trasparenti |
| Autorizzazione alle spese | La prova che un utente è autorizzato a spendere | Potrebbe essere necessario sostituire o migrare gli schemi di firma |
| Note schermate | Registrazioni private di valore all'interno delle pool schermate | Alcuni componenti potrebbero richiedere nuove ipotesi o strumenti di recupero |
| zk-SNARKs | Prove che le transazioni schermate sono valide | Occorre rivedere le ipotesi del sistema di prove |
| Scansione del portafoglio | Come i portafogli trovano e decifrano le note ricevute | Occorre rivedere l'accordo sulle chiavi e la crittografia delle note |
| Migrazione | Spostare i fondi verso una crittografia più sicura | Deve evitare sia la perdita di fondi sia le fughe di privacy |

## Come si prepara Zcash

### Zcash ha un processo di aggiornamento di rete

Zcash ha già modificato la propria crittografia. Sapling ha reso più facili da usare le transazioni schermate. NU5 ha introdotto Orchard, gli indirizzi unificati e Halo 2.

Questo è importante perché prepararsi al post-quantum non si risolve con una modifica software di una riga. Servono aggiornamenti di rete coordinati, modifiche ai portafogli, audit e tempo per consentire agli utenti di migrare.

I precedenti aggiornamenti Zcash dimostrano che l'ecosistema ha esperienza nel passaggio da una crittografia più datata a nuovi design.

### Halo e Orchard hanno ridotto la dipendenza da ipotesi precedenti

Halo 2 è usato da Orchard, la moderna pool schermata di Zcash. Un miglioramento importante è che Halo ha eliminato la necessità di un trusted setup per il sistema di prove Orchard.

Questo non equivale alla sicurezza post-quantum. È comunque rilevante perché dimostra che Zcash può sostituire componenti crittografici importanti quando sono disponibili design migliori.

### ZIP 2005 punta al recupero in caso di attacchi quantistici

Il titolo di ZIP 2005 è "Orchard recuperabili in caso di attacchi quantistici". Propone modifiche che dovrebbero aiutare gli utenti di Orchard a recuperare o migrare i fondi se gli attacchi quantistici contro le ipotesi precedenti diventassero concretamente realizzabili.

Il recupero non equivale alla piena sicurezza post-quantum. È un obiettivo più circoscritto, ma comunque utile:

- La piena sicurezza post-quantum cerca di impedire che gli attacchi quantistici funzionino.
- Il recupero offre agli utenti onesti un percorso migliore se la crittografia precedente diventa insicura.

Per chi è alle prime armi, immaginalo come un'uscita di emergenza. Non sostituisce l'intero edificio, ma aiuta le persone a lasciare in sicurezza la vecchia stanza se la vecchia serratura diventa fragile.

Ironwood (NU6.3) ha introdotto note recuperabili in caso di attacchi quantistici come soluzione ponte. Questo offre ai titolari della maggior parte di ZEC schermata un percorso di recupero se le ipotesi sulle curve ellittiche diventano insicure, mentre si sviluppano design post-quantum a più lungo termine.

### Bonsai: firme post-quantum a NEAR termine per la pool trasparente

All'inizio di dicembre 2026, Zakura (il progetto di full node (nodo completo) Zcash sviluppato dal progetto Tachyon e da Valar Group) ha presentato **Bonsai**, uno schema di firma post-quantum proposto specificamente per la pool trasparente di Zcash.

Bonsai è una variante a 160 bit di sicurezza della famiglia SPHINCS di firme basate su hash (identificatore tecnico ZPQ-SHA2-160). È progettata secondo i principi dello standard SLH-DSA di NIST (FIPS 205), ma con parametri adattati all'uso sulle blockchain. Le caratteristiche principali includono:

- Dimensione della chiave pubblica: 40 byte
- Dimensione della firma: 7.812 byte (circa la metà di alcuni set di parametri standardizzati comparabili)
- Prestazioni di firma pratiche su portafogli hardware e dispositivi mobili
- Due profili: un profilo normale adatto agli utenti comuni e ai portafogli hardware (supporta all'incirca milioni di firme per chiave) e un profilo ad alto volume per exchange, pool di mining e servizi simili

Zakura ha dichiarato che l'obiettivo è distribuire Bonsai su Zcash entro poche settimane. Il giorno dell'annuncio, è stato riferito che gli ingegneri e i crittografi di tutto l'ecosistema erano ampiamente d'accordo sulla distribuzione di uno schema sul modello di SPHINCS come Bonsai nel dicembre 2026.

**Note importanti sullo stato**: Bonsai è attualmente una proposta di ricerca. All'inizio di dicembre 2026 non disponeva di una prova formale di sicurezza, di una revisione esterna indipendente, di ZIP né di un'altezza di attivazione. Anche dopo la distribuzione, i titolari di fondi trasparenti dovrebbero spostare autonomamente i fondi su nuovi indirizzi protetti da Bonsai; l'aggiornamento non protegge automaticamente i fondi trasparenti esistenti.

Bonsai affronta il rischio della pool trasparente (firme a curva ellittica) in tempi relativamente brevi. Non riguarda le transazioni schermate.

### Epoch: crittografia post-quantum a più lungo termine per Zcash schermata

Nell'ottobre 2026, Shielded Labs ha annunciato **Epoch**, un progetto di ricerca e ingegneria dedicato allo sviluppo di crittografia post-quantum pronta per la produzione e con garanzie elevate per Zcash.

L'obiettivo di Epoch è rendere Zcash sicura anche in futuro contro il quantum computing, sistemi di IA sempre più capaci, hacker sofisticati e governi ostili. Il progetto punta a realizzare entro la fine del 2027 un'implementazione crittografica pronta per la produzione, che offra almeno 128 bit di sicurezza per la riservatezza e la solidità, si basi su ipotesi minime e ben comprese e includa una verifica formale. È pensato per affiancare altri lavori, compreso il progetto Tachyon, e rendere in gran parte irrilevante l'incertezza sui tempi del quantum computing per i fondi e la privacy degli utenti di Zcash.

Il team crittografico di Epoch comprende Ulrich Haböck (Chief Cryptographer), Luke Edwards e Suyash Bagad.

### Il progetto Tachyon punta a miglioramenti più ampi del protocollo

Il progetto Tachyon è una proposta di aggiornamento Zcash incentrata su scalabilità, sincronizzazione e crescita dello stato. Il suo sito pubblico afferma che la proposta mira a ridurre le dimensioni delle transazioni, limitare la crescita dello stato dei validatori e ottenere come effetto collaterale una privacy pienamente post-quantum.

Poiché Tachyon è una proposta, prima dell'attivazione servono ancora lavoro ingegneristico, revisioni e l'approvazione della community. Va intesa come parte delle attività di ricerca e della direzione degli aggiornamenti di Zcash, non come una funzionalità già disponibile per gli utenti.

### La ricerca e gli standard continuano a evolversi

Anche il mondo più ampio della crittografia è in movimento. Gli standard post-quantum di NIST offrono a chi sviluppa sistemi basi più solide per le firme e la creazione delle chiavi. I ricercatori delle prove a conoscenza zero continuano a studiare sistemi di prove capaci di resistere a ipotesi quantistiche.

Zcash può trarre vantaggio da questo lavoro, ma deve comunque adattarlo a una blockchain che tutela la privacy.

## Possibili approcci per futuri aggiornamenti

### Autorizzazione alle spese post-quantum

Zcash potrebbe infine aver bisogno di un sistema di autorizzazione alle spese che non si basi su schemi di firma vulnerabili al quantum computing.

Potrebbe usare firme post-quantum, firme ibride o un altro design. Un design ibrido usa sia verifiche classiche sia post-quantum durante un periodo di transizione, così il sistema non dipende da una sola ipotesi.

La sfida riguarda dimensioni e costi. Le firme post-quantum possono essere più grandi di quelle attuali e incidere sulle dimensioni delle transazioni, sulla larghezza di banda, sulle commissioni, sui portafogli mobili e sui portafogli hardware.

Bonsai è un esempio concreto di questo approccio a breve termine per la pool trasparente: uno schema di firma basato su hash, progettato per firmare in modo pratico sui portafogli hardware e mantenere dimensioni ragionevoli delle firme on-chain.

### Nuovi formati per indirizzi e chiavi

Spesso la nuova crittografia richiede nuove chiavi e nuovi indirizzi. Gli utenti avrebbero bisogno di un percorso di migrazione chiaro dai vecchi formati a formati più sicuri.

La migrazione dovrebbe essere semplice nei portafogli. La maggior parte degli utenti dovrebbe poter restare al sicuro senza dover capire ogni dettaglio crittografico.

### Migrazione che tutela la privacy

La migrazione è particolarmente delicata per Zcash. Se molti utenti spostano fondi dalle vecchie pool a quelle nuove seguendo schemi facilmente riconoscibili, la migrazione stessa potrebbe rivelare informazioni.

Un buon piano di migrazione deve proteggere:

- I fondi degli utenti
- La privacy degli utenti
- La compatibilità dei portafogli
- Il supporto degli exchange
- Il supporto dei portafogli hardware
- La sicurezza del consenso della rete

### Revisione del sistema di prove post-quantum

Sostituire le firme non basta. Anche il design schermato di Zcash dipende dalle prove a conoscenza zero e dai commitment.

I lavori futuri potrebbero richiedere la revisione o la sostituzione di:

- Ipotesi su zk-SNARK
- Commitment polinomiali
- Hash di sfida Fiat-Shamir
- Commitment delle note
- Costruzione dei nullifier
- Ipotesi sugli alberi Merkle
- Crittografia delle note e funzionamento delle chiavi di visualizzazione

Alcuni componenti potrebbero essere adeguati con parametri modificati. Altri potrebbero richiedere nuovi design. Progetti come Epoch si concentrano su queste sfide schermate a più lungo termine.

## Esempi per principianti

### Esempio 1: la vecchia serratura

Immagina una cassaforte con una serratura solida oggi. Un nuovo strumento inventato in futuro potrebbe aprirla rapidamente.

La crittografia post-quantum è come sostituire la serratura con un design che, secondo le previsioni, il nuovo strumento non riuscirà a violare.

Per una blockchain, sostituire la serratura è difficile perché ogni portafoglio, nodo, exchange e dispositivo hardware deve comprendere il nuovo design.

### Esempio 2: la scatola degli scontrini pubblici

I dati di una blockchain trasparente sono come mettere per sempre ogni scontrino in una scatola pubblica. Anche se oggi nessuno riesce a leggere tutti gli schemi, gli strumenti futuri potrebbero riuscirci.

Zcash schermata cerca di evitare che quegli scontrini vengano pubblicati fin dall'inizio. Questo aiuta a mantenere la privacy nel tempo, ma bisogna comunque verificare che la serratura che protegge il sistema schermato sia sicura anche in un futuro quantistico.

### Esempio 3: il piano di uscita

Il recupero è come pianificare una via d'uscita prima che scoppi un incendio. Speri di non doverla usare, ma è molto più sicuro progettarla in anticipo che farlo durante un'emergenza.

ZIP 2005 segue questa idea per le note di Orchard.

## Cosa puoi fare oggi

Non c'è bisogno di farsi prendere dal panico. Oggi non sono disponibili grandi computer quantistici pubblici capaci di violare la crittografia delle blockchain già in uso.

Le buone abitudini sono comunque utili:

- Quando puoi, preferisci usare Zcash schermata.
- Evita di riutilizzare gli indirizzi.
- Mantieni aggiornati i portafogli.
- Segui gli annunci sugli aggiornamenti di rete di Zcash.
- Cerca ZIP e indicazioni dei portafogli sul recupero o sulla migrazione.
- Non dare per scontato che le attività trasparenti siano private.
- Non spostare fondi sulla base di voci; aspetta indicazioni chiare da sviluppatori di Zcash e team che sviluppano portafogli di fiducia.

## Sfide

Gli aggiornamenti post-quantum sono difficili per ogni blockchain.

Le sfide più comuni includono:

- Chiavi e firme più grandi
- Transazioni più grandi
- Costi di verifica più alti
- Maggior uso di larghezza di banda
- Nuovi audit di sicurezza
- Supporto dei portafogli hardware
- Prestazioni dei portafogli mobili
- Integrazione con exchange e servizi di custodia
- Fughe di privacy durante la migrazione
- Accordo della community sulle modifiche al consenso

Per Zcash, la parte più difficile non consiste solo nel mantenere spendibili i fondi. La vera sfida è mantenerli spendibili preservando la privacy che rende diverso Zcash.

## Riepilogo

I computer quantistici potrebbero infine minacciare parte della crittografia usata dalle blockchain. La crittografia post-quantum è la soluzione a lungo termine, ma va introdotta con attenzione.

Oggi Zcash non è completamente post-quantum. Tuttavia, Zcash ha punti di forza utili: le transazioni schermate riducono l'esposizione pubblica, la rete ha una storia di aggiornamenti crittografici e le ricerche e proposte attuali, tra cui ZIP 2005 / il recupero Ironwood, la proposta di firma trasparente Bonsai, il progetto Tachyon e il progetto Epoch, affrontano già i rischi quantistici futuri.

Per chi è alle prime armi, l'idea principale è semplice: la privacy di oggi riduce l'esposizione futura dei dati e aggiornamenti ben pianificati possono aiutare Zcash a passare a una sicurezza più solida nell'era quantistica senza sacrificare la facilità d'uso.

## Pagine correlate

- [Zcash è post-quantum?](/zcash-tech/is-zcash-post-quantum) - Cosa è cambiato in Ironwood, cosa è ancora esposto e una tabella con lo stato aggiornato
- [Pool schermate](/using-zcash/shielded-pools) - Come le transazioni schermate di Zcash proteggono i dettagli delle transazioni
- [Halo](/zcash-tech/halo) - Il sistema di prove di Zcash senza trusted setup
- [ZKP e zk-SNARKs](/zcash-tech/zk-snarks) - Come funzionano le prove a conoscenza zero in Zcash
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - Come funziona la divulgazione selettiva per Zcash schermata
- [Zcash Asset schermati](/zcash-tech/zcash-shielded-assets) - Futuri asset schermati e supporto per gli asset privati

## Riferimenti

- [NIST: primi standard di crittografia post-quantum definitivi](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Progetto di crittografia post-quantum di NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard recuperabili in caso di attacchi quantistici](https://zips.z.cash/zip-2005)
- [Progetto Tachyon](https://tachyon.z.cash/)
- [Bonsai (proposta Zakura)](https://bonsai.zakura.com/)
- [Epoch: crittografia a prova di futuro per Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Specifiche del protocollo Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [Manuale di Halo 2](https://zcash.github.io/halo2/)
