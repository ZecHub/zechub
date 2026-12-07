<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Processori

Otto modi per accettare ZEC come esercenti, messi a confronto fianco a fianco. Ognuno è stato verificato sul sito e tramite l'API del provider il **29 July 2026**. Il supporto per le monete orientate alla privacy cambia spesso, quindi verifica sul sito del provider prima di integrarlo.

## Quale scegliere

Per ottenere la massima privacy e il massimo controllo, usa **BTCPay Server**, un **CipherPay** self-hosted oppure **Zcash Payment Service**, se puoi aggiungere un po' di codice al tuo sito. Tutti e tre sono schermati, open source e non custodiscono fondi per tuo conto.

Per accettare pagamenti in un negozio anziché online, usa **Flexa**.

Per un gateway ospitato in cui i pagamenti trasparenti sono accettabili, usa **NOWPayments**. **Plisio** ha sospeso i pagamenti (vedi l'avviso datato nella voce qui sotto), quindi per ora non sceglierlo.

Vale la pena ripetere un'avvertenza: un processore che supporta solo pagamenti trasparenti pubblica sulla blockchain l'importo e l'indirizzo di ogni pagamento. Inoltre, con qualsiasi processore non custodial ospitato, gli consegni la tua chiave di visualizzazione, quindi l'azienda può vedere i tuoi pagamenti anche se non può spenderli. L'hosting autonomo è l'unico modo per evitarlo.

**Avviso sul servizio ZGo, 29 July 2026.** Il backend di ZGo all'indirizzo api.zgo.cash ha restituito HTTP 503 su tutti gli endpoint durante la verifica di questa pagina. Il progetto non è abbandonato e il suo manutentore è stato attivo nella community questo mese, ma verifica che il servizio sia operativo prima di farci affidamento.

## Confronto tra le opzioni

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0HVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCwg dmlldyBrZXkgb25seSJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBzaGllbGRlZCBvbmx5IChTYXBsaW5nLCBPcmNoYXJkLCBVQSkiXSxbIlNlbGYtaG9zdCIsIlllcywgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHbG9iYWwsIG5vIEtZQyJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9idGNwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9LHsibmFtZSI6IlpjYXNoIFBheW1lbnQgU2VydmljZSIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vbmVyZGNhc2gvemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwiYW5jaG9yIjoiemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNsYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCBpbmNvbWluZyB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcgYW5kIE9yY2hhcmQpIl0sWyJTZWxmLWhvc3QiLCJZZXMsIHNlbGYtaG9zdGVkIG9ubHksIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCJOb25lLCB5b3UgcGF5IG5ldHdvcmsgZmVlcyBvbmx5Il0sWyJSZWdpb25zIC8gS1UMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]
### Come leggere le schede

- **Custodia** indica se il processore detiene i tuoi ZEC. Non-custodiale significa che vengono inviati a un wallet che controlli tu.
- **ZEC schermato** indica se puoi ricevere pagamenti nel pool schermato. Solo trasparente significa che l’importo e gli indirizzi sono pubblici sulla blockchain.
- **Self-hosting** indica se puoi eseguire il software autonomamente, senza un’azienda che faccia da intermediaria.
- **Commissione del commerciante** esclude le commissioni di rete di Zcash, che qualcuno paga in ogni caso.

Se un fornitore non pubblica un’informazione, la voce riporta «non specificato» o «non documentato», invece di fare supposizioni. Non è la stessa cosa che dire «no».

## [CipherPay](https://www.cipherpay.app)

*Accetta Zcash in pochi minuti, non-custodiale, nessun dato dell’acquirente, nessun intermediario.*

Fornisci a CipherPay una chiave di sola visualizzazione, così i pagamenti arrivano direttamente al tuo wallet e il servizio non detiene mai fondi. Usa un nuovo indirizzo per ogni fattura.

Solo Orchard. Non supporta Sapling né le transazioni trasparenti, anche se il README del repository menziona Sapling.

Il costo è dell’1% per pagamento, ed è completamente gratuito se lo esegui autonomamente. Il software è interamente open source: puoi usarlo come binario Rust con SQLite o come immagine Docker. Non è richiesto il KYC e gli acquirenti non devono avere un account.

Le integrazioni includono Shopify, WooCommerce, un’API REST, una pagina di checkout ospitata, link di pagamento e codici QR per i pagamenti di persona.

Ci sono due aspetti da considerare. È stato lanciato a febbraio 2026 e non ha una verifica di sicurezza pubblicata. Inoltre, nel piano ospitato l’operatore detiene la tua chiave di visualizzazione e può quindi vedere i tuoi pagamenti. L’hosting autonomo elimina questo problema. Anche i pagamenti schermati sono definitivi, quindi per un rimborso l’acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server è un processore di pagamenti in criptovaluta open source e self-hosted.*

È l’opzione più solida in termini di custodia. Il backend del wallet è di sola visualizzazione e non detiene seed né chiavi segrete, quindi anche un server compromesso non può spendere i tuoi fondi.

Solo pagamenti schermati, con supporto per Sapling, Orchard e gli indirizzi unificati. Non è disponibile un’opzione di ripiego trasparente, quindi non farci affidamento.

Per installarlo serve il fork btcpay-zcash Docker sul branch feat/zec, oltre a una chiave di visualizzazione esportata da un wallet come Zkool o Zingo. Per impostazione predefinita si collega a un lightwalletd remoto, oppure puoi eseguire autonomamente Zebra e lightwalletd.

Una limitazione da conoscere: il plugin usa un unico wallet Zcash per tutti i negozi di un’istanza, quindi non eseguirlo su un server condiviso. È in corso lo sviluppo di wallet separati per ogni negozio.

Il software in sé non prevede commissioni. Paghi le commissioni di rete di Zcash e i costi del tuo hosting.

**Ultima verifica:** 2026-07-29
## [Servizio di pagamento Zcash](https://github.com/nerdcash/zcash-payment-service)

*Un processore Zcash payment gratuito e self-hosted per i commercianti online, eseguito come container Docker o integrato come crate Rust.*

Un processore gratuito e open source (MIT) realizzato da Andrew Arnott, che già lo usa per ricevere pagamenti reali nella sua app.

Contiene esclusivamente una chiave di visualizzazione in entrata (una UIVK). Può vedere l’arrivo dei pagamenti, ma non può spenderli, quindi anche un server compromesso non può spostare i tuoi fondi. La chiave rimane sul tuo server, così nessuna azienda può vedere i tuoi pagamenti.

A ogni checkout viene assegnato un nuovo indirizzo unificato con ricevitori Sapling e Orchard e senza un ricevitore trasparente. I pagamenti vanno direttamente al tuo wallet.

Non ci sono commissioni, account o contatori di utilizzo. Paghi le commissioni di rete Zcash e l’hosting.

È disponibile solo in modalità self-hosted: un container Docker oppure una crate Rust all’interno di un’app che già gestisci. Legge la blockchain da un server lightwalletd a tua scelta, quindi non ti serve un nodo completo.

Per configurarlo serve codice, non un plugin. Al checkout, il tuo sito richiede al servizio un indirizzo di pagamento e un codice QR; il servizio comunica al tuo sito l’arrivo del denaro tramite webhook firmati. È disponibile un client npm per i backend JavaScript e TypeScript, oltre a un [negozio demo](https://github.com/nerdcash/zcash-payment-demo-store) open source da cui partire. Non esistono plugin Shopify o WooCommerce, quindi devi poter modificare il codice del tuo sito oppure affidarti a uno sviluppatore che possa farlo.

Aspetti da considerare. È un progetto recente: il repository è stato avviato a giugno 2026, il client npm è alla versione 0.1, non ci sono ancora release contrassegnate e non è stato pubblicato alcun audit di sicurezza. L’API non dispone di un proprio sistema di accesso, quindi tienila su una rete privata e non esporla mai a Internet. Inoltre, come per qualsiasi pagamento schermato, per effettuare un rimborso l’acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo è una piattaforma di pagamento elettronico che trasferisce i pagamenti direttamente dal cliente a te, senza intermediari.*

Un registratore di cassa che esegui nel browser, così un laptop, un tablet o un telefono diventa una cassa per i pagamenti. È disponibile anche un plugin WooCommerce e un’API REST. È stato realizzato da Vergara Technologies e finanziato da Zcash Community Grants, compresa la migrazione da zcashd a Zebra.

I fondi passano direttamente dal cliente al tuo wallet, senza intermediari.

Schermato, supporta Sapling e Orchard tramite indirizzi unificati e segue la proposta ZIP 321. Nessuna fonte aggiornata afferma che gestisca indirizzi trasparenti, quindi questa pagina non sostiene più che lo faccia.

Non è possibile ospitarlo autonomamente. ZGo gestisce per te l’infrastruttura Zcash e non pubblica una guida alla distribuzione. Il codice sorgente è disponibile pubblicamente sul server Git dello stesso manutentore, anche se la copia di GitLab che si trova di solito è un mirror obsoleto del 2022.

Inoltre, non è gratuito. ZGo vende sessioni prepagate e richiede una sessione Pro per WooCommerce, ma la pagina dei prezzi al momento non è raggiungibile, quindi qui non viene indicato alcun importo.

**Ultima verifica:** 2026-07-29
## [Flexa](https://flexa.co/)

*Flexa è una rete di pagamento che consente ai clienti di spendere asset digitali, incluso Zcash, nei negozi al dettaglio da un wallet di autocustodia.*

Flexa non è un gateway di pagamento al checkout, quindi non è un'alternativa agli altri qui. Il cliente apre un wallet compatibile con Flexa, come Zodl, mostra un codice monouso e il negozio lo scansiona. Non c'è alcuna fattura ZEC né alcun plugin per l'e-commerce.

Il cliente mantiene i propri coin fino al momento del pagamento. Tu, in quanto esercente, non ricevi mai ZEC. Flexa ti paga nella valuta che scegli, quindi la gestione della parte crypto è a loro carico.

L'annuncio di Flexa descrive la propria integrazione con Zcash come un modo per pagare con ZEC schermato. Non è pubblicato da nessuna parte quale tipo di indirizzo riceva Flexa.

La commissione è dell'1% per pagamento, con conversione e custodia incluse senza costi aggiuntivi.

È disponibile negli Stati Uniti e, da luglio 2026, in 37 SEPA paesi e territori. Non è specificato se ZEC in particolare possa essere speso in Europa.

**Ultima verifica:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments è un gateway di pagamento crypto che consente agli esercenti di accettare Zcash payments e donazioni con facilità.*

Nessun supporto per le transazioni schermate. La documentazione indica di impostare un indirizzo trasparente per Zcash, ed è l'unica coin che ZEC menziona esplicitamente in questo modo. Ogni pagamento che ricevi è pubblico sulla blockchain.

Non-custodial per impostazione predefinita. Le FAQ dicono che non custodiscono fondi e non detengono mai chiavi private. È disponibile un saldo opzionale in custodia, quindi controlla le impostazioni del tuo account se vuoi esserne certo.

Le commissioni sono dello 0,5% per un pagamento semplice oppure dell'1% per pagamenti multivaluta, a tasso fisso o con «commissione a carico dell'utente», a cui si aggiungono le commissioni di rete.

Disponibile a livello globale, tranne dove la legge lo vieta. Non serve il KYC per iniziare ad accettare criptovalute, ma è necessario per prelevare valuta fiat.

**Ultima verifica:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio è un gateway di pagamento in criptovalute che ha indicato il supporto per Zcash. L'elaborazione dei pagamenti è attualmente sospesa; consulta l'avviso datato qui sopra.*

> **Pagamenti sospesi — verifica del 12 novembre 2026.** Plisio dice nella propria [pagina iniziale](https://plisio.net/) che i pagamenti in entrata e in uscita sono temporaneamente sospesi mentre sono in corso i lavori di ripristino. Contatta il fornitore prima di inviare fondi. La pagina specifica per Zcash al momento restituisce un errore 404; ciò non dimostra che ZEC sia stato rimosso dalla lista. I dettagli su commissioni, custodia e supporto degli indirizzi riportati qui sotto sono stati verificati l'ultima volta il 29 luglio 2026 e non sono stati nuovamente verificati.

Consideralo custodial. Il materiale promozionale di Plisio lo definisce non-custodial, ma le sue pagine di assistenza parlano di saldi detenuti sulla piattaforma, cold storage e una procedura di prelievo. Non è stato possibile confermare l'affermazione che sia non-custodial.

Plisio non specifica mai quali tipi di indirizzi Zcash utilizzi, quindi presumi che siano trasparenti finché qualcuno non conferma il contrario.

Il wallet è gratuito, il gateway e l'API costano lo 0,5% e White Label l'1,5%. White Label è una versione rimarchiata del loro servizio ospitato, non un'installazione self-hosted.

Non è necessario il KYC per ricevere pagamenti e non è pubblicato alcun elenco di paesi soggetti a restrizioni.

**Ultima verifica:** 2026-07-29
## [Binance Pay](https://pay.binance.com/en)

*Binance Pay è una piattaforma di pagamento in criptovalute che supporta Zcash payments.*

Binance rifiuta ZEC inviati da indirizzi schermati. Questo rifiuto è il motivo per cui sono stati creati gli indirizzi TEX.

È interamente custodial. I pagamenti vengono trasferiti off-chain tra i wallet Binance Pay, ed è necessario un account Binance verificato.

I trasferimenti da wallet a wallet sono gratuiti, i pagamenti ai commercianti costano 0.8% con un limite massimo di 5 USD e i commercianti Mini Program pagano 1%.

Verifica la disponibilità nella tua zona prima di farvi affidamento. Binance Pay non è disponibile in alcuni paesi e settori, ZEC è stato rimosso dagli elenchi per gli utenti in Francia, Spagna, Italia e Polonia dal 2023, e il servizio nel SEE è stato interrotto nell’ambito del MiCA.

**Ultima verifica:** 2026-07-29

## Non accetta più ZEC

Entrambi erano presenti qui in precedenza. L’elenco delle valute aggiornato di ciascun provider è stato verificato il 29 luglio 2026 e Zcash non compare più in nessuno dei due.

**CoinPayments** non include ZEC nell’elenco delle monete v2, nell’elenco legacy o nell’API delle valute in tempo reale, e l’articolo Zcash ora reindirizza alla homepage.

**CoinGate** non include ZEC nella pagina delle valute supportate né nella sua API pubblica. Non è stata annunciata alcuna rimozione, quindi il motivo e la data sono sconosciuti.

Se uno dei due riprenderà a supportare Zcash, aggiungilo di nuovo con una nuova data di verifica.

## Mantenere accurata questa pagina

Il supporto alle privacy coin cambia spesso, quindi questa pagina è affidabile solo quanto la sua ultima verifica. Quando la rivedi:

1. Controlla l’elenco delle valute o l’API del provider stesso. Gli elenchi di terze parti non erano aggiornati per entrambi i processori rimossi sopra.
2. Controlla quali tipi di indirizzo Zcash sono supportati. «Supporta Zcash» di solito significa solo indirizzi trasparenti.
3. Aggiorna la data di verifica nella tabella e nella sezione del provider.