<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Zcash Payment Processori

Otto modi per accettare ZEC come commerciante, a confronto. Ognuno è stato verificato sul sito e sull'API del provider il **29 luglio 2026**. Il supporto per le monete per la privacy cambia spesso, quindi controlla il sito del provider prima di integrare il servizio.

## Quale scegliere

Per ottenere la massima privacy e controllo, usa **BTCPay Server**, un **CipherPay** self-hosted o **Zcash Payment Service** se puoi aggiungere un po' di codice al tuo sito. Tutti e tre sono schermati e open source e non custodiscono fondi per te.

Per accettare pagamenti in un negozio anziché online, usa **Flexa**.

Per un gateway ospitato in cui i pagamenti trasparenti sono accettabili, usa **NOWPayments**. **Plisio** ha sospeso i pagamenti (vedi l'avviso datato nella relativa sezione qui sotto), quindi per ora non sceglierlo.

Un'avvertenza da ripetere: un processore che supporta solo pagamenti trasparenti pubblica ogni importo e indirizzo sulla blockchain. Inoltre, con qualsiasi processore non-custodial ospitato, consegni le tue chiavi di visualizzazione, quindi l'azienda può vedere i tuoi pagamenti, anche se non può spenderli. Il self-hosting è l'unico modo per evitarlo.

**Avviso sul servizio di ZGo, 29 luglio 2026.** Il backend di ZGo su api.zgo.cash restituiva HTTP 503 su tutti gli endpoint durante la verifica di questa pagina. Il progetto non è abbandonato e questo mese il suo maintainer è stato attivo nella community, ma controlla che il servizio sia in funzione prima di farci affidamento.

## Confronto delle opzioni

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0HVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCwgdmlldyBrZXkgb25seSJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBzaGllbGRlZCBvbmx5IChTYXBsaW5nLCBPcmNoYXJkLCBVQSkiXSxbIlNlbGYtaG9zdCIsIlllcywgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHbG9iYWwsIG5vIEtZQyJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9idGNwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9LHsibmFtZSI6IlpjYXNoIFBheW1lbnQgU2VydmljZSIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vbmVyZGNhc2gvemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwiYW5jaG9yIjoiemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCBpbmNvbWluZyB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcgYW5kIE9yY2hhcmQpIl0sWyJTZWxmLWhvc3QiLCJZZXMsIHNlbGYtaG9zdGVkIG9ubHksIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCJOb25lLCB5b3UgcGF5IG5ldHdvcmsgZmVlcyBvbmx5Il0sWyJSZWdpb25zIC8gS1lDIiwiTm8gYWNjb3VudCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMTEtMDEiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IloifSx7Im5hbWUiOiJaR28iLCJocmVmIjoiaHR0cHM6Ly96Z28uY2FzaC8iLCJhbmNob3IiOiJ6Z28iLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgU2FwbGluZyBhbmQgT3JjaGFyZCJdLFsiU2VsZi1ob3N0IiwiTm8sIGhvc3RlZCBzZXJ2aWNlIl0sWyJNZXJjaGFudCBmZWUiLCJQcmVwYWlkIHNlc3Npb24sIHByaWNlIG5vdCBwdWJsaXNoZWQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMgc3RhdGVkLCByZWdpb25zIG5vdCBzdGF0ZWQiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvemdvLXBycDItNDk3Njc5MDM5Yi53ZWJwIiwiaW5pdGlhbCI6IloifSx7Im5hbWUiOiJG lexaIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJ،IDEuNSUgd2hpdGUgbGFiZWwiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMgdG8gcmVjZWl2ZSJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6IiIsImluaXRpYWwiOiJQIn0seyJuYW1lIjoiQmluYW5jZSBQYXkiLCJocmVmIjoiaHR0cHM6Ly9wYXkuYmluYW5jZS5jb20vZW4iLCJhbmNob3IiOiJiaW5hbmNlLXBheSIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvZGlhbCwgb2ZmLWNoYWluIl0sWyJTaGllbGRlZCBaRUMiLCJObywgc2hpZWxkZWQgZGVwb3NpdHMgcmVqZWN0ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCJGcmVlIHdhbGxldCB0byB3YWxsZXQsIDAuOCUgcGF5b3V0cyJdLFsiUmVnaW9ucyAvIEtZQyIsIkdlby1yZXN0cmljdGVkLCBaRUMgZGVsaXN0ZWQgaW4gRlIsIEVTLCBJVCwgUEwiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvYmluYW5jZXBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn1dXQ==]]

### Come leggere le schede

- **Custodia** indica se il processore detiene il tuo ZEC. Non-custodial significa che va in un portafoglio sotto il tuo controllo.
- **ZEC schermato** indica se puoi ricevere pagamenti nella pool schermata. Solo trasparente significa che l'importo e gli indirizzi sono pubblici sulla blockchain.
- **Self-host** indica se puoi eseguire il software da solo, senza un'azienda di mezzo.
- **Commissione per il commerciante** esclude le commissioni di rete di Zcash, che qualcuno paga in ogni caso.

Quando un provider non pubblica un'informazione, la scheda riporta "non dichiarato" o "non documentato" invece di fare supposizioni. Non significa la stessa cosa di "no".

## [CipherPay](https://www.cipherpay.app)

*Accetta Zcash in pochi minuti, non-custodial, zero dati dell'acquirente, nessun intermediario.*

Consegni a CipherPay una chiave di visualizzazione in sola lettura, così i pagamenti arrivano direttamente al tuo portafoglio e il servizio non detiene mai fondi. Usa un indirizzo nuovo per ogni fattura.

Solo Orchard. Non supporta Sapling né indirizzi trasparenti, anche se il README del repository menziona Sapling.

Costa l'1% per pagamento e non costa nulla se lo esegui da solo. È interamente open source: come binario Rust con SQLite oppure come immagine Docker. Non è richiesto il KYC e gli acquirenti non hanno bisogno di un account.

Le integrazioni includono Shopify, WooCommerce, un'API REST, checkout ospitato, link di pagamento e QR per i pagamenti in presenza.

Ci sono due aspetti da valutare. È stato lanciato a febbraio 2026 e non ha audit di sicurezza pubblici. Inoltre, nel piano ospitato l'operatore detiene le tue chiavi di visualizzazione, quindi può vedere i tuoi pagamenti. Con il self-hosting eviti questo problema. Anche i pagamenti schermati sono definitivi: per un rimborso, l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server è un processore di pagamenti in criptovaluta open source e self-hosted.*

È l'opzione più solida per quanto riguarda la custodia. Il suo backend per il portafoglio è in sola lettura e non detiene seed né chiavi segrete, quindi nemmeno un server compromesso può spendere i tuoi fondi.

Solo schermato, con supporto per Sapling, Orchard e gli indirizzi unificati. Non c'è un'opzione trasparente, quindi non farci affidamento.

Per installarlo ti serve il fork btcpay-zcash di Docker sul branch feat/zec, oltre a una chiave di visualizzazione esportata da un portafoglio come Zkool o Zingo. Per impostazione predefinita comunica con un lightwalletd remoto, oppure puoi eseguire da solo Zebra e lightwalletd.

C'è una limitazione da conoscere: il plugin usa un solo portafoglio Zcash per tutti i negozi di un'istanza, quindi non eseguirlo su un server condiviso. È in corso il lavoro per aggiungere portafogli separati per ogni negozio.

Il software non prevede commissioni. Paghi le commissioni di rete di Zcash e i costi di hosting.

**Ultima verifica:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processore Zcash payment gratuito e self-hosted per i commercianti online, eseguito come container Docker o integrato come crate Rust.*

Un processore gratuito e open source (MIT) creato da Andrew Arnott, che lo usa già per pagamenti reali nella sua app.

Detiene solo una chiave di visualizzazione in entrata (una UIVK). Può vedere i pagamenti arrivare, ma non può spenderli, quindi nemmeno un server compromesso può trasferire i tuoi fondi. La chiave resta sul tuo server, perciò nessuna azienda vede i tuoi pagamenti.

A ogni checkout corrisponde un nuovo indirizzo unificato con i receiver Sapling e Orchard e senza receiver trasparente. I pagamenti arrivano direttamente al tuo portafoglio.

Non ci sono commissioni, account o limiti di utilizzo. Paghi le commissioni di rete di Zcash e il tuo hosting.

È disponibile solo in modalità self-hosted: un container Docker oppure una crate Rust dentro un'app che già esegui. Legge la chain da un server lightwalletd a tua scelta, quindi non ti serve un full node.

La configurazione richiede del codice, non un plugin. Al checkout il tuo sito chiede al servizio un indirizzo di pagamento e un codice QR, e il servizio comunica al sito l'arrivo del denaro tramite webhook firmati. È disponibile un client npm per i backend JavaScript e TypeScript, oltre a un [negozio demo](https://github.com/nerdcash/zcash-payment-demo-store) open source da cui prendere spunto. Non esistono plugin per Shopify o WooCommerce, quindi devi avere il controllo del codice del tuo sito oppure affidarti a uno sviluppatore che lo abbia.

Ci sono alcuni aspetti da valutare. È un progetto nuovo: il repository è stato avviato a giugno 2026, il client npm è alla versione 0.1, non ci sono ancora release contrassegnate e non è stato pubblicato alcun audit di sicurezza. La sua API non ha un sistema di accesso proprio, quindi tienila su una rete privata e non esporla mai a Internet. Inoltre, come per qualsiasi pagamento schermato, per un rimborso l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo è una piattaforma di pagamento elettronico che trasferisce il denaro direttamente dal cliente a te, senza intermediari.*

Un registratore di cassa che esegui nel browser: un laptop, tablet o telefono diventa così la cassa. C'è anche un plugin per WooCommerce e un'API REST. È stato creato da Vergara Technologies e finanziato da Zcash Community Grants, anche per il passaggio da zcashd a Zebra.

I fondi passano direttamente dal cliente al tuo portafoglio, senza intermediari.

Schermato, con supporto per Sapling e Orchard tramite indirizzi unificati, e segue ZIP 321. Nessuna fonte aggiornata afferma che gestisca indirizzi trasparenti, quindi questa pagina non lo dichiara più.

Non puoi davvero eseguirlo in modalità self-hosted. ZGo gestisce per te l'infrastruttura Zcash e non pubblica una guida alla distribuzione. Il codice sorgente è pubblico sul server Git del maintainer, ma la copia GitLab che si trova di solito è un mirror del 2022 non aggiornato.

Inoltre, non è gratuito. ZGo vende sessioni prepagate e per WooCommerce serve una sessione Pro, ma la pagina dei prezzi al momento non è raggiungibile, quindi qui non è indicato alcun importo.

**Ultima verifica:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa è una rete di pagamenti che permette ai clienti di spendere asset digitali, tra cui Zcash, nei negozi fisici usando un portafoglio in autocustodia.*

Flexa non è un gateway di checkout, quindi non sostituisce gli altri servizi elencati qui. Il cliente apre un portafoglio abilitato per Flexa, ad esempio Zodl, mostra un codice monouso e il negozio lo scansiona. Non c'è alcuna fattura ZEC né un plugin per l'e-commerce.

Il cliente mantiene i propri fondi fino al momento del pagamento. Tu, come commerciante, non ricevi mai ZEC. Flexa ti paga nella valuta che scegli, occupandosi quindi della parte in criptovaluta.

L'annuncio di Flexa descrive l'integrazione con Zcash come un modo per pagare con ZEC schermato. Non è pubblicato da nessuna parte il tipo di indirizzo a cui Flexa effettua il pagamento.

La commissione è dell'1% per pagamento e include conversione e custodia senza costi aggiuntivi.

È disponibile negli Stati Uniti e, da luglio 2026, in 37 paesi e territori SEPA. Non è specificato se si possa spendere ZEC in particolare in Europa.

**Ultima verifica:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments è un gateway per pagamenti in criptovaluta che permette ai commercianti di accettare facilmente Zcash payments e donazioni.*

Non supporta pagamenti schermati. La documentazione dice di impostare un indirizzo trasparente per Zcash, ed è l'unica moneta per cui menziona esplicitamente questa opzione: ZEC. Ogni pagamento che ricevi è pubblico sulla blockchain.

Di default è non-custodial. Le FAQ dicono che non custodiscono fondi né detengono mai chiavi private. È disponibile un saldo custodial facoltativo, quindi controlla le impostazioni del tuo account se vuoi esserne certo.

Le commissioni sono dello 0,5% per un pagamento diretto oppure dell'1% per pagamenti multivaluta, a tasso fisso o con "commissione a carico dell'utente", a cui si aggiungono le commissioni di rete.

È disponibile in tutto il mondo, salvo nei luoghi in cui la legge lo vieta. Non serve il KYC per iniziare ad accettare criptovalute; serve solo per prelevare valuta fiat.

**Ultima verifica:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio è un gateway di pagamento in criptovaluta che ha dichiarato di supportare Zcash. L'elaborazione dei pagamenti è attualmente sospesa; vedi l'avviso datato qui sopra.*

> **Pagamenti sospesi — verificato il 12 novembre 2026.** Plisio riporta nella sua [homepage](https://plisio.net/) che i pagamenti in entrata e in uscita sono temporaneamente sospesi mentre sono in corso i lavori di ripristino. Verifica con il provider prima di inviare fondi. La pagina specifica per Zcash al momento restituisce un errore 404; questo non dimostra che ZEC sia stata rimossa dall'elenco. I dettagli su commissioni, custodia e supporto per gli indirizzi qui sotto sono stati verificati l'ultima volta il 29 luglio 2026 e non sono stati ricontrollati.

Consideralo custodial. Il marketing di Plisio lo definisce non-custodial, ma le sue pagine di assistenza descrivono saldi detenuti sulla piattaforma, cold storage e una procedura di prelievo. Non è stato possibile confermare l'affermazione che sia non-custodial.

Plisio non specifica mai quali tipi di indirizzo Zcash utilizza, quindi considerali trasparenti finché qualcuno non conferma il contrario.

Il portafoglio è gratuito, il gateway e l'API costano lo 0,5% e White Label costa l'1,5%. White Label è una versione rimarchiata del loro servizio ospitato, non una soluzione self-hosted.

Non serve il KYC per ricevere pagamenti e non è pubblicato alcun elenco di paesi soggetti a restrizioni.

**Ultima verifica:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay è una piattaforma di pagamento in criptovaluta che supporta Zcash payments.*

Binance rifiuta ZEC inviato da indirizzi schermati. È proprio per questo che sono stati creati gli indirizzi TEX.

È interamente custodial. I pagamenti si spostano off-chain tra i portafogli Binance Pay e serve un account Binance verificato.

I trasferimenti da portafoglio a portafoglio sono gratuiti; i pagamenti ai commercianti costano lo 0,8%, fino a un massimo di 5 USD, mentre i commercianti che usano Mini Program pagano l'1%.

Prima di farci affidamento, controlla che sia disponibile dove ti trovi. Binance Pay non è disponibile in alcuni paesi e settori, ZEC è stato rimosso per gli utenti in Francia, Spagna, Italia e Polonia dal 2023 e il servizio nel SEE è stato interrotto a seguito del MiCA.

**Ultima verifica:** 2026-07-29

## Non accettano più ZEC

Entrambi erano presenti in questa pagina. Gli elenchi di valute aggiornati dei provider sono stati verificati il 29 luglio 2026 e Zcash non compare più in nessuno dei due.

**CoinPayments** non include ZEC nell'elenco di monete della versione v2, nell'elenco precedente né nell'API delle valute aggiornata, e il suo articolo su Zcash ora reindirizza alla homepage.

**CoinGate** non include ZEC nella pagina delle valute supportate né nell'API pubblica. Non è stato annunciato alcun delisting, quindi non se ne conoscono il motivo e la data.

Se uno dei due riprende ad accettare Zcash, aggiungilo di nuovo con una nuova data di verifica.

## Come mantenere accurata questa pagina

Il supporto per le monete per la privacy cambia continuamente, quindi l'accuratezza di questa pagina dipende dall'ultima verifica. Quando la controlli:

1. Controlla l'elenco di valute del provider o la sua API. Gli elenchi di terze parti erano già obsoleti per entrambi i processori rimossi qui sopra.
2. Controlla quali tipi di indirizzo Zcash sono supportati. "Supporta Zcash" di solito significa che accetta solo indirizzi trasparenti.
3. Aggiorna la data di verifica nella tabella e nella sezione dedicata al provider.
