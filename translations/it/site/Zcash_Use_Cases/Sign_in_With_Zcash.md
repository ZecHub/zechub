# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="icona lucchetto"/> Accedi con Zcash

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Intermedio - 7 min</span>

Accedi dimostrando di controllare un indirizzo Zcash, senza usare una password. Poiché gli indirizzi schermati nascondono saldi e cronologia, dimostrare di controllarne uno non espone le tue finanze. Oggi si usano due soluzioni: firmare una challenge oppure inviare un pagamento schermato con un codice nel memo. Questo approccio è ancora agli inizi, non esiste uno standard ratificato e le implementazioni non sono interoperabili.

Questa guida è rivolta agli sviluppatori che vogliono consentire l’accesso senza password e senza raccogliere dati personali, e agli utenti che preferiscono non fornire il proprio indirizzo email a ogni sito.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di avviso"/> Il Problema

La maggior parte delle opzioni di accesso lascia trapelare qualcosa:

- **Password ed email** creano un account legato alla tua identità e finiscono entrambe negli archivi di dati rubati
- **Accesso tramite social** rivela al provider di identità tutti i luoghi in cui accedi e quando
- **L’accesso con wallet sulle blockchain trasparenti** è peggiore di quanto sembri. Collegare un wallet può rivelare al sito l’intero saldo e la cronologia delle transazioni, in modo permanente

Di solito devi scegliere tra comodità e divulgazione.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona scintilla"/> Perché Zcash?

Zcash separa il *dimostrare di controllare* dal *rivelare le proprie finanze*:

- **Gli indirizzi schermati** mantengono privati i saldi e la cronologia delle transazioni, quindi dimostrare di possederne uno non rivela nulla su ciò che possiedi
- **I memo cifrati** possono contenere in privato un codice di accesso monouso all’interno di una transazione
- **Le chiavi di visualizzazione** consentono la divulgazione selettiva, così è possibile concedere a un’app l’accesso in lettura esattamente a ciò di cui ha bisogno, e a nient’altro

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona del passaggio"/> Come funziona

Sono emersi due approcci. Entrambi fanno sì che l'app conservi un identificatore stabile che ti rappresenta, senza password.

### Approccio 1: Firmare una sfida

1. L'app genera una sfida casuale monouso
2. Il tuo wallet firma la sfida con la chiave associata al tuo indirizzo
3. L'app verifica la firma e ti fa accedere

Non viene trasmesso nulla, quindi non ci sono commissioni né attese per la conferma di un blocco. La specifica pertinente è [ZIP 304, firme degli indirizzi Sapling](https://zips.z.cash/zip-0304), che è ancora una bozza, quindi il supporto dei wallet alla firma dei messaggi varia.

### Approccio 2: Provalo con un pagamento schermato

1. L'app genera un codice monouso e mostra una richiesta di pagamento
2. Invii una piccola transazione schermata con quel codice nel memo
3. L'app controlla i memo, individua il codice e ti fa accedere

Funziona con i wallet che già supportano i memo, cioè con la maggior parte. Il compromesso è che si paga una commissione di rete e si attende la conferma.

### Mantenere privato l'indirizzo

Un'app non deve necessariamente memorizzare il tuo indirizzo per riconoscerti. Alcune implementazioni lo sottopongono a hashing insieme a un valore specifico dell'applicazione, così ogni sito vede un identificatore stabile diverso per lo stesso utente. Questo impedisce ai siti di confrontare i dati per collegare i tuoi account.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona della cassetta degli attrezzi"/> Compromessi

Vale la pena comprenderli prima di basarci un progetto o farvi affidamento.

| | Sfida firmata | Pagamento schermato |
|---|---|---|
| Costo | Gratuito | Commissione di rete per ogni accesso |
| Velocità | Immediata | Attesa della conferma |
| Supporto dei wallet | Limitato, ZIP 304 è una bozza | Ampio, servono solo i memo |
| Lascia una traccia sulla blockchain | No | Sì, esiste una transazione |

Limitazioni comuni:

- **Nessun recupero dell'account per impostazione predefinita.** Perdere la chiave significa perdere l'account, a meno che l'app non progetti una procedura di recupero
- **Il riutilizzo dell'indirizzo può renderti identificabile.** Usare lo stesso indirizzo su molti siti ricrea il problema del tracciamento, ecco perché gli identificatori specifici dell'app sono importanti
- **Nessuno standard ratificato.** Ogni progetto ha il proprio schema, quindi un accesso progettato per uno non funziona con un altro
- **Non garantisce l'anonimato da solo.** Nasconde le tue finanze all'app, ma l'app può comunque profilare ciò che fai una volta entrato

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di annullamento"/> Errori comuni da evitare

- Riutilizzare un codice di verifica. Ogni codice dovrebbe essere monouso e scadere rapidamente, altrimenti uno intercettato può essere riprodotto
- Chiedere agli utenti di inviare un importo significativo per accedere. Il pagamento è una prova, quindi l’importo dovrebbe essere irrisorio
- Memorizzare l’indirizzo completo quando un identificatore specifico dell’applicazione svolgerebbe la stessa funzione
- Supporre che la firma dei messaggi funzioni ovunque. Verifica quali wallet hanno effettivamente i tuoi utenti
- Considerare un memo segreto a posteriori. Dimostra che il mittente ha agito, ma non è una password

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="icona di completamento"/> Progetti che esplorano questa idea

Questi progetti sono stati realizzati per il percorso **Accesso Zcash** di [ZecHub Hackathon 3.0](https://zechub.wiki/hackathon). Sono esperimenti, non prodotti finiti, e mostrano quanto diversamente si possa realizzare la stessa idea.

- **ZecAuth** - un protocollo di connessione al wallet per Zcash, nello spirito di ciò che WalletConnect fa altrove. L’app mostra un codice QR o un link `zecauth://` che contiene una challenge e le funzionalità richieste, come l’accesso, le richieste di pagamento o l’accesso alla visualizzazione. Nessuna transazione, nessuna commissione, nessuna interazione con la blockchain. Include una specifica scritta del protocollo insieme al codice
- **ZShield** - trasforma un indirizzo schermato in un DID W3C e in un’identità Connect di OpenID. Il browser genera una coppia di chiavi, il server emette un nonce tramite un’interfaccia in stile ZIP 304, il wallet lo firma e il server restituisce un JWT. Poiché il risultato è compatibile con OIDC, le app esistenti possono utilizzarlo senza integrazioni personalizzate
- **ZecPass** - dimostra la proprietà tramite un memo firmato ed è progettato in modo che l’app non venga mai a conoscenza dell’indirizzo dell’utente. Ricava un hash con ambito specifico dell’applicazione da usare come identificatore stabile, mantiene le challenge monouso e valide per un periodo limitato e include un pulsante React pronto all’uso con una libreria di verifica per Node
- **Portal** - accesso tramite l’invio di una transazione schermata con un codice monouso nel memo, su mainnet. Lo stesso flusso viene riutilizzato per sbloccare contenuti a pagamento e per inviare o ricevere denaro tramite un link
- **ZcashMe** - usa un pagamento schermato come prova d’identità e si concentra sul passaggio da desktop a mobile, così accedere da un laptop non richiede un’estensione del browser
- **ZBooks** - uno strumento di contabilità e pagamenti che considera l’accesso con Zcash una funzionalità di autenticazione riutilizzabile, anziché il prodotto stesso, e legge i dati della tesoreria tramite un Full Viewing Key unificato

<br/>
## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Pagine correlate

- [Memo](/using-zcash/memos) - come funzionano i memo crittografati e come viaggia un codice di accesso al loro interno
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - concedere l'accesso in sola lettura senza cedere il potere di spesa
- [Tenere registri con ZEC schermati](/zcash-use-cases/keeping-records-with-shielded-zec) - la stessa idea di divulgazione selettiva, applicata alla contabilità
- [Invia denaro senza collegare l’identità](/zcash-use-cases/send-money-without-linking-identity) - perché il riutilizzo degli indirizzi compromette la privacy

<br/>