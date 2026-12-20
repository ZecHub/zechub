<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Gli indirizzi schermati ti permettono di effettuare transazioni rivelando il meno possibile sulla blockchain Zcash. Ma cosa succede quando *devi* mostrare a una parte specifica cosa possiedi o cosa hai inviato? Una chiave di visualizzazione concede l’accesso in lettura senza concedere la possibilità di spendere. Le chiavi di visualizzazione esistevano già per Sprout; Sapling ha aggiunto funzionalità come il rilevamento della spesa di una nota ricevuta. [ZIP 310](https://zips.z.cash/zip-0310) è una bozza informativa che documenta le proprietà di sicurezza delle chiavi di visualizzazione Sapling, non l’aggiornamento che ha introdotto le chiavi di visualizzazione.

Una chiave di visualizzazione è lo strumento per la divulgazione selettiva: scegli chi può vedere cosa e non cedi mai l’autorità di spesa per farlo.

## In breve

- Una chiave di visualizzazione concede accesso **in sola lettura** a un account schermato. Chi la possiede può vedere le attività, ma non può mai spendere.
- Una chiave completa (UFVK) mostra le transazioni in entrata e in uscita. Una chiave in entrata (UIVK) mostra solo quelle in entrata.
- Una chiave che hai condiviso non può essere revocata. Condividi la chiave più limitata che risponde alla domanda.
- Puoi esportare e importare chiavi con [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 o versioni successive) e usare account di sola visualizzazione in wallet come Zkool. Consulta [Portafogli](/using-zcash/wallets) per conoscere il supporto attuale.

---

## Perché usare una chiave di visualizzazione?

Il testo di Electric Coin Company sull’argomento descrive le situazioni che si presentano più spesso, e che sono ancora oggi quelle più comuni:

- **Un exchange che monitora i depositi.** L’exchange carica una chiave di visualizzazione in entrata su un nodo di rilevamento esposto a Internet, così da poter rilevare i depositi dei clienti a un indirizzo schermato, mentre la chiave di spesa rimane su un dispositivo hardware che non si connette mai alla rete.
- **Un custode che dimostra le proprie disponibilità.** Il custode consegna a un revisore una chiave di visualizzazione completa per ciascun indirizzo schermato. Il revisore può verificare quei saldi ed esaminare le attività passate da e verso tali indirizzi, ma non può fare altro.
- **Verifiche approfondite su una controparte.** Quando un exchange deve esaminare la cronologia schermata di un cliente nell’ambito di verifiche approfondite, può chiedere la chiave di visualizzazione anziché i fondi.

## Cosa rivela e cosa non rivela una chiave di visualizzazione

Esiste più di un tipo di chiave, e la differenza determina quante informazioni condividi.

| Chiave | Prefisso | Permette di |
|---|---|---|
| Chiave di visualizzazione unificata completa (UFVK) | `uview…` | Visualizzare le transazioni in entrata **e** in uscita per ogni pool dell’account |
| Chiave di visualizzazione unificata in entrata (UIVK) | `uivk…` | Visualizzare solo le transazioni in entrata, per ogni pool dell’account |
| Sapling chiave di visualizzazione estesa completa | `zxviews…` | Visualizzare le attività Sapling in entrata e in uscita per gli indirizzi della chiave |

Nessuna di queste chiavi permette di spendere. Tutte sono permanenti nel senso che conta: una chiave che hai condiviso non può essere revocata, ma solo resa inutilizzabile trasferendo i fondi a un account le cui chiavi l’altra parte non possiede.

Prima di condividere qualsiasi cosa, è importante conoscere un’insidia relativa alla divulgazione.

**“In entrata” non significa limitata.** Una chiave di visualizzazione unificata in entrata si applica all’intero account, non al singolo indirizzo di cui ti è stato chiesto. Esportare una UIVK per un singolo indirizzo Sapling dà comunque visibilità sulle transazioni in entrata di tutti i pool di quell’account, divulgando così più informazioni di quelle relative all’indirizzo indicato. Il [Libro di Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) lo dichiara esplicitamente.
## Chiavi di visualizzazione dopo Ironwood

NU6.3 ha introdotto il pool schermato Ironwood e ha reso il pool Orchard utilizzabile solo per le spese, perciò nel tempo i fondi migrano dall’uno all’altro. Per l’aggiornamento in sé, consulta [Ironwood](/zcash-tech/ironwood) e [Il tornello](/zcash-tech/the-turnstile).

**Una chiave di visualizzazione emessa prima di Ironwood continua a funzionare dopo la migrazione.** ZIP 326 specifica che un destinatario e la relativa chiave di visualizzazione in entrata sono associati al *protocollo* Orchard, non a un pool: la stessa chiave di visualizzazione in entrata tenta di decifrare i ciphertext delle note sia del pool Orchard sia del pool Ironwood. Zallet lo implementa in questo modo, descrivendo le note Ironwood come dotate di forma Orchard e decifrate per tentativi con le chiavi di visualizzazione Orchard dell’account, nel dominio di cifratura delle note Ironwood.

Tre conseguenze per chiunque detenga o emetta una chiave:

1. **I saldi si spostano tra i pool e chi li osserva vede il processo.** [ZIP 318](https://zips.z.cash/zip-0318) specifica la migrazione come una serie di piccole transazioni da Orchard a Ironwood, intenzionalmente uniformi, trasmesse secondo una pianificazione casuale; ciascuna spende una nota Orchard e produce un output Ironwood di una denominazione canonica. Un auditor che osserva con una chiave di visualizzazione vede i fondi spostarsi da un pool all’altro a tappe nel tempo, non con un unico trasferimento. Un wallet può ricostruire dai dati della blockchain l’avanzamento della propria migrazione usando le proprie chiavi di visualizzazione.
2. **Ogni passaggio della migrazione rivela il valore trasferito.** Questo è intrinseco all’attraversamento di un turnstile ed è ciò che rende la migrazione verificabile. Suddividere il saldo in denominazioni canoniche fa sì che nessuna singola transazione riveli l’intero saldo del pool Orchard.
3. **Gli account creati dopo Ironwood possono derivare le proprie chiavi in modo diverso.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood, Recuperabilità quantistica) aggiunge un flag `use_qsk` che modifica la derivazione delle chiavi di visualizzazione in entrata e in uscita e delle chiavi di diversificazione, perciò le chiavi `use_qsk = true` sono davvero diverse. Il flag non determina se una nota è recuperabile quantisticamente: tutte le note del pool Ironwood lo sono, mentre quelle del pool Orchard non lo sono. Un wallet ripristinato da un seed non conosce il valore e deve provare entrambe le opzioni. ZIP 326 richiede che il flag sia uniforme in tutto l’account e vieta di generare chiavi `use_qsk = true` prima che NU6.3 sia stato attivato su Mainnet. Una chiave esportata da un account esistente prima di Ironwood è quindi una chiave `use_qsk = false` e resta corretta per quell’account. Non presumere che una chiave esportata da un account descriva un altro account.
## Chiavi di visualizzazione e portafogli hardware

La firma a freddo si basa sulla stessa separazione. Un portafoglio hardware esporta una chiave di visualizzazione (una UFVK, o una Orchard FVK su Ledger) in un'app complementare, che la usa per monitorare l'account e preparare le transazioni. La chiave di spesa rimane sul dispositivo. L'app complementare può vedere tutta la tua attività schermata, quindi trattala come qualsiasi altro detentore di una chiave. Vedi [Firma schermata a freddo](/zcash-tech/shielded-cold-signing).

## Esportare una chiave di visualizzazione

### Zallet

[Zallet](https://github.com/zcash/zallet) è il portafoglio a nodo completo che ha sostituito quello integrato in zcashd. L'esportazione e l'importazione delle chiavi di visualizzazione sono state introdotte in **v0.1.0-beta.2 (28 July 2026)**, quindi controlla prima la tua versione: le build precedenti non dispongono di questi metodi. Ogni argomento dopo il nome del metodo deve essere JSON valido, il che significa che i valori stringa devono mantenere le proprie virgolette doppie. [Guida rapida di riferimento di Zallet](/using-zcash/zallet-quick-reference-guide) illustra lo stile generale dei comandi.

Elenca ciò che contiene il portafoglio:

```bash
zallet rpc listaddresses
```

Esporta la chiave di visualizzazione completa unificata dell'account passando un indirizzo unificato:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Esporta invece la chiave di visualizzazione in entrata unificata dell'account usando l'argomento facoltativo `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Passando un indirizzo Sapling viene restituita la chiave di visualizzazione completa estesa Sapling di quell'account (`zxviews…`), in linea con il vecchio comportamento di zcashd. Sono documentati due limiti: gli indirizzi Sprout vengono rifiutati e non è possibile esportare una chiave di visualizzazione completa estesa Sapling da un account importato in modalità di sola visualizzazione, perché il portafoglio non può ricostruirla. La forma `ivk` funziona invece per gli account importati in modalità di sola visualizzazione.

### Portafogli che esportano chiavi di visualizzazione dalla propria interfaccia

La pagina [Portafogli](/using-zcash/wallets) tiene traccia del supporto alle chiavi di visualizzazione e della disponibilità di Ironwood per ciascun portafoglio. Al momento della stesura, tra i portafogli che indicano sia il supporto alle chiavi di visualizzazione sia **Ironwood: Ready** figurano ZODL, Zingo!, Zkool, Cake, Zallet, zecd e Nozy. Prima di fare affidamento su un singolo portafoglio, consulta quella pagina anziché questa, perché la disponibilità cambia.

## Importare una chiave di visualizzazione come account di sola osservazione

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) è l'opzione più flessibile in questo caso, perché accetta sia chiavi unificate sia chiavi legacy. Il suo README documenta la creazione di account di sola visualizzazione a partire da una **chiave di visualizzazione unificata** o da una **chiave di visualizzazione estesa Sapling**, oltre che da chiavi estese schermate legacy esportate da zcashd. Aggiungi un nuovo account, scegli l'opzione di sola visualizzazione e incolla la chiave `uview…` o `zxviews…`; l'account si sincronizzerà e mostrerà saldi e cronologia, senza autorizzazioni di spesa.

Il supporto al protocollo Ironwood e la migrazione da Orchard a Ironwood sono stati introdotti in Zkool 6.24.0 (20 July 2026), e la versione 6.26.1 (2 August 2026) ha corretto il rilevamento delle transazioni Ironwood nella mempool. Poiché NU7 è stato attivato su Mainnet (blocco 3,543,405), esegui [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) o una versione successiva: è la prima release di Zkool compilata con l'altezza di attivazione su Mainnet di NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

La versione 6.35.0 accetta anche **chiavi di visualizzazione in entrata unificate**. Incolla una chiave `uivk…` nel campo previsto per una qualsiasi chiave e Zkool crea un account di sola entrata: mostra ciò che l'account originale riceve, inclusi i memo, e niente di ciò che invia ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Una chiave in entrata non può vedere le spese, quindi il saldo dell'account è il totale ricevuto, non ciò che rimane, e l'account non può spendere. Zkool può anche esportare la UIVK di un account ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Il secondo argomento è la politica di nuova scansione: `"whenkeyisnew"` (l'impostazione predefinita), `"yes"` o `"no"`. Il terzo è l'altezza del blocco da cui riprendere la scansione. Zallet importa la chiave come account di sola visualizzazione e tiene traccia delle transazioni in entrata e in uscita per i relativi indirizzi, senza autorizzazioni di spesa.

**Zallet importa solo chiavi di visualizzazione completa estese Sapling.** Non importerà una chiave di visualizzazione completa unificata `uview…`, anche se può esportarne una. Per concedere l'accesso in lettura a un intero account unificato, esporta la UFVK da Zallet e importala in un portafoglio che accetta chiavi unificate, come Zkool.

Per trasformare una chiave importata in un file con la cronologia completa delle transazioni, comprensiva di txid, commissioni e memo, vedi [Esportazione della cronologia delle transazioni da una chiave di visualizzazione](/guides/viewing-key-transaction-export).
## Cosa è cambiato e cosa smettere di cercare

Se hai seguito una versione precedente di questa pagina, o una sua traduzione, tre percorsi non funzionano più.

- **`zcash-cli z_exportviewingkey` e `z_importviewingkey`.** zcashd ha raggiunto la fine del supporto il 18 July 2026 e non è più in esecuzione. I metodi con lo stesso nome di Zallet sono il sostituto; vedi [guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **La guida passo passo di Ywallet.** Ywallet non riceve più aggiornamenti ed è stata sostituita da Zkool, che accetta lo stesso intervallo di chiavi. La pagina Wallets indica Ywallet come **Ironwood: Non pronto**, quindi indirizza le persone a Zkool.
- **zcashblockexplorer.com/vk.** Il servizio restituisce HTTP 503 con un certificato non valido ed è stato abbandonato, non sostituito. Incollare una chiave di visualizzazione in un sito web consegna l'intera cronologia delle transazioni a chi gestisce quel sito; questa è sempre stata l'opzione più debole delle tre indicate nella vecchia pagina. Importa invece la chiave in un wallet che gestisci tu.

## Immagine / Analogia

### La finestra del revisore

Pensa a un account schermato come a una stanza con cassette di sicurezza in una banca:

- La **chiave di spesa** è la chiave della stanza. Chiunque la possieda può aprire le cassette e portarne via il contenuto.
- Una **chiave di visualizzazione** è la finestra del revisore su quella stanza. Il revisore può osservare ogni cassetta che entra ed esce, leggere le etichette e tenere un registro, ma la finestra non ha maniglia. La persona che guarda attraverso la finestra non può spostare nulla all'interno della stanza.

### Cosa non può mostrare la finestra

La finestra dà sulla stanza, non sul mondo esterno. Mostra l'attività schermata dell'account osservato; non trasforma chi osserva in un osservatore dell'intera blockchain e non gli permette di correlare l'attività dell'account con la cronologia non schermata di altre persone. Inoltre, poiché la finestra è installata a livello di account, dare a qualcuno uno spioncino su una sola cassetta di sicurezza (un singolo indirizzo) gli dà comunque accesso alla vista di tutte le transazioni in entrata nella stanza: è proprio per questo che esiste la regola della chiave più circoscritta.

## Approfondimento

### Decrittazione di prova: come funziona la visualizzazione

Ogni transazione schermata cifra i testi in chiaro delle note per il destinatario previsto. Un wallet che detiene una chiave di visualizzazione esegue la **decrittazione di prova**: per ogni transazione trovata sulla chain, tenta di decifrare i testi cifrati delle note con la chiave. Le corrispondenze rivelano il valore della nota, il diversificatore del destinatario e il memo. Un tentativo fallito costa quasi quanto uno riuscito, perché il passaggio più oneroso, un accordo di chiavi, avviene prima che il wallet possa stabilire se la nota sia propria; il costo della scansione aumenta quindi con ogni chiave che un wallet osserva (vedi [Rilevamento dei pagamenti schermati](Detecting_Shielded_Payments.md)). Ecco perché la stessa chiave di visualizzazione in entrata continua a funzionare nelle pool Orchard e Ironwood: [ZIP 326](https://zips.z.cash/zip-0326) associa un ricevitore al *protocollo* Orchard, quindi i testi cifrati delle note Ironwood hanno struttura Orchard e vengono sottoposti a decrittazione di prova con le chiavi di visualizzazione Orchard dell'account, nel dominio di cifratura delle note Ironwood.

### Completa o in entrata: cosa determina la derivazione

Una chiave di visualizzazione **completa** può derivare la capacità di visualizzazione in uscita, che consente a un revisore di ricostruire il lato del *mittente* di un trasferimento una volta decifrata la transazione. Una chiave di visualizzazione **in entrata** si ferma deliberatamente prima: rileva e decifra le note in entrata, ma non può ricostruire i collegamenti in uscita. La derivazione tra queste capacità è unidirezionale: la chiave in entrata deriva *dalla* chiave completa, mai il contrario. È questo che rende «solo in entrata» una vera limitazione, non una promessa. Il flag `use_qsk` di [ZIP 2005](https://zips.z.cash/zip-2005) modifica la derivazione stessa, quindi le chiavi `use_qsk = true` appartengono a una famiglia di chiavi diversa, non sono una variante di quella precedente.
## Implicazioni pratiche

- **Per exchange e processori di pagamento:** caricate la chiave di visualizzazione in entrata dell'account (o la UFVK per una copertura completa) su un nodo di rilevamento e riconciliate automaticamente i depositi dei clienti, proprio come fareste con un indirizzo trasparente — ma la chiave di spesa del cliente non lascia mai il cold storage.
- **Per revisori e prove delle riserve:** una chiave di visualizzazione completa trasforma «fidatevi di noi» in «verificatelo»: saldi e cronologia completa delle transazioni degli account monitorati, senza alcuna possibilità di modificarli. Combinate questa chiave con [Divulgazioni dei pagamenti](/zcash-tech/payment-disclosures) per prove una tantum relative a un singolo pagamento.
- **Per la due diligence:** consegnate alla controparte la chiave dell'account pertinente all'incarico, non quella dell'intero wallet. Se il rapporto termina, ruotate l'account.
- **Per la scelta degli strumenti:** Zallet esporta UFVK e importa chiavi di visualizzazione completa estese Sapling; Zkool accetta chiavi unificate e legacy come account di sola visualizzazione. Consultate la pagina [Portafogli](/using-zcash/wallets) per la matrice aggiornata della disponibilità di Ironwood prima di standardizzare l'uso di un wallet.
- **Il costo della divulgazione è permanente:** ogni ulteriore detentore di una chiave rappresenta una linea di credito permanente in termini di privacy che non potete chiudere. Rilasciate chiavi per ogni rapporto, limitatele a un singolo account e documentate chi detiene cosa.

## Errori comuni

| Convinzione comune | Qual è la situazione reale |
| --- | --- |
| «Se una chiave di visualizzazione viene divulgata, si possono spendere i fondi.» | Non è possibile. Le chiavi di visualizzazione non conferiscono alcuna autorità di spesa; nel peggiore dei casi, una divulgazione rivela la cronologia. |
| «Posso revocare una chiave di visualizzazione in seguito.» | Non è possibile. Una chiave consegnata funziona finché i fondi non vengono spostati su un account le cui chiavi l'altra parte non possiede. |
| «Esportare una UIVK per un solo indirizzo mostra solo quell'indirizzo.» | Le chiavi di visualizzazione sono associate all'account. Una UIVK mostra le attività in entrata di ogni pool nell'account. |
| «`zcash-cli z_exportviewingkey` funziona ancora.» | No. zcashd ha cessato di funzionare al termine del supporto il 18 luglio 2026; utilizzate invece `z_exportviewingkey` / `z_importviewingkey` di Zallet. |
| «Incollare una chiave di visualizzazione in uno strumento web è sicuro perché è di sola lettura.» | Sola lettura significa comunque che consegnate l'intera cronologia delle transazioni di quell'account a chiunque gestisca il sito. Importate la chiave in un wallet che gestite voi. |
| «Zallet può importare qualsiasi chiave di visualizzazione che Zallet può esportare.» | No. Zallet importa solo chiavi di visualizzazione completa estese Sapling; le chiavi unificate `uview…` devono essere importate in wallet che accettano chiavi unificate, come Zkool. |
## Pagine correlate

- [Informative sui pagamenti](/zcash-tech/payment-disclosures) — dimostrare dettagli selezionati di un pagamento senza concedere accesso continuativo a un account
- [Indirizzi unificati](/zcash-tech/unified-addresses) — il livello degli indirizzi che trasporta i destinatari delle chiavi di visualizzazione
- [Ironwood](/zcash-tech/ironwood) — il pool schermato NU6.3 in cui migra Orchard
- [Il tornello](/zcash-tech/the-turnstile) — il meccanismo di migrazione da Orchard a Ironwood che i visualizzatori possono monitorare
- [Firma schermata a freddo](/zcash-tech/shielded-cold-signing) — come i wallet hardware condividono una chiave di visualizzazione e conservano la chiave di spesa
- [Portafogli](/using-zcash/wallets) — l’elenco completo dei wallet, del supporto alle chiavi di visualizzazione e della compatibilità con Ironwood
- [Esportare la cronologia delle transazioni da una chiave di visualizzazione](/guides/viewing-key-transaction-export) — trasformare una chiave importata in un file completo con la cronologia di txid, commissioni e memo

## Risorse

Usa le chiavi di visualizzazione solo quando necessario e preferisci la chiave più limitata che consenta di rispondere alla domanda posta.

- [Divulgazioni dei pagamenti](/zcash-tech/payment-disclosures) - dimostrare dettagli selezionati di un pagamento senza concedere accesso continuativo a un account
- [ZIP 326: Conseguenze di NU6.3 per i portafogli](https://zips.z.cash/zip-0326) — come si comportano le chiavi di visualizzazione nei pool Orchard e Ironwood
- [ZIP 318: Migrazione da Orchard a Ironwood](https://zips.z.cash/zip-0318) — come un wallet migra i propri fondi Orchard e cosa può rilevare una chiave di visualizzazione
- [ZIP 310](https://zips.z.cash/zip-0310) — specifica delle chiavi di visualizzazione
- [Registro delle modifiche di Zallet](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — quale release ha aggiunto quale metodo RPC
- [README di Zkool](https://github.com/hhanh00/zkool2/blob/main/README.md) — tipi di account e chiavi supportati
- [ECC, spiegazione delle chiavi di visualizzazione](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, divulgazione selettiva e chiavi di visualizzazione](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, presentazione video delle chiavi di visualizzazione di Zcash](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)