# Oblivious HTTP (OHTTP) nei portafogli di Zcash

Oblivious HTTP (OHTTP) è uno standard IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) per inviare una richiesta tramite un relay, in modo che nessuna singola parte sappia sia chi sei sia cosa hai chiesto. ZODL lo usa per nascondere il tuo indirizzo IP ai server da cui si sincronizza il tuo portafoglio. Su Android è la connessione predefinita da ZODL 3.20.0 (novembre 2026).

## In breve

* Un server per portafoglio leggero non può leggere le tue transazioni schermate, ma vede il tuo indirizzo IP e quando sei attivo (vedi [Nodi lightwallet](/zcash-tech/lightwallet-nodes)). OHTTP rimuove l'indirizzo IP da questo quadro.
* Il tuo portafoglio cifra ogni richiesta per il **gateway** e la invia tramite un **relay**. Il relay vede il tuo IP, ma non può leggere la richiesta. Il gateway legge la richiesta, ma vede solo l'indirizzo del relay.
* La tua privacy dipende dal fatto che gli operatori del relay e del gateway non uniscano i loro registri. Il design di ZODL prevede relay gestiti da operatori indipendenti e, dalla versione 3.22.0, l'app indica che Private è attiva solo quando ogni relay che potrebbe usare è incluso nell'elenco degli operatori indipendenti.
* In ZODL per Android, **Private** (OHTTP) è la modalità di connessione predefinita. **Public** e **Manual** sono le alternative, ed è ancora disponibile Tor.
* Copre le richieste del portafoglio ai propri server, i tassi di cambio, gli scambi e le chiamate API di Flexa. Non copre i server personalizzati, le pagine web e le immagini di Flexa né i link che apri.

## Perché un portafoglio leggero ne ha bisogno

Un portafoglio leggero chiede a un server blocchi compatti, stati degli alberi e informazioni sulle commissioni, e gli consegna le transazioni completate da trasmettere. Le tue chiavi restano sul tuo dispositivo e il server non può leggere gli importi schermati o i memo. Ciò che può scoprire facilmente è il tuo indirizzo IP e il momento in cui sei attivo. Il modello delle minacce dell'app portafoglio di [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) elenca l'indirizzo IP come identificatore che "potrebbe condurre alla vera identità dell'utente".

Finora, il modo principale per nasconderlo era Tor. OHTTP è un secondo metodo, integrato nella connessione del portafoglio.

## Come funziona

La configurazione ZODL di OHTTP prevede tre passaggi:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Dalla versione ZODL per Android 3.22.0 (30 novembre), ogni richiesta passa attraverso uno dei diversi relay indipendenti, selezionato in base ai pesi dei relay firmati da ZODL. L'elenco dei relay considerati indipendenti proviene dalla configurazione condivisa dell'app di ZODL (app-config 1.2.0, lo stesso elenco usato dall'app iOS) e non è scritto nell'app. Se l'elenco manca o è malformato, l'app non considera indipendente alcun relay e non offre Private.

1. Il portafoglio recupera la configurazione delle chiavi pubbliche del gateway e ne verifica la firma (un involucro firmato con Ed25519, fissato nell'app). La recupera tramite il relay, usando come ripiego una ricerca DNS-over-HTTPS.
2. Codifica la richiesta come Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) e la sigilla con HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) usando la chiave del gateway.
3. Il relay inoltra la richiesta sigillata senza modificarla e rimuove le intestazioni che potrebbero identificare il client.
4. Il gateway apre la richiesta, la confronta con un elenco fisso di destinazioni consentite e la inoltra a lightwalletd o a un'API autorizzata (tassi di cambio, scambi, Flexa). La risposta viene sigillata di nuovo e trasmessa allo stesso modo, così solo il portafoglio può leggerla.

Ecco cosa vede ciascuna parte, secondo il documento sull'architettura di ZODL:

| Parte | Cosa vede | Cosa non vede |
|:--|:--|:--|
| Relay | Il tuo indirizzo IP, i tempi e le dimensioni delle richieste e delle risposte sigillate | Cosa hai chiesto o quale server risponde |
| Gateway | Il contenuto della richiesta e della risposta, i tempi, le dimensioni e l'indirizzo del relay | Il tuo indirizzo IP |
| lightwalletd o API di terze parti | La richiesta inoltrata dal gateway e l'indirizzo del gateway | Il tuo indirizzo IP e il relay |

Le richieste vengono riempite fino a classi di dimensioni fisse (incrementi di 4 KiB; per inviare una transazione si usano 16 o 32 KiB) e anche le risposte vengono riempite, così il relay può dedurre meno dalle dimensioni. Il gateway non registra gli indirizzi dei client e registra gli ID delle richieste del relay solo in una forma che, dopo un riavvio, non può essere associata ai registri del relay.

Il gateway, la libreria client e un relay di test sono open source in [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Come usarlo in ZODL

ZODL per Android 3.20.0 ha modificato la schermata del server (ingranaggio Impostazioni, poi **Impostazioni avanzate**, quindi l'opzione del server), introducendo tre modalità di connessione:

| Modalità | Cosa fa |
|:--|:--|
| **Private** | I server di ZODL tramite OHTTP. È l'impostazione predefinita per i nuovi portafogli e per quelli che usavano la selezione automatica del server |
| **Public** | Il server pubblico più veloce, selezionato automaticamente. I server pubblici possono vedere il tuo indirizzo IP, a meno che tu non attivi Tor o usi una VPN |
| **Manual** | Un server scelto da te, anche personalizzato. Un server personalizzato impostato prima dell'aggiornamento resta invariato |

Se non è possibile raggiungere il relay privato, ZODL non passa automaticamente a un'altra connessione. Mostra una schermata che ti permette di continuare ad aspettare o di passare ai server pubblici, con un'opzione Tor per nascondere il tuo IP anche lì. Gli scambi e i prezzi delle valute restano in pausa finché la connessione privata non viene ripristinata. Se hai cambiato modalità da quella schermata, il portafoglio torna automaticamente a Private quando il relay riprende a funzionare. Una scelta intenzionale di Public o Manual non viene mai modificata automaticamente.

I portafogli impostati su Public o Manual mostrano nella schermata Home un messaggio che propone la connessione privata, con l'opzione "Non ora", che lo nasconde definitivamente.

Al momento del rilascio della versione 3.17.1 (ottobre 2026), l'app iOS di ZODL non includeva ancora la connessione privata, anche se l'SDK per portafogli iOS di ZODL contiene già un client OHTTP. Consulta le note di rilascio dell'app per sapere quando sarà disponibile.

## OHTTP o Tor?

Entrambi nascondono il tuo indirizzo IP al server del portafoglio, ma comportano compromessi diversi:

| | OHTTP (Private di ZODL) | Tor |
|:--|:--|:--|
| Passaggi tra te e il server | Un relay più il gateway | Un circuito di tre relay Tor gestiti da volontari |
| Chi non deve colludere | L'operatore del relay e ZODL, in quanto operatore del gateway | I relay di ingresso e di uscita del tuo circuito |
| Velocità | Un passaggio aggiuntivo nel percorso | Più lento: l'onion routing aggiunge latenza, quindi la sincronizzazione richiede più tempo |
| Quali server | Solo i server di ZODL | Qualsiasi server, compreso il tuo o uno personalizzato |
| Cosa scopre ancora l'operatore del server | Le tue richieste, tramite il gateway, ma non il tuo IP | Le tue richieste, ma non il tuo IP |

Nessuno dei due nasconde ciò che chiedi a chi risponde alla richiesta. È il problema a cui lavora la ricerca sul [recupero privato delle informazioni](/zcash-tech/private-information-retrieval). Se non vuoi affidare le tue richieste al gateway di ZODL, usa la modalità Manual con Tor oppure [gestisci il tuo server](/zcash-tech/lightwallet-nodes).

## Errori comuni

**Pensare che OHTTP nasconda tutto.** Nasconde il tuo indirizzo IP ai server. Il gateway di ZODL continua a vedere quali blocchi compatti e transazioni richiede il tuo portafoglio, mentre il relay vede che il tuo IP si connette, quando lo fa e quanti dati scambia.

**Pensare che copra i server personalizzati.** Un server personalizzato in modalità Manual viene raggiunto direttamente, a meno che tu non attivi Tor. Nella schermata del server è indicato come "Custom · non privato".

**Pensare che copra tutto ciò che fai nell'app.** Le pagine web e le immagini di Flexa, così come i link che apri, vengono caricati direttamente. ZODL chiede conferma prima di aprire le pagine di Flexa usando la connessione privata e non scarica le immagini di Flexa.

**Pensare che relay e gateway non possano essere collegati.** La garanzia di OHTTP vale solo finché i due operatori non uniscono i loro registri. Il documento sull'architettura di ZODL afferma chiaramente che l'OHTTP non risolve la correlazione di tempi e dimensioni da parte di operatori collusi.

## Pagine correlate

* [Nodi lightwallet](/zcash-tech/lightwallet-nodes): cosa fa un server per portafogli leggeri, cosa può vedere e come cambiare server
* [Chi può vedere il tuo Zcash Payment](/start-here/who-can-see-your-zcash-payment): una panoramica introduttiva della privacy di rete
* [Recupero privato delle informazioni](/zcash-tech/private-information-retrieval): ricerche su come nascondere quali dati richiede un portafoglio
* [ZODL](/zcash-organizations/zodl): l'organizzazione dietro il portafoglio

## Dove posso approfondire?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [Repository zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) e il relativo [documento sull'architettura](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL changelog di Android](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Ultimo aggiornamento:** novembre 2026
